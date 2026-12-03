/*
 * screenshots-data - the demo rows behind the README screenshots
 * (scripts/screenshots.mjs).
 *
 * Every tool reads SAP data through ui-toolkit's z2ui5_cl_utk_util_context,
 * and none of those methods has anything to read on the transpiled runtime.
 * STUBS replaces them, for the screenshot run only, by functions that
 * return the rows below: name of the static method -> ( input ) => value.
 * The value is plain JavaScript - an array for a table, an object for a
 * structure, a string or a number for a field - and the driver copies it
 * into the ABAP type the method returns.
 *
 * Everything here is made up: no row comes from a system, and no name is
 * one of a real company, person or system.
 */

// the day the screenshots are "taken" on - the driver sets the clock of the
// server and of the browser to it, so a regenerated image differs only where
// a view changed
export const NOW = "2026-03-12T09:41:00Z";
export const USER = "DEMOUSER";
export const SYSTEM = "DEV";
export const CLIENT = "100";


const D = "20260312";
const D1 = "20260311";
const D2 = "20260310";
const D3 = "20260309";

// the default selection of the tool: the jobs of the user that start today
const jobs = [
  { jobname: "Z_DEMO_MONTH_END_CLOSE", jobcount: "23300001", status: "S", user: USER, start_date: D, start_time: "233000" },
  { jobname: "Z_DEMO_NIGHTLY_IMPORT_OF_ORDERS", jobcount: "09380001", status: "R", user: USER, start_date: D, start_time: "093800" },
  { jobname: "Z_DEMO_PRICE_UPDATE", jobcount: "08150001", status: "F", user: USER, start_date: D, start_time: "081500", end_date: D, end_time: "081742" },
  { jobname: "Z_DEMO_SEND_REMINDERS", jobcount: "07000002", status: "F", user: USER, start_date: D, start_time: "070000", end_date: D, end_time: "070019" },
  { jobname: "Z_DEMO_STOCK_RECONCILE", jobcount: "06000001", status: "A", user: USER, start_date: D, start_time: "060000", end_date: D, end_time: "060311" },
  { jobname: "Z_DEMO_ARCHIVE_LOGS", jobcount: "02000001", status: "F", user: USER, start_date: D, start_time: "020000", end_date: D, end_time: "021455" },
];

const logs = [
  { log_handle: "DEMOLOGHANDLE0000000001", object: "ZDEMO_ORDER", subobject: "IMPORT", external_id: "ORDER-IMPORT-2026-03-12", log_date: D, log_time: "093015", user: "BATCHUSER", msg_count: 6 },
  { log_handle: "DEMOLOGHANDLE0000000002", object: "ZDEMO_ORDER", subobject: "PRICING", external_id: "PRICE-RUN-0042", log_date: D, log_time: "081741", user: "DEMOUSER", msg_count: 3 },
  { log_handle: "DEMOLOGHANDLE0000000003", object: "ZDEMO_ORDER", subobject: "IMPORT", external_id: "ORDER-IMPORT-2026-03-11", log_date: D1, log_time: "093012", user: "BATCHUSER", msg_count: 2 },
  { log_handle: "DEMOLOGHANDLE0000000004", object: "ZDEMO_STOCK", subobject: "RECONCILE", external_id: "PLANT-D001", log_date: D1, log_time: "060309", user: "BATCHUSER", msg_count: 14 },
  { log_handle: "DEMOLOGHANDLE0000000005", object: "ZDEMO_ORDER", subobject: "IMPORT", external_id: "ORDER-IMPORT-2026-03-10", log_date: D2, log_time: "093009", user: "BATCHUSER", msg_count: 4 },
];

const logMessages = [
  { type: "S", id: "ZDEMO", no: "001", text: "Import started: file orders_20260312.csv, 128 rows", v1: "orders_20260312.csv", v2: "128" },
  { type: "W", id: "ZDEMO", no: "014", text: "Row 17: customer D-10042 has no delivery address, default used", v1: "17", v2: "D-10042" },
  { type: "E", id: "ZDEMO", no: "020", text: "Row 54: material DEMO-4711 is locked", v1: "54", v2: "DEMO-4711" },
  { type: "E", id: "ZDEMO", no: "020", text: "Row 55: material DEMO-4712 is locked", v1: "55", v2: "DEMO-4712" },
  { type: "I", id: "ZDEMO", no: "030", text: "126 orders created, 2 rows skipped", v1: "126", v2: "2" },
  { type: "S", id: "ZDEMO", no: "002", text: "Import finished after 41 seconds", v1: "41" },
];

// the default selection of the tool: the open requests of the user
const requests = [
  { trkorr: "DEVK900123", description: "Demo: price conditions of the spring campaign", owner: USER, status: "D", type: "K", target: "QAS", date: D, time: "091205" },
  { trkorr: "DEVK900118", description: "Demo: customizing of the delivery blocks", owner: USER, status: "D", type: "W", target: "QAS", date: D1, time: "154433" },
  { trkorr: "DEVK900110", description: "Demo: order import, error handling", owner: USER, status: "D", type: "K", target: "QAS", date: D2, time: "110912" },
  { trkorr: "DEVK900097", description: "Demo: stock reconciliation report", owner: USER, status: "D", type: "K", target: "QAS", date: D3, time: "164502" },
];

const changes = [
  { changenr: "0000481207", username: "DEMOUSER", udate: D, utime: "091502", tcode: "ZDEMO_ORDER", tabname: "ZDEMO_ORDER_H", fieldname: "DELIVERY_DATE", old_value: "2026-03-20", new_value: "2026-03-27", chngind: "U" },
  { changenr: "0000481207", username: "DEMOUSER", udate: D, utime: "091502", tcode: "ZDEMO_ORDER", tabname: "ZDEMO_ORDER_H", fieldname: "DELIVERY_BLOCK", old_value: "", new_value: "01", chngind: "U" },
  { changenr: "0000481033", username: "TESTUSER01", udate: D1, utime: "163344", tcode: "ZDEMO_ORDER", tabname: "ZDEMO_ORDER_I", fieldname: "QUANTITY", old_value: "10", new_value: "12", chngind: "U" },
  { changenr: "0000481033", username: "TESTUSER01", udate: D1, utime: "163344", tcode: "ZDEMO_ORDER", tabname: "ZDEMO_ORDER_I", fieldname: "NET_PRICE", old_value: "19.90", new_value: "18.50", chngind: "U" },
  { changenr: "0000480915", username: "BATCHUSER", udate: D2, utime: "013012", tcode: "", tabname: "ZDEMO_ORDER_H", fieldname: "STATUS", old_value: "NEW", new_value: "RELEASED", chngind: "U" },
  { changenr: "0000480711", username: "DEMOUSER", udate: D3, utime: "101127", tcode: "ZDEMO_ORDER", tabname: "ZDEMO_ORDER_H", fieldname: "KEY", old_value: "", new_value: "", chngind: "I" },
];

const intervals = [
  { object: "ZDEMO_ORD", subobject: "", interval: "01", toyear: "0000", from_number: "4500000000", to_number: "4599999999", current: "4500001240", external: "" },
  { object: "ZDEMO_ORD", subobject: "", interval: "02", toyear: "0000", from_number: "4600000000", to_number: "4600009999", current: "4600007421", external: "" },
  { object: "ZDEMO_ORD", subobject: "", interval: "EX", toyear: "0000", from_number: "A000000000", to_number: "ZZZZZZZZZZ", current: "", external: "X" },
  { object: "ZDEMO_INV", subobject: "D001", interval: "01", toyear: "2026", from_number: "0090000000", to_number: "0090099999", current: "0090093310", external: "" },
  { object: "ZDEMO_INV", subobject: "D002", interval: "01", toyear: "2026", from_number: "0091000000", to_number: "0091099999", current: "0091012004", external: "" },
  { object: "ZDEMO_DLV", subobject: "", interval: "01", toyear: "0000", from_number: "0080000000", to_number: "0089999999", current: "0080450118", external: "" },
];

