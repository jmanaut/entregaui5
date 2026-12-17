sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/m/MessageToast",
    "com/empresa/entregaui5/model/formatter"
], (Controller, History, MessageToast, formatter) => {
    "use strict";

    return Controller.extend("com.empresa.entregaui5.controller.Detalle", {

        // Mismo formatter que en la vista principal (color del stock)
        formatter: formatter,

        onInit() {
            // Cada vez que la URL coincide con la ruta "RouteDetalle" se ejecuta _onRouteMatched
            this.getOwnerComponent().getRouter()
                .getRoute("RouteDetalle")
                .attachPatternMatched(this._onRouteMatched, this);
        },

        /**
         * Lee el parámetro {productoId} de la URL y enlaza la vista a ese producto.
         */
        _onRouteMatched(oEvent) {
            const sProductoId = oEvent.getParameter("arguments").productoId;
            const oModelo = this.getOwnerComponent().getModel("productos");

            // dataLoaded(): espera a que el JSON esté cargado (necesario si se abre la URL de detalle directamente)
            oModelo.dataLoaded().then(() => {
                const aProductos = oModelo.getProperty("/Productos") || [];
                const iIndice = aProductos.findIndex((oProducto) => oProducto.ID === sProductoId);

                if (iIndice === -1) {
                    const oBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
                    MessageToast.show(oBundle.getText("msgNoEncontrado", [sProductoId]));
                    this.getOwnerComponent().getRouter().navTo("RouteMain", {}, true);
                    return;
                }

                // Element Binding: toda la vista apunta al producto /Productos/<índice>
                this.getView().bindElement({
                    path: "/Productos/" + iIndice,
                    model: "productos"
                });
            });
        },

        /**
         * Botón "atrás": vuelve a la pantalla anterior; si no hay historial, va a la principal.
         */
        onVolver() {
            const sHashAnterior = History.getInstance().getPreviousHash();

            if (sHashAnterior !== undefined) {
                window.history.go(-1);
            } else {
                this.getOwnerComponent().getRouter().navTo("RouteMain", {}, true);
            }
        }
    });
});