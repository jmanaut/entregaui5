## Entrega 1 – SAP UI5 / Fiori (Ejercicio práctico)

Aplicación SAP UI5 *freestyle* que cumple los requisitos obligatorios del ejercicio:

- Campo de entrada de texto (`sap.m.Input`).
- Botón de acción (`sap.m.Button`).
- Al pulsar el botón (o la tecla Enter en el campo), se muestra en pantalla un mensaje (`sap.m.MessageBox`) con el texto introducido por el usuario. Si el campo está vacío, se marca en rojo y no se muestra el mensaje.
- Preparada para desplegarse en SAP BTP (Cloud Foundry, HTML5 Application Repository y App Router gestionado).

### Datos de la aplicación

| | |
|---|---|
| **Namespace / ID** | `com.empresa.entregaui5` |
| **Plantilla** | SAP Fiori Application Generator – Basic (sin servicio de datos) |
| **Versión UI5** | 1.154.0 |
| **Tema** | `sap_horizon` |
| **Servicio BTP (`sap.cloud.service`)** | `comempresaentregaui5` |

### Ficheros principales

| Fichero | Contenido |
|---|---|
| `webapp/view/Main.view.xml` | Vista con el `Label`, el `Input` y el `Button` |
| `webapp/controller/Main.controller.js` | Lógica: lee el texto del `Input` y lo muestra en un `MessageBox` |
| `webapp/manifest.json` | Descriptor de la app (modelos, rutas, navegación para el launchpad) |
| `webapp/i18n/i18n.properties` | Textos de la aplicación |
| `mta.yaml` | Descriptor de despliegue en SAP BTP |
| `xs-app.json` / `xs-security.json` | Rutas del App Router y seguridad (XSUAA) |

### Ejecución en local (BAS)

```
npm install
npm start
```

### Despliegue en SAP BTP

1. Botón derecho sobre `mta.yaml` > **Build MTA Project** (genera `mta_archives/comempresaentregaui5_0.0.1.mtar`).
2. Botón derecho sobre el `.mtar` > **Deploy MTA Archive**.
3. En el BTP Cockpit: Subaccount > **HTML5 Applications** > abrir `comempresaentregaui5` para obtener la URL pública.
