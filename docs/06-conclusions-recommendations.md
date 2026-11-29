> Vista sincronizada del [informe canónico](../README.md), Para editar contenido, modificar README y ejecutar `python tools/report/sync_chapters.py`.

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
