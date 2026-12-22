import fs from "node:fs";

// Replace only the SAP job readers in the disposable toolkit checkout.
// The app still handles selection, status labels, navigation and log display.
export function installJobs(path) {
  let abap = fs.readFileSync(path, "utf8");
  function replace(name, source) {
    const pattern = new RegExp("METHOD " + name + "\\.[\\s\\S]*?ENDMETHOD\\.", "gi");
    if (abap.match(pattern)?.length !== 1) throw Error("Check toolkit method " + name);
    abap = abap.replace(pattern, "METHOD " + name + ".\n" + source + "\n  ENDMETHOD.");
  }
  replace("job_search", `
    DATA job TYPE ty_s_job_info.
    job-user = sy-uname.
    job-start_date = sy-datum.
    IF ( date_from IS NOT INITIAL AND date_from > sy-datum ) OR
       ( date_to IS NOT INITIAL AND date_to < sy-datum ).
      RETURN.
    ENDIF.
    DO 3 TIMES.
      CASE sy-index.
        WHEN 1.
          job-jobname = 'ZDEMO_BILLING'.
          job-jobcount = '00000003'.
          job-status = 'A'.
          job-start_time = '091500'.
          job-end_time = '091523'.
        WHEN 2.
          job-jobname = 'ZDEMO_DELIVERY'.
          job-jobcount = '00000002'.
          job-status = 'F'.
          job-start_time = '090000'.
          job-end_time = '090147'.
        WHEN 3.
          job-jobname = 'ZDEMO_STOCK'.
          job-jobcount = '00000001'.
          job-status = 'F'.
          job-start_time = '083000'.
          job-end_time = '083045'.
      ENDCASE.
      job-end_date = job-start_date.
      IF job-jobname IN t_name AND job-user IN t_user AND job-status IN t_status.
        APPEND job TO result.
      ENDIF.
    ENDDO.`);
  replace("job_get_log", `
    DATA entry TYPE ty_s_job_log.
    entry-date = sy-datum.
    entry-msgtype = 'S'.
    CASE jobname.
      WHEN 'ZDEMO_BILLING'.
        entry-time = '091523'.
        entry-msgtype = 'E'.
        entry-text = 'Billing cancelled: missing price for item 20'.
      WHEN 'ZDEMO_DELIVERY'.
        entry-time = '090147'.
        entry-text = 'Created 18 deliveries'.
      WHEN 'ZDEMO_STOCK'.
        entry-time = '083045'.
        entry-text = 'Stock updated for 42 materials'.
      WHEN OTHERS.
        RETURN.
    ENDCASE.
    APPEND entry TO result.`);
  fs.writeFileSync(path, abap);
}
