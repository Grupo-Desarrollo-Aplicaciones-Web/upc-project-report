> Vista sincronizada del [informe canónico](../README.md), corte AV2 13/11/2026. Para editar contenido, modificar README y ejecutar `python tools/report/sync_chapters.py`.

# Capítulo III: Requirements Specification

Los requisitos conservan las historias US-001–009 e incorporan en TB2 las historias complementarias del Landing Page, identidad y servicios. El alcance técnico se contrasta con los repositorios de frontend y backend; la aceptación del equipo y la validación de valor se registran por separado. Los segmentos S1/S2 no son permisos: los roles de API son `Owner`, `FinanceAdmin` y `Viewer`.

## 3.1 User Stories

La especificación reúne 7 Epics y 18 User Stories y Technical Stories. Las historias del Landing Page usan el rol *visitante* y las Technical Stories del RESTful API usan el rol *Developer*. Cada historia tiene criterios de aceptación con estructura Gherkin (Dado – Cuando – Entonces), en presente, tercera persona y sin detalles de interfaz. US-010, US-011, US-012 y TS-004 a TS-006 se incorporan en la preparación TB2 para cubrir internacionalización, llamados a la acción, identidad y servicios.

| Epic / Story ID | Título | Descripción | Criterios de aceptación | Relacionado con (Epic ID) |
|---|---|---|---|---|
| E-01 | Landing Page | Como visitante deseo comprender la propuesta de CREDITOR para decidir si utilizo la aplicación. | Epic: se cumple cuando sus historias relacionadas satisfacen sus criterios. | — |
| US-001 | Conocer la propuesta | Como visitante deseo comprender qué resuelve CREDITOR para decidir si explorar el producto. | **Escenario 1: propuesta visible.** **Dado que** el visitante accede al Landing Page, **cuando** revisa la presentación del producto, **entonces** identifica el problema atendido, las capacidades y los segmentos objetivo.<br><br>**Escenario 2: navegación entre secciones.** **Dado que** el visitante se encuentra en el Landing Page, **cuando** elige una sección de contenido, **entonces** obtiene el contenido correspondiente a esa sección. | E-01 |
| US-002 | Contacto de demostración | Como visitante deseo enviar una consulta de demostración para conocer qué datos se me solicitan. | **Escenario 1: datos incompletos.** **Dado que** el visitante omite un dato obligatorio, **cuando** confirma la consulta, **entonces** el sistema señala el dato faltante y conserva los demás.<br><br>**Escenario 2: alcance transparente.** **Dado que** el visitante completa los datos válidos, **cuando** confirma la consulta, **entonces** el sistema informa que es una demostración y que no envía mensajes. | E-01 |
| US-003 | Consultar condiciones | Como visitante deseo leer los términos de servicio y de privacidad para conocer las condiciones de uso. | **Escenario 1: acceso a términos.** **Dado que** el visitante se encuentra en cualquier vista pública, **cuando** solicita los términos de servicio, **entonces** obtiene el documento vigente.<br><br>**Escenario 2: privacidad.** **Dado que** el visitante revisa las condiciones, **cuando** solicita la política de privacidad, **entonces** conoce qué datos se tratan y con qué límites. | E-01 |
| US-010 | Elegir idioma | Como visitante deseo consultar el contenido en inglés o español latinoamericano para comprenderlo en mi idioma. | **Escenario 1: idioma por defecto.** **Dado que** el visitante accede por primera vez al Landing Page, **cuando** revisa el contenido, **entonces** lo recibe en inglés (en_US).<br><br>**Escenario 2: cambio persistente.** **Dado que** el visitante elige español latinoamericano (es_419), **cuando** vuelve a acceder, **entonces** recibe el contenido en el idioma elegido. | E-01 |
| US-011 | Acceder a la aplicación según segmento | Como visitante del segmento dueño de mype o administrador deseo un llamado a la acción propio para llegar a la vista de la aplicación que corresponde a mi objetivo. | **Escenario 1: dueño de mype.** **Dado que** el visitante se identifica como dueño de mype, **cuando** activa su llamado a la acción, **entonces** llega a la consulta de obligaciones de la aplicación web.<br><br>**Escenario 2: administrador.** **Dado que** el visitante se identifica como administrador, **cuando** activa su llamado a la acción, **entonces** llega al registro de compras de la aplicación web. | E-01 |
| E-02 | Accounts Payable | Como dueño de mype deseo centralizar mis obligaciones con proveedores para priorizar pagos. | Epic: se cumple cuando sus historias relacionadas satisfacen sus criterios. | — |
| US-004 | Consultar obligaciones | Como dueño de mype deseo conocer saldos y vencimientos para priorizar pagos. | **Escenario 1: totales por moneda.** **Dado que** existen compras en PEN y USD, **cuando** el dueño consulta sus obligaciones, **entonces** obtiene saldos y totales separados por moneda.<br><br>**Escenario 2: filtros sin coincidencias.** **Dado que** los filtros excluyen todas las compras, **cuando** el dueño aplica la consulta, **entonces** el sistema informa que no hay coincidencias y conserva los filtros. | E-02 |
| US-005 | Registrar compra a crédito | Como administrador deseo registrar una compra a crédito para conservar la obligación. | **Escenario 1: compra válida.** **Dado que** el proveedor pertenece al negocio, **cuando** el administrador registra una compra de PEN 100.00 con fechas válidas, **entonces** el sistema conserva la compra con saldo PEN 100.00.<br><br>**Escenario 2: datos inválidos.** **Dado que** la fecha de vencimiento es anterior a la compra, **cuando** el administrador confirma el registro, **entonces** el sistema rechaza la operación y señala el dato por corregir. | E-02 |
| E-03 | Payments | Como administrador deseo registrar abonos para mantener el saldo de cada compra. | Epic: se cumple cuando sus historias relacionadas satisfacen sus criterios. | — |
| US-006 | Registrar abono | Como administrador deseo registrar abonos para reducir el saldo con trazabilidad. | **Escenario 1: abono parcial.** **Dado que** la compra tiene saldo PEN 100.00, **cuando** el administrador registra un abono de PEN 30.00, **entonces** el saldo es PEN 70.00 y el historial contiene el abono.<br><br>**Escenario 2: sobreabono.** **Dado que** la compra tiene saldo PEN 70.00, **cuando** el administrador registra un abono de PEN 71.00, **entonces** el sistema rechaza la operación y el saldo no cambia. | E-03 |
| US-007 | Revisar historial de abonos | Como dueño de mype deseo revisar los movimientos de una compra para verificar cuánto falta pagar. | **Escenario 1: composición del saldo.** **Dado que** la compra tiene dos abonos, **cuando** el dueño consulta el detalle, **entonces** obtiene total, cada abono con fecha e importe y el saldo resultante.<br><br>**Escenario 2: negocio ajeno.** **Dado que** la compra pertenece a otro negocio, **cuando** el usuario solicita el detalle, **entonces** el sistema no entrega la información. | E-03 |
| E-04 | Reporting | Como administrador deseo obtener información filtrada para preparar la revisión contable. | Epic: se cumple cuando sus historias relacionadas satisfacen sus criterios. | — |
| US-008 | Exportar obligaciones filtradas | Como administrador deseo exportar las obligaciones filtradas para preparar la revisión contable. | **Escenario 1: misma selección.** **Dado que** el administrador aplica proveedor, moneda, estado y rango de vencimiento, **cuando** exporta la información, **entonces** el archivo CSV contiene solo esa selección.<br><br>**Escenario 2: criterios sin aplicar.** **Dado que** el administrador modifica un criterio y no lo aplica, **cuando** solicita la exportación, **entonces** el sistema no genera el archivo. | E-04 |
| E-05 | Loans | Como dueño de mype deseo consultar préstamos y cuotas pactadas para anticipar compromisos. | Epic: se cumple cuando sus historias relacionadas satisfacen sus criterios. | — |
| US-009 | Consultar préstamos y cuotas | Como dueño de mype deseo registrar y consultar préstamos con sus cuotas pactadas para anticipar compromisos. | **Escenario 1: cronograma conservado.** **Dado que** el dueño registra un préstamo con primera cuota el 31 de enero, **cuando** consulta el acuerdo, **entonces** las cuotas conservan importes y fechas, usando el último día válido de febrero.<br><br>**Escenario 2: permiso de solo lectura.** **Dado que** el usuario tiene rol Viewer, **cuando** intenta registrar un préstamo, **entonces** el sistema rechaza la operación. | E-05 |
| E-06 | Service Integration | Como Developer deseo contratos de servicio documentados para integrar las aplicaciones. | Epic: se cumple cuando sus historias relacionadas satisfacen sus criterios. | — |
| TS-001 | API de proveedores y compras | Como Developer deseo operaciones de proveedores y compras para integrar el frontend. | **Escenario 1: listado autorizado.** **Dado que** la solicitud incluye un token válido, **cuando** envía GET /api/v1/purchases, **entonces** responde 200 con resultados paginados del negocio.<br><br>**Escenario 2: solicitud inválida.** **Dado que** el cuerpo incumple las reglas de importe o fechas, **cuando** envía POST /api/v1/purchases, **entonces** responde 400 o 422 con el detalle y no persiste datos. | E-06 |
| TS-002 | API de abonos | Como Developer deseo registrar abonos por API para actualizar obligaciones de forma atómica. | **Escenario 1: abono creado.** **Dado que** la compra tiene saldo suficiente, **cuando** envía POST /api/v1/purchases/{id}/payments, **entonces** responde 201 y el saldo refleja el abono.<br><br>**Escenario 2: concurrencia.** **Dado que** el saldo es PEN 100.00, **cuando** dos solicitudes envían PEN 70.00 a la vez, **entonces** como máximo una es aceptada y el saldo es consistente. | E-06 |
| TS-003 | Contrato OpenAPI | Como Developer deseo un contrato OpenAPI para conocer solicitudes y respuestas. | **Escenario 1: documento disponible.** **Dado que** el servicio está en ejecución, **cuando** solicita /swagger/v1/swagger.json, **entonces** responde 200 con rutas, parámetros y esquemas.<br><br>**Escenario 2: documentación navegable.** **Dado que** el contrato está disponible, **cuando** accede a /scalar/v1, **entonces** puede revisar las operaciones y sus respuestas. | E-06 |
| TS-004 | API de identidad | Como Developer deseo operaciones de registro e inicio de sesión para autenticar las solicitudes. | **Escenario 1: inicio de sesión.** **Dado que** las credenciales son válidas, **cuando** envía POST /api/v1/auth/login, **entonces** responde 200 con un token de acceso.<br><br>**Escenario 2: sin autorización.** **Dado que** la solicitud no incluye token, **cuando** envía GET /api/v1/auth/me, **entonces** responde 401. | E-06 |
| TS-005 | API de préstamos | Como Developer deseo operaciones de préstamos para integrar el cronograma pactado. | **Escenario 1: préstamo creado.** **Dado que** el rol es Owner o FinanceAdmin, **cuando** envía POST /api/v1/loans con cuotas válidas, **entonces** responde 201 con el cronograma.<br><br>**Escenario 2: cuotas inválidas.** **Dado que** la suma de cuotas es menor que el principal, **cuando** envía POST /api/v1/loans, **entonces** responde un error de validación y no crea el préstamo. | E-06 |
| TS-006 | Cotización referencial externa | Como Developer deseo consultar la cotización de BCRPData/SBS para ofrecer una referencia con su fuente. | **Escenario 1: proveedor disponible.** **Dado que** el proveedor externo responde, **cuando** envía GET /api/v1/exchange-rates/reference, **entonces** responde 200 con valor, fuente y fecha de observación.<br><br>**Escenario 2: proveedor no disponible.** **Dado que** el proveedor externo no responde, **cuando** envía la misma solicitud, **entonces** responde un error y no inventa una tasa. | E-06 |
| E-07 | Identity and Access | Como dueño de mype deseo que solo las personas autorizadas accedan a la información de mi negocio. | Epic: se cumple cuando sus historias relacionadas satisfacen sus criterios. | — |
| US-012 | Registrar negocio e iniciar sesión | Como dueño de mype deseo registrar mi negocio e iniciar sesión para proteger mi información. | **Escenario 1: registro válido.** **Dado que** los datos del negocio no están registrados, **cuando** el dueño completa el registro, **entonces** el sistema crea el negocio con un usuario Owner.<br><br>**Escenario 2: credenciales inválidas.** **Dado que** existe un usuario registrado, **cuando** intenta iniciar sesión con una contraseña incorrecta, **entonces** el sistema niega el acceso sin revelar cuál dato es incorrecto. | E-07 |

