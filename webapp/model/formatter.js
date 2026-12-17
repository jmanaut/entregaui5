sap.ui.define([
    "sap/ui/core/library"
], (coreLibrary) => {
    "use strict";

    // Estados semánticos de Fiori: Success (verde), Warning (naranja), Error (rojo), None (neutro)
    const ValueState = coreLibrary.ValueState;

    // Umbrales de stock
    const STOCK_CRITICO = 10;   // 0 - 10 uds   -> rojo
    const STOCK_BAJO = 50;      // 11 - 49 uds  -> naranja
                                // 50 o más uds -> verde

    return {
        /**
         * Devuelve el estado semántico (color) según la cantidad en stock.
         * @param {number} iCantidad Cantidad del producto
         * @returns {sap.ui.core.ValueState} Error, Warning, Success o None
         */
        estadoCantidad(iCantidad) {
            if (iCantidad === null || iCantidad === undefined || isNaN(iCantidad)) {
                return ValueState.None;
            }
            if (iCantidad <= STOCK_CRITICO) {
                return ValueState.Error;
            }
            if (iCantidad < STOCK_BAJO) {
                return ValueState.Warning;
            }
            return ValueState.Success;
        }
    };
});