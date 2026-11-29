> Vista sincronizada del [informe canónico](../README.md), corte AV2 13/11/2026. Para editar contenido, modificar README y ejecutar `python tools/report/sync_chapters.py`.

# Capítulo V: Product Implementation, Validation & Deployment

Este capítulo registra el incremento técnico local AV2 al **13 de noviembre de 2026** y conserva Sprint 1/2 como antecedentes fechados. La interfaz Vue se comunica con ASP.NET Core y el motor vigente es MySQL. La evidencia de ejecución y sus límites se reúne en 5.2.3. No se realizó push, release ni despliegue del corte actual.


> **Lectura por fecha:** Sprint 1 y Sprint 2 conservan su corte AV1/TB1. Las expresiones «API futura» dentro de esos sprints son históricas. El anexo B conserva el 02/11; la implementación vigente y la comunicación frontend/API se documentan en Sprint 3 y la matriz AV2. No se reescriben evidencias antiguas para hacerlas parecer pruebas actuales.

## 5.1 Software Configuration Management

### 5.1.1 Software Development Environment Configuration

| Actividad | Producto | Propósito en el proyecto | Ruta de acceso o descarga |
|---|---|---|---|
| Project Management | Trello | Product Backlog y Sprint Boards (tablero por registrar). | https://trello.com |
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

| Producto | Repositorio | Estado verificado el 29/11/2026 |
|---|---|---|
| Informe | [upc-project-report](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report) | Público. |
| Landing Page | [creditor-landing-page](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-landing-page) | Público; ramas `develop`, `feature/*` y `gh-pages`. |
| Frontend Web Application | `creditor-web-app` | No figura en la organización pública: pendiente de publicar. |
| Web Services (con pruebas unitarias y de integración) | `creditor-backend` | No figura en la organización pública: pendiente de publicar. |

**GitFlow.** Se aplica el modelo de Vincent Driessen:

| Rama | Origen | Nombre | Integración |
|---|---|---|---|
| Principal | — | `main` | Solo versiones estables. |
| Desarrollo | `main` | `develop` | Integra el siguiente incremento. |
| Feature | `develop` | `feature/<tema-en-ingles>` | Merge `--no-ff` a `develop`. |
| Release | `develop` | `release/<major.minor.patch>` | Merge a `main` con tag y de vuelta a `develop`. |
| Hotfix | `main` | `hotfix/<tema-en-ingles>` | Merge a `main` y `develop`. |

**Semantic Versioning 2.0.0.** Los releases usan `vMAJOR.MINOR.PATCH`: MAJOR para cambios incompatibles, MINOR para funcionalidad compatible y PATCH para correcciones. Plan: `v0.1.0` (AV1), `v0.2.0` (TB1), `v0.3.0` (AV2) y `v1.0.0` (TB2). Los tags solo se crean sobre versiones realmente liberadas.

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
3. Publicar el contenido construido. La versión vigente se sirve en [https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/) y la aplicación en [https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/app/](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/app/); [deployment.json](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/deployment.json) registra las versiones de origen.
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

GitHub Pages no ejecuta ASP.NET Core ni MySQL; el despliegue de los Web Services requiere un proveedor adicional, todavía por elegir.

## 5.2 Landing Page, Services & Applications Implementation

La landing se conserva como punto de entrada. El workspace conectado implementa US-004–009 y servicios TS-001–003 con los límites descritos en el capítulo III. Sprint 1 y Sprint 2 documentan la evolución histórica; Sprint 3 reúne la preparación técnica actual y sus pendientes de aceptación.

### 5.2.1 Sprint 1


