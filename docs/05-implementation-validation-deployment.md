> Vista sincronizada del [informe canónico](../README.md), Para editar contenido, modificar README y ejecutar `python tools/report/sync_chapters.py`.

# Capítulo V: Product Implementation, Validation & Deployment

Este capítulo presenta la gestión de configuración, la implementación por sprint, las entrevistas de validación y el video del producto.

## 5.1 Software Configuration Management

### 5.1.1 Software Development Environment Configuration

| Actividad | Producto | Propósito en el proyecto | Ruta de acceso o descarga |
|---|---|---|---|
| Project Management | Trello | Product Backlog y Sprint Boards. | https://trello.com |
| Project Management | GitHub | Organización, repositorios y colaboración. | https://github.com/Grupo-Desarrollo-Aplicaciones-Web |
| Requirements Management | UXPressia | User Personas, Journey, Empathy e Impact Maps. | https://uxpressia.com |
| Requirements Management | Miro / FigJam | EventStorming. | https://miro.com · https://www.figma.com/figjam/ |
| Product UX/UI Design | Figma | Wireframes, mock-ups y prototipos. | https://www.figma.com |
| Product UX/UI Design | Lucidchart | Wireflows, User Flows y UML. | https://www.lucidchart.com |
| Software Architecture | Mermaid / Structurizr | Diagramas C4, clases y base de datos como código. | https://mermaid.js.org · https://structurizr.com |
| Software Development | Git | Control de versiones. | https://git-scm.com/downloads |
| Software Development | Visual Studio Code / WebStorm / Rider | Edición de código. | https://code.visualstudio.com · https://www.jetbrains.com |
| Software Development | Node.js y npm | Ejecución y construcción del Landing Page y la Web Application. | https://nodejs.org |
| Software Development | Vue 3, PrimeVue y Vite | Interfaces web con componentes Material. | https://vuejs.org · https://primevue.org · https://vite.dev |
| Software Development | .NET SDK, ASP.NET Core y EF Core | RESTful API en C#. | https://dotnet.microsoft.com/download |
| Software Development | MySQL 8.4 (PostgreSQL como regresión) | Persistencia relacional. | https://dev.mysql.com/downloads/ · https://www.postgresql.org/download/ |
| Software Testing | Vitest, Playwright y xUnit | Pruebas unitarias, de navegador y de API. | https://vitest.dev · https://playwright.dev · https://xunit.net |
| Software Documentation | OpenAPI (Swashbuckle) y Scalar | Contrato y consulta de los Web Services. | https://swagger.io/specification/ · https://scalar.com |
| Software Documentation | Markdown y Pandoc | Informe y exportación. | https://www.markdownguide.org · https://pandoc.org |
| Software Deployment | GitHub Pages y GitHub Actions | Publicación de sitios estáticos y automatización. | https://pages.github.com |
| Comunicación | Google Meet, Microsoft Stream y YouTube | Reuniones y publicación de videos. | https://meet.google.com · https://www.microsoft.com/microsoft-365/microsoft-stream · https://www.youtube.com |

El código usa Vue 3 y PrimeVue con las versiones fijadas en `package-lock.json`. Los scripts del backend y su README son la fuente de arranque. La variable `VITE_API_BASE_URL` apunta a `/api/v1` del backend y CORS admite el origen exacto de la aplicación.

### 5.1.2 Source Code Management

