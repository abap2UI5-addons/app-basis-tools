CLASS ltd_auth DEFINITION FINAL FOR TESTING.
  PUBLIC SECTION.
    INTERFACES z2ui5_if_asc_auth.
ENDCLASS.


CLASS ltd_auth IMPLEMENTATION.

  METHOD z2ui5_if_asc_auth~check_authorized.
    " every log object but ZSECRET
    result = boolc( object <> `ZSECRET` ).
  ENDMETHOD.

ENDCLASS.


CLASS ltcl_log DEFINITION FINAL FOR TESTING
  DURATION SHORT
  RISK LEVEL HARMLESS.

  PRIVATE SECTION.
    DATA mt_log TYPE z2ui5_cl_utk_util_context=>ty_t_bal_header.

    METHODS setup.
    METHODS teardown.
    METHODS range_applied FOR TESTING.
    METHODS denied_object_left_out FOR TESTING.
    METHODS newest_first_and_cut FOR TESTING.
ENDCLASS.


CLASS ltcl_log IMPLEMENTATION.

  METHOD setup.

    DATA lo_auth TYPE REF TO ltd_auth.
    DATA ls_log TYPE z2ui5_cl_utk_util_context=>ty_s_bal_header.

    CREATE OBJECT lo_auth.
    z2ui5_cl_asc_auth=>set_instance( lo_auth ).

    ls_log-log_handle = `1`.
    ls_log-object     = `ZAPP`.
    ls_log-subobject  = `IMPORT`.
    ls_log-log_date   = '20261101'.
    INSERT ls_log INTO TABLE mt_log.
    ls_log-log_handle = `2`.
    ls_log-subobject  = `EXPORT`.
    ls_log-log_date   = '20261103'.
    INSERT ls_log INTO TABLE mt_log.
    ls_log-log_handle = `3`.
    ls_log-object     = `ZSECRET`.
    ls_log-log_date   = '20261102'.
    INSERT ls_log INTO TABLE mt_log.

  ENDMETHOD.

  METHOD teardown.
    z2ui5_cl_asc_auth=>set_instance( ).
  ENDMETHOD.

  METHOD range_applied.

    DATA lt_filter TYPE z2ui5_cl_utk_util_context=>ty_t_filter_multi.
    DATA ls_filter TYPE z2ui5_cl_utk_util_context=>ty_s_filter_multi.
    DATA ls_log TYPE z2ui5_cl_utk_util_context=>ty_s_bal_header.

    ls_filter-name = `SUBOBJECT`.
    ls_filter-t_range = z2ui5_cl_asc_sel=>range_by_input( `IMP*` ).
    INSERT ls_filter INTO TABLE lt_filter.

    z2ui5_cl_asc_app_log=>filter_logs( EXPORTING filter = lt_filter
                                       CHANGING  logs   = mt_log ).

    cl_abap_unit_assert=>assert_equals( act = lines( mt_log )
                                        exp = 1 ).
    READ TABLE mt_log INTO ls_log INDEX 1.
    cl_abap_unit_assert=>assert_equals( act = ls_log-log_handle
                                        exp = `1` ).

  ENDMETHOD.

  METHOD denied_object_left_out.

    DATA lt_filter TYPE z2ui5_cl_utk_util_context=>ty_t_filter_multi.

    z2ui5_cl_asc_app_log=>filter_logs( EXPORTING filter = lt_filter
                                       CHANGING  logs   = mt_log ).

    cl_abap_unit_assert=>assert_equals( act = lines( mt_log )
                                        exp = 2 ).
    READ TABLE mt_log WITH KEY object = `ZSECRET` TRANSPORTING NO FIELDS.
    cl_abap_unit_assert=>assert_subrc( exp = 4 ).

  ENDMETHOD.

  METHOD newest_first_and_cut.

    DATA lt_filter TYPE z2ui5_cl_utk_util_context=>ty_t_filter_multi.
    DATA lv_more TYPE abap_bool.
    DATA ls_log TYPE z2ui5_cl_utk_util_context=>ty_s_bal_header.

    z2ui5_cl_asc_app_log=>filter_logs( EXPORTING filter   = lt_filter
                                                 max_rows = 1
                                       IMPORTING more     = lv_more
                                       CHANGING  logs     = mt_log ).

    cl_abap_unit_assert=>assert_true( lv_more ).
    cl_abap_unit_assert=>assert_equals( act = lines( mt_log )
                                        exp = 1 ).
    READ TABLE mt_log INTO ls_log INDEX 1.
    cl_abap_unit_assert=>assert_equals( act = ls_log-log_handle
                                        exp = `2` ).

  ENDMETHOD.

ENDCLASS.