### 3.1.1 Epics y To-Be Scenario Mapping

| Epic | Objetivo | Historias y contexto ejecutable |
|---|---|---|
| E-01 Landing | Comprender propuesta, condiciones y contacto demo. | US-001–003, US-010–011; repositorio landing independiente. |
| E-02 Accounts Payable | Registrar proveedores/compras y consultar obligaciones. | US-004–005; Supplier y Purchase. |
| E-03 Payments | Registrar abonos y reconstruir saldo. | US-006–007; Payment dentro del agregado Purchase. |
| E-04 Reporting | Exportar la misma selección revisada en pantalla. | US-008; consultas de Accounts Payable y adaptador HTTP. |
| E-05 Loans | Conservar principal y compromisos mensuales pactados. | US-009; Loan y LoanInstallment. |
| E-06 Service Integration | Autenticación, persistencia, contratos y servicio externo. | TS-001–006; Identity, EF Core, Scalar y BCRPData. |
| E-07 Identity and Access | Registrar el negocio y controlar el acceso. | US-012; Identity y roles. |
| Treasury, extensión AV2 | Distinguir saldo de caja y propiedad económica. | Cuentas, movimientos, proyectos y asignaciones. No redefine US-006 como transferencia. |

### 3.1.2 Reglas observables del incremento AV2

