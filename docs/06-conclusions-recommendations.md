> Vista sincronizada del [informe canónico](../README.md), corte AV2 13/11/2026. Para editar contenido, modificar README y ejecutar `python tools/report/sync_chapters.py`.

# Conclusiones y recomendaciones

## Conclusiones

1. El núcleo CREDITOR conserva el objetivo de cuentas por pagar: proveedores, compras, abonos, saldo, documentos y exportación por negocio/moneda. Las rutas conectadas usan la API ASP.NET Core y el diseño visual existente.
2. Los abonos sucesivos se persisten como entidades nuevas. Los filtros de lista, resumen y CSV comparten criterios aplicados. Loans guarda cuotas mensuales acordadas; la tasa no activa una fórmula de amortización ni pago de cuotas.
3. El proveedor actual es MySQL. PostgreSQL conserva regresión histórica y SQLite un uso auxiliar. Las pruebas documentadas permiten revisar migraciones y datos ficticios; no demuestran transferencia de datos de motores anteriores ni garantizan casos no ejecutados.
4. DDD se refleja en capas, agregados y puertos. Payments pertenece a Purchase, Reporting es lectura y Treasury es otro contexto. Un abono no se convierte automáticamente en salida de efectivo.
5. La demo del navegador tiene funciones más amplias que la API. Facturas, cobros, promesas, transferencias, reversos y conciliación no se anuncian como backend terminado. La administración de usuarios y cotización externa tienen API, pero no pantalla conectada específica.
6. Investigación, pruebas de usabilidad, evidencia de colaboración y deployment tienen pendientes explícitos. La preparación técnica local y el informe coherente no sustituyen esas evidencias de AV2.

### Contraste con el proceso Lean UX

| Elemento | Criterio de éxito definido | Evidencia disponible | Resultado |
|---|---|---|---|
| Problem Statement | En un piloto de 30 días con 5 negocios, 4 localizan saldo y vencimiento sin ayuda y 3 revisan cada semana durante 3 semanas. | Piloto no ejecutado. | No contrastado |
| H-01 (dashboard) | Revisión recurrente de obligaciones. | Funcionalidad implementada (US-004); sin medición con usuarios. | No contrastada |
| H-02 (registro de compra) | Registros más completos. | Funcionalidad implementada (US-005); sin medición. | No contrastada |
| H-03 (historial de abonos) | Verificación más sencilla del saldo. | Funcionalidad implementada (US-006/007); sin medición. | No contrastada |
| H-04 (préstamos) | Continuidad de uso cuando hay préstamos. | Funcionalidad implementada (US-009); sin medición. | No contrastada |
| H-05 (reportes) | Continuidad de uso en revisiones financieras. | Funcionalidad implementada (US-008); sin medición. | No contrastada |

Los assumptions sobre el comportamiento de S1 y S2 permanecen abiertos: la investigación registra 3 entrevistas de S1 y 1 de S2 sin análisis codificado, y no hay entrevistas de validación. Las pruebas de software confirman reglas de funcionamiento, no valor para el usuario.

## Recomendaciones

1. Revisar los resultados y commits locales de develop, aceptar el alcance y probar la aplicación con el equipo antes de preparar una release.
2. Confirmar con el curso el uso de MySQL en lugar del diseño PostgreSQL anterior. Si se requieren datos previos, planificar una importación explícita y respaldos; cambiar la conexión no migra registros.
3. Completar las entrevistas y la validación por segmento, incluyendo comprensión de cuota/saldo/efectivo y filtros de exportación.
4. Registrar reuniones, tablero, revisión por pares y aportes con evidencia real. Los formatos preparados no sustituyen un Performance Report evaluado por el líder.
5. Decidir por backlog qué funciones de la demo pasarán al servidor; no sumar sus capacidades a las del workspace conectado en una exposición.
6. Publicar únicamente con autorización, documentando SHA, HTTPS, migraciones, salud, CORS y archivos privados. Los binarios PDF/PPTX anteriores conservan contenido histórico y deben regenerarse tras la revisión final si se usarán para AV2.

### Roadmap propuesto

| Horizonte | Paso | Condición para avanzar |
|---|---|---|
| Entrega TB2 | Publicar Web Services y aplicación conectada; completar validación y videos. | Flujo compra–abono–saldo completado desde las URL públicas. |
| 1 a 3 meses | Piloto de 30 días con 5 mypes y corrección de hallazgos de severidad 3 y 4. | Medición de las hipótesis H-01 a H-03. |
| 3 a 6 meses | Recordatorios de vencimiento, recuperación de acceso y administración de usuarios en la interfaz. | Evidencia de uso semanal. |
| 6 a 12 meses | Pago de cuotas de préstamos, conciliación y modelo de suscripción. | Demanda y disposición de pago validadas. |

## Video About-the-Team

El video resume el proceso de trabajo del equipo con escenas de sesiones reales, narración y el testimonio de cada integrante sobre sus actividades, el logro del Student Outcome y las competencias desarrolladas.

[![Cuadro del Video About-the-Team](https://img.youtube.com/vi/RItoiUdxaiA/hqdefault.jpg)](https://youtu.be/RItoiUdxaiA)

| Dato | Registro |
|---|---|
| Título en YouTube | Video about the team - Creditor |
| URL de YouTube | https://youtu.be/RItoiUdxaiA |
| Duración publicada (consultada el 29/11/2026) | 00:02:55 |
| URL en Microsoft Stream | Pendiente |
| Incrustado en el Landing Page | No |

**Pauta de secuencias propuesta para la versión final** (los tiempos definitivos se registran después de editar):

| Inicio (hh:mm:ss) | Sección |
|---|---|
| 00:00:00 | Presentación de la startup y del equipo |
| 00:00:30 | Retrospectiva grupal con escenas de trabajo (5 minutos) |
| 00:05:30 | Testimonio de Juan Manuel Santos Torres (1 minuto) |
| 00:06:30 | Testimonio de Miguel Angel Egocheaga Suyo (1 minuto) |
| 00:07:30 | Testimonio de Sebastián Gutarra Velapatiño (1 minuto) |
| 00:08:30 | Cierre |
