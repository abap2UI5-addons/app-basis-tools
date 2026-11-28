CLASS ltcl_file DEFINITION FINAL
  FOR TESTING RISK LEVEL HARMLESS DURATION SHORT.

  PRIVATE SECTION.
    TYPES:
      BEGIN OF ty_s_row,
        id     TYPE i,
        name   TYPE string,
        datum  TYPE d,
        zeit   TYPE t,
        amount TYPE p LENGTH 10 DECIMALS 2,
      END OF ty_s_row.
    TYPES ty_t_row TYPE STANDARD TABLE OF ty_s_row WITH EMPTY KEY.

    METHODS rows
      RETURNING
        VALUE(result) TYPE ty_t_row.

    METHODS roundtrip
      IMPORTING
        format        TYPE string
      RETURNING
        VALUE(result) TYPE ty_t_row.

    METHODS csv_roundtrip      FOR TESTING RAISING cx_static_check.
    METHODS json_roundtrip     FOR TESTING RAISING cx_static_check.
    METHODS xlsx_roundtrip     FOR TESTING RAISING cx_static_check.
    METHODS csv_fields         FOR TESTING RAISING cx_static_check.
    METHODS csv_iso_date       FOR TESTING RAISING cx_static_check.
    METHODS csv_value_no_fit   FOR TESTING RAISING cx_static_check.
    METHODS format_by_name     FOR TESTING RAISING cx_static_check.
    METHODS unknown_format     FOR TESTING RAISING cx_static_check.

ENDCLASS.


CLASS ltcl_file IMPLEMENTATION.

  METHOD rows.

    result = VALUE #( ( id = 1 name = `Alpha` datum = '20240229' zeit = '235959' amount = '12.50' )
                      ( id = 2 name = `Beta; "quoted"` datum = '20261128' zeit = '080000' amount = '-3.00' ) ).

  ENDMETHOD.

  METHOD roundtrip.

    DATA(ls_file) = z2ui5_cl_tc_file=>get_file( val    = rows( )
                                                format = format
                                                name   = `ZROWS` ).
    z2ui5_cl_tc_file=>get_rows( EXPORTING content = ls_file-content
                                          format  = format
                                CHANGING  result  = result ).

  ENDMETHOD.

  METHOD csv_roundtrip.

    cl_abap_unit_assert=>assert_equals( exp = rows( )
                                        act = roundtrip( z2ui5_cl_tc_file=>cs_format-csv ) ).

  ENDMETHOD.

  METHOD json_roundtrip.

    cl_abap_unit_assert=>assert_equals( exp = rows( )
                                        act = roundtrip( z2ui5_cl_tc_file=>cs_format-json ) ).

  ENDMETHOD.

  METHOD xlsx_roundtrip.

    cl_abap_unit_assert=>assert_equals( exp = rows( )
                                        act = roundtrip( z2ui5_cl_tc_file=>cs_format-xlsx ) ).

  ENDMETHOD.

  METHOD csv_fields.

    DATA lt_read TYPE ty_t_row.

    DATA(ls_file) = z2ui5_cl_tc_file=>get_file( val    = rows( )
                                                format = z2ui5_cl_tc_file=>cs_format-csv
                                                name   = `ZROWS`
                                                fields = VALUE #( ( `NAME` ) ( `ID` ) ) ).
    cl_abap_unit_assert=>assert_equals( exp = `ZROWS.csv`
                                        act = ls_file-name ).

    z2ui5_cl_tc_file=>get_rows( EXPORTING content = ls_file-content
                                          format  = z2ui5_cl_tc_file=>cs_format-csv
                                CHANGING  result  = lt_read ).
    cl_abap_unit_assert=>assert_equals( exp = 2
                                        act = lt_read[ 2 ]-id ).
    cl_abap_unit_assert=>assert_equals( exp = `Alpha`
                                        act = lt_read[ 1 ]-name ).
    cl_abap_unit_assert=>assert_initial( lt_read[ 1 ]-datum ).

  ENDMETHOD.

  METHOD csv_iso_date.

    DATA lt_read TYPE ty_t_row.

    DATA(lv_csv) = |ID;DATUM;ZEIT\n7;2026-11-28;10:30:00\n8;28.11.2026;103000|.
    z2ui5_cl_tc_file=>get_rows( EXPORTING content = z2ui5_cl_uik_util_context=>conv_get_xstring_by_string( lv_csv )
                                          format  = z2ui5_cl_tc_file=>cs_format-csv
                                CHANGING  result  = lt_read ).

    cl_abap_unit_assert=>assert_equals( exp = '20261128'
                                        act = lt_read[ 1 ]-datum ).
    cl_abap_unit_assert=>assert_equals( exp = '103000'
                                        act = lt_read[ 1 ]-zeit ).
    cl_abap_unit_assert=>assert_equals( exp = '20261128'
                                        act = lt_read[ 2 ]-datum ).

  ENDMETHOD.

  METHOD csv_value_no_fit.

    DATA lt_read TYPE ty_t_row.

    TRY.
        z2ui5_cl_tc_file=>get_rows( EXPORTING content = z2ui5_cl_uik_util_context=>conv_get_xstring_by_string( |ID;NAME\nabc;x| )
                                              format  = z2ui5_cl_tc_file=>cs_format-csv
                                    CHANGING  result  = lt_read ).
        cl_abap_unit_assert=>fail( `a text in a number column must raise` ).
      CATCH z2ui5_cx_uik_util_error INTO DATA(lx_error).
        cl_abap_unit_assert=>assert_char_cp( exp = `*Row 1, column ID*`
                                             act = lx_error->get_text( ) ).
    ENDTRY.

  ENDMETHOD.

  METHOD format_by_name.

    cl_abap_unit_assert=>assert_equals( exp = z2ui5_cl_tc_file=>cs_format-xlsx
                                        act = z2ui5_cl_tc_file=>get_format_by_name( `Export.Xlsx` ) ).
    cl_abap_unit_assert=>assert_equals( exp = z2ui5_cl_tc_file=>cs_format-json
                                        act = z2ui5_cl_tc_file=>get_format_by_name( `a.b.json` ) ).
    cl_abap_unit_assert=>assert_initial( z2ui5_cl_tc_file=>get_format_by_name( `rows.txt` ) ).

  ENDMETHOD.

  METHOD unknown_format.

    TRY.
        z2ui5_cl_tc_file=>get_file( val    = rows( )
                                    format = `TXT`
                                    name   = `ZROWS` ).
        cl_abap_unit_assert=>fail( `an unknown format must raise` ).
      CATCH z2ui5_cx_uik_util_error ##NO_HANDLER.
    ENDTRY.

  ENDMETHOD.

ENDCLASS.
