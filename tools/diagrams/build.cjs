// Renders the TB2 UX artifacts, flows and boards as PNG files from editable HTML.
// Usage: node tools/diagrams/build.cjs   (requires Playwright and Microsoft Edge)
const fs = require('node:fs/promises'), path = require('node:path'), os = require('node:os');
const { pathToFileURL } = require('node:url');
const root = path.resolve(__dirname, '../..');
const modules = process.env.CODEX_NODE_MODULES || path.join(os.homedir(), '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules');
const { chromium } = require(path.join(modules, 'playwright'));
const out = path.join(root, 'assets/tb2');

const css = `*{box-sizing:border-box;margin:0;padding:0}body{font-family:Arial,sans-serif;color:#172033;background:#F5F6FA;padding:32px;width:1500px}
h1{font-size:30px}h2{font-size:19px;margin-bottom:10px;color:#4338CA}.sub{color:#5D687C;font-size:17px;margin:6px 0 20px}
.card{background:#fff;border:1px solid #E5E8F0;border-radius:14px;padding:18px}ul{padding-left:20px}li{font-size:16px;line-height:1.5}p{font-size:16px;line-height:1.5}
.grid{display:grid;gap:16px}.note{margin-top:18px;font-size:14px;color:#5D687C}
table{width:100%;border-collapse:separate;border-spacing:8px}td,th{background:#fff;border:1px solid #E5E8F0;border-radius:10px;padding:12px;font-size:15px;vertical-align:top;line-height:1.45;text-align:left}th{background:#4338CA;color:#fff}th.row{background:#EEF0FF;color:#172033;width:150px}`;
const note = '<p class="note">CREDITOR · Elaboración propia</p>';
const list = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const card = (t, a, style = '') => `<div class="card" style="${style}"><h2>${t}</h2>${Array.isArray(a) ? list(a) : `<p>${a}</p>`}</div>`;

const personas = {
  rosa: { name: 'Rosa Vargas', seg: 'S1 · Dueña de mype comercial', photo: 'RV', quote: 'Necesito saber cuánto debo y qué vence primero antes de pagar.',
    demo: ['Edad: 35 a 50 años', 'Ubicación: Lima Metropolitana', 'Dispositivo principal: smartphone', 'Navegador: Chrome móvil'],
    bio: 'Dirige un negocio de abastecimiento y decide qué proveedores pagar cada semana. Apoya el registro en una persona de confianza.',
    goals: ['Priorizar pagos sin quedarse sin liquidez', 'Mantener la confianza de sus proveedores', 'Revisar saldos en pocos minutos'],
    pains: ['Información repartida en cuadernos, hojas y mensajes', 'Dudas sobre abonos ya realizados', 'Vencimientos que se detectan tarde'],
    tools: ['Cuaderno', 'Hojas de cálculo', 'WhatsApp', 'Banca móvil'], skills: [['Tecnología', 3], ['Finanzas', 3], ['Tiempo disponible', 2]] },
  diego: { name: 'Diego Gutiérrez', seg: 'S2 · Administrador o encargado de finanzas', photo: 'DG', quote: 'Cada abono debe quedar ligado a su compra y a su comprobante.',
    demo: ['Edad: 25 a 40 años', 'Ubicación: Lima Metropolitana', 'Dispositivo principal: laptop', 'Navegador: Chrome o Edge'],
    bio: 'Registra compras y pagos, concilia con proveedores y prepara información para el dueño y el área contable.',
    goals: ['Registrar compras completas el mismo día', 'Conciliar saldos con proveedores', 'Entregar reportes sin rehacerlos'],
    pains: ['Comprobantes difíciles de ubicar', 'Errores al sumar monedas o abonos', 'Consultas repetidas del dueño'],
    tools: ['Excel', 'Correo', 'Carpetas compartidas', 'Banca en línea'], skills: [['Tecnología', 4], ['Finanzas', 4], ['Tiempo disponible', 2]] },
};
const bar = ([n, v]) => `<p style="display:flex;justify-content:space-between;margin:6px 0">${n}<span>${'●'.repeat(v)}${'○'.repeat(5 - v)}</span></p>`;
const personaHtml = p => `<div style="display:flex;gap:20px;align-items:center;margin-bottom:20px"><div style="width:90px;height:90px;border-radius:50%;background:#4338CA;color:#fff;font-size:32px;display:flex;align-items:center;justify-content:center">${p.photo}</div><div><h1>${p.name}</h1><p class="sub" style="margin:4px 0">${p.seg} · Proto-persona</p><p><i>“${p.quote}”</i></p></div></div>
<div class="grid" style="grid-template-columns:1fr 1fr 1fr">${card('Perfil', p.demo)}${card('Contexto', p.bio)}${card('Habilidades', p.skills.map(bar).join(''))}${card('Objetivos', p.goals)}${card('Frustraciones', p.pains)}${card('Herramientas y canales', p.tools)}</div>${note}`;