| ID | Regla | Implementación y límite |
|---|---|---|
| R-01 | Pertenencia | BusinessId sale del principal JWT; FK compuestas y consultas por negocio. Referencias ajenas devuelven 404 o validación sin acceso al dato. |
| R-02 | Importe | 0.01–9,999,999.99, hasta dos decimales. Purchase/Payment usan decimal; Treasury/Loans persisten centavos enteros. |
| R-03 | Moneda | PEN/USD; cada transacción conserva moneda y los resúmenes no las suman entre sí. |
| R-04 | Compra | Referencia 2–80, descripción 3–200, unicidad de referencia normalizada por proveedor. |
| R-05 | Fechas | Compra desde 2000-01-01 hasta hoy de negocio; vencimiento no anterior, hasta 2100-12-31. Calendario America/Lima. |
| R-06 | Archivos | PDF/PNG/JPEG hasta 2 MiB; metadatos en BD y contenido en almacenamiento privado. La descarga exige acceso a la compra/abono. |
| R-07 | Abono | Positivo, moneda de compra y no mayor al saldo; cada abono nuevo se inserta explícitamente. |
| R-08 | Fecha de abono | No anterior a compra ni futura; nota opcional hasta 200 caracteres. |
| R-09 | Saldo/concurrencia | Amount − suma Payments.Amount. Guardar nuevo Payment y versión Purchase en una transacción; conflicto concurrente no deja abonos parciales. |
| R-10 | Fallos | Error HTTP no se presenta como guardado; consulta fallida se distingue de lista vacía. |
| R-11 | Reporte | Lista, summary y export usan filtros iguales. Exportar no altera saldos; CSV conserva moneda y protege texto interpretable como fórmula. |
| R-12 | Préstamo | Nombre 2–120, principal positivo, 1–60 importes de cuota positivos, suma al menos igual al principal; tasa anual opcional 0–100 con hasta dos decimales. |
| R-13 | Cronograma | Cada vencimiento es firstDueOn.AddMonths(n), anclado a la primera fecha. Próximo vencimiento = primera fecha desde hoy; no significa cuota impaga ni pagada. |
| R-14 | Permisos | Owner administra usuarios. Owner/FinanceAdmin registran operaciones. Viewer consulta; ocultar botones complementa la autorización del servidor. |

