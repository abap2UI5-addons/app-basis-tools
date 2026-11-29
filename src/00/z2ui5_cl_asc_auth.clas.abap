"! The authorization decision of the system cockpit, and the default when the
"! system has not made one of its own. check( ) is what the apps ask; it goes
"! to the instance set with set_instance( ), else to the one class in the
"! system that implements z2ui5_if_asc_auth (found by its interface, like
"! abap2UI5's user exit and ui-toolkit's z2ui5_cl_utk_layo_auth), else to
"! this class.
"!
"! The default, Standard ABAP: a tool is allowed when the user may start the
"! SAP transaction it stands for (S_TCODE, get_tcode( )) - SLG1 the
"! application log, SE01 the transport of copies, SM37 the jobs, SCDO the
"! change documents (the report RSSCD100 has no transaction of its own; SCDO
"! is the transaction of the change document objects on every release),
"! SNRO the number ranges, SM12 the locks. Deleting a lock entry needs
"! S_ADMI_FCD = ENQA on top, the check SM12 makes. The table tools keep what
"! they did before the hook: a table is displayed and maintained where the
"! user may display it (S_TABU_DIS / S_TABU_NAM, the check of SE16); the
"! tools as a whole (no object) are open to every user.
"!
"! ABAP Cloud has no transaction codes: the tools that work there
"! (cloud_supported( )) are allowed - access is given by the business
"! catalog that launches the app -, the others are refused.
CLASS z2ui5_cl_asc_auth DEFINITION
  PUBLIC FINAL
  CREATE PUBLIC.

  PUBLIC SECTION.
    INTERFACES z2ui5_if_asc_auth.

    "! the decision for the current user - see z2ui5_if_asc_auth=&gt;cs_action
    CLASS-METHODS check
      IMPORTING
        !action       TYPE string
        !object       TYPE clike OPTIONAL
      RETURNING
        VALUE(result) TYPE abap_bool.

    "! a tool can run on this system (cloud_supported( ) on ABAP Cloud) and
    "! the current user may use it (check( ) without object) - what the
    "! start page shows a tile for
    CLASS-METHODS check_available
      IMPORTING
        !action       TYPE string
      RETURNING
        VALUE(result) TYPE abap_bool.

    "! abap_true for the actions whose tool works on ABAP Cloud - the others
    "! read tables or call modules that are not released there
    CLASS-METHODS cloud_supported
      IMPORTING
        !action       TYPE string
      RETURNING
        VALUE(result) TYPE abap_bool.

    "! the SAP transaction whose start authorization the default asks for an
    "! action - empty for an action without one
    CLASS-METHODS get_tcode
      IMPORTING
        !action       TYPE string
      RETURNING
        VALUE(result) TYPE string.

    "! the active implementation: the one set, else the one found, else this class
    CLASS-METHODS get_instance
      RETURNING
        VALUE(result) TYPE REF TO z2ui5_if_asc_auth.

    "! replaces the lookup - for a test, or for an installation that wants to
    "! choose the class itself instead of being found. An unbound reference
    "! restores the lookup
    CLASS-METHODS set_instance
      IMPORTING
        val TYPE REF TO z2ui5_if_asc_auth OPTIONAL.

  PROTECTED SECTION.

  PRIVATE SECTION.
    CLASS-DATA gi_instance TYPE REF TO z2ui5_if_asc_auth.
    CLASS-DATA gv_looked_up TYPE abap_bool.

    "! the name of the class implementing the interface, empty when there is
    "! none but the shipped one; never raises
    CLASS-METHODS lookup_class
      RETURNING
        VALUE(result) TYPE string.

    CLASS-METHODS type_name_of
      IMPORTING
        val           TYPE any
      RETURNING
        VALUE(result) TYPE string.

    "! the default on Standard ABAP - may raise z2ui5_cx_utk_util_error,
    "! the caller catches
    METHODS check_standard
      IMPORTING
        !action       TYPE string
        !object       TYPE string
      RETURNING
        VALUE(result) TYPE abap_bool.

ENDCLASS.


