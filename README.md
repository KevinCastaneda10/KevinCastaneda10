<!-- Encabezado animado: lluvia binaria + título glitch -->
<p align="center">
  <img src="./assets/header.svg" width="100%" alt="Kevin Castañeda — Analista de Automatización" />
</p>

<p align="center">
  <a href="https://github.com/KevinCastaneda10">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=21&pause=900&color=7DF9FF&center=true&vCenter=true&width=640&lines=%E2%9A%99%EF%B8%8F+Analista+de+Automatizaci%C3%B3n;Pipelines+ETL+en+Azure+Data+Factory;Chatbots+de+WhatsApp;Verificaci%C3%B3n+OTP+segura+v%C3%ADa+WhatsApp;%F0%9F%92%BB+Full+Stack%3A+Node.js+%C2%B7+React+%C2%B7+Next.js;%F0%9F%A4%96+Desarrollo+asistido+por+IA" alt="Typing SVG" />
  </a>
</p>

<p align="center">
  <img src="https://komarev.com/ghpvc/?username=KevinCastaneda10&label=visitas&color=7c4dff&style=flat-square" alt="visitas" />
  <img src="https://img.shields.io/badge/rol-Analista_de_Automatizaci%C3%B3n-7df9ff?style=flat-square&logo=githubactions&logoColor=white" alt="rol" />
  <img src="https://img.shields.io/badge/background-Full_Stack-b388ff?style=flat-square&logo=nodedotjs&logoColor=white" alt="background" />
  <img src="https://img.shields.io/badge/ubicaci%C3%B3n-Colombia-ff6ec7?style=flat-square" alt="ubicación" />
</p>

<p align="center"><img src="./assets/divider.svg" width="100%" /></p>

## `0x01` › sobre_mi()

<table>
<tr>
<td width="40%" align="center">
  <img src="./assets/robot.svg" width="290" alt="Robot IA animado" />
</td>
<td width="60%">

```ts
const kevin: Engineer = {
  rol: "Desarrollador Full Stack Jr.",
  empresa: "CHOHO COLOMBIA S.A.S.",
  area: "Tecnología",
  hago: [
    "Automatización de procesos de negocio",
    "Integración de sistemas: ERP · WMS · BD",
    "Canales de atención por WhatsApp",
    "Pipelines de datos en Azure",
  ],
  atiendo: ["Comercial", "Gestión Humana", "Finanzas", "Logística", "entre otras"],
  prioridades: ["datos confiables", "seguridad", "documentación", "dev ≠ prod"],
};
```

</td>
</tr>
</table>

<p align="center"><img src="./assets/divider.svg" width="100%" /></p>

## `0x02` › experiencia/arca_group

> 🔒 Proyectos en producción para CHOHO COLOMBIA S.A.S. El código vive en repositorios privados de la empresa.

### 🔄 Pipeline de inventario · `n8n → Azure Data Factory`

<p align="center">
  <img src="./assets/etl.svg" width="100%" alt="Pipeline de inventario animado" />
</p>

Migré dos flujos de **n8n** a un único pipeline en **Azure Data Factory**, con versiones separadas para **desarrollo y producción**. Consume las APIs de un **WMS** y un **ERP**, transforma los datos con **SQL** y actualiza el inventario en **PostgreSQL cada hora**.

```diff
+ paginación con ForEach sobre APIs REST
+ valida la respuesta de la API antes de borrar datos
+ limpieza de datos sucios con CTEs y transformación de JSON
+ políticas de reintento y alertas por webhook a Power Automate
+ scripts de prueba en Node.js para validar transformaciones fuera del pipeline
- 2 flujos n8n difíciles de mantener
```

<table>
<tr>
<td width="50%" valign="top">

#### 💬 Chatbots de WhatsApp

Chatbots corporativos sobre Twilio y WhatsApp Business:

- **Tiendas aliadas**: registro por formulario, aceptación de términos y política de datos, y validación de acceso contra la base de datos.
- **Mecánicos**: flujo conversacional y carga de datos para este segmento.

