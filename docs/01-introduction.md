> Vista sincronizada del [informe canónico](../README.md), Para editar contenido, modificar README y ejecutar `python tools/report/sync_chapters.py`.

# Capítulo I: Introducción

## 1.1 Startup Profile

### 1.1.1 Descripción de la startup

CREDITOR es una propuesta de plataforma web para mypes que necesitan organizar sus compras a crédito, cuentas por pagar, abonos parciales, comprobantes y préstamos. Busca reunir en un mismo espacio la información que normalmente se distribuye entre cuadernos, hojas de cálculo, mensajes y archivos, para facilitar la consulta de saldos y vencimientos.

La propuesta contempla un panel de deuda consolidada, registro de compras con proveedor, moneda, fecha límite y comprobante; registro de abonos con voucher; seguimiento de préstamos; y reportes filtrables.

**Misión.** Desarrollar una herramienta clara y accesible que ayude a las mypes a mantener un control transparente de sus obligaciones financieras.

**Visión.** Ser una alternativa de apoyo para la gestión diaria de cuentas por pagar de las mypes de la región.

### 1.1.2 Perfiles de integrantes del equipo

El equipo de la startup CREDITOR está formado por tres estudiantes de Ingeniería de Software.

| Integrante | Código | Perfil, conocimientos y habilidades | Fotografía |
|---|---|---|---|
| Juan Manuel Santos Torres | u20221a371 | Estudiante de Ingeniería de Software. Conoce HTML, CSS, JavaScript, Vue y Git. Aporta visión de producto a partir de su experiencia con negocios comerciales, comunicación con usuarios, planificación de sprints y documentación. |<img src="../assets/research/foto-juan.jpeg" alt="Juan Manuel Santos Torres, integrante" width="150">|
| Sebastián Gutarra Velapatiño | u20241a314 | Estudiante de Ingeniería de Software. Conoce diseño de interfaces en Figma, HTML, CSS, JavaScript y Vue. Aporta identidad visual, wireframes, diseño adaptable, accesibilidad y atención al detalle. | <img src="../assets/research/20240110_181602.jpg" alt="Sebastián perfil de integrante" width="150"> |
| Miguel Angel Egocheaga Suyo | u202215188 | Estudiante de Ingeniería de Software. Conoce C#, ASP.NET Core, Entity Framework Core, bases de datos relacionales, Vue y GitFlow. Aporta arquitectura de software, integración, pruebas y resolución de problemas. | <img src="../assets/research/foto-miguel.jpg" alt="Miguel Angel Egocheaga Suyo, integrante" width="150"> |

## 1.2 Solution Profile

### 1.2.1 Antecedentes y problemática

Las mypes comerciales compran bienes a proveedores y reciben préstamos para operar. La información de esas obligaciones suele repartirse entre cuadernos, hojas de cálculo, mensajes y documentos, lo que dificulta conocer el saldo vigente y recuperar comprobantes. CREDITOR aborda la gestión de **cuentas por pagar del negocio**.

#### Análisis 5W2H

| Pregunta | Descripción |
|---|---|
| **What** | Dificultad para reconstruir compras a crédito, abonos y obligaciones pendientes. |
| **When** | Al registrar una compra, pagar parcialmente, revisar vencimientos o conciliar con el proveedor. |
| **Where** | Administración cotidiana de mypes comerciales peruanas. |
| **Who** | Dueños de negocio (S1) y administradores o encargados de finanzas (S2). |
| **Why** | La dispersión de fuentes aumenta el esfuerzo para conocer lo que se debe y respaldarlo. |
| **How** | Mediante una aplicación web que une proveedor, compra, abonos, comprobantes, saldo y vencimiento. |
| **How much** | El impacto se medirá en un piloto de 30 días con cinco negocios: tiempo y éxito al localizar saldo y vencimiento. |

**Puntos que resuelve la solución:** registrar compras a crédito y abonos, consultar saldos y vencimientos por moneda, conservar comprobantes, exportar obligaciones y consultar préstamos con cuotas pactadas.

**Objetivo:** conservar la relación proveedor–compra–abono y revisar obligaciones por moneda.

**Restricciones:** no suma PEN y USD como una sola moneda, no procesa transferencias bancarias y no sustituye la contabilidad ni la asesoría financiera.

### 1.2.2 Lean UX Process

#### 1.2.2.1 Lean UX Problem Statement

El estado actual de la gestión de obligaciones en mypes comerciales se ha enfocado principalmente en dueños y administradores que reparten la información entre registros contables, hojas de cálculo, mensajes y comprobantes, lo que dificulta reconstruir una compra, sus pagos y su saldo.

Lo que los productos y servicios existentes no logran abordar es una experiencia acotada a esa reconstrucción rápida, con el vocabulario y las condiciones de operación de estos negocios.

Nuestro producto, CREDITOR, abordará esta brecha con un recorrido continuo de cuentas por pagar: proveedor, compra, comprobante, abonos, saldo y vencimiento por moneda.

Nuestro enfoque inicial serán los dueños que revisan obligaciones (S1) y los administradores que registran o concilian operaciones (S2).

Sabremos que tenemos éxito cuando, en un piloto de 30 días con cinco negocios, al menos cuatro localicen saldo y vencimiento sin ayuda y al menos tres realicen una revisión semanal durante tres semanas.

#### 1.2.2.2 Lean UX Assumptions

Los IDs permiten rastrear las creencias hasta hipótesis, preguntas e historias.

