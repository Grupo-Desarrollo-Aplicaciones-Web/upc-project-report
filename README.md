<div align="center">
    <img width="120" alt="Universidad Peruana de Ciencias Aplicadas" src="https://upload.wikimedia.org/wikipedia/commons/f/fc/UPC_logo_transparente.png"><br>
</div>
<h3 align="center"> Universidad Peruana de Ciencias Aplicadas </h3>

<h3 align="center">Carrera de  Ingeniería de Software </h3>

<h3 align="center">1ASI0730 </h3>
<h3 align="center">Aplicaciones Web</h3>
<h3 align="center"> NRC </h3>
<h3 align="center"> 16127 </h3>

<h3 align="center">Informe del Trabajo Final</h3>


<h3 align="center"> Docente</h3>
<h3 align="center">Villafuerte Bazan, Oscar Ivan  </h3>


<h3 align="center"> Startup </h3>
<h3 align="center"> CREDITOR</h3>

<h3 align="center"> Producto</h3>
<h3 align="center"> CREDITOR </h3>

<h3 align="center"> Integrantes </h3>

| Code | Member |
| :---: | :--- |
| u20221a371 | Santos Torres, Juan Manuel |
| u202215188 | Egocheaga Suyo, Miguel Angel |
| u20241a314 | Gutarra Velapatiño, Sebastián |

<h3 align="center">Periodo 202620</h3>
<h3 align="center">Noviembre de 2026</h3>

<div style="page-break-after: always;"></div>

## Registro de Versiones del Informe

| Versión | Fecha | Autor | Descripción de modificación |
|---|---|---|---|
| 0.1 | 01/09/2026 | Miguel Angel Egocheaga Suyo | Creación de la estructura inicial del informe. |
| 0.2 | 08/09/2026 | Juan Manuel Santos Torres | Desarrollo del Startup Profile, problemática, Lean UX y segmentos objetivo. |
| 0.3 | 09/09/2026 al 15/09/2026 | Sebastián Gutarra Velapatiño | Desarrollo de Style Guidelines, recursos de branding, wireframes y mock-ups del capítulo IV. |
| 0.4 | 10/09/2026 al 16/09/2026 | Miguel Angel Egocheaga Suyo | Análisis competitivo, diseño de entrevistas, requisitos, backlog y organización de artefactos de AV1. |
| 0.5 | 16/09/2026 al 18/09/2026 | Juan Manuel Santos Torres | Planificación del Sprint 1, criterios de aceptación, protocolo de validación e inspección heurística. |
| 0.6 | 17/09/2026 al 18/09/2026 | Sebastián Gutarra Velapatiño | Actualización de entrevistas, incorporación del wireframe y mock-up web, e integración de imágenes de User Personas. |
| 0.7 | 18/09/2026 | Miguel Angel Egocheaga Suyo | Diagramas de información, User Flows, C4, clases y base de datos, junto con el esquema SQL y el control de AV1. |
| 0.8 | 18/09/2026 | Miguel Angel Egocheaga Suyo | Consolidación del informe AV1. |
| 0.9 | 03/10/2026 | Miguel Angel Egocheaga Suyo | Correcciones de investigación, requisitos, diseño y arquitectura; Sprint 2 (TB1). |
| 0.10 | 04/10/2026 | Sebastián Gutarra Velapatiño y Juan Manuel Santos Torres | Captura de prototipo y ampliación de la documentación del Sprint 2. |
| 0.11 | 02/11/2026 | Miguel Angel Egocheaga Suyo | Unificación del informe y evidencia de compra a crédito. |
| 0.12 | 13/11/2026 | Miguel Angel Egocheaga Suyo | Sprint 3: abonos, filtros, préstamos, MySQL y documentación de servicios (AV2). |
| 0.13 | 13/11/2026 | Juan Manuel Santos Torres | Sección Student Outcome 5 y consolidación en `main`. |
| 1.0 | 29/11/2026 | Juan Manuel Santos Torres | Requisitos, artefactos UX, diseño, configuración, Sprint 4, validación, conclusiones y anexos (TB2). |

## Project Report Collaboration Insights

Repositorio del informe: [https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/upc-project-report). El informe se elabora en Markdown, con GitFlow y Conventional Commits.

| Entrega | Desarrollo de las actividades |
|---|---|
| AV1 | Estructura inicial, startup, Lean UX, diseño visual, requisitos, arquitectura y planificación del Sprint 1, con aportes de los tres integrantes. |
| TB1 | Correcciones de investigación, requisitos y modelos, documentación del Sprint 2 y prototipo. |
| AV2 | Alineación del informe con la aplicación conectada, evidencia del Sprint 3 y Student Outcome. |
| TB2 | Artefactos de UX y diseño, Sprint 4, validación, conclusiones y anexos. |

![GitHub Contributors del repositorio del informe](assets/evidence/2026-11-29/github/report-contributors.png)

![GitHub: commits de Juan Manuel Santos Torres](assets/evidence/2026-11-29/github/report-commits-juan.png)

![GitHub: commits de Miguel Angel Egocheaga Suyo](assets/evidence/2026-11-29/github/report-commits-miguel.png)

![GitHub: commits de Sebastián Gutarra Velapatiño](assets/evidence/2026-11-29/github/report-commits-sebastian.png)

![Commits por integrante y mes](assets/tb2/commits-by-member.png)

## Tabla de Contenidos

