"! The application log - what SLG1 shows in SAP GUI: the logs of an object,
"! subobject, external number, user and time span, and the messages of the
"! log chosen in the list below it. Read-only; Standard ABAP and ABAP Cloud.
"!
"! Start with ?app_start=z2ui5_cl_asc_app_log (start parameters object,
"! subobject and id preset the selection), or nav_app_call( factory( ) ).
"! Embedded like z2ui5_cl_asc_app_maint: an embedder sets mo_parent_view to
"! the node the app renders into before every main( ) and displays its view
"! again when mv_view_display is set.
CLASS z2ui5_cl_asc_app_log DEFINITION
  PUBLIC
  FINAL
  CREATE PUBLIC.

  PUBLIC SECTION.
    INTERFACES z2ui5_if_app.

    TYPES:
      "! the select-options - the fields of the log header they filter
      BEGIN OF ty_s_sel,
        object      TYPE string,
        subobject   TYPE string,
        external_id TYPE string,
        user        TYPE string,
      END OF ty_s_sel.

    "! the embedding: set by the app, the embedder displays its view again
    "! and clears it
    " abap2ui5lint-disable-next-line unbound-public-attribute -- the embedding contract: read by an embedder
    DATA mv_view_display TYPE abap_bool.
    "! the embedding: the node this app renders into - set by the embedder
    "! before every main( ); unbound, the app displays a view of its own
    " abap2ui5lint-disable-next-line nonserializable-attribute -- set by the embedder each roundtrip
    DATA mo_parent_view TYPE REF TO z2ui5_cl_ui5_view_builder.

    "! the select-options with selection variants
    DATA mo_filter    TYPE REF TO z2ui5_cl_utk_var_filter.
    "! the time span, as the DatePicker writes it (yyyyMMdd)
    DATA mv_date_from TYPE string.
    DATA mv_date_to   TYPE string.
    "! the logs found
    DATA mt_log       TYPE z2ui5_cl_utk_util_context=>ty_t_bal_header.
    "! the messages of the chosen log, embedded below the list
    DATA mo_log       TYPE REF TO z2ui5_cl_utk_pop_log.

    "! the tool, its selection preset with an object, subobject and external
    "! number - each empty: no preset
    CLASS-METHODS factory
      IMPORTING
        i_object      TYPE clike OPTIONAL
        i_subobject   TYPE clike OPTIONAL
        i_id          TYPE clike OPTIONAL
      RETURNING
        VALUE(result) TYPE REF TO z2ui5_cl_asc_app_log.

    "! the logs of a search narrowed down to the select-options - bal_search
    "! takes a single value per field, the ranges are applied here - and to
    "! the log objects the user may see (z2ui5_if_asc_auth), newest first, at
    "! most max_rows; more: there were more
    CLASS-METHODS filter_logs
      IMPORTING
        filter   TYPE z2ui5_cl_utk_util_context=>ty_t_filter_multi
        max_rows TYPE i DEFAULT 500
      EXPORTING
        more     TYPE abap_bool
      CHANGING
        logs     TYPE z2ui5_cl_utk_util_context=>ty_t_bal_header.

  PROTECTED SECTION.
    CONSTANTS mc_max_rows TYPE i VALUE 500.

    DATA client TYPE REF TO z2ui5_if_client.
    DATA mv_check_authorized TYPE abap_bool.
    DATA ms_preset TYPE ty_s_sel.
    DATA mv_log_title TYPE string.

    METHODS on_init.
    METHODS on_event.
    METHODS on_search.
    METHODS on_select.
    METHODS view_display.

  PRIVATE SECTION.
ENDCLASS.