El equipo usa Git y GitHub, en la organización [Grupo-Desarrollo-Aplicaciones-Web](https://github.com/Grupo-Desarrollo-Aplicaciones-Web).

| Producto | Repositorio |
|---|---|
| Informe | [upc-project-report](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report) |
| Landing Page | [creditor-landing-page](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-landing-page) |
| Frontend Web Application | [creditor-web-app](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-web-app) |
| Web Services y pruebas | [creditor-backend](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-backend) |

**GitFlow.** Se aplica el modelo de Vincent Driessen:

| Rama | Origen | Nombre | Integración |
|---|---|---|---|
| Principal | — | `main` | Solo versiones estables. |
| Desarrollo | `main` | `develop` | Integra el siguiente incremento. |
| Feature | `develop` | `feature/<tema-en-ingles>` | Merge `--no-ff` a `develop`. |
| Release | `develop` | `release/<major.minor.patch>` | Merge a `main` con tag y de vuelta a `develop`. |
| Hotfix | `main` | `hotfix/<tema-en-ingles>` | Merge a `main` y `develop`. |

**Semantic Versioning 2.0.0.** Los releases usan `vMAJOR.MINOR.PATCH`: MAJOR para cambios incompatibles, MINOR para funcionalidad compatible y PATCH para correcciones. Plan: `v0.1.0` (AV1), `v0.2.0` (TB1), `v0.3.0` (AV2) y `v1.0.0` (TB2).

**Conventional Commits.** Formato `tipo(alcance): descripción`, con los tipos `feat`, `fix`, `docs`, `test`, `ci` y `chore`. Ejemplo: `feat(payments): register partial payments`.

La [guía de colaboración](../CONTRIBUTING.md) detalla identidad de autor y revisión. Se conserva la autoría de cada commit y no se reescribe la historia.

### 5.1.3 Source Code Style Guide & Conventions

| Aspecto | Convención verificable |
|---|---|
| DDD | Domain sin dependencias de API/EF; Application define contratos; Infrastructure implementa puertos; API compone. |
| Frontend | Contextos con presentation/application/infrastructure, componentes existentes y valores compartidos. |
| Dinero | PEN/USD separados; decimales exactos o centavos enteros, sin float para saldos. |
| Fechas | Fecha de negocio America/Lima; instantes UTC y calendario explícito de cuotas. |
| Seguridad | JWT en memoria frontend, autorización servidor, BusinessId del principal y archivos privados. |
| Errores | ProblemDetails HTTP y errores por campo; no se convierte un fallo en un éxito visual. |
| Cambios | Conventional Commits por unidad lógica; sin secretos ni archivos de dependencias generados. |
| Evidencia | SHA, comando, entorno, resultado y límite de lo comprobado. |

Todos los elementos se nombran en inglés. Referencias adoptadas:

| Lenguaje | Convenciones principales | Referencia |
|---|---|---|
| HTML y CSS | Etiquetas semánticas, minúsculas, indentación de 2 espacios, clases `kebab-case`, atributos `alt` y ARIA. | Google HTML/CSS Style Guide; HTML Style Guide and Coding Conventions |
| JavaScript | `camelCase` para variables y funciones, `PascalCase` para clases, módulos ES. | Google JavaScript Style Guide; MDN JavaScript guidelines |
| Vue | Componentes `PascalCase` de varias palabras, props tipadas, `key` en listas. | Vue Style Guide |
| C# y ASP.NET Core | `PascalCase` para tipos y miembros públicos, `camelCase` para locales, sufijo `Async`. | C# Coding Conventions; ASP.NET Core Engineering Guidelines |
| Gherkin | Un comportamiento por escenario, tercera persona, sin detalles de interfaz. | Gherkin Conventions for Readable Specifications |

### 5.1.4 Software Deployment Configuration

**Landing Page y demostración web (GitHub Pages).**

1. Clonar `creditor-landing-page` y trabajar en una rama feature.
2. Ejecutar `npm ci` y `npm run build`; el resultado queda en `dist/`.
3. Publicar el contenido construido. El sitio se sirve en [https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/) y la aplicación en [https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/app/](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/app/); [deployment.json](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/deployment.json) registra las versiones de origen.
4. El workflow `deploy.yml` de la rama `develop` automatiza la construcción y publicación del Landing Page ante cada push.
5. Verificar respuesta HTTP 200, navegación, idiomas y llamados a la acción.

**Frontend Web Application conectada.**

1. Definir `VITE_API_BASE_URL` con la URL HTTPS de la API terminada en `/api/v1`.
2. Ejecutar `npm ci`, las pruebas y `npm run build`.
3. Publicar `dist/` en un hosting estático y verificar inicio de sesión y operaciones contra la API.

**Web Services (ASP.NET Core y MySQL).**

1. Aprovisionar un servicio con runtime .NET y una instancia MySQL administrada.
2. Configurar como variables secretas la cadena de conexión, la clave JWT, los orígenes CORS y la ruta persistente de archivos. Los secretos no se guardan en el repositorio.
3. Ejecutar `dotnet publish -c Release` y desplegar el resultado.
4. Aplicar las migraciones de EF Core para MySQL.
5. Verificar `/health/live`, `/health/ready`, `/swagger/v1/swagger.json` y `/scalar/v1`.

GitHub Pages no ejecuta ASP.NET Core ni MySQL; el despliegue de los Web Services requiere un proveedor adicional.

## 5.2 Landing Page, Services & Applications Implementation

La implementación se organiza en cuatro sprints.

### 5.2.1 Sprint 1

El Sprint 1 entregó la primera versión del Landing Page y la documentación inicial. El nombre de trabajo de esa versión fue CreditFlow.

#### 5.2.1.1 Sprint Planning 1

| Sprint # | Sprint 1 |
|---|---|
| Date | 2026-09-14 |
| Time | 07:00 PM |
| Location | Google Meet |
| Prepared By | Santos Torres, Juan Manuel |
| Attendees | Santos Torres, Juan Manuel / Gutarra Velapatiño, Sebastián / Egocheaga Suyo, Miguel Angel |
| Sprint 0 Review Summary | Primer sprint del proyecto. |
| Sprint 0 Retrospective Summary | Primer sprint del proyecto. |
| Sprint 1 Goal | Our focus is on publicar el Landing Page bilingüe. We believe it delivers comprensión de la propuesta to visitantes. This will be confirmed when el sitio público muestre sus secciones en español e inglés. |
| Sprint 1 Velocity | 34 |
| Sum of Story Points | 34 |

#### 5.2.1.2 Aspect Leaders and Collaborators

L = Leader, C = Collaborator.

| Team Member | GitHub Username | Capítulo I | Capítulo V | Implementación Vue/CSS | Idiomas e interacciones | Validación documental | Despliegue |
|---|---|---|---|---|---|---|---|
| Juan Manuel Santos Torres | @JuanManuel312 | L | L | C | C | L | C |
| Sebastián Gutarra Velapatiño | @SebastianGutarra | C | C | L | L | C | C |
| Miguel Angel Egocheaga Suyo | @MiguelAngel0107 | C | C | C | C | C | L |

#### 5.2.1.3 Sprint Backlog 1

El objetivo del sprint fue publicar el Landing Page.

![Tablero del Sprint 1](../assets/tb2/sprint-1-board.png)

| Story Id | Story Title | Task Id | Task Description | Estimation (Hours) | Assigned To | Status |
|---|---|---|---|---|---|---|
| US-LP-01 | Propósito y navegación | T-LP-01 | Crear encabezado, marca y enlaces de sección. | 3 | Sebastián Gutarra Velapatiño | To-Review |
| US-LP-01 | Propósito y navegación | T-LP-02 | Construir hero, CTAs y panel ilustrativo. | 2 | Sebastián Gutarra Velapatiño | To-Review |
| US-LP-02 | Capacidades y flujo | T-LP-03 | Presentar seis características y cuatro pasos. | 3 | Miguel Angel Egocheaga Suyo | To-Review |
| US-LP-02 | Capacidades y flujo | T-LP-04 | Revisar métricas y diferenciar promesas de funciones reales. | 2 | Miguel Angel Egocheaga Suyo | To-do |
| US-LP-03 | Simulador de cuotas | T-LP-05 | Implementar entradas reactivas y resultados del simulador. | 4 | Juan Manuel Santos Torres | To-Review |
| US-LP-03 | Simulador de cuotas | T-LP-06 | Resolver definición de tasa y contrastar casos de cálculo. | 3 | Sebastián Gutarra Velapatiño | To-do |
| US-LP-04 | Planes | T-LP-07 | Implementar tarjetas y selector mensual/anual. | 2 | Sebastián Gutarra Velapatiño | To-Review |
| US-LP-04 | Planes | T-LP-08 | Aclarar moneda, descuento y facturación. | 2 | Juan Manuel Santos Torres | To-do |
| US-LP-05 | Preguntas frecuentes | T-LP-09 | Crear acordeón con estado reactivo y traducciones. | 2 | Miguel Angel Egocheaga Suyo | To-Review |
| US-LP-05 | Preguntas frecuentes | T-LP-10 | Revisar contenido, teclado y estado accesible del FAQ. | 2 | Sebastián Gutarra Velapatiño | To-do |
| US-LP-06 | Solicitud de acceso | T-LP-11 | Implementar validaciones locales del formulario. | 3 | Sebastián Gutarra Velapatiño | To-Review |
| US-LP-06 | Solicitud de acceso | T-LP-12 | Corregir confirmación, etiquetas, avisos y regreso a edición. | 3 | Juan Manuel Santos Torres | To-do |
| US-LP-07 | Idiomas | T-LP-13 | Implementar diccionarios, selector y persistencia. | 3 | Miguel Angel Egocheaga Suyo | To-Review |
| US-LP-07 | Idiomas | T-LP-14 | Revisar formatos monetarios y completitud ES/EN. | 2 | Miguel Angel Egocheaga Suyo | To-do |
| US-LP-08 | Diseño adaptable | T-LP-15 | Adaptar rejillas, controles y menú a varios anchos. | 4 | Sebastián Gutarra Velapatiño | To-Review |
| US-LP-08 | Diseño adaptable | T-LP-16 | Ejecutar pruebas responsive, teclado y destinos de enlaces. | 4 | Sebastián Gutarra Velapatiño | To-do |
| US-LP-09 | Documentación | T-LP-17 | Adaptar capítulo I y documentar configuración e implementación. | 6 | Juan Manuel Santos Torres | To-Review |
| US-LP-09 | Documentación | T-LP-18 | Diseñar entrevistas, registrar inspección y organizar evidencias. | 5 | Juan Manuel Santos Torres | To-Review |
| US-LP-10 | Publicación | T-LP-19 | Preparar configuración de ruta base y workflow de Pages. | 4 | Juan Manuel Santos Torres | Done |
| US-LP-10 | Publicación | T-LP-20 | Publicar, verificar URL y registrar ejecución. | 2 | Miguel Angel Egocheaga Suyo | Done |

#### 5.2.1.4 Development Evidence for Sprint Review

| Repository | Branch | Commit Id | Commit Message | Commit Message Body | Committed on (Date) |
|---|---|---|---|---|---|
| creditor-landing-page | develop | [7579372](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-landing-page/commit/7579372) | feat: add Vue landing foundation | — | 15/09/2026 |
| creditor-landing-page | develop | [0e8b89d](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-landing-page/commit/0e8b89d) | feat: add navigation and hero section | — | 15/09/2026 |
| creditor-landing-page | develop | [5cf922b](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-landing-page/commit/5cf922b) | feat: add product overview sections | — | 15/09/2026 |
| creditor-landing-page | develop | [31193a9](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-landing-page/commit/31193a9) | feat: add loan installment simulator | — | 15/09/2026 |
| creditor-landing-page | develop | [d1c87a5](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-landing-page/commit/d1c87a5) | feat: add conversion and footer sections | — | 15/09/2026 |
| creditor-landing-page | develop | [076c79d](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-landing-page/commit/076c79d) | Set base path for creditor landing page | — | 18/09/2026 |
| creditor-landing-page | develop | [cf734ff](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-landing-page/commit/cf734ff) | Add GitHub Actions workflow for GitHub Pages deployment | — | 18/09/2026 |

#### 5.2.1.5 Execution Evidence for Sprint Review

Se implementaron el encabezado, la presentación, las características, el simulador, los planes, las preguntas frecuentes y el formulario de contacto, en español e inglés.

![Mock-up del Landing Page](../assets/branding/mock1.png)

![Mock-up del Landing Page, secciones](../assets/branding/mock2.png)

#### 5.2.1.6 Services Documentation Evidence for Sprint Review

El alcance del Sprint 1 es un sitio estático, sin Web Services.

#### 5.2.1.7 Software Deployment Evidence for Sprint Review

El Landing Page se publicó en GitHub Pages el 18/09/2026 con el commit `cf734ff` mediante GitHub Actions: [ejecución del despliegue](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-landing-page/actions/runs/35305597000) y [sitio publicado](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/).

#### 5.2.1.8 Team Collaboration Insights during Sprint

El trabajo se integró por secciones en la rama `develop`; Miguel Angel Egocheaga Suyo registró los componentes y Juan Manuel Santos Torres la configuración de publicación.

![GitHub Contributors del Landing Page](../assets/evidence/2026-11-29/github/landing-contributors.png)

![GitHub: commits del Landing Page](../assets/evidence/2026-11-29/github/landing-commits.png)

### 5.2.2 Sprint 2

El Sprint 2 entregó la nueva versión del Landing Page y la primera versión de la Web Application.

#### 5.2.2.1 Sprint Planning 2

| Sprint # | Sprint 2 |
|---|---|
| Prepared By | Egocheaga Suyo, Miguel Angel |
| Sprint 1 Review Summary | Landing Page publicado el 18/09/2026; el diseño requería alinearse al dominio de cuentas por pagar. |
| Sprint 1 Retrospective Summary | Mantener revisión y commits por bloque de trabajo. |
| Sprint 2 Goal | Our focus is on consultar saldos y registrar compras y abonos. We believe it delivers control de obligaciones to dueños y administradores. This will be confirmed when una compra de PEN 100 con un abono de PEN 30 muestre un saldo de PEN 70. |
| Sprint 2 Velocity | 26 |
| Sum of Story Points | 26 |

#### 5.2.2.2 Aspect Leaders and Collaborators

L = Leader, C = Collaborator.

| Integrante | GitHub | Producto/investigación | Diseño/revisión visual | Implementación/integración |
|---|---|---|---|---|
| Santos Torres, Juan Manuel | JuanManuel312 | L | C | C |
| Gutarra Velapatiño, Sebastián | SebastianGutarra | C | L | C |
| Egocheaga Suyo, Miguel Angel | MiguelAngel0107 | C | C | L |

#### 5.2.2.3 Sprint Backlog 2

El objetivo del sprint fue la primera versión de la Web Application.

![Tablero del Sprint 2](../assets/tb2/sprint-2-board.png)

| Story Id | Story Title | Task Id | Task Description | Estimation (Hours) | Assigned To | Status |
|---|---|---|---|---|---|---|
| US-004 | Consultar obligaciones | T2-01 | Dashboard por moneda y vencimientos (4 h), filtros y rutas al detalle (3 h). | 7 | Egocheaga Suyo, Miguel Angel | To-Review |
| US-005 | Registrar compra | T2-03 | Formulario de compra y comprobante demo (5 h), validación de campos/proveedor y errores (3 h). | 8 | Egocheaga Suyo, Miguel Angel | To-Review |
| US-006 | Registrar abono | T2-05 | Registro de abono e historial en centavos (4 h), rechazo de sobreabono y conservación del formulario (2 h). | 6 | Egocheaga Suyo, Miguel Angel | To-Review |
| US-007 / Calidad | Historial y calidad | T2-07 | Detalle y voucher (3 h), revisión inglés/es419, teclado, responsive y pruebas del incremento (4 h). | 7 | Egocheaga Suyo, Miguel Angel | To-Review |
| US-001/002/003 | Landing Page | T2-08 | Landing, CTA y legales (4 h), contacto local sin promesa de envío (2 h). | 6 | Egocheaga Suyo, Miguel Angel | To-Review |
| Report | Informe | T2-11 | Investigación, requisitos, modelos y evidencia de Sprint 2. | 5 | Egocheaga Suyo, Miguel Angel | To-Review |
| Entrega | Entregables | T2-12 | Capturas, PDF, Keynote, formato performance y guion. | 4 | Egocheaga Suyo, Miguel Angel | To-Review |

#### 5.2.2.4 Development Evidence for Sprint Review

Commits del incremento por repositorio.

**Repositorio del informe**

| SHA | Fecha | Autor y correo | Mensaje | Body |
|---|---|---|---|---|
| [c2b7288](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/c2b72880dfea0d40c54031579d0a2ab8ae0d3d69) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(gitflow): define local TB1 feature and release workflow | — |
| [4bfa283](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/4bfa2839455010109b987127c54aced3c73a7a1a) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate local workflow conventions | — |
| [b9a2bb4](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/b9a2bb410d1927b09e2076edea40d5b5442b363f) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(sprint): prepare sprint two and preserve AV1 evidence | — |
| [f16e8bd](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/f16e8bdcc4bb725871d9c8779861b9b825b0140c) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(evidence): define reproducible local TB1 verification | — |
| [6d170fe](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/6d170fe8f97ac0cedfa0a2fbf45c18aa863a89ec) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate sprint two preparation | — |
| [d6d1c47](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/d6d1c47064683e42af6b681610be1ba9d152df7a) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(ux): add local purchase and payment wireframes | — |
| [084ad9a](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/084ad9a599cbcdd588c3477105d3c82108f59062) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(research): reconcile Lean UX competitors and interview evidence | — |
| [775efaf](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/775efaf733ddb1e25a51897dd92df2a4d2adbe5e) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(requirements): align epics acceptance rules and TB1 backlog | — |
| [3b5fb45](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/3b5fb452ad1d7970f64ae45882e80ca87950ed4d) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(architecture): align frontend containers classes and database | — |
| [a3afc51](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/a3afc5151398248704cfc70aa535b90da19d26ef) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(design): align TB1 screens flows and local execution captures | — |
| [8154fc5](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/8154fc597d37710e91bb83e5d08b00f95a58a3a7) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate local UX corrections | — |
| [1546f42](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/1546f423c93b59b7e5d92da6134363b10bb4a67e) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate TB1 research corrections | — |
| [23976e8](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/23976e8862cb42f8b16e830e6b9bd51bd52b0c65) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate requirements and model alignment | — |
| [691f63c](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/691f63c8eec11c2ab4bbeb9895cbecbe647d15cf) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(outcome): record verified TB1 contributions and report index | — |
| [2d8dcb2](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/2d8dcb229883adaa142d38bf540b7c8cde820bbe) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(delivery): update TB1 conclusions annexes and submission scope | — |
| [ef18b2b](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/ef18b2b47f4a42f0f57a69f96cac9ead144e339e) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(report): correct profile version table and purchase wireframe | — |
| [967ff5f](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/967ff5f9d66e18cdfacac9cc964af55b16b3cafa) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(evidence): record verified local tests and payment screenshots | — |
| [ca3ee09](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/ca3ee095fd3c3a736d597b1c32c66892387a8474) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | build(delivery): add reproducible local TB1 export and packaging tools |

**Repositorio creditor-landing-page**

| SHA | Fecha | Autor y correo | Mensaje | Body |
|---|---|---|---|---|
| 8fdd291 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | feat: present CREDITOR accounts payable content | — |
| 5bc3d41 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | merge: integrate CREDITOR landing content | — |
| 099ed12 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | feat: connect segment calls to action to configurable frontend | — |
| 1ba613b | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | merge: integrate frontend navigation | — |
| ed3f923 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | feat: make local contact demo and legal pages accessible | — |
| 410b973 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | merge: integrate accessible local contact and legal pages | — |
| 62eceff | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | fix: validate TB1 loan math and local quality workflow | — |
| cc1b4cf | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | merge: integrate verified local TB1 quality checks |

**Repositorio creditor-web-app**

| SHA | Fecha | Autor y correo | Mensaje | Body |
|---|---|---|---|---|
| e292287 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | feat(app): add Vue PrimeVue Material and bilingual application shell | — |
| beeff2a | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate application foundation | — |
| 65d32b9 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | feat(purchases): enforce tenant scoped credit purchase rules and local persistence | — |
| c545241 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | feat(purchases): add dashboard supplier list filters and purchase registration | — |
| b64c67d | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate accounts payable feature | — |
| ee71505 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | feat(payments): add payment history and enforce remaining balance | — |
| 9625af0 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate purchase payments | — |
| 8f50367 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | fix(payments): connect history records and translated heading | — |
| c907c5a | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | test(tb1): verify browser payment flow and accessible navigation | — |
| f9cda20 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(tb1): document local execution contracts and release workflow | — |
| 5895830 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate local quality checks | — |
| fa9155c | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | fix(i18n): preserve UTF-8 Spanish and page metadata | — |
| 1cf715d | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate text encoding correction | — |
| 799dbe3 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | fix(payments): make payment history readable on desktop and mobile | — |
| f4d367f | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate payment history layout |

#### 5.2.2.5 Execution Evidence for Sprint Review

Se verificaron el Landing Page y el flujo de compra, abono y saldo.

| Producto | Versión evaluada | Comando | Resultado consignado |
|---|---|---|---|
| Landing | `cc1b4cf` | `npm test`; `npm run build`; `npm audit --omit=dev` | 12 pruebas aprobadas, build aprobado y 0 vulnerabilidades de producción. |
| Frontend: dominio | `1cf715d` | `npm ci`; `npm test` | Instalación reproducible y 14 pruebas de dominio aprobadas. |
| Frontend: navegador y build final | `f4d367fa18fab41408a37bda873325078618a2d4` | `npm run test:e2e`; `npm run build` | 2 pruebas de navegador y build aprobados después del ajuste del historial. |

| Escenario | Resultado registrado | Evidencia |
|---|---|---|
| Compra PEN 100 + abono PEN 30 | Saldo PEN 70 y un movimiento; persiste al recargar. | [Saldo](../assets/ux/tb1/frontend-balance-es.png), [historial](../assets/ux/tb1/frontend-history-es.png). |
| Intento de abono PEN 71 con saldo 70 | Rechazo, entrada conservada y sin cambio del saldo/historial. | [Error de abono](../assets/ux/tb1/frontend-payment-error-form.png). |
| Navegación landing → frontend | CTA a dashboard y registro de compra locales. | [Registro JSON](../assets/ux/tb1/execution.json). |
| Formulario de contacto | Errores visibles; confirmación informa que nada fue enviado ni guardado. | [Validación](../assets/ux/tb1/landing-contact-errors.png), [confirmación](../assets/ux/tb1/landing-contact-demo.png). |
| Escritorio/móvil | 1440 × 1000 y 390 × 844; sin desbordamiento en las vistas registradas. | [Dashboard](../assets/ux/tb1/frontend-dashboard-en.png), [móvil](../assets/ux/tb1/frontend-mobile-es.png). |

![Dashboard de obligaciones en inglés](../assets/ux/tb1/frontend-dashboard-en.png)

![Detalle de compra y saldo en español](../assets/ux/tb1/frontend-detail-es.png)

![Rechazo de un abono superior al saldo](../assets/ux/tb1/frontend-payment-error-form.png)

#### 5.2.2.6 Services Documentation Evidence for Sprint Review

En este sprint se definió el contrato de los servicios que se implementaron en el Sprint 3.

| Operación | Finalidad | Respuestas |
|---|---|---|
| GET `/api/v1/purchases` | Consultar obligaciones con filtros y paginación por organización. | 200; 401/403 sin autorización. |
| POST `/api/v1/purchases` | Registrar compra según R-01–06. | 201; 400/422 para datos inválidos; 401/403. |
| POST `/api/v1/purchases/{purchaseId}/payments` | Registrar abono y actualizar saldo de forma atómica. | 201; 404 compra inaccesible; 422 sobreabono. |
| OpenAPI | Describir autenticación, parámetros, schemas y respuestas reales. | Contrato concordante con servicio ejecutado. |

#### 5.2.2.7 Software Deployment Evidence for Sprint Review

El 04/10/2026 se publicaron en GitHub Pages el [Landing Page](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/) (fuente `e26fddd`) y la demostración de la [Web Application](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/app/) (fuente `fd72446`), según [deployment.json](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/deployment.json). Publicación en la rama `gh-pages`, commit `d347484`.

#### 5.2.2.8 Team Collaboration Insights during Sprint

Miguel Angel Egocheaga Suyo implementó el incremento; Sebastián Gutarra Velapatiño incorporó la captura y explicación del prototipo (`d1e6ddc`, `4e2fa6e`) y Juan Manuel Santos Torres amplió la documentación del sprint (`957dd47`).

![Commits por integrante](../assets/tb2/commits-by-member.png)

### 5.2.3 Sprint 3

El Sprint 3 conectó la Web Application con los Web Services.

#### 5.2.3.1 Sprint Planning 3

| Sprint # | Sprint 3 |
|---|---|
| Prepared By | Egocheaga Suyo, Miguel Angel |
| Sprint 2 Review Summary | Primera Web Application con compras, abonos y saldos en el navegador. |
| Sprint 2 Retrospective Summary | Separar la demostración de las operaciones de servidor. |
| Sprint 3 Goal | Our focus is on conectar la aplicación con una API propia. We believe it delivers registros persistentes y seguros to dueños y administradores. This will be confirmed when una sesión nueva consulte las compras, abonos y préstamos guardados. |
| Sprint 3 Velocity | 50 |
| Sum of Story Points | 50 |

#### 5.2.3.2 Aspect Leaders and Collaborators

L = Leader, C = Collaborator.

| Team Member | GitHub Username | Web Services | Web Application | Informe |
|---|---|---|---|---|
| Santos Torres, Juan Manuel | JuanManuel312 | C | C | C |
| Egocheaga Suyo, Miguel Angel | MiguelAngel0107 | L | L | L |
| Gutarra Velapatiño, Sebastián | SebastianGutarra | C | C | C |

#### 5.2.3.3 Sprint Backlog 3

El objetivo fue completar abonos, filtros, préstamos, persistencia y documentación.

![Tablero del Sprint 3](../assets/tb2/sprint-3-board.png)

| Story Id | Story Title | Task Id | Task Description | Estimation (Hours) | Assigned To | Status |
|---|---|---|---|---|---|---|
| US-006/007, TS-002 | Abonos | T3-01 | Inserción explícita de cada Payment y pruebas secuenciales/concurrentes. | — | Egocheaga Suyo, Miguel Angel | To-Review |
| US-004/008 | Filtros | T3-02 | Mismos parámetros para lista, summary y CSV; no exportar criterios sin aplicar. | — | Egocheaga Suyo, Miguel Angel | To-Review |
| US-009 | Préstamos | T3-03 | Loan/Installments, migraciones, contratos, adapter/use case/view Vue. | — | Egocheaga Suyo, Miguel Angel | To-Review |
| TS-001 | Persistencia | T3-04 | MySQL, cadena propia, pruebas reales y script de arranque. | — | Egocheaga Suyo, Miguel Angel | To-Review |
| TS-003 | Contrato | T3-05 | Scalar con OpenAPI y rutas de salud. | — | Egocheaga Suyo, Miguel Angel | To-Review |
| — | Informe | T3-06 | Revisar capítulo por capítulo y modelos contra código. | — | Egocheaga Suyo, Miguel Angel | To-Review |

#### 5.2.3.4 Development Evidence for Sprint Review

| Repository | Branch | Commit Id | Commit Message | Commit Message Body | Committed on (Date) |
|---|---|---|---|---|---|
| upc-project-report | develop | [835b48f](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/835b48f) | docs(report): add current US005 credit purchase evidence | — | 02/11/2026 |
| upc-project-report | develop | [e089708](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/e089708) | docs(report): align AV2 chapters and diagrams with connected application | — | 13/11/2026 |
| upc-project-report | develop | [251ced8](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/251ced8) | fix(report): validate chapter views and export canonical source once | — | 13/11/2026 |
| upc-project-report | develop | [5c81372](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/5c81372) | docs(av2): record verified MySQL PostgreSQL Scalar and browser evidence | — | 13/11/2026 |
| upc-project-report | main | [8745dc2](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/8745dc2) | docs: add ABET Student Outcome 5 section | — | 13/11/2026 |
| upc-project-report | main | [6c3a8b4](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/6c3a8b4) | ci(report): auto-sync chapter views before export | — | 13/11/2026 |
| creditor-web-app | develop | [226c07a](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-web-app/commit/226c07a) | feat(demo): add merchant workflows and account statements | — | 09/11/2026 |
| creditor-web-app | develop | [89b6cee](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-web-app/commit/89b6cee) | refactor(frontend): organize financial models into domain contexts | — | 09/11/2026 |
| creditor-web-app | develop | [569ede8](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-web-app/commit/569ede8) | feat(identity): connect Vue sessions to ASP.NET Core | — | 09/11/2026 |
| creditor-web-app | develop | [a93d9f2](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-web-app/commit/a93d9f2) | feat(payables): register suppliers purchases and payments via REST | — | 09/11/2026 |
| creditor-web-app | develop | [bc4e024](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-web-app/commit/bc4e024) | feat(treasury): connect cash accounts movements and fund allocations | — | 09/11/2026 |
| creditor-web-app | develop | [8956a7e](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-web-app/commit/8956a7e) | refactor(frontend): share translations and domain values across contexts | — | 09/11/2026 |
| creditor-web-app | develop | [d6149dd](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-web-app/commit/d6149dd) | test(workspace): verify connected payable and treasury workflows in the browser | — | 09/11/2026 |
| creditor-web-app | develop | [9f786a7](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-web-app/commit/9f786a7) | fix(workspace): restore the established CREDITOR interface | — | 09/11/2026 |
| creditor-web-app | develop | [b4fbc26](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-web-app/commit/b4fbc26) | feat(payables): apply obligation filters to totals and CSV | — | 13/11/2026 |
| creditor-web-app | develop | [7596d0e](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-web-app/commit/7596d0e) | feat(loans): connect agreed monthly schedules to the API | — | 13/11/2026 |
| creditor-web-app | develop | [6103f29](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-web-app/commit/6103f29) | test(integration): verify filtered settlement and database-backed workflows | — | 13/11/2026 |
| creditor-backend | develop | [c9cbdc6](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-backend/commit/c9cbdc6) | feat(domain): model payable aggregates and treasury ledger | — | 09/11/2026 |
| creditor-backend | develop | [9e6605f](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-backend/commit/9e6605f) | test(migrations): exercise PostgreSQL upgrades with synthetic data | — | 09/11/2026 |
| creditor-backend | develop | [a46ce87](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-backend/commit/a46ce87) | test(migrations): preserve demo balances across PostgreSQL upgrades | — | 09/11/2026 |
| creditor-backend | develop | [343c30a](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-backend/commit/343c30a) | feat(workspace): start Vue and ASP.NET Core together locally | — | 09/11/2026 |
| creditor-backend | develop | [f3e8520](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-backend/commit/f3e8520) | fix(payments): insert each new payment explicitly | — | 09/11/2026 |
| creditor-backend | develop | [ecd82db](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-backend/commit/ecd82db) | feat(loans): persist agreed monthly loan schedules | — | 13/11/2026 |
| creditor-backend | develop | [c9c7815](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-backend/commit/c9c7815) | feat(persistence): migrate the local workspace to MySQL | — | 13/11/2026 |
| creditor-backend | develop | [1482b10](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-backend/commit/1482b10) | feat(docs): expose Scalar and document loan contracts | — | 13/11/2026 |
| creditor-backend | develop | [3024610](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-backend/commit/3024610) | fix(persistence): preserve reference semantics across MySQL migration | — | 13/11/2026 |
| creditor-backend | develop | [31a7f90](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-backend/commit/31a7f90) | feat(dev): add managed local MySQL startup scripts | — | 13/11/2026 |

#### 5.2.3.5 Execution Evidence for Sprint Review

Resultados aprobados: dominio 33 pruebas, API con SQLite 113, migraciones PostgreSQL 17, suite general con MySQL 113, migraciones MySQL 15, pruebas unitarias Vue 71, navegador 22 y cuatro recorridos conectados por motor. [Detalle de la evidencia](../docs/av2/estado-implementacion.md).

![Préstamos en escritorio](../assets/evidence/2026-11-13/loans-desktop.png)

![Préstamos en móvil](../assets/evidence/2026-11-13/loans-mobile.png)

#### 5.2.3.6 Services Documentation Evidence for Sprint Review

La API publica OpenAPI en `/swagger/v1/swagger.json` y Scalar en `/scalar/v1`. La documentación expone 31 rutas, incluidas las operaciones de préstamos. El arranque cotidiano usa `http://127.0.0.1:5188/scalar/v1`. Rutas relevantes:

| Ruta | Operación |
|---|---|
| `/api/v1/auth/register`, `/login`, `/me` | Crear negocio, autenticar y consultar identidad. |
| `/api/v1/users` | Crear miembro, exclusivo Owner. |
| `/api/v1/suppliers` | Registro y consulta de proveedores del negocio. |
| `/api/v1/purchases`, `/summary`, `/export` | Registro, listado, saldos por moneda y CSV filtrado. |
| `/api/v1/purchases/{id}/payments` | Abonos e historial; voucher y receipt en subrutas protegidas. |
| `/api/v1/loans` y `/{id}` | Registro, listado y cronograma del acuerdo. |
| `/api/v1/treasury/*` | Partes, proyectos, cuentas, movimientos, asignaciones y fondos. |
| `/api/v1/exchange-rates/reference` | Cotización referencial BCRPData/SBS. |
| `/health/live`, `/health/ready` | Proceso disponible y disponibilidad de esquema/base. |

Los servicios responden 201 al crear, 200 al consultar, 400 ante solicitudes mal formadas, 401 sin sesión, 403 por rol, 404 para datos inaccesibles, 409 por conflicto y 422 por reglas de dominio.

![Documentación de la API en Scalar](../assets/evidence/2026-11-13/scalar.png)

#### 5.2.3.7 Software Deployment Evidence for Sprint Review

Los Web Services y la aplicación conectada se ejecutaron en el entorno de desarrollo con MySQL 8.4; la documentación se sirve en `http://127.0.0.1:5188/scalar/v1`.

#### 5.2.3.8 Team Collaboration Insights during Sprint

El incremento se desarrolló con ramas por alcance integradas en `develop`.

![GitHub: commits de Miguel Angel Egocheaga Suyo](../assets/evidence/2026-11-29/github/report-commits-miguel.png)

### 5.2.4 Sprint 4

El Sprint 4 se orienta a la versión final de los productos digitales.

#### 5.2.4.1 Sprint Planning 4

| Sprint # | Sprint 4 |
|---|---|
| Date | 2026-11-15 |
| Time | 07:00 PM |
| Location | Google Meet |
| Prepared By | Santos Torres, Juan Manuel |
| Attendees (to planning meeting) | Santos Torres, Juan Manuel / Egocheaga Suyo, Miguel Angel / Gutarra Velapatiño, Sebastián |
| Sprint 3 Review Summary | Abonos sucesivos, filtros y CSV, préstamos, MySQL y documentación de servicios con pruebas aprobadas. |
| Sprint 3 Retrospective Summary | Publicar los repositorios en la organización, revisar mediante Pull Requests y registrar el tablero. |
| Sprint 4 Goal | Our focus is on publicar la versión final de CREDITOR, desde el Landing Page hasta la aplicación conectada con sus servicios. We believe it delivers acceso en línea para registrar compras y revisar obligaciones to dueños y administradores de mypes. This will be confirmed when un usuario de cada segmento complete desde las URL públicas una compra, un abono y la consulta de saldo. |
| Sprint 4 Velocity | 31 |
| Sum of Story Points | 31: US-001 (3), US-004 (8), US-005 (8), US-006 (5), US-010 (2), US-011 (2), TS-003 (3) |

**Acta de Sprint Planning 4**

| Campo | Contenido |
|---|---|
| Moderador | Santos Torres, Juan Manuel |
| Agenda | 1. Revisión del Sprint 3. 2. Sprint Goal. 3. Selección de historias. 4. Tareas y responsables. 5. Definition of Done. |
| Acuerdos | Publicar los Web Services y la aplicación conectada, asumir las tareas T4-01 a T4-10 e integrar mediante feature branches y Pull Requests. |
| Definition of Done | Criterios de aceptación verificados, pruebas aprobadas, versión publicada, documentación actualizada y revisión de un compañero. |
| Seguimiento | Dos reuniones de sincronización por semana en Google Meet. |
| Confirmación | Los tres integrantes confirman sus perfiles, acciones, liderazgo y tareas asignadas. |

#### 5.2.4.2 Aspect Leaders and Collaborators

Los aspectos del Sprint 4 son Landing Page, Frontend Web Application, Web Services y despliegue, y validación con videos. L = Leader, C = Collaborator.

| Team Member (Last Name, First Name) | GitHub Username | Landing Page | Frontend Web Application | Web Services y despliegue | Validación y videos |
|---|---|---|---|---|---|
| Santos Torres, Juan Manuel | JuanManuel312 | C | C | C | L |
| Egocheaga Suyo, Miguel Angel | MiguelAngel0107 | C | C | L | C |
| Gutarra Velapatiño, Sebastián | SebastianGutarra | L | L | C | C |

#### 5.2.4.3 Sprint Backlog 4

El objetivo es publicar y validar la versión final.

![Tablero del Sprint 4](../assets/tb2/sprint-4-board.png)

| Story Id | Story Title | Task Id | Task Title | Task Description | Estimation (Hours) | Assigned To | Status |
|---|---|---|---|---|---:|---|---|
| US-001 | Conocer la propuesta | T4-01 | Actualizar el Landing Page | Textos finales, meta tags y video About-the-Product incrustado. | 6 | Sebastián Gutarra | In-Process |
| US-010 | Elegir idioma | T4-02 | Completar i18n y a11y | Revisar en_US y es_419, atributos ARIA, foco y contraste. | 5 | Sebastián Gutarra | In-Process |
| US-011 | Acceder según segmento | T4-03 | Conectar llamados a la acción | Dirigir cada CTA a su vista en la aplicación final e incrustar About-the-Team. | 4 | Juan Manuel Santos | In-Process |
| US-004 | Consultar obligaciones | T4-04 | Publicar vistas conectadas | Configurar la URL de la API y verificar el panel y los filtros. | 8 | Sebastián Gutarra | In-Process |
| US-005 | Registrar compra | T4-05 | Verificar compra en producción | Probar registro, validaciones y adjuntos en el entorno publicado. | 6 | Juan Manuel Santos | In-Process |
| US-006 | Registrar abono | T4-06 | Verificar abonos en producción | Probar abonos, sobreabono y concurrencia contra la API publicada. | 6 | Miguel Egocheaga | In-Process |
| TS-003 | Contrato OpenAPI | T4-07 | Desplegar Web Services | Hosting, MySQL, migraciones, secretos, CORS y salud. | 8 | Miguel Egocheaga | In-Process |
| TS-003 | Contrato OpenAPI | T4-08 | Publicar documentación | Verificar Swagger/OpenAPI y capturar interacciones con datos de muestra. | 4 | Miguel Egocheaga | In-Process |
| — | Validación | T4-09 | Entrevistas de validación | Realizar 3 a 5 sesiones por segmento y registrar heurísticas. | 8 | Juan Manuel Santos | To-do |
| — | Entrega | T4-10 | Videos finales | Editar About-the-Product y About-the-Team y publicarlos. | 8 | Equipo | To-do |

#### 5.2.4.4 Development Evidence for Sprint Review

Commits del sprint en el repositorio del informe.

| Repository | Branch | Commit Id | Commit Message | Commit Message Body | Committed on (Date) |
|---|---|---|---|---|---|
| upc-project-report | develop | [e7d3bec](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/e7d3bec) | docs(requirements): consolidate user stories, impact map and product backlog | — | 29/11/2026 |
| upc-project-report | develop | [90ce9bd](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/90ce9bd) | docs(design): define SEO and meta tags for landing page and web application | — | 29/11/2026 |
| upc-project-report | develop | [5316c25](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/5316c25) | docs(config): complete software configuration management section | — | 29/11/2026 |
| upc-project-report | develop | [b547971](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/b547971) | docs(sprint): add sprint 4 plan and published deployment evidence | — | 29/11/2026 |
| upc-project-report | develop | [98927c2](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/98927c2) | docs(validation): design validation interviews and heuristic evaluation format | — | 29/11/2026 |
| upc-project-report | develop | [d2a5eb5](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/d2a5eb5) | docs(video): record about-the-product and about-the-team data | — | 29/11/2026 |
| upc-project-report | develop | [6a02327](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/6a02327) | docs(conclusions): contrast lean ux hypotheses and add roadmap | — | 29/11/2026 |
| upc-project-report | develop | [604b088](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/604b088) | docs(report): update cover, version log and collaboration insights | — | 29/11/2026 |
| upc-project-report | develop | [bcb067b](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/bcb067b) | docs(report): add exposition videos annex, references and wording fixes | — | 29/11/2026 |
| upc-project-report | develop | [085c41d](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/085c41d) | docs(report): refresh table of contents and sprint 4 report commits | — | 29/11/2026 |
| upc-project-report | develop | [ca5dd48](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/ca5dd48) | docs(report): sync chapter views and audit coverage | — | 29/11/2026 |
| upc-project-report | develop | [77bf5b7](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/77bf5b7) | chore(export): generate tb2 report pdf with repository links | — | 29/11/2026 |
| upc-project-report | develop | [2481320](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/2481320) | docs(ux): add proto-personas, journey maps and empathy maps | — | 29/11/2026 |
| upc-project-report | develop | [e1985bc](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/e1985bc) | docs(requirements): add impact map and product backlog board | — | 29/11/2026 |
| upc-project-report | develop | [b045f5b](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/b045f5b) | docs(design): add wireframes, wireflows and user flows | — | 29/11/2026 |
| upc-project-report | develop | [50c64bb](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/50c64bb) | docs(sprint): add sprint boards | — | 29/11/2026 |
| upc-project-report | develop | [9386482](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/9386482) | docs(team): add startup name and member profiles | — | 29/11/2026 |
| upc-project-report | develop | [113fdcb](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/113fdcb) | docs(outcome): add tb2 contributions and commitments | — | 29/11/2026 |
| upc-project-report | develop | [ce5588a](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/ce5588a) | docs(insights): add github collaboration analytics | — | 29/11/2026 |

#### 5.2.4.5 Execution Evidence for Sprint Review

Vistas de los sitios publicados.

![Landing Page publicado, vista de escritorio con llamados a la acción por segmento](../assets/evidence/2026-11-29/landing-desktop.png)

![Landing Page publicado, vista angosta con diseño adaptable](../assets/evidence/2026-11-29/landing-mobile.png)

![Demostración publicada de la Web Application, resumen de obligaciones por moneda](../assets/evidence/2026-11-29/app-desktop.png)

#### 5.2.4.6 Services Documentation Evidence for Sprint Review

Endpoints documentados con OpenAPI.

| Verbo HTTP | Sintaxis | Parámetros | Respuesta |
|---|---|---|---|
| POST | `/api/v1/auth/register` | Datos del negocio y del usuario | Crea el negocio y su usuario Owner (201). |
| POST | `/api/v1/auth/login` | Credenciales | Entrega el token de acceso (200). |
| GET | `/api/v1/auth/me` | Token | Identidad del usuario (200). |
| POST | `/api/v1/users` | Datos del miembro; solo Owner | Crea un miembro (201). |
| GET, POST | `/api/v1/suppliers` | Datos del proveedor al registrar | Lista o registra proveedores. |
| GET, POST | `/api/v1/purchases` | Filtros de consulta o datos de la compra | Lista paginada (200) o compra creada (201). |
| GET | `/api/v1/purchases/{id}` | id | Detalle y saldo de la compra. |
| GET | `/api/v1/purchases/summary` | Filtros | Totales por moneda. |
| GET | `/api/v1/purchases/export` | Filtros | Archivo CSV de la selección. |
| GET, POST | `/api/v1/purchases/{id}/payments` | id; importe, fecha y nota | Historial o abono creado (201). |
| GET, POST | `/api/v1/loans` | Principal, moneda, tasa opcional y cuotas | Lista o préstamo creado (201). |
| GET | `/api/v1/loans/{id}` | id | Cronograma del préstamo. |
| GET | `/api/v1/exchange-rates/reference` | — | Cotización referencial con su fuente. |
| GET | `/health/live, /health/ready` | — | Estado del servicio y de la base de datos. |

Errores: 400 solicitud mal formada, 401 sin sesión, 403 rol no admitido, 404 dato inaccesible, 409 conflicto y 422 regla de dominio, según el endpoint.

![Documentación de préstamos en Scalar](../assets/evidence/2026-11-13/scalar-loans.png)

#### 5.2.4.7 Software Deployment Evidence for Sprint Review

| Producto | Entorno | URL |
|---|---|---|
| Landing Page | GitHub Pages | [Landing Page](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/) |
| Frontend Web Application | GitHub Pages | [Web Application](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/app/) |
| Web Services | Entorno de desarrollo | `http://127.0.0.1:5188/scalar/v1` |

#### 5.2.4.8 Team Collaboration Insights during Sprint

La actividad del sprint se registra en GitHub.

![GitHub: commits del Sprint 4 en el informe](../assets/evidence/2026-11-29/github/report-commits-juan.png)

## 5.3 Validation Interviews

Las entrevistas de validación evalúan el Landing Page y la aplicación con usuarios de ambos segmentos.

### 5.3.1 Diseño de entrevistas

Cada sesión dura de 20 a 30 minutos, se graba con consentimiento y usa datos ficticios. Se requieren de 3 a 5 participantes por segmento. El participante usa el [Landing Page](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/) y la aplicación, pensando en voz alta; el moderador no guía la solución.

| Momento | Actividad | Duración |
|---|---|---:|
| Apertura | Consentimiento, perfil (nombre, edad, distrito, rol, dispositivo y navegador). | 3 min |
| Landing Page | Explicar con sus palabras qué ofrece el producto, a quién se dirige y elegir el llamado a la acción que le corresponde. | 5 min |
| Aplicación | Realizar las tareas de su segmento. | 15 min |
| Cierre | Utilidad percibida, dificultades y mejoras. | 5 min |

| Segmento | Tareas | User flows evaluados |
|---|---|---|
| S1: dueños de mypes | 1. Identificar cuánto debe por moneda. 2. Encontrar el próximo vencimiento. 3. Explicar el saldo de una compra con abonos. 4. Revisar las cuotas de un préstamo (en la versión conectada). | Consulta de obligaciones, historial de abonos y préstamos. |
| S2: administradores o finanzas | 1. Registrar un proveedor y una compra a crédito. 2. Registrar un abono parcial. 3. Corregir un sobreabono. 4. Filtrar y exportar obligaciones (en la versión conectada). | Registro de compra, abono, error y exportación. |

Preguntas de cierre para ambos segmentos:

1. ¿Qué fue lo más fácil y lo más difícil?
2. ¿Qué significa para usted el saldo mostrado y de dónde sale?
3. ¿Qué información le faltó para decidir un pago?
4. ¿Cómo lo hace hoy y en qué cambiaría su trabajo usar CREDITOR?
5. Del 1 al 5, ¿qué tan probable es que lo use cada semana? ¿Por qué?

Por tarea se registra: completada sin ayuda, con ayuda o no completada; tiempo; errores; y cita breve.

### 5.3.2 Registro de entrevistas

Esta versión del informe no incluye registros de sesiones de validación. Cada registro consigna código, segmento, nombres y apellidos, edad, distrito, captura, video, inicio, duración y resumen.

### 5.3.3 Evaluaciones según heurísticas

**UX Heuristics & Principles Evaluation (Usability – Inclusive Design – Information Architecture)**

| Campo | Registro |
|---|---|
| Carrera | Ingeniería de Software |
| Curso | Aplicaciones Web |
| Sección | 16127 |
| Profesor | Villafuerte Bazán, Oscar Iván |
| Auditor | Equipo CREDITOR |
| Cliente(s) | Usuarios de los segmentos S1 y S2 |
| Sitio o app a evaluar | CREDITOR: Landing Page y Web Application |

**Tareas a evaluar:** comprender la propuesta y elegir un llamado a la acción; consultar obligaciones; registrar proveedor y compra; registrar un abono; revisar historial; exportar obligaciones; consultar préstamos. **No incluidas:** administración de usuarios, tesorería, cotización externa y suscripciones.

| Nivel | Escala de severidad |
|---:|---|
| 1 | Problema superficial: se supera con facilidad u ocurre con muy poca frecuencia. |
| 2 | Problema menor: más frecuente o algo más difícil de superar; prioridad baja. |
| 3 | Problema mayor: frecuente o los usuarios no logran resolverlo; prioridad alta. |
| 4 | Problema muy grave: impide continuar; debe corregirse antes del lanzamiento. |

Al no incluirse sesiones de validación, no se registran hallazgos. Cada hallazgo se describe con título, severidad, heurística violada, descripción, captura y recomendación.

## 5.4 Video About-the-Product

El video presenta el modelo de negocio, las características de CREDITOR y escenas de uso.

[![Video About-the-Product](https://img.youtube.com/vi/LGV7hN8I4No/hqdefault.jpg)](https://youtu.be/LGV7hN8I4No)

| Dato | Registro |
|---|---|
| Título | Video about the product - Creditor |
| URL | https://youtu.be/LGV7hN8I4No |
| Duración | 00:19:08 |