CLASS z2ui5_cl_asc_auth IMPLEMENTATION.

  METHOD check.

    DATA li_auth TYPE REF TO z2ui5_if_asc_auth.
    DATA lv_object TYPE string.

    lv_object = object.
    li_auth = get_instance( ).
    result = li_auth->check_authorized( action = action
                                        object = lv_object ).

  ENDMETHOD.

  METHOD check_available.

    IF z2ui5_cl_utk_util_context=>check_abap_cloud( ) = abap_true
        AND cloud_supported( action ) = abap_false.
      result = abap_false.
      RETURN.
    ENDIF.
    result = check( action ).

  ENDMETHOD.

  METHOD cloud_supported.

    CASE action.
      WHEN z2ui5_if_asc_auth=>cs_action-table_display
          OR z2ui5_if_asc_auth=>cs_action-table_maintain
          OR z2ui5_if_asc_auth=>cs_action-log_display
          OR z2ui5_if_asc_auth=>cs_action-chdoc_display.
        result = abap_true.
      WHEN OTHERS.
        result = abap_false.
    ENDCASE.

  ENDMETHOD.

  METHOD get_tcode.

    CASE action.
      WHEN z2ui5_if_asc_auth=>cs_action-log_display.
        result = `SLG1`.
      WHEN z2ui5_if_asc_auth=>cs_action-toc_display
          OR z2ui5_if_asc_auth=>cs_action-toc_create.
        result = `SE01`.
      WHEN z2ui5_if_asc_auth=>cs_action-job_display.
        result = `SM37`.
      WHEN z2ui5_if_asc_auth=>cs_action-chdoc_display.
        result = `SCDO`.
      WHEN z2ui5_if_asc_auth=>cs_action-numrange_display.
        result = `SNRO`.
      WHEN z2ui5_if_asc_auth=>cs_action-lock_display
          OR z2ui5_if_asc_auth=>cs_action-lock_delete.
        result = `SM12`.
      WHEN OTHERS.
        CLEAR result.
    ENDCASE.

  ENDMETHOD.

  METHOD get_instance.

    DATA li_auth TYPE REF TO z2ui5_if_asc_auth.
    DATA lv_class TYPE string.

    IF gi_instance IS BOUND.
      result = gi_instance.
      RETURN.
    ENDIF.

    " the lookup is a repository read - once per session is enough, and a
    " system without an implementation answers the same every time
    IF gv_looked_up = abap_false.
      gv_looked_up = abap_true.
      lv_class = lookup_class( ).
      IF lv_class IS NOT INITIAL.
        TRY.
            CREATE OBJECT li_auth TYPE (lv_class).
            gi_instance = li_auth.
          CATCH cx_root ##NO_HANDLER.
            " a class that cannot be created (abstract, no public constructor)
            " leaves the default in place
        ENDTRY.
      ENDIF.
    ENDIF.

    IF gi_instance IS NOT BOUND.
      CREATE OBJECT gi_instance TYPE z2ui5_cl_asc_auth.
    ENDIF.

    result = gi_instance.

  ENDMETHOD.

  METHOD set_instance.

    gi_instance = val.
    " an unbound reference restores the lookup
    gv_looked_up = abap_false.

  ENDMETHOD.

  METHOD lookup_class.

    " the names come from typed, unbound references and not from literals:
    " the compiler checks them, and the namespace rename rewrites them - a
    " literal survives the rename and then names an interface that no
    " longer exists
    DATA li_auth    TYPE REF TO z2ui5_if_asc_auth.
    DATA lo_shipped TYPE REF TO z2ui5_cl_asc_auth.
    DATA lv_intf    TYPE string.
    DATA lv_shipped TYPE string.
    DATA lt_class   TYPE z2ui5_cl_utk_util_context=>ty_t_classes.
    DATA ls_class   TYPE z2ui5_cl_utk_util_context=>ty_s_class_descr.

    TRY.
        lv_intf    = type_name_of( li_auth ).
        lv_shipped = type_name_of( lo_shipped ).

        lt_class = z2ui5_cl_utk_util_context=>rtti_get_classes_impl_intf( lv_intf ).
        DELETE lt_class WHERE classname = lv_shipped.

        " reproducible when a system carries more than one: the first by name
        SORT lt_class BY classname.
        READ TABLE lt_class INTO ls_class INDEX 1.
        IF sy-subrc = 0.
          result = ls_class-classname.
        ENDIF.

      CATCH cx_root ##NO_HANDLER.
        " no repository access, no implementation: the default applies
    ENDTRY.

  ENDMETHOD.

  METHOD type_name_of.

    DATA lo_descr TYPE REF TO cl_abap_typedescr.
    DATA lo_ref   TYPE REF TO cl_abap_refdescr.

    lo_descr = cl_abap_typedescr=>describe_by_data( val ).
    lo_ref ?= lo_descr.
    result = lo_ref->get_referenced_type( )->get_relative_name( ).

  ENDMETHOD.

  METHOD z2ui5_if_asc_auth~check_authorized.

    TRY.
        IF z2ui5_cl_utk_util_context=>check_abap_cloud( ) = abap_true.
          " no transaction codes: the business catalog decides who launches
          " the app; a table is checked by its name all the same
          result = cloud_supported( action ).
          IF result = abap_true AND object IS NOT INITIAL
              AND ( action = z2ui5_if_asc_auth=>cs_action-table_display
                 OR action = z2ui5_if_asc_auth=>cs_action-table_maintain ).
            result = z2ui5_cl_utk_util_context=>auth_check_table_display( object ).
          ENDIF.
          RETURN.
        ENDIF.

        result = check_standard( action = action
                                 object = object ).

      CATCH cx_root.
        " a check that cannot be made is no permission
        result = abap_false.
    ENDTRY.

  ENDMETHOD.

  METHOD check_standard.

    DATA lv_tcode TYPE string.

    CASE action.

      WHEN z2ui5_if_asc_auth=>cs_action-table_display
          OR z2ui5_if_asc_auth=>cs_action-table_maintain.
        " as before the hook: the tools are open, a table is shown where the
        " user may display it
        IF object IS INITIAL.
          result = abap_true.
        ELSE.
          result = z2ui5_cl_utk_util_context=>auth_check_table_display( object ).
        ENDIF.
        RETURN.

      WHEN z2ui5_if_asc_auth=>cs_action-lock_delete.
        " SM12 deletes an entry only with S_ADMI_FCD = ENQA - an object
        " without ACTVT, so the activity stays empty
        IF z2ui5_cl_utk_util_context=>auth_check_tcode( get_tcode( action ) ) = abap_false.
          result = abap_false.
          RETURN.
        ENDIF.
        result = z2ui5_cl_utk_util_context=>auth_check( object   = `S_ADMI_FCD`
                                                        field    = `S_ADMI_FCD`
                                                        value    = `ENQA`
                                                        activity = `` ).
        RETURN.

    ENDCASE.

    lv_tcode = get_tcode( action ).
    IF lv_tcode IS INITIAL.
      " an action this class does not know is refused
      result = abap_false.
      RETURN.
    ENDIF.
    result = z2ui5_cl_utk_util_context=>auth_check_tcode( lv_tcode ).

  ENDMETHOD.

ENDCLASS.