<img src="https://img.shields.io/badge/Twilio_Studio-151c3a?style=flat-square&logo=twilio&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/Functions-151c3a?style=flat-square&logo=twilio&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/Sync-151c3a?style=flat-square&logo=twilio&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/Meta_Cloud_API-151c3a?style=flat-square&logo=meta&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/SQL-151c3a?style=flat-square&logo=postgresql&logoColor=7df9ff" />

</td>
<td width="50%" valign="top">

#### 🔐 Verificación de identidad por OTP

Backend de un formulario en Apps Script que valida al usuario por su celular y le envía un **código de un solo uso** con una plantilla de autenticación de WhatsApp. La **seguridad frente a inyecciones y ataques** fue un requisito central.

<img src="https://img.shields.io/badge/Apps_Script-151c3a?style=flat-square&logo=googleappsscript&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/Content_API-151c3a?style=flat-square&logo=twilio&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/WhatsApp-151c3a?style=flat-square&logo=whatsapp&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/SharePoint-151c3a?style=flat-square&logo=microsoftsharepoint&logoColor=7df9ff" />

</td>
</tr>
<tr>
<td width="50%" valign="top">

#### 📨 Servicio de notificaciones

**Worker en Node.js** que envía notificaciones automáticas por WhatsApp, con evaluación de costos para desplegarlo en Azure.

<img src="https://img.shields.io/badge/Node.js-151c3a?style=flat-square&logo=nodedotjs&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/Twilio-151c3a?style=flat-square&logo=twilio&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/Azure-151c3a?style=flat-square&logo=microsoftazure&logoColor=7df9ff" />

</td>
<td width="50%" valign="top">

#### 🎯 Plataforma de puntos y redenciones

Backend y frontend de una **plataforma de fidelización** con puntos y redenciones, conectada al canal de tiendas.

<img src="https://img.shields.io/badge/Node.js-151c3a?style=flat-square&logo=nodedotjs&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/JavaScript-151c3a?style=flat-square&logo=javascript&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/PostgreSQL-151c3a?style=flat-square&logo=postgresql&logoColor=7df9ff" />

</td>
</tr>
<tr>
<td width="50%" valign="top">

#### ⚡ Automatizaciones en Microsoft 365

- **Certificados laborales** generados desde plantillas de Word en SharePoint.
- **Presupuesto por área** enviado a cada líder desde Excel. Estoy consolidando unos 17 flujos para simplificar el soporte.
- **Google Sheets → base de datos** y envío masivo de correos a clientes.

<img src="https://img.shields.io/badge/Power_Automate-151c3a?style=flat-square&logo=powerautomate&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/SharePoint-151c3a?style=flat-square&logo=microsoftsharepoint&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/Excel-151c3a?style=flat-square&logo=microsoftexcel&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/Outlook-151c3a?style=flat-square&logo=microsoftoutlook&logoColor=7df9ff" />

</td>
<td width="50%" valign="top">

#### 📈 Soporte y evolución de Arcasoft

Soporte técnico y mejoras en la **plataforma comercial interna**: correcciones en los dashboards del módulo de Planeación, reasignación de datos y despliegues a producción.

<img src="https://img.shields.io/badge/Soporte-151c3a?style=flat-square" /> <img src="https://img.shields.io/badge/Dashboards-151c3a?style=flat-square" /> <img src="https://img.shields.io/badge/Deploy_a_prod-151c3a?style=flat-square" />

</td>
</tr>
</table>

<details>
<summary><b>🛡️ Gobierno, documentación y estandarización</b> — click para expandir</summary>
<br/>

```bash
$ git log --oneline area/tecnologia
a1f3c2e  docs: llenar matriz de activos y accesos (Azure IAM, Data Factory, Data Lake, Twilio)
7b9e014  feat: definir entradas, salidas y criterios de aceptación para integraciones REST
c4d8a71  feat: proceso "Crear Automatización" con formulario de solicitud en Humand
e2a6b90  chore: exportar consentimientos de Twilio Sync a Excel para revisión
5f0c3d8  chore: estructura estándar de tickets "AUT |" + sprints en tablero Kanban
```

</details>

<br/>

<p align="center">
  <img src="./assets/pipeline.svg" width="100%" alt="Visión general de cómo conecto los sistemas" />
</p>

<p align="center"><img src="./assets/divider.svg" width="100%" /></p>

## `0x03` › proyectos_personales/

<table>
<tr>
<td width="50%" valign="top">

#### 🚗 [RentingCart](https://github.com/KevinCastaneda10/RentingCart)

Sitio web para alquiler de vehículos con carrusel de flota, formulario de contacto por email y diseño responsive.

<img src="https://img.shields.io/badge/Next.js_14-151c3a?style=flat-square&logo=nextdotjs&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/TypeScript-151c3a?style=flat-square&logo=typescript&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/Tailwind-151c3a?style=flat-square&logo=tailwindcss&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/EmailJS-151c3a?style=flat-square" />

[🌐 Ver demo](https://renting-cart.vercel.app) · [📂 Código](https://github.com/KevinCastaneda10/RentingCart)

</td>
<td width="50%" valign="top">

#### 🎬 [Cinema](https://github.com/KevinCastaneda10/Cinema)

App full stack de cartelera de películas: API REST en capas (rutas, controladores, servicios, modelos) con validación por middleware y frontend empaquetado con Webpack.

<img src="https://img.shields.io/badge/Node.js-151c3a?style=flat-square&logo=nodedotjs&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/Express-151c3a?style=flat-square&logo=express&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/MongoDB-151c3a?style=flat-square&logo=mongodb&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/Jest-151c3a?style=flat-square&logo=jest&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/Webpack-151c3a?style=flat-square&logo=webpack&logoColor=7df9ff" />

[📂 Código](https://github.com/KevinCastaneda10/Cinema)

</td>
</tr>
<tr>
<td width="50%" valign="top">

#### 💍 [Invitación de boda digital](https://github.com/KevinCastaneda10/Tarjeta-invitacion-matrimonio)

Invitación web interactiva con música, video, código de vestimenta y confirmación de asistencia por WhatsApp.

<img src="https://img.shields.io/badge/Next.js-151c3a?style=flat-square&logo=nextdotjs&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/TypeScript-151c3a?style=flat-square&logo=typescript&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/Tailwind-151c3a?style=flat-square&logo=tailwindcss&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/Vercel-151c3a?style=flat-square&logo=vercel&logoColor=7df9ff" />

[🌐 Ver demo](https://boda-viviana-y-jhon.vercel.app) · [📂 Código](https://github.com/KevinCastaneda10/Tarjeta-invitacion-matrimonio)

</td>
<td width="50%" valign="top">

#### 🧠 Quiz App — [Front](https://github.com/KevinCastaneda10/front-quiz-test) + [Back](https://github.com/KevinCastaneda10/Back-test-quiz)

Prueba técnica full stack: aplicación de preguntas en React conectada a una API propia en Express con base de datos en MongoDB Atlas.

<img src="https://img.shields.io/badge/React-151c3a?style=flat-square&logo=react&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/Express-151c3a?style=flat-square&logo=express&logoColor=7df9ff" /> <img src="https://img.shields.io/badge/MongoDB_Atlas-151c3a?style=flat-square&logo=mongodb&logoColor=7df9ff" />

[📂 Front](https://github.com/KevinCastaneda10/front-quiz-test) · [📂 Back](https://github.com/KevinCastaneda10/Back-test-quiz)

</td>
</tr>
</table>

<details>
<summary><b>📁 Más proyectos</b> — click para expandir</summary>
<br/>

| Proyecto                                                                                                                             | Descripción                               | Tecnologías          |
| ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------- | -------------------- |
| [Hosting Company](https://github.com/KevinCastaneda10/Hosting-Company-Proyect)                                                       | Landing page para empresa de hosting      | HTML · CSS           |
| [Rick and Morty](https://github.com/KevinCastaneda10/Rick-and-Morty)                                                                 | Explorador de personajes de la serie      | HTML · CSS · JS      |
| [Mi Portafolio](https://github.com/KevinCastaneda10/Mi-Portafolio)                                                                   | Portafolio personal con pruebas unitarias | HTML · CSS · Jasmine |
| [Web Café Colombia](https://github.com/KevinCastaneda10/Web-Caf-Colombia)                                                            | Sitio web temático de café colombiano     | HTML · CSS           |
| [Slider de video](https://github.com/KevinCastaneda10/Slider-video) · [Calculadora](https://github.com/KevinCastaneda10/Calculadora) | Componentes de interfaz y práctica de UI  | HTML · CSS · JS      |

</details>

<p align="center"><img src="./assets/divider.svg" width="100%" /></p>

## `0x04` › stack.json

<p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=js,ts,nodejs,nestjs,express,react,nextjs,postgres,mysql,mongodb,azure,aws,powershell,git,github,postman,vscode&perline=9&theme=dark" alt="Stack" />
  </a>
</p>

<details>
<summary><b>⚡ Automatización e integración</b></summary>
<br/>
<p>
<img src="https://img.shields.io/badge/Power_Automate-0066FF?style=for-the-badge&logo=powerautomate&logoColor=white" />
<img src="https://img.shields.io/badge/Azure_Data_Factory-0062AD?style=for-the-badge&logo=microsoftazure&logoColor=white" />
<img src="https://img.shields.io/badge/n8n-EA4B71?style=for-the-badge&logo=n8n&logoColor=white" />
<img src="https://img.shields.io/badge/Google_Apps_Script-4285F4?style=for-the-badge&logo=googleappsscript&logoColor=white" />
<img src="https://img.shields.io/badge/Webhooks-2C3E50?style=for-the-badge&logo=webhooks&logoColor=white" />
<img src="https://img.shields.io/badge/APIs_REST-005571?style=for-the-badge&logo=fastapi&logoColor=white" />
</p>
</details>

<details>
<summary><b>💬 Mensajería y canales conversacionales</b></summary>
<br/>
<p>
<img src="https://img.shields.io/badge/Twilio_Studio-F22F46?style=for-the-badge&logo=twilio&logoColor=white" />
<img src="https://img.shields.io/badge/Twilio_Functions-F22F46?style=for-the-badge&logo=twilio&logoColor=white" />
<img src="https://img.shields.io/badge/Twilio_Sync-F22F46?style=for-the-badge&logo=twilio&logoColor=white" />
<img src="https://img.shields.io/badge/Content_API-F22F46?style=for-the-badge&logo=twilio&logoColor=white" />
<img src="https://img.shields.io/badge/WhatsApp_Business-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" />
<img src="https://img.shields.io/badge/Meta_Cloud_API-0467DF?style=for-the-badge&logo=meta&logoColor=white" />
</p>
</details>

<details>
<summary><b>☁️ Cloud y datos</b></summary>
<br/>
<p>
<img src="https://img.shields.io/badge/Microsoft_Azure-0078D4?style=for-the-badge&logo=microsoftazure&logoColor=white" />
<img src="https://img.shields.io/badge/Azure_PostgreSQL-336791?style=for-the-badge&logo=postgresql&logoColor=white" />
<img src="https://img.shields.io/badge/Data_Lake_Storage-0078D4?style=for-the-badge&logo=microsoftazure&logoColor=white" />
<img src="https://img.shields.io/badge/IAM_%2F_RBAC-0062AD?style=for-the-badge&logo=microsoftazure&logoColor=white" />
<img src="https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazonwebservices&logoColor=white" />
</p>
</details>

<details>
<summary><b>🏢 Microsoft 365 y Google Workspace</b></summary>
<br/>
<p>
<img src="https://img.shields.io/badge/SharePoint-0078D4?style=for-the-badge&logo=microsoftsharepoint&logoColor=white" />
<img src="https://img.shields.io/badge/Entra_ID-0078D4?style=for-the-badge&logo=microsoft&logoColor=white" />
<img src="https://img.shields.io/badge/Teams-6264A7?style=for-the-badge&logo=microsoftteams&logoColor=white" />
<img src="https://img.shields.io/badge/Excel-217346?style=for-the-badge&logo=microsoftexcel&logoColor=white" />
<img src="https://img.shields.io/badge/Word_Online-2B579A?style=for-the-badge&logo=microsoftword&logoColor=white" />
<img src="https://img.shields.io/badge/Google_Sheets-34A853?style=for-the-badge&logo=googlesheets&logoColor=white" />
</p>
</details>

<details>
<summary><b>🧪 Testing, frontend y herramientas</b></summary>
<br/>
<p>
<img src="https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white" />
<img src="https://img.shields.io/badge/Mocha-8D6748?style=for-the-badge&logo=mocha&logoColor=white" />
<img src="https://img.shields.io/badge/Jasmine-8A4182?style=for-the-badge&logo=jasmine&logoColor=white" />
<img src="https://img.shields.io/badge/Redux-764ABC?style=for-the-badge&logo=redux&logoColor=white" />
<img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
<img src="https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white" />
<img src="https://img.shields.io/badge/SSH-000000?style=for-the-badge&logo=gnubash&logoColor=white" />
<img src="https://img.shields.io/badge/Claude_Code-D97757?style=for-the-badge&logo=anthropic&logoColor=white" />
</p>
</details>

<p align="center"><img src="./assets/divider.svg" width="100%" /></p>

## `0x05` › principios.yml

<table>
<tr>
<td width="55%" valign="top">

```yaml
competencias:
  integracion: [ERP, WMS, bases de datos, mensajería, suites]
  datos: validaciones + conciliaciones + pruebas independientes
  ambientes: dev != prod # control de cambios antes de publicar
  seguridad:
    - manejo seguro de credenciales
    - control de acceso por roles (RBAC)
  comunicacion: técnica y no técnica
  ia: herramientas de IA para acelerar el desarrollo
```

</td>
<td width="45%" align="center">
  <img src="./assets/terminal.svg" width="100%" alt="Terminal animada" />
</td>
</tr>
</table>

<p align="center"><img src="./assets/divider.svg" width="100%" /></p>

## `0x06` › git log --stats

<p align="center">
  <img src="./assets/stats.svg" width="100%" alt="Estadísticas y lenguajes" />
</p>

<p align="center">
  <img src="https://streak-stats.demolab.com?user=KevinCastaneda10&locale=es&hide_border=true&background=0B1026&ring=B388FF&fire=FF6EC7&currStreakLabel=7DF9FF&sideLabels=E6E9FF&currStreakNum=E6E9FF&sideNums=E6E9FF&dates=8B93C9&stroke=2A3370" alt="Racha" />
</p>

<p align="center">
  <img src="./assets/activity.svg" width="100%" alt="Gráfico de actividad" />
</p>

<p align="center">
  <img src="./assets/snake.svg" width="100%" alt="Serpiente comiendo contribuciones" />
</p>

<p align="center"><img src="./assets/divider.svg" width="100%" /></p>

## `0x07` › contacto()

<p align="center">
  <a href="https://www.linkedin.com/in/kevincastanedacarreno/" target="_blank"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" /></a>
  <a href="mailto:kevin.castaneda@chohocolombia.com"><img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" /></a>
  <a href="https://github.com/KevinCastaneda10"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" /></a>
</p>

<p align="center">
  <code>01001011 01000011</code> · <sub>gracias por pasar ✌️ — <i>process.exit(0)</i></sub>
</p>