Los comandos ejecutados y sus resultados se registran en [evidencia AV2](../docs/av2/estado-implementacion.md). Las pruebas automáticas no sustituyen la aceptación del equipo ni las entrevistas de validación.

## 3.2 Impact Mapping

El Impact Map relaciona los objetivos de negocio con las personas que ayudan a lograrlos (Rosa, S1; Diego, S2; y el visitante), el cambio de comportamiento esperado, el entregable digital y las historias que lo producen.

### 3.2.1 Objetivos SMART propuestos

Las metas son objetivos propuestos, no resultados. El plazo se cuenta desde la publicación de la aplicación web.

| ID | Business Goal (SMART) |
|---|---|
| BG-01 | Lograr que 20 mypes registren al menos una compra a crédito en la aplicación dentro de los 6 meses posteriores a su publicación. |
| BG-02 | Lograr que 12 de esas 20 mypes revisen saldos y vencimientos al menos una vez por semana durante 4 semanas consecutivas, dentro de los 8 meses posteriores a la publicación. |
| BG-03 | Lograr que 4 de 5 participantes de un piloto moderado localicen saldo y vencimiento de una compra sin ayuda en un máximo de 2 minutos antes del cierre del piloto de 30 días. |

| Business Goal | Actor / Persona | Impact | Deliverable | User Stories |
|---|---|---|---|---|
| BG-01 | Visitante | Comprende el alcance y llega a la aplicación. | Landing Page con llamados a la acción por segmento. | Como visitante deseo comprender qué resuelve CREDITOR para decidir si explorar el producto (US-001). Como visitante de un segmento deseo un llamado a la acción propio para llegar a la vista que corresponde a mi objetivo (US-011). |
| BG-01 | Diego (S2) | Registra las compras a crédito apenas ocurren. | Registro de proveedores y compras. | Como administrador deseo registrar una compra a crédito para conservar la obligación (US-005). |
| BG-02 | Rosa (S1) | Revisa cada semana sus compromisos antes de decidir pagos. | Panel de obligaciones y cronograma. | Como dueño de mype deseo conocer saldos y vencimientos para priorizar pagos (US-004). Como dueño de mype deseo consultar préstamos y cuotas para anticipar compromisos (US-009). |
| BG-02 | Diego (S2) | Mantiene actualizados los abonos y comparte la revisión contable. | Historial de abonos y exportación filtrada. | Como administrador deseo registrar abonos para reducir el saldo con trazabilidad (US-006). Como administrador deseo exportar las obligaciones filtradas para preparar la revisión contable (US-008). |
| BG-03 | Rosa (S1) | Explica el saldo de una compra sin recurrir a otras fuentes. | Detalle de compra con historial. | Como dueño de mype deseo revisar los movimientos de una compra para verificar cuánto falta pagar (US-007). |

