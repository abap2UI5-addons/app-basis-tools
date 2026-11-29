"! The start page: one tile per app of this repository - display a table
"! (z2ui5_cl_asc_app_select) and maintain one (z2ui5_cl_asc_app_maint). Both start
"! with the selection of the table and its rows.
CLASS z2ui5_cl_asc_app_start DEFINITION
  PUBLIC
  FINAL
  CREATE PUBLIC.

  PUBLIC SECTION.
    INTERFACES z2ui5_if_app.

  PROTECTED SECTION.
    DATA client TYPE REF TO z2ui5_if_client.

    METHODS view_display.

  PRIVATE SECTION.
ENDCLASS.


CLASS z2ui5_cl_asc_app_start IMPLEMENTATION.

  METHOD z2ui5_if_app~main.

    me->client = client.

    IF client->check_on_navigated( ) IS NOT INITIAL.
      view_display( ).
      RETURN.
    ENDIF.

    " one branch per tile: the event name comes from the browser, and static
    " references follow a namespace rename - a literal class name would not
    CASE client->get_event( ).

      WHEN `BACK`.
        client->nav_app_leave( ).

      WHEN `DISPLAY`.
        client->nav_app_call( z2ui5_cl_asc_app_select=>factory( ) ).

      WHEN `MAINTAIN`.
        client->nav_app_call( z2ui5_cl_asc_app_maint=>factory( `` ) ).

    ENDCASE.

  ENDMETHOD.

  METHOD view_display.

    DATA view TYPE REF TO z2ui5_cl_ui5_view_builder.
    DATA page TYPE REF TO z2ui5_cl_ui5_view_builder.
    DATA tiles TYPE REF TO z2ui5_cl_ui5_view_builder.
    view = z2ui5_cl_ui5_view_builder=>factory(
                     )->ele( n = `View` ns = `mvc`
                     )->a( n = `xmlns` v = `sap.m`
                     )->a( n = `xmlns:mvc` v = `sap.ui.core.mvc`
                     )->a( n = `displayBlock` v = `true`
                     )->a( n = `height` v = `100%` ).


    page = view->ele( `Shell`
                     )->ele( `Page`
                     )->a( n = `title` v = `Table Maintenance`
                     )->a( n = `navButtonPress` v = client->_event( `BACK` )
                     )->a( n = `showNavButton` b = client->check_app_prev_stack( ) ).

    page->ele( `headerContent`
        )->tag( `Link`
        )->a( n = `text` v = `Project on GitHub`
        )->a( n = `target` v = `_blank`
        )->a( n = `href` v = `https://github.com/abap2UI5-addons/table-maintenance` ).


    tiles = page->ele( `HBox`
                      )->a( n = `wrap` v = `Wrap` ).

    tiles->ele( `GenericTile`
        )->a( n = `class` v = `sapUiTinyMarginBegin sapUiTinyMarginTop`
        )->a( n = `header` v = `Display Table`
        )->a( n = `subheader` v = `Select, show and export rows`
        )->a( n = `press` v = client->_event( `DISPLAY` )
        )->ele( `TileContent`
        )->ele( `ImageContent`
        )->a( n = `src` v = `sap-icon://table-view` ).

    tiles->ele( `GenericTile`
        )->a( n = `class` v = `sapUiTinyMarginBegin sapUiTinyMarginTop`
        )->a( n = `header` v = `Maintain Table`
        )->a( n = `subheader` v = `Change, import and export rows`
        )->a( n = `press` v = client->_event( `MAINTAIN` )
        )->ele( `TileContent`
        )->ele( `ImageContent`
        )->a( n = `src` v = `sap-icon://edit` ).

    client->view_display( view->stringify( ) ).

  ENDMETHOD.

ENDCLASS.
