// Browser-only SAP service doubles. The ABAP controllers, filters and
// persistence run in the same tab, using the README's sample records.
import { STUBS, TABLES, CLIENT, SYSTEM, USER, prepare } from "../../scripts/screenshots-data.mjs";

function fill(target, value) {
  if (Array.isArray(value)) {
    for (const item of value) target.append(fill(target.getRowType().clone(), item));
  } else if (typeof value === "object") {
    for (const [name, field] of Object.entries(value)) fill(target.get()[name], field);
  } else target.set(value);
  return target;
}

function read(value) {
  if (value?.array) return value.array().map(read);
  if (!value?.get) return value;
  const raw = value.get();
  if (typeof raw === "string") return raw.trimEnd();
  return typeof raw === "object" ? unpack(raw) : raw;
}
const unpack = (fields) => Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, read(v)]));

export async function installDemo(abap) {
  const sy = abap.builtin.sy.get();
  sy.uname.set(USER);
  sy.sysid.set(SYSTEM);
  sy.mandt.set(CLIENT);
  await prepare({ abap });
  // Seed the editable selections once, before the first ABAP view.
  for (const [app, field, value] of [
    ["SELECT", "mv_tabname", "ZDEMO_PLANT"],
    ["TRANSFER", "mv_tables", "ZDEMO_PLANT\nZDEMO_PLANT_T\nZDEMO_SHIP_COND"],
    ["MASS_TR", "mv_selection", "ZDEMO_*"],
  ]) {
    const prototype = abap.Classes["Z2UI5_CL_ASC_APP_" + app].prototype;
    const init = prototype.on_init;
    prototype.on_init = async function (...args) {
      if (!this[field].get()) this[field].set(value);
      return init.apply(this, args);
    };
  }
  const ctx = abap.Classes.Z2UI5_CL_UTK_UTIL_CONTEXT;
  const string = () => new abap.types.String();
  const types = {
    bool: () => new abap.types.Character(1),
    string,
    strings: () => abap.types.TableFactory.construct(string(), { withHeader: false, keyType: "DEFAULT" }),
    int: () => new abap.types.Integer(),
    binary: () => new abap.types.XString(),
  };
  const bind = (name, type, fn = STUBS[name]) => {
    if (!ctx[name] || (!types[type] && !ctx["ty_" + type]) || !fn)
      throw Error("Missing demo binding " + name);
    ctx[name] = async (input = {}) => {
      const result = await fn(unpack(input), input);
      return fill(types[type] ? types[type]() : ctx["ty_" + type].clone(), result);
    };
  };
  const range = (v, r) => !r || !r.array().length || abap.compare.in(string().set(v), r);
  const rows = (items, p, raw, date, aliases = {}) =>
    items
      .filter(
        (row) =>
          (!date ||
            ((!p.date_from || row[date] >= p.date_from) &&
              (!p.date_to || p.date_to === "00000000" || row[date] <= p.date_to))) &&
          Object.keys(raw)
            .filter((k) => k.startsWith("t_"))
            .every((k) => {
              const field = aliases[k] || k.slice(2);
              return Array.isArray(field)
                ? field.some((f) => range(row[f], raw[k]))
                : range(row[field], raw[k]);
            }),
      )
      .slice(0, p.max_rows || items.length);
  const matches = (value, pattern) => !pattern || abap.compare.cp(string().set(value), string().set(pattern));
  const today = new Date();
  const date = (offset) =>
    new Date(+today - offset * 86400000).toISOString().slice(0, 10).replaceAll("-", "");
  const sample = (name) =>
    STUBS[name]().map((item) => {
      const row = { ...item };
      for (const [k, v] of Object.entries(row)) {
        if (/^(date|udate|.*_date)$/.test(k) && v) row[k] = date(12 - Number(v.slice(-2)));
      }
      return row;
    });

  // No repository, conversion exits or competing maintenance sessions here.
  abap.Classes.Z2UI5_CL_UTK_LAYO_MANAGER.get_conversion_exit = async ({ layout }) => layout.clone();
  ctx.lock_call_function = async (input) => {
    input.subrc?.set(0);
    input.result?.set("X");
    input.message?.set("");
  };
  bind("rtti_get_classes_impl_intf", "t_classes", () => []);
  for (const key of ["check_abap_cloud", "auth_check", "auth_check_tcode"]) bind(key, "bool");
  const tables = TABLES.map((t) => t.name);
  bind("auth_check_table_display", "bool", (p) => (tables.includes(p.tabname) ? "X" : ""));
  const texts = ctx.rtti_get_data_element_texts.bind(ctx);
  ctx.rtti_get_data_element_texts = async (input) => {
    const key = read(input.val);
    if (key === "SRET_TRORD" || key === "CC_TEXT") {
      return fill(
        ctx.ty_s_data_element_text.clone(),
        key === "SRET_TRORD"
          ? { short: "Request", long: "Select a transport request" }
          : { short: "Description" },
      );
    }
    return texts(input);
  };
  bind("sys_get_clients", "t_client");
  bind("user_get_list", "t_user");
  bind("sys_get_client_settings", "s_client_settings", () => ({
    client: CLIENT,
    cccategory: "C",
    cccoractiv: "1",
  }));
  bind("ddic_find_tables", "strings", (p, r) => tables.filter((n) => range(n, r.t_name)));
  bind("ddic_get_table_info", "s_ddic_table_info", (p) =>
    tables.includes(p.tabname)
      ? { tabname: p.tabname, found: "X", tabclass: "TRANSP", contflag: "C", clidep: "X", srcsystem: SYSTEM }
      : {},
  );

  const logs = sample("bal_search");
  bind("bal_search", "t_bal_header", (p) =>
    rows(logs, p, {}, "log_date").filter(
      (l) =>
        ["object", "subobject", "user"].every((k) => matches(l[k], p[k])) && matches(l.external_id, p.id),
    ),
  );
  const messages = (l) =>
    !l
      ? []
      : l === logs[0]
        ? STUBS.bal_read_by_handle()
        : [{ type: "S", id: "ZDEMO", no: "001", text: l.external_id + " completed" }];
  for (const log of logs) log.msg_count = messages(log).length;
  bind("bal_read_by_handle", "t_msg", (p) => messages(logs.find((l) => l.log_handle === p.log_handle)));
  bind("bal_get_headers", "t_bal_header_count", (p) =>
    logs
      .filter((l) => p.t_handle.includes(l.log_handle))
      .map((l) => {
        const counts = { log_handle: l.log_handle, cnt_all: messages(l).length };
        for (const m of messages(l)) {
          const key = "cnt_" + m.type.toLowerCase();
          counts[key] = (counts[key] || 0) + 1;
        }
        return counts;
      }),
  );
  ctx.bal_refresh = async () => {};
  bind("changdoc_read", "t_changdoc", (p) =>
    p.objectclass === "ZDEMO_ORDER" && p.objectid === "4500001234"
      ? rows(sample("changdoc_read"), p, {}, "udate")
      : [],
  );
  bind("numrange_get_intervals", "t_numrange_interval", (p, r) => rows(STUBS.numrange_get_intervals(), p, r));
  bind("dump_search", "t_dump", (p, r) => rows(sample("dump_search"), p, r, "date"));
  bind("trfc_search", "t_trfc", (p, r) => rows(sample("trfc_search"), p, r, "date"));
  for (const key of ["qrfc_in_get_overview", "qrfc_out_get_overview"]) {
    bind(key, "t_qrfc_queue", (p) =>
      STUBS[key]().filter((q) => matches(q.qname, p.qname) && matches(q.dest, p.dest)),
    );
  }
  const idocs = sample("idoc_search");
  bind("idoc_search", "t_idoc", (p, r) =>
    rows(idocs, p, r, "created_date", { t_partner: ["sender_partner", "receiver_partner"] }),
  );
  bind("idoc_get_status", "t_idoc_status", (p) => {
    const doc = idocs.find((d) => d.docnum === p.docnum);
    if (!doc) return [];
    if (doc === idocs[0]) return sample("idoc_get_status");
    return [
      {
        counter: "1",
        date: doc.changed_date,
        time: doc.changed_time,
        status: doc.status,
        text: doc.message_type + " · Status " + doc.status,
        msgtype: "I",
      },
    ];
  });
  let locks = sample("lock_read");
  bind("lock_get_objects", "t_lock_object");
  bind("lock_read", "t_lock", (p) =>
    locks.filter((l) => ["user", "lock_object", "client"].every((k) => matches(l[k], p[k]))),
  );
  bind("lock_delete_entries", "bool", (p) => {
    locks = locks.filter((l) => !p.t_lock.some((item) => item.owner === l.owner));
    return "X";
  });

  const jobs = sample("job_search");
  jobs.unshift({ ...jobs[4], jobname: "ZDEMO_BILLING", jobcount: "00000003" });
  const job = (p) => jobs.find((j) => j.jobcount === p.jobcount && j.jobname === p.jobname);
  bind("job_search", "t_job_info", (p, r) => rows(jobs, p, r, "start_date", { t_name: "jobname" }));
  bind("job_get_log", "t_job_log", (p) => {
    const j = job(p);
    if (!j) return [];
    const text =
      j.jobname === "ZDEMO_BILLING"
        ? "Billing cancelled: missing price for item 20"
        : { A: "Execution cancelled", F: "Processing finished", R: "Processing orders", S: "Scheduled" }[
            j.status
          ];
    return [
      { date: j.start_date, time: j.start_time, msgtype: "I", text: j.jobname },
      { date: j.start_date, time: j.end_time || j.start_time, msgtype: j.status === "A" ? "E" : "S", text },
    ];
  });
  bind("job_get_status", "string", (p) => job(p)?.status || "");
  ctx.job_cancel = async (input) => {
    job(unpack(input)).status = "A";
  };
  bind("job_submit", "s_job", (p) => {
    const key = { jobname: p.job_name || p.report, jobcount: String(80000000 + jobs.length) };
    jobs.unshift({
      ...key,
      user: USER,
      status: p.start_immediate ? "R" : "S",
      start_date: +p.start_date ? p.start_date : date(0),
      start_time: p.start_time || "120000",
    });
    return key;
  });

  const requests = sample("tr_get_requests");
  const tasks = requests.map((r, i) => ({
    ...r,
    parent: r.trkorr,
    trkorr: "DEVK90080" + i,
    type: r.type === "W" ? "Q" : "S",
    description: "Task for " + r.trkorr,
  }));
  const imported = new Map();
  const objects = new Map();
  const request = (id) => requests.find((t) => t.trkorr === id);
  bind("tr_get_requests", "t_tr_header", (p, r) =>
    rows(
      [...requests, ...(p.with_tasks ? tasks : [])].filter(
        (t) => (p.with_released || t.status !== "R") && (p.with_copies || t.type !== "T"),
      ),
      p,
      r,
      null,
      { t_text: "description" },
    ),
  );
  bind("tr_get_target_systems", "strings");
  bind("bus_tr_read", "t_data", () =>
    tasks.map((t) => ({
      transport: t.parent,
      task: t.trkorr,
      short_description: request(t.parent).description,
    })),
  );
  bind("tr_create", "string", (p) => {
    const trkorr = "DEVK" + (900500 + requests.length);
    requests.unshift({
      trkorr,
      description: p.text,
      owner: USER,
      status: "D",
      type: p.type,
      target: p.target,
      date: date(0),
      time: "093000",
    });
    return trkorr;
  });
  ctx.tr_copy_objects = async (input) => {
    const { source, destination } = unpack(input);
    objects.set(destination, [...(objects.get(source) || [source])]);
  };
  ctx.tr_release = async (input) => {
    request(read(input.trkorr)).status = "R";
  };
  bind("tr_import", "int", (p) => {
    imported.set(p.trkorr, p.target_system);
    return 0;
  });
  ctx.tr_check_status = async (input) => {
    input.imported.set(imported.get(read(input.trkorr)) === read(input.system) ? "X" : "");
    input.rc.set(0);
  };
  function record(task, entries) {
    const t = tasks.find((t) => t.trkorr === task);
    if (!t) throw new Error("Choose a demo task");
    const keys = [...(objects.get(t.parent) || []), ...entries];
    objects.set(t.parent, keys);
    t.description = "Recorded tables: " + [...new Set(keys.map((k) => k.tabname))].join(", ");
  }
  ctx.tr_add_table_keys = async (input) => {
    const { task, t_key } = unpack(input);
    record(task, t_key);
  };
  ctx.bus_tr_add = async (input) => {
    const key = read(input.is_transport)?.task;
    if (key) record(key, [{ tabname: read(input.iv_tabname) }]);
  };

  let work = sample("wf_get_worklist");
  const item = (id) => work.find((w) => w.workitem_id === id);
  bind("wf_get_worklist", "t_wf_item", (p, r) => rows(work, p, r, null, { t_task: "task_id" }));
  bind("wf_get_detail", "s_wf_detail", (p) => {
    if (p.workitem_id === "000000481201") return STUBS.wf_get_detail();
    const w = item(p.workitem_id);
    return {
      workitem_id: w.workitem_id,
      description: w.text,
      ...(w.is_decision
        ? {
            is_decision: "X",
            decision_title: w.text,
            t_alternative: [
              { key: "0001", text: "Approve" },
              { key: "0002", text: "Reject" },
            ],
          }
        : {}),
    };
  });
  for (const [action, status] of [
    ["reserve", "SELECTED"],
    ["release", "READY"],
  ]) {
    ctx["wf_" + action] = async (input) => {
      item(read(input.workitem_id)).status = status;
    };
  }
  for (const action of ["decide", "complete", "forward"]) {
    ctx["wf_" + action] = async (input) => {
      work = work.filter((w) => w.workitem_id !== read(input.workitem_id));
    };
  }

  // Real files for preview and download, generated locally.
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 190;
  const g = canvas.getContext("2d");
  g.fillStyle = "#12375a";
  g.fillRect(0, 0, 600, 190);
  g.fillStyle = "white";
  g.font = "bold 28px sans-serif";
  g.fillText("Delivery 4500001234", 32, 62);
  g.font = "21px sans-serif";
  g.fillText("D001   /   Demo Plant North", 32, 108);
  g.fillText("12 pallets    ·    Gate 04    ·    SAMPLE", 32, 148);
  const bytes = [
    Buffer.from(canvas.toDataURL().split(",")[1], "base64"),
    Buffer.from("Delivery 4500001234\nPlease use gate 04.\n"),
  ];
  const files = new Map();
  let docs = STUBS.bds_list()
    .filter((d) => ["PNG", "TXT"].includes(d.file_ext))
    .map((d, i) => {
      files.set(d.doc_id, bytes[i]);
      return {
        ...d,
        size: bytes[i].length,
        ...(i ? {} : { file_name: "delivery_label.png", description: "Delivery label" }),
      };
    });
  bind("bds_list_classes", "t_bds_class", () => STUBS.bds_list_classes().slice(0, 1));
  bind("bds_list_keys", "strings", () => ["4500001234"]);
  bind("bds_list", "t_bds", (p) =>
    p.classname === "ZDEMO_ORDER" && p.object_key === "4500001234" ? docs : [],
  );
  bind("bds_read", "binary", (p) => files.get(p.doc_id).toString("hex").toUpperCase());
  ctx.bds_delete = async (input) => {
    docs = docs.filter((d) => d.doc_id !== read(input.doc_id));
  };
}