<!-- REPORT_TOC_START -->

  - [Registro de Versiones del Informe](#registro-de-versiones-del-informe)
  - [Project Report Collaboration Insights](#project-report-collaboration-insights)
- [Student Outcome 5](#student-outcome-5)
- [Capítulo I: Introducción](#capítulo-i-introducción)
  - [1.1 Startup Profile](#11-startup-profile)
    - [1.1.1 Descripción de la startup](#111-descripción-de-la-startup)
    - [1.1.2 Perfiles de integrantes del equipo](#112-perfiles-de-integrantes-del-equipo)
  - [1.2 Solution Profile](#12-solution-profile)
    - [1.2.1 Antecedentes y problemática](#121-antecedentes-y-problemática)
      - [Análisis 5W2H](#análisis-5w2h)
    - [1.2.2 Lean UX Process](#122-lean-ux-process)
      - [1.2.2.1 Lean UX Problem Statement](#1221-lean-ux-problem-statement)
      - [1.2.2.2 Lean UX Assumptions](#1222-lean-ux-assumptions)
      - [1.2.2.3 Lean UX Hypothesis Statements](#1223-lean-ux-hypothesis-statements)
      - [1.2.2.4 Lean UX Canvas](#1224-lean-ux-canvas)
  - [1.3 Segmentos objetivo](#13-segmentos-objetivo)
    - [Contexto estadístico](#contexto-estadístico)
- [Capítulo II: Requirements Elicitation & Analysis](#capítulo-ii-requirements-elicitation--analysis)
  - [2.1 Competidores](#21-competidores)
    - [2.1.1 Análisis competitivo](#211-análisis-competitivo)
      - [Competitive Analysis Landscape](#competitive-analysis-landscape)
      - [Perfil de marketing y de producto](#perfil-de-marketing-y-de-producto)
      - [Análisis SWOT](#análisis-swot)
      - [Fuentes del análisis](#fuentes-del-análisis)
    - [2.1.2 Estrategias y tácticas frente a competidores](#212-estrategias-y-tácticas-frente-a-competidores)
  - [2.2 Entrevistas](#22-entrevistas)
    - [2.2.1 Diseño de entrevistas](#221-diseño-de-entrevistas)
      - [Objetivo general](#objetivo-general)
      - [Objetivos específicos](#objetivos-específicos)
      - [Segmentos y selección de participantes](#segmentos-y-selección-de-participantes)
      - [Modalidad y procedimiento](#modalidad-y-procedimiento)
      - [Presentación y consentimiento](#presentación-y-consentimiento)
      - [Guion común](#guion-común)
      - [Preguntas para S1: dueños de negocios](#preguntas-para-s1-dueños-de-negocios)
      - [Preguntas para S2: administradores o encargados de finanzas](#preguntas-para-s2-administradores-o-encargados-de-finanzas)
      - [Cierre y exploración de la propuesta](#cierre-y-exploración-de-la-propuesta)
    - [2.2.2 Registro de entrevistas](#222-registro-de-entrevistas)
    - [2.2.3 Análisis de entrevistas](#223-análisis-de-entrevistas)
  - [2.3 Needfinding](#23-needfinding)
    - [2.3.1 User Personas](#231-user-personas)
    - [2.3.2 User Task Matrix](#232-user-task-matrix)
    - [2.3.3 User Journey Mapping](#233-user-journey-mapping)
    - [2.3.4 Empathy Mapping](#234-empathy-mapping)
    - [2.3.5 As-Is Scenario Mapping](#235-as-is-scenario-mapping)
  - [2.4 Big Picture Event Storming](#24-big-picture-event-storming)
  - [2.5 Ubiquitous Language](#25-ubiquitous-language)
- [Capítulo III: Requirements Specification](#capítulo-iii-requirements-specification)
  - [3.1 User Stories](#31-user-stories)
    - [3.1.1 Epics y To-Be Scenario Mapping](#311-epics-y-to-be-scenario-mapping)
    - [3.1.2 Reglas de negocio](#312-reglas-de-negocio)
  - [3.2 Impact Mapping](#32-impact-mapping)
    - [3.2.1 Objetivos SMART](#321-objetivos-smart)
  - [3.3 Product Backlog](#33-product-backlog)
- [Capítulo IV: Product Design](#capítulo-iv-product-design)
  - [4.1 Style Guidelines](#41-style-guidelines)
    - [4.1.1 General Style Guidelines](#411-general-style-guidelines)
    - [4.1.2 Web Style Guidelines](#412-web-style-guidelines)
  - [4.2 Information Architecture](#42-information-architecture)
    - [4.2.1 Organization Systems](#421-organization-systems)
    - [4.2.2 Labeling Systems](#422-labeling-systems)
    - [4.2.3 SEO Tags and Meta Tags](#423-seo-tags-and-meta-tags)
    - [4.2.4 Searching Systems](#424-searching-systems)
    - [4.2.5 Navigation Systems](#425-navigation-systems)
  - [4.3 Landing Page UI Design](#43-landing-page-ui-design)
    - [4.3.1 Landing Page Wireframes](#431-landing-page-wireframes)
    - [4.3.2 Landing Page Mock-ups](#432-landing-page-mock-ups)
  - [4.4 Web Applications UX/UI Design](#44-web-applications-uxui-design)
    - [4.4.1 Web Application Wireframes](#441-web-application-wireframes)
    - [4.4.2 Web Application Wireflow Diagrams](#442-web-application-wireflow-diagrams)
    - [4.4.3 Web Application Mock-ups](#443-web-application-mock-ups)
    - [4.4.4 Web Application User Flow Diagrams](#444-web-application-user-flow-diagrams)
      - [User Flows con mock-ups](#user-flows-con-mock-ups)
      - [Diagramas de decisión](#diagramas-de-decisión)
      - [Cobertura de caminos alternativos](#cobertura-de-caminos-alternativos)
  - [4.5 Web Applications Prototyping](#45-web-applications-prototyping)
  - [4.6 Domain-Driven Software Architecture](#46-domain-driven-software-architecture)
    - [4.6.1 Design-Level Event Storming](#461-design-level-event-storming)
    - [4.6.2 Software Architecture Context Diagram](#462-software-architecture-context-diagram)
    - [4.6.3 Software Architecture Container Diagrams](#463-software-architecture-container-diagrams)
    - [4.6.4 Software Architecture Component Diagrams](#464-software-architecture-component-diagrams)
  - [4.7 Software Object-Oriented Design](#47-software-object-oriented-design)
    - [4.7.1 Class Diagrams](#471-class-diagrams)
  - [4.8 Database Design](#48-database-design)
    - [4.8.1 Database Diagrams](#481-database-diagrams)
- [Capítulo V: Product Implementation, Validation & Deployment](#capítulo-v-product-implementation-validation--deployment)
  - [5.1 Software Configuration Management](#51-software-configuration-management)
    - [5.1.1 Software Development Environment Configuration](#511-software-development-environment-configuration)
    - [5.1.2 Source Code Management](#512-source-code-management)
    - [5.1.3 Source Code Style Guide & Conventions](#513-source-code-style-guide--conventions)
    - [5.1.4 Software Deployment Configuration](#514-software-deployment-configuration)
  - [5.2 Landing Page, Services & Applications Implementation](#52-landing-page-services--applications-implementation)
    - [5.2.1 Sprint 1](#521-sprint-1)
      - [5.2.1.1 Sprint Planning 1](#5211-sprint-planning-1)
      - [5.2.1.2 Aspect Leaders and Collaborators](#5212-aspect-leaders-and-collaborators)
      - [5.2.1.3 Sprint Backlog 1](#5213-sprint-backlog-1)
      - [5.2.1.4 Development Evidence for Sprint Review](#5214-development-evidence-for-sprint-review)
      - [5.2.1.5 Execution Evidence for Sprint Review](#5215-execution-evidence-for-sprint-review)
      - [5.2.1.6 Services Documentation Evidence for Sprint Review](#5216-services-documentation-evidence-for-sprint-review)
      - [5.2.1.7 Software Deployment Evidence for Sprint Review](#5217-software-deployment-evidence-for-sprint-review)
      - [5.2.1.8 Team Collaboration Insights during Sprint](#5218-team-collaboration-insights-during-sprint)
    - [5.2.2 Sprint 2](#522-sprint-2)
      - [5.2.2.1 Sprint Planning 2](#5221-sprint-planning-2)
      - [5.2.2.2 Aspect Leaders and Collaborators](#5222-aspect-leaders-and-collaborators)
      - [5.2.2.3 Sprint Backlog 2](#5223-sprint-backlog-2)
      - [5.2.2.4 Development Evidence for Sprint Review](#5224-development-evidence-for-sprint-review)
      - [5.2.2.5 Execution Evidence for Sprint Review](#5225-execution-evidence-for-sprint-review)
      - [5.2.2.6 Services Documentation Evidence for Sprint Review](#5226-services-documentation-evidence-for-sprint-review)
      - [5.2.2.7 Software Deployment Evidence for Sprint Review](#5227-software-deployment-evidence-for-sprint-review)
      - [5.2.2.8 Team Collaboration Insights during Sprint](#5228-team-collaboration-insights-during-sprint)
    - [5.2.3 Sprint 3](#523-sprint-3)
      - [5.2.3.1 Sprint Planning 3](#5231-sprint-planning-3)
      - [5.2.3.2 Aspect Leaders and Collaborators](#5232-aspect-leaders-and-collaborators)
      - [5.2.3.3 Sprint Backlog 3](#5233-sprint-backlog-3)
      - [5.2.3.4 Development Evidence for Sprint Review](#5234-development-evidence-for-sprint-review)
      - [5.2.3.5 Execution Evidence for Sprint Review](#5235-execution-evidence-for-sprint-review)
      - [5.2.3.6 Services Documentation Evidence for Sprint Review](#5236-services-documentation-evidence-for-sprint-review)
      - [5.2.3.7 Software Deployment Evidence for Sprint Review](#5237-software-deployment-evidence-for-sprint-review)
      - [5.2.3.8 Team Collaboration Insights during Sprint](#5238-team-collaboration-insights-during-sprint)
    - [5.2.4 Sprint 4](#524-sprint-4)
      - [5.2.4.1 Sprint Planning 4](#5241-sprint-planning-4)
      - [5.2.4.2 Aspect Leaders and Collaborators](#5242-aspect-leaders-and-collaborators)
      - [5.2.4.3 Sprint Backlog 4](#5243-sprint-backlog-4)
      - [5.2.4.4 Development Evidence for Sprint Review](#5244-development-evidence-for-sprint-review)
      - [5.2.4.5 Execution Evidence for Sprint Review](#5245-execution-evidence-for-sprint-review)
      - [5.2.4.6 Services Documentation Evidence for Sprint Review](#5246-services-documentation-evidence-for-sprint-review)
      - [5.2.4.7 Software Deployment Evidence for Sprint Review](#5247-software-deployment-evidence-for-sprint-review)
      - [5.2.4.8 Team Collaboration Insights during Sprint](#5248-team-collaboration-insights-during-sprint)
  - [5.3 Validation Interviews](#53-validation-interviews)
    - [5.3.1 Diseño de entrevistas](#531-diseño-de-entrevistas)
    - [5.3.2 Registro de entrevistas](#532-registro-de-entrevistas)
    - [5.3.3 Evaluaciones según heurísticas](#533-evaluaciones-según-heurísticas)
  - [5.4 Video About-the-Product](#54-video-about-the-product)
- [Conclusiones y recomendaciones](#conclusiones-y-recomendaciones)
  - [Conclusiones](#conclusiones)
    - [Contraste con el proceso Lean UX](#contraste-con-el-proceso-lean-ux)
  - [Recomendaciones](#recomendaciones)
    - [Roadmap](#roadmap)
  - [Video About-the-Team](#video-about-the-team)
- [Bibliografía](#bibliografía)
- [Anexos](#anexos)
  - [Anexo A. Videos de Exposiciones](#anexo-a-videos-de-exposiciones)

<!-- REPORT_TOC_END -->

# Student Outcome 5

El curso contribuye al cumplimiento del Student Outcome ABET:

**ABET – EAC - Student Outcome 5**

**Criterio:** La capacidad de funcionar efectivamente en un equipo cuyos miembros juntos proporcionan liderazgo, crean un entorno de colaboración e inclusivo, establecen objetivos, planifican tareas y cumplen objetivos.

En el siguiente cuadro se describe las acciones realizadas y enunciados de conclusiones por parte del grupo, que permiten sustentar el haber alcanzado el logro del ABET – EAC - Student Outcome 5.

| Criterio específico | Acciones realizadas | Conclusiones |
|---|---|---|
| **Trabaja en equipo para proporcionar liderazgo en forma conjunta** | **Santos Torres, Juan Manuel**<br>**AV1:** Lideró la definición de la problemática, el análisis Lean UX y la planificación del Sprint 1.<br>**TB1:** Amplió la documentación del Sprint 2.<br>**AV2:** Redactó la sección Student Outcome, consolidó el informe en `main` y registró los videos del producto y del equipo.<br>**TB2:** Lideró la actualización del informe y asumió el liderazgo de la validación y los videos.<br><br>**Egocheaga Suyo, Miguel Angel**<br>**AV1:** Lideró la obtención de requisitos, el Product Backlog, la arquitectura C4 y la base de datos.<br>**TB1:** Dirigió la implementación del Landing Page y la primera Web Application, y el flujo GitFlow.<br>**AV2:** Lideró los abonos, filtros y préstamos, el paso a MySQL y la documentación de la API.<br>**TB2:** Asumió el liderazgo de los Web Services y su despliegue.<br><br>**Gutarra Velapatiño, Sebastián**<br>**AV1:** Lideró la identidad visual, los recursos de marca y los wireframes y mock-ups.<br>**TB1:** Aportó la captura y explicación del prototipo.<br>**AV2:** Actualizó la documentación del Sprint 2 y las capturas de los mock-ups.<br>**TB2:** Asumió el liderazgo del Landing Page y la Web Application. | **AV1:** El liderazgo se distribuyó según fortalezas: producto, diseño y arquitectura.<br><br>**TB1:** La especialización permitió avanzar en implementación, prototipo y documentación.<br><br>**AV2:** Cada integrante condujo un frente del incremento y del informe.<br><br>**TB2:** El equipo repartió el liderazgo por aspecto: validación y videos, servicios y despliegue, e interfaces. |
| **Crea un entorno colaborativo e inclusivo, establece metas, planifica tareas y cumple objetivos.** | **Santos Torres, Juan Manuel**<br>**AV1:** Definió el Sprint Goal inicial y el protocolo de inspección heurística.<br>**TB1:** Documentó alcance, criterios de revisión y trazabilidad del Sprint 2.<br>**AV2:** Integró en el informe los aportes sobre trabajo en equipo.<br>**TB2:** Preparó la planificación del Sprint 4 y se comprometió con las tareas T4-03, T4-05 y T4-09.<br><br>**Egocheaga Suyo, Miguel Angel**<br>**AV1:** Organizó el backlog y estimó las historias.<br>**TB1:** Descompuso el Sprint 2 en tareas de 4 a 8 horas y registró pruebas.<br>**AV2:** Verificó el incremento con pruebas de dominio, API y navegador.<br>**TB2:** Se comprometió con las tareas T4-06, T4-07 y T4-08.<br><br>**Gutarra Velapatiño, Sebastián**<br>**AV1:** Aportó recursos de investigación y diseño mediante ramas propias.<br>**TB1:** Incorporó evidencia del prototipo para revisión del equipo.<br>**AV2:** Actualizó estados y descripciones de tareas del informe.<br>**TB2:** Se comprometió con las tareas T4-01, T4-02 y T4-04. | **AV1:** Las ramas por tema permitieron aportar sin bloqueos.<br><br>**TB1:** Dividir el trabajo en tareas pequeñas facilitó seguir el alcance.<br><br>**AV2:** Las convenciones de código y de commits dieron trazabilidad a los aportes.<br><br>**TB2:** El equipo planificó objetivos medibles, tareas de 4 a 8 horas y revisión cruzada. |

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
| Juan Manuel Santos Torres | u20221a371 | Estudiante de Ingeniería de Software. Conoce HTML, CSS, JavaScript, Vue y Git. Aporta visión de producto a partir de su experiencia con negocios comerciales, comunicación con usuarios, planificación de sprints y documentación. |<img src="assets/research/foto-juan.jpeg" alt="Juan Manuel Santos Torres, integrante" width="150">|
| Sebastián Gutarra Velapatiño | u20241a314 | Estudiante de Ingeniería de Software. Conoce diseño de interfaces en Figma, HTML, CSS, JavaScript y Vue. Aporta identidad visual, wireframes, diseño adaptable, accesibilidad y atención al detalle. | <img src="assets/research/20240110_181602.jpg" alt="Sebastián perfil de integrante" width="150"> |
| Miguel Angel Egocheaga Suyo | u202215188 | Estudiante de Ingeniería de Software. Conoce C#, ASP.NET Core, Entity Framework Core, bases de datos relacionales, Vue y GitFlow. Aporta arquitectura de software, integración, pruebas y resolución de problemas. | <img src="assets/research/foto-miguel.jpg" alt="Miguel Angel Egocheaga Suyo, integrante" width="150"> |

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

![Lean UX Canvas de CREDITOR](assets/research/tb1/lean-ux-canvas-local.svg)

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

# Capítulo II: Requirements Elicitation & Analysis

Este capítulo presenta el análisis de la competencia, las entrevistas, los artefactos de Needfinding, el EventStorming y el lenguaje del dominio.

## 2.1 Competidores

CREDITOR propone centralizar las compras a crédito, los abonos y los préstamos de las mypes, con énfasis en dueños de negocios y administradores o encargados de finanzas. Para analizar su entorno competitivo se seleccionaron tres soluciones que cubren necesidades similares de control de obligaciones con proveedores: Alegra Contabilidad, Odoo y Zoho Books. La selección responde a la coincidencia funcional con el problema descrito en el capítulo I; no constituye un ranking de participación de mercado.

| ID | Competidor | Descripción general | Propuesta de valor y características relevantes | Canal de acceso y fuente |
|---|---|---|---|---|
| C-01 | Alegra Contabilidad | Software contable y de facturación con una oferta dirigida a pymes en Perú. | Integra facturación, inventario y contabilidad. Su documentación describe la consulta de obligaciones con proveedores y sus vencimientos. | Plataforma web; [oferta para Perú][alegra-peru] y [cuentas por pagar][alegra-cxp]. |
| C-02 | Odoo | Sistema de gestión empresarial cuyo módulo contable incluye facturas de proveedores y préstamos. | Permite registrar pagos parciales, consultar deudas pendientes y gestionar cronogramas de amortización. | Aplicación empresarial; [facturas de proveedores][odoo-facturas] y [préstamos][odoo-prestamos]. |
| C-03 | Zoho Books | Software de gestión contable que incorpora compras, pagos a proveedores y reportes. | Relaciona las facturas con los pagos registrados y permite consultar saldos por proveedor. | Plataforma web; [gestión de facturas][zoho-facturas] y [reportes de obligaciones][zoho-reportes]. |

También se consideran alternativas sustitutas los cuadernos, las hojas de cálculo y el almacenamiento de comprobantes en carpetas o conversaciones. Su uso por los segmentos se explora en las entrevistas.

### 2.1.1 Análisis competitivo

#### Competitive Analysis Landscape

**¿Por qué llevar a cabo este análisis?** Para identificar qué valor puede aportar CREDITOR a un dueño o administrador que necesita saber cuánto debe, cuándo pagar y qué abonos realizó, frente a las alternativas disponibles. Se revisaron fuentes oficiales (funciones: 10/09/2026; precios: 03/10/2026).

| Dimensión | CREDITOR | Alegra Contabilidad | Odoo 19.0 | Zoho Books |
|---|---|---|---|---|
| Enfoque del producto | Control operativo de compras, abonos y préstamos de mypes. | Gestión contable y facturación para pymes. [Fuente][alegra-peru] | Gestión de facturas y préstamos dentro del módulo contable. [Fuentes][odoo-facturas] y [préstamos][odoo-prestamos] | Gestión de compras y pagos integrada al registro contable. [Fuente][zoho-facturas] |
| Registro de compras y vencimientos | proveedor, referencia, descripción, importe, moneda y fechas, persistidos por negocio. | Consulta de facturas de compra, montos adeudados y vencimientos. [Fuente][alegra-cxp] | Facturas con proveedor, fecha y condiciones de pago. [Fuente][odoo-facturas] | Facturas con proveedor, fecha límite y condiciones de pago. [Fuente][zoho-facturas] |
| Abonos e historial | abonos sucesivos e historial persistidos, saldo derivado y control de concurrencia. | La guía contempla abonos que afectan los saldos reportados. [Fuente][alegra-cxp] | Pagos parciales y saldo pendiente de la factura. [Fuente][odoo-facturas] | Pagos parciales y consulta de pagos registrados por factura. [Fuente][zoho-facturas] |
| Evidencias digitales | PDF, PNG o JPEG opcional hasta 2 MiB, metadatos en BD y descarga autorizada desde almacenamiento privado. | No documentado en las fuentes consultadas. | Carga de facturas en PDF. [Fuente][odoo-facturas] | Adjuntos y notas en el registro del pago. [Fuente][zoho-facturas] |
| Consulta de deuda | listado y resumen por negocio con filtros y saldos separados PEN/USD. | Reporte de cuentas por pagar con filtros de consulta. [Fuente][alegra-cxp] | Reporte de antigüedad de deuda con detalle por proveedor. [Fuente][odoo-facturas] | Reporte por proveedor con importes facturados, pagados y saldo. [Fuente][zoho-reportes] |
| Préstamos y cuotas | registro/consulta de importes mensuales pactados; sin cálculo de amortización ni pago de cuotas. | No documentado en las fuentes consultadas. | Cronogramas importados, calculados o registrados manualmente, con capital e intereses. [Fuente][odoo-prestamos] | No documentado en las fuentes consultadas. |
| Salida de información | CSV de obligaciones filtradas; estado de cuenta de tesorería exportable/imprimible en navegador. No exporta XLSX ni PDF desde servidor. | Descarga de reportes y exportación de facturas de proveedor. [Fuente][alegra-cxp] | Exportación del reporte de deuda a PDF y XLSX. [Fuente][odoo-facturas] | Reporte de saldos con rango de fechas y filtros. [Fuente][zoho-reportes] |

#### Perfil de marketing y de producto

| Dimensión | CREDITOR | Alegra Contabilidad | Odoo | Zoho Books |
|---|---|---|---|---|
| Identidad visual | <img src="assets/branding/creditorlogo.jpg" alt="Logotipo CREDITOR" width="110"> | <img src="assets/research/tb1/competitor-alegra.png" alt="Logotipo Alegra" width="110"> | <img src="assets/research/tb1/competitor-odoo.png" alt="Logotipo Odoo" width="110"> | <img src="assets/research/tb1/competitor-zoho.svg" alt="Logotipo corporativo Zoho, proveedor de Zoho Books" width="110"> |
| Overview / mercado objetivo | Mypes comerciales: dueños y administradores. | Gestión contable y facturación para pymes peruanas. | Suite empresarial modular, con contabilidad y compras. | Contabilidad para pequeños negocios (edición US). |
| Valor y ventaja por explorar | Flujo compra–abono–saldo por moneda. | Conjunto integrado de tareas contables y comerciales. | Aplicaciones de gestión bajo una misma suscripción. | Compras, pagos, documentos y reportes conectados. |
| Marketing | Demostraciones del flujo y piloto acotado. | Prueba de 15 días, planes por crecimiento y contenido de ayuda. | Oferta de una aplicación gratis, planes y demostraciones/consultoría. | Prueba, comparación de planes, documentación y recursos de aprendizaje. |
| Productos y servicios | Landing Page, Web Application y RESTful API. | Contabilidad, facturación y POS, con alcance variable por plan. | Todas las aplicaciones en planes Standard/Custom; opciones de hosting por plan. | Books y ecosistema de aplicaciones; Professional incluye multimoneda y órdenes de compra. |
| Precios y costos observados | El precio se define según los costos de soporte, infraestructura y almacenamiento. | Perú, PEN, mensual: Emprendedor **S/105**, Pyme **S/152**, IGV incluido. Límite y usuarios dependen del plan. [Fuente oficial](https://www.alegra.com/peru/contabilidad/precios/). | URL pública en USD: Standard **USD24.90/usuario/mes** cobrado anualmente, promoción inicial de 12 meses; regular mostrado **USD31.10**, más impuestos. [Planes](https://www.odoo.com/es/pricing), [configurador oficial](https://www.odoo.com/pricing-configurator?plan=standard). | Edición US, USD/organización: Professional **USD50/mes** mensual o **USD40/mes** con cobro anual, 5 usuarios. [Fuente oficial](https://www.zoho.com/us/books/pricing/). |
| Canales | Web con diseño adaptable (escritorio y móvil). | Web y acceso a aplicaciones; ver oferta Perú y ayuda. | Odoo Online y canales/partners; Custom contempla otras opciones. | Web y aplicaciones móviles publicitadas en la oferta oficial. |

Los precios son referencias públicas de cada mercado. Los logotipos pertenecen a sus titulares y se usan con fines académicos.

#### Análisis SWOT

| Alternativa | Fortalezas | Debilidades | Oportunidades | Amenazas |
|---|---|---|---|---|
| CREDITOR | Alcance centrado en compras y abonos con vocabulario de la mype. | Producto nuevo, sin base de usuarios y con alcance acotado. | Atender con un flujo simple a negocios que necesitan consultar obligaciones. | Competidores con funciones equivalentes y apego a herramientas actuales. |
| Alegra | Oferta para Perú con contabilidad y facturación. | Oferta amplia para quien solo necesita controlar obligaciones. | Negocios que requieren gestión integrada. | Otras suites y métodos conocidos. |
| Odoo | Suite modular con facturas, pagos y préstamos. | Requiere configuración y acompañamiento. | Ampliar procesos en una sola plataforma. | Alternativas más simples. |
| Zoho Books | Compras, pagos y reportes conectados; multimoneda. | Edición revisada orientada a Estados Unidos. | Integración con su ecosistema. | Productos localizados. |

#### Fuentes del análisis

- Alegra. (s. f.). [Software contable y de facturación para Pymes en Perú][alegra-peru].
- Alegra. (s. f.). [Genera el reporte de cuentas por pagar en Alegra][alegra-cxp]. Guía internacional.
- Odoo. (s. f.). [Vendor bills][odoo-facturas]. Documentación oficial 19.0, archivo fuente.
- Odoo. (s. f.). [Loans management][odoo-prestamos]. Documentación oficial 19.0, archivo fuente.
- Zoho. (s. f.). [Basic Functions in Bills][zoho-facturas]. Ayuda de Zoho Books, edición estadounidense.
- Zoho. (s. f.). [Payables Reports][zoho-reportes]. Ayuda de Zoho Books, edición estadounidense.

[alegra-peru]: https://www.alegra.com/peru/contabilidad/
[alegra-cxp]: https://ayuda.alegra.com/int/genera-el-reporte-de-cuentas-por-pagar-en-alegra
[odoo-facturas]: https://github.com/odoo/documentation/blob/19.0/content/applications/finance/accounting/vendor_bills.rst
[odoo-prestamos]: https://github.com/odoo/documentation/blob/19.0/content/applications/finance/accounting/bank/loans.rst
[zoho-facturas]: https://www.zoho.com/us/books/help/bills/basic-functions.html
[zoho-reportes]: https://www.zoho.com/us/books/help/reports/payables.html

### 2.1.2 Estrategias y tácticas frente a competidores

Las estrategias se plantean a partir del análisis anterior y de las hipótesis del capítulo I.

| Estrategia | Fundamento | Tácticas | Evidencia para evaluarla |
|---|---|---|---|
| Especialización en control de obligaciones | Los competidores cubren tareas contables más amplias; un flujo acotado puede aportar valor al segmento. | Priorizar la consulta de saldos y vencimientos, el registro de compras y abonos y el seguimiento de préstamos. Mostrar soles y dólares por separado. | Problemas recurrentes identificados en entrevistas y tareas que los usuarios consideran prioritarias. |
| Facilidad de registro y consulta | La existencia de una función no demuestra que su uso encaje con la rutina del negocio. | Diseñar un formulario guiado con proveedor, fecha, importe, moneda y comprobante; usar términos como compra, abono y saldo pendiente. | tareas completadas, errores, tiempo empleado y necesidad de ayuda. |
| Trazabilidad de pagos | Recuperar el respaldo de un abono forma parte del problema planteado para CREDITOR. | Vincular cada voucher con su abono y compra; permitir consultar el historial y el saldo desde el mismo contexto. | Casos reales de búsqueda o discrepancia relatados; capacidad de recuperar un comprobante en el prototipo. |
| Adopción gradual | El usuario puede preferir mantener sus herramientas actuales si cambiar implica duplicar trabajo. | Proponer un piloto con pocas compras, orientación inicial y reportes exportables para compartir con el contador. | Barreras de adopción relatadas y continuidad de uso observada durante el piloto. |
| Captación por demostraciones del flujo | El beneficio debe resultar comprensible para dueños y administradores. | Mostrar en la landing page ejemplos de consulta de deuda y registro de abonos; solicitar comentarios a negocios de los rubros objetivo. | Comprensión de la propuesta e interés en participar en pruebas, diferenciados de una intención de compra. |

## 2.2 Entrevistas

Las entrevistas buscan comprender cómo los usuarios gestionan las compras a crédito, los pagos a proveedores y los préstamos.

### 2.2.1 Diseño de entrevistas

#### Objetivo general

Comprender las prácticas, dificultades y criterios de decisión de dueños y administradores de mypes al registrar obligaciones, programar pagos y consultar comprobantes, para orientar el alcance y la experiencia de CREDITOR.

#### Objetivos específicos

- Reconstruir el proceso desde una compra a crédito hasta su cancelación y conciliación.
- Identificar cómo se consultan saldos y vencimientos y cómo se priorizan los pagos.
- Explorar el registro de abonos, la conservación de vouchers y el tratamiento de discrepancias.
- Conocer cómo se gestionan préstamos y operaciones en soles o dólares, cuando correspondan.
- Identificar información necesaria para reportes, barreras de adopción y criterios para elegir una herramienta.

#### Segmentos y selección de participantes

Muestreo intencional de dueños de negocio y de administradores o encargados de finanzas, con participación directa en compras o pagos.

| Segmento | Perfil y criterios de inclusión | Necesidades que se busca explorar |
|---|---|---|
| S1. Dueños de negocios | Persona adulta que dirige una mype comercial, decide o supervisa sus pagos y ha intervenido en una compra a crédito o préstamo del negocio durante los últimos tres meses. | Visibilidad de obligaciones, priorización de pagos, gestión de liquidez y seguimiento de préstamos. |
| S2. Administradores o encargados de finanzas | Persona adulta que registra compras, procesa abonos o concilia saldos de una mype y ha realizado al menos una de estas tareas durante los últimos tres meses. | Registro cotidiano, control de vencimientos, recuperación de comprobantes y preparación de reportes. |

#### Modalidad y procedimiento

Las entrevistas serán individuales, semiestructuradas y en español, de aproximadamente 30 a 40 minutos, presencialmente o por videollamada según disponibilidad. Un integrante conducirá la conversación y otro tomará notas, cuando sea posible.

| Momento | Duración aproximada | Actividad |
|---|---|---|
| Apertura | 5 minutos | Explicar el propósito académico, confirmar el perfil y solicitar consentimiento para participar y, por separado, para grabar. |
| Experiencia actual | 15 a 20 minutos | Aplicar las preguntas comunes y reconstruir una operación reciente mediante repreguntas. |
| Profundización por segmento | 5 a 10 minutos | Explorar decisiones del dueño o tareas operativas del administrador. |
| Cierre | 5 minutos | Resumir lo entendido, pedir correcciones y explorar la reacción a la propuesta de CREDITOR. |

La conversación comenzará por experiencias concretas sin presentar primero la solución. Se evitarán preguntas que presupongan errores o que sugieran una respuesta favorable. Se utilizarán repreguntas como “¿qué ocurrió después?”, “¿cómo lo comprobaste?” y “¿puedes contarme un ejemplo reciente?”. Si una pregunta no corresponde a la experiencia del participante, se registrará como no aplicable.

#### Presentación y consentimiento

“Somos estudiantes de Aplicaciones Web de la UPC y queremos comprender cómo se administran las compras y los pagos en los negocios. La entrevista es voluntaria: puedes omitir preguntas o terminar cuando desees. No necesitamos montos exactos, datos bancarios ni documentos identificables. ¿Aceptas participar? ¿Autorizas que grabemos la conversación para analizarla con el equipo del curso?”

Si no se autoriza la grabación, se tomarán notas con permiso. Los participantes se identificarán mediante códigos, por ejemplo S1-01 o S2-01. Los registros originales se conservarán en una carpeta de acceso restringido al equipo; en el repositorio se incluirán únicamente resúmenes anonimizados y evidencias autorizadas. No se publicarán vouchers reales, números de cuenta ni información identificable de clientes o proveedores.

#### Guion común

| ID | Pregunta | Propósito |
|---|---|---|
| G-01 | ¿A qué se dedica el negocio y qué responsabilidades tienes en sus compras y pagos? | Ubicar el contexto y confirmar el rol. |
| G-02 | Cuéntame la última compra a crédito en la que participaste, desde que se acordó hasta el último pago o su estado actual. ¿Qué registraron y quién intervino? | Reconstruir el flujo real. |
| G-03 | Si hoy necesitas conocer lo que el negocio debe a un proveedor, ¿cómo lo averiguas y cómo verificas que el saldo sea correcto? | Explorar consulta y confiabilidad de saldos. |
| G-04 | ¿Cómo identifican los pagos que se acercan? Cuéntame una ocasión reciente en la que tuvieron que decidir qué pagar primero. | Comprender vencimientos y priorización. |
| G-05 | Cuando una compra se paga en partes, ¿cómo registran cada abono y el saldo restante? ¿Dónde guardan y cómo buscan sus comprobantes? | Explorar pagos parciales y trazabilidad. |
| G-06 | ¿Alguna vez el saldo que tenían registrado fue distinto al indicado por un proveedor? Si ocurrió, ¿cómo lo resolvieron? Si no, ¿cómo lo comprueban habitualmente? | Investigar conciliación sin presuponer fallas. |
| G-07 | ¿En qué monedas compran y pagan? Si utilizan soles y dólares, ¿cómo llevan los saldos y qué hacen cuando pagan en una moneda diferente a la compra? | Explorar la necesidad bimonetaria. |
| G-08 | ¿El negocio ha recibido o concedido préstamos? Si corresponde, ¿cómo consultan las cuotas, intereses y fechas de pago? | Delimitar los tipos de préstamo y su seguimiento. |
| G-09 | ¿Qué información preparan para revisar las deudas o compartirla con el contador? ¿Cómo la obtienen, en qué formato y cuánto tiempo les tomó la última vez? | Identificar reportes y esfuerzo actual. |

#### Preguntas para S1: dueños de negocios

| ID | Pregunta | Propósito |
|---|---|---|
| D-01 | Antes de aceptar una nueva compra a crédito o un préstamo, ¿qué información revisas? Cuéntame una decisión reciente. | Comprender decisiones de endeudamiento. |
| D-02 | ¿Cómo distribuyes la revisión, autorización y ejecución de pagos entre las personas del negocio? | Identificar responsabilidades y controles. |
| D-03 | ¿Qué parte del control de las deudas te resulta más difícil o te toma más tiempo? ¿Qué consecuencias tuvo la última vez? | Priorizar problemas según experiencias. |
| D-04 | ¿Has evaluado o usado una herramienta para estas tareas? ¿Qué determinó tu elección y qué tendría que ocurrir para cambiarla? | Explorar alternativas y barreras de cambio. |
| D-05 | ¿El negocio paga actualmente por alguna herramienta de gestión? Sin indicar importes si no deseas, ¿cómo deciden si ese gasto vale la pena? | Explorar criterios económicos sin proponer un precio. |

#### Preguntas para S2: administradores o encargados de finanzas

| ID | Pregunta | Propósito |
|---|---|---|
| A-01 | ¿Qué datos necesitas para registrar una compra y qué haces cuando falta alguno o el comprobante llega después? | Identificar campos y excepciones. |
| A-02 | ¿Qué sucede cuando registran un importe incorrecto, duplican una compra o se revierte un pago? ¿Quién puede corregirlo? | Explorar correcciones y permisos. |
| A-03 | Si otra persona registra o paga la misma compra, ¿cómo te enteras y cómo evitan duplicar el trabajo? | Comprender coordinación entre usuarios. |
| A-04 | ¿Desde qué dispositivo y en qué momento registras los pagos? ¿Qué haces si no puedes registrarlos inmediatamente? | Reconocer condiciones de uso y barreras de registro. |
| A-05 | En el último cierre o revisión de cuentas, ¿qué tuviste que buscar o volver a registrar? ¿Qué información te habría facilitado esa tarea? | Identificar oportunidades de consulta y exportación. |

#### Cierre y exploración de la propuesta

Después de explorar el proceso actual, se presentará brevemente CREDITOR como una propuesta web para reunir compras, abonos y préstamos, consultar saldos por moneda y generar reportes. 

1. De las tareas que describiste, ¿cuáles encajarían en esta propuesta y cuáles quedarían sin resolver?
2. ¿En qué situaciones preferirías seguir usando tu herramienta actual?
3. ¿Qué necesitarías comprobar antes de registrar información del negocio en una herramienta como esta?
4. ¿Qué aspecto importante de tu trabajo no hemos tratado?

### 2.2.2 Registro de entrevistas

| Código | Segmento | Entrevistado, rol y negocio | Fecha | Video | Inicio | Duración |
|---|---|---|---|---|---|---|
| S1-01 | Dueños de mypes | Carlos Mendoza — Propietario y Gerente General; Distribuidora y Ferretería Mendoza. | 14/09/2026 | [YouTube](https://youtu.be/Ka9AmFZM3Js) | 00:00 | 07:25 |
| S1-02 | Dueños de mypes | Rocío Paredes — Fundadora y Gerente Comercial; Calzados & Moda Vía Nova. | 15/09/2026 | [YouTube](https://youtu.be/sIYtHGlNyWI) | 00:00 | 07:36 |
| S1-03 | Dueños de mypes | Ernesto Gutarra — Dueño de tienda de artículos de primera necesidad. | 17/09/2026 | [YouTube](https://youtu.be/NuDAKMMTmaY) | 00:00 | 07:58 |
| S2-01 | Administradores o finanzas | Fernando Terry — Administrador y Encargado de Finanzas; Distribuidora de Alimentos del Sur S.A.C. | 16/09/2026 | [YouTube](https://youtu.be/AkhgaNd8Few) | 00:00 | 08:13 |

### 2.2.3 Análisis de entrevistas

La muestra registrada está compuesta por cuatro entrevistas: tres del segmento S1 (75 %) y una del segmento S2 (25 %). El análisis se organiza con las siguientes variables, vinculadas a las preguntas del guion.

| Tema | Preguntas | Dato que se observa |
|---|---|---|
| Consulta de saldos | G-03, G-06 | Fuentes consultadas, pasos, contraste con proveedor. |
| Vencimientos y prioridad | G-04, D-01, D-03 | Señal de vencimiento y criterio de decisión. |
| Registro de compra | G-02, A-01, A-02 | Campos, responsable y manejo de información incompleta. |
| Abonos y comprobantes | G-05, G-06, A-02 a A-04 | Asociación pago–compra, recuperación y correcciones. |
| Préstamos | G-08, D-01 | Condiciones, frecuencia y uso de cronograma. |
| Reportes | G-09, A-05 | Destinatario, filtros, formato y esfuerzo. |
| Condiciones de uso | G-01, A-03, A-04, D-04 | Dispositivo, coordinación y herramienta actual. |

## 2.3 Needfinding

### 2.3.1 User Personas

Rosa (S1) y Diego (S2) son las proto-personas de los dos segmentos, construidas por el equipo a partir del problema y de los segmentos objetivo. Resumen perfil, contexto, habilidades, objetivos, frustraciones y herramientas.

![Proto-persona Rosa Vargas](assets/tb2/persona-rosa.png)

![Proto-persona Diego Gutiérrez](assets/tb2/persona-diego.png)

### 2.3.2 User Task Matrix

La matriz considera las tareas de ambos segmentos. Los valores de 1 a 5 son la estimación del equipo (1 baja, 3 media, 5 alta).

| Tarea del negocio | Rosa: frecuencia | Rosa: importancia | Diego: frecuencia | Diego: importancia |
|---|---|---|---|---|
| Averiguar el saldo pendiente con un proveedor | 3 | 5 | 4 | 5 |
| Revisar compromisos y decidir próximos pagos | 3 | 5 | 4 | 5 |
| Conservar los datos de una compra a crédito | 2 | 4 | 5 | 5 |
| Registrar un pago parcial y conservar el comprobante | 2 | 5 | 5 | 5 |
| Revisar cuotas de un préstamo | 2 | 3 | 2 | 3 |
| Preparar información para una revisión contable | 2 | 4 | 3 | 4 |

Ambos perfiles asignan alta importancia a saldos, vencimientos y pagos. Diego concentra el registro de compras y abonos; Rosa, la revisión y la decisión.

### 2.3.3 User Journey Mapping

Los recorridos As-Is describen cómo trabaja cada proto-persona sin CREDITOR: etapas, acciones, puntos de contacto, pensamientos, emoción y oportunidades.

![As-Is User Journey Map de Rosa](assets/tb2/journey-rosa.png)

![As-Is User Journey Map de Diego](assets/tb2/journey-diego.png)

### 2.3.4 Empathy Mapping

Cada mapa coloca al centro una proto-persona y organiza lo que dice, ve, hace, escucha, piensa y siente, junto con sus pains y gains.

![Empathy Map de Rosa](assets/tb2/empathy-rosa.png)

![Empathy Map de Diego](assets/tb2/empathy-diego.png)

### 2.3.5 As-Is Scenario Mapping

| Persona | Escenario actual | Actores e información |
|---|---|---|
| Rosa / S1 | Averiguar obligaciones pendientes antes de autorizar un pago. | Dueño, responsable del registro y proveedor; compra, vencimiento, abonos y saldo. |
| Diego / S2 | Conservar una compra y registrar un abono para una revisión posterior. | Administrador, dueño y proveedor; comprobantes, importe, moneda y fecha. |

## 2.4 Big Picture Event Storming

El Big Picture EventStorming recorre los eventos del dominio, desde el registro del proveedor hasta la revisión de obligaciones y préstamos. Se presenta en tres vistas elaboradas con Mermaid.

![Big Picture EventStorming: proveedores y compras](assets/architecture/big-picture-event-storming-part-1.svg)

![Big Picture EventStorming: abono y saldo](assets/architecture/big-picture-event-storming-part-2.svg)

![Big Picture EventStorming: consulta y alcance futuro](assets/architecture/big-picture-event-storming-part-3.svg)

[Fuente editable](assets/architecture/big-picture-event-storming.mmd).

| Evento de dominio | Actor o comando | Regla |
|---|---|---|
| Supplier Registered | Administrador / Register Supplier | Proveedor de la misma organización que la compra. |
| Credit Purchase Registered | Administrador / Register Credit Purchase | Importe positivo, PEN/USD y vencimiento. |
| Payment Recorded | Administrador / Record Payment | Abono positivo, no mayor al saldo; moneda heredada. |
| Purchase Settled | Consecuencia de saldo cero | Saldo = total menos suma de abonos válidos. |
| Obligations Reviewed | Dueño o administrador / Query Obligations | La consulta no modifica obligaciones. |
| Loan Registered / Schedule Configured | Owner o FinanceAdmin / registrar acuerdo | Cuotas explícitas mensuales; importe total al menos igual al principal. |

## 2.5 Ubiquitous Language

Los términos del dominio se nombran en inglés para mantener consistencia entre interfaz, API y modelo de datos.

| Término | Definición | Contexto |
|---|---|---|
| **Supplier** | Persona o empresa a la que la mype compra bienes o servicios y a la que puede deber un saldo. | Accounts Payable |
| **Credit Purchase** | Compra cuya obligación no se cancela por completo en el momento del registro. | Accounts Payable |
| **Due Date** | Fecha límite acordada para cumplir con una obligación. | Accounts Payable |
| **Partial Payment** | Abono que reduce el saldo de una compra, pudiendo liquidarlo. | Accounts Payable |
| **Payment Voucher** | Evidencia digital asociada a un pago registrado. | Accounts Payable |
| **Outstanding Balance** | Importe pendiente luego de considerar los pagos aplicados. | Accounts Payable |
| **Loan** | Acuerdo de préstamo con principal, moneda, tasa anual opcional informativa y 1–60 cuotas mensuales de importe explícito. | Loans |
| **Installment** | Importe y vencimiento pactados, numerados dentro de un préstamo. | Loans |
| **Debt Report** | Consulta filtrada de obligaciones para revisión, seguimiento o exportación. | Reporting |
| **Business** | Organización a la que pertenecen proveedores, compras y obligaciones. | Transversal |
| **Currency** | Moneda de la obligación; PEN y USD se consultan por separado. | Accounts Payable |
| **Payment** | Registro de un abono de compra; hijo del agregado Purchase. No ejecuta transferencia ni salida automática de caja. | Accounts Payable |
| **CashAccount / CashMovement** | Cuenta y movimiento de efectivo registrados manualmente; saldo en centavos y moneda propia. | Treasury |
| **Holder / Economic Owner** | Titular de la cuenta y dueño económico de una asignación; pueden ser distintos. El rol Owner de acceso no equivale al dueño del dinero. | Treasury / Identity |
| **BusinessId** | Identificador obtenido del usuario autenticado para limitar consultas y relaciones; no lo elige el cuerpo de una compra. | Identity y todos los contextos |
| **Reference exchange rate** | Cotización atribuida a BCRPData/SBS con fecha de observación; no ejecuta conversión ni liquidación. | Exchange Rates |
| **Purchase Settled** | Compra cuyo saldo restante es cero tras aplicar abonos válidos. | Accounts Payable |

# Capítulo III: Requirements Specification

Los requisitos se especifican como Epics, User Stories y Technical Stories a partir del análisis del capítulo II. Los roles de la API son `Owner`, `FinanceAdmin` y `Viewer`.

## 3.1 User Stories

La especificación reúne 7 Epics y 18 User Stories y Technical Stories. Las historias del Landing Page usan el rol *visitante* y las Technical Stories del RESTful API usan el rol *Developer*. Cada historia tiene criterios de aceptación con estructura Gherkin (Dado – Cuando – Entonces), en presente, tercera persona y sin detalles de interfaz.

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
| Treasury | Distinguir saldo de caja y propiedad económica. | Cuentas, movimientos, proyectos y asignaciones. |

### 3.1.2 Reglas de negocio

| ID | Regla | Descripción |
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

## 3.2 Impact Mapping

El Impact Map relaciona los objetivos de negocio con las personas que ayudan a lograrlos (Rosa, S1; Diego, S2; y el visitante), el cambio de comportamiento esperado, el entregable digital y las historias que lo producen.

### 3.2.1 Objetivos SMART

El plazo se cuenta desde la publicación de la aplicación web.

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

![Impact Map de CREDITOR](assets/tb2/impact-map.png)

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

Total: **90 Story Points**.

![Tablero del Product Backlog](assets/tb2/product-backlog-board.png)

# Capítulo IV: Product Design

Este capítulo presenta las guías de estilo, la arquitectura de información, el diseño de interfaces, la arquitectura de software, el diseño orientado a objetos y la base de datos.

## 4.1 Style Guidelines

### 4.1.1 General Style Guidelines

CREDITOR comunica claridad sobre obligaciones de la mype con sus proveedores. El tono es serio, formal, respetuoso y sereno. El diseño se basa en Material Design.

![Marca de CREDITOR](assets/branding/creditorlogo.jpg)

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

El recorrido comprende propuesta, obligaciones ilustrativas, funcionalidades, proceso de compra y abono, preguntas, contacto y legales. Las columnas se apilan en móvil y los llamados a la acción permanecen visibles. [Archivo de Figma](https://www.figma.com/design/OQWWAsxRTtOPJcWfFUtCq3/Sin-t%C3%ADtulo?node-id=12-2) y [fuente de wireframes](assets/ux/tb1/landing-wireframes.html).

![Wireframe de landing: propósito y CTA en escritorio](assets/ux/tb1/wireframe-landing-overview-desktop.png)

![Wireframe de landing: proceso y contacto en escritorio](assets/ux/tb1/wireframe-landing-process-desktop.png)

![Wireframe móvil de landing: propósito y CTA](assets/ux/tb1/wireframe-landing-overview-mobile.png)

![Wireframe móvil de landing: proceso, contacto y legales](assets/ux/tb1/wireframe-landing-process-mobile.png)

### 4.3.2 Landing Page Mock-ups

Los mock-ups mantienen etiquetas, llamados a la acción y enlaces legales en escritorio y en 390 px.

![Landing Page en escritorio, inglés](assets/ux/tb1/landing-desktop-en.png)

![Landing Page en móvil, español](assets/ux/tb1/landing-mobile-es.png)

![Contacto de landing en móvil, español](assets/ux/tb1/landing-contact-mobile-es.png)

## 4.4 Web Applications UX/UI Design

### 4.4.1 Web Application Wireframes

Los wireframes cubren resumen, lista, nueva compra, detalle, abono, acceso y préstamos en escritorio y móvil. [Fuente editable](assets/ux/tb1/wireframes.html).

![Wireframe de nueva compra](assets/ux/tb1/wireframe-purchase.png)

![Wireframe móvil de dashboard](assets/ux/tb1/wireframe-dashboard-mobile.png)

![Wireframe móvil de lista de compras](assets/ux/tb1/wireframe-list-mobile.png)

![Wireframe móvil de nueva compra](assets/ux/tb1/wireframe-purchase-mobile.png)

![Wireframe móvil de detalle e historial](assets/ux/tb1/wireframe-detail-mobile.png)

![Wireframe móvil de abono con error](assets/ux/tb1/wireframe-payment-mobile.png)

![Wireframes de acceso en escritorio y móvil](assets/tb2/wireframe-sign-in-desktop-mobile.png)

![Wireframes de préstamos en escritorio y móvil](assets/tb2/wireframe-loans-desktop-mobile.png)

| Pantalla | Historia | Estado alternativo |
|---|---|---|
| Dashboard | US-004 | Sin compras o lectura no disponible. |
| Lista | US-005/007 | Filtros sin coincidencias, limpiar filtros. |
| Nueva compra | US-005 | Importe, proveedor, campos o fechas inválidos; conservar datos. |
| Detalle | US-007 | Sin abonos, compra no encontrada y compra pagada. |
| Registrar abono | US-006 | Importe mayor al saldo, inválido o fallo de persistencia; no alterar movimientos. |

### 4.4.2 Web Application Wireflow Diagrams

Cada wireflow muestra el user goal, la ruta esperada y una ruta alternativa.

![Wireflow para registrar una compra](assets/tb2/wireflow-purchase.png)

![Wireflow para registrar un abono](assets/tb2/wireflow-payment.png)

![Wireflow para consultar obligaciones](assets/tb2/wireflow-review.png)

### 4.4.3 Web Application Mock-ups

Los mock-ups aplican el sistema de diseño a las vistas de cuentas por pagar, compra a crédito y préstamos.

![Dashboard local](assets/ux/tb1/frontend-dashboard-en.png)

![Registro local de compra](assets/ux/tb1/frontend-purchase-new-en.png)

![Detalle e historial local](assets/ux/tb1/frontend-detail-es.png)

![Formulario en móvil](assets/ux/tb1/frontend-mobile-es.png)

![Préstamos conectados en escritorio](assets/evidence/2026-11-13/loans-desktop.png)

![Préstamos conectados en móvil](assets/evidence/2026-11-13/loans-mobile.png)

**Registro de una compra a crédito.**

![US-005: proveedor, importe y concepto en Anotar una deuda](assets/evidence/2026-11-02/US005-supplier-and-amount.png)

![US-005: moneda USD y vencimiento de la cuenta por pagar](assets/evidence/2026-11-02/US005-currency-and-due-date.png)

![US-005: revisión de proveedor, importe, moneda y vencimiento sin movimiento de efectivo](assets/evidence/2026-11-02/US005-credit-purchase-review.png)

### 4.4.4 Web Application User Flow Diagrams

Los user flows presentan la ruta esperada y las alternativas de cada user goal.

#### User Flows con mock-ups

![User Flow para registrar una compra](assets/tb2/userflow-purchase.png)

![User Flow para registrar un abono](assets/tb2/userflow-payment.png)

![User Flow para consultar obligaciones](assets/tb2/userflow-review.png)

#### Diagramas de decisión

![Compra: formulario y validación](assets/architecture/user-flow-purchase-part-1.svg)

![Compra: confirmación y persistencia](assets/architecture/user-flow-purchase-part-2.svg)

![Abono: precondiciones y formulario](assets/architecture/user-flow-payment-part-1.svg)

![Abono: validación de datos y archivo](assets/architecture/user-flow-payment-part-2.svg)

![Abono: confirmación y persistencia](assets/architecture/user-flow-payment-part-3.svg)

![Consulta: carga y recuperación](assets/architecture/user-flow-obligation-part-1.svg)

![Consulta: filtros y detalle](assets/architecture/user-flow-obligation-part-2.svg)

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

![Prototipo de CREDITOR](assets/ux/tb1/prototypingCreditor.PNG)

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

![Diagrama AV2: context av2](assets/architecture/av2/context-av2.svg)

[Fuente editable](assets/architecture/av2/context-av2.mmd).

El servicio externo es BCRPData/SBS para cotización referencial, no una pasarela bancaria ni un servicio de envío de contacto. Los visitantes no acceden a datos privados por la landing.

### 4.6.3 Software Architecture Container Diagrams

![Diagrama AV2: containers av2](assets/architecture/av2/containers-av2.svg)

[Fuente editable](assets/architecture/av2/containers-av2.mmd).

MySQL es el motor de base de datos; PostgreSQL se usa en pruebas de regresión y SQLite en pruebas auxiliares. Los adjuntos no se publican como URL estática: la API verifica el acceso y transmite el contenido.

### 4.6.4 Software Architecture Component Diagrams

![Diagrama AV2: components api av2](assets/architecture/av2/components-api-av2.svg)

[Fuente editable](assets/architecture/av2/components-api-av2.mmd).

![Diagrama AV2: components web av2](assets/architecture/av2/components-web-av2.svg)

[Fuente editable](assets/architecture/av2/components-web-av2.mmd).

Los contextos conectados del frontend separan presentación, coordinación de casos de uso e infraestructura HTTP. Las reglas de dominio de entrada usan valores compartidos; la autoridad final es el dominio y los servicios del backend. La API recibe moneda/importes en unidades monetarias; la representación interna de centavos no exige que el cliente multiplique el payload. El guard de ruta y los botones por rol son complementarios a `[Authorize]` y al BusinessId del token.

## 4.7 Software Object-Oriented Design

### 4.7.1 Class Diagrams

![Diagrama AV2: classes av2](assets/architecture/av2/classes-av2.svg)

[Fuente editable](assets/architecture/av2/classes-av2.mmd).

El diagrama refleja clases reales, mostrando solo sus miembros relevantes. `PaidAmount` y `Balance` de Purchase son valores derivados e ignorados por EF. `RecordPayment` valida saldo/fecha/moneda y cambia Version; el repositorio agrega explícitamente la nueva entidad Payment. `Loan` se crea con 1–60 cuotas; no existe préstamo vacío esperando generación posterior. La tasa puede ser null y no genera intereses. `CashAccount` protege efectivo y asignaciones; no se confunde con la deuda de proveedores. Las asociaciones por negocio y las claves compuestas están detalladas en el modelo EF.

## 4.8 Database Design

El modelo procede de `CreditorDbContext` y sus configuraciones de Entity Framework Core, con **MySQL 8.4** como motor. El esquema se genera desde las migraciones, que incluyen identidad, cuentas por pagar, adjuntos, tesorería y préstamos. [Detalle](database/README.md).

### 4.8.1 Database Diagrams

![Diagrama AV2: database core av2](assets/architecture/av2/database-core-av2.svg)

[Fuente editable](assets/architecture/av2/database-core-av2.mmd).

![Diagrama AV2: database treasury av2](assets/architecture/av2/database-treasury-av2.svg)

[Fuente editable](assets/architecture/av2/database-treasury-av2.mmd).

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

El [script de esquema](database/schema.sql) se genera desde la migración `20261113220305_InitialMySqlWorkspace`.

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

La [guía de colaboración](CONTRIBUTING.md) detalla identidad de autor y revisión. Se conserva la autoría de cada commit y no se reescribe la historia.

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

![Tablero del Sprint 1](assets/tb2/sprint-1-board.png)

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

![Mock-up del Landing Page](assets/branding/mock1.png)

![Mock-up del Landing Page, secciones](assets/branding/mock2.png)

#### 5.2.1.6 Services Documentation Evidence for Sprint Review

El alcance del Sprint 1 es un sitio estático, sin Web Services.

#### 5.2.1.7 Software Deployment Evidence for Sprint Review

El Landing Page se publicó en GitHub Pages el 18/09/2026 con el commit `cf734ff` mediante GitHub Actions: [ejecución del despliegue](https://github.com/Grupo-Desarrollo-Aplicaciones-Web/creditor-landing-page/actions/runs/35305597000) y [sitio publicado](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/).

#### 5.2.1.8 Team Collaboration Insights during Sprint

El trabajo se integró por secciones en la rama `develop`; Miguel Angel Egocheaga Suyo registró los componentes y Juan Manuel Santos Torres la configuración de publicación.

![GitHub Contributors del Landing Page](assets/evidence/2026-11-29/github/landing-contributors.png)

![GitHub: commits del Landing Page](assets/evidence/2026-11-29/github/landing-commits.png)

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

![Tablero del Sprint 2](assets/tb2/sprint-2-board.png)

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
| Compra PEN 100 + abono PEN 30 | Saldo PEN 70 y un movimiento; persiste al recargar. | [Saldo](assets/ux/tb1/frontend-balance-es.png), [historial](assets/ux/tb1/frontend-history-es.png). |
| Intento de abono PEN 71 con saldo 70 | Rechazo, entrada conservada y sin cambio del saldo/historial. | [Error de abono](assets/ux/tb1/frontend-payment-error-form.png). |
| Navegación landing → frontend | CTA a dashboard y registro de compra locales. | [Registro JSON](assets/ux/tb1/execution.json). |
| Formulario de contacto | Errores visibles; confirmación informa que nada fue enviado ni guardado. | [Validación](assets/ux/tb1/landing-contact-errors.png), [confirmación](assets/ux/tb1/landing-contact-demo.png). |
| Escritorio/móvil | 1440 × 1000 y 390 × 844; sin desbordamiento en las vistas registradas. | [Dashboard](assets/ux/tb1/frontend-dashboard-en.png), [móvil](assets/ux/tb1/frontend-mobile-es.png). |

![Dashboard de obligaciones en inglés](assets/ux/tb1/frontend-dashboard-en.png)

![Detalle de compra y saldo en español](assets/ux/tb1/frontend-detail-es.png)

![Rechazo de un abono superior al saldo](assets/ux/tb1/frontend-payment-error-form.png)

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

![Commits por integrante](assets/tb2/commits-by-member.png)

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

![Tablero del Sprint 3](assets/tb2/sprint-3-board.png)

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

Resultados aprobados: dominio 33 pruebas, API con SQLite 113, migraciones PostgreSQL 17, suite general con MySQL 113, migraciones MySQL 15, pruebas unitarias Vue 71, navegador 22 y cuatro recorridos conectados por motor. [Detalle de la evidencia](docs/av2/estado-implementacion.md).

![Préstamos en escritorio](assets/evidence/2026-11-13/loans-desktop.png)

![Préstamos en móvil](assets/evidence/2026-11-13/loans-mobile.png)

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

![Documentación de la API en Scalar](assets/evidence/2026-11-13/scalar.png)

#### 5.2.3.7 Software Deployment Evidence for Sprint Review

Los Web Services y la aplicación conectada se ejecutaron en el entorno de desarrollo con MySQL 8.4; la documentación se sirve en `http://127.0.0.1:5188/scalar/v1`.

#### 5.2.3.8 Team Collaboration Insights during Sprint

El incremento se desarrolló con ramas por alcance integradas en `develop`.

![GitHub: commits de Miguel Angel Egocheaga Suyo](assets/evidence/2026-11-29/github/report-commits-miguel.png)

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

![Tablero del Sprint 4](assets/tb2/sprint-4-board.png)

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

![Landing Page publicado, vista de escritorio con llamados a la acción por segmento](assets/evidence/2026-11-29/landing-desktop.png)

![Landing Page publicado, vista angosta con diseño adaptable](assets/evidence/2026-11-29/landing-mobile.png)

![Demostración publicada de la Web Application, resumen de obligaciones por moneda](assets/evidence/2026-11-29/app-desktop.png)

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

![Documentación de préstamos en Scalar](assets/evidence/2026-11-13/scalar-loans.png)

#### 5.2.4.7 Software Deployment Evidence for Sprint Review

| Producto | Entorno | URL |
|---|---|---|
| Landing Page | GitHub Pages | [Landing Page](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/) |
| Frontend Web Application | GitHub Pages | [Web Application](https://grupo-desarrollo-aplicaciones-web.github.io/creditor-landing-page/app/) |
| Web Services | Entorno de desarrollo | `http://127.0.0.1:5188/scalar/v1` |

#### 5.2.4.8 Team Collaboration Insights during Sprint

La actividad del sprint se registra en GitHub.

![GitHub: commits del Sprint 4 en el informe](assets/evidence/2026-11-29/github/report-commits-juan.png)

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

# Conclusiones y recomendaciones

## Conclusiones

1. CREDITOR centra su propuesta en las cuentas por pagar de la mype: proveedores, compras, abonos, saldo, comprobantes y exportación por moneda.
2. Los abonos sucesivos, los filtros compartidos entre lista, resumen y CSV y los préstamos con cuotas pactadas quedaron implementados y probados.
3. La arquitectura por capas y agregados mantiene las reglas de negocio en el dominio, con MySQL como motor de base de datos.
4. El Landing Page y una demostración de la aplicación están publicados en GitHub Pages; los Web Services se ejecutaron en el entorno de desarrollo.
5. Las pruebas de software confirman el funcionamiento; el valor para los segmentos requiere contraste con sesiones de validación.

### Contraste con el proceso Lean UX

| Elemento | Criterio de éxito definido | Evidencia disponible | Resultado |
|---|---|---|---|
| Problem Statement | En un piloto de 30 días con 5 negocios, 4 localizan saldo y vencimiento sin ayuda y 3 revisan cada semana durante 3 semanas. | Piloto no ejecutado. | No contrastado |
| H-01 (dashboard) | Revisión recurrente de obligaciones. | Funcionalidad implementada (US-004); sin medición con usuarios. | No contrastada |
| H-02 (registro de compra) | Registros más completos. | Funcionalidad implementada (US-005); sin medición. | No contrastada |
| H-03 (historial de abonos) | Verificación más sencilla del saldo. | Funcionalidad implementada (US-006/007); sin medición. | No contrastada |
| H-04 (préstamos) | Continuidad de uso cuando hay préstamos. | Funcionalidad implementada (US-009); sin medición. | No contrastada |
| H-05 (reportes) | Continuidad de uso en revisiones financieras. | Funcionalidad implementada (US-008); sin medición. | No contrastada |

Los assumptions sobre el comportamiento de S1 y S2 se mantienen abiertos.

## Recomendaciones

1. Publicar los Web Services con HTTPS y conectar la aplicación publicada.
2. Realizar las sesiones de validación con ambos segmentos y priorizar los hallazgos más severos.
3. Ejecutar el piloto de 30 días para medir las hipótesis H-01 a H-05.

### Roadmap

| Horizonte | Paso | Condición para avanzar |
|---|---|---|
| Entrega TB2 | Publicación de servicios, validación y videos finales. | Flujo compra–abono–saldo completado desde las URL públicas. |
| 1 a 3 meses | Piloto de 30 días con 5 mypes y corrección de hallazgos de severidad 3 y 4. | Medición de las hipótesis H-01 a H-03. |
| 3 a 6 meses | Recordatorios de vencimiento, recuperación de acceso y administración de usuarios en la interfaz. | Evidencia de uso semanal. |
| 6 a 12 meses | Pago de cuotas de préstamos, conciliación y modelo de suscripción. | Demanda y disposición de pago validadas. |

## Video About-the-Team

El video resume el trabajo del equipo y la experiencia de sus integrantes.

[![Video About-the-Team](https://img.youtube.com/vi/RItoiUdxaiA/hqdefault.jpg)](https://youtu.be/RItoiUdxaiA)

| Dato | Registro |
|---|---|
| Título | Video about the team - Creditor |
| URL | https://youtu.be/RItoiUdxaiA |
| Duración | 00:02:55 |

# Bibliografía

- Alegra. (s. f.). *Cuentas por pagar*. https://ayuda.alegra.com/es/cuentas-por-pagar
- Alegra. (s. f.). *Planes y precios de contabilidad en Perú*. https://www.alegra.com/peru/contabilidad/precios/
- Brown, S. (s. f.). *The C4 model for visualising software architecture*. https://c4model.com/
- Conventional Commits. (s. f.). *Conventional Commits 1.0.0*. https://www.conventionalcommits.org/en/v1.0.0/
- Driessen, V. (2010). *A successful Git branching model*. https://nvie.com/posts/a-successful-git-branching-model/
- Evans, E. (2003). *Domain-driven design: Tackling complexity in the heart of software*. Addison-Wesley.
- Google. (s. f.). *Google HTML/CSS style guide*. https://google.github.io/styleguide/htmlcssguide.html
- Google. (s. f.). *Google JavaScript style guide*. https://google.github.io/styleguide/jsguide.html
- Gothelf, J., & Seiden, J. (2021). *Lean UX: Designing great products with agile teams* (3rd ed.). O’Reilly Media.
- Microsoft. (s. f.). *C# coding conventions*. https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/coding-style/coding-conventions
- Ministerio de la Producción, OGEIEE. (2025). *Las Mipyme en cifras 2024*. https://www.producempresarial.pe/las-mipyme-en-cifras-2024/
- Odoo. (2026). *Loans*. https://www.odoo.com/documentation/19.0/applications/finance/accounting/payables/loans.html
- Odoo. (2026). *Vendor bills*. https://www.odoo.com/documentation/19.0/applications/finance/accounting/vendor_bills.html
- Odoo. (s. f.). *Planes y precios*. https://www.odoo.com/es/pricing
- Preston-Werner, T. (s. f.). *Semantic Versioning 2.0.0*. https://semver.org/
- PrimeTek. (s. f.). *PrimeVue documentation*. https://primevue.org/introduction/
- Schwaber, K., & Sutherland, J. (2020). *The Scrum guide*. https://scrumguides.org
- Universidad Peruana de Ciencias Aplicadas. (2026). *Final project statement, Applications Web, versión 1.0*. Documento del curso 1ASI0730, periodo 202620, 43 páginas.
- Vue.js. (s. f.). *Vue documentation*. https://vuejs.org/guide/introduction.html
- Zoho. (s. f.). *Vendor bills*. https://www.zoho.com/books/help/bills/
- Zoho. (s. f.). *Zoho Books pricing, US edition*. https://www.zoho.com/us/books/pricing/

# Anexos

## Anexo A. Videos de Exposiciones

| Entrega | Título del video |
|---|---|
| AV1 | upc-pre-202620-1asi0730-16127-creditor-expo-av1 |
| TB1 | upc-pre-202620-1asi0730-16127-creditor-expo-tb1 |
| AV2 | upc-pre-202620-1asi0730-16127-creditor-expo-av2 |
| TB2 | upc-pre-202620-1asi0730-16127-creditor-expo-tb2 |