El Sprint 1 produjo la primera landing e insumos de diseño/documentación. La ficha histórica se conserva en [Sprint 1](../README.md#521-sprint-1). Su publicación del 18/09 es evidencia de AV1; no se presenta como un nuevo deployment TB1. La redacción extensa original se conserva en el [archivo de AV1](../README.md#5211-sprint-planning-1) para mantener trazabilidad de las correcciones.

El incremento inicial incorporó componentes de landing mediante features y merges el 14/09/2026. La versión cf734ff añadió Pages/base de Vite y se publicó el 18/09/2026. El [capítulo original](../README.md#5211-sprint-planning-1) conserva la planificación y redacción de AV1 para referencia.

| Evidencia | Registro |
|---|---|
| Fundación Vue | 7579372 |
| Navegación y hero | 0e8b89d |
| Producto y presentación | 5cf922b |
| Simulador de cuota | 31193a9 |
| Conversión y footer | d1c87a5 |
| Configuración de publicación | 076c79d y cf734ff |

[Deployment histórico](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-landing-page/actions/runs/35305597000). Las estimaciones y tareas redactadas posteriormente no constituyen horas reales ni actas de reuniones. Sprint 2 corrige marca, dominio, idioma, CTA, estados de contacto y evidencia de implementación.

> **Registro histórico AV1:** la redacción siguiente conserva la marca previa CreditFlow y las propuestas del archivo original. Sus pendientes son los de ese registro; la publicación posterior del 18/09 se documenta arriba. No constituye un plan de trabajo recién acordado.


#### 5.2.1.1 Sprint Planning 1

**Naturaleza del registro.** Las fechas, horas, estimaciones y actividades de planificación siguientes se proponen para la semana del 14 al 20 de septiembre de 2026. No existe acta que acredite que la reunión ya ocurrió. La implementación visible tiene commits del 14 de septiembre; el plan organiza su documentación, revisión y preparación de entrega, además de reconstruir el backlog del incremento.

| Sprint # | Sprint 1 |
|---|---|
| Sprint Planning Background | Primera entrega de la landing y organización de la evidencia técnica. |
| Inicio propuesto | Lunes 14/09/2026. |
| Fin propuesto | Domingo 20/09/2026. |
| Planificación propuesta | Lunes 14/09/2026, de 19:00 a 20:00, hora de Lima (UTC−5). |
| Location | Google Meet. |
| Prepared By | Juan Manuel Santos Torres. |
| Attendees previstos | Juan Manuel Santos Torres, Sebastián Gutarra Velapatiño y Miguel Angel Egocheaga Suyo. |
| Sprint n−1 Review Summary | No se dispone de un sprint previo documentado para esta entrega. |
| Sprint n−1 Retrospective Summary | No aplica como reunión previa; se propone iniciar con acuerdos sobre alcance y evidencia. |
| Sprint Goal | Consolidar la landing bilingüe de CreditFlow, documentar sus componentes e interacciones, definir su validación y preparar una configuración de publicación estática. |
| Sprint 1 Velocity | No disponible: no existe una medición de historias aceptadas al cierre. |
| Sum of Story Points propuestos | 34 SP. |
| Esfuerzo de tareas estimado | 61 horas-persona; estimación reconstruida, no horas trabajadas acreditadas. |
| Sprint Review propuesta | Domingo 20/09/2026, 19:00–19:40, Google Meet. |
| Retrospectiva propuesta | Domingo 20/09/2026, 19:40–20:00, Google Meet. |

**Agenda de planificación propuesta**

| Tiempo | Actividad | Salida esperada |
|---|---|---|
| 10 min | Revisar visión y alcance. | Distinguir landing y aplicación futura. |
| 15 min | Revisar código y funcionalidades. | Inventario del incremento disponible. |
| 15 min | Definir historias y criterios. | Backlog y condiciones de aceptación. |
| 10 min | Revisar riesgos y dependencias. | Lista de defectos y publicación pendiente. |
| 10 min | Acordar evidencias y próximos pasos. | Responsables por confirmar y calendario aceptado. |

**Criterios de entrada propuestos**

Cada historia deberá especificar usuario, necesidad, alcance y evidencia esperada. Las tareas de corrección deberán referir el componente afectado. Ninguna tarea de backend o persistencia forma parte de este sprint.

**Definition of Done propuesta**

1. La funcionalidad prevista está implementada dentro del alcance de la landing.
2. Los criterios de aceptación cuentan con una verificación registrada.
3. La compilación finaliza correctamente para el commit de entrega.
4. Los cambios no introducen errores de navegación, recursos faltantes ni regresiones conocidas.
5. Los textos ES/EN y los estados de demostración son coherentes.
6. La documentación identifica archivo, commit y limitaciones.
7. Los defectos críticos de honestidad de la interacción y comprensión del cálculo están corregidos o la entrega queda explícitamente condicionada.

La existencia de un componente no permite asignar automáticamente `Done` a la historia. A fecha de corte, no hay cierre ni velocidad medida.

#### 5.2.1.2 Aspect Leaders and Collaborators

Los aspectos de esta entrega son documentación de producto, documentación técnica, interfaces de la landing, internacionalización e interacciones, validación y preparación de despliegue.

**Matriz histórica de planificación:** L y C conservan los roles propuestos en el registro AV1. Las asignaciones no se consideran ratificadas ni acreditan autoría de código; el equipo debe confirmarlas con evidencia. La redacción y tabla originales permanecen en el archivo histórico.

| Team Member | GitHub Username | Capítulo I | Capítulo V | Implementación Vue/CSS | Idiomas e interacciones | Validación documental | Despliegue |
|---|---|---|---|---|---|---|---|
| Juan Manuel Santos Torres | @JuanManuel312 | L | L | C | C | L | C |
| Sebastián Gutarra Velapatiño | @SebastianGutarra | C | C | L | L | C | C |
| Miguel Angel Egocheaga Suyo | @MiguelAngel0107 | C | C | C | C | C | L |

La responsabilidad de validación documental comprende el protocolo de entrevistas y la inspección heurística; no significa que Juan haya realizado entrevistas o pruebas aún no registradas. Las asignaciones operativas se completarán por acuerdo del equipo.

#### 5.2.1.3 Sprint Backlog 1

**Historias de usuario**

Las historias e IDs se han elaborado para describir el incremento. Sus estimaciones son propuestas y no corresponden a Issues previamente existentes. Se distingue implementación observable de aceptación pendiente.

| ID | Historia de usuario | SP | Evidencia o situación actual |
|---|---|---:|---|
| US-LP-01 | Como visitante, quiero identificar el propósito de CreditFlow y navegar a las secciones para decidir qué información explorar. | 3 | Header y Hero presentes; enlace de login pendiente de corregir. |
| US-LP-02 | Como responsable de cartera, quiero conocer las capacidades y el flujo previsto para evaluar su relación con mi negocio. | 3 | Features, HowItWorks y Stats presentes; afirmaciones por revisar. |
| US-LP-03 | Como visitante, quiero modificar los parámetros de un préstamo para explorar una estimación de cuota. | 5 | Simulador presente; discrepancia entre etiqueta TEA y cálculo. |
| US-LP-04 | Como potencial cliente, quiero comparar planes y períodos para comprender la propuesta comercial. | 3 | Selector y tarjetas presentes; moneda y redondeo por aclarar. |
| US-LP-05 | Como visitante, quiero consultar preguntas frecuentes para resolver dudas iniciales. | 2 | Acordeón implementado. |
| US-LP-06 | Como visitante interesado, quiero explorar una solicitud de acceso con mensajes claros sobre sus límites. | 3 | Validación local presente; confirmación y accesibilidad por mejorar. |
| US-LP-07 | Como visitante, quiero elegir español o inglés y conservar esa selección para leer el contenido. | 3 | Diccionarios y persistencia presentes. |
| US-LP-08 | Como usuario móvil, quiero explorar el contenido y sus controles sin barreras de distribución o navegación. | 5 | CSS responsive presente; verificación visual y de teclado pendiente. |
| US-LP-09 | Como integrante del equipo, quiero documentación trazable para reproducir y revisar la entrega. | 2 | README técnico existente; capítulos y protocolo preparados para incorporar. |
| US-LP-10 | Como evaluador, quiero acceder a una versión publicada para revisar el incremento sin instalarlo. | 5 | Publicación pendiente; configuración propuesta. |
| **Total** | | **34** | **No equivale a velocidad completada.** |

**Criterios de aceptación**

**US-LP-01**

- Dada la sección inicial, el visitante encuentra marca, propósito y dos llamadas a la acción.
- Al seleccionar una sección existente desde el encabezado, llega a su destino.
- En móvil, el menú puede abrirse y cerrarse, y se cierra al seleccionar un enlace de sección.
- Ningún acceso presentado como operativo conduce a una sección inexistente. El enlace `#login` impide dar por cumplido este criterio.

**US-LP-02**

- Se presentan seis capacidades y cuatro pasos en un orden comprensible.
- Los textos están disponibles en ambos idiomas.
- Las capacidades futuras se distinguen de las funciones del prototipo.
- Las cifras promocionales se sustentan o se identifican como ilustrativas antes de la evaluación.

**US-LP-03**

- Monto, tasa y plazo permiten seleccionar los rangos definidos por el componente.
- La cuota, total e interés responden a los valores actuales sin recarga.
- Una tasa cero produce cuota igual a monto/plazo e interés total cero.
- La definición de tasa coincide con la transformación aplicada.
- El usuario comprende que es una estimación sin comisiones ni una operación real.

**US-LP-04**

- Se presentan tres planes y se diferencia el destacado.
- El selector actualiza precios y descripción del período.
- El plan corporativo mantiene la indicación de precio personalizado.
- El precio, la moneda y el descuento se comunican sin ambigüedad.
- El CTA conduce al formulario; no se declara una suscripción contratada.

**US-LP-05**

- Se presentan cinco preguntas y una respuesta visible al inicio.
- Pulsar la pregunta abierta la cierra; pulsar otra cambia la respuesta visible.
- `aria-expanded` corresponde al estado.
- El contenido responde sobre la visión del producto sin fingir servicios ya disponibles.

**US-LP-06**

- Nombre y correo son obligatorios; empresa es opcional.
- Una entrada inválida muestra un mensaje comprensible y conserva los datos.
- Los campos cuentan con nombres accesibles y el error puede identificarse.
- La confirmación informa que la interacción es una demostración local.
- El visitante puede corregir los datos sin tener que recargar toda la página. Los tres últimos criterios requieren mejoras.

**US-LP-07**

- Los botones permiten seleccionar ES o EN.
- El contenido y los metadatos básicos se actualizan.
- La selección persiste al recargar en condiciones normales de almacenamiento.
- El comportamiento de moneda se explica como formato de muestra, no conversión.

**US-LP-08**

- Las pruebas propuestas a 360, 768 y 1440 px no presentan solapamiento o desplazamiento horizontal no intencional.
- Los controles se operan mediante teclado y muestran foco.
- Los títulos de las secciones enlazadas no quedan ocultos por el encabezado.
- La lectura y la interacción se mantienen en ambos idiomas.

**US-LP-09**

- El entorno y los scripts coinciden con el manifest y lockfile.
- La documentación separa hechos, propuestas y pendientes.
- Las capturas se relacionan con el repositorio correcto.
- El protocolo no incluye entrevistas ni resultados inventados.

**US-LP-10**

- La compilación de un commit integrado en `main` finaliza correctamente.
- La URL devuelve el contenido y los recursos bajo el subdirectorio del proyecto.
- Se conservan el enlace de ejecución y el commit desplegado.
- La prueba de humo de navegación e interacciones queda registrada.

**Work Items y estimaciones**

Los tiempos son una estimación académica reconstruida, no una declaración de dedicación histórica. “Código presente” significa que existe una implementación inspeccionable; no equivale a una tarea aceptada. Las asignaciones de implementación se mantienen vacías hasta que el equipo las confirme.

| Sprint | User Story | Work-Item / Task | Description | Estimation (Hours) | Assigned To | Status |
|---|---|---|---|---:|---|---|
| 1 | US-LP-01 | T-LP-01 | Crear encabezado, marca y enlaces de sección. | 3 | Sebastián Gutarra Velapatiño | Código presente; revisión pendiente. |
| 1 | US-LP-01 | T-LP-02 | Construir hero, CTAs y panel ilustrativo. | 2 | Sebastián Gutarra Velapatiño | Código presente; revisión pendiente. |
| 1 | US-LP-02 | T-LP-03 | Presentar seis características y cuatro pasos. | 3 | Miguel Angel Egocheaga Suyo | Código presente. |
| 1 | US-LP-02 | T-LP-04 | Revisar métricas y diferenciar promesas de funciones reales. | 2 | Miguel Angel Egocheaga Suyo | Pendiente de ajuste. |
| 1 | US-LP-03 | T-LP-05 | Implementar entradas reactivas y resultados del simulador. | 4 | Juan Manuel Santos Torres | Código presente. |
| 1 | US-LP-03 | T-LP-06 | Resolver definición de tasa y contrastar casos de cálculo. | 3 | Sebastián Gutarra Velapatiño | Pendiente. |
| 1 | US-LP-04 | T-LP-07 | Implementar tarjetas y selector mensual/anual. | 2 | Sebastián Gutarra Velapatiño | Código presente. |
| 1 | US-LP-04 | T-LP-08 | Aclarar moneda, descuento y facturación. | 2 | Juan Manuel Santos Torres | Pendiente. |
| 1 | US-LP-05 | T-LP-09 | Crear acordeón con estado reactivo y traducciones. | 2 | Miguel Angel Egocheaga Suyo | Código presente. |
| 1 | US-LP-05 | T-LP-10 | Revisar contenido, teclado y estado accesible del FAQ. | 2 | Sebastián Gutarra Velapatiño | Pendiente de verificación. |
| 1 | US-LP-06 | T-LP-11 | Implementar validaciones locales del formulario. | 3 | Sebastián Gutarra Velapatiño | Código presente. |
| 1 | US-LP-06 | T-LP-12 | Corregir confirmación, etiquetas, avisos y regreso a edición. | 3 | Juan Manuel Santos Torres | Pendiente. |
| 1 | US-LP-07 | T-LP-13 | Implementar diccionarios, selector y persistencia. | 3 | Miguel Angel Egocheaga Suyo | Código presente. |
| 1 | US-LP-07 | T-LP-14 | Revisar formatos monetarios y completitud ES/EN. | 2 | Miguel Angel Egocheaga Suyo | Pendiente de verificación. |
| 1 | US-LP-08 | T-LP-15 | Adaptar rejillas, controles y menú a varios anchos. | 4 | Sebastián Gutarra Velapatiño | Reglas CSS presentes. |
| 1 | US-LP-08 | T-LP-16 | Ejecutar pruebas responsive, teclado y destinos de enlaces. | 4 | Sebastián Gutarra Velapatiño | Pendiente de ejecución. |
| 1 | US-LP-09 | T-LP-17 | Adaptar capítulo I y documentar configuración e implementación. | 6 | Juan Manuel Santos Torres | Contenido preparado para incorporar y revisar. |
| 1 | US-LP-09 | T-LP-18 | Diseñar entrevistas, registrar inspección y organizar evidencias. | 5 | Juan Manuel Santos Torres | Contenido preparado; entrevistas pendientes. |
| 1 | US-LP-10 | T-LP-19 | Preparar configuración de ruta base y workflow de Pages. | 4 | Juan Manuel Santos Torres | Propuesta preparada; adopción pendiente. |
| 1 | US-LP-10 | T-LP-20 | Publicar, verificar URL y registrar ejecución. | 2 | Miguel Angel Egocheaga Suyo | Pendiente. |
| | | **Total** | | **61** | | |

**Dependencias y prioridades**

- T-LP-06 debe resolverse antes de considerar correcto el significado del cálculo.
- T-LP-12 debe preceder a una validación donde los participantes puedan interpretar el formulario como un envío real.
- T-LP-16 requiere una versión ejecutable y debe producir evidencia por caso.
- T-LP-20 depende de T-LP-19, de una compilación correcta y de acceso habilitado a Pages.
- El backlog de documentación puede incorporarse sin atribuir a otros integrantes tareas no confirmadas.

Las pruebas y el registro de cierre determinarán qué historias se aceptan. La velocidad se calculará sumando únicamente los SP de historias aceptadas según la Definition of Done.

![Tablero del Sprint 1](../assets/tb2/sprint-1-board.png)

Tablero elaborado a partir del backlog textual. **Pendiente:** URL pública en Trello, Jira o YouTrack.

#### 5.2.1.4 Development Evidence for Sprint Review

**Evidencias disponibles**

| ID | Evidencia | Qué permite afirmar | Límite |
|---|---|---|---|
| DEV-01 | ZIP de `develop` con comentario SHA `7597586799b350cbdeffec3b9fec4a42b1f55f3d`. | Contenido técnico del incremento inspeccionado. | No contiene el directorio `.git` ni ejecuciones de pruebas. |
| DEV-02 | Captura de commits de la landing, 14/09/2026. | Historial visible de incorporación e integración de secciones. | No demuestra aprobación por PR ni la ejecución correcta. |
| DEV-03 | Captura de ramas del informe. | Existencia y divergencia de las ramas mostradas. | Estado de la captura, no comprobación remota actual. |
| DEV-04 | Captura de commits del informe, 08 y 09/09/2026. | Trabajo documental previo de los usuarios visibles. | No acredita que esos contenidos ya estén alineados a esta versión. |
| DEV-05 | Captura de Pull Requests del informe. | Cero abiertos y cero cerrados mostrados. | No describe el repositorio de la landing. |

**Referencia histórica sin archivo local disponible:** Historial de implementación de la landing (`docs/creditflow-documentacion/informe/assets/evidence/landing-commits.png`).

**Historial de la landing visible en la captura**

Todos los registros de esta tabla aparecen el 14/09/2026 asociados al usuario `MiguelAngel0107`. Se transcriben los mensajes visibles sin inventar PR ni tiempos de trabajo.

| Orden lógico | Mensaje | Relación con el incremento |
|---|---|---|
| 1 | `chore: initialize landing page repository` | Base del repositorio. |
| 2 | `feat: add Vue landing foundation` | Estructura inicial Vue. |
| 3 | `merge: integrate landing foundation` | Integración declarada de la base. |
| 4 | `feat: add navigation and hero section` | Encabezado e inicio. |
| 5 | `merge: integrate navigation and hero section` | Integración declarada de navegación e inicio. |
| 6 | `feat: add product overview sections` | Secciones informativas. |
| 7 | `merge: integrate product overview sections` | Integración declarada de presentación. |
| 8 | `feat: add loan installment simulator` | Simulador de cuotas. |
| 9 | `merge: integrate loan installment simulator` | Integración declarada del simulador. |
| 10 | `feat: add conversion and footer sections` | Conversión y pie de página. |
| 11 | `merge: integrate conversion and footer sections` | Último registro visible, SHA abreviado `7597586`. |

La asociación de usuario en una captura acredita ese registro de GitHub, no permite inferir que una sola persona elaboró todas las líneas del cambio ni reconstruir colaboraciones no registradas.

**Evidencia documental previa**

**Referencia histórica sin archivo local disponible:** Historial del informe académico (`docs/creditflow-documentacion/informe/assets/evidence/report-commits.png`).

La captura muestra commits de `JuanManuel312` sobre startup, perfiles, problemática, Lean UX y segmentos el 8 de septiembre. El 9 de septiembre se observan commits de `SebastianGutarra` sobre diseño, branding e imágenes. Esta evidencia se conserva como antecedente. Los nuevos bloques documentales deben registrarse en la fecha real de su incorporación.

**Evidencias que completarán la revisión**

Se deberán añadir enlaces al commit final de cada repositorio, PR si se utilizan, resultado de compilación y capturas de la landing ejecutándose. Cada imagen debe indicar versión, fecha y contexto; una captura del historial no reemplaza una captura funcional.

#### 5.2.1.5 Execution Evidence for Sprint Review

La ejecución funcional no está acreditada con resultados de navegador en el material disponible. Se presenta un plan de verificación reproducible. Todos los casos comienzan como **pendientes**; los resultados esperados se derivan del código y de los criterios propuestos.

**Preparación**

Registrar commit, fecha, sistema operativo, navegador y versión, viewport y versiones de Node/npm. Ejecutar `npm ci`, `npm run build` y `npm run preview`, conservando el resultado. Utilizar datos ficticios para el formulario.

| ID | Historia | Acción | Resultado esperado o condición a comprobar | Estado |
|---|---|---|---|---|
| TC-LP-01 | US-LP-09 | Instalar desde lockfile y compilar. | Comandos finalizan correctamente y se genera `dist/`. | Pendiente. |
| TC-LP-02 | US-LP-01 | Abrir la página y recorrer anclas. | Cada enlace principal lleva a su sección. | Pendiente. |
| TC-LP-03 | US-LP-01/08 | Abrir menú a 360 px y seleccionar Planes. | Menú visible al abrir; se cierra y llega a Planes. | Pendiente. |
| TC-LP-04 | US-LP-07 | Cambiar ES/EN. | Contenido, título, descripción y `html[lang]` cambian. | Pendiente. |
| TC-LP-05 | US-LP-07 | Elegir idioma y recargar. | Conserva selección si almacenamiento está disponible. | Pendiente. |
| TC-LP-06 | US-LP-03 | Usar 10000, 24% y 12 meses. | Fórmula actual: cuota ≈945.60, total ≈11347.15 e interés ≈1347.15; la etiqueta de tasa sigue siendo un hallazgo. | Pendiente. |
| TC-LP-07 | US-LP-03 | Usar 12000, 0% y 12 meses. | Cuota 1000, total 12000, interés 0. | Pendiente. |
| TC-LP-08 | US-LP-03 | Probar mínimos y máximos permitidos. | Salidas finitas; sin valores inválidos ni desbordamiento de layout. | Pendiente. |
| TC-LP-09 | US-LP-03/07 | Cambiar idioma con monto fijo. | Detectar y documentar cambio de símbolo sin cambio numérico. | Pendiente. |
| TC-LP-10 | US-LP-04 | Alternar mensual/anual. | Código actual muestra 39/89 y 31/71; plan a medida no cambia a número. | Pendiente. |
| TC-LP-11 | US-LP-04 | Pulsar CTA de cada plan. | Navega a `#demo`; no contrata un plan. | Pendiente. |
| TC-LP-12 | US-LP-05 | Abrir y cerrar preguntas. | Una o ninguna respuesta visible; ARIA refleja el estado. | Pendiente. |
| TC-LP-13 | US-LP-06 | Enviar nombre/correo vacíos. | Mensaje de campos obligatorios y conservación del formulario. | Pendiente. |
| TC-LP-14 | US-LP-06 | Usar nombre ficticio y `correo-invalido`. | Mensaje de correo inválido. | Pendiente. |
| TC-LP-15 | US-LP-06 | Usar `Persona Demo` y `demo@example.com`. | Confirmación local; comprobar en red que no exista envío de solicitud. | Pendiente. |
| TC-LP-16 | US-LP-06 | Intentar editar después de confirmar. | Registrar ausencia actual de acción de edición como defecto. | Pendiente. |
| TC-LP-17 | US-LP-08 | Recorrer la página con Tab, Enter y flechas en sliders. | Acciones disponibles y foco visible; registrar cualquier bloqueo. | Pendiente. |
| TC-LP-18 | US-LP-08 | Revisar 360, 768 y 1440 px en ES y EN. | Sin solapamientos ni scroll horizontal no previsto. | Pendiente. |
| TC-LP-19 | US-LP-01 | Probar login y enlaces del footer. | Reproducir destinos inexistentes/provisionales y abrir incidencias. | Pendiente. |
| TC-LP-20 | US-LP-10 | Abrir versión publicada y revisar red. | Documento y recursos disponibles; sin 404 bajo subdirectorio. | Pendiente de publicación. |

TC-LP-06 y TC-LP-10 describen el comportamiento actual, no validan su semántica financiera o comercial. Después de corregir tasa o precios, se actualizarán sus oráculos esperados.

**Registro por ejecución**

| Campo | Información a completar |
|---|---|
| Test case ID | TC-LP-xx. |
| Commit y rama | Versión exacta ejecutada. |
| Fecha y ejecutor | Identidad y momento de la prueba. |
| Entorno | Navegador, versión y viewport. |
| Pasos y datos | Entradas utilizadas. |
| Resultado obtenido | Observación factual. |
| Veredicto | Aprobado, fallido o bloqueado. |
| Evidencia | Captura, video o log. |
| Incidencia | Enlace real, si corresponde. |

**Recorrido de Sprint Review propuesto**

Demostrar la comprensión del inicio, cambiar idioma, recorrer características, modificar el simulador, comparar planes, abrir preguntas y probar validaciones. Aclarar antes del formulario que la solicitud es local. Cerrar con defectos conocidos, estado del despliegue y decisiones de aceptación. Duración de demostración propuesta: 10–15 minutos dentro de la reunión de revisión.

#### 5.2.1.6 Services Documentation Evidence for Sprint Review

La denominación de esta sección se conserva por compatibilidad con la plantilla. En esta entrega no hay servicios HTTP propios implementados, por lo que la evidencia se centra en módulos y contratos locales de interfaz.

| Unidad | Entradas | Salidas/efectos | Dependencias |
|---|---|---|---|
| `src/main.js` | Documento con `#app`. | Montaje de Vue y aplicación del idioma. | Vue, App, CSS e i18n. |
| `setLocale(code)` | Código soportado `es` o `en`. | Actualiza estado, almacenamiento y metadatos básicos; ignora códigos no soportados. | DOM y `localStorage`. |
| `t(path, params)` | Ruta de traducción y parámetros opcionales. | Texto, lista u objeto del diccionario, con fallback. | Diccionario y locale reactivo. |
| `money(value)` | Número. | Moneda formateada; valores no finitos se muestran como cero. | `Intl.NumberFormat`. |
| `LoanSimulator` | Monto, tasa anual, meses. | Cuota, total e interés calculados. | `ref`, `computed`, `money`. |
| `PricingSection` | Estado mensual/anual. | Precio calculado, etiqueta del período y CTA. | Datos locales y traducciones. |
| `FaqSection` | Índice de pregunta pulsada. | Actualización del índice abierto. | `ref` y diccionario. |
| `CtaSection.submit` | Nombre, correo y empresa. | Error local o cambio al estado confirmado. | Estado reactivo y traducciones. |

La persistencia del idioma es compartida por el módulo; los estados del menú, FAQ, precios, formulario y simulador son locales a sus componentes. No existe un contrato de API de solicitudes ni un endpoint que pueda probarse con Swagger o Postman.

**Documentos y referencias técnicas**

- `README.md` de la landing: instrucciones de ejecución, estructura, idiomas y nota sobre formulario simulado.
- `package.json` y `package-lock.json`: dependencias y scripts.
- Capítulo V, sección 5.1: configuración y convenciones.
- Sección 5.2: inventario de componentes y comportamiento.
- Esta documentación de sprint: historias, tareas, casos de verificación y evidencia de historial.
- Sección 5.3: protocolo de entrevistas y hallazgos heurísticos.

La mención a una futura integración ASP.NET en el README y un comentario del formulario no acredita backend implementado. No se incorpora como parte de esta entrega ni se redactan endpoints ficticios.

#### 5.2.1.7 Software Deployment Evidence for Sprint Review

**Estado actual: pendiente de publicación.** El equipo ha indicado GitHub Pages como alternativa prevista. No se dispone de URL activa verificada, ejecución exitosa de Actions ni evidencia de despliegue.

| Evidencia | Estado al corte | Requisito para completarla |
|---|---|---|
| Configuración de Vite para Pages | Propuesta en 5.1.4. | Incorporar ruta base y revisar compilación. |
| Workflow de publicación | Propuesta entregada. | Incorporar y ejecutar en el repositorio de la landing. |
| Build del commit de entrega | Sin resultado registrado. | Adjuntar log con finalización correcta. |
| URL pública | No disponible. | Registrar la URL devuelta por Pages. |
| Recursos JS/CSS/favicon | No comprobados en hosting. | Verificar solicitudes y ausencia de errores 404. |
| Prueba de humo | Pendiente. | Ejecutar navegación e interacciones. |
| Versión publicada | No registrada. | Identificar SHA y, si se acuerda, etiqueta de entrega. |

**Ficha de despliegue para completar**

| Campo | Registro |
|---|---|
| Fecha y hora | Pendiente. |
| Responsable | Pendiente. |
| Rama y SHA | Pendiente. |
| Workflow / ejecución | Pendiente. |
| Resultado de build | Pendiente. |
| URL del sitio | Pendiente. |
| Navegador y viewport de validación | Pendiente. |
| Incidencias y decisión de entrega | Pendiente. |

La dirección esperada por el nombre del repositorio no debe etiquetarse como “sitio publicado” hasta comprobarla. La ejecución local con Vite y la publicación en Pages son evidencias distintas.
#### 5.2.1.8 Team Collaboration Insights during Sprint

**Observaciones sustentadas**

El proyecto separa implementación e informe en dos repositorios. Las capturas de la landing agrupan cambios por base, navegación, presentación, simulador y conversión. El informe cuenta con ramas dedicadas a capítulos y antecedentes de trabajo documental. Esta organización ofrece puntos concretos para relacionar cambios con entregables.

La captura de ramas del informe muestra divergencia entre `main` y `develop`; por ello es necesario revisar la base de integración antes de abrir nuevas ramas. La captura de PR del informe no acredita revisión por pares. El código contiene comentarios y un README que hacen visible la condición local del formulario, aunque esa limitación todavía no se expresa correctamente al visitante.

**Acuerdos propuestos**

| Aspecto | Acción propuesta | Evidencia futura |
|---|---|---|
| Reuniones | Usar Google Meet y conservar un acta breve con decisiones. | Fecha, asistentes, acuerdos y tareas. |
| Seguimiento | Crear Issues por historia, defecto o tarea documental. | Enlaces e IDs reales. |
| Integración | Sincronizar ramas y revisar cambios mediante PR. | Diff, revisión y resultado. |
| Documentación | Mantener separados hechos, propuestas y pruebas pendientes. | Capítulos actualizados. |
| Validación | Registrar cada prueba con versión, entrada y resultado. | Matriz completada. |
| Publicación | Asociar URL, workflow y SHA. | Ficha de despliegue. |

**Fortalezas observables**

La separación por componentes facilita localizar responsabilidades técnicas. Los diccionarios concentran contenido bilingüe. Los commits visibles contienen mensajes que permiten relacionar grupos de cambios con secciones de la landing.

**Oportunidades de mejora**

Resolver enlaces provisionales, aclarar el estado de demostración, alinear la etiqueta de tasa con el cálculo y formalizar los criterios de aceptación. También se propone registrar versiones locales, completar asignaciones y evitar confundir afirmaciones promocionales con evidencia de resultados.

**Retrospectiva propuesta**

Durante la reunión de cierre, cada integrante identificará una práctica que convenga mantener, una dificultad concreta y una acción para el siguiente incremento. La acción deberá tener responsable y evidencia de cumplimiento. No se atribuyen comentarios, consensos o reuniones no realizadas.

**Métricas disponibles y pendientes**

Se conoce el alcance propuesto de 34 SP y 61 horas-persona estimadas. No existe velocidad real, tiempo efectivo, tasa de defectos ni porcentaje de pruebas aprobadas medidos. Estas métricas se completarán con el cierre y sus registros.

### 5.2.2 Sprint 2

El documento canónico de esta iteración es [Sprint 2](../README.md#522-sprint-2). La preparación local cubre las ocho secciones del índice. Los acuerdos de reunión, tablero externo y evidencias humanas se registran como pendientes cuando no se han proporcionado.

#### 5.2.2.1 Sprint Planning 2

| Campo | Registro |
|---|---|
| Fecha/hora/lugar de reunión | Pendiente de registro del equipo. No se declara una reunión realizada. |
| Prepared by | Miguel Angel Egocheaga Suyo, preparación técnica local del informe. |
| Attendees | Pendiente de confirmar por el equipo. |
| Review Sprint 1 | Landing existente publicada el 18/09; informe y diseño requieren alineación al dominio de cuentas por pagar. |
| Retrospective Sprint 1 | Historial combina features/merges y cargas directas; mantener revisión y commits por bloque en el incremento. La sesión de retrospectiva no está registrada. |
| Sprint Goal propuesto | Propietario consulta saldo/vencimiento por moneda y administrador registra compra/abono conservando la composición del saldo. |
| Comprobación técnica | Compra PEN 100 y abono 30 producen saldo PEN 70; abono 71 se rechaza; importes USD no se suman a PEN. |
| Capacidad/Velocity | El equipo debe confirmar capacidad. No se dispone de velocidad real medida. |
| Historias de frontend | US-004 (8 SP), US-005 (8 SP), US-006 (5 SP), US-007 (5 SP): 26 SP relativos de la planificación existente. |
| Alcance adicional | Corrección de landing, i18n/a11y, términos, pruebas locales y evidencia del report. |

**Ampliación documental conservada de la referencia remota (corte 03–04/10/2026).** Las comprobaciones se citan del registro histórico, no de una nueva ejecución. La agrupación local de siete tareas de 4–8 h y la autoría respaldada por Git prevalecen sobre tablas incompatibles.

**Alcance y criterios de revisión**

- Incluido: US-004–007, ajustes de US-001–003, ES/EN, accesibilidad, reglas de compra/abono, evidencia y documentación.
- Próximo incremento: US-008/009, API propia, autenticación, autorización, transacciones y persistencia de servidor.
- Fechas de inicio/fin, horario, lugar, participantes y capacidad del sprint: el equipo debe confirmarlos; el 03/10 es la fecha de evidencia técnica, no una duración inferida.

**Definition of Done para aceptación del incremento**

1. La historia satisface sus criterios del [capítulo III](../README.md#capítulo-iii-requirements-specification).
2. El código y su commit de entrega pueden revisarse y reproducirse.
3. Build y pruebas pertinentes tienen un resultado registrado para la versión evaluada.
4. Monedas, validaciones, errores, navegación e idiomas conservan las reglas del dominio.
5. La documentación diferencia datos de demostración de operaciones de servidor.
6. El equipo registra revisión y aceptación. Si el criterio del hito exige publicación, se añade su URL y evidencia de deployment.

La evidencia técnica disponible permite **To-Review**; no permite declarar velocidad aceptada ni todas las historias Done sin el cierre del equipo.

#### 5.2.2.2 Aspect Leaders and Collaborators

La matriz siguiente propone la revisión del incremento a partir de los roles históricos; no acredita una asignación acordada en reunión. La preparación local nueva usa la identidad de Miguel.

| Integrante | GitHub | Producto/investigación | Diseño/revisión visual | Implementación/integración | Estado de acuerdo |
|---|---|---|---|---|---|
| Santos Torres, Juan Manuel | JuanManuel312 | L | C | C | Por confirmar para TB1. |
| Gutarra Velapatiño, Sebastián | SebastianGutarra | C | L | C | Por confirmar para TB1. |
| Egocheaga Suyo, Miguel Angel | MiguelAngel0107 | C | C | L | Autor de commits locales de preparación. |

L = líder propuesto del aspecto. C = colaborador propuesto. Los aportes realizados se comprueban con el historial; el Performance Report los evalúa por separado.

#### 5.2.2.3 Sprint Backlog 2

El tablero del curso en Trello/Jira/YouTrack queda pendiente de sincronización. Esta tabla local conserva los work-items textuales para revisión, con estimaciones propuestas en horas; no son horas trabajadas.

| Story | Task | Descripción | Est. h | Assigned to | Estado de aceptación |
|---|---|---|---:|---|---|
| US-004 | T2-01 | Dashboard por moneda y vencimientos (4 h), filtros y rutas al detalle (3 h). | 7 | Miguel, preparación local | Implementación local; ver evidencia de ejecución. |
| US-005 | T2-03 | Formulario de compra y comprobante demo (5 h), validación de campos/proveedor y errores (3 h). | 8 | Miguel, preparación local | Implementación local; ver evidencia de ejecución. |
| US-006 | T2-05 | Registro de abono e historial en centavos (4 h), rechazo de sobreabono y conservación del formulario (2 h). | 6 | Miguel, preparación local | Implementación local; ver evidencia de ejecución. |
| US-007 / Calidad | T2-07 | Detalle y voucher (3 h), revisión inglés/es419, teclado, responsive y pruebas del incremento (4 h). | 7 | Miguel, preparación local | Implementación y verificación técnica local. |
| US-001/002/003 | T2-08 | Landing, CTA y legales (4 h), contacto local sin promesa de envío (2 h). | 6 | Miguel, preparación local | Implementación local; ver evidencia de ejecución. |
| Report | T2-11 | Investigación, requisitos, modelos y evidencia de Sprint 2. | 5 | Miguel, preparación local | Preparado; fuentes humanas pendientes identificadas. |
| Entrega | T2-12 | Capturas, PDF, Keynote, formato performance y guion. | 4 | Miguel, preparación local | Artefactos locales; revisión del equipo pendiente. |

Total estimado propuesto: 43 horas. Los estados To-do/In-Process/To-Review/Done del tablero académico se confirmarán con el equipo; la entrega local técnica pasa a To-Review con sus resultados de prueba.

La revisión de la rúbrica agrupa las subtareas originales en **siete Engineering Tasks de 4 a 8 horas**; las horas dentro de la descripción indican su descomposición, no tareas independientes. T2-02 se integra en T2-01, T2-04 en T2-03, T2-06 en T2-05, T2-10 en T2-07 y T2-09 en T2-08. Se conserva el total propuesto de 43 horas y los 26 SP de las historias; no se modifica ni reconstruye tiempo realmente trabajado.

**Ampliación documental conservada de la referencia remota (corte 03–04/10/2026).** Las comprobaciones se citan del registro histórico, no de una nueva ejecución. La agrupación local de siete tareas de 4–8 h y la autoría respaldada por Git prevalecen sobre tablas incompatibles.

**Trazabilidad entre historias y cambios**

| Historia / aspecto | Cambios registrados | Evidencia de aceptación disponible |
|---|---|---|
| US-004: obligaciones | `c545241`, dashboard, proveedores y filtros. | Captura dashboard y registro local de pruebas; revisión del equipo pendiente. |
| US-005: compra | `65d32b9`, `c545241`, reglas y formulario. | Pruebas de dominio y escenario de compra de PEN 100. |
| US-006: abono | `ee71505`, regla de saldo. | Abono de PEN 30 y rechazo de PEN 71 frente a saldo 70. |
| US-007: historial | `8f50367`, `799dbe3`. | Detalle, historial y persistencia después de recargar. |
| US-001–003: landing | `8fdd291`, `099ed12`, `ed3f923`. | CTA a aplicación local, contacto de demostración y páginas legales. |
| Calidad | `62eceff`, `c907c5a`, `fa9155c`. | Pruebas registradas y capturas ES/EN, escritorio/móvil. |
| Informe | `b9a2bb4`, `775efaf`, `967ff5f`. | Sprint, criterios y evidencia publicados en el repositorio del report. |

Los SHA de landing/frontend proceden del inventario local y no se presentan como commits remotos comprobados. Los SP y las horas son estimaciones distintas: **26 SP** para cuatro historias de frontend y **43 horas propuestas** para siete tareas agrupadas, procedentes de las doce subtareas originales e incluyendo trabajos adicionales.

![Tablero del Sprint 2](../assets/tb2/sprint-2-board.png)

Tablero elaborado a partir del backlog textual. **Pendiente:** URL pública en Trello, Jira o YouTrack.

#### 5.2.2.4 Development Evidence for Sprint Review

La tabla completa de commits se guarda en [commits locales](../docs/tb1/commits-locales.md). Se genera desde Git con repositorio, feature, hash, mensaje, cuerpo, fecha y autor. Los hashes de nuevos commits permanecen locales y pueden revisarse con git show.

**Ampliación documental conservada de la referencia remota (corte 03–04/10/2026).** Las comprobaciones se citan del registro histórico, no de una nueva ejecución. La agrupación local de siete tareas de 4–8 h y la autoría respaldada por Git prevalecen sobre tablas incompatibles.


El inventario de preparación contiene **41 commits: 18 de report, 8 de landing y 15 de frontend**, incluidos merges. Se conserva cada mensaje, autor y fecha del [registro de origen](../docs/tb1/commits-locales.md). El 04/10/2026 se comprobaron individualmente los 18 SHA del informe en GitHub y se añadieron sus enlaces. La consulta de los ocho SHA de landing no devolvió commits accesibles; se mantienen como evidencia local registrada. El frontend no dispone de un remoto identificado en la organización consultada.

Este inventario cubre la preparación TB1 descrita por la fuente, no todo el historial de vida del proyecto. Los merges documentan integración y no se cuentan como funcionalidades adicionales. Las evidencias de otros integrantes se conservan en [información del proyecto](../README.md#a-información-académica-y-trazabilidad-histórica).

**Commits del informe**



| SHA | Fecha | Autor y correo | Mensaje | Body |
|---|---|---|---|---|
| [c2b7288](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/c2b72880dfea0d40c54031579d0a2ab8ae0d3d69) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(gitflow): define local TB1 feature and release workflow | Sin body |
| [4bfa283](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/4bfa2839455010109b987127c54aced3c73a7a1a) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate local workflow conventions | Sin body |
| [b9a2bb4](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/b9a2bb410d1927b09e2076edea40d5b5442b363f) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(sprint): prepare sprint two and preserve AV1 evidence | Sin body |
| [f16e8bd](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/f16e8bdcc4bb725871d9c8779861b9b825b0140c) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(evidence): define reproducible local TB1 verification | Sin body |
| [6d170fe](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/6d170fe8f97ac0cedfa0a2fbf45c18aa863a89ec) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate sprint two preparation | Sin body |
| [d6d1c47](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/d6d1c47064683e42af6b681610be1ba9d152df7a) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(ux): add local purchase and payment wireframes | Sin body |
| [084ad9a](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/084ad9a599cbcdd588c3477105d3c82108f59062) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(research): reconcile Lean UX competitors and interview evidence | Sin body |
| [775efaf](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/775efaf733ddb1e25a51897dd92df2a4d2adbe5e) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(requirements): align epics acceptance rules and TB1 backlog | Sin body |
| [3b5fb45](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/3b5fb452ad1d7970f64ae45882e80ca87950ed4d) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(architecture): align frontend containers classes and database | Sin body |
| [a3afc51](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/a3afc5151398248704cfc70aa535b90da19d26ef) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(design): align TB1 screens flows and local execution captures | Sin body |
| [8154fc5](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/8154fc597d37710e91bb83e5d08b00f95a58a3a7) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate local UX corrections | Sin body |
| [1546f42](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/1546f423c93b59b7e5d92da6134363b10bb4a67e) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate TB1 research corrections | Sin body |
| [23976e8](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/23976e8862cb42f8b16e830e6b9bd51bd52b0c65) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate requirements and model alignment | Sin body |
| [691f63c](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/691f63c8eec11c2ab4bbeb9895cbecbe647d15cf) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(outcome): record verified TB1 contributions and report index | Sin body |
| [2d8dcb2](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/2d8dcb229883adaa142d38bf540b7c8cde820bbe) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(delivery): update TB1 conclusions annexes and submission scope | Sin body |
| [ef18b2b](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/ef18b2b47f4a42f0f57a69f96cac9ead144e339e) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(report): correct profile version table and purchase wireframe | Sin body |
| [967ff5f](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/967ff5f9d66e18cdfacac9cc964af55b16b3cafa) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(evidence): record verified local tests and payment screenshots | Sin body |
| [ca3ee09](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/ca3ee095fd3c3a736d597b1c32c66892387a8474) | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | build(delivery): add reproducible local TB1 export and packaging tools |



- `feature/tb1-auditoria-prompt 3f8f34d`
- `feature/tb1-delivery ca3ee09`
- `feature/tb1-requirements-design 3b5fb45`
- `feature/tb1-research 084ad9a`
- `feature/tb1-sprint-evidence f16e8bd`
- `feature/tb1-ux-alignment a3afc51`
- `feature/tb1-workflow c2b7288`

**Commits de landing**



| SHA | Fecha | Autor y correo | Mensaje | Body |
|---|---|---|---|---|
| 8fdd291 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | feat: present CREDITOR accounts payable content | Sin body |
| 5bc3d41 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | merge: integrate CREDITOR landing content | Sin body |
| 099ed12 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | feat: connect segment calls to action to configurable frontend | Sin body |
| 1ba613b | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | merge: integrate frontend navigation | Sin body |
| ed3f923 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | feat: make local contact demo and legal pages accessible | Sin body |
| 410b973 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | merge: integrate accessible local contact and legal pages | Sin body |
| 62eceff | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | fix: validate TB1 loan math and local quality workflow | Sin body |
| cc1b4cf | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | merge: integrate verified local TB1 quality checks |



- `feature/contact-accessibility ed3f923`
- `feature/creditor-content 8fdd291`
- `feature/frontend-navigation 099ed12`
- `feature/tb1-quality-local 62eceff`

**Commits de frontend**



| SHA | Fecha | Autor y correo | Mensaje | Body |
|---|---|---|---|---|
| e292287 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | feat(app): add Vue PrimeVue Material and bilingual application shell | Sin body |
| beeff2a | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate application foundation | Sin body |
| 65d32b9 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | feat(purchases): enforce tenant scoped credit purchase rules and local persistence | Sin body |
| c545241 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | feat(purchases): add dashboard supplier list filters and purchase registration | Sin body |
| b64c67d | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate accounts payable feature | Sin body |
| ee71505 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | feat(payments): add payment history and enforce remaining balance | Sin body |
| 9625af0 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate purchase payments | Sin body |
| 8f50367 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | fix(payments): connect history records and translated heading | Sin body |
| c907c5a | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | test(tb1): verify browser payment flow and accessible navigation | Sin body |
| f9cda20 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | docs(tb1): document local execution contracts and release workflow | Sin body |
| 5895830 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate local quality checks | Sin body |
| fa9155c | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | fix(i18n): preserve UTF-8 Spanish and page metadata | Sin body |
| 1cf715d | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate text encoding correction | Sin body |
| 799dbe3 | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | fix(payments): make payment history readable on desktop and mobile | Sin body |
| f4d367f | 2026-10-03 | MIguelAngelES7 <95198651+MiguelAngel0107@users.noreply.github.com> | chore(gitflow): integrate payment history layout |



- `feature/accounts-payable c545241`
- `feature/app-foundation e292287`
- `feature/payment-history-layout 799dbe3`
- `feature/purchase-payments ee71505`
- `feature/tb1-copy-encoding fa9155c`
- `feature/tb1-quality-local f9cda20`

#### 5.2.2.5 Execution Evidence for Sprint Review

La [evidencia de ejecución](../docs/tb1/evidencia-local.md) registra comandos y resultados de build/test y las capturas de escenarios desktop/mobile. Se prueba la regla de saldo, moneda, tenant y validación de formularios. El video de navegación del equipo queda pendiente; las capturas locales no sustituyen ese video.

**Ampliación documental conservada de la referencia remota (corte 03–04/10/2026).** Las comprobaciones se citan del registro histórico, no de una nueva ejecución. La agrupación local de siete tareas de 4–8 h y la autoría respaldada por Git prevalecen sobre tablas incompatibles.


La [evidencia de ejecución](../docs/tb1/evidencia-local.md) registra comandos y resultados de build/test y las capturas de escenarios desktop/mobile. Se prueba la regla de saldo, moneda, tenant y validación de formularios. El video de navegación del equipo queda pendiente; las capturas locales no sustituyen ese video.

**Resultados de ejecución registrados el 03/10/2026**

| Producto | Versión evaluada | Comando | Resultado consignado |
|---|---|---|---|
| Landing | `cc1b4cf` | `npm test`; `npm run build`; `npm audit --omit=dev` | 12 pruebas aprobadas, build aprobado y 0 vulnerabilidades de producción. |
| Frontend: dominio | `1cf715d` | `npm ci`; `npm test` | Instalación reproducible y 14 pruebas de dominio aprobadas. |
| Frontend: navegador y build final | `f4d367fa18fab41408a37bda873325078618a2d4` | `npm run test:e2e`; `npm run build` | 2 pruebas de navegador y build aprobados después del ajuste del historial. |

Fuente: [evidencia técnica](../docs/tb1/evidencia-local.md). Entorno registrado: Windows, Node.js 24.21.0, npm 11.19.0 y Microsoft Edge para Playwright. Estas versiones corresponden al registro recibido, sin comprobación de instalación en esta revisión.

| Escenario | Resultado registrado | Evidencia |
|---|---|---|
| Compra PEN 100 + abono PEN 30 | Saldo PEN 70 y un movimiento; persiste al recargar. | [Saldo](../assets/ux/tb1/frontend-balance-es.png), [historial](../assets/ux/tb1/frontend-history-es.png). |
| Intento de abono PEN 71 con saldo 70 | Rechazo, entrada conservada y sin cambio del saldo/historial. | [Error de abono](../assets/ux/tb1/frontend-payment-error-form.png). |
| Navegación landing → frontend | CTA a dashboard y registro de compra locales. | [Registro JSON](../assets/ux/tb1/execution.json). |
| Formulario de contacto | Errores visibles; confirmación informa que nada fue enviado ni guardado. | [Validación](../assets/ux/tb1/landing-contact-errors.png), [confirmación](../assets/ux/tb1/landing-contact-demo.png). |
| Escritorio/móvil | 1440 × 1000 y 390 × 844; sin desbordamiento en las vistas registradas. | [Dashboard](../assets/ux/tb1/frontend-dashboard-en.png), [móvil](../assets/ux/tb1/frontend-mobile-es.png). |

El JSON registra `2026-10-03T19:37:15.375Z`, saldo PEN 70.00, rechazo de sobreabono, ausencia de desbordamiento en ambas páginas y lista vacía de errores de página. No demuestra por sí solo cobertura de todas las rutas ni una auditoría completa de accesibilidad.

![Dashboard de obligaciones en inglés](../assets/ux/tb1/frontend-dashboard-en.png)

![Detalle de compra y saldo en español](../assets/ux/tb1/frontend-detail-es.png)

![Rechazo de un abono superior al saldo](../assets/ux/tb1/frontend-payment-error-form.png)

#### 5.2.2.6 Services Documentation Evidence for Sprint Review

La frontend utiliza un repositorio de datos local de demostración. La separación del adaptador permite integrar la API propia en AV2. Contratos previstos: GET/POST /api/v1/purchases, POST /api/v1/purchases/{purchaseId}/payments y consulta de proveedores. No se anuncia OpenAPI disponible ni respuestas de red ejecutadas de esos servicios. La persistencia local no ofrece autenticación real, almacenamiento privado de comprobantes ni concurrencia multiusuario.

**Ampliación documental conservada de la referencia remota (corte 03–04/10/2026).** Las comprobaciones se citan del registro histórico, no de una nueva ejecución. La agrupación local de siete tareas de 4–8 h y la autoría respaldada por Git prevalecen sobre tablas incompatibles.


La frontend utiliza un repositorio de datos local de demostración. La separación del adaptador permite integrar la API propia en AV2. Contratos previstos: GET/POST /api/v1/purchases, POST /api/v1/purchases/{purchaseId}/payments y consulta de proveedores. No se anuncia OpenAPI disponible ni respuestas de red ejecutadas de esos servicios. La persistencia local no ofrece autenticación real, almacenamiento privado de comprobantes ni concurrencia multiusuario.

**Contratos previstos para el siguiente incremento**

| Operación prevista | Finalidad | Respuestas propuestas | Estado Sprint 2 |
|---|---|---|---|
| GET `/api/v1/purchases` | Consultar obligaciones con filtros y paginación por organización. | 200; 401/403 sin autorización. | Diseño, TS-001 pendiente. |
| POST `/api/v1/purchases` | Registrar compra según R-01–06. | 201; 400/422 para datos inválidos; 401/403. | Diseño, TS-001 pendiente. |
| POST `/api/v1/purchases/{purchaseId}/payments` | Registrar abono y actualizar saldo de forma atómica. | 201; 404 compra inaccesible; 422 sobreabono. | Diseño, TS-002 pendiente. |
| OpenAPI | Describir autenticación, parámetros, schemas y respuestas reales. | Contrato concordante con servicio ejecutado. | TS-003 pendiente. |

Fuente: [Technical Stories](../README.md#31-user-stories). El proveedor debe pertenecer a la organización; la compra conserva moneda PEN/USD, referencia, descripción, importe y fechas. El abono hereda la moneda y no supera el saldo. Los errores HTTP son objetivos del diseño; las validaciones del navegador no equivalen a respuestas ejecutadas del backend.

#### 5.2.2.7 Software Deployment Evidence for Sprint Review

| Producto | Versión observada | Resultado |
|---|---|---|
| Landing AV1 | cf734ff, 18/09/2026 | Publicación histórica en Pages, documentada en capítulo V. |
| Landing TB1 | Nuevos commits locales | Build y previsualización local; sin deployment nuevo. |
| Frontend TB1 | Repositorio local creditor-web-app | Build y previsualización local; sin remoto ni deployment. |

El usuario debe publicar las dos versiones para cumplir el criterio de TB1 del curso. Esa acción fue excluida de la preparación actual y no se presenta como pendiente técnico resuelto.

**Actualización verificada el 29/11/2026.** La rama `gh-pages` (commit `d347484`) publica el Landing Page y una demostración de la Web Application en [https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/app/](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/app/). El archivo [deployment.json](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/deployment.json) registra fecha 04/10/2026, fuente del Landing Page `e26fddd`, fuente de la aplicación `fd72446` y modo de datos en `localStorage` del navegador. Corresponde a una demostración sin Web Services propios.

#### 5.2.2.8 Team Collaboration Insights during Sprint

La preparación corrige el dominio de cartera de créditos a cuentas por pagar, reintegra la release anterior y separa implementación, datos locales, pruebas y despliegue. Los commits nuevos usan la cuenta de Miguel. Los insumos de Juan y Sebastián se reconocen en la evidencia histórica del capítulo 00; no se les atribuye el código nuevo sin commits o artefactos propios.

Pendientes del equipo: validar LACX, registrar reuniones/tablero, completar investigación S2/análisis, revisar diseños en herramientas requeridas, grabar navegación/exposición y validar desempeño individual. La revisión técnica local y los límites se detallan en [control TB1](../README.md#control-de-entrega-tb1-histórico).

**Ampliación documental conservada de la referencia remota (corte 03–04/10/2026).** Las comprobaciones se citan del registro histórico, no de una nueva ejecución. La agrupación local de siete tareas de 4–8 h y la autoría respaldada por Git prevalecen sobre tablas incompatibles.


La preparación corrige el dominio de cartera de créditos a cuentas por pagar, reintegra la release anterior y separa implementación, datos locales, pruebas y despliegue. Los commits nuevos usan la cuenta de Miguel. Los insumos de Juan y Sebastián se reconocen en la evidencia histórica del capítulo 00; no se les atribuye el código nuevo sin commits o artefactos propios.

Pendientes del equipo: validar LACX, registrar reuniones/tablero, completar investigación S2/análisis, revisar diseños en herramientas requeridas, grabar navegación/exposición y validar desempeño individual. La revisión técnica local y los límites se detallan en [control TB1](../README.md#control-de-entrega-tb1-histórico).

**Acuerdos necesarios para cerrar la revisión**

| Información | Situación comprobada | Dato que debe proporcionar el equipo |
|---|---|---|
| Planning y cierre | No hay actas en las fuentes consultadas. | Inicio/fin, fecha/hora/lugar, asistentes y acuerdos. |
| Responsabilidades | Autoría de report comprobada; roles de colaboración propuestos. | Líder y colaboradores acordados por aspecto. |
| Tablero y aceptación | Backlog textual disponible. | URL/captura del tablero e historias aceptadas. |
| Aplicación remota | Frontend descrita como repositorio local. | URL del repositorio y rama, si ya se creó. |
| Deployment nuevo | Solo publicación histórica de AV1 referenciada. | URL, SHA, run/fecha y capturas de landing/frontend nuevas, si existen. |
| Colaboración y video | Documentación técnica e historial disponibles. | Reuniones/revisiones reales y enlace de grabación. |

### 5.2.3 Sprint 3

**Estado: incremento técnico local preparado para revisión AV2.** Las pruebas de código no acreditan una reunión, aceptación del sprint ni despliegue. Se conserva esa separación en los ocho secciones.

#### 5.2.3.1 Sprint Planning 3

Objetivo técnico de esta preparación: cerrar abonos sucesivos, coherencia de filtros/CSV y préstamos; verificar frontend/API, adoptar MySQL y documentar con Scalar. Fecha de auditoría 13/11/2026. Fecha, asistentes, duración de reunión, capacidad y Sprint Goal académico aprobado siguen pendientes de registro real.

#### 5.2.3.2 Aspect Leaders and Collaborators

Los nuevos commits utilizan la identidad Git de Miguel por instrucción del propietario. Juan y Sebastián conservan sus aportes históricos de producto/diseño/documentación. No se atribuye participación de esta implementación a terceros sin evidencia. La asignación de líderes/colaboradores y aprobación del equipo debe registrarse en la revisión real.

#### 5.2.3.3 Sprint Backlog 3

| Bloque | Historias | Trabajo técnico | Criterio de revisión |
|---|---|---|---|
| Abonos | US-006/007, TS-002 | Inserción explícita de cada Payment y pruebas secuenciales/concurrentes. | Dos abonos persistidos y saldo coherente tras recargar. |
| Filtros | US-004/008 | Mismos parámetros para lista, summary y CSV; no exportar criterios sin aplicar. | CSV leído por el test, con inclusión/exclusión verificadas. |
| Préstamos | US-009 | Loan/Installments, migraciones, contratos, adapter/use case/view Vue. | Crear/consultar tras iniciar nueva sesión, fechas/roles/negocio correctos. |
| Persistencia | Extensión AV2 | MySQL, cadena propia, pruebas reales y script de arranque. | Esquema, reintento, datos ficticios y arranque comprobados. |
| Contrato | TS-003 | Scalar con OpenAPI y rutas de salud. | Documento legible y endpoints comprobados. |
| Informe | Todos | Revisar capítulo por capítulo y modelos contra código. | Matriz de correspondencia, enlaces y evidencia sin afirmaciones inventadas. |

Este inventario registra bloques realizados; no inventa duración ni horas trabajadas. La descomposición en Engineering Tasks de 4–8 h, responsables acordados y estado del tablero académico debe confirmarse con el equipo. [Ficha Sprint 3](../docs/sprints/sprint-03.md).

![Tablero del Sprint 3](../assets/tb2/sprint-3-board.png)

Tablero elaborado a partir del backlog textual. **Pendiente:** URL pública en Trello, Jira o YouTrack.

#### 5.2.3.4 Development Evidence for Sprint Review

Los commits por repositorio, rama y usuario se registran en [evidencia AV2](../docs/av2/estado-implementacion.md). La feature del informe conserva los commits de la rama unificada local y las aportaciones de main antes de corregir el contenido. Las referencias remotas ya guardadas se usan como antecedentes; no hubo push ni reescritura de autores.

| Repository | Branch | Commit Id | Commit Message | Commit Message Body | Committed on (Date) |
|---|---|---|---|---|---|
| upc-project-report | develop | [835b48f](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/835b48f) | docs(report): add current US005 credit purchase evidence | — | 02/11/2026 |
| upc-project-report | develop | [e089708](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/e089708) | docs(report): align AV2 chapters and diagrams with connected application | — | 13/11/2026 |
| upc-project-report | develop | [251ced8](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/251ced8) | fix(report): validate chapter views and export canonical source once | — | 13/11/2026 |
| upc-project-report | develop | [5c81372](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/5c81372) | docs(av2): record verified MySQL PostgreSQL Scalar and browser evidence | — | 13/11/2026 |
| upc-project-report | main | [8745dc2](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/8745dc2) | docs: add ABET Student Outcome 5 section | — | 13/11/2026 |
| upc-project-report | main | [6c3a8b4](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/6c3a8b4) | ci(report): auto-sync chapter views before export | — | 13/11/2026 |

Los commits de `creditor-web-app` y `creditor-backend` de este sprint se agregarán cuando esos repositorios se publiquen en la organización.

#### 5.2.3.5 Execution Evidence for Sprint Review

La matriz AV2 distingue pruebas de dominio/API, migraciones PostgreSQL previas al cambio, migraciones MySQL y escenarios de navegador contra backend real. El escenario conectado usa datos ficticios, comprueba respuesta HTTP y persistencia; el test de demo usa almacenamiento independiente. Los archivos TRX/JUnit y registros que se adjunten son evidencia del comando ejecutado, no garantía de ausencia total de defectos.

Se revisan saldo tras dos abonos, rechazo de exceso/concurrencia, archivos privados, selección CSV, cronograma, roles, negocio ajeno, tesorería y persistencia tras reinicio. Resultados observados: dominio 33, API SQLite 113, migraciones PostgreSQL 17, suite general con configuración MySQL 113 (109 MySQL y 4 de compatibilidad SQLite), migraciones MySQL 15, Vue unitarias 71, demo navegador 22 y 4 recorridos conectados por cada motor. Todos esos casos finalizaron aprobados. El [manifiesto AV2](../assets/evidence/2026-11-13/manifest.json) conserva TRX/JUnit y capturas con hash; no suma suites repetidas como cobertura distinta. La validación de uso con personas permanece en 5.3.

#### 5.2.3.6 Services Documentation Evidence for Sprint Review

La API publica OpenAPI en `/swagger/v1/swagger.json` y Scalar en `/scalar/v1`. El navegador real comprobó sus recursos HTTP 200, 31 paths y navegación a las operaciones de préstamos sin errores; la matriz AV2 conserva el registro y las capturas. El arranque cotidiano usa `http://127.0.0.1:5188/scalar/v1`; no se afirma una URL de producción. Rutas relevantes:

| Ruta | Operación |
|---|---|
| `/api/v1/auth/register`, `/login`, `/me` | Crear negocio, autenticar y consultar identidad. |
| `/api/v1/users` | Crear miembro, exclusivo Owner. No existe pantalla de administración de usuarios conectada. |
| `/api/v1/suppliers` | Registro y consulta de proveedores del negocio. |
| `/api/v1/purchases`, `/summary`, `/export` | Registro, listado, saldos por moneda y CSV filtrado. |
| `/api/v1/purchases/{id}/payments` | Abonos e historial; voucher y receipt en subrutas protegidas. |
| `/api/v1/loans` y `/{id}` | Registro, listado y cronograma del acuerdo. |
| `/api/v1/treasury/*` | Partes, proyectos, cuentas, movimientos, asignaciones y fondos. |
| `/api/v1/exchange-rates/reference` | Cotización referencial BCRPData/SBS, sin consumo desde la UI vigente. |
| `/health/live`, `/health/ready` | Proceso disponible y disponibilidad de esquema/base. |

Registro correcto devuelve 201; lectura 200; solicitud mal formada 400, sin sesión 401, rol no admitido 403, dato inaccesible 404, conflicto 409 y regla de dominio inválida 422. Los códigos concretos se comprueban por endpoint, sin asumir que todos devuelven todos los estados. No hay endpoints de facturación tributaria, conciliación bancaria, promesas, transferencias vinculadas ni pago de cuotas.

#### 5.2.3.7 Software Deployment Evidence for Sprint Review

**Sin deployment nuevo.** La ejecución local con MySQL no cumple por sí sola el criterio de Web Services publicado. No se añadieron push, release ni URLs inventadas. Se deberán documentar hosting, HTTPS, conexión segura, almacenamiento de archivos, CORS y pruebas después de publicar por autorización del usuario.

#### 5.2.3.8 Team Collaboration Insights during Sprint

Se preservó la identidad de los commits, las ramas por alcance y el historial de main. El reporte reconoce las diferencias entre el diseño y el código, separa demo de backend y conserva pendientes humanos. Revisión por otro integrante, tablero, actas, analíticos y aceptación quedan por registrar con evidencia real; un merge local no acredita esas actividades.

### 5.2.4 Sprint 4

**Estado al 29/11/2026: sprint planificado, sin cierre.** La planificación, las asignaciones y las estimaciones de esta sección son una propuesta que el equipo debe confirmar. La evidencia incluida es la verificable en los repositorios y sitios publicados.

#### 5.2.4.1 Sprint Planning 4

| Sprint # | Sprint 4 |
|---|---|
| **Sprint Planning Background** | |
| Date | Por registrar. |
| Time | Por registrar. |
| Location | Google Meet (propuesto). |
| Prepared By | Santos Torres, Juan Manuel. |
| Attendees (to planning meeting) | Por registrar. Convocados: Santos Torres, Juan Manuel / Egocheaga Suyo, Miguel Angel / Gutarra Velapatiño, Sebastián. |
| Sprint 3 Review Summary | Incremento técnico local: abonos sucesivos, filtros y CSV, préstamos, MySQL y documentación con Scalar, con pruebas registradas. Sin despliegue de Web Services ni aceptación registrada del Product Owner. |
| Sprint 3 Retrospective Summary | Reunión no registrada. Oportunidades observadas en los repositorios: publicar frontend y backend en la organización, revisar mediante Pull Requests y registrar actas y tablero. |
| **Sprint Goal & User Stories** | |
| Sprint 4 Goal | *Our focus is on* publicar la versión final de CREDITOR, desde el Landing Page hasta la aplicación conectada con sus servicios. *We believe it delivers* acceso en línea para registrar compras y revisar obligaciones *to* dueños y administradores de mypes. *This will be confirmed when* un participante de cada segmento complete desde las URL públicas el registro de una compra, un abono y la consulta de saldo. |
| Sprint 4 Velocity | 31 Story Points (propuesto; sin velocidad histórica aceptada). |
| Sum of Story Points | 31: US-001 (3), US-004 (8), US-005 (8), US-006 (5), US-010 (2), US-011 (2), TS-003 (3). |

**Acta de Sprint Planning 4 — borrador por aprobar**

| Campo | Contenido |
|---|---|
| Fecha y hora | Por completar al realizar la reunión. |
| Moderador | Santos Torres, Juan Manuel (propuesto). |
| Asistentes y firmas | Juan Manuel Santos: ______ · Miguel Angel Egocheaga: ______ · Sebastián Gutarra: ______ |
| Agenda | 1. Revisión del Sprint 3. 2. Sprint Goal. 3. Selección de historias. 4. Tareas y responsables. 5. Definition of Done. |
| Acuerdos propuestos | Publicar Web Services y aplicación conectada; asumir las tareas T4-01 a T4-10 según el Sprint Backlog; integrar mediante feature branches y Pull Requests revisados por otro integrante. |
| Definition of Done propuesta | Criterios de aceptación verificados, pruebas aprobadas, versión publicada, documentación actualizada y revisión de un compañero. |
| Seguimiento propuesto | Dos reuniones de sincronización por semana por Google Meet. |

#### 5.2.4.2 Aspect Leaders and Collaborators

Los aspectos del Sprint 4 son Landing Page, Frontend Web Application, Web Services y despliegue, y validación con videos. L = Leader, C = Collaborator.

| Team Member (Last Name, First Name) | GitHub Username | Landing Page | Frontend Web Application | Web Services y despliegue | Validación y videos |
|---|---|---|---|---|---|
| Santos Torres, Juan Manuel | JuanManuel312 | C | C | C | L |
| Egocheaga Suyo, Miguel Angel | MiguelAngel0107 | C | C | L | C |
| Gutarra Velapatiño, Sebastián | SebastianGutarra | L | L | C | C |

#### 5.2.4.3 Sprint Backlog 4

El objetivo es publicar y validar la versión final. Las tareas tienen entre 4 y 8 horas estimadas.

| Story Id | Story Title | Task Id | Task Title | Task Description | Estimation (Hours) | Assigned To | Status |
|---|---|---|---|---|---:|---|---|
| US-001 | Conocer la propuesta | T4-01 | Actualizar el Landing Page | Textos finales, meta tags y video About-the-Product incrustado. | 6 | Sebastián Gutarra | To-do |
| US-010 | Elegir idioma | T4-02 | Completar i18n y a11y | Revisar en_US y es_419, atributos ARIA, foco y contraste. | 5 | Sebastián Gutarra | To-do |
| US-011 | Acceder según segmento | T4-03 | Conectar llamados a la acción | Dirigir cada CTA a su vista en la aplicación final e incrustar About-the-Team. | 4 | Juan Manuel Santos | To-do |
| US-004 | Consultar obligaciones | T4-04 | Publicar vistas conectadas | Configurar la URL de la API y verificar el panel y los filtros. | 8 | Sebastián Gutarra | To-do |
| US-005 | Registrar compra | T4-05 | Verificar compra en producción | Probar registro, validaciones y adjuntos en el entorno publicado. | 6 | Juan Manuel Santos | To-do |
| US-006 | Registrar abono | T4-06 | Verificar abonos en producción | Probar abonos, sobreabono y concurrencia contra la API publicada. | 6 | Miguel Egocheaga | To-do |
| TS-003 | Contrato OpenAPI | T4-07 | Desplegar Web Services | Hosting, MySQL, migraciones, secretos, CORS y salud. | 8 | Miguel Egocheaga | To-do |
| TS-003 | Contrato OpenAPI | T4-08 | Publicar documentación | Verificar Swagger/OpenAPI y capturar interacciones con datos de muestra. | 4 | Miguel Egocheaga | To-do |
| — | Validación | T4-09 | Entrevistas de validación | Realizar 3 a 5 sesiones por segmento y registrar heurísticas. | 8 | Juan Manuel Santos | To-do |
| — | Entrega | T4-10 | Videos finales | Editar About-the-Product y About-the-Team y publicarlos. | 8 | Equipo | To-do |

![Tablero del Sprint 4](../assets/tb2/sprint-4-board.png)

Tablero elaborado a partir del backlog textual. **Pendiente:** URL pública en Trello, Jira o YouTrack.

#### 5.2.4.4 Development Evidence for Sprint Review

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
| upc-project-report | develop | [abf69d6](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/abf69d6) | docs(tb2): list pending evidence for the final delivery | — | 29/11/2026 |
| upc-project-report | develop | [77bf5b7](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/77bf5b7) | chore(export): generate tb2 report pdf with repository links | — | 29/11/2026 |
| upc-project-report | develop | [2481320](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/2481320) | docs(ux): add proto-personas, journey maps and empathy maps | — | 29/11/2026 |
| upc-project-report | develop | [e1985bc](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/e1985bc) | docs(requirements): add impact map and product backlog board | — | 29/11/2026 |
| upc-project-report | develop | [b045f5b](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/b045f5b) | docs(design): add wireframes, wireflows and user flows | — | 29/11/2026 |
| upc-project-report | develop | [50c64bb](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/50c64bb) | docs(sprint): add sprint boards | — | 29/11/2026 |
| upc-project-report | develop | [9386482](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/9386482) | docs(team): add startup name and member profiles | — | 29/11/2026 |
| upc-project-report | develop | [baaff46](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/baaff46) | docs(sprint): add sprint 4 minutes draft, services and collaboration evidence | — | 29/11/2026 |
| upc-project-report | develop | [113fdcb](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/113fdcb) | docs(outcome): add tb2 contributions and commitments | — | 29/11/2026 |
| upc-project-report | develop | [ce5588a](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report/commit/ce5588a) | docs(insights): add github collaboration analytics | — | 29/11/2026 |

Al 29/11/2026 no hay commits nuevos del Sprint 4 en el repositorio público del Landing Page (su rama `develop` no registra cambios posteriores al 18/09/2026) y los repositorios de frontend y backend no están publicados.

#### 5.2.4.5 Execution Evidence for Sprint Review

Punto de partida del sprint: sitios publicados, capturados el 29/11/2026. Corresponden a las versiones del 04/10/2026, no a la versión final.

![Landing Page publicado, vista de escritorio con llamados a la acción por segmento](../assets/evidence/2026-11-29/landing-desktop.png)

![Landing Page publicado, vista angosta con diseño adaptable](../assets/evidence/2026-11-29/landing-mobile.png)

![Demostración publicada de la Web Application, resumen de obligaciones por moneda](../assets/evidence/2026-11-29/app-desktop.png)

**Pendiente del equipo:** capturas de la versión final y enlace al video de navegación del sprint.

#### 5.2.4.6 Services Documentation Evidence for Sprint Review

Contrato implementado a la fecha de corte del Sprint 3, base de la documentación del Sprint 4.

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

![Documentación de préstamos en Scalar, ejecución local del 13/11/2026](../assets/evidence/2026-11-13/scalar-loans.png)

**Pendiente:** URL desplegada, ejemplos de respuesta y commits del repositorio de Web Services.

#### 5.2.4.7 Software Deployment Evidence for Sprint Review

| Producto | Estado al 29/11/2026 | URL | Versión |
|---|---|---|---|
| Landing Page | Publicado, responde HTTP 200. | [Landing Page](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/) | `gh-pages` `d347484` |
| Frontend Web Application | Publicada como demostración sin API, responde HTTP 200. | [Web Application](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/app/) | Fuente `fd72446` |
| Web Services | Sin despliegue. | — | — |

**Pendiente:** versión final de los tres productos y capturas de los pasos de despliegue.

#### 5.2.4.8 Team Collaboration Insights during Sprint

Capturas tomadas de GitHub el 29/11/2026. En el Sprint 4 la actividad pública corresponde al informe; el Landing Page no registra commits nuevos y los repositorios de frontend y backend no están publicados.

![GitHub: commits de Juan Manuel Santos en develop del informe](../assets/evidence/2026-11-29/github/report-commits-juan.png)

![GitHub: contributors del Landing Page](../assets/evidence/2026-11-29/github/landing-contributors.png)

![GitHub: commits del Landing Page](../assets/evidence/2026-11-29/github/landing-commits.png)

| Integrante | Actividad del Sprint 4 observada al 29/11/2026 |
|---|---|
| Juan Manuel Santos Torres | Actualización del informe en `develop` (preparación asistida). |
| Miguel Angel Egocheaga Suyo | Sin commits públicos nuevos en este corte. |
| Sebastián Gutarra Velapatiño | Sin commits públicos nuevos en este corte. |

## 5.3 Validation Interviews

**Estado: pendiente de ejecución y evidencia verificable.** Los registros de Needfinding de 2.2 y las pruebas automatizadas de software cumplen propósitos diferentes; no acreditan entrevistas de validación. El enunciado (p. 27 y Anexos C–D) requiere 3–5 participantes por segmento y evaluación de usabilidad, arquitectura de información e inclusión.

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

**Estado: sesiones pendientes de realizar.**

| Código | Segmento | Nombres y apellidos | Edad / Distrito | Captura | URL en Microsoft Stream | Inicio / Duración |
|---|---|---|---|---|---|---|
| V-S1-01 | S1 | Pendiente | — | — | — | — |
| V-S1-02 | S1 | Pendiente | — | — | — | — |
| V-S1-03 | S1 | Pendiente | — | — | — | — |
| V-S2-01 | S2 | Pendiente | — | — | — | — |
| V-S2-02 | S2 | Pendiente | — | — | — | — |
| V-S2-03 | S2 | Pendiente | — | — | — | — |

Cada sesión llevará además un resumen descriptivo de las apreciaciones del participante sobre las tareas asignadas.

### 5.3.3 Evaluaciones según heurísticas

**UX Heuristics & Principles Evaluation (Usability – Inclusive Design – Information Architecture)**

| Campo | Registro |
|---|---|
| Carrera | Ingeniería de Software |
| Curso | Aplicaciones Web |
| Sección | 16127 |
| Profesor | Villafuerte Bazán, Oscar Iván |
| Auditor | Grupo 2 – CREDITOR |
| Cliente(s) | Participantes de las sesiones de validación (por registrar) |
| Sitio o app a evaluar | CREDITOR: Landing Page y Web Application |

**Tareas a evaluar:** comprender la propuesta y elegir un llamado a la acción; consultar obligaciones; registrar proveedor y compra; registrar un abono; revisar historial; exportar obligaciones; consultar préstamos. **No incluidas:** administración de usuarios, tesorería, cotización externa y suscripciones.

| Nivel | Escala de severidad |
|---:|---|
| 1 | Problema superficial: se supera con facilidad u ocurre con muy poca frecuencia. |
| 2 | Problema menor: más frecuente o algo más difícil de superar; prioridad baja. |
| 3 | Problema mayor: frecuente o los usuarios no logran resolverlo; prioridad alta. |
| 4 | Problema muy grave: impide continuar; debe corregirse antes del lanzamiento. |

**Tabla resumen** (se completa con los hallazgos observados):

| # | Problema | Escala de severidad | Heurística o principio violado |
|---:|---|---:|---|
| 1 | Pendiente de las sesiones | — | — |

**Descripción de problemas.** Cada hallazgo incluirá: título, severidad, heurística violada, descripción, captura de pantalla y recomendación.

## 5.4 Video About-the-Product

El video presenta el modelo de negocio, las características de CREDITOR y escenas de uso a los visitantes del Landing Page y a los usuarios de la aplicación.

[![Cuadro del Video About-the-Product](https://img.youtube.com/vi/LGV7hN8I4No/hqdefault.jpg)](https://youtu.be/LGV7hN8I4No)

| Dato | Registro |
|---|---|
| Título en YouTube | Video about the product - Creditor |
| URL de YouTube | https://youtu.be/LGV7hN8I4No |
| Duración publicada (consultada el 29/11/2026) | 00:19:08 |
| URL en Microsoft Stream | Pendiente |
| Incrustado en el Landing Page | No |

**Ajustes requeridos para la versión final:** reducir la duración a un rango de 1 a 3 minutos, incluir al menos un testimonio positivo de un participante de las entrevistas de validación (una opinión por segmento), publicarlo en Microsoft Stream e incrustarlo en el Landing Page.
