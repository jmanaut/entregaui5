sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "sap/ui/core/library",
    "com/empresa/entregaui5/model/formatter"
], (Controller, MessageBox, MessageToast, coreLibrary, formatter) => {
    "use strict";

    // Estados visuales de los controles (None, Error, Warning, Success...)
    const ValueState = coreLibrary.ValueState;

    return Controller.extend("com.empresa.entregaui5.controller.Main", {

        // Hace accesible el formatter desde la vista XML como ".formatter.<función>"
        formatter: formatter,

        onInit() {
            // Si falla la llamada al servicio Northwind (destination inexistente, sin red...), avisar al usuario
            const oComponent = this.getOwnerComponent();
            const oNorthwind = oComponent && oComponent.getModel("northwind");
            if (oNorthwind) {
                const fnAvisar = () => {
                    const oBundle = oComponent.getModel("i18n").getResourceBundle();
                    MessageToast.show(oBundle.getText("northwindError"));
                };
                // El $metadata se pide al arrancar la app (preload): puede haber fallado ya antes de llegar aquí
                if (oNorthwind.isMetadataLoadingFailed()) {
                    fnAvisar();
                } else {
                    oNorthwind.attachMetadataFailed(fnAvisar);
                }
                oNorthwind.attachRequestFailed(fnAvisar);    // falla una petición de datos
            }
        },

        /**
         * Evento press del botón (y submit del Input al pulsar Enter).
         * Lee el texto introducido por el usuario y lo muestra en pantalla.
         */
                onMostrarMensaje() {
            const oInput = this.byId("inputTexto");
            const sTexto = oInput.getValue().trim();

            // Textos traducibles: se leen del modelo i18n declarado en el manifest.json
            const oBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();

            // Validación: no se permite mostrar un mensaje vacío
            if (!sTexto) {
                oInput.setValueState(ValueState.Error);
                oInput.setValueStateText(oBundle.getText("msgCampoVacio"));
                oInput.focus();
                return;
            }

            // Muestra en pantalla el texto introducido por el usuario
            MessageBox.information(sTexto, {
                title: oBundle.getText("msgTitulo")
            });
        },

        /**
         * Evento liveChange del Input: quita el estado de error en cuanto el usuario escribe.
         */
        nCambioTexto(oEvent) {
            oEvent.getSource().setValueState(ValueState.None);
        },

        /**
         * Evento press de una fila de la tabla: navega a la vista de detalle
         * pasando el ID del producto como parámetro de la URL (producto/{productoId}).
         */
        onVerDetalle(oEvent) {
            const oFila = oEvent.getSource();
            const sProductoId = oFila.getBindingContext("productos").getProperty("ID");

            this.getOwnerComponent().getRouter().navTo("RouteDetalle", {
                productoId: sProductoId
            });
        }
    });
});
