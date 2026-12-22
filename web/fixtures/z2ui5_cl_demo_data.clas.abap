CLASS z2ui5_cl_demo_data DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES z2ui5_if_asc_auth.
    CLASS-METHODS seed RAISING cx_static_check.
ENDCLASS.

CLASS z2ui5_cl_demo_data IMPLEMENTATION.
  METHOD seed.
    DATA auth TYPE REF TO z2ui5_cl_demo_data.
    CREATE OBJECT auth.
    z2ui5_cl_asc_auth=>set_instance( auth ).
  ENDMETHOD.

  METHOD z2ui5_if_asc_auth~check_authorized.
    result = boolc( action = z2ui5_if_asc_auth=>cs_action-job_display ).
  ENDMETHOD.
ENDCLASS.