const locks = [
  { lock_object: "ZDEMO_ORDER_H", argument: "1004500001234", user: "DEMOUSER", mode: "E", client: CLIENT, date: D, time: "093512", owner: "DEMOOWNER0001", owner_vb: "DEMOOWNER0001" },
  { lock_object: "ZDEMO_ORDER_H", argument: "1004500001236", user: "TESTUSER01", mode: "E", client: CLIENT, date: D, time: "092801", owner: "DEMOOWNER0002", owner_vb: "DEMOOWNER0002" },
  { lock_object: "ZDEMO_PRICE", argument: "100D001DEMO-4711", user: "BATCHUSER", mode: "E", client: CLIENT, date: D, time: "081502", owner: "DEMOOWNER0003", owner_vb: "DEMOOWNER0003" },
  { lock_object: "ZDEMO_STOCK", argument: "100D001****", user: "BATCHUSER", mode: "S", client: CLIENT, date: D, time: "060001", owner: "DEMOOWNER0004", owner_vb: "DEMOOWNER0004" },
  { lock_object: "ZDEMO_PLANT", argument: "100D002", user: "DEMOUSER", mode: "E", client: CLIENT, date: D1, time: "174455", owner: "DEMOOWNER0005", owner_vb: "DEMOOWNER0005" },
];