![Impact Map local de CREDITOR](../assets/research/tb1/impact-map-local.svg)

[Fuente editable del Impact Map](../assets/research/tb1/impact-map-local.mmd). El diagrama conserva la versión local de TB1; la tabla anterior es la versión vigente. **Pendiente del equipo:** elaborar el Impact Map en UXPressia e insertar su captura.

## 3.3 Product Backlog

El orden responde al valor para el negocio: primero la comprensión de la propuesta y el núcleo de cuentas por pagar; la autenticación y las historias técnicas se ordenan después. Las historias del Landing Page se atienden desde el Sprint 1. Los Story Points usan la escala 1, 2, 3, 5 y 8 y no equivalen a horas.

| # Orden | User Story Id | Título | Descripción | Story Points | Sprint |
|---:|---|---|---|---:|---|
| 1 | US-001 | Conocer la propuesta | Como visitante deseo comprender qué resuelve CREDITOR para decidir si explorar el producto. | 3 | Sprint 1 |
| 2 | US-004 | Consultar obligaciones | Como dueño de mype deseo conocer saldos y vencimientos para priorizar pagos. | 8 | Sprint 2 |
| 3 | US-005 | Registrar compra a crédito | Como administrador deseo registrar una compra a crédito para conservar la obligación. | 8 | Sprint 2 |
| 4 | US-006 | Registrar abono | Como administrador deseo registrar abonos para reducir el saldo con trazabilidad. | 5 | Sprint 2 |
| 5 | US-007 | Revisar historial de abonos | Como dueño de mype deseo revisar los movimientos de una compra para verificar cuánto falta pagar. | 5 | Sprint 2 |
| 6 | US-011 | Acceder a la aplicación según segmento | Como visitante del segmento dueño de mype o administrador deseo un llamado a la acción propio para llegar a la vista de la aplicación que corresponde a mi objetivo. | 2 | Sprint 4 |
| 7 | US-008 | Exportar obligaciones filtradas | Como administrador deseo exportar las obligaciones filtradas para preparar la revisión contable. | 5 | Sprint 3 |
| 8 | US-010 | Elegir idioma | Como visitante deseo consultar el contenido en inglés o español latinoamericano para comprenderlo en mi idioma. | 2 | Sprint 1 |
| 9 | US-002 | Contacto de demostración | Como visitante deseo enviar una consulta de demostración para conocer qué datos se me solicitan. | 5 | Sprint 1 |
| 10 | US-009 | Consultar préstamos y cuotas | Como dueño de mype deseo registrar y consultar préstamos con sus cuotas pactadas para anticipar compromisos. | 8 | Sprint 3 |
| 11 | TS-001 | API de proveedores y compras | Como Developer deseo operaciones de proveedores y compras para integrar el frontend. | 8 | Sprint 3 |
| 12 | TS-002 | API de abonos | Como Developer deseo registrar abonos por API para actualizar obligaciones de forma atómica. | 8 | Sprint 3 |
| 13 | US-012 | Registrar negocio e iniciar sesión | Como dueño de mype deseo registrar mi negocio e iniciar sesión para proteger mi información. | 5 | Sprint 3 |
| 14 | TS-004 | API de identidad | Como Developer deseo operaciones de registro e inicio de sesión para autenticar las solicitudes. | 5 | Sprint 3 |
| 15 | TS-005 | API de préstamos | Como Developer deseo operaciones de préstamos para integrar el cronograma pactado. | 5 | Sprint 3 |
| 16 | US-003 | Consultar condiciones | Como visitante deseo leer los términos de servicio y de privacidad para conocer las condiciones de uso. | 2 | Sprint 1 |
| 17 | TS-003 | Contrato OpenAPI | Como Developer deseo un contrato OpenAPI para conocer solicitudes y respuestas. | 3 | Sprint 3 |
| 18 | TS-006 | Cotización referencial externa | Como Developer deseo consultar la cotización de BCRPData/SBS para ofrecer una referencia con su fuente. | 3 | Sprint 3 |

Total: **90 SP** (Sprint 1: 12; Sprint 2: 26; Sprint 3: 50; Sprint 4: 2 SP nuevos). El Sprint 4 retoma además la publicación y validación de historias ya implementadas, según su [Sprint Backlog](../README.md#5243-sprint-backlog-4). Las estimaciones de las historias incorporadas en TB2 requieren confirmación del equipo y el estado de aceptación de cada historia se registra en su sprint.

**Pendiente del equipo:** crear el Product Backlog en Trello, Jira o YouTrack con este orden e insertar la captura y la URL pública del tablero.
