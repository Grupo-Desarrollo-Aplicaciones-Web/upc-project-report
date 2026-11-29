> Vista sincronizada del [informe canónico](../README.md), Para editar contenido, modificar README y ejecutar `python tools/report/sync_chapters.py`.

# Capítulo IV: Product Design

Este capítulo presenta las guías de estilo, la arquitectura de información, el diseño de interfaces, la arquitectura de software, el diseño orientado a objetos y la base de datos.

## 4.1 Style Guidelines

### 4.1.1 General Style Guidelines

CREDITOR comunica claridad sobre obligaciones de la mype con sus proveedores. El tono es serio, formal, respetuoso y sereno. El diseño se basa en Material Design.

![Marca de CREDITOR](../assets/branding/creditorlogo.jpg)

| Elemento | Aplicación |
|---|---|
| Marca | Índigo, fondos claros y jerarquía centrada en saldo/vencimiento. |
| Tipografía de referencia | Montserrat para títulos e Inter para texto con alternativa de fuente del sistema. |
| Acción principal | Índigo `#4338CA`; preset y tokens de `src/styles.css`. |
| Texto y superficies | Texto `#172033`, fondo `#F5F6FA`, superficies blancas, bordes `#E5E8F0`, secundario `#5D687C`. |
| Estados | Éxito, advertencia y error acompañados de texto. El color no sustituye su significado. |
| Iconografía | Proveedor, documento, fecha y pago con nombre accesible cuando el icono ejecuta una acción. |
| Tono | Acciones concretas, mensajes sin promesas comerciales. |

### 4.1.2 Web Style Guidelines

La Web Application usa Vue y componentes PrimeVue con tema Material. Ofrece inglés (en_US) y español latinoamericano (es_419) y conserva la preferencia en el navegador. El idioma controla textos y formatos; cada compra conserva su moneda. Se mantienen foco visible, etiquetas persistentes, atributos ARIA, errores asociados y navegación por teclado. El diseño se adapta a escritorio y móvil; los formularios conservan sus campos ante un error y distinguen la ausencia de datos de una falla de lectura.

## 4.2 Information Architecture

La información se organiza por tareas del negocio.

### 4.2.1 Organization Systems

| Área | Ruta | Responsabilidad |
|---|---|---|
| Inicio | `/#/workspace` | Resumen del negocio autenticado. |
| Mi dinero | `/#/workspace/treasury` | Cuentas, movimientos y asignaciones. |
| Cobros y pagos | `/#/workspace/payables` | Proveedores, compras, abonos, documentos y CSV de obligaciones. |
| Préstamos y cuotas | `/#/workspace/loans` | Acuerdos mensuales dentro de Cobros y pagos. |
| Mi negocio | `/#/workspace/business` | Personas/empresas y proyectos. |
| Informes | `/#/workspace/reports` | Estado de cuenta derivado de movimientos/asignaciones de tesorería. |
| Acceso | `/#/workspace/sign-in` | Registro de negocio e inicio de sesión. |
| Práctica | `/#/finance/overview` | Demostración independiente con datos ficticios. |

El contenido usa jerarquía visual en el resumen, organización secuencial en los formularios, matricial en las tablas, orden cronológico en vencimientos y abonos, por tópicos en el menú y por audiencia en los llamados a la acción.

### 4.2.2 Labeling Systems

Compras/Purchases, Proveedores/Suppliers, Abonos/Payments, Saldo pendiente/Outstanding balance y Vencimiento/Due date mantienen su significado de negocio. El grupo «Cobros y pagos» pertenece al diseño general; en él se gestionan obligaciones con proveedores. «Titular de cuenta» y «dueño económico» son conceptos distintos, y ninguno equivale al rol de autorización Owner.

### 4.2.3 SEO Tags and Meta Tags

Los valores se escriben en inglés, idioma por defecto de los productos.

| Página | Tag | Valor |
|---|---|---|
| Landing Page | Title | `CREDITOR \| Accounts payable for small businesses` |
| Landing Page | Meta description | `Organize supplier purchases, due dates and payment records for your small business with CREDITOR.` |
| Landing Page | Meta keywords | `accounts payable, suppliers, purchases, small businesses, CREDITOR` |
| Landing Page | Meta author | `CREDITOR team` |
| Web Application | Title | `CREDITOR · Accounts payable` |
| Web Application | Meta description | `Track supplier purchases, payments, loans and due dates in one workspace.` |
| Web Application | Meta keywords | `accounts payable, payments, loans, due dates, small businesses, CREDITOR` |
| Web Application | Meta author | `CREDITOR team` |

El área autenticada no publica información del negocio en metadatos.

### 4.2.4 Searching Systems

En cuentas por pagar, el usuario aplica texto, proveedor, moneda, estado y límites inclusivos de vencimiento. El mismo conjunto viaja al listado, resumen y exportación. Un cambio sin aplicar invalida la descarga, y limpiar filtros vuelve a la selección completa del negocio. La API paginada conserva la moneda de cada fila y separa totales PEN/USD. Los préstamos ofrecen lista y detalle; no se les atribuyen los filtros de compras.

### 4.2.5 Navigation Systems

La navegación usa Vue Router con hash. El Landing Page ofrece enlaces a sus secciones y un llamado a la acción por segmento. Las rutas `/workspace` requieren sesión, salvo acceso y páginas legales; al cerrar sesión o recargar se solicita ingresar de nuevo. Las migas, el menú lateral y las acciones principales mantienen la misma posición y estilo en todas las vistas.

## 4.3 Landing Page UI Design

El diseño del Landing Page aplica la arquitectura de información y las guías de estilo.

### 4.3.1 Landing Page Wireframes

El recorrido comprende propuesta, obligaciones ilustrativas, funcionalidades, proceso de compra y abono, preguntas, contacto y legales. Las columnas se apilan en móvil y los llamados a la acción permanecen visibles. [Archivo de Figma](https://www.figma.com/design/OQWWAsxRTtOPJcWfFUtCq3/Sin-t%C3%ADtulo?node-id=12-2) y [fuente de wireframes](../assets/ux/tb1/landing-wireframes.html).

![Wireframe de landing: propósito y CTA en escritorio](../assets/ux/tb1/wireframe-landing-overview-desktop.png)

![Wireframe de landing: proceso y contacto en escritorio](../assets/ux/tb1/wireframe-landing-process-desktop.png)

![Wireframe móvil de landing: propósito y CTA](../assets/ux/tb1/wireframe-landing-overview-mobile.png)

![Wireframe móvil de landing: proceso, contacto y legales](../assets/ux/tb1/wireframe-landing-process-mobile.png)

### 4.3.2 Landing Page Mock-ups

Los mock-ups mantienen etiquetas, llamados a la acción y enlaces legales en escritorio y en 390 px.

![Landing Page en escritorio, inglés](../assets/ux/tb1/landing-desktop-en.png)

![Landing Page en móvil, español](../assets/ux/tb1/landing-mobile-es.png)

![Contacto de landing en móvil, español](../assets/ux/tb1/landing-contact-mobile-es.png)

## 4.4 Web Applications UX/UI Design

### 4.4.1 Web Application Wireframes

Los wireframes cubren resumen, lista, nueva compra, detalle, abono, acceso y préstamos en escritorio y móvil. [Fuente editable](../assets/ux/tb1/wireframes.html).

![Wireframe de nueva compra](../assets/ux/tb1/wireframe-purchase.png)

![Wireframe móvil de dashboard](../assets/ux/tb1/wireframe-dashboard-mobile.png)

![Wireframe móvil de lista de compras](../assets/ux/tb1/wireframe-list-mobile.png)

![Wireframe móvil de nueva compra](../assets/ux/tb1/wireframe-purchase-mobile.png)

![Wireframe móvil de detalle e historial](../assets/ux/tb1/wireframe-detail-mobile.png)

![Wireframe móvil de abono con error](../assets/ux/tb1/wireframe-payment-mobile.png)

![Wireframes de acceso en escritorio y móvil](../assets/tb2/wireframe-sign-in-desktop-mobile.png)

![Wireframes de préstamos en escritorio y móvil](../assets/tb2/wireframe-loans-desktop-mobile.png)

| Pantalla | Historia | Estado alternativo |
|---|---|---|
| Dashboard | US-004 | Sin compras o lectura no disponible. |
| Lista | US-005/007 | Filtros sin coincidencias, limpiar filtros. |
| Nueva compra | US-005 | Importe, proveedor, campos o fechas inválidos; conservar datos. |
| Detalle | US-007 | Sin abonos, compra no encontrada y compra pagada. |
| Registrar abono | US-006 | Importe mayor al saldo, inválido o fallo de persistencia; no alterar movimientos. |

### 4.4.2 Web Application Wireflow Diagrams

Cada wireflow muestra el user goal, la ruta esperada y una ruta alternativa.

![Wireflow para registrar una compra](../assets/tb2/wireflow-purchase.png)

![Wireflow para registrar un abono](../assets/tb2/wireflow-payment.png)

![Wireflow para consultar obligaciones](../assets/tb2/wireflow-review.png)

### 4.4.3 Web Application Mock-ups

Los mock-ups aplican el sistema de diseño a las vistas de cuentas por pagar, compra a crédito y préstamos.

![Dashboard local](../assets/ux/tb1/frontend-dashboard-en.png)

![Registro local de compra](../assets/ux/tb1/frontend-purchase-new-en.png)

![Detalle e historial local](../assets/ux/tb1/frontend-detail-es.png)

![Formulario en móvil](../assets/ux/tb1/frontend-mobile-es.png)

![Préstamos conectados en escritorio](../assets/evidence/2026-11-13/loans-desktop.png)

![Préstamos conectados en móvil](../assets/evidence/2026-11-13/loans-mobile.png)

**Registro de una compra a crédito.**

![US-005: proveedor, importe y concepto en Anotar una deuda](../assets/evidence/2026-11-02/US005-supplier-and-amount.png)

![US-005: moneda USD y vencimiento de la cuenta por pagar](../assets/evidence/2026-11-02/US005-currency-and-due-date.png)

![US-005: revisión de proveedor, importe, moneda y vencimiento sin movimiento de efectivo](../assets/evidence/2026-11-02/US005-credit-purchase-review.png)

### 4.4.4 Web Application User Flow Diagrams

Los user flows presentan la ruta esperada y las alternativas de cada user goal.

#### User Flows con mock-ups

![User Flow para registrar una compra](../assets/tb2/userflow-purchase.png)

![User Flow para registrar un abono](../assets/tb2/userflow-payment.png)

![User Flow para consultar obligaciones](../assets/tb2/userflow-review.png)

#### Diagramas de decisión

![Compra: formulario y validación](../assets/architecture/user-flow-purchase-part-1.svg)

![Compra: confirmación y persistencia](../assets/architecture/user-flow-purchase-part-2.svg)

![Abono: precondiciones y formulario](../assets/architecture/user-flow-payment-part-1.svg)

![Abono: validación de datos y archivo](../assets/architecture/user-flow-payment-part-2.svg)

![Abono: confirmación y persistencia](../assets/architecture/user-flow-payment-part-3.svg)

![Consulta: carga y recuperación](../assets/architecture/user-flow-obligation-part-1.svg)

![Consulta: filtros y detalle](../assets/architecture/user-flow-obligation-part-2.svg)

#### Cobertura de caminos alternativos

| Escenario | Disparador y resultado | Retorno o continuación |
|---|---|---|
| COMP-01 | Compra válida, revisión y confirmación; guarda una compra y muestra saldo inicial igual al importe. | Detalle de la compra. |
| COMP-02 | Campo obligatorio, importe, moneda, proveedor, fecha, referencia duplicada para el mismo proveedor u archivo inválido; señala error y conserva entrada. | Corregir formulario y volver a revisar. |
| COMP-03 | Cancelar el formulario antes de guardar; no crea una compra. | Lista de compras. |
| COMP-04 | Cerrar/cancelar el diálogo de revisión; no guarda ni borra los campos. | Formulario con la entrada anterior. |
| COMP-05 | Al confirmar falla la escritura o los datos cambiaron en otra pestaña; informa el error y no simula éxito. | Mantener el diálogo; cerrar para corregir o recargar si el mensaje lo requiere. |
| ABO-01 | Abono válido de 30 en compra de 100; agrega movimiento y muestra saldo 70 en la moneda de la compra. | Detalle e historial. |
| ABO-02 | La compra de la ruta no existe; muestra explicación y evita registrar abono. | Volver a la lista. |
| ABO-03 | Saldo cero; informa que la compra está pagada y no ofrece un abono nuevo. | Detalle o lista. |
| ABO-04 | Abono no positivo o mayor al saldo, fecha inválida o voucher inválido/ilegible; explica el error y mantiene los campos. | Corregir y volver a revisar. |
| ABO-05 | Cancelar formulario; no agrega movimiento ni modifica saldo. | Detalle de la compra. |
| ABO-06 | Cancelar el diálogo de revisión; conserva entrada sin registrar abono. | Formulario de abono. |
| ABO-07 | Falla de escritura, cambio de datos o revalidación del saldo al confirmar; muestra el error sin añadir el movimiento. | Diálogo conservado; corregir/recargar según el error. |
| CON-01 | Carga y búsqueda válidas; permite consultar total, abonos, saldo y vencimiento por moneda. | Detalle e historial. |
| CON-02 | Filtros sin coincidencias; conserva filtros y distingue el resultado vacío de un fallo de lectura. | Limpiar o ajustar filtros. |
| CON-03 | No hay compras; muestra estado vacío con acceso al registro. | Nueva compra. |
| CON-04 | Compra inexistente; muestra estado específico, sin inventar saldo cero de una compra válida. | Lista de compras. |
| CON-05 | Datos locales ilegibles o almacenamiento no disponible; informa el fallo en lugar de presentar un dashboard válido. | Reintentar lectura o confirmar restablecimiento de la demo; |

## 4.5 Web Applications Prototyping

El prototipo navegable permite recorrer resumen, compra, detalle y abono en escritorio y móvil, cambiar de idioma y corregir errores. Sus interacciones siguen el sistema de navegación definido: menú lateral, acciones primarias, confirmación antes de guardar y errores junto a cada campo. Está publicado en [https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/app/](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/app/).

![Prototipo de CREDITOR](../assets/ux/tb1/prototypingCreditor.PNG)

## 4.6 Domain-Driven Software Architecture

La implementación es un monolito modular ASP.NET Core. `Creditor.Domain` no depende de infraestructura; `Creditor.Application` referencia Domain y define puertos; Infrastructure implementa persistencia/integraciones; API compone dependencias y publica contratos. La separación de procesos corresponde a frontend, backend y base de datos, no a un microservicio por contexto. `Creditor.Migrations.MySql` es un quinto proyecto técnico de migraciones; no añade una quinta capa de dominio. Los instantes DateTimeOffset se convierten a UTC para su almacenamiento MySQL datetime(6).

| Límite | Responsabilidad ejecutable |
|---|---|
| Accounts Payable | Supplier y Purchase; Payment es hijo de Purchase para proteger la invariancia del saldo. |
| Loans | Loan con colección inmutable de LoanInstallment; registro/consulta del acuerdo. |
| Treasury | Party, Project y CashAccount; movimientos, asignaciones y recibos de idempotencia. |
| Identity | Business, usuarios, contraseña hash, roles y JWT. |
| Reporting | Proyecciones de lectura; no mantiene otro saldo ni ejecuta pagos. |
| Attachments | Metadatos privados y acceso al contenido ligado a compras/abonos. |
| Exchange Rates | Adaptador BCRPData con contrato propio y atribución de origen. |

### 4.6.1 Design-Level Event Storming

El Design-Level EventStorming relaciona cada intención con su agregado y su regla.

| Intención | Agregado/servicio | Resultado y regla |
|---|---|---|
| Registrar compra | Purchase | Compra persistida; proveedor del mismo negocio y referencia única. |
| Registrar abono | Purchase + Payment | Nueva fila y nueva versión atómicas; saldo no negativo. |
| Adjuntar comprobante | AttachmentService | Metadatos y archivo accesibles solo al negocio autorizado. |
| Registrar préstamo | Loan | Se guarda el cronograma completo con importes pactados. |
| Registrar movimiento | CashAccount | Movimiento manual; referencia única y requestId para reintentos. |
| Asignar fondos | CashAccount | Dueño/responsable/proyecto válidos; no se altera el total de efectivo. |
| Consultar/exportar | Queries | Respuestas por negocio/filtros; sin mutación. |

### 4.6.2 Software Architecture Context Diagram

![Diagrama AV2: context av2](../assets/architecture/av2/context-av2.svg)

[Fuente editable](../assets/architecture/av2/context-av2.mmd).

El servicio externo es BCRPData/SBS para cotización referencial, no una pasarela bancaria ni un servicio de envío de contacto. Los visitantes no acceden a datos privados por la landing.

### 4.6.3 Software Architecture Container Diagrams

![Diagrama AV2: containers av2](../assets/architecture/av2/containers-av2.svg)

[Fuente editable](../assets/architecture/av2/containers-av2.mmd).

MySQL es el motor de base de datos; PostgreSQL se usa en pruebas de regresión y SQLite en pruebas auxiliares. Los adjuntos no se publican como URL estática: la API verifica el acceso y transmite el contenido.

### 4.6.4 Software Architecture Component Diagrams

![Diagrama AV2: components api av2](../assets/architecture/av2/components-api-av2.svg)

[Fuente editable](../assets/architecture/av2/components-api-av2.mmd).

![Diagrama AV2: components web av2](../assets/architecture/av2/components-web-av2.svg)

[Fuente editable](../assets/architecture/av2/components-web-av2.mmd).

Los contextos conectados del frontend separan presentación, coordinación de casos de uso e infraestructura HTTP. Las reglas de dominio de entrada usan valores compartidos; la autoridad final es el dominio y los servicios del backend. La API recibe moneda/importes en unidades monetarias; la representación interna de centavos no exige que el cliente multiplique el payload. El guard de ruta y los botones por rol son complementarios a `[Authorize]` y al BusinessId del token.

## 4.7 Software Object-Oriented Design

### 4.7.1 Class Diagrams

![Diagrama AV2: classes av2](../assets/architecture/av2/classes-av2.svg)

[Fuente editable](../assets/architecture/av2/classes-av2.mmd).

El diagrama refleja clases reales, mostrando solo sus miembros relevantes. `PaidAmount` y `Balance` de Purchase son valores derivados e ignorados por EF. `RecordPayment` valida saldo/fecha/moneda y cambia Version; el repositorio agrega explícitamente la nueva entidad Payment. `Loan` se crea con 1–60 cuotas; no existe préstamo vacío esperando generación posterior. La tasa puede ser null y no genera intereses. `CashAccount` protege efectivo y asignaciones; no se confunde con la deuda de proveedores. Las asociaciones por negocio y las claves compuestas están detalladas en el modelo EF.

## 4.8 Database Design

El modelo procede de `CreditorDbContext` y sus configuraciones de Entity Framework Core, con **MySQL 8.4** como motor. El esquema se genera desde las migraciones, que incluyen identidad, cuentas por pagar, adjuntos, tesorería y préstamos. [Detalle](../database/README.md).

### 4.8.1 Database Diagrams

![Diagrama AV2: database core av2](../assets/architecture/av2/database-core-av2.svg)

[Fuente editable](../assets/architecture/av2/database-core-av2.mmd).

![Diagrama AV2: database treasury av2](../assets/architecture/av2/database-treasury-av2.svg)

[Fuente editable](../assets/architecture/av2/database-treasury-av2.mmd).

Los tipos del ERD representan el modelo CLR y las relaciones principales; el DDL generado precisa tipos físicos, nulabilidad, claves compuestas, tablas auxiliares Identity e índices. `NormalizedReference` de compra es único junto con SupplierId, no globalmente; en tesorería se combina con AccountId. RequestId de `treasury_operations` es único junto con BusinessId, aunque cada operación conserva su Id como PK. La marca UK del diagrama señala participación en esas claves; el DDL define la combinación completa. El modelo no contiene `receipt_url`, `voucher_url`, ni columnas de estado o saldo en Purchase: el estado se deriva de saldo y fecha. Una cuota no contiene estado de pago. `PaymentId`, ProjectId y tasa anual pueden ser nulos según el caso.

| Invariante | Mecanismo actual |
|---|---|
| Negocio aislado | BusinessId desde JWT, consultas acotadas y FK compuestas por negocio. |
| Importe exacto | decimal(14,2) en compras/abonos; enteros de centavos en tesorería/préstamos, más validación de dominio. |
| Abonos concurrentes | Version de Purchase como token de concurrencia y commit transaccional con la fila nueva. |
| Cuotas | PK LoanId + Number; FK con BusinessId; entre 1 y 60 cuotas mensuales completas al registrar. |
| Archivos | Metadata de Attachment separada del contenido privado; vínculo de voucher a compra/abono del mismo negocio. |
| Tesorería | Version de CashAccount y requestId/huella del payload evitan repetir comandos reconocidos. |
| Estado y saldo | Proyecciones calculadas; no se almacena un saldo mutable paralelo. |

El [script de esquema](../database/schema.sql) se genera desde la migración `20261113220305_InitialMySqlWorkspace`.