const empathy = {
  rosa: ['Rosa Vargas (S1)', ['Decidir qué pagar esta semana'], ['“¿Cuánto le debemos todavía?”', '“Mándame la foto del voucher”'], ['Facturas y cuadernos dispersos', 'Mensajes de proveedores'], ['Pregunta, suma y confirma antes de pagar'], ['Recordatorios de proveedores', 'Consejos de su contador'], ['Preocupación por olvidar un vencimiento', 'Necesidad de control'], ['Pagar dos veces o tarde', 'Perder crédito comercial'], ['Ver saldos y fechas en un solo lugar']],
  diego: ['Diego Gutiérrez (S2)', ['Registrar y conciliar sin errores'], ['“Falta el comprobante”', '“El saldo no coincide”'], ['Hojas de cálculo con varias versiones', 'Correos y fotos de vouchers'], ['Registra, busca respaldos y corrige'], ['Pedidos urgentes del dueño', 'Observaciones contables'], ['Presión por la exactitud', 'Cansancio por tareas repetidas'], ['Errores de digitación', 'Retrabajo al preparar reportes'], ['Historial trazable y exportación filtrada']],
};
const empathyHtml = e => `<h1>Empathy Map · ${e[0]}</h1><p class="sub">¿Qué necesita hacer? ${e[1][0]}.</p><div class="grid" style="grid-template-columns:1fr 1fr 1fr">${card('¿Qué dice?', e[2])}${card('¿Qué ve?', e[3])}${card('¿Qué hace?', e[4])}${card('¿Qué escucha?', e[5])}${card('¿Qué piensa y siente?', e[6])}<div></div>${card('Pains', e[7], 'border-color:#F59E0B')}${card('Gains', e[8], 'border-color:#10B981')}</div>${note}`;