| Tipo | ID | Creencia |
|---|---|---|
| Business Assumption | B-01 | Un alcance centrado en cuentas por pagar puede aportar valor aunque existan suites contables más amplias. |
| Business Assumption | B-02 | Un eventual modelo de suscripción debe cubrir soporte, almacenamiento seguro y operación; con un precio validado con los usuarios. |
| Business Assumption | B-03 | Un piloto con pocas compras puede reducir el esfuerzo inicial de adopción; no se exige migrar toda la contabilidad. |
| Business Outcome Assumption | BO-01 | Una consulta de obligaciones clara podría favorecer una revisión semanal recurrente. |
| Business Outcome Assumption | BO-02 | La trazabilidad compra–abono–comprobante podría favorecer que el negocio conserve sus registros en una sola herramienta. |
| Business Outcome Assumption | BO-03 | Los reportes y préstamos podrían contribuir a la continuidad de uso únicamente si aparecen como necesidades relevantes en la investigación. |
| User Assumption | U-01 | S1 interviene en decisiones de compra, endeudamiento o priorización de pagos. |
| User Assumption | U-02 | S2 interviene en el registro, ejecución o conciliación de operaciones. |
| User Assumption | U-03 | Una persona puede realizar ambas responsabilidades; los segmentos no representan poblaciones demográficas mutuamente excluyentes. |
| User Outcome & Benefit Assumption | UB-01 | Los usuarios quieren conocer el saldo y el vencimiento sin reconstruir información en varias fuentes. |
| User Outcome & Benefit Assumption | UB-02 | El registro de campos mínimos y comprobantes podría facilitar una compra rastreable. |
| User Outcome & Benefit Assumption | UB-03 | Un historial de abonos podría facilitar la verificación del saldo. |
| User Outcome & Benefit Assumption | UB-04 | Cuando se usan préstamos, un cronograma podría aclarar próximos compromisos. |
| User Outcome & Benefit Assumption | UB-05 | Cuando se preparan revisiones contables, filtros y exportación podrían reducir búsquedas repetidas. |
| Feature Assumption | F-01 | Un dashboard con saldos separados por PEN/USD y vencimientos facilitaría revisar obligaciones. |
| Feature Assumption | F-02 | Un formulario de compra con proveedor, importe, moneda, vencimiento y comprobante facilitaría conservar la obligación. |
| Feature Assumption | F-03 | Un historial de abonos con fecha, importe y voucher permitiría reconstruir el saldo. |
| Feature Assumption | F-04 | Un módulo de préstamos con frecuencia y cronograma permitiría consultar otras obligaciones cuando el segmento las utilice. |
| Feature Assumption | F-05 | Un reporte filtrable por fecha, proveedor y moneda facilitaría preparar una revisión. |

#### 1.2.2.3 Lean UX Hypothesis Statements

| ID | Hipótesis | Supuestos e historias |
|---|---|---|
| **H-01** | Creemos que lograremos una revisión recurrente de obligaciones si Rosa (S1) y Diego (S2) obtienen visibilidad de saldos y vencimientos con un dashboard por moneda. | BO-01, UB-01, F-01; US-004 |
| **H-02** | Creemos que lograremos registros más completos si Diego (S2) obtiene trazabilidad de la compra con un formulario estructurado y un comprobante asociado. | BO-02, UB-02, F-02; US-005 |
| **H-03** | Creemos que lograremos una verificación más sencilla del saldo si Rosa (S1) y Diego (S2) obtienen la secuencia de movimientos con un historial de abonos y vouchers. | BO-02, UB-03, F-03; US-006, US-007 |
| **H-04** | Creemos que lograremos continuidad de uso si Rosa (S1) obtiene claridad de próximos compromisos con un cronograma de cuotas. | BO-03, UB-04, F-04; US-009 |
| **H-05** | Creemos que lograremos continuidad de uso si Diego (S2) obtiene información seleccionada con reportes filtrados y exportables. | BO-03, UB-05, F-05; US-008 |

#### 1.2.2.4 Lean UX Canvas

El Canvas relaciona el problema, los segmentos, los beneficios, las hipótesis y los experimentos.

![Lean UX Canvas de CREDITOR](../assets/research/tb1/lean-ux-canvas-local.svg)

## 1.3 Segmentos objetivo

Los segmentos se distinguen por sus responsabilidades en las compras y pagos del negocio.

| Segmento | Perfil operativo y demográfico de inclusión | Necesidad | Criterio verificable |
|---|---|---|---|
| **S1. Dueños de mypes comerciales** | Persona adulta que dirige un negocio comercial y decide o supervisa compras, endeudamiento o pagos. Negocio ubicado en el Perú. | Consultar obligaciones y decidir qué revisar o autorizar. | Participó en una compra a crédito, pago a proveedor o préstamo del negocio durante los últimos tres meses. |
| **S2. Administradores o encargados de finanzas** | Persona adulta que registra compras, prepara pagos, concilia saldos o conserva comprobantes en una mype. Negocio ubicado en el Perú. | Registrar operaciones, recuperar comprobantes y preparar información financiera. | Realizó una tarea directa de registro, pago o conciliación durante los últimos tres meses. |

### Contexto estadístico

El informe **Las Mipyme en cifras 2024** de PRODUCE/OGEIEE (Cuadro A1, fuente SUNAT–RUC 2024) registra **2 331 173 Mipyme formales** de un total de **2 346 592 empresas formales** en el Perú. El universo incluye micro, pequeñas y medianas empresas y contextualiza la selección de negocios pequeños. [Publicación oficial](https://www.producempresarial.pe/las-mipyme-en-cifras-2024/) e [informe](https://www.producempresarial.pe/wp-content/uploads/2025/11/La-Mipyme-en-Cifras-2024_.pdf).

| Segmento | Tarea principal | Funcionalidad |
|---|---|---|
| S1 | Revisar obligaciones y decidir prioridades. | Dashboard, historial y cronograma. |
| S2 | Registrar y verificar operaciones. | Compra, abono y reportes filtrados. |