CLASS z2ui5_cl_asc_app_log IMPLEMENTATION.

  METHOD factory.

    CREATE OBJECT result.
    result->ms_preset-object      = i_object.
    result->ms_preset-subobject   = i_subobject.
    result->ms_preset-external_id = i_id.

  ENDMETHOD.

  METHOD filter_logs.

    DATA lt_object TYPE string_table.
    DATA lt_denied TYPE string_table.
    DATA ls_log TYPE z2ui5_cl_utk_util_context=>ty_s_bal_header.
    DATA lv_index TYPE i.

    more = abap_false.
    z2ui5_cl_utk_util_context=>filter_itab( EXPORTING filter = filter
                                            CHANGING  val    = logs ).

    " the hook once per log object
    LOOP AT logs INTO ls_log.
      READ TABLE lt_object WITH KEY table_line = ls_log-object TRANSPORTING NO FIELDS.
      IF sy-subrc = 0.
        CONTINUE.
      ENDIF.
      INSERT ls_log-object INTO TABLE lt_object.
      IF z2ui5_cl_asc_auth=>check( action = z2ui5_if_asc_auth=>cs_action-log_display
                                   object = ls_log-object ) = abap_false.
        INSERT ls_log-object INTO TABLE lt_denied.
      ENDIF.
    ENDLOOP.

    LOOP AT logs INTO ls_log.
      lv_index = sy-tabix.
      READ TABLE lt_denied WITH KEY table_line = ls_log-object TRANSPORTING NO FIELDS.
      IF sy-subrc = 0.
        DELETE logs INDEX lv_index.
      ENDIF.
    ENDLOOP.

    SORT logs BY log_date DESCENDING log_time DESCENDING.
    IF max_rows > 0 AND lines( logs ) > max_rows.
      lv_index = max_rows + 1.
      DELETE logs FROM lv_index.
      more = abap_true.
    ENDIF.

  ENDMETHOD.

  METHOD z2ui5_if_app~main.

    DATA lx_error TYPE REF TO cx_root.

    me->client = client.

    TRY.
        IF mo_filter IS NOT BOUND.
          on_init( ).
          RETURN.
        ENDIF.

        " the select-options handle their own events and popups
        IF mo_filter->main( client ) = abap_true.
          IF client->check_on_navigated( ) = abap_true.
            view_display( ).
          ENDIF.
          RETURN.
        ENDIF.

        IF client->check_on_navigated( ) = abap_true.
          view_display( ).
          RETURN.
        ENDIF.

        on_event( ).

      CATCH cx_root INTO lx_error.
        client->message_box_display( text = lx_error->get_text( )
                                     type = `error` ).
    ENDTRY.

  ENDMETHOD.

  METHOD on_init.

    DATA ls_sel TYPE ty_s_sel.
    DATA ls_variant TYPE z2ui5_cl_utk_var_db=>ty_s_db.
    DATA lv_from TYPE d.
    FIELD-SYMBOLS <filter> TYPE z2ui5_cl_utk_util_context=>ty_s_filter_multi.

    mv_check_authorized = z2ui5_cl_asc_auth=>check( z2ui5_if_asc_auth=>cs_action-log_display ).

    " a start by URL or tile presets the selection like factory( ) does
    IF mo_parent_view IS NOT BOUND AND ms_preset IS INITIAL.
      ms_preset-object      = client->get_start_param( `object` ).
      ms_preset-subobject   = client->get_start_param( `subobject` ).
      ms_preset-external_id = client->get_start_param( `id` ).
    ENDIF.

    ls_variant-handle01 = `ZASC_LOG`.
    mo_filter = z2ui5_cl_utk_var_filter=>factory_by_data( val       = ls_sel
                                                          s_variant = ls_variant ).
    mo_filter->ms_result-tab_name = `Log`.

    LOOP AT mo_filter->ms_result-t_filter ASSIGNING <filter>.
      CASE <filter>-name.
        WHEN `OBJECT`.
          <filter>-t_range = z2ui5_cl_asc_sel=>range_by_input( to_upper( ms_preset-object ) ).
        WHEN `SUBOBJECT`.
          <filter>-t_range = z2ui5_cl_asc_sel=>range_by_input( to_upper( ms_preset-subobject ) ).
        WHEN `EXTERNAL_ID`.
          <filter>-t_range = z2ui5_cl_asc_sel=>range_by_input( ms_preset-external_id ).
        WHEN OTHERS.
          CONTINUE.
      ENDCASE.
      <filter>-t_token = z2ui5_cl_utk_util_context=>filter_get_token_t_by_range_t( <filter>-t_range ).
    ENDLOOP.

    " the last week, as SLG1 proposes the day
    lv_from = z2ui5_cl_utk_util_context=>sy_get( )-datum - 7.
    mv_date_from = lv_from.
    mv_date_to   = z2ui5_cl_utk_util_context=>sy_get( )-datum.

    IF mv_check_authorized = abap_true AND ms_preset IS NOT INITIAL.
      on_search( ).
    ENDIF.

    view_display( ).

  ENDMETHOD.

  METHOD on_event.

    CASE client->get_event( ).

      WHEN `LOG_SEARCH`.
        on_search( ).
        view_display( ).

      WHEN `LOG_SELECT`.
        on_select( ).
        view_display( ).

      WHEN z2ui5_cl_utk_pop_log=>cs_event-filter.
        " the type filter of the message list - it reacts while rendering
        view_display( ).

      WHEN `LOG_CLOSE_MESSAGES`.
        CLEAR: mo_log, mv_log_title.
        view_display( ).

      WHEN `BACK`.
        client->nav_app_leave( ).

    ENDCASE.

  ENDMETHOD.

  METHOD on_search.

    DATA lt_filter TYPE z2ui5_cl_utk_util_context=>ty_t_filter_multi.
    DATA lv_from TYPE d.
    DATA lv_to TYPE d.
    DATA lv_more TYPE abap_bool.

    IF mv_check_authorized = abap_false.
      RETURN.
    ENDIF.

    CLEAR: mt_log, mo_log, mv_log_title.
    lt_filter = mo_filter->ms_result-t_filter.
    lv_from = z2ui5_cl_asc_sel=>date( mv_date_from ).
    lv_to   = z2ui5_cl_asc_sel=>date( mv_date_to ).

    mt_log = z2ui5_cl_utk_util_context=>bal_search(
                 object    = z2ui5_cl_asc_sel=>single( filter = lt_filter
                                                       name   = `OBJECT` )
                 subobject = z2ui5_cl_asc_sel=>single( filter = lt_filter
                                                       name   = `SUBOBJECT` )
                 id        = z2ui5_cl_asc_sel=>single( filter = lt_filter
                                                       name   = `EXTERNAL_ID` )
                 date_from = lv_from
                 date_to   = lv_to
                 user      = z2ui5_cl_asc_sel=>single( filter = lt_filter
                                                       name   = `USER` ) ).

    filter_logs( EXPORTING filter   = lt_filter
                           max_rows = mc_max_rows
                 IMPORTING more     = lv_more
                 CHANGING  logs     = mt_log ).
    IF lv_more = abap_true.
      client->message_toast_display( |Only the newest { mc_max_rows } logs are shown| ).
    ELSEIF mt_log IS INITIAL.
      client->message_toast_display( `No logs match the selection` ).
    ENDIF.

  ENDMETHOD.

  METHOD on_select.

    DATA ls_log TYPE z2ui5_cl_utk_util_context=>ty_s_bal_header.

    " the browser names the row, the log itself comes from the list read here
    READ TABLE mt_log INTO ls_log WITH KEY log_handle = client->get_event_arg( ).
    IF sy-subrc <> 0.
      RETURN.
    ENDIF.
    IF z2ui5_cl_asc_auth=>check( action = z2ui5_if_asc_auth=>cs_action-log_display
                                 object = ls_log-object ) = abap_false.
      client->message_box_display( text = |You are not authorized to display the logs of { ls_log-object }.|
                                   type = `error` ).
      RETURN.
    ENDIF.

    " bal_read reads the messages of every log with this object, subobject
    " and external number - the util has no read by log handle
    mo_log = z2ui5_cl_utk_pop_log=>factory( i_object    = ls_log-object
                                            i_subobject = ls_log-subobject
                                            i_id        = ls_log-external_id ).
    mv_log_title = |Messages - { ls_log-object } { ls_log-subobject } { ls_log-external_id }|.

  ENDMETHOD.

  METHOD view_display.

    DATA view TYPE REF TO z2ui5_cl_ui5_view_builder.
    DATA page TYPE REF TO z2ui5_cl_ui5_view_builder.
    DATA content TYPE REF TO z2ui5_cl_ui5_view_builder.
    DATA list TYPE REF TO z2ui5_cl_ui5_view_builder.
    DATA ls_log TYPE z2ui5_cl_utk_util_context=>ty_s_bal_header.
    DATA lv_counted TYPE abap_bool.
    DATA panel TYPE REF TO z2ui5_cl_ui5_view_builder.

    IF mo_parent_view IS BOUND.
      page = mo_parent_view.
    ELSE.
      view = z2ui5_cl_ui5_view_builder=>factory(
          )->ele( n = `View` ns = `mvc`
              )->a( n = `xmlns`        v = `sap.m`
              )->a( n = `xmlns:mvc`    v = `sap.ui.core.mvc`
              )->a( n = `displayBlock` v = `true`
              )->a( n = `height`       v = `100%` ).
      page = view->ele( `Shell`
          )->ele( `Page`
              )->a( n = `title`          v = `Application Log`
              )->a( n = `navButtonPress` v = client->_event( `BACK` )
              )->a( n = `showNavButton`  b = client->check_app_prev_stack( ) ).
    ENDIF.

    content = page->ele( `VBox`
        )->a( n = `class` v = `sapUiSmallMargin` ).

    IF mv_check_authorized = abap_false.
      content->tag( `MessageStrip`
          )->a( n = `text`     v = `You are not authorized to display application logs (transaction SLG1).`
          )->a( n = `type`     v = `Error`
          )->a( n = `showIcon` b = abap_true ).
    ELSE.

      content->ele( `HBox`
          )->a( n = `alignItems` v = `Center`
          )->tag( `Label`
              )->a( n = `text`  v = `From`
              )->a( n = `class` v = `sapUiTinyMarginEnd`
          )->tag( `DatePicker`
              )->a( n = `value`       v = client->_bind( mv_date_from )
              )->a( n = `valueFormat` v = `yyyyMMdd`
              )->a( n = `width`       v = `12rem`
              )->a( n = `class`       v = `sapUiSmallMarginEnd`
          )->tag( `Label`
              )->a( n = `text`  v = `To`
              )->a( n = `class` v = `sapUiTinyMarginEnd`
          )->tag( `DatePicker`
              )->a( n = `value`       v = client->_bind( mv_date_to )
              )->a( n = `valueFormat` v = `yyyyMMdd`
              )->a( n = `width`       v = `12rem`
              )->a( n = `class`       v = `sapUiSmallMarginEnd`
          )->tag( `Button`
              )->a( n = `text`  v = `Search`
              )->a( n = `icon`  v = `sap-icon://search`
              )->a( n = `type`  v = `Emphasized`
              )->a( n = `press` v = client->_event( `LOG_SEARCH` ) ).

      mo_filter->set_output( client = client
                             view   = content ).

      " bal_search leaves the number of messages empty (BALHDR has it, the
      " util does not map it) - the column is shown once it is filled
      LOOP AT mt_log INTO ls_log WHERE msg_count > 0.
        lv_counted = abap_true.
        EXIT.
      ENDLOOP.

      list = content->ele( `Table`
          )->a( n = `headerText` v = `Logs`
          )->a( n = `noDataText` v = `No logs - choose a selection and press Search`
          )->a( n = `growing`    b = abap_true
          )->a( n = `items`      v = client->_bind( mt_log ) ).

      list->ele( `columns`
          )->ele( `Column`
              )->tag( `Text`
                  )->a( n = `text` v = `Date`
          )->end(
          )->ele( `Column`
              )->tag( `Text`
                  )->a( n = `text` v = `Time`
          )->end(
          )->ele( `Column`
              )->tag( `Text`
                  )->a( n = `text` v = `User`
          )->end(
          )->ele( `Column`
              )->tag( `Text`
                  )->a( n = `text` v = `Object`
          )->end(
          )->ele( `Column`
              )->tag( `Text`
                  )->a( n = `text` v = `Subobject`
          )->end(
          )->ele( `Column`
              )->tag( `Text`
                  )->a( n = `text` v = `External ID`
          )->end(
          )->ele( `Column`
              )->a( n = `hAlign`  v = `End`
              )->a( n = `visible` b = lv_counted
              )->tag( `Text`
                  )->a( n = `text` v = `Messages` ).

      list->ele( `items`
          )->ele( `ColumnListItem`
              )->a( n = `type`  v = `Active`
              )->a( n = `press` v = client->_event( val = `LOG_SELECT`
                                                    arg = `${LOG_HANDLE}` )
              )->ele( `cells`
                  )->tag( `Text`
                      )->a( n = `text` v = `{LOG_DATE}`
                  )->tag( `Text`
                      )->a( n = `text` v = `{LOG_TIME}`
                  )->tag( `Text`
                      )->a( n = `text` v = `{USER}`
                  )->tag( `Text`
                      )->a( n = `text` v = `{OBJECT}`
                  )->tag( `Text`
                      )->a( n = `text` v = `{SUBOBJECT}`
                  )->tag( `Text`
                      )->a( n = `text` v = `{EXTERNAL_ID}`
                  )->tag( `Text`
                      )->a( n = `text` v = `{MSG_COUNT}` ).

      IF mo_log IS BOUND.
        panel = content->ele( `Panel`
            )->a( n = `class` v = `sapUiSmallMarginTop` ).
        panel->ele( `headerToolbar`
            )->ele( `Toolbar`
                )->tag( `Title`
                    )->a( n = `text` t = mv_log_title
                )->tag( `ToolbarSpacer`
                )->tag( `Button`
                    )->a( n = `icon`    v = `sap-icon://decline`
                    )->a( n = `tooltip` v = `Close the messages`
                    )->a( n = `type`    v = `Transparent`
                    )->a( n = `press`   v = client->_event( `LOG_CLOSE_MESSAGES` ) ).
        " the message list of ui-toolkit, embedded: it renders into the panel
        mo_log->mo_parent_view = panel->ele( `content` ).
        mo_log->z2ui5_if_app~main( client ).
        " the node is this roundtrip's only - never kept in the draft
        CLEAR: mo_log->mv_view_display, mo_log->mo_parent_view.
      ENDIF.

    ENDIF.

    IF mo_parent_view IS BOUND.
      mv_view_display = abap_true.
    ELSE.
      client->view_display( view->stringify( ) ).
    ENDIF.

  ENDMETHOD.

ENDCLASS.