const journeys = {
  rosa: ['Rosa · Decidir el pago semanal a proveedores', ['Detectar compromiso', 'Reunir información', 'Calcular saldo', 'Decidir y pagar', 'Confirmar'],
    [['Acciones', 'Recibe aviso del proveedor', 'Busca facturas y mensajes', 'Resta abonos a mano', 'Autoriza el pago', 'Pide el voucher'],
     ['Puntos de contacto', 'Llamada, WhatsApp', 'Cuaderno, carpetas', 'Calculadora, hoja', 'Banca móvil', 'WhatsApp'],
     ['Pensamientos', '“¿Cuándo vencía?”', '“¿Dónde está la factura?”', '“¿Ya abonamos?”', '“¿Alcanza el dinero?”', '“Que quede registrado”'],
     ['Emoción', '😟 Alerta', '😣 Confusión', '😕 Duda', '😬 Presión', '🙂 Alivio'],
     ['Oportunidad', 'Vencimientos visibles', 'Compra y respaldo unidos', 'Saldo calculado', 'Prioridad por fecha', 'Historial de abonos']]],
  diego: ['Diego · Registrar una compra y su abono', ['Recibir compra', 'Registrar', 'Pagar abono', 'Archivar respaldo', 'Preparar revisión'],
    [['Acciones', 'Recibe factura', 'Copia datos a la hoja', 'Anota importe pagado', 'Guarda foto del voucher', 'Filtra y arma resumen'],
     ['Puntos de contacto', 'Correo, papel', 'Excel', 'Banca en línea', 'Carpeta compartida', 'Excel, correo'],
     ['Pensamientos', '“¿Está completa?”', '“¿Ya la registré?”', '“¿A qué factura va?”', '“¿Con qué nombre?”', '“¿Cuadran los totales?”'],
     ['Emoción', '😐 Neutral', '😕 Duda', '😬 Cuidado', '😣 Fastidio', '😟 Presión'],
     ['Oportunidad', 'Campos mínimos', 'Referencia única', 'Validar sobreabono', 'Adjunto en el registro', 'Exportación filtrada']]],
};
const journeyHtml = j => `<h1>As-Is User Journey Map · ${j[0]}</h1><p class="sub">Recorrido actual, sin CREDITOR.</p><table><tr><th class="row">Etapa</th>${j[1].map(s => `<th>${s}</th>`).join('')}</tr>${j[2].map(r => `<tr><th class="row">${r[0]}</th>${r.slice(1).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>${note}`;

const impact = [
  ['BG-01 · 20 mypes registran una compra en 6 meses', [['Visitante', 'Comprende y entra a la aplicación', 'Landing con CTA', 'US-001, US-011'], ['Diego (S2)', 'Registra compras al ocurrir', 'Registro de compras', 'US-005']]],
  ['BG-02 · 12 mypes revisan cada semana por 4 semanas', [['Rosa (S1)', 'Revisa compromisos', 'Panel y cronograma', 'US-004, US-009'], ['Diego (S2)', 'Actualiza abonos y comparte', 'Historial y CSV', 'US-006, US-008']]],
  ['BG-03 · 4 de 5 localizan saldo en 2 minutos', [['Rosa (S1)', 'Explica el saldo sin otras fuentes', 'Detalle con historial', 'US-007']]],
];
const box = (t, c) => `<div style="background:${c};border-radius:10px;padding:12px;font-size:15px;display:flex;align-items:center">${t}</div>`;
const impactHtml = `<h1>Impact Map · CREDITOR</h1><p class="sub">Goal → Actor → Impact → Deliverable → User Stories</p>${impact.map(([g, rows]) => `<div style="display:grid;grid-template-columns:270px 1fr;gap:10px;margin-bottom:18px">${box(`<b>${g}</b>`, '#C7D2FE')}<div class="grid" style="gap:8px">${rows.map(r => `<div style="display:grid;grid-template-columns:170px 1fr 1fr 200px;gap:8px">${box(r[0], '#FDE68A')}${box(r[1], '#A7F3D0')}${box(r[2], '#BAE6FD')}${box(r[3], '#fff')}</div>`).join('')}</div></div>`).join('')}${note}`;

const board = (title, cols, foot) => `<h1>${title}</h1><p class="sub">${foot}</p><div class="grid" style="grid-template-columns:repeat(${cols.length},1fr);align-items:start">${cols.map(([n, items]) => `<div style="background:#E9ECF5;border-radius:14px;padding:12px;min-height:220px"><h2>${n} (${items.length})</h2>${items.map(([id, t, m]) => `<div class="card" style="padding:12px;margin-bottom:10px"><p><b>${id}</b> · ${t}</p><p style="color:#5D687C;font-size:13px">${m}</p></div>`).join('')}</div>`).join('')}</div><p class="note">CREDITOR · Tablero elaborado a partir del backlog textual del informe.</p>`;
const states = ['To-do', 'In-Process', 'To-Review', 'Done'];
const sprint = (n, items, status, extra = {}) => board(`Sprint ${n} Board`, states.map(s => [s, s === status ? items : (extra[s] || [])]), 'Estado de las tareas del sprint.');
const boards = {
  'product-backlog-board': board('Product Backlog Board', [
    ['Sprint 1', [['US-001', 'Conocer la propuesta', '3 SP'], ['US-002', 'Contacto de demostración', '5 SP'], ['US-003', 'Consultar condiciones', '2 SP'], ['US-010', 'Elegir idioma', '2 SP']]],
    ['Sprint 2', [['US-004', 'Consultar obligaciones', '8 SP'], ['US-005', 'Registrar compra', '8 SP'], ['US-006', 'Registrar abono', '5 SP'], ['US-007', 'Historial de abonos', '5 SP']]],
    ['Sprint 3', [['US-008', 'Exportar obligaciones', '5 SP'], ['US-009', 'Préstamos y cuotas', '8 SP'], ['US-012', 'Registro e inicio de sesión', '5 SP'], ['TS-001', 'API proveedores y compras', '8 SP'], ['TS-002', 'API de abonos', '8 SP'], ['TS-003', 'Contrato OpenAPI', '3 SP'], ['TS-004', 'API de identidad', '5 SP'], ['TS-005', 'API de préstamos', '5 SP'], ['TS-006', 'Cotización externa', '3 SP']]],
    ['Sprint 4', [['US-011', 'Acceso según segmento', '2 SP']]]], 'Historias agrupadas por sprint con sus Story Points.'),
  'sprint-1-board': sprint(1, [['T-LP-19', 'Configurar publicación', '4 h'], ['T-LP-20', 'Publicar y verificar', '2 h']], 'Done', {'To-Review': [['T-LP-01 a 03, 05, 07, 09, 11, 13, 15', 'Componentes del Landing Page', 'Código implementado'], ['T-LP-17', 'Documentar configuración', '6 h']], 'To-do': [['T-LP-04, 06, 08, 10, 12, 14, 16, 18', 'Ajustes y verificaciones', 'Reprogramadas']]}),
  'sprint-2-board': sprint(2, [['T2-01', 'Panel de obligaciones', '7 h'], ['T2-03', 'Registro de compra', '8 h'], ['T2-05', 'Registro de abono', '6 h'], ['T2-07', 'Detalle y calidad', '7 h'], ['T2-08', 'Landing y legales', '6 h'], ['T2-11', 'Informe', '5 h'], ['T2-12', 'Entregables', '4 h']], 'To-Review'),
  'sprint-3-board': sprint(3, [['US-006/007', 'Abonos sucesivos', 'TS-002'], ['US-004/008', 'Filtros y CSV', 'Lista, resumen y exportación'], ['US-009', 'Préstamos', 'Cuotas pactadas'], ['MySQL', 'Persistencia', 'Migraciones'], ['TS-003', 'Documentación', 'OpenAPI y Scalar'], ['Informe', 'Auditoría', 'Capítulos y modelos']], 'To-Review'),
  'sprint-4-board': sprint(4, [['T4-01', 'Actualizar Landing Page', 'Sebastián · 6 h'], ['T4-02', 'i18n y a11y', 'Sebastián · 5 h'], ['T4-03', 'Llamados a la acción', 'Juan Manuel · 4 h'], ['T4-04', 'Publicar vistas conectadas', 'Sebastián · 8 h'], ['T4-05', 'Verificar compra', 'Juan Manuel · 6 h'], ['T4-06', 'Verificar abonos', 'Miguel · 6 h'], ['T4-07', 'Desplegar Web Services', 'Miguel · 8 h'], ['T4-08', 'Publicar documentación', 'Miguel · 4 h']], 'In-Process', {'To-do': [['T4-09', 'Entrevistas de validación', 'Juan Manuel · 8 h'], ['T4-10', 'Videos finales', 'Equipo · 8 h']]}),
};

// Low-fidelity wireframes for the screens that had none.
const block = (h, label = '', extra = '') => `<div style="height:${h}px;border:2px dashed #8A94A8;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:15px;color:#475569;margin-bottom:12px;${extra}">${label}</div>`;
const screen = (w, title, body) => `<div style="width:${w}px;background:#fff;border:2px solid #475569;border-radius:16px;padding:18px"><h2 style="color:#172033">${title}</h2>${body}</div>`;
const signIn = w => screen(w, 'Acceso al negocio', block(44, 'Logo CREDITOR · idioma') + block(48, 'Correo electrónico') + block(48, 'Contraseña') + block(40, 'Mensaje de error asociado') + block(48, 'Botón: Iniciar sesión', 'background:#E5E8F0') + block(40, 'Enlace: Registrar mi negocio'));
const loans = (w, mobile) => screen(w, 'Préstamos y cuotas', block(44, 'Navegación') + block(48, 'Botón: Nuevo préstamo', 'background:#E5E8F0') + `<div style="display:grid;grid-template-columns:${mobile ? '1fr' : '1fr 2fr'};gap:12px"><div>${block(70, 'Préstamo A · principal')}${block(70, 'Préstamo B · principal')}</div><div>${block(60, 'Detalle: moneda, tasa informativa, próximo vencimiento')}${block(180, 'Tabla de cuotas: número · fecha · importe')}</div></div>` + block(40, 'Estado vacío o error de lectura'));
const wire = {
  'wireframe-sign-in-desktop-mobile': `<h1>Wireframes · Acceso (US-012)</h1><p class="sub">Escritorio y móvil.</p><div style="display:flex;gap:40px;align-items:flex-start">${signIn(760)}${signIn(390)}</div>`,
  'wireframe-loans-desktop-mobile': `<h1>Wireframes · Préstamos (US-009)</h1><p class="sub">Escritorio y móvil.</p><div style="display:flex;gap:40px;align-items:flex-start">${loans(920, false)}${loans(390, true)}</div>`,
};

// Wireflows and user flows reuse the project's own screens.
const asset = p => pathToFileURL(path.join(root, p)).href;
const step = (img, label) => `<figure style="width:420px"><img src="${asset(img)}" style="width:100%;height:330px;object-fit:contain;object-position:top;border:1px solid #CBD2E1;border-radius:10px;background:#fff"><figcaption style="font-size:15px;margin-top:6px">${label}</figcaption></figure>`;
const arrow = t => `<div style="align-self:center;text-align:center;font-size:13px;width:70px">${t}<div style="font-size:34px;color:#4338CA">→</div></div>`;
const flow = (title, goal, happy, alt) => `<h1>${title}</h1><p class="sub">User goal: ${goal}</p><h2>Happy path</h2><div style="display:flex;gap:10px;margin-bottom:24px">${happy.map((s, i) => (i ? arrow(s[2]) : '') + step(s[0], s[1])).join('')}</div><h2 style="color:#B45309">Unhappy path</h2><div style="display:flex;gap:10px">${alt.map((s, i) => (i ? arrow(s[2]) : '') + step(s[0], s[1])).join('')}</div>`;
const w = n => `assets/ux/tb1/wireframe-${n}.png`, m = n => `assets/ux/tb1/frontend-${n}.png`;
const flows = {
  'wireflow-purchase': flow('Wireflow · Registrar compra (US-005)', 'Diego registra una compra a crédito.', [[w('list'), '1. Lista de compras'], [w('purchase'), '2. Formulario', 'Nueva compra'], [w('detail'), '3. Detalle guardado', 'Confirmar']], [[w('purchase'), '2a. Datos inválidos'], [w('purchase'), '2b. Corrige y conserva campos', 'Error'] ]),
  'wireflow-payment': flow('Wireflow · Registrar abono (US-006)', 'Diego reduce el saldo con un abono.', [[w('detail'), '1. Detalle de compra'], [w('payment'), '2. Formulario de abono', 'Abonar'], [w('detail'), '3. Saldo actualizado', 'Confirmar']], [[w('payment'), '2a. Importe mayor al saldo'], [w('payment'), '2b. Corrige el importe', 'Rechazo']]),
  'wireflow-review': flow('Wireflow · Consultar obligaciones (US-004 y US-007)', 'Rosa identifica saldo y vencimiento.', [[w('dashboard'), '1. Resumen'], [w('list'), '2. Lista filtrada', 'Ver compras'], [w('detail'), '3. Historial', 'Elegir compra']], [[w('list'), '2a. Sin coincidencias'], [w('list'), '2b. Filtros limpios', 'Limpiar']]),
  'userflow-purchase': flow('User Flow · Registrar compra (US-005)', 'Diego registra una compra a crédito.', [[m('dashboard-en'), '1. Resumen: New purchase'], [m('purchase-new-en'), '2. Completa datos válidos', 'Nueva'], [m('detail-es'), '3. Compra con saldo total', 'Guardar']], [[m('purchase-new-en'), '2a. Formulario'], [m('purchase-error-en'), '2b. Error y datos conservados', 'Inválido']]),
  'userflow-payment': flow('User Flow · Registrar abono (US-006)', 'Diego registra un pago parcial.', [[m('detail-es'), '1. Detalle'], [m('balance-es'), '2. Saldo resultante', 'Abono válido'], [m('history-es'), '3. Historial', 'Revisar']], [[m('detail-es'), '1a. Detalle'], [m('payment-error-form'), '1b. Sobreabono rechazado', 'Excede']]),
  'userflow-review': flow('User Flow · Consultar obligaciones (US-004 y US-007)', 'Rosa revisa lo pendiente.', [[m('dashboard-en'), '1. Resumen por moneda'], [m('detail-es'), '2. Detalle de compra', 'Elegir'], [m('history-es'), '3. Composición del saldo', 'Historial']], [[m('dashboard-en'), '1a. Resumen'], ['assets/evidence/2026-11-29/app-purchase-not-found.png', '1b. Compra inexistente: estado y retorno', 'No existe']]),
};

// Commit chart computed from the Git history.
const { execFileSync } = require('node:child_process');
function commitChart() {
  const log = execFileSync('git', ['-C', root, 'log', '--no-merges', '--format=%an|%ad', '--date=format:%Y-%m', 'HEAD'], { encoding: 'utf8' }).trim().split('\n');
  const who = n => /JuanManuel/i.test(n) ? 'Juan Manuel Santos' : /Gutarra/i.test(n) ? 'Sebastián Gutarra' : 'Miguel Egocheaga';
  const data = {}; for (const l of log) { const [n, d] = l.split('|'); data[who(n)] ??= {}; data[who(n)][d] = (data[who(n)][d] || 0) + 1; }
  const months = [...new Set(log.map(l => l.split('|')[1]))].sort(), colors = ['#4338CA', '#0EA5E9', '#F59E0B', '#10B981'];
  const max = Math.max(...Object.values(data).map(v => Object.values(v).reduce((a, b) => a + b, 0)));
  return `<h1>Commits por integrante · upc-project-report</h1><p class="sub">Sin merges. Fuente: git log de develop al generar el gráfico.</p>${Object.entries(data).sort().map(([n, v]) => `<div style="display:flex;align-items:center;gap:14px;margin-bottom:16px"><div style="width:220px;font-size:18px">${n}</div><div style="display:flex;width:1050px;height:44px">${months.map((mo, i) => v[mo] ? `<div title="${mo}" style="width:${v[mo] / max * 1050}px;background:${colors[i % 4]};color:#fff;display:flex;align-items:center;justify-content:center;font-size:15px">${v[mo]}</div>` : '').join('')}</div><b>${Object.values(v).reduce((a, b) => a + b, 0)}</b></div>`).join('')}<p style="margin-top:12px">${months.map((mo, i) => `<span style="color:${colors[i % 4]}">■</span> ${mo}&nbsp;&nbsp;`).join('')}</p>`;
}

(async () => {
  const pages = {
    ...Object.fromEntries(Object.entries(personas).map(([k, v]) => [`persona-${k}`, personaHtml(v)])),
    ...Object.fromEntries(Object.entries(empathy).map(([k, v]) => [`empathy-${k}`, empathyHtml(v)])),
    ...Object.fromEntries(Object.entries(journeys).map(([k, v]) => [`journey-${k}`, journeyHtml(v)])),
    'impact-map': impactHtml, ...boards, ...wire, ...flows, 'commits-by-member': commitChart(),
  };
  await fs.mkdir(out, { recursive: true });
  const tmp = path.join(os.tmpdir(), 'creditor-diagram.html');
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const page = await browser.newPage({ viewport: { width: 1500, height: 200 } });
  for (const [name, body] of Object.entries(pages)) {
    await fs.writeFile(tmp, `<!doctype html><meta charset="utf-8"><style>${css}</style><body>${body}</body>`);
    await page.goto(pathToFileURL(tmp).href);
    await page.screenshot({ path: path.join(out, name + '.png'), fullPage: true });
    const broken = await page.$$eval('img', e => e.filter(i => !i.naturalWidth).map(i => i.src));
    if (broken.length) throw new Error(`${name}: missing ${broken}`);
  }
  await browser.close();
  console.log(Object.keys(pages).length, 'images');
})().catch(e => { console.error(e); process.exit(1); });