const documents = [
  { doc_id: "DEMODOC0000000000000000000000001", file_name: "delivery_note_4500001234.pdf", description: "Delivery note", mime_type: "application/pdf", file_ext: "PDF", doc_class: "BDS_LOC2", doc_type: "BDS_ATTACH", size: 184320, created_by: "DEMOUSER", created_at: "20260312091502", changed_by: "DEMOUSER", changed_at: "20260312091502" },
  { doc_id: "DEMODOC0000000000000000000000002", file_name: "damaged_pallet.png", description: "Photo of the damaged pallet", mime_type: "image/png", file_ext: "PNG", doc_class: "BDS_LOC2", doc_type: "BDS_IMAGE", size: 52480, created_by: "TESTUSER01", created_at: "20260311163344", changed_by: "TESTUSER01", changed_at: "20260311163344" },
  { doc_id: "DEMODOC0000000000000000000000003", file_name: "price_list_spring.xlsx", description: "Price list of the spring campaign", mime_type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", file_ext: "XLSX", doc_class: "BDS_LOC2", doc_type: "BDS_ATTACH", size: 28160, created_by: "DEMOUSER", created_at: "20260310110912", changed_by: "DEMOUSER", changed_at: "20260310110912" },
  { doc_id: "DEMODOC0000000000000000000000004", file_name: "customer_mail.txt", description: "Mail of the customer about the delivery date", mime_type: "text/plain", file_ext: "TXT", doc_class: "BDS_LOC2", doc_type: "BDS_ATTACH", size: 1536, created_by: "DEMOUSER", created_at: "20260309101127", changed_by: "DEMOUSER", changed_at: "20260309101127" },
];

const trfc = [
  { tid: "0A0B0C0D1E2F65F1A0010001", luw_count: "1", dest: "DEMO_QAS_100", function: "Z_DEMO_SALES_ORDER_REPLICATE", status: "CPICERR", error_text: "Connection to partner 'demo-qas' broken", user: "DEMOUSER", date: D, time: "092455", retries: 3, tcode: "ZDEMO_ORDER", host: "demohost01" },
  { tid: "0A0B0C0D1E2F65F1A0010002", luw_count: "1", dest: "DEMO_QAS_100", function: "Z_DEMO_SALES_ORDER_REPLICATE", status: "CPICERR", error_text: "Connection to partner 'demo-qas' broken", user: "DEMOUSER", date: D, time: "092731", retries: 3, tcode: "ZDEMO_ORDER", host: "demohost01" },
  { tid: "0A0B0C0D1E2F65F1A0010003", luw_count: "1", dest: "DEMO_WAREHOUSE", function: "Z_DEMO_STOCK_POST", status: "SYSFAIL", error_text: "Material DEMO-4711 is locked by user BATCHUSER", user: "BATCHUSER", date: D, time: "060214", retries: 1, tcode: "", host: "demohost02" },
  { tid: "0A0B0C0D1E2F65F1A0010004", luw_count: "2", dest: "DEMO_WAREHOUSE", function: "Z_DEMO_STOCK_POST", status: "RECORDED", error_text: "", user: "BATCHUSER", date: D, time: "060215", retries: 0, tcode: "", host: "demohost02" },
  { tid: "0A0B0C0D1E2F65F1A0010005", luw_count: "1", dest: "DEMO_ARCHIVE", function: "Z_DEMO_DOCUMENT_STORE", status: "SYSFAIL", error_text: "Repository DEMO_A1 is not available", user: "TESTUSER01", date: D1, time: "163401", retries: 5, tcode: "ZDEMO_DOC", host: "demohost01" },
];

const queuesOut = [
  { client: CLIENT, qname: "ZDEMO_ORDER_0001", dest: "DEMO_QAS_100", qstate: "SYSFAIL", qdeep: 14, errmess: "Order 4500001234 does not exist in the target" },
  { client: CLIENT, qname: "ZDEMO_ORDER_0002", dest: "DEMO_QAS_100", qstate: "READY", qdeep: 3, errmess: "" },
  { client: CLIENT, qname: "ZDEMO_STOCK_D001", dest: "DEMO_WAREHOUSE", qstate: "CPICERR", qdeep: 42, errmess: "Connection to partner 'demo-wh' broken" },
  { client: CLIENT, qname: "ZDEMO_STOCK_D002", dest: "DEMO_WAREHOUSE", qstate: "RUNNING", qdeep: 7, errmess: "" },
  { client: CLIENT, qname: "ZDEMO_PRICE", dest: "DEMO_QAS_100", qstate: "STOP", qdeep: 120, errmess: "" },
];

const queuesIn = [
  { client: CLIENT, qname: "ZDEMO_DELIVERY_D001", dest: "", qstate: "SYSFAIL", qdeep: 5, errmess: "Delivery 0080450118 is being processed by DEMOUSER" },
  { client: CLIENT, qname: "ZDEMO_DELIVERY_D002", dest: "", qstate: "READY", qdeep: 2, errmess: "" },
  { client: CLIENT, qname: "ZDEMO_CONFIRMATION", dest: "", qstate: "WAITING", qdeep: 18, errmess: "" },
];

const idocs = [
  { docnum: "0000000000812041", status: "51", direction: "2", message_type: "ORDERS", basic_type: "ORDERS05", sender_port: "DEMOPORT01", sender_type: "LS", sender_partner: "DEMOSHOP", receiver_port: "SAPDEV", receiver_type: "LS", receiver_partner: "DEVCLNT100", created_date: D, created_time: "093012", changed_date: D, changed_time: "093014" },
  { docnum: "0000000000812040", status: "53", direction: "2", message_type: "ORDERS", basic_type: "ORDERS05", sender_port: "DEMOPORT01", sender_type: "LS", sender_partner: "DEMOSHOP", receiver_port: "SAPDEV", receiver_type: "LS", receiver_partner: "DEVCLNT100", created_date: D, created_time: "092955", changed_date: D, changed_time: "092957" },
  { docnum: "0000000000812039", status: "03", direction: "1", message_type: "DESADV", basic_type: "DELVRY03", sender_port: "SAPDEV", sender_type: "LS", sender_partner: "DEVCLNT100", receiver_port: "DEMOPORT02", receiver_type: "KU", receiver_partner: "D-10042", created_date: D, created_time: "091833", changed_date: D, changed_time: "091834" },
  { docnum: "0000000000812038", status: "64", direction: "2", message_type: "MATMAS", basic_type: "MATMAS05", sender_port: "DEMOPORT03", sender_type: "LS", sender_partner: "DEMOPIM", receiver_port: "SAPDEV", receiver_type: "LS", receiver_partner: "DEVCLNT100", created_date: D, created_time: "084501", changed_date: D, changed_time: "084501" },
];

const idocStatus = [
  { counter: "1", date: D, time: "093012", status: "50", status_text: "IDoc added", text: "IDoc added", msgtype: "S", msgid: "E0", msgno: "050", user: "BATCHUSER", program: "SAPLEDI1" },
  { counter: "2", date: D, time: "093013", status: "64", status_text: "IDoc ready to be transferred to application", text: "IDoc ready to be transferred to application", msgtype: "S", msgid: "E0", msgno: "064", user: "BATCHUSER", program: "SAPLEDI1" },
  { counter: "3", date: D, time: "093014", status: "62", status_text: "IDoc passed to application", text: "IDoc passed to application", msgtype: "S", msgid: "E0", msgno: "062", user: "BATCHUSER", program: "SAPLBDRC" },
  { counter: "4", date: D, time: "093014", status: "51", status_text: "Application document not posted", text: "Material DEMO-4711 is not maintained for plant D001", msgtype: "E", msgid: "ZDEMO", msgno: "041", user: "BATCHUSER", program: "Z_DEMO_ORDER_IN", segment: "000004", field: "IDTNR" },
];

const dumps = [
  { date: D, time: "092455", host: "demohost01", user: "DEMOUSER", client: CLIENT, modno: "3", runtime_error: "MESSAGE_TYPE_X", program: "Z_DEMO_SALES_ORDER_REPLICATE" },
  { date: D, time: "060311", host: "demohost02", user: "BATCHUSER", client: CLIENT, modno: "11", runtime_error: "TIME_OUT", program: "Z_DEMO_STOCK_RECONCILE" },
  { date: D, time: "054402", host: "demohost01", user: "TESTUSER01", client: CLIENT, modno: "5", runtime_error: "ITAB_LINE_NOT_FOUND", program: "ZCL_DEMO_DOCUMENT_STORE=======CP" },
  { date: D, time: "031918", host: "demohost01", user: "TESTUSER01", client: CLIENT, modno: "2", runtime_error: "CONVT_NO_NUMBER", program: "Z_DEMO_PRICE_UPDATE" },
  { date: D, time: "013044", host: "demohost02", user: "DEMOUSER", client: "200", modno: "7", runtime_error: "OBJECTS_OBJREF_NOT_ASSIGNED", program: "ZCL_DEMO_ORDER_IMPORT=========CP" },
  { date: D, time: "001207", host: "demohost02", user: "BATCHUSER", client: CLIENT, modno: "12", runtime_error: "DBSQL_DUPLICATE_KEY_ERROR", program: "Z_DEMO_NIGHTLY_IMPORT_OF_ORDERS" },
];

const workItems = [
  { workitem_id: "000000481201", task_id: "TS00008267", text: "Release purchase requisition 0010004711 (demo)", status: "READY", priority: "3", created_date: D, created_time: "090211", due_date: "20260313", due_time: "170000", creator: "TESTUSER01", is_decision: "X" },
  { workitem_id: "000000481187", task_id: "TS90000012", text: "Check the delivery block of order 4500001234", status: "SELECTED", priority: "5", created_date: D, created_time: "081944", creator: "DEMOUSER" },
  { workitem_id: "000000481102", task_id: "TS00008267", text: "Approve the leave request of TESTUSER02, 23.03. - 27.03.", status: "READY", priority: "5", created_date: D1, created_time: "152802", creator: "TESTUSER02", forwarded_by: "TESTUSER01", is_decision: "X" },
];

const workItemDetail = {
  workitem_id: "000000481201",
  description: "Purchase requisition 0010004711 of TESTUSER01 waits for your release.\nTotal value 1,280.00 EUR, cost center DEMO-1000, 2 items.",
  t_container: [
    { n: "Requisition", v: "0010004711" },
    { n: "Requester", v: "TESTUSER01" },
    { n: "TotalValue", v: "1280.00 EUR" },
    { n: "CostCenter", v: "DEMO-1000" },
  ],
  t_object: [{ category: "BO", type: "BUS2105", key: "0010004711" }],
  is_decision: "X",
  decision_title: "Release purchase requisition 0010004711?",
  t_alternative: [
    { key: "0001", text: "Release" },
    { key: "0002", text: "Reject" },
    { key: "0003", text: "Back to the requester" },
  ],
};

export const STUBS = {
  // the runtime is no ABAP Cloud system, and DEMOUSER may use every tool
  check_abap_cloud: () => "",
  auth_check: () => "X",
  auth_check_tcode: () => "X",
  auth_check_table_display: () => "X",

  bal_search: () => logs,
  bal_read_by_handle: () => logMessages,

  tr_get_requests: () => requests,
  tr_get_target_systems: () => ["QAS"],

  job_search: () => jobs,

  changdoc_read: () => changes,

  numrange_get_intervals: () => intervals,

  lock_read: () => locks,
  lock_get_objects: () => [
    { name: "EZDEMO_ORDER", tabname: "ZDEMO_ORDER_H" },
    { name: "EZDEMO_PRICE", tabname: "ZDEMO_PRICE" },
    { name: "EZDEMO_STOCK", tabname: "ZDEMO_STOCK" },
  ],
  sys_get_clients: () => [
    { client: CLIENT, text: "Demo development" },
    { client: "200", text: "Demo test" },
  ],
  user_get_list: () => [
    { name: "BATCHUSER", full_name: "Batch user (demo)" },
    { name: "DEMOUSER", full_name: "Demo user" },
    { name: "TESTUSER01", full_name: "Test user 01" },
  ],

  bds_list: () => documents,
  bds_list_classes: () => [
    { classname: "ZDEMO_ORDER", classtype: "BO", link_table: "BDS_CONN05" },
    { classname: "ZCL_DEMO_DELIVERY", classtype: "CL", link_table: "BDS_CONN05" },
  ],
  bds_list_keys: () => ["4500001234", "4500001236"],

  trfc_search: () => trfc,
  qrfc_out_get_overview: () => queuesOut,
  qrfc_in_get_overview: () => queuesIn,

  idoc_search: () => idocs,
  idoc_get_status: () => idocStatus,

  dump_search: () => dumps,

  wf_get_worklist: () => workItems,
  wf_get_detail: () => workItemDetail,
};

/*
 * The demo tables of the table tools. Those read the dictionary and the
 * database themselves (RTTI and ABAP SQL, which the runtime has), so they
 * get what a system would have: a dictionary entry and rows in SQLite.
 * fields: [ name, type, length ] - C character, D date, N numeric text.
 */
export const TABLES = [
  {
    name: "ZDEMO_PLANT",
    fields: [["MANDT", "C", 3], ["PLANT", "C", 4], ["NAME", "C", 30], ["CITY", "C", 25], ["COUNTRY", "C", 3], ["CURRENCY", "C", 5], ["CALENDAR", "C", 2], ["ACTIVE", "C", 1], ["VALID_FROM", "D", 8]],
    keys: ["MANDT", "PLANT"],
    rows: [
      ["D001", "Demo Plant North", "Northville", "DE", "EUR", "D1", "X", "20200101"],
      ["D002", "Demo Plant South", "Southbridge", "DE", "EUR", "D1", "X", "20200101"],
      ["D003", "Demo Distribution Center", "Riverton", "NL", "EUR", "N1", "X", "20210701"],
      ["D004", "Demo Plant West", "Westhaven", "FR", "EUR", "F1", "X", "20220401"],
      ["D005", "Demo Assembly Line", "Lakeside", "US", "USD", "U1", "X", "20230101"],
      ["D006", "Demo Spare Parts Store", "Hillcrest", "GB", "GBP", "G1", "", "20190101"],
      ["D007", "Demo Test Plant", "Sampletown", "CH", "CHF", "C1", "", "20260301"],
    ],
  },
  {
    name: "ZDEMO_PLANT_T",
    fields: [["MANDT", "C", 3], ["SPRAS", "C", 1], ["PLANT", "C", 4], ["TEXT", "C", 40]],
    keys: ["MANDT", "SPRAS", "PLANT"],
    rows: [
      ["E", "D001", "Demo Plant North"],
      ["E", "D002", "Demo Plant South"],
      ["E", "D003", "Demo Distribution Center"],
      ["D", "D001", "Demo-Werk Nord"],
      ["D", "D002", "Demo-Werk Sued"],
    ],
  },
  {
    name: "ZDEMO_SHIP_COND",
    fields: [["MANDT", "C", 3], ["COND", "C", 2], ["DESCRIPTION", "C", 30], ["DAYS", "N", 3]],
    keys: ["MANDT", "COND"],
    rows: [
      ["01", "Standard", "005"],
      ["02", "Express", "002"],
      ["03", "Pick-up", "000"],
    ],
  },
];

/**
 * What the tools need besides the stubs, once the runtime is up: the demo
 * tables in the dictionary of the runtime and in its database, their rows
 * in the logon client - and DD02L, which the table transfer and the mass
 * transport read for the kind of a table (transparent, customizing,
 * client-dependent) and for the tables of a pattern.
 */
export async function prepare({ abap }) {
  const client = abap.builtin.sy.get().mandt.get();
  const dd02l = {
    name: "DD02L",
    fields: [["TABNAME", "C", 30], ["AS4LOCAL", "C", 1], ["AS4VERS", "N", 4], ["TABCLASS", "C", 8], ["CONTFLAG", "C", 1], ["CLIDEP", "C", 1]],
    keys: ["TABNAME", "AS4LOCAL", "AS4VERS"],
    rows: TABLES.map((t) => [t.name, "A", "0000", "TRANSP", "C", "X"]),
  };
  const db = abap.context.databaseConnections["DEFAULT"];
  const quote = (v) => `'${String(v).replaceAll("'", "''")}'`;
  for (const table of [...TABLES, dd02l]) {
    const type = () =>
      new abap.types.Structure(
        Object.fromEntries(
          table.fields.map(([name, kind, length]) => [
            name.toLowerCase(),
            kind === "D" ? new abap.types.Date() : kind === "N" ? new abap.types.Numc({ length }) : new abap.types.Character(length),
          ]),
        ),
        table.name,
        table.name,
      );
    abap.DDIC[table.name] = { objectType: "TABL", type, keyFields: table.keys, description: table.name };
    const columns = table.fields.map(([name, kind, length]) => `'${name.toLowerCase()}' NCHAR(${length})${kind === "C" ? " COLLATE RTRIM" : ""}`);
    const keys = table.keys.map((k) => `'${k.toLowerCase()}'`).join(",");
    await db.execute(`CREATE TABLE '${table.name.toLowerCase()}' (${columns.join(", ")}, PRIMARY KEY(${keys}));`);
    for (const row of table.rows) {
      const values = table.fields[0][0] === "MANDT" ? [client, ...row] : row;
      await db.execute(`INSERT INTO '${table.name.toLowerCase()}' VALUES (${values.map(quote).join(", ")});`);
    }
  }
}
