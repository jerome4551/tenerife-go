#!/usr/bin/env node
/* probar_cuerpo.js — «Su cuerpo» dentro de la app: se abre desde la tarjeta de la pestaña Cuerpo
 * del perfil, a pantalla completa, y se usa de verdad, en los once idiomas.
 *
 *     node tools/probar_cuerpo.js PUERTO
 *
 * Son las pruebas de la entrega del cuerpo (probar_prototipo.js: las del 24 de octubre de 2026 y,
 * desde el 31, las 166 del diseño nuevo), pasadas del prototipo a la app el 31 de octubre: el
 * idioma se cambia con setLang(); y el ejemplo se escribe en tenerife.cuerpo como lo escribia el
 * prototipo (series inventadas, solo para la prueba), y su «Empezar vacío» lo quita. Lo que solo
 * tenia sentido en el prototipo, la pagina sin historial, se cambia por lo de la app:
 *   - desde el 6 de noviembre de 2026 (el bloque 2 del rediseño; del 1 al 6, «Su cuerpo» iba dentro
 *     de la pestaña Cuerpo del perfil), la tarjeta de la pestaña lleva el personaje en pequeño y su
 *     «Abrir» pone «Su cuerpo» encima del perfil, a pantalla completa, con su flecha de vuelta (1);
 *     arriba, la escena (el cielo, el sol de siete rayos, el Teide, las nubes y Las Cañadas) con el
 *     personaje grande dentro, en una sola vista, y «Girar» con la otra en pequeño (1, 4 y 6); el
 *     tema Día por defecto, y Noche con su boton, recordado en el dispositivo (10e); los 12 grupos
 *     en una rejilla (4c); la hoja de un grupo con su marcador, «+ 1 serie», «+3» y «−» con deshacer
 *     (5); «Las cifras», con la recomendacion, la referencia del ACSM y las fuentes (10f); Escape, la
 *     flecha y «atras» cierran la pantalla y dejan el perfil (10); la cabecera en cristal sobre la
 *     escena y opaca al bajar, y la barra de modos fija abajo (20); y a 359, 360, 430 y 820 px (21);
 *   - con «Su cuerpo» cargado antes que el perfil, el Escape de una hoja la cierra solo a ella
 *     (10d); y un «atras» de varios pasos de golpe cierra todo lo que quedaba encima (12);
 *   - si el modulo no llega, la tarjeta queda sin el personaje y «Abrir» lo dice, y con red otra
 *     vez lo pone (10b);
 *   - la seguridad (13): un fichero de ejercicios con HTML en un nombre y en un paso, y con
 *     enlaces javascript: y http: en las fuentes, no ejecuta nada: el nombre y el paso salen como
 *     texto y esos dos enlaces no salen; lo guardado con HTML, tampoco;
 *   - las fuentes en cada idioma (14): las notas que la entrega escribio en castellano en los
 *     titulos de las 961 fuentes («conjunto de datos», «folleto…», «barra»…) salen traducidas en
 *     los otros diez idiomas, sin navegador (con la tabla y la funcion del propio modulo) y en una
 *     ficha de verdad en tres idiomas;
 *   - los menores (15): el prototipo escribe el año de nacimiento a mano en tenerife.perfil (4c);
 *     aqui se escribe en el formulario del perfil, el de verdad, y se guarda con su boton, y «Su
 *     cuerpo», en la misma pestaña, se repinta en el acto: con 15 años, ni la marca del 10 ni su
 *     texto, y la recomendacion de su edad; con 30, o sin año, la marca vuelve;
 *   - desde el 3 de noviembre de 2026, lo nuevo de la entrega del 1 (18), dentro de la pestaña:
 *     «Preguntar», con sus respuestas de datos/cuerpo/ y la frase de la IA; lo que se escribe, como
 *     texto (un <img onerror> ni se pinta ni se ejecuta); una urgencia, con el 112; el panel SOS
 *     encima desde una respuesta, y su «atras» y su Escape lo cierran solo a el (el perfil, «Su
 *     cuerpo» y la conversacion siguen); «Comida», apagado hasta que se enciende, con sus raciones
 *     y su borrar; «Su deporte», con su guia y sus grupos en el personaje; abrirCuerpo() con un modo
 *     o una pregunta; el idioma con «Preguntar» abierto; y sin las respuestas, su aviso y
 *     «Reintentar» (18b). Y sin navegador (19): las respuestas y las guias que citan un texto de
 *     la pantalla, y la politica de privacidad que cita el boton de borrar, lo citan tal cual, en
 *     los once idiomas. Y al bajar por la pestaña, la cabecera y las pestañas del perfil quedan
 *     encima de «Su cuerpo», en sus cuatro modos, y por las esquinas de arriba de la barra pegada
 *     no asoma lo de debajo (20).
 *   - desde el 6 de noviembre de 2026, el bloque 1 del rediseño: en «Músculos», el maniqui lleva
 *     la cabeza de la persona en las dos vistas, arriba, encima de todo y sin recibir toques, y
 *     los colores de la leyenda y de las barras son los niveles del dibujo (4a); el maniqui
 *     pequeño de la hoja y los de la ficha de un ejercicio siguen sin cabeza (5 y 12b); en
 *     «Aspecto» no hay cabeza aparte (6); la cabeza lleva el aspecto que se elige (7); con el
 *     pelo largo, el toque llega al musculo de debajo y abre su hoja (7b); y la barra de
 *     «Comida» conserva su oro (18). Y el asistente, que decia «tres tonos de oro»: una pregunta
 *     por un color nuevo trae la respuesta de los colores, con los tres por su nombre (18); y, sin
 *     navegador, en los once idiomas, las seis respuestas que hablan del mapa no nombran el oro
 *     ni en lo que enseñan ni en lo que usan para buscar (ni, en chino, llaman «el color mas
 *     oscuro» al nivel mas alto), dicen rosa, naranja y amarillo por ese
 *     orden, y el buscador del propio modulo lleva a su respuesta las preguntas por cada color y
 *     la de por que el amarillo empieza en 10 (19b). Y la bandera de la playa: las preguntas por
 *     la bandera amarilla o la roja llevan a la respuesta del mar en los once idiomas (19c). Y el
 *     color del dibujo no es una urgencia: «¿por qué mi pecho está en naranja?» lleva a los colores,
 *     ninguna pregunta por el color de un grupo lleva a una urgencia, y el dolor de pecho sigue
 *     dando la suya (19d). Y el pecho apretado dicho de otra manera («mi pecho está apretado y me mareo»,
 *     «el pecho me duele mucho») da la urgencia en los once idiomas, y las frases normales con las mismas
 *     palabras no dan ninguna (19e). Y reanimar, dicho de otra manera («RCP paso a paso», «desfibrilador»),
 *     da la de «no respira» en los once idiomas, y los cursos o el desfibrilador implantado, ninguna (19f).
 *   - desde el 7 de noviembre de 2026, el bloque 3 del rediseño: el personaje en 3D (22), con el 3D
 *     encendido y eventos tactiles; todo lo demas corre con el 3D apagado (tenerife.cuerpo.3d = «no»),
 *     porque prueba el dibujo, que es la reserva del 3D y lo que sale donde no hay WebGL 2.
 *   - y el bloque 4 (la semana): las tres metas en vez de las tres cifras (4) y «Anotar movimiento»
 *     con su hoja, sus datos (mov), los puntos y los rayos de los dias con movimiento, los menores,
 *     lo roto, borrar, el asistente y los once idiomas (23).
 *   - el bloque 5 («Hoy en la isla» y «Cruce la isla», 24), el 6 (los sellos y la postal, 25) y el 7 (el
 *     movimiento deporte a deporte: los datos de cada uno, la intensidad y la meta, «Por deporte», el
 *     buceo y el avión, y lo que cada persona elige contar para el GR 131, 26).
 *   - y, desde el 15 de noviembre de 2026, los vídeos fáciles de encontrar (43): 🎬 detrás del nombre de los
 *     ejercicios con vídeo en las listas que abren su ficha, «Solo con vídeo» y «Ver el vídeo», en los once idiomas.
 *   - y, desde el 19 de noviembre de 2026 (bloque 1 de los deportes de interior), «Gimnasio» y «Calistenia» en «Su
 *     deporte»: sus fichas en los 11 idiomas (sin navegador) y en la pantalla, en cinco idiomas y a 320 px (44).
 *   - y, desde ese mismo día (bloque 2), los deportes de combate en «Su deporte» («Boxeo y kickboxing», «Jiu-jitsu, judo
 *     y lucha» y «Karate y taekwondo») y «Deportes de combate» en la hoja del movimiento: en los 11 idiomas (sin
 *     navegador) y en la pantalla, en cuatro idiomas y a 320 px (45).
 *   - y, desde ese mismo día (bloque 3a), «Escalada», «Yoga y Pilates» y «Entrenamiento funcional» en «Su deporte», el
 *     desplegable por grupos y «Entrenamiento funcional» en la hoja del movimiento: en los 11 idiomas (sin navegador)
 *     y en la pantalla, en cuatro idiomas y a 320 px (46).
 *   - y, desde ese mismo día (bloque 3b), «Baloncesto y voleibol», «Fútbol sala y balonmano», «Squash, bádminton y
 *     tenis de mesa» y «Baile y Zumba» en «Su deporte», el grupo «Deportes de equipo» del desplegable y sus cuatro
 *     entradas en la hoja del movimiento: en los 11 idiomas (sin navegador) y en la pantalla, en cuatro idiomas y a
 *     320 px (47).
 *   - y, desde el 20 de diciembre de 2026 (nota 146), los cinco fallos que salieron probando la web publicada y sus
 *     hermanos: el estiramiento que contaba como fuerza (y lo anotado antes de su marca), los kilómetros y el desnivel
 *     que volvían al vaciarlos, la ficha de la silla que decía «Fuera», lo que no vale en los campos de número de la
 *     ficha y las dos confirmaciones de borrado que seguían abiertas (48).
 *   - y, desde el 21 de diciembre de 2026 (nota 148), lo que esa nota dejó sin tocar: la frase del asistente sobre las series
 *     anotadas desde una ficha (las de un estiramiento se anotan aparte), en los once idiomas, y las tres fichas de toalla
 *     que decían solo «Fuera» y salen en «En casa» (49).
 *   - y, desde el 26 de diciembre de 2026 (nota 168), el buscador de todos los ejercicios, los filtros que dicen lo que dejan fuera (y los
 *     que pone la app, solo para esa visita), el aviso de datos de «Evolución», la pista que no tapa la cabeza, el vídeo EN PAUSA (el paso
 *     entero, su dibujo, «Girar», la barra, la lupa, el botón que no tapa la cara), los nombres larguísimos a 320 px y el paso del dibujo
 *     al 3D sin un hueco (50).
 *   - y, desde el 27 de diciembre de 2026, corregir lo ya anotado: el lápiz de cada línea de «Lo último anotado», «Corregir» en la ficha, las
 *     dos filas de un ejercicio de dos grupos a la vez y solo lo que se cambia, «Deshacer», «Ver anteriores», a 320 px en los once idiomas, y
 *     la respuesta del asistente que lo explica (51).
 *   - y, del mismo día, la sesión de hoy, que no cambia a otra al anotar su primer ejercicio ni pierde los «Hoy no» de lo de ayer (52);
 *   - y la sesión guiada (53), «Empezar la sesión», con un reloj de la prueba y un sonido, una vibración y una pantalla encendida que
 *     apuntan lo que se les pide: cada serie con un toque, y las mismas filas que la ficha; el descanso de la pauta, alargado, acortado,
 *     saltado y acabado con el móvil dormido; el cronómetro de lo que se aguanta; las alternativas; «Deshacer»; dejarla de cuatro maneras
 *     y volver a donde se estaba; el final, y el estirar; sin sitio para guardar; a medianoche; y en los once idiomas a 320 × 568, todas
 *     sus caras: nada se sale, el botón a la vista y cada texto, el de su idioma;
 *   - y las dos esquinas de la hoja, que siguen con el velo detrás mientras algo se mueve dentro: el descanso y el vídeo (54).
 * Sin red de fuera, sin service worker, a 390 x 844.
 */
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const PUERTO = process.argv[2] || '8800';
const BASE = 'http://127.0.0.1:' + PUERTO;
let ok = 0, mal = 0;
function prueba(nombre, cond, extra) {
  if (cond) { ok++; console.log('  OK  ' + nombre); }
  else { mal++; console.log('  MAL ' + nombre + (extra ? '   -> ' + String(extra).slice(0, 400) : '')); }
}
/* con el personaje en 3D apagado (tenerife.cuerpo.3d = «no»): estas pruebas son las del dibujo, que es la
   reserva del 3D y lo que sale donde no hay WebGL 2; el 3D tiene las suyas (22), con el 3D encendido */
/* opc: tresD (el 3D encendido), fiesta (las celebraciones de los sellos; sin ella, TG_CUERPO_SIN_FIESTA, para que la
   tarjeta no se plante encima de lo que cada control toca), blob (deja pasar blob: y data:, la imagen de la postal),
   corta (una RegExp de lo que se corta), contexto (opciones del contexto) */
async function contexto(b, opc) {
  opc = opc || {};
  const ctx = await b.newContext(Object.assign({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', locale: 'es-ES' }, opc.contexto || {}));
  await ctx.route('**/*', r => { const u = r.request().url(); return (u.startsWith('http://127.0.0.1') || (opc.blob && /^(blob|data):/.test(u))) && !(opc.corta && opc.corta.test(u)) ? r.continue() : r.abort(); });
  await ctx.addInitScript(o => {
    try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); if (!o.tresD) localStorage.setItem('tenerife.cuerpo.3d', 'no'); } catch (e) {}
    if (!o.fiesta) window.TG_CUERPO_SIN_FIESTA = true;
  }, { tresD: !!opc.tresD, fiesta: !!opc.fiesta });
  return ctx;
}
/* los errores de la pagina; los fallos de carga se miran por la respuesta (asi se sabe que fichero era) */
function vigilar(pg, errores) {
  pg.on('pageerror', e => errores.push(e.message));
  pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errores.push('console: ' + m.text()); });
  pg.on('response', r => { if (r.status() >= 400 && r.url().startsWith(BASE) && !/favicon\.ico$/.test(r.url())) errores.push(r.status() + ' ' + r.url()); });
}
/* la app cargada y la bienvenida pasada */
async function abrirApp(pg) {
  await pg.goto(BASE + '/index.html', { waitUntil: 'load' });
  await pg.waitForFunction(() => typeof abrirPerfil === 'function' && typeof setLang === 'function' && typeof places !== 'undefined' && places.length > 100, null, { timeout: 30000 });
  if (await pg.locator('#v19-welcome:not(.hidden)').count()) { await pg.click('#v19-welcome-start'); await pg.waitForTimeout(1500); }
  await pg.evaluate(() => document.querySelectorAll('.v19-tour, .v19-tour-prompt, .v19-tour-overlay').forEach(e => e.remove()));
}
/* el perfil abierto, en su pestaña Cuerpo */
async function abrirPerfilCuerpo(pg) {
  await pg.evaluate(() => abrirPerfil());
  await pg.waitForFunction(() => window.TG_PERFIL && document.getElementById('perfil-panel') && !document.getElementById('perfil-panel').hidden, null, { timeout: 15000 });
  await pg.evaluate(() => TG_PERFIL.pestana('cuerpo')); await pg.waitForTimeout(200);
}
/* «Su cuerpo», a pantalla completa encima del perfil (6 de noviembre de 2026, bloque 2): lo abre
   «Abrir» de la tarjeta de la pestaña Cuerpo, que ya lleva el personaje en pequeño (el modulo se
   pide al enseñar la pestaña). Del 1 al 6 se ponia solo dentro de la pestaña */
async function suCuerpo(pg) {
  await pg.waitForFunction(() => window.TG_CUERPO && document.querySelector('#tgp-cuerpo-mini svg'), null, { timeout: 15000 });
  if (!(await pg.evaluate(() => TG_CUERPO.abierto()))) await pg.click('#tgp-cuerpo-abrir');
  await pg.waitForFunction(() => TG_CUERPO.abierto() && !document.getElementById('cuerpo-panel').hidden, null, { timeout: 15000 });
  await pg.waitForTimeout(300);
}
/* sin nada anotado (el «Empezar vacío» del prototipo) */
async function vacio(pg) {
  await pg.evaluate(() => { localStorage.removeItem('tenerife.cuerpo'); TG_CUERPO.abrir(); });
  await pg.waitForTimeout(150);
}
async function idioma(pg, l) { await pg.evaluate(l => setLang(l), l); await pg.waitForTimeout(150); }
/* el ejemplo del prototipo, tal cual: inventado, para ver el mapa con niveles. Cada fila: hace
   cuantos dias, el ejercicio (o null si se anoto solo el grupo), sus grupos principales y las
   series; una anotacion por grupo principal. Con la pantalla abierta, abrir() vuelve a leerlo.
   mas (8-11-2026, bloque 6): lo demas que se guarda con el ejemplo; mas.mov va como filas
   [hace cuantos dias, tipo, minutos, km] (bloque 7: y, si hace falta, un quinto con lo demas de la
   anotacion, { int, des }) y lo demas (sellos, deporte, gr…) tal cual */
async function ejemplo(pg, mas) {
  await pg.evaluate(mas => {
    const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const hace = n => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
    const S = [[0, 'press-banca-barra', ['pecho'], 4], [0, 'press-hombros-mancuernas', ['hombros'], 3], [0, 'fondos-paralelas-triceps', ['triceps'], 3],
      [1, 'hip-thrust-barra', ['gluteos'], 5], [1, 'plancha-antebrazos', ['core'], 4], [1, 'elevacion-talones-de-pie', ['pantorrilla'], 3],
      [2, 'dominadas', ['dorsal'], 4], [2, 'remo-sentado-polea', ['espalda_alta', 'dorsal'], 4], [2, 'curl-mancuernas', ['biceps'], 3],
      [4, 'sentadilla-trasera-barra', ['cuadriceps', 'gluteos'], 5], [4, 'peso-muerto-rumano-barra', ['isquios', 'gluteos'], 4],
      [4, null, ['pantorrilla'], 3], [6, 'flexion', ['pecho'], 4], [6, null, ['hombros'], 3], [6, null, ['triceps'], 3],
      [6, 'prensa-piernas', ['cuadriceps', 'gluteos'], 4], [9, 'paseo-granjero', ['antebrazo'], 2]];
    const t = Date.now() - 1e6, series = [];
    S.forEach(x => x[2].forEach(g => { const s = { d: hace(x[0]), g, n: x[3], t: t + series.length }; if (x[1]) s.e = x[1]; series.push(s); }));
    const g = { v: 1, aspecto: TG_FIGURA.normaliza(null), series };
    if (mas) Object.keys(mas).forEach(k => { g[k] = k === 'mov' ? mas.mov.map((x, i) => Object.assign({ d: hace(x[0]), tipo: x[1], min: x[2], km: x[3], t: t + 500 + i }, x[4] || {})) : mas[k]; });
    localStorage.setItem('tenerife.cuerpo', JSON.stringify(g));
    TG_CUERPO.abrir();
  }, mas || null);
  await pg.waitForTimeout(200);
}

(async () => {
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium' });
  const ctx = await contexto(b);
  const pg = await ctx.newPage();
  const errores = [];
  vigilar(pg, errores);
  await abrirApp(pg); await abrirPerfilCuerpo(pg); await suCuerpo(pg);

  // 1. arranca sin errores: la tarjeta de la pestaña Cuerpo lleva el personaje en pequeño, y su «Abrir»
  //    pone «Su cuerpo» encima del perfil, a pantalla completa, con su flecha de vuelta (6-11-2026,
  //    bloque 2; decisión 2 de Jerome), en el tema Día, con la escena y el personaje grande dentro de ella
  prueba('sin errores al abrir', errores.length === 0, errores.join(' | '));
  const r1 = await pg.evaluate(() => {
    const p = document.getElementById('cuerpo-panel'), m = document.getElementById('tgp-cuerpo-mini'), t = document.getElementById('tgc-titulo'), e = document.getElementById('tgc-escena');
    const ve = n => !!n && n.getClientRects().length > 0, re = e.getBoundingClientRect(), rf = document.getElementById('tgc-fig').getBoundingClientRect(), rm = document.getElementById('tgc-modos').getBoundingClientRect();
    return { sitio: p.parentNode === document.body, visible: !p.hidden && ve(p), n: document.querySelectorAll('#cuerpo-panel').length, rol: p.getAttribute('role'), modal: p.getAttribute('aria-modal'),
      nivel: t.getAttribute('aria-level'), atras: ve(document.getElementById('tgc-back')) && document.getElementById('tgc-back').getAttribute('aria-label'),
      inerte: document.getElementById('perfil-panel').inert, estado: JSON.stringify(history.state),
      mini: !!m.querySelector('svg') && m.getAttribute('aria-hidden') === 'true', tema: p.getAttribute('data-tema'), guardado: localStorage.getItem('tenerife.cuerpo.tema'),
      cielo: !!document.querySelector('#tgc-cielo svg'), rayos: document.querySelectorAll('#tgc-cielo .tgc-rayo').length, escenaArriba: Math.round(re.top) === 0 && re.height >= 400 && re.height <= 600,
      figuraDentro: rf.top >= re.top && rf.bottom <= re.bottom + 1 && rf.height > re.height * 0.6, cabeza: document.querySelectorAll('#tgc-cara .tgf-cabeza').length,
      girar: ve(document.getElementById('tgc-girar')) && !!document.querySelector('#tgc-girar-mini svg'), modosAbajo: Math.round(rm.bottom) === innerHeight && getComputedStyle(document.getElementById('tgc-modos')).position === 'fixed' };
  });
  prueba('«Abrir» de la tarjeta: «Su cuerpo» encima del perfil, a pantalla completa, una sola vez (diálogo modal, título de nivel 1)', r1.sitio && r1.visible && r1.n === 1 && r1.rol === 'dialog' && r1.modal === 'true' && !r1.nivel, JSON.stringify(r1));
  prueba('su flecha de vuelta al perfil, el perfil inerte debajo y su entrada en el historial', r1.atras === 'Volver a su perfil' && r1.inerte === true && r1.estado === '{"tgPerfil":1,"tgCuerpo":1}', JSON.stringify(r1));
  prueba('la tarjeta de la pestaña lleva el personaje en pequeño, sin nada que leer (aria-hidden)', r1.mini, JSON.stringify(r1));
  prueba('el tema Día por defecto, sin nada guardado', r1.tema === 'dia' && r1.guardado === null, r1.tema + ' ' + r1.guardado);
  prueba('la escena arriba, de 400 a 600 px, con el cielo dibujado y sus siete rayos, y el personaje grande dentro, con su cabeza', r1.cielo && r1.rayos === 7 && r1.escenaArriba && r1.figuraDentro && r1.cabeza === 1, JSON.stringify(r1));
  prueba('«Girar» con la otra vista en pequeño, y la barra de modos fija abajo', r1.girar && r1.modosAbajo, JSON.stringify(r1));

  // 2. cada selector de TEXTOS da un solo elemento y cada clave existe en los 11 idiomas
  const r2 = await pg.evaluate(() => {
    const p = document.getElementById('cuerpo-panel'), malos = [];
    p.querySelectorAll('[data-tx],[data-tx-aria],[data-tx-ph]').forEach(n => ['data-tx', 'data-tx-aria', 'data-tx-ph'].forEach(at => { const k = n.getAttribute(at); if (k && !UI_TX[k]) malos.push('sin fila ' + k); }));
    return { n: p.querySelectorAll('[data-tx],[data-tx-aria]').length, ph: p.querySelectorAll('[data-tx-ph]').length, malos };
  });
  /* desde el 3 de noviembre, con «Comida», «Preguntar» y «Su deporte», 109; desde el 6 (bloque 2), con
     el tema, «Las cifras», «+ 1 serie», «+3» y la referencia corta, y sin el lema, los pies de las vistas
     ni el paso de la hoja, 108; desde el 7 (bloque 4), con las tres metas (su nombre y «Meta cumplida»,
     6), «Anotar movimiento» y su hoja (17) y sin las tres cifras de antes (3), 128; desde el 8 (bloque 5), con
     «Hoy en la isla» (el título y la etiqueta de la zona), «Cruce la isla» (el título y «Esquema») y con la nota de
     la hoja del movimiento puesta por código (dos notas), 131; desde el 8 (bloque 6), con «Sus sellos» (el título y el
     subtítulo) y «Su postal» (el título, el texto y «Crear mi postal»), 136; desde el 8 (bloque 7), con el desnivel
     (su nombre y sus «−» y «+»), la intensidad (su nombre, «Moderada» e «Intensa»), «Por deporte» y lo que cuenta
     para la travesía («Cuentan para su travesía», «A pie» y «siempre», para el lector), 146; desde el 8 (bloque 8), con
     «Su compañero de travesía» (el título, «A pie», «En bici» y la ayuda) y «Senderos de la isla» (el título), 151; y 2 placeholders (el
     del buscador de ejercicios y el de la pregunta) */
  prueba('textos fijos puestos (203 elementos, con la línea de la IA, desde el 10-11-2026 la pestaña «Evolución» y, desde el 12-11-2026, «Repeticiones» y «Peso (kg)» de la ficha, «En casa» de sus filtros y los cinco de «¿Qué entreno hoy?» y el título de «Su fuerza»; desde la nota 34, los cinco de las rutinas: «¿A qué nivel entrena?», «Su sesión de hoy», «¿Sin mancuernas, disco o banco?», «sin banda» y «cómo calentar» (166); desde la nota 40, los cuatro de los estiramientos: «¿Qué quiere hacer hoy?», «Sus estiramientos», «¿Tengo que estirar antes o después de entrenar?» y «Después: estire lo que ha trabajado» (170); desde el 15-11-2026, «Solo con vídeo» de los filtros y «Ver el vídeo» de la ficha (172); desde la nota 168, el buscador de todos los ejercicios, su atajo junto a la figura y «Quitar los filtros» (175); desde el 27-12-2026, los doce de corregir lo ya anotado: «Ver anteriores», «Corregir» y los diez de su formulario (187), y los dieciséis de la sesión guiada (203); y 3 placeholders)', r2.n === 203 && r2.ph === 3, r2.n + '/' + r2.ph);
  prueba('todas las claves fijas existen', r2.malos.length === 0, r2.malos.join(', '));
  const r2b = await pg.evaluate(() => {
    const L = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'], huecos = [];
    Object.keys(UI_TX).filter(k => k.indexOf('cuerpo') === 0).forEach(k => L.forEach(l => { if (!UI_TX[k][l]) huecos.push(k + '.' + l); }));
    return huecos;
  });
  prueba('ninguna fila sin idioma', r2b.length === 0, r2b.slice(0, 8).join(', '));

  // 3. los 11 idiomas: textos visibles, sin desborde horizontal, plurales bien
  for (const l of ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) {
    await idioma(pg, l); await pg.waitForTimeout(80);
    for (const m of ['musculos', 'aspecto']) {
      await pg.evaluate(mm => document.getElementById(mm === 'musculos' ? 'tgc-modo-m' : 'tgc-modo-a').click(), m);
      await pg.waitForTimeout(60);
      const r = await pg.evaluate(() => {
        /* nada pasa del borde de la pantalla (ni a la derecha ni a la izquierda) y la pantalla no se
           desplaza de lado. Lo de dentro de un svg no se mira: el sol y las nubes del cielo salen por
           los lados a propósito, recortados por la escena. Ni lo de dentro de una tira que se desliza
           de lado (overflow-x auto o scroll: la de los sellos, 8-11-2026, bloque 6) */
        const p = document.getElementById('cuerpo-panel'), b = p.getBoundingClientRect();
        const vacios = [...p.querySelectorAll('#tgc [data-tx], #tgc-modos [data-tx]')].filter(n => n.getClientRects().length && !n.textContent.trim()).map(n => n.id || n.className);
        const enTira = n => { for (let a = n.parentElement; a && a !== p; a = a.parentElement) { const o = getComputedStyle(a).overflowX; if (o === 'auto' || o === 'scroll') return true; } return false; };
        const anchos = [...p.querySelectorAll('#tgc *, #tgc-modos *')].filter(n => { if (!n.getClientRects().length || n.closest('svg')) return false; const x = n.getBoundingClientRect(); return (x.right > b.right + 0.5 || x.left < b.left - 0.5) && !enTira(n); })
          .map(n => n.id || (typeof n.className === 'string' ? n.className : '') || n.tagName).slice(0, 5);
        return { vacios, anchos, psw: p.scrollWidth, pcw: p.clientWidth, lang: p.getAttribute('lang') };
      });
      prueba(`${l}/${m}: sin textos vacíos`, r.vacios.length === 0, r.vacios.join(','));
      prueba(`${l}/${m}: sin desborde: nada pasa del borde de la pantalla y la pantalla no se desplaza de lado`, r.psw <= r.pcw && r.anchos.length === 0, `${r.psw}>${r.pcw} ${r.anchos.join(',')}`);
      prueba(`${l}: lang del panel`, r.lang === (l === 'zht' ? 'zh-Hant' : l === 'zh' ? 'zh-Hans' : l), r.lang);
    }
  }
  const pl = await pg.evaluate(() => { currentLang = 'pl'; const r = [1, 2, 5, 12, 22, 25].map(n => tx('cuerpoNSeries', { n })); currentLang = 'es'; return r; });
  prueba('polaco: seria/serie/serii', pl.join('|') === '1 seria|2 serie|5 serii|12 serii|22 serie|25 serii', pl.join('|'));
  /* y el rumano, con la regla de CLDR (el interruptor del rumano, 22-11-2026): 1 serie · 0, de 2 a 19 y las que acaban en
     01–19, serii · las demás, de serii */
  const roSeries = await pg.evaluate(() => { currentLang = 'ro'; const r = [1, 2, 19, 20, 101, 120].map(n => tx('cuerpoNSeries', { n })); currentLang = 'es'; return r; });
  prueba('rumano: serie/serii/de serii', roSeries.join('|') === '1 serie|2 serii|19 serii|20 de serii|101 serii|120 de serii', roSeries.join('|'));
  await idioma(pg, 'es'); await pg.evaluate(() => document.getElementById('tgc-modo-m').click());

  // 4. el ejemplo: niveles del mapa y las tres metas de la semana (7-11-2026, bloque 4: días con fuerza de 2,
  //    minutos de movimiento de 150 y grupos trabajados de 12, con su raya y su marca de cumplida; antes, tres cifras)
  await ejemplo(pg); await pg.waitForTimeout(200);
  const r4 = await pg.evaluate(() => {
    const meta = id => { const m = document.getElementById('tgc-meta-' + id); return { n: m.querySelector('.tgc-meta-n b').textContent, de: m.querySelector('.tgc-meta-de').textContent, hecha: m.classList.contains('hecha'), ok: !m.querySelector('.tgc-meta-ok').hidden, raya: m.querySelector('.tgc-meta-raya i').style.width, nombre: m.getAttribute('aria-label') }; };
    return {
      fuerza: meta('fuerza'), mov: meta('mov'), grupos: meta('grupos'), sinSeries: !document.getElementById('tgc-st-series'),
      niveles: Object.fromEntries([...document.querySelectorAll('#tgc-lista .tgc-fila')].map(b => [b.dataset.g, b.querySelector('.tgc-nivel').className.slice(-1)])),
      zonas: document.querySelectorAll('#tgc-cara .tgf-z').length, rayos: [...document.querySelectorAll('#tgc-cielo .tgc-rayo')].map(r => r.getAttribute('opacity') === '1' ? 1 : 0).join('')
    };
  });
  prueba('metas: 5 de 2 días con fuerza, cumplida, con la raya llena y su nombre', r4.fuerza.n === '5' && r4.fuerza.de === 'de 2 días con fuerza' && r4.fuerza.hecha && r4.fuerza.ok && r4.fuerza.raya === '100%' && r4.fuerza.nombre === 'Días con fuerza', JSON.stringify(r4.fuerza));
  prueba('metas: 0 de 150 min (el ejemplo no tiene; desde el bloque 7, «intensos ×2»: para un adulto, cada minuto intenso cuenta por dos), sin cumplir, con la raya vacía', r4.mov.n === '0' && r4.mov.de === 'de 150 min (intensos ×2)' && !r4.mov.hecha && !r4.mov.ok && r4.mov.raya === '0%' && r4.mov.nombre === 'Minutos de movimiento', JSON.stringify(r4.mov));
  prueba('metas: 11 de 12 grupos trabajados, sin cumplir, con la raya al 92 %', r4.grupos.n === '11' && r4.grupos.de === 'de 12 grupos trabajados' && !r4.grupos.hecha && r4.grupos.raya === '92%' && r4.grupos.nombre === 'Grupos trabajados', JSON.stringify(r4.grupos));
  prueba('metas: la cifra «Series» del resumen ya no está (las series siguen en cada grupo y en la hoja)', r4.sinSeries);
  prueba('niveles del ejemplo', JSON.stringify(r4.niveles) === JSON.stringify({ pecho: '2', dorsal: '2', espalda_alta: '1', hombros: '2', biceps: '1', triceps: '2', antebrazo: '0', core: '1', gluteos: '3', cuadriceps: '2', isquios: '1', pantorrilla: '2' }), JSON.stringify(r4.niveles));
  /* el sol: un rayo encendido por cada día con series en los últimos 7, del más antiguo (hace 6) a hoy */
  prueba('el sol: cinco rayos encendidos, los de los días con series (hace 6, 4, 2, 1 y hoy)', r4.rayos === '1010111', r4.rayos);
  /* una sola vista a la vez: la de espaldas, con «Girar» */
  const grFrente = await pg.evaluate(() => [...new Set([...document.querySelectorAll('#tgc-cara .tgf-z')].map(z => z.dataset.g))].sort().join(','));
  await pg.click('#tgc-girar'); await pg.waitForTimeout(400);
  const r4z = await pg.evaluate(() => ({ zonasE: document.querySelectorAll('#tgc-cara .tgf-z').length, grEsp: [...new Set([...document.querySelectorAll('#tgc-cara .tgf-z')].map(z => z.dataset.g))].sort().join(',') }));
  await pg.click('#tgc-girar'); await pg.waitForTimeout(400);
  prueba('zonas de frente y de espaldas', r4.zonas > 20 && r4z.zonasE > 20, r4.zonas + '/' + r4z.zonasE);
  const todos = [...new Set((grFrente + ',' + r4z.grEsp).split(','))].sort().join(',');
  prueba('los 12 grupos están en el dibujo', todos.split(',').length === 12, todos);

  // 4a. (6-11-2026, el bloque 1 del rediseño) en «Músculos», el maniquí lleva la cabeza de la persona, en
  //     la vista grande y en la pequeña de «Girar»: arriba, encima de todo y sin recibir toques (lo de
  //     debajo es el dibujo, no ella). Y los colores de la leyenda y de la rejilla son los niveles del dibujo
  const r4x = await pg.evaluate(() => {
    const f = [...document.querySelectorAll('#tgc-cara .tgf-cabeza')], e = [...document.querySelectorAll('#tgc-girar-mini .tgf-cabeza')], todas = f.concat(e);
    const hex = c => '#' + c.match(/\d+/g).slice(0, 3).map(x => (+x).toString(16).padStart(2, '0')).join('').toUpperCase();
    const N = TG_FIGURA.MUSC.nivel.map(c => c.toUpperCase());
    let arriba = false, debajo = false;
    if (f[0]) {
      const c = f[0].getBoundingClientRect(), svg = f[0].ownerSVGElement.getBoundingClientRect();
      arriba = c.top >= svg.top - 1 && c.bottom < svg.top + svg.height * 0.25 && c.width > 20;
      const bajo = document.elementFromPoint(c.left + c.width / 2, c.top + c.height / 2);
      debajo = !!bajo && !bajo.closest('.tgf-cabeza') && !!bajo.closest('#tgc-cara');
    }
    return { n: f.length + '/' + e.length, toques: todas.every(x => getComputedStyle(x).pointerEvents === 'none'),
      ultima: todas.every(x => x.ownerSVGElement.lastElementChild === x), arriba, debajo,
      ojos: (f[0] ? f[0].querySelectorAll('[fill="#FBF8F3"]').length : -1) + '/' + (e[0] ? e[0].querySelectorAll('[fill="#FBF8F3"]').length : -1),
      css: [0, 1, 2, 3].map(i => getComputedStyle(document.getElementById('cuerpo-panel')).getPropertyValue('--n' + i).trim().toUpperCase()).join(' '), dibujo: N.join(' '),
      leyenda: [0, 1, 2, 3].map(i => hex(getComputedStyle(document.getElementById('tgc-ley-' + i).previousElementSibling).backgroundColor)).join(' '),
      puntos: [...document.querySelectorAll('#tgc-lista .tgc-fila .tgc-nivel')].map(i => hex(getComputedStyle(i).backgroundColor) === N[+i.className.slice(-1)]) };
  });
  prueba('músculos: el maniquí lleva la cabeza de la persona, en la vista grande y en la pequeña de «Girar»', r4x.n === '1/1', r4x.n);
  prueba('músculos: la cabeza, arriba, encima de todo y sin recibir toques (debajo, el dibujo)', r4x.arriba && r4x.ultima && r4x.toques && r4x.debajo, JSON.stringify(r4x));
  prueba('músculos: de frente, con sus ojos; de espaldas (en «Girar»), sin ellos', r4x.ojos === '2/0', r4x.ojos);
  prueba('los colores de la pantalla (--n0 a --n3) son los niveles del dibujo', r4x.css === r4x.dibujo, r4x.css + ' / ' + r4x.dibujo);
  prueba('la leyenda y los 12 puntos de la rejilla, con el color de su nivel', r4x.leyenda === r4x.dibujo && r4x.puntos.length === 12 && r4x.puntos.every(Boolean), r4x.leyenda + ' / ' + r4x.puntos.join(','));

  // 4b. la semana día a día: 7 días, hoy marcado y elegido, sus cuentas cuadran con el resumen
  const r4b = await pg.evaluate(() => {
    const dias = [...document.querySelectorAll('#tgc-dias7 .tgc-dia')];
    const n = d => { const s = TG_CUERPO.estado().series; return s.filter(x => x.d === d).reduce((a, x) => a + x.n, 0); };
    return { n: dias.length, hoy: dias[6].getAttribute('aria-current') === 'date' && dias[6].getAttribute('aria-pressed') === 'true',
             suma: dias.reduce((a, b) => a + n(b.dataset.d), 0), conSeries: dias.filter(b => n(b.dataset.d) > 0).length,
             barras: dias.filter(b => !b.querySelector('.tgc-dia-barra').classList.contains('cero')).length,
             nombre: dias[6].getAttribute('aria-label'), txt: document.getElementById('tgc-dia-txt').textContent, grupos: document.getElementById('tgc-dia-grupos').textContent };
  });
  prueba('semana: 7 días, hoy marcado y elegido', r4b.n === 7 && r4b.hoy, JSON.stringify(r4b));
  prueba('semana: la suma de los días es la del resumen (76)', r4b.suma === 76, String(r4b.suma));
  prueba('semana: un día con barra por cada día con fuerza (5)', r4b.conSeries === 5 && r4b.barras === 5, r4b.conSeries + '/' + r4b.barras);
  prueba('semana: hoy, con sus series y sus grupos', /: 10 series$/.test(r4b.txt) && r4b.nombre === r4b.txt && r4b.grupos === 'Pecho, Hombros, Tríceps', r4b.txt + ' | ' + r4b.grupos);
  await pg.click('#tgc-dias7 li:nth-child(6) .tgc-dia'); await pg.waitForTimeout(60);
  const r4c = await pg.evaluate(() => ({ el: [...document.querySelectorAll('#tgc-dias7 .tgc-dia')].map(b => b.getAttribute('aria-pressed')).join(','),
    txt: document.getElementById('tgc-dia-txt').textContent, grupos: document.getElementById('tgc-dia-grupos').textContent }));
  prueba('semana: tocar ayer enseña ayer', r4c.el === 'false,false,false,false,false,true,false' && /: 12 series$/.test(r4c.txt) && r4c.grupos === 'Abdomen y lumbares, Glúteos y cadera, Pantorrillas y espinillas', JSON.stringify(r4c));
  await pg.click('#tgc-dias7 li:nth-child(4) .tgc-dia'); await pg.waitForTimeout(60);   // hace 3 días: el ejemplo no tiene nada
  prueba('semana: un día sin nada lo dice', await pg.evaluate(() => document.getElementById('tgc-dia-grupos').textContent === 'sin anotar' && /: 0 series$/.test(document.getElementById('tgc-dia-txt').textContent)));

  // 4c. (6-11-2026, bloque 2) los 12 grupos en una rejilla de tres columnas: cada botón, el nombre, el punto
  //     de su nivel con sus series y la última vez; los que tienen series, marcados. La referencia del ACSM
  //     (adultos) va en «Las cifras» y en la hoja de cada grupo
  const r4d = await pg.evaluate(() => {
    const filas = [...document.querySelectorAll('#tgc-lista .tgc-fila')], tops = filas.map(b => Math.round(b.getBoundingClientRect().top));
    const s = n => Number(n.querySelector('.tgc-fila-n').textContent.match(/\d+/)[0]);
    return { n: filas.length, columnas: new Set(tops.slice(0, 3)).size === 1 && tops[3] > tops[0], con: filas.filter(b => b.classList.contains('con')).length,
      bien: filas.every(b => b.classList.contains('con') === (s(b) > 0) && !!b.querySelector('.tgc-fila-dato .tgc-nivel') && !!b.querySelector('.tgc-fila-cuando')),
      nombre: filas[0].textContent.replace(/\s+/g, ' ').trim(), ref: document.getElementById('tgc-cifras-ref').hidden, hRef: document.getElementById('tgc-h-ref').hidden };
  });
  prueba('grupos: 12 botones en tres columnas, con el nombre, el punto de su nivel, las series y cuándo', r4d.n === 12 && r4d.columnas && r4d.bien, JSON.stringify(r4d));
  prueba('grupos: los 11 con series van marcados', r4d.con === 11, String(r4d.con));
  prueba('grupos: el botón dice el grupo, las series y cuándo', r4d.nombre === 'Pecho 8 series hoy', r4d.nombre);
  prueba('adultos: la referencia del ACSM, en «Las cifras» y en la hoja', !r4d.ref && !r4d.hRef, JSON.stringify(r4d));
  // de 14 a 17 años (perfil con el año de nacimiento): la recomendación de la OMS para su edad y sin la referencia del 10
  await pg.evaluate(() => { localStorage.setItem('tenerife.perfil', JSON.stringify({ nacimiento: new Date().getFullYear() - 15 })); TG_CUERPO.repintar(); });
  const r4e = await pg.evaluate(() => ({ ref: document.getElementById('tgc-cifras-ref').hidden, hRef: document.getElementById('tgc-h-ref').hidden,
    reco: document.getElementById('tgc-reco').textContent, cifras: document.getElementById('tgc-cifras-reco').textContent }));
  prueba('menores: sin la referencia del 10 (ni en «Las cifras» ni en la hoja), con la recomendación de su edad', r4e.ref && r4e.hRef && /5 a 17|3 días/.test(r4e.reco) && r4e.cifras === r4e.reco, JSON.stringify(r4e));
  await pg.evaluate(() => { localStorage.removeItem('tenerife.perfil'); TG_CUERPO.repintar(); });

  // 5. la hoja (6-11-2026, bloque 2): tocar el pecho en el dibujo; el marcador; «+ 1 serie», «+3», «−» y
  //    deshacer; borrar del historial y deshacer. La hoja sale abajo de la pantalla, el velo la cubre
  //    entera y lo de debajo (la pantalla y la barra de modos) queda inerte; al cerrarla, todo vuelve
  await pg.evaluate(() => { const z = document.querySelector('#tgc-cara .tgf-z[data-g="pecho"]'); z.dispatchEvent(new MouseEvent('click', { bubbles: true })); });
  await pg.waitForTimeout(300);
  prueba('la hoja se abre desde el dibujo', await pg.evaluate(() => !document.getElementById('tgc-hoja').hidden && document.getElementById('tgc-hoja-tit').textContent === 'Pecho'));
  prueba('el foco va a la hoja', await pg.evaluate(() => document.activeElement && document.activeElement.id === 'tgc-hoja-tit'));
  prueba('lo de debajo, inerte: la pantalla y la barra de modos', await pg.evaluate(() => document.getElementById('tgc').inert === true && document.getElementById('tgc-modos').inert === true));
  /* con la hoja ya subida (3 de noviembre de 2026): su animacion (tgc-sube, 320 ms) la trae desde
     28 px mas abajo, y a los 300 ms todavia le faltaban hasta 0,8 px; con el procesador ocupado,
     hasta 17,6, y «sale abajo de la pantalla» salia en rojo a ratos */
  await pg.evaluate(() => Promise.all(document.getElementById('tgc-hoja').getAnimations().map(a => a.finished)));
  const r5a = await pg.evaluate(() => {
    const h = document.getElementById('tgc-hoja').getBoundingClientRect(), v = document.getElementById('tgc-velo').getBoundingClientRect();
    return { abajo: Math.abs(h.bottom - innerHeight) <= 1, alto: h.height <= innerHeight * 0.8 + 1, velo: v.top <= 0 && v.bottom >= innerHeight && v.left <= 0 && v.right >= innerWidth,
      estado: JSON.stringify(history.state) };
  });
  prueba('la hoja sale abajo de la pantalla, de un 80 % como mucho (el dibujo asoma), y el velo la cubre entera', r5a.abajo && r5a.alto && r5a.velo, JSON.stringify(r5a));
  prueba('su entrada en el historial', r5a.estado === '{"tgPerfil":1,"tgCuerpo":1,"tgCuerpoHoja":1}', r5a.estado);
  prueba('selección marcada en el dibujo', await pg.evaluate(() => document.querySelectorAll('#tgc-cara .tgf-marca path').length > 0));
  const r5m = await pg.evaluate(() => ({ n: document.getElementById('tgc-h-series').textContent, nivel: document.getElementById('tgc-h-nivel').textContent, clase: document.getElementById('tgc-hoja-nivel').className,
    puntos: document.querySelectorAll('#tgc-diez i').length, llenos: document.querySelectorAll('#tgc-diez i.si.n2').length, mas: !!document.querySelector('#tgc-diez .mas'),
    menos: document.getElementById('tgc-menos').disabled, menosAria: document.getElementById('tgc-menos').getAttribute('aria-label'), hoy: document.getElementById('tgc-hoy').getAttribute('aria-pressed'),
    btn: document.getElementById('tgc-guardar-txt').textContent, tres: document.getElementById('tgc-mas3').textContent + '|' + document.getElementById('tgc-mas3').getAttribute('aria-label'),
    dias: document.getElementById('tgc-h-dias').textContent, ultima: document.getElementById('tgc-h-ultima').textContent }));
  prueba('el marcador: 8 series, «De 5 a 9» con el punto de su color, 8 de los 10 puntos llenos; 2/7 días y «hoy»', r5m.n === '8' && r5m.nivel === 'De 5 a 9' && /n2$/.test(r5m.clase) && r5m.puntos === 10 && r5m.llenos === 8 && !r5m.mas && r5m.dias === '2/7' && r5m.ultima === 'hoy', JSON.stringify(r5m));
  prueba('«+ 1 serie» y «+3» (tres series más); «−» (una serie menos) activo, porque hoy hay series; Hoy elegido', r5m.btn === '+ 1 serie' && r5m.tres === '+3|Tres series más' && !r5m.menos && r5m.menosAria === 'Una serie menos' && r5m.hoy === 'true', JSON.stringify(r5m));
  await pg.click('#tgc-ayer'); await pg.click('#tgc-guardar'); await pg.waitForTimeout(150);
  const r5 = await pg.evaluate(() => { const s = TG_CUERPO.estado().series, x = s[s.length - 1]; return { x, guardado: JSON.parse(localStorage.getItem('tenerife.cuerpo')).series.length, n: s.length, toast: document.getElementById('tgc-toast-txt').textContent }; });
  const ayer = await pg.evaluate(() => { const d = new Date(); d.setDate(d.getDate() - 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); });
  prueba('«+ 1 serie» con Ayer: 1 serie de pecho ayer', r5.x.g === 'pecho' && r5.x.n === 1 && r5.x.d === ayer, JSON.stringify(r5.x));
  prueba('guardado en el dispositivo', r5.guardado === r5.n);
  prueba('aviso de anotado', r5.toast === 'Pecho: 1 serie anotada', r5.toast);
  await pg.click('#tgc-mas3'); await pg.waitForTimeout(150);
  const r5b = await pg.evaluate(() => { const s = TG_CUERPO.estado().series, x = s[s.length - 1]; return { x, n: document.getElementById('tgc-h-series').textContent, clase: document.getElementById('tgc-hoja-nivel').className,
    llenos: document.querySelectorAll('#tgc-diez i.si.n3').length, mas: (document.querySelector('#tgc-diez .mas') || {}).textContent, toast: document.getElementById('tgc-toast-txt').textContent }; });
  prueba('«+3»: 3 series más de pecho ayer; el pecho sube a 12 (nivel 3): los 10 puntos llenos, en amarillo, y «+2»', r5b.x.g === 'pecho' && r5b.x.n === 3 && r5b.x.d === ayer && r5b.n === '12' && /n3$/.test(r5b.clase) && r5b.llenos === 10 && r5b.mas === '+2' && r5b.toast === 'Pecho: 3 series anotadas', JSON.stringify(r5b));
  await pg.click('#tgc-menos'); await pg.waitForTimeout(150);
  const r5c = await pg.evaluate(() => { const s = TG_CUERPO.estado().series, x = s[s.length - 1]; return { x, n: document.getElementById('tgc-h-series').textContent, toast: document.getElementById('tgc-toast-txt').textContent,
    btn: !document.getElementById('tgc-toast-btn').hidden && document.getElementById('tgc-toast-btn').textContent, series: s.length }; });
  prueba('«−»: una serie menos, de la última anotación de ayer (de 3 a 2): 11 series, y «Deshacer» en el aviso', r5c.x.n === 2 && r5c.x.d === ayer && r5c.n === '11' && r5c.toast === 'Pecho: una serie menos' && r5c.btn === 'Deshacer', JSON.stringify(r5c));
  await pg.click('#tgc-toast-btn'); await pg.waitForTimeout(150);
  prueba('deshacer la quitada: 12 otra vez, con la anotación de 3', await pg.evaluate(() => { const s = TG_CUERPO.estado().series; return document.getElementById('tgc-h-series').textContent === '12' && s[s.length - 1].n === 3; }));
  // «−» tres veces: la anotación de 3 baja a 2, a 1 y desaparece
  for (let i = 0; i < 3; i++) { await pg.click('#tgc-menos'); await pg.waitForTimeout(120); }
  const r5d = await pg.evaluate(() => { const s = TG_CUERPO.estado().series, x = s[s.length - 1]; return { ultima: x.n + ' ' + (x.d === new Date().toISOString().slice(0, 10) ? 'hoy' : 'otro'), n: document.getElementById('tgc-h-series').textContent, series: s.length, menos: document.getElementById('tgc-menos').disabled }; });
  prueba('«−» hasta el final: la anotación se va entera (9 series), queda la de 1 de ayer, y «−» sigue activo', r5d.series === r5c.series - 1 && r5d.n === '9' && r5d.ultima === '1 otro' && !r5d.menos, JSON.stringify(r5d));
  prueba('el pecho vuelve al nivel 2', await pg.evaluate(() => document.getElementById('tgc-hoja-nivel').classList.contains('n2')));
  const nAntes = r5d.series;
  await pg.click('.tgc-hist-x'); await pg.waitForTimeout(100);
  prueba('borrar una anotación del historial', await pg.evaluate(() => TG_CUERPO.estado().series.length) === nAntes - 1);
  await pg.click('#tgc-toast-btn'); await pg.waitForTimeout(100);
  prueba('deshacer la borrada', await pg.evaluate(() => TG_CUERPO.estado().series.length) === nAntes);
  // el foco no sale de la hoja
  await pg.focus('#tgc-hoja-cerrar');
  for (let i = 0; i < 25; i++) await pg.keyboard.press('Tab');
  prueba('el foco se queda en la hoja', await pg.evaluate(() => document.getElementById('tgc-hoja').contains(document.activeElement)));
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(150);
  prueba('Escape cierra la hoja; «Su cuerpo» y el perfil siguen abiertos', await pg.evaluate(() => document.getElementById('tgc-hoja').hidden && TG_CUERPO.abierto() && !document.getElementById('perfil-panel').hidden && JSON.stringify(history.state) === '{"tgPerfil":1,"tgCuerpo":1}'));
  prueba('lo de debajo vuelve a funcionar: ni la pantalla ni la barra de modos inertes, y sin selección en el dibujo', await pg.evaluate(() => document.getElementById('tgc').inert === false && document.getElementById('tgc-modos').inert === false && document.querySelectorAll('#tgc-cara .tgf-marca').length === 0));
  // desde la rejilla: un grupo sin series hoy («−» apagado), y uno que solo se ve de espaldas (el dibujo se da la vuelta)
  await pg.click('#tgc-lista .tgc-fila[data-g="antebrazo"]'); await pg.waitForTimeout(300);
  const r5e = await pg.evaluate(() => ({ tit: document.getElementById('tgc-hoja-tit').textContent, n: document.getElementById('tgc-h-series').textContent, nivel: document.getElementById('tgc-h-nivel').textContent,
    llenos: document.querySelectorAll('#tgc-diez i.si').length, menos: document.getElementById('tgc-menos').disabled }));
  await pg.click('#tgc-ayer'); await pg.waitForTimeout(100);
  const r5f = await pg.evaluate(() => document.getElementById('tgc-menos').disabled);
  prueba('desde la rejilla, los antebrazos: 0 series, «Ninguna», ningún punto lleno, y «−» apagado (hoy y ayer, sin nada que quitar)', r5e.tit === 'Antebrazos' && r5e.n === '0' && r5e.nivel === 'Ninguna' && r5e.llenos === 0 && r5e.menos && r5f, JSON.stringify(r5e));
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(150);
  /* un grupo que solo se ve de espaldas (el primero que no esté en la vista de frente: con el personaje de hoy, los glúteos) */
  const soloEspalda = r4z.grEsp.split(',').find(g => !grFrente.split(',').includes(g));
  await pg.click('#tgc-lista .tgc-fila[data-g="' + soloEspalda + '"]'); await pg.waitForTimeout(500);
  const r5g = await pg.evaluate(g => ({ tit: document.getElementById('tgc-hoja-tit').textContent, nombre: tx('cuerpoG_' + g), espalda: document.getElementById('tgc-giro').classList.contains('is-espalda') && document.querySelector('#tgc-cara svg').classList.contains('tgf-espalda'),
    marca: [...document.querySelectorAll('#tgc-cara .tgf-marca')].length > 0, desplazado: document.getElementById('cuerpo-panel').scrollTop }), soloEspalda);
  prueba('desde la rejilla, un grupo que solo se ve de espaldas (' + soloEspalda + '): el dibujo se da la vuelta, con el grupo marcado, y la pantalla sube arriba', !!soloEspalda && r5g.tit === r5g.nombre && r5g.espalda && r5g.marca && r5g.desplazado === 0, JSON.stringify(r5g));
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(150);
  await pg.click('#tgc-girar'); await pg.waitForTimeout(400);

  // 6. (6-11-2026, bloque 2) una sola vista, grande; «Girar» le da la vuelta y enseña la otra en pequeño,
  //    en «Músculos» y en «Aspecto»
  const vistaDe = () => pg.evaluate(() => ({ grande: document.querySelector('#tgc-cara svg').classList.contains('tgf-espalda') ? 'espalda' : 'frente',
    mini: document.querySelector('#tgc-girar-mini svg').classList.contains('tgf-espalda') ? 'espalda' : 'frente', giro: document.getElementById('tgc-giro').classList.contains('is-espalda'),
    aria: document.getElementById('tgc-girar').getAttribute('aria-label'), zonas: document.querySelectorAll('#tgc-cara .tgf-z').length, svgs: document.querySelectorAll('#tgc-giro svg').length,
    legible: document.querySelector('#tgc-cara svg').getAttribute('role') === 'img' && !!document.querySelector('#tgc-cara svg').getAttribute('aria-label') && document.querySelector('#tgc-girar-mini svg').getAttribute('aria-hidden') === 'true' }));
  if ((await vistaDe()).grande === 'espalda') { await pg.click('#tgc-girar'); await pg.waitForTimeout(400); }
  const r6 = await vistaDe();
  prueba('músculos: una sola vista, de frente, legible (con su nombre), y la de espaldas en pequeño en «Girar», sin nada que leer', r6.grande === 'frente' && r6.mini === 'espalda' && !r6.giro && r6.aria === 'Ver de espaldas' && r6.zonas > 20 && r6.svgs === 1 && r6.legible, JSON.stringify(r6));
  await pg.click('#tgc-girar'); await pg.waitForTimeout(400);
  const r6b = await vistaDe();
  prueba('girar: de espaldas, con la de frente en pequeño', r6b.grande === 'espalda' && r6b.mini === 'frente' && r6b.giro && r6b.aria === 'Ver de frente' && r6b.zonas > 20, JSON.stringify(r6b));
  await pg.click('#tgc-girar'); await pg.waitForTimeout(400);
  await pg.click('#tgc-modo-a'); await pg.waitForTimeout(300);
  const r6c = await pg.evaluate(() => ({ zonas: document.querySelectorAll('#tgc-cara .tgf-z').length, cabezas: document.querySelectorAll('#tgc-giro .tgf-cabeza').length, svgs: document.querySelectorAll('#tgc-giro svg').length,
    escena: !document.getElementById('tgc-escena').hidden, pegada: getComputedStyle(document.getElementById('tgc-escena')).position }));
  prueba('aspecto: el personaje de siempre (sin zonas ni cabeza aparte), en la escena, que se queda pegada arriba', r6c.zonas === 0 && r6c.cabezas === 0 && r6c.svgs === 1 && r6c.escena && r6c.pegada === 'sticky', JSON.stringify(r6c));
  await pg.click('#tgc-girar'); await pg.waitForTimeout(400);
  const r6d = await vistaDe();
  prueba('aspecto: «Girar» le da la vuelta', r6d.grande === 'espalda' && r6d.giro && r6d.aria === 'Ver de frente', JSON.stringify(r6d));
  await pg.click('#tgc-girar'); await pg.waitForTimeout(400);
  await pg.click('#tgc-modo-m'); await pg.waitForTimeout(100);

  // 7. el aspecto: cambiar y que se guarde
  await pg.click('#tgc-modo-a'); await pg.waitForTimeout(100);
  await pg.click('label:has(#tgc-pelo-afro)'); await pg.click('label:has(#tgc-arriba-tirantes)'); await pg.click('label:has(#tgc-piel-8)');
  await pg.click('label:has(#tgc-protesis-pierna_izq)');
  const r7 = await pg.evaluate(() => ({ a: TG_CUERPO.estado().aspecto, g: JSON.parse(localStorage.getItem('tenerife.cuerpo')).aspecto }));
  prueba('aspecto cambiado', r7.a.pelo === 'afro' && r7.a.arriba === 'tirantes' && r7.a.piel === 8 && r7.a.protesis === 'pierna_izq', JSON.stringify(r7.a));
  prueba('aspecto guardado', JSON.stringify(r7.a) === JSON.stringify(r7.g));
  /* la tarjeta del perfil es oscura: el personaje en pequeño va con el ambiente de la noche aunque la
     pantalla esté en Día, y el ambiente de la pantalla vuelve después */
  prueba('el personaje en pequeño para la tarjeta del perfil (TG_CUERPO.mini), con el aspecto nuevo y el ambiente de la noche', await pg.evaluate(() => {
    const t = document.createElement('span'), m = document.createElement('span'), A = TG_FIGURA.AMB, dia = Object.assign({}, A);
    Object.assign(A, { halo: '#7193C4', haloOp: 0.3, suelo: '#000000', sueloOp: 0.42 });
    t.innerHTML = TG_FIGURA.svg({ vista: 'frente', modo: 'aspecto', aspecto: TG_CUERPO.estado().aspecto, id: 'tgc-mini', viewBox: '110 20 180 300' });
    Object.assign(A, dia);
    TG_CUERPO.mini(m);
    return !!m.querySelector('svg') && m.innerHTML === t.innerHTML && A.halo === '#FFFFFF' && A.halo === dia.halo;
  }));
  await pg.click('label:has(#tgc-arriba-sin)');
  prueba('sin camiseta: se esconde su color', await pg.evaluate(() => document.getElementById('tgc-op-arribaColor').hidden));
  await pg.click('label:has(#tgc-calzado-descalzo)');
  prueba('descalzo: se esconde el color del calzado', await pg.evaluate(() => document.getElementById('tgc-op-calzadoColor').hidden));
  const antes = await pg.evaluate(() => JSON.stringify(TG_CUERPO.estado().aspecto));
  await pg.click('#tgc-azar');
  const r7b = await pg.evaluate(() => TG_CUERPO.estado().aspecto);
  prueba('al azar no toca la prótesis', r7b.protesis === 'pierna_izq');
  prueba('al azar cambia algo', JSON.stringify(r7b) !== antes);
  // con la prótesis, la pantorrilla izquierda no tiene zona
  await pg.click('#tgc-modo-m'); await pg.waitForTimeout(100);
  prueba('prótesis: sin zona de pantorrilla en ese lado', await pg.evaluate(() => {
    // la mitad de las de frente (con el personaje de 35 músculos, 4 de las 8: tibial, peroneos, gemelo y sóleo)
    const n = document.querySelectorAll('#tgc-cara .tgf-z[data-g="pantorrilla"]').length;
    const todas = (TG_FIGURA.svg({ vista: 'frente', modo: 'musculos', aspecto: Object.assign({}, TG_CUERPO.estado().aspecto, { protesis: 'no' }), id: 'q' }).match(/data-g="pantorrilla"/g) || []).length;
    return n > 0 && n * 2 === todas;
  }));
  // (6-11-2026) la cabeza del maniquí es la del aspecto elegido: la misma que da el dibujo con «cara», en la
  // vista grande (de frente) y en la pequeña de «Girar» (de espaldas, sin brillo)
  prueba('músculos: la cabeza del maniquí, con el aspecto elegido, en la vista grande y en la pequeña', await pg.evaluate(() => {
    const a = TG_CUERPO.estado().aspecto, t = document.createElement('span'), t2 = document.createElement('span');
    t.innerHTML = TG_FIGURA.svg({ vista: 'frente', modo: 'musculos', cara: true, aspecto: a, id: 'tgc-figura' });
    t2.innerHTML = TG_FIGURA.svg({ vista: 'espalda', modo: 'musculos', cara: true, aspecto: a, id: 'tgc-otra', brillo: false });
    const mia = document.querySelector('#tgc-cara .tgf-cabeza'), suya = t.querySelector('.tgf-cabeza'), mini = document.querySelector('#tgc-girar-mini .tgf-cabeza'), suya2 = t2.querySelector('.tgf-cabeza');
    return !!mia && !!suya && mia.outerHTML === suya.outerHTML && !!mini && !!suya2 && mini.outerHTML === suya2.outerHTML &&
      document.querySelector('#tgc-figura-pielc stop[offset="0.55"]').getAttribute('stop-color') === TG_FIGURA.PIEL[a.piel];
  }));

  // 7b. (6-11-2026) el pelo largo cae sobre la espalda alta al 30 %: no se queda con el toque, que llega
  //     al músculo de debajo y abre la hoja de su grupo. Con un toque de verdad, en su punto de la pantalla,
  //     con el dibujo de espaldas («Girar»)
  await pg.evaluate(() => { const e = JSON.parse(localStorage.getItem('tenerife.cuerpo')); e.aspecto = Object.assign(TG_FIGURA.normaliza(null), { pelo: 'largo' }); localStorage.setItem('tenerife.cuerpo', JSON.stringify(e)); TG_CUERPO.abrir(); });
  await pg.waitForTimeout(200);
  await pg.click('#tgc-girar'); await pg.waitForTimeout(400);
  const r7c = await pg.evaluate(() => {
    const cab = document.querySelector('#tgc-cara svg.tgf-espalda .tgf-cabeza');
    if (!cab) return null;
    const c = cab.getBoundingClientRect();
    for (const z of document.querySelectorAll('#tgc-cara .tgf-z')) {
      const r = z.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      if (x > c.left && x < c.right && y > c.top && y < c.bottom && document.elementFromPoint(x, y) === z) return { x, y, g: z.dataset.g };
    }
    return null;
  });
  prueba('pelo largo: debajo del pelo hay músculo, y es él quien recibe el toque', !!r7c, JSON.stringify(r7c));
  if (r7c) {
    await pg.mouse.click(r7c.x, r7c.y); await pg.waitForTimeout(300);
    prueba('pelo largo: tocar ahí abre la hoja de ese grupo', await pg.evaluate(g => !document.getElementById('tgc-hoja').hidden && document.getElementById('tgc-hoja-tit').textContent === tx('cuerpoG_' + g) &&
      document.querySelectorAll('#tgc-cara .tgf-marca').length > 0, r7c.g), r7c.g);
    await pg.keyboard.press('Escape'); await pg.waitForTimeout(150);
  }
  await pg.click('#tgc-girar'); await pg.waitForTimeout(400);

  // 8. lo guardado, aunque venga roto, no rompe la pantalla
  await pg.evaluate(() => {
    localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, aspecto: { pelo: '<img>', piel: 99, fig: 'z', comp: '2' },
      series: [{ d: '2026-13-45', g: 'pecho', n: 3 }, { d: '2026-10-20', g: 'cuello', n: 3 }, { d: '2026-10-20', g: 'pecho', n: 300 }, { d: '2026-10-20', g: 'pecho', n: 2.5 }, null, 'x',
               { d: '2026-10-21', g: 'biceps', n: 4, t: 'ayer' }] }));
    TG_CUERPO.abrir();
  });
  await pg.waitForTimeout(100);
  const r8 = await pg.evaluate(() => TG_CUERPO.estado());
  prueba('roto: aspecto de serie', r8.aspecto.pelo === 'corto' && r8.aspecto.piel === 3 && r8.aspecto.fig === 'a' && r8.aspecto.comp === 1, JSON.stringify(r8.aspecto));
  prueba('roto: solo la anotación válida', r8.series.length === 1 && r8.series[0].g === 'biceps' && r8.series[0].t === 0, JSON.stringify(r8.series));
  await pg.evaluate(() => { localStorage.setItem('tenerife.cuerpo', '{no es json'); TG_CUERPO.abrir(); });
  prueba('JSON roto: pantalla vacía y sin errores', await pg.evaluate(() => TG_CUERPO.estado().series.length === 0) && errores.length === 0, errores.join(' | '));

  // 8b. la escena vacía dice qué hacer; con series, no; la entrada (el sol que asoma, las barras que crecen y
  //     la rejilla que aparece) solo al abrir
  await vacio(pg); await pg.waitForTimeout(150);
  const r8b = await pg.evaluate(() => ({ visible: document.getElementById('tgc-pista').getClientRects().length > 0, txt: document.getElementById('tgc-pista-txt').textContent,
    entra: document.getElementById('tgc').classList.contains('tgc-entra'), rayos: [...document.querySelectorAll('#tgc-cielo .tgc-rayo')].every(r => r.getAttribute('opacity') !== '1') }));
  prueba('vacío: la escena invita a tocar el cuerpo, y ningún rayo del sol encendido', r8b.visible && r8b.txt === 'Toque su cuerpo para anotar una serie' && r8b.rayos, JSON.stringify(r8b));
  await ejemplo(pg); await pg.waitForTimeout(150);
  prueba('con series: sin la invitación', await pg.evaluate(() => document.getElementById('tgc-pista').hidden));
  await pg.waitForTimeout(1900);
  prueba('la entrada se quita sola (las barras no vuelven a crecer al anotar)', await pg.evaluate(() => !document.getElementById('tgc').classList.contains('tgc-entra')));

  // 9. borrar todo, con confirmación en la página
  await ejemplo(pg); await pg.waitForTimeout(100);
  await pg.evaluate(() => document.getElementById('tgc-borrar').click());
  prueba('borrar pide confirmación', await pg.evaluate(() => !document.getElementById('tgc-borrar-confirm').hidden));
  await pg.evaluate(() => document.getElementById('tgc-borrar-si').click());
  prueba('borrado: nada guardado', await pg.evaluate(() => localStorage.getItem('tenerife.cuerpo') === null && TG_CUERPO.estado().series.length === 0));

  // 21. (6-11-2026, bloque 2) en un móvil estrecho (359 y 360), uno ancho (430) y una tableta (820): nada
  //     pasa del borde, la escena de 400 a 700 px y a la medida de su caja (el cielo se vuelve a dibujar),
  //     el personaje dentro, y la rejilla a tres columnas (a dos por debajo de 360)
  for (const [W, H] of [[359, 740], [360, 780], [430, 932], [820, 1180]]) {
    await pg.setViewportSize({ width: W, height: H }); await pg.waitForTimeout(500);
    const r21 = await pg.evaluate(() => { const p = document.getElementById('cuerpo-panel'), e = document.getElementById('tgc-escena').getBoundingClientRect(), f = document.getElementById('tgc-fig').getBoundingClientRect();
      const tops = [...document.querySelectorAll('#tgc-lista .tgc-fila')].map(b => Math.round(b.getBoundingClientRect().top)), cols = tops.filter(t => t === tops[0]).length, c = document.querySelector('#tgc-cielo svg');
      return { ancho: p.scrollWidth <= p.clientWidth, escena: e.height >= 400 && e.height <= 700 && e.width <= innerWidth, figura: f.top >= e.top && f.bottom <= e.bottom + 1 && f.left >= e.left && f.right <= e.right, cols,
        cielo: !!c && c.getAttribute('width') === String(Math.round(document.getElementById('tgc-cielo').clientWidth)), modos: Math.round(document.getElementById('tgc-modos').getBoundingClientRect().bottom) === innerHeight }; });
    prueba(W + ' × ' + H + ': sin desborde, la escena a su medida con el personaje dentro, la barra de modos abajo, y la rejilla a ' + (W < 360 ? 'dos' : 'tres') + ' columnas', r21.ancho && r21.escena && r21.figura && r21.cols === (W < 360 ? 2 : 3) && r21.cielo && r21.modos, JSON.stringify(r21));
  }
  await pg.setViewportSize({ width: 390, height: 844 }); await pg.waitForTimeout(400);

  // 10. (6-11-2026, bloque 2) encima del perfil: Escape, la flecha y «atrás» cierran «Su cuerpo», y el
  //     perfil se queda abierto en su pestaña Cuerpo, sin nada inerte; «Abrir» lo vuelve a poner, una sola vez
  await pg.evaluate(() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); });
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(250);
  const r10a = await pg.evaluate(() => ({ cerrado: !TG_CUERPO.abierto() && document.getElementById('cuerpo-panel').hidden, perfil: !document.getElementById('perfil-panel').hidden && !document.getElementById('perfil-panel').inert,
    pestana: TG_PERFIL.estado().pestana, estado: JSON.stringify(history.state), foco: document.activeElement && document.activeElement.id }));
  prueba('Escape, sin hoja abierta, cierra «Su cuerpo»; el perfil, abierto en Cuerpo y sin nada inerte, con el foco en «Abrir»', r10a.cerrado && r10a.perfil && r10a.pestana === 'cuerpo' && r10a.estado === '{"tgPerfil":1}' && r10a.foco === 'tgp-cuerpo-abrir', JSON.stringify(r10a));
  await suCuerpo(pg);
  await pg.click('#tgc-back'); await pg.waitForTimeout(250);
  prueba('la flecha de vuelta también', await pg.evaluate(() => !TG_CUERPO.abierto() && !document.getElementById('perfil-panel').hidden && !document.getElementById('perfil-panel').inert));
  await suCuerpo(pg);
  await pg.goBack(); await pg.waitForTimeout(250);
  prueba('y «atrás»: cierra «Su cuerpo», no el perfil', await pg.evaluate(() => !TG_CUERPO.abierto() && !document.getElementById('perfil-panel').hidden && JSON.stringify(history.state) === '{"tgPerfil":1}'));
  await pg.goBack(); await pg.waitForTimeout(250);
  prueba('otro «atrás» cierra el perfil, sin salir de la app', await pg.evaluate(() => document.getElementById('perfil-panel').hidden && typeof abrirPerfil === 'function') && pg.url().endsWith('/index.html'), pg.url());
  await pg.evaluate(() => abrirPerfil()); await pg.waitForTimeout(300);
  await pg.evaluate(() => TG_PERFIL.pestana('viaje')); await pg.waitForTimeout(150);
  await pg.evaluate(() => TG_PERFIL.pestana('cuerpo')); await pg.waitForTimeout(250);
  await suCuerpo(pg);
  prueba('de vuelta, por la tarjeta: una sola pantalla, encima, con su entrada en el historial', await pg.evaluate(() => document.querySelectorAll('#cuerpo-panel').length === 1 && TG_CUERPO.abierto() && document.getElementById('perfil-panel').inert && JSON.stringify(history.state) === '{"tgPerfil":1,"tgCuerpo":1}'));

  // 10e. (6-11-2026, bloque 2) el tema: Día por defecto; el botón pasa a Noche, se recuerda en este dispositivo
  //      (tenerife.cuerpo.tema, aparte de lo anotado), sigue al cerrar y abrir, y «Borrar los datos» no lo toca
  const temaDe = () => pg.evaluate(() => { const p = document.getElementById('cuerpo-panel'), b = document.getElementById('tgc-tema'), c = document.querySelector('#tgc-cielo svg');
    return { tema: p.getAttribute('data-tema'), api: TG_CUERPO.tema(), guardado: localStorage.getItem('tenerife.cuerpo.tema'), aria: b.getAttribute('aria-label'), pulsado: b.getAttribute('aria-pressed'),
      esquema: getComputedStyle(p).colorScheme, fondo: getComputedStyle(p).backgroundColor, cielo: c && c.style.getPropertyValue('--e-c1'),
      luna: getComputedStyle(b.querySelector('.tgc-ico-luna')).display, sol: getComputedStyle(b.querySelector('.tgc-ico-sol')).display }; });
  const t1 = await temaDe();
  prueba('tema Día: fondo claro, el botón ofrece la Noche (con la luna) y nada guardado', t1.tema === 'dia' && t1.api === 'dia' && t1.guardado === null && t1.aria === 'Cambiar al tema Noche' && t1.pulsado === 'false' && t1.esquema === 'light' && t1.fondo === 'rgb(238, 243, 248)' && t1.luna !== 'none' && t1.sol === 'none', JSON.stringify(t1));
  await pg.click('#tgc-tema'); await pg.waitForTimeout(1500);
  const t2 = await temaDe();
  prueba('un toque: tema Noche, guardado en este dispositivo, fondo oscuro, el cielo con otros colores, y el botón ofrece el Día (con el sol)', t2.tema === 'noche' && t2.api === 'noche' && t2.guardado === 'noche' && t2.aria === 'Cambiar al tema Día' && t2.pulsado === 'true' && t2.esquema === 'dark' && t2.fondo === 'rgb(15, 17, 23)' && !!t2.cielo && t2.cielo !== t1.cielo && t2.sol !== 'none' && t2.luna === 'none', JSON.stringify(t2));
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(250); await suCuerpo(pg);
  prueba('al cerrar y abrir, sigue en Noche', (await temaDe()).tema === 'noche');
  await pg.evaluate(() => document.getElementById('tgc-borrar').click()); await pg.evaluate(() => document.getElementById('tgc-borrar-si').click()); await pg.waitForTimeout(150);
  prueba('«Borrar los datos de «Su cuerpo»» borra lo anotado y no toca el tema', (await temaDe()).guardado === 'noche' && await pg.evaluate(() => localStorage.getItem('tenerife.cuerpo') === null));
  await pg.click('#tgc-tema'); await pg.waitForTimeout(300);
  prueba('y de vuelta al Día, guardado', (await temaDe()).guardado === 'dia' && (await temaDe()).tema === 'dia');

  // 10f. (6-11-2026, bloque 2) «Las cifras»: desde el botón de la cabecera, desde el enlace de «Sus últimos 7
  //      días» y desde la referencia de la hoja de un grupo (que se cierra y le deja su entrada del
  //      historial); Escape, «atrás» y su «cerrar» la cierran y dejan la pantalla
  await ejemplo(pg); await pg.waitForTimeout(150);
  await pg.click('#tgc-cifras-btn'); await pg.waitForTimeout(300);
  const f1 = await pg.evaluate(() => ({ hoja: !document.getElementById('tgc-hoja').hidden, pag: !document.getElementById('tgc-pag-cifras').hidden && document.getElementById('tgc-pag-grupo').hidden, foco: document.activeElement && document.activeElement.id,
    etiqueta: document.getElementById('tgc-hoja').getAttribute('aria-labelledby'), tit: document.getElementById('tgc-cifras-tit').textContent, reco: document.getElementById('tgc-cifras-reco').textContent === document.getElementById('tgc-reco').textContent,
    ref: !document.getElementById('tgc-cifras-ref').hidden && /ACSM/.test(document.getElementById('tgc-cifras-ref').textContent), fuentes: /^Fuentes: OMS/.test(document.getElementById('tgc-fuentes').textContent),
    estado: JSON.stringify(history.state), aria: document.getElementById('tgc-cifras-btn').getAttribute('aria-label'), inerte: document.getElementById('tgc').inert && document.getElementById('tgc-modos').inert }));
  prueba('«Las cifras» desde la cabecera: su página en la hoja, con el foco en el título, la recomendación de su edad, la referencia del ACSM (adultos) y las fuentes; su entrada en el historial; lo de debajo, inerte',
    f1.hoja && f1.pag && f1.foco === 'tgc-cifras-tit' && f1.etiqueta === 'tgc-cifras-tit' && f1.tit === 'De dónde salen las cifras' && f1.reco && f1.ref && f1.fuentes && f1.estado === '{"tgPerfil":1,"tgCuerpo":1,"tgCuerpoHoja":1,"tgCuerpoCifras":1}' && f1.aria === 'De dónde salen las cifras' && f1.inerte, JSON.stringify(f1));
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(250);
  prueba('Escape la cierra, y «Su cuerpo» sigue', await pg.evaluate(() => document.getElementById('tgc-hoja').hidden && TG_CUERPO.abierto() && !document.getElementById('tgc').inert && JSON.stringify(history.state) === '{"tgPerfil":1,"tgCuerpo":1}'));
  await pg.click('#tgc-cifras-link'); await pg.waitForTimeout(300);
  prueba('desde el enlace de «Sus últimos 7 días»', await pg.evaluate(() => !document.getElementById('tgc-pag-cifras').hidden && !document.getElementById('tgc-hoja').hidden && document.getElementById('tgc-cifras-link').textContent === 'Las cifras'));
  await pg.goBack(); await pg.waitForTimeout(300);
  prueba('«atrás» la cierra, y «Su cuerpo» sigue', await pg.evaluate(() => document.getElementById('tgc-hoja').hidden && TG_CUERPO.abierto() && !document.getElementById('perfil-panel').hidden));
  await pg.click('#tgc-lista .tgc-fila[data-g="pecho"]'); await pg.waitForTimeout(300);
  await pg.click('#tgc-h-ref'); await pg.waitForTimeout(400);
  const f2 = await pg.evaluate(() => ({ cifras: !document.getElementById('tgc-pag-cifras').hidden, grupo: document.getElementById('tgc-pag-grupo').hidden, estado: JSON.stringify(history.state), marca: document.querySelectorAll('#tgc-cara .tgf-marca').length, ref: document.getElementById('tgc-h-ref').textContent }));
  prueba('desde la referencia de la hoja de un grupo («' + f2.ref + '»): la hoja del grupo se cierra y «Las cifras» hereda su entrada del historial', f2.cifras && f2.grupo && f2.estado === '{"tgPerfil":1,"tgCuerpo":1,"tgCuerpoHoja":1,"tgCuerpoCifras":1}' && f2.marca === 0 && f2.ref === 'Referencia: 10 series (ACSM)', JSON.stringify(f2));
  await pg.click('#tgc-cifras-cerrar'); await pg.waitForTimeout(250);
  prueba('su «cerrar» la cierra, y el historial queda en la pantalla', await pg.evaluate(() => document.getElementById('tgc-hoja').hidden && TG_CUERPO.abierto() && JSON.stringify(history.state) === '{"tgPerfil":1,"tgCuerpo":1}'));

  // 10b. (la app) si el módulo no llega, la tarjeta queda sin el personaje y sin aviso, y es «Abrir» quien
  //      lo dice; con red otra vez, «Abrir» pone la pantalla y la tarjeta dibuja el personaje
  {
    const c2 = await contexto(b), p2 = await c2.newPage(), e2 = []; vigilar(p2, e2);
    await p2.route('**/modulos/cuerpo.js', r => r.abort());
    await abrirApp(p2); await abrirPerfilCuerpo(p2); await p2.waitForTimeout(800);
    const r10b = await p2.evaluate(() => ({ tarjeta: document.getElementById('tgp-cuerpo').getClientRects().length > 0, mini: !!document.querySelector('#tgp-cuerpo-mini svg'), aviso: !document.getElementById('tgp-cuerpo-error').hidden,
      cuerpo: !!window.TG_CUERPO, perfil: !document.getElementById('perfil-panel').hidden }));
    prueba('sin el módulo: la tarjeta, sin el personaje y sin aviso; el perfil sigue abierto', r10b.tarjeta && !r10b.mini && !r10b.aviso && !r10b.cuerpo && r10b.perfil, JSON.stringify(r10b));
    await p2.click('#tgp-cuerpo-abrir'); await p2.waitForTimeout(800);
    const r10c = await p2.evaluate(() => ({ aviso: !document.getElementById('tgp-cuerpo-error').hidden, txt: document.getElementById('tgp-cuerpo-error').textContent, cuerpo: !!window.TG_CUERPO }));
    prueba('…y «Abrir» lo dice', r10c.aviso && /conexión/.test(r10c.txt) && !r10c.cuerpo, JSON.stringify(r10c));
    await p2.unroute('**/modulos/cuerpo.js');
    await p2.click('#tgp-cuerpo-abrir');
    await p2.waitForFunction(() => window.TG_CUERPO && TG_CUERPO.abierto(), null, { timeout: 15000 }).catch(() => {});
    await p2.waitForTimeout(300);
    prueba('…y con red otra vez, su «Abrir» pone la pantalla encima, el aviso se va y la tarjeta dibuja el personaje', await p2.evaluate(() => !!window.TG_CUERPO && TG_CUERPO.abierto() && document.getElementById('cuerpo-panel').parentNode === document.body &&
      document.getElementById('tgp-cuerpo-error').hidden && !!document.querySelector('#tgp-cuerpo-mini svg')));
    prueba('…sin errores de página', e2.filter(x => !/cuerpo\.js/.test(x)).length === 0, e2.join(' | '));
    await c2.close();
  }

  // 10c. (la app) con versiones mezcladas, guardadas sin conexión: un perfil de antes del 6 de noviembre
  //      (con sitio para «Su cuerpo» dentro de la pestaña) y el módulo de hoy (sin incrustar) ya lo
  //      contemplaba el propio perfil de entonces: dejaba la tarjeta y su «Abrir» llamaba a abrir(), que es
  //      lo que hace el módulo de hoy. Y el perfil de hoy con un módulo de antes (con incrustar y sin mini)
  //      pide abrir(), que entonces abría encima. Nada que probar aquí: abrirCuerpo() con un modo, abajo (18)

  // 10d. (la app) «Su cuerpo» cargado antes que el perfil: su Escape se engancha primero en window.
  //      Con una hoja abierta, el Escape cierra solo la hoja (no lo oye nadie más: el del perfil ya
  //      no vería la hoja y cerraría también el perfil)
  {
    const c8 = await contexto(b), p8 = await c8.newPage(), e8 = []; vigilar(p8, e8);
    await abrirApp(p8);
    await p8.evaluate(() => window.TG_CUERPO_CARGAR());
    const antes = await p8.evaluate(() => !!window.TG_CUERPO && !window.TG_PERFIL);
    await abrirPerfilCuerpo(p8); await suCuerpo(p8);
    await p8.click('#tgc-lista .tgc-fila[data-g="pecho"]'); await p8.waitForTimeout(300);
    const v4 = await p8.evaluate(() => !document.getElementById('tgc-hoja').hidden);
    await p8.keyboard.press('Escape'); await p8.waitForTimeout(250);
    const v5 = await p8.evaluate(() => ({ hoja: document.getElementById('tgc-hoja').hidden, cuerpo: TG_CUERPO.abierto(), perfil: !document.getElementById('perfil-panel').hidden,
      tgc: document.getElementById('tgc').inert === false }));
    prueba('«Su cuerpo» cargado antes que el perfil: Escape con una hoja abierta cierra solo la hoja, y «Su cuerpo» y el perfil siguen abiertos', antes && v4 && v5.hoja && v5.cuerpo && v5.perfil && v5.tgc,
      JSON.stringify({ antes, v4, v5 }));
    prueba('…sin errores de página', e8.length === 0, e8.join(' | '));
    await c8.close();
  }

  // 12. los ejercicios: lista del grupo, filtros, ficha, anotar desde la ficha, atrás por niveles
  await abrirApp(pg); await abrirPerfilCuerpo(pg); await suCuerpo(pg);
  await ejemplo(pg); await pg.waitForTimeout(150);
  const datos = await pg.evaluate(async () => { const r = await fetch('datos/cuerpo/ejercicios.json'); return r.json(); });
  const datosEs = await pg.evaluate(async () => { const r = await fetch('datos/cuerpo/ejercicios-es.json'); return r.json(); });
  const grupoEj = datos.ejercicios[0].g[0];
  await pg.click('.tgc-fila[data-g="' + grupoEj + '"]');
  await pg.waitForSelector('.tgc-ej-fila', { timeout: 5000 });
  const delGrupo = datos.ejercicios.filter(x => x.g.includes(grupoEj));
  const r12 = await pg.evaluate(() => ({ filas: document.querySelectorAll('.tgc-ej-fila').length, estado: document.getElementById('tgc-ej-estado').textContent }));
  prueba('ejercicios: la lista del grupo entera', r12.filas === delGrupo.length, r12.filas + ' de ' + delGrupo.length);
  prueba('ejercicios: el recuento en el estado', r12.estado.indexOf(String(delGrupo.length)) >= 0, r12.estado);
  for (const ent of ['gimnasio', 'fuera', 'calistenia']) {
    await pg.click('#tgc-ej-ent [data-v="' + ent + '"]');
    const ids = await pg.evaluate(() => [...document.querySelectorAll('.tgc-ej-fila')].map(b => b.dataset.id));
    const esperados = delGrupo.filter(x => x.e.includes(ent)).map(x => x.id);
    prueba('filtro ' + ent, JSON.stringify(ids) === JSON.stringify(esperados), ids.length + ' frente a ' + esperados.length);
  }
  await pg.click('#tgc-ej-ent [data-v="todos"]');
  await pg.click('#tgc-ej-niv [data-v="1"]');
  const n1 = await pg.evaluate(() => [...document.querySelectorAll('.tgc-ej-fila')].map(b => b.dataset.id));
  prueba('filtro nivel 1', JSON.stringify(n1) === JSON.stringify(delGrupo.filter(x => x.n === 1).map(x => x.id)));
  await pg.click('#tgc-ej-niv [data-v="0"]');
  const ej = delGrupo[delGrupo.length - 1];
  await pg.click('.tgc-ej-fila[data-id="' + ej.id + '"]'); await pg.waitForTimeout(200);
  const r12b = await pg.evaluate(() => ({ visible: !document.getElementById('tgc-pag-ej').hidden && document.getElementById('tgc-pag-grupo').hidden,
    nombre: document.getElementById('tgc-ej-nom').textContent, pasos: document.querySelectorAll('#tgc-ej-pasos li').length,
    foco: document.activeElement && document.activeElement.id, etiqueta: document.getElementById('tgc-hoja').getAttribute('aria-labelledby'),
    enlaces: [...document.querySelectorAll('#tgc-ej-fuentes a')].map(a => [a.href, a.target, a.rel]),
    zonasPrim: document.querySelectorAll('#tgc-ej-figuras .tgf-z').length, cabezas: document.querySelectorAll('#tgc-ej-figuras .tgf-cabeza').length }));
  prueba('ficha: se abre', r12b.visible && r12b.foco === 'tgc-ej-nom' && r12b.etiqueta === 'tgc-ej-nom');
  prueba('ficha: nombre y pasos de los datos', r12b.nombre === datosEs[ej.id][0] && r12b.pasos === datosEs[ej.id][1].length, r12b.nombre);
  prueba('ficha: fuentes enlazadas, en otra pestaña y sin opener', r12b.enlaces.length === ej.f.length && r12b.enlaces.every(e => /^https:\/\//.test(e[0]) && e[1] === '_blank' && /noopener/.test(e[2])));
  prueba('ficha: el maniquí de frente y de espaldas, sin cabeza de persona', r12b.zonasPrim > 40 && r12b.cabezas === 0, r12b.zonasPrim + '/' + r12b.cabezas);
  const antes12 = await pg.evaluate(() => TG_CUERPO.estado().series.length);
  await pg.click('#tgc-ej-mas'); await pg.click('#tgc-ej-guardar'); await pg.waitForTimeout(150);
  const r12c = await pg.evaluate(() => TG_CUERPO.estado().series.slice(-3));
  const nuevas = r12c.slice(-ej.g.length);
  prueba('anotar desde la ficha: una por grupo principal, con el ejercicio', nuevas.length === ej.g.length && nuevas.every((x, k) => x.e === ej.id && x.g === ej.g[k] && x.n === 4),
    JSON.stringify(nuevas));
  prueba('anotar desde la ficha: guardado', await pg.evaluate(() => JSON.parse(localStorage.getItem('tenerife.cuerpo')).series.length) === antes12 + ej.g.length);
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(150);
  prueba('Escape en la ficha vuelve al grupo', await pg.evaluate(() => !document.getElementById('tgc-hoja').hidden && !document.getElementById('tgc-pag-grupo').hidden && document.getElementById('tgc-pag-ej').hidden));
  prueba('el historial del grupo nombra el ejercicio', await pg.evaluate(n => [...document.querySelectorAll('.tgc-hist-ej')].some(e => e.textContent === n), datosEs[ej.id][0]));
  prueba('el foco vuelve a la fila del ejercicio', await pg.evaluate(id => document.activeElement && document.activeElement.dataset && document.activeElement.dataset.id === id, ej.id));
  // (#120, 12-11-2026; Jérôme: «guarda los kilos y las repeticiones») las repeticiones y el peso de la ficha:
  // opcionales, comprobados, con «la última vez» (en los once idiomas, con la coma de cada uno) y en el historial
  await pg.click('.tgc-ej-fila[data-id="' + ej.id + '"]'); await pg.waitForTimeout(150);
  const leerFicha = () => pg.evaluate(() => ({ ult: document.getElementById('tgc-ej-ultima').textContent, oculto: document.getElementById('tgc-ej-ultima').hidden,
    reps: document.getElementById('tgc-ej-reps').value, kg: document.getElementById('tgc-ej-kg').value, ayuda: document.getElementById('tgc-ej-carga-ayuda').textContent,
    lReps: document.getElementById('tgc-ej-reps-l').textContent, lKg: document.getElementById('tgc-ej-kg-l').textContent,
    malR: document.getElementById('tgc-ej-reps').getAttribute('aria-invalid'), malK: document.getElementById('tgc-ej-kg').getAttribute('aria-invalid'),
    toast: document.getElementById('tgc-toast-txt').textContent }));
  const c1a = await leerFicha();
  prueba('kilos: la ficha dice «La última vez, hoy: 4 series» y no rellena repeticiones ni peso que no se anotaron', !c1a.oculto && c1a.ult === 'La última vez, hoy: 4 series' && c1a.reps === '' && c1a.kg === '', JSON.stringify(c1a));
  prueba('kilos: «Repeticiones», «Peso (kg)» y la ayuda, que nombra «Evolución»', c1a.lReps === 'Repeticiones' && c1a.lKg === 'Peso (kg)' &&
    c1a.ayuda === 'Las repeticiones y el peso son opcionales: con ellos verá cómo progresa, en «Evolución».', JSON.stringify(c1a));
  const antesC1 = await pg.evaluate(() => TG_CUERPO.estado().series.length);
  for (const [reps, kg, cual] of [['0', '', 'r'], ['201', '', 'r'], ['2.5', '', 'r'], ['10', 'abc', 'k'], ['10', '501', 'k'], ['10', '-5', 'k'], ['10', '0', 'k'], ['10', '12,345', 'k']]) {
    await pg.fill('#tgc-ej-reps', reps); await pg.fill('#tgc-ej-kg', kg); await pg.click('#tgc-ej-guardar'); await pg.waitForTimeout(80);
    const m = await leerFicha();
    prueba('kilos: «' + reps + '» y «' + kg + '» no se guardan, y se dice cuál no vale', m.toast === 'Revise las repeticiones (un número entero de 1 a 200) y el peso en kilos (por ejemplo, 12,5).' &&
      (cual === 'r' ? m.malR === 'true' : m.malK === 'true' && m.malR === null) && await pg.evaluate(n => TG_CUERPO.estado().series.length === n, antesC1), JSON.stringify(m));
  }
  await pg.fill('#tgc-ej-reps', '10'); await pg.fill('#tgc-ej-kg', '12,5'); await pg.click('#tgc-ej-guardar'); await pg.waitForTimeout(150);
  const c1b = await pg.evaluate(() => { const s = TG_CUERPO.estado().series; return { nuevas: s.slice(-3), n: s.length, guardado: JSON.parse(localStorage.getItem('tenerife.cuerpo')).series.slice(-3) }; });
  const nuevasC1 = c1b.nuevas.slice(-ej.g.length), guardadasC1 = c1b.guardado.slice(-ej.g.length);
  prueba('kilos: 10 repeticiones y 12,5 kg, en cada grupo principal, guardados', c1b.n === antesC1 + ej.g.length && nuevasC1.every((x, k) => x.e === ej.id && x.g === ej.g[k] && x.n === 4 && x.r === 10 && x.kg === 12.5) &&
    guardadasC1.every(x => x.r === 10 && x.kg === 12.5), JSON.stringify(c1b));
  const c1c = await leerFicha();
  prueba('kilos: «La última vez, hoy: 4 × 10 con 12,5 kg», y las cifras se quedan para la serie siguiente', c1c.ult === 'La última vez, hoy: 4 × 10 con 12,5 kg' && c1c.reps === '10' && c1c.kg === '12,5' && c1c.malR === null && c1c.malK === null, JSON.stringify(c1c));
  /* cada idioma con su frase y sus dos etiquetas (en italiano, «Peso (kg)» se escribe igual que en castellano) */
  const ESPERA_C1 = { en: ['Last time, today: 4 × 10 at 12.5 kg', 'Reps', 'Weight (kg)'], fr: ['La dernière fois, aujourd’hui : 4 × 10 à 12,5 kg', 'Répétitions', 'Poids (kg)'],
    de: ['Letztes Mal, heute: 4 × 10 mit 12,5 kg', 'Wiederholungen', 'Gewicht (kg)'], it: ['L’ultima volta, oggi: 4 × 10 con 12,5 kg', 'Ripetizioni', 'Peso (kg)'],
    nl: ['Vorige keer, vandaag: 4 × 10 met 12,5 kg', 'Herhalingen', 'Gewicht (kg)'], zh: ['上次（今天）：4 组 × 10 次，12.5公斤', '次数', '重量（公斤）'],
    zht: ['上次（今天）：4 組 × 10 次，12.5公斤', '次數', '重量（公斤）'], bg: ['Последния път, днес: 4 × 10 с 12,5 кг', 'Повторения', 'Тежест (кг)'],
    pl: ['Ostatnio, dziś: 4 × 10, 12,5 kg', 'Powtórzenia', 'Ciężar (kg)'], ro: ['Ultima dată, azi: 4 × 10 cu 12,5 kg', 'Repetări', 'Greutate (kg)'] };
  for (const [l, e] of Object.entries(ESPERA_C1)) {
    await idioma(pg, l);
    const m = await leerFicha();
    prueba('kilos, ' + l + ': «' + e[0] + '», «' + e[1] + '» y «' + e[2] + '», y la ayuda en su idioma', m.ult === e[0] && m.lReps === e[1] && m.lKg === e[2] && m.ayuda && m.ayuda.indexOf('{') < 0 &&
      m.ayuda !== c1a.ayuda, JSON.stringify(m));
  }
  await idioma(pg, 'es');
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(150);
  const c1d = await pg.evaluate(() => { const f = document.querySelector('#tgc-hist .tgc-hist-n'); return f ? f.firstChild.textContent : null; });
  prueba('kilos: el historial del grupo dice «4 × 10 con 12,5 kg»', c1d === '4 × 10 con 12,5 kg', c1d);
  // «atrás» por niveles: ficha → grupo → «Su cuerpo», en el perfil
  await pg.click('.tgc-ej-fila[data-id="' + ej.id + '"]'); await pg.waitForTimeout(150);
  await pg.goBack(); await pg.waitForTimeout(200);
  prueba('«atrás» desde la ficha: el grupo', await pg.evaluate(() => !document.getElementById('tgc-hoja').hidden && document.getElementById('tgc-pag-ej').hidden));
  await pg.goBack(); await pg.waitForTimeout(200);
  prueba('«atrás» desde el grupo: «Su cuerpo», con el perfil abierto', await pg.evaluate(() => document.getElementById('tgc-hoja').hidden && TG_CUERPO.abierto() && !document.getElementById('perfil-panel').hidden));
  // cerrar con la ficha abierta quita las dos entradas del historial de una vez
  const h1 = await pg.evaluate(() => history.length);
  await pg.click('.tgc-fila[data-g="' + grupoEj + '"]'); await pg.waitForSelector('.tgc-ej-fila');
  await pg.click('.tgc-ej-fila[data-id="' + ej.id + '"]'); await pg.waitForTimeout(150);
  await pg.click('#tgc-ej-cerrar'); await pg.waitForTimeout(250);
  prueba('cerrar desde la ficha: la hoja cerrada y «Su cuerpo» en su sitio', await pg.evaluate(() => document.getElementById('tgc-hoja').hidden && TG_CUERPO.abierto() && !document.getElementById('perfil-panel').hidden));
  await pg.click('.tgc-fila[data-g="' + grupoEj + '"]'); await pg.waitForTimeout(150);
  await pg.goBack(); await pg.waitForTimeout(200);
  prueba('…y el historial sigue bien («atrás» cierra la hoja, no el perfil)', await pg.evaluate(() => document.getElementById('tgc-hoja').hidden && TG_CUERPO.abierto() && !document.getElementById('perfil-panel').hidden));
  // un «atrás» de varios pasos de golpe (en el navegador, manteniéndolo pulsado): desde la ficha,
  // dos pasos cierran la ficha y la hoja; tres, también el perfil, y al volver a abrirlo no queda
  // nada abierto ni inerte
  await pg.click('.tgc-fila[data-g="' + grupoEj + '"]'); await pg.waitForSelector('.tgc-ej-fila');
  await pg.click('.tgc-ej-fila[data-id="' + ej.id + '"]'); await pg.waitForTimeout(150);
  await pg.evaluate(() => history.go(-2)); await pg.waitForTimeout(350);
  prueba('«atrás» de dos pasos desde la ficha: se cierran la ficha y la hoja; «Su cuerpo», abierto y sin nada inerte', await pg.evaluate(() => document.getElementById('tgc-hoja').hidden &&
    TG_CUERPO.abierto() && !document.getElementById('tgc').inert && JSON.stringify(history.state) === '{"tgPerfil":1,"tgCuerpo":1}'));
  await pg.click('.tgc-fila[data-g="' + grupoEj + '"]'); await pg.waitForSelector('.tgc-ej-fila');
  await pg.click('.tgc-ej-fila[data-id="' + ej.id + '"]'); await pg.waitForTimeout(150);
  await pg.evaluate(() => history.go(-3)); await pg.waitForTimeout(350);
  const r12m = await pg.evaluate(() => ({ cuerpo: TG_CUERPO.abierto(), perfil: !document.getElementById('perfil-panel').hidden && !document.getElementById('perfil-panel').inert, hoja: document.getElementById('tgc-hoja').hidden }));
  await suCuerpo(pg);
  const r12n = await pg.evaluate(() => ({ hoja: document.getElementById('tgc-hoja').hidden, inertes: document.getElementById('tgc').inert || document.getElementById('tgc-modos').inert,
    desplaza: getComputedStyle(document.getElementById('cuerpo-panel')).overflowY }));
  prueba('«atrás» de tres pasos desde la ficha: también «Su cuerpo», y el perfil queda abierto y libre; al volver a abrirla, sin hoja, sin nada inerte y se desplaza', !r12m.cuerpo && r12m.perfil && r12m.hoja && r12n.hoja &&
    !r12n.inertes && r12n.desplaza === 'auto', JSON.stringify([r12m, r12n]));
  // los datos reales: cada grupo abre su lista entera
  const porGrupo = {};
  datos.ejercicios.forEach(x => x.g.forEach(g => { porGrupo[g] = (porGrupo[g] || 0) + 1; }));
  const cuentas = {};
  for (const g of Object.keys(porGrupo)) {
    await pg.click('.tgc-fila[data-g="' + g + '"]'); await pg.waitForSelector('.tgc-ej-fila');
    cuentas[g] = await pg.evaluate(() => document.querySelectorAll('.tgc-ej-fila').length);
    await pg.keyboard.press('Escape'); await pg.waitForTimeout(80);
  }
  prueba('los 12 grupos con su lista entera', Object.keys(porGrupo).length === 12 && Object.keys(porGrupo).every(g => cuentas[g] === porGrupo[g]), JSON.stringify(cuentas));
  prueba('datos: cada ficha con nombre y de 2 a 4 pasos en castellano', datos.ejercicios.every(x => datosEs[x.id] && datosEs[x.id][0].trim() && datosEs[x.id][1].length >= 2 && datosEs[x.id][1].length <= 4));
  prueba('datos: todas las fuentes en https', datos.ejercicios.every(x => x.f.length && x.f.every(q => /^https:\/\//.test(q[1]) && q[0].trim())));
  // buscar en la lista del grupo: sin tildes, por palabras, y se vacía al abrir otro grupo
  await pg.click('.tgc-fila[data-g="gluteos"]'); await pg.waitForSelector('.tgc-ej-fila');
  await pg.fill('#tgc-ej-buscar', 'SENTADILLA bulgara');
  const rbus = await pg.evaluate(() => ({ ids: [...document.querySelectorAll('.tgc-ej-fila')].map(b => b.dataset.id), estado: document.getElementById('tgc-ej-estado').textContent,
    ph: document.getElementById('tgc-ej-buscar').getAttribute('placeholder'), aria: document.getElementById('tgc-ej-buscar').getAttribute('aria-label') }));
  const esperadosBus = datos.ejercicios.filter(x => x.g.includes('gluteos') && /sentadilla búlgara/i.test(datosEs[x.id][0])).map(x => x.id);
  prueba('buscar: sin tildes y por palabras', esperadosBus.length >= 3 && JSON.stringify(rbus.ids) === JSON.stringify(esperadosBus), rbus.ids.join(','));
  prueba('buscar: el recuento sigue a la búsqueda', rbus.estado.indexOf(String(esperadosBus.length)) >= 0, rbus.estado);
  prueba('buscar: placeholder y nombre accesible', !!rbus.ph && !!rbus.aria, rbus.ph + ' / ' + rbus.aria);
  await pg.fill('#tgc-ej-buscar', 'zzzz');
  prueba('buscar: sin resultados lo dice', await pg.evaluate(() => document.querySelectorAll('.tgc-ej-fila').length === 0 && document.getElementById('tgc-ej-estado').textContent.length > 5));
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(80);
  await pg.click('.tgc-fila[data-g="pecho"]'); await pg.waitForSelector('.tgc-ej-fila');
  prueba('buscar: se vacía al abrir otro grupo', await pg.evaluate(() => document.getElementById('tgc-ej-buscar').value === '' && document.querySelectorAll('.tgc-ej-fila').length > 40));
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(80);

  // una variante: el enlace a su ejercicio base lleva a él, y la base lista la variante
  const vari = datos.ejercicios.find(x => x.v && x.g[0] === datos.ejercicios.find(y => y.id === x.v).g[0]);
  await pg.click('.tgc-fila[data-g="' + vari.g[0] + '"]'); await pg.waitForSelector('.tgc-ej-fila');
  await pg.click('.tgc-ej-fila[data-id="' + vari.id + '"]'); await pg.waitForTimeout(150);
  const rv = await pg.evaluate(() => ({ base: !document.getElementById('tgc-ej-variante').hidden && document.getElementById('tgc-ej-variante').dataset.id,
    nota: document.getElementById('tgc-ej-nota').textContent }));
  prueba('ficha: enlace a su ejercicio base', rv.base === vari.v, String(rv.base));
  prueba('ficha: la nota sobre los pasos y el nivel', /orientativo/.test(rv.nota), rv.nota);
  await pg.click('#tgc-ej-variante'); await pg.waitForTimeout(150);
  const rb = await pg.evaluate(() => ({ nom: document.getElementById('tgc-ej-nom').textContent, vars: [...document.querySelectorAll('#tgc-ej-variantes button')].map(b => b.dataset.id) }));
  prueba('…y la base lista la variante', rb.nom === datosEs[vari.v][0] && rb.vars.includes(vari.id), rb.nom);
  await pg.click('#tgc-ej-cerrar'); await pg.waitForTimeout(200);
  // el ejemplo nombra el ejercicio en el historial del pecho
  await ejemplo(pg); await pg.waitForTimeout(150);
  await pg.click('.tgc-fila[data-g="pecho"]'); await pg.waitForSelector('.tgc-ej-fila');
  prueba('el ejemplo: el historial del pecho nombra el press de banca', await pg.evaluate(n => [...document.querySelectorAll('.tgc-hist-ej')].some(e => e.textContent === n), datosEs['press-banca-barra'][0]));
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(80);

  // otro idioma: lo que no esté traducido sale en castellano, nunca vacío
  await idioma(pg, 'pl'); await pg.waitForTimeout(100);
  await pg.click('.tgc-fila[data-g="' + grupoEj + '"]'); await pg.waitForSelector('.tgc-ej-fila');
  prueba('otro idioma: ningún nombre de ejercicio vacío', await pg.evaluate(() => [...document.querySelectorAll('.tgc-ej-nombre')].every(e => e.textContent.trim().length > 1)));
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(60);
  // cada idioma enseña los nombres de su propio fichero: la biblioteca está traducida entera
  for (const l of ['en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) {
    const dl = await pg.evaluate(async (l) => { const r = await fetch('datos/cuerpo/ejercicios-' + l + '.json'); return r.json(); }, l);
    await idioma(pg, l); await pg.waitForTimeout(60);
    await pg.click('.tgc-fila[data-g="' + grupoEj + '"]'); await pg.waitForSelector('.tgc-ej-fila');
    await pg.waitForFunction((n) => [...document.querySelectorAll('.tgc-ej-nombre')].some(e => e.textContent === n), dl[delGrupo[0].id][0], { timeout: 5000 }).catch(() => {});
    const rl = await pg.evaluate((args) => {
      const [ids, dl] = args, filas = [...document.querySelectorAll('.tgc-ej-fila')];
      return { n: filas.length, bien: filas.every(b => b.querySelector('.tgc-ej-nombre').textContent === dl[b.dataset.id][0]) };
    }, [delGrupo.map(x => x.id), dl]);
    prueba('idioma ' + l + ': todos los nombres de su fichero', rl.n === delGrupo.length && rl.bien && Object.keys(dl).length === datos.ejercicios.length, rl.n + ' filas');
    await pg.keyboard.press('Escape'); await pg.waitForTimeout(60);
  }
  await idioma(pg, 'es');
  // lo guardado: un ejercicio con id raro se quita, la anotación se queda
  await pg.evaluate(() => { localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, series: [{ d: '2026-10-20', g: 'pecho', n: 3, e: '<b>x</b>' }, { d: '2026-10-21', g: 'pecho', n: 2, e: 'press-banca' }] })); TG_CUERPO.abrir(); });
  const r12d = await pg.evaluate(() => TG_CUERPO.estado().series);
  prueba('id de ejercicio raro: fuera; la anotación se queda', r12d.length === 2 && !('e' in r12d[0]) && r12d[1].e === 'press-banca', JSON.stringify(r12d));
  // (#120) lo guardado: repeticiones y peso solo con ejercicio, enteras de 1 a 200 y de más de 0 a 500 kg, a la centésima
  await pg.evaluate(() => { localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, series: [
    { d: '2026-10-20', g: 'pecho', n: 3, r: 10, kg: 20 },
    { d: '2026-10-21', g: 'pecho', n: 3, e: 'press-banca', r: 0, kg: -1 },
    { d: '2026-10-22', g: 'pecho', n: 3, e: 'press-banca', r: 2.5, kg: 501 },
    { d: '2026-10-23', g: 'pecho', n: 3, e: 'press-banca', r: '10', kg: '20' },
    { d: '2026-10-24', g: 'pecho', n: 3, e: 'press-banca', r: 201, kg: 0 },
    { d: '2026-10-25', g: 'pecho', n: 3, e: 'press-banca', r: 12, kg: 12.345 },
    { d: '2026-10-26', g: 'pecho', n: 3, e: 'press-banca', r: 200, kg: 500 }] })); TG_CUERPO.abrir(); });
  const c1e = await pg.evaluate(() => TG_CUERPO.estado().series.map(x => [x.r === undefined ? '-' : x.r, x.kg === undefined ? '-' : x.kg]));
  prueba('kilos, lo guardado: sin ejercicio, ni repeticiones ni peso; lo que no vale, fuera; el peso a la centésima', JSON.stringify(c1e) === JSON.stringify([['-', '-'], ['-', '-'], ['-', '-'], ['-', '-'], ['-', '-'], [12, 12.35], [200, 500]]), JSON.stringify(c1e));

  // 11. contraste de los niveles con «sin trabajar» (WCAG 1.4.11: 3:1)
  const r11 = await pg.evaluate(() => { const n = TG_FIGURA.MUSC.nivel, L = TG_FIGURA.lum; const c = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }; return [1, 2, 3].map(i => c(n[0], n[i])); });
  prueba('niveles con 3:1 o más frente a sin trabajar', r11.every(x => x >= 3), r11.map(x => x.toFixed(2)).join(', '));

  // 13. (la app) la seguridad: un fichero de ejercicios manipulado, y lo guardado con HTML
  {
    const c3 = await contexto(b), p3 = await c3.newPage(), e3 = []; vigilar(p3, e3);
    const ID = 'press-banca-barra';
    await p3.route('**/datos/cuerpo/ejercicios.json', async r => {
      const res = await r.fetch(), d = JSON.parse(await res.text()), x = d.ejercicios.find(e => e.id === ID);
      x.f = [['malo', 'javascript:window.__xss=1'], ['inseguro', 'http://ejemplo.invalid/'], x.f[0]];
      await r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(d) });
    });
    await p3.route('**/datos/cuerpo/ejercicios-es.json', async r => {
      const res = await r.fetch(), d = JSON.parse(await res.text());
      d[ID][0] = '<img src=x onerror="window.__xss=2">Press malo';
      d[ID][1][0] = '<b onclick="window.__xss=3">paso</b> con marcas';
      await r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(d) });
    });
    await abrirApp(p3);
    await p3.evaluate(() => localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, aspecto: { pelo: '<img src=x onerror="window.__xss=4">' },
      series: [{ d: '2026-10-20', g: 'pecho', n: 3, e: '<img src=x onerror="window.__xss=5">' }, { d: '2026-10-21', g: '<svg onload="window.__xss=6">', n: 2 }] })));
    await abrirPerfilCuerpo(p3); await suCuerpo(p3);
    await p3.click('.tgc-fila[data-g="pecho"]'); await p3.waitForSelector('.tgc-ej-fila');
    const fila = await p3.evaluate(id => { const f = document.querySelector('.tgc-ej-fila[data-id="' + id + '"]'); return f ? f.querySelector('.tgc-ej-nombre').textContent : null; }, ID);
    await p3.click('.tgc-ej-fila[data-id="' + ID + '"]'); await p3.waitForTimeout(250);
    const r13 = await p3.evaluate(() => ({
      nom: document.getElementById('tgc-ej-nom').textContent, paso: (document.querySelector('#tgc-ej-pasos li') || {}).textContent,
      enlaces: [...document.querySelectorAll('#tgc-ej-fuentes a')].map(a => a.getAttribute('href')),
      marcas: document.querySelectorAll('#cuerpo-panel img, #cuerpo-panel b[onclick], #cuerpo-panel [onerror], #cuerpo-panel [onload]').length,
      xss: window.__xss, series: TG_CUERPO.estado().series.length }));
    prueba('fichero manipulado: el nombre sale como texto, en la lista y en la ficha', fila === '<img src=x onerror="window.__xss=2">Press malo' && r13.nom === fila, String(fila) + ' / ' + r13.nom);
    prueba('fichero manipulado: el paso sale como texto', r13.paso === '<b onclick="window.__xss=3">paso</b> con marcas', r13.paso);
    prueba('fichero manipulado: de las fuentes, solo la de https (fuera javascript: y http:)', r13.enlaces.length === 1 && /^https:\/\//.test(r13.enlaces[0]), r13.enlaces.join(' '));
    prueba('lo guardado con HTML: fuera el grupo raro, el ejercicio raro y el pelo raro', r13.series === 1, String(r13.series));
    prueba('ni un elemento de los inyectados en la pantalla, y nada se ejecuta', r13.marcas === 0 && r13.xss === undefined, r13.marcas + ' ' + r13.xss);
    prueba('…sin errores de página', e3.length === 0, e3.join(' | '));
    await c3.close();
  }

  // 14. (la app) las fuentes, en cada idioma: las notas en castellano de la entrega, traducidas
  {
    const fs = require('fs'), path = require('path');
    const s = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8');
    const a = s.indexOf('var NOTAS_FUENTE = {'), b = s.indexOf('function fuenteTxt', a), c = s.indexOf('\n  }\n', b);
    const UI = {}; { const i = s.indexOf('var CUERPO_UI = {'), j = s.indexOf('\n  };', i);
      for (const l of s.slice(i, j).split('\n')) { const m = l.match(/^\s*"(cuerpo[A-Za-z0-9_]+)": (\{.*\}),?$/); if (m) UI[m[1]] = JSON.parse(m[2]); } }
    const d = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', 'ejercicios.json'), 'utf8'));
    const MARCAS = /\b(conjunto|datos|artículo|profesionales|folleto|hoja|pacientes|vídeo|texto|máquina|ejercicios|fuente|comunitaria|barra|mancuernas|bandas?|poleas?|banco|fitball|fondos|biblioteca|salud|extracto|septiembre|universidad|programa|casa|copia|patrocinado|estudio)\b/i;
    /* (13-11-2026, bloque 35) las palabras de las notas nuevas (las de los títulos de las fichas nuevas), y las siglas */
    const MARCAS35 = /\b(revisad[oa]|fisioterapeutas?|cirujano|médico|ejército|gobierno|guía|publicad[oa]|alojad[oa]|cartel|díptico|edición|iniciativa|ayuntamiento|servicio|contenido|consejos|sesiones|técnica|clínica|archivo|entrenadores|Dublín|Misuri|Británica|otros|versión|curso|flexión|encimera|podología|musculoesquelética|comité clínico|balón|medicinal|Guardia Nacional|Departamento|Veteranos|inglesa|web municipal)\b|EE\. ?UU\./i;
    /* los documentos en castellano (de organismos de España y Uruguay): su título es su nombre y se queda; sus notas, no */
    const ES_DOC = /^(Ajuntament d'Alzira|Ayuntamiento de |Colexio Oficial de Fisioterapeutas de Galicia|Diputación de Almería|Distrito de Retiro|Ejército de Tierra|Junta de Andalucía|Ministerio de Sanidad|Municipio B de Montevideo|Secretaría Nacional del Deporte|Sociedad Española de Geriatría|Universidad de Cádiz|Universidad de Extremadura|VIVIFRAIL)/;
    /* lo que se queda: el titulo de wger tal como lo trae su conjunto de datos, y cuatro palabras que
       en italiano se escriben igual que en castellano */
    const QUEDA = /wger — Extensión de gluteos en polea/;
    const ITALIANO = new Set(['fitball', 'casa', 'copia', 'biblioteca']);
    /* (el interruptor del rumano, 22-11-2026) para el rumano, las mismas marcas con letra (de cualquier alfabeto) ni antes ni
       después: \b no ve la ă, la â, la î, la ș ni la ț, y «minge medicinală» (balón medicinal) casaba con «medicinal» */
    const conLetra = re => re.source.replace(/^\\b\(/, '(?<![\\p{L}])(').replace(/\)\\b/, ')(?![\\p{L}])');
    const MARCAS_RO = new RegExp(conLetra(MARCAS), 'iu'), MARCAS35_RO = new RegExp(conLetra(MARCAS35), 'iu');
    const mal14 = [];
    let n14 = 0;
    for (const L of ['en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) {
      const tx = k => (UI[k] || {})[L] || '¿' + k + '?';
      const [fuenteTxt, NF, TF] = a > 0 && c > b ? new Function('tx', s.slice(a, c + 4) + '\nreturn [fuenteTxt, NOTAS_FUENTE, TROZOS_FUENTE];')(tx) : [(t => t), {}, []];
      /* (bloque 35) lo que tiene traducción en este idioma no puede quedar en castellano: ni la nota entera ni el trozo */
      const restos = Object.keys(NF).filter(k => tx(NF[k]) !== k).map(k => '(' + k + ')').concat(TF.filter(p => tx(p[1]) !== p[0]).map(p => p[0]));
      for (const x of d.ejercicios) for (const q of x.f) {
        n14++;
        const r = fuenteTxt(q[0]), m = ES_DOC.test(q[0]) ? null : r.replace(QUEDA, '').match(L === 'ro' ? MARCAS_RO : MARCAS) || r.match(L === 'ro' ? MARCAS35_RO : MARCAS35);
        if (/¿cuerpo/.test(r) || (m && !(L === 'it' && ITALIANO.has(m[0].toLowerCase()))) || restos.some(k => r.includes(k))) mal14.push(L + ': ' + r);
      }
    }
    prueba('las ' + d.ejercicios.reduce((n, x) => n + x.f.length, 0) + ' fuentes, en los otros diez idiomas: ninguna nota en castellano', n14 > 8000 && !mal14.length, mal14.slice(0, 4).join(' | '));
    /* (bloque 35) las fichas nuevas traen sus citas con notas nuevas («revisado por fisioterapeutas», «Gobierno de Queensland»…) */
    prueba('(bloque 35) las fuentes de las fichas nuevas también: ' + d.ejercicios.slice(533).reduce((n, x) => n + x.f.length, 0) + ' citas, con sus notas en los otros diez idiomas',
      d.ejercicios.length > 533 && !mal14.length, d.ejercicios.length + ' fichas');
    for (const L of ['en', 'zh', 'pl']) {
      await idioma(pg, L);
      await pg.click('.tgc-fila[data-g="pecho"]'); await pg.waitForSelector('.tgc-ej-fila');
      await pg.click('.tgc-ej-fila[data-id="press-banca-barra"]'); await pg.waitForTimeout(200);
      const f14 = await pg.evaluate(() => [...document.querySelectorAll('#tgc-ej-fuentes a')].map(e => e.textContent));
      const barra = { en: '(barbell)', zh: '(杠铃)', pl: '(sztanga)' }[L];
      prueba(L + ': en la ficha, las fuentes con sus notas en ' + L + ' («' + barra + '», no «(barra)»)', f14.some(t => t.includes(barra)) && !f14.some(t => /\((barra|conjunto de datos)\)/.test(t)), f14.join(' | '));
      await pg.click('#tgc-ej-cerrar'); await pg.waitForTimeout(200);
    }
    await idioma(pg, 'es');
  }

  // 15. (la app) los menores, con el año de nacimiento escrito en el formulario del perfil, el de
  //     verdad: desde el 10-11-2026 (#99), en la pestaña «Evolución» de «Su cuerpo» (se escribe, se guarda y
  //     se vuelve a «Músculos», que se pinta otra vez al salir de «Evolución»). Sin la referencia del 10 (ni en
  //     «Las cifras» ni en la hoja), y con la recomendación de su edad; con un año de adulto, o sin año, vuelve
  {
    const c5 = await contexto(b), p5 = await c5.newPage(), e5 = []; vigilar(p5, e5);
    await abrirApp(p5); await abrirPerfilCuerpo(p5); await suCuerpo(p5);
    const anio = await p5.evaluate(() => new Date().getFullYear());
    const conAnio = async (v) => {
      await p5.click('#tgc-modo-e'); await p5.waitForTimeout(250);
      await p5.fill('#tgp-nac', v); await p5.click('#tgp-save'); await p5.waitForTimeout(200);
      const guardado = await p5.evaluate(() => (JSON.parse(localStorage.getItem('tenerife.perfil')) || {}).nacimiento);
      await p5.click('#tgc-modo-m'); await p5.waitForTimeout(250);
      return Object.assign({ guardado }, await p5.evaluate(() => ({ ref: !document.getElementById('tgc-cifras-ref').hidden, hRef: !document.getElementById('tgc-h-ref').hidden,
        reco: document.getElementById('tgc-reco').textContent, cifras: document.getElementById('tgc-cifras-reco').textContent })));
    };
    const m15 = await conAnio(String(anio - 15));
    prueba('perfil con 15 años: sin la referencia del 10, y la recomendación de 5 a 17 años (en la pantalla y en «Las cifras»)', m15.guardado === anio - 15 && !m15.ref && !m15.hRef && /^La OMS \(2020\) recomienda de 5 a 17 años/.test(m15.reco) && m15.cifras === m15.reco, JSON.stringify(m15));
    const a15 = await conAnio(String(anio - 30));
    prueba('perfil con 30 años: la referencia del ACSM y la recomendación de adultos', a15.guardado === anio - 30 && a15.ref && a15.hRef && /recomiendan a los adultos/.test(a15.reco), JSON.stringify(a15));
    const s15 = await conAnio('');
    prueba('perfil sin año: como un adulto', s15.guardado === null && s15.ref && s15.hRef && /recomiendan a los adultos/.test(s15.reco), JSON.stringify(s15));
    prueba('…sin errores de página', e5.length === 0, e5.join(' | '));
    await c5.close();
  }

  // 16. (la app) la línea del día de la semana, con los dos puntos de cada idioma, como las filas del
  //     módulo: en francés con su espacio delante, en chino los de ancho completo y sin espacios; y
  //     el botón del día se llama igual
  {
    const DOS = { fr: /^\S.*\S : 10 séries$/, zh: /^[^:：\s]+：10 组$/, zht: /^[^:：\s]+：10 組$/, de: /^\S.*\S: 10 Sätze$/ };
    await ejemplo(pg);   // hoy, 10 series
    for (const L of Object.keys(DOS)) {
      await idioma(pg, L); await pg.waitForTimeout(100);
      const r16 = await pg.evaluate(() => { const b = document.querySelector('#tgc-dias7 .tgc-dia[aria-pressed="true"]');
        return { txt: document.getElementById('tgc-dia-txt').textContent, nombre: b && b.getAttribute('aria-label') }; });
      prueba(L + ': la línea del día, con los dos puntos de su idioma («' + r16.txt + '»), y el botón del día se llama igual', DOS[L].test(r16.txt) && r16.nombre === r16.txt, JSON.stringify(r16));
    }
    await idioma(pg, 'es');
  }

  // 17. (la app) el iPhone con isla dinámica: 59 px arriba y 34 abajo (Chromium simula el margen,
  //     Emulation.setSafeAreaInsetsOverride). La escena pasa por debajo de la hora, de borde a borde; la
  //     cabecera de «Su cuerpo», no: su flecha y su título empiezan debajo del margen, también al bajar
  //     (pegada y opaca) y sin escena («Comida»); la barra de modos deja el margen de abajo; y un toque con
  //     el dedo en el pecho abre su hoja, pegada abajo
  {
    const c7 = await contexto(b, { contexto: { viewport: { width: 393, height: 852 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } });
    const p7 = await c7.newPage(); const e7 = []; vigilar(p7, e7);
    const cdp7 = await c7.newCDPSession(p7);
    let simula = true;
    try { await cdp7.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 59, topMax: 59, bottom: 34, bottomMax: 34, left: 0, leftMax: 0, right: 0, rightMax: 0 } }); } catch (e) { simula = false; }
    prueba('isla dinámica: Chromium simula el margen del iPhone (59 px arriba)', simula);
    if (simula) {
      await abrirApp(p7); await abrirPerfilCuerpo(p7); await suCuerpo(p7); await p7.waitForTimeout(600);
      const medir = () => p7.evaluate(() => { const r = s => { const x = document.querySelector(s).getBoundingClientRect(); return [Math.round(x.top), Math.round(x.bottom)]; };
        const t = document.getElementById('tgc-top');
        return { margen: getComputedStyle(t).paddingTop, top: r('#tgc-top'), h1: r('#tgc-titulo'), back: r('#tgc-back'), escena: r('#tgc-escena'), modos: r('#tgc-modos'), boton: r('#tgc-modo-m'),
          pegada: document.getElementById('tgc').classList.contains('pegada'), fondo: getComputedStyle(t).backgroundColor, sinEscena: document.getElementById('cuerpo-panel').classList.contains('sin-escena') }; });
      const opaca = x => !/rgba\(0, 0, 0, 0\)|transparent/.test(x);
      const a7 = await medir();
      prueba('isla dinámica: la escena desde el borde de arriba (pasa por debajo de la hora); la cabecera, en cristal, con su flecha y su título debajo del margen; la barra de modos abajo, con su margen',
        a7.margen === '59px' && a7.escena[0] === 0 && a7.top[0] === 0 && a7.back[0] >= 59 && a7.h1[0] >= 59 && a7.modos[1] === 852 && a7.boton[1] <= 852 - 34 && !a7.pegada && !opaca(a7.fondo), JSON.stringify(a7));
      await p7.evaluate(() => { document.getElementById('cuerpo-panel').scrollTop += 700; }); await p7.waitForTimeout(300);
      const b7 = await medir();
      prueba('isla dinámica: al bajar, la cabecera se queda pegada arriba, opaca, con su título debajo del margen', b7.top[0] === 0 && b7.h1[0] >= 59 && b7.pegada && opaca(b7.fondo), JSON.stringify(b7));
      await p7.click('#tgc-modo-c'); await p7.waitForTimeout(400);
      const c7m = await medir();
      prueba('isla dinámica: sin escena («Comida»), la cabecera opaca desde el borde, con su título debajo del margen', c7m.top[0] === 0 && c7m.h1[0] >= 59 && c7m.sinEscena && opaca(c7m.fondo), JSON.stringify(c7m));
      await p7.click('#tgc-modo-m'); await p7.waitForTimeout(300);
      await p7.evaluate(() => { document.getElementById('cuerpo-panel').scrollTop = 0; }); await p7.waitForTimeout(200);
      const z7 = await p7.evaluate(() => { const z = document.querySelector('#tgc-cara .tgf-z[data-g="pecho"]').getBoundingClientRect(); return [z.left + z.width / 2, z.top + z.height / 2]; });
      await p7.touchscreen.tap(z7[0], z7[1]); await p7.waitForTimeout(700);
      const d7 = await p7.evaluate(() => ({ hoja: !document.getElementById('tgc-hoja').hidden, tit: document.getElementById('tgc-hoja-tit').textContent, abajo: Math.round(document.getElementById('tgc-hoja').getBoundingClientRect().bottom) }));
      prueba('isla dinámica: un toque con el dedo en el pecho abre su hoja, pegada abajo', d7.hoja && d7.tit === 'Pecho' && d7.abajo === 852, JSON.stringify(d7));
    }
    prueba('isla dinámica: sin errores de página', e7.length === 0, e7.join(' | '));
    await c7.close();
  }

  // 18. (la app) lo nuevo de la entrega del 1 de noviembre (3 de noviembre de 2026; desde el 6, con «Su
  //     cuerpo» encima del perfil): «Preguntar», el panel SOS encima desde una respuesta, «Comida», «Su
  //     deporte», abrirCuerpo() con un modo o una pregunta, y el idioma con «Preguntar» abierto
  {
    const fs = require('fs'), path = require('path');
    const lee = f => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', f), 'utf8'));
    const A = lee('asistente-es.json'), A_DE = lee('asistente-de.json');
    const PRIV = A.respuestas.find(r => r.id === 'datos-privacidad');
    const URG = A.respuestas.find(r => r.id === 'urg-alergia') || A.respuestas.find(r => r.tipo === 'urgencia');
    const CON_SOS = A.respuestas.find(r => r.tipo !== 'urgencia' && r.tipo !== 'calculo' && r.edad === 'todos' && r.links.some(l => l.sos));
    const c8 = await contexto(b), p8 = await c8.newPage(), e8 = [], pide = [];
    let dialogos = 0;
    vigilar(p8, e8);
    p8.on('dialog', d => { dialogos++; d.dismiss().catch(() => {}); });
    p8.on('request', r => { if (r.url().startsWith(BASE)) pide.push(new URL(r.url()).pathname); });
    await abrirApp(p8); await abrirPerfilCuerpo(p8); await suCuerpo(p8);
    const preguntar = async q => {
      const n = await p8.evaluate(() => document.querySelectorAll('#tgc-charla .tgc-turno').length);
      await p8.fill('#tgc-preg', q); await p8.click('#tgc-preg-enviar');
      await p8.waitForFunction(n => document.querySelectorAll('#tgc-charla .tgc-turno').length > n, n, { timeout: 15000 }).catch(() => {});
      await p8.waitForTimeout(150);
    };
    const ultima = () => p8.evaluate(() => { const r = document.querySelector('#tgc-charla .tgc-turno:last-child .tgc-resp-t'); return r ? r.textContent : null; });

    await p8.click('#tgc-modo-p');
    await p8.waitForFunction(() => { const f = document.getElementById('tgc-preg-form'); return f && !f.hidden; }, null, { timeout: 15000 }).catch(() => {});
    const r18 = await p8.evaluate(() => ({ pulsado: document.getElementById('tgc-modo-p').getAttribute('aria-pressed'), vista: !document.getElementById('tgc-vista-preguntar').hidden,
      escena: document.getElementById('tgc-escena').hidden, sinEscena: document.getElementById('cuerpo-panel').classList.contains('sin-escena'), encima: document.getElementById('cuerpo-panel').parentNode === document.body,
      estado: document.getElementById('tgc-asis-estado').textContent, pie: document.getElementById('tgc-ia').textContent, ia: UI_TX.cuerpoAsisRevisado.es,
      sugeridas: document.querySelectorAll('#tgc-sugeridas .tgc-chip-preg').length, estadoHist: JSON.stringify(history.state) }));
    prueba('«Preguntar»: su vista, sin la escena (la cabecera, opaca), con preguntas sugeridas, encima del perfil y sin entrada propia en el historial', r18.pulsado === 'true' && r18.vista && r18.escena && r18.sinEscena
      && r18.encima && r18.sugeridas > 0 && r18.estadoHist === '{"tgPerfil":1,"tgCuerpo":1}', JSON.stringify(r18));
    prueba('…sus respuestas llegan de datos/cuerpo/asistente-es.json', pide.includes('/datos/cuerpo/asistente-es.json'), pide.filter(x => /asistente/.test(x)).join(' '));
    prueba('…y dice la IA con la frase que decidió Jerome, encima de las respuestas y al pie («' + r18.ia + '»)', /\bIA\b/.test(r18.ia) && r18.estado === r18.ia && r18.pie === r18.ia, JSON.stringify(r18));
    await preguntar(PRIV.q);
    const t18 = await ultima();
    prueba('«' + PRIV.q + '»: su respuesta, la de datos-privacidad', t18 === PRIV.r.t, t18);
    // (6-11-2026) una pregunta por un color nuevo del mapa: la respuesta de los colores, con los tres por su nombre
    const COLORES = A.respuestas.find(r => r.id === 'colores-del-mapa');
    await preguntar('¿qué es el color naranja?');
    const t18c = await ultima();
    prueba('«¿qué es el color naranja?»: la respuesta de los colores del mapa, que dice rosa, naranja y amarillo', !!COLORES && t18c === COLORES.r.t && /rosa.*naranja.*amarillo/.test(t18c || ''), t18c);
    const HOSTIL = '<img src=x onerror="window.__pwned=1"> calor';
    await preguntar(HOSTIL);
    const x18 = await p8.evaluate(H => ({ texto: [...document.querySelectorAll('#tgc-charla .tgc-yo')].some(p => p.textContent === H),
      imgs: document.querySelectorAll('#tgc-charla img').length, pwned: !!window.__pwned }), HOSTIL);
    prueba('lo que se escribe sale como texto: el <img onerror> ni se pinta ni se ejecuta', x18.texto && !x18.imgs && !x18.pwned, JSON.stringify(x18));
    await preguntar(URG.q);
    const u18 = await p8.evaluate(() => { const t = document.querySelector('#tgc-charla .tgc-turno:last-child');
      return { urg: !!(t && t.querySelector('.tgc-resp.es-urgente')), tel: !!(t && t.querySelector('a[href="tel:112"]')) }; });
    prueba('una urgencia («' + URG.q + '»): la respuesta de urgencia, con el 112 para llamar', u18.urg && u18.tel, JSON.stringify(u18));

    // la barra de la pregunta, quieta al final de la charla (3 de noviembre de 2026; Jerome, con una
    // captura del iPhone: «cuando sube la página por arriba sigue subiendo con la persona»). Iba pegada
    // abajo y, con el margen del perfil sumado, flotaba encima de las respuestas. Se mira con el final de
    // la charla a media pantalla (la barra, a la vista) y con la charla vista desde arriba: la barra no se
    // separa de la charla, y desde arriba no tapa nada
    const barra = desde => p8.evaluate(d => {
      const pn = document.getElementById('cuerpo-panel'), ch = document.getElementById('tgc-charla'), f = document.getElementById('tgc-preg-form');
      if (d === 'abajo') pn.scrollTop += ch.getBoundingClientRect().bottom - innerHeight / 2;
      else pn.scrollTop += ch.getBoundingClientRect().top - 150;
      const c = ch.getBoundingClientRect(), q = f.getBoundingClientRect();
      return { pos: getComputedStyle(f).position, hueco: Math.round(q.top - c.bottom), barra: Math.round(q.top), charlaAbajo: Math.round(c.bottom), alto: innerHeight };
    }, desde);
    const v1 = await barra('abajo'); await p8.waitForTimeout(150);
    const v2 = await barra('arriba'); await p8.waitForTimeout(150);
    prueba('la barra de la pregunta no sigue al desplazarse: quieta al final de la charla, a la vista y con la charla vista desde arriba, y desde arriba no tapa las respuestas',
      v1.pos === 'static' && v2.pos === 'static' && v1.barra > 0 && v1.barra < v1.alto && v2.charlaAbajo > v2.alto + 40 && v1.hueco === v2.hueco && v2.barra > v2.alto, JSON.stringify({ v1, v2 }));

    // el panel SOS encima, desde el enlace de una respuesta: su «atrás» y su Escape lo cierran a él solo
    await preguntar(CON_SOS.q);
    const guia = CON_SOS.links.find(l => l.sos).sos;
    const turnos = await p8.evaluate(() => document.querySelectorAll('#tgc-charla .tgc-turno').length);
    const abrirLaGuia = async () => {
      await p8.click('#tgc-charla .tgc-turno:last-child .tgc-enlace[data-sos]');
      await p8.waitForFunction(() => window.TG_SOS && !document.getElementById('sos-panel').hidden, null, { timeout: 15000 }).catch(() => {});
      await p8.waitForTimeout(300);
    };
    const como = () => p8.evaluate(() => { const e = document.elementFromPoint(195, 420), cp = document.getElementById('cuerpo-panel');
      return { sos: !document.getElementById('sos-panel').hidden, encima: !!(e && e.closest('#sos-panel')), vista: window.TG_SOS ? TG_SOS.estado.vista : null,
        perfil: !document.getElementById('perfil-panel').hidden, cuerpo: TG_CUERPO.abierto() && !cp.hidden,
        turnos: document.querySelectorAll('#tgc-charla .tgc-turno').length, preguntar: document.getElementById('tgc-modo-p').getAttribute('aria-pressed') }; });
    await abrirLaGuia();
    const s1 = await como();
    prueba('el enlace de una respuesta («' + CON_SOS.q + '») abre su guía del panel SOS («' + guia + '»), encima de todo', s1.sos && s1.encima && s1.vista === guia && s1.perfil, JSON.stringify(s1));
    for (let i = 0; i < 3 && (await como()).sos; i++) { await p8.evaluate(() => history.back()); await p8.waitForTimeout(450); }
    const s2 = await como();
    prueba('«atrás» cierra el panel SOS y deja el perfil, «Su cuerpo» y la conversación como estaban', !s2.sos && s2.perfil && s2.cuerpo && s2.turnos === turnos && s2.preguntar === 'true', JSON.stringify(s2));
    await abrirLaGuia();
    for (let i = 0; i < 3 && (await como()).sos; i++) { await p8.keyboard.press('Escape'); await p8.waitForTimeout(300); }
    const s3 = await como();
    prueba('y Escape también: cierra el panel SOS y nada más (el perfil, «Su cuerpo» y la conversación siguen)', !s3.sos && s3.perfil && s3.cuerpo && s3.turnos === turnos && s3.preguntar === 'true', JSON.stringify(s3));

    // «Comida»: apagado hasta que la persona lo enciende
    await p8.click('#tgc-modo-c'); await p8.waitForTimeout(200);
    const k1 = await p8.evaluate(() => { const e = TG_CUERPO.estado();
      return { intro: !document.getElementById('tgc-com-intro').hidden, diario: !document.getElementById('tgc-com-diario').hidden, escena: document.getElementById('tgc-escena').hidden,
        on: e.comida.on, dias: Object.keys(e.comida.d).length }; });
    prueba('«Comida»: apagado hasta que la persona lo enciende, sin nada anotado y sin el personaje', k1.intro && !k1.diario && k1.escena && !k1.on && k1.dias === 0, JSON.stringify(k1));
    await p8.click('#tgc-com-empezar'); await p8.waitForTimeout(150);
    for (let i = 0; i < 2; i++) { await p8.click('#tgc-com-dia .tgc-com-fila[data-g="frutas"] button[data-d="1"]'); await p8.waitForTimeout(120); }
    const k2 = await p8.evaluate(() => { const g = JSON.parse(localStorage.getItem('tenerife.cuerpo')).comida, f = Object.keys(g.d);
      return { on: g.on, dias: f.length, n: f.length ? g.d[f[0]].frutas : 0, cuenta: document.querySelector('#tgc-com-dia .tgc-com-fila[data-g="frutas"] .tgc-com-n').textContent,
        vivo: document.getElementById('tgc-com-vivo').textContent, debe: UI_TX.cuerpoComVivo.es.replace('{g}', UI_TX.cuerpoComG_frutas.es).replace('{n}', '2'),
        barra: (b => b ? getComputedStyle(b).backgroundColor : 'sin barra')(document.querySelector('#tgc-com-dia .tgc-com-fila[data-g="frutas"] .tgc-com-lleno')) }; });
    prueba('«Comida», encendido: dos raciones de fruta, guardadas en el dispositivo, y el lector de pantalla lo dice («' + k2.debe + '»)', k2.on && k2.dias === 1 && k2.n === 2 && k2.cuenta === '2' && k2.vivo === k2.debe, JSON.stringify(k2));
    // (6-11-2026) la barra de «Comida» no usa los niveles del mapa de músculos: sigue en su oro (#E0B44C)
    prueba('«Comida»: su barra, en el oro de siempre', k2.barra === 'rgb(224, 180, 76)', k2.barra);
    await p8.click('#tgc-com-borrar'); await p8.waitForTimeout(100); await p8.click('#tgc-com-borrar-si'); await p8.waitForTimeout(150);
    const k3 = await p8.evaluate(() => ({ d: Object.keys(TG_CUERPO.estado().comida.d).length, g: Object.keys(JSON.parse(localStorage.getItem('tenerife.cuerpo')).comida.d).length }));
    prueba('«' + await p8.evaluate(() => UI_TX.cuerpoComBorrar.es) + '», con su confirmación en la página: fuera la comida anotada', k3.d === 0 && k3.g === 0, JSON.stringify(k3));

    // «Su deporte»: su guía y sus grupos en el personaje
    await p8.click('#tgc-modo-m'); await p8.waitForTimeout(200);
    await p8.selectOption('#tgc-dep-sel', 'surf');
    await p8.waitForFunction(() => !document.getElementById('tgc-dep-ficha').hidden, null, { timeout: 15000 }).catch(() => {});
    const d18 = await p8.evaluate(() => ({ ficha: !document.getElementById('tgc-dep-ficha').hidden, secciones: document.querySelectorAll('#tgc-dep-ficha .tgc-dep-sec').length,
      guardado: JSON.parse(localStorage.getItem('tenerife.cuerpo')).deporte, prio: document.querySelectorAll('#cuerpo-panel .tgf-prio').length }));
    prueba('«Su deporte»: al elegir uno, su guía (de datos/cuerpo/deportes-es.json) y sus grupos prioritarios en el personaje', d18.ficha && d18.secciones > 0 && d18.guardado === 'surf'
      && d18.prio > 0 && pide.includes('/datos/cuerpo/deportes-es.json'), JSON.stringify(d18));

    // abrirCuerpo() con un modo o una pregunta: el perfil en su pestaña Cuerpo y «Su cuerpo» encima, en ese modo
    await p8.evaluate(() => abrirCuerpo({ modo: 'comida' })); await p8.waitForTimeout(300);
    const m1 = await p8.evaluate(() => ({ c: document.getElementById('tgc-modo-c').getAttribute('aria-pressed'), encima: document.getElementById('cuerpo-panel').parentNode === document.body && TG_CUERPO.abierto(),
      perfil: !document.getElementById('perfil-panel').hidden && TG_PERFIL.estado().pestana === 'cuerpo', n: document.querySelectorAll('#cuerpo-panel').length }));
    prueba('abrirCuerpo({ modo: «comida» }) la pone en «Comida», encima del perfil, una sola vez', m1.c === 'true' && m1.encima && m1.perfil && m1.n === 1, JSON.stringify(m1));
    await p8.evaluate(q => abrirCuerpo({ pregunta: q }), PRIV.q);
    await p8.waitForFunction(t => { const r = document.querySelector('#tgc-charla .tgc-turno:last-child .tgc-resp-t');
      return r && r.textContent === t && document.getElementById('tgc-modo-p').getAttribute('aria-pressed') === 'true'; }, PRIV.r.t, { timeout: 15000 }).catch(() => {});
    const m2 = await p8.evaluate(() => ({ p: document.getElementById('tgc-modo-p').getAttribute('aria-pressed'), r: (document.querySelector('#tgc-charla .tgc-turno:last-child .tgc-resp-t') || {}).textContent,
      encima: document.getElementById('cuerpo-panel').parentNode === document.body && TG_CUERPO.abierto() }));
    prueba('abrirCuerpo({ pregunta }) la pone en «Preguntar», encima del perfil, y ya responde', m2.p === 'true' && m2.r === PRIV.r.t && m2.encima, JSON.stringify(m2));

    // el idioma con «Preguntar» abierto
    await idioma(p8, 'de');
    await p8.waitForFunction(() => { const f = document.getElementById('tgc-preg-form'); return f && !f.hidden && document.getElementById('tgc-asis-estado').textContent === UI_TX.cuerpoAsisRevisado.de; }, null, { timeout: 15000 }).catch(() => {});
    const qDe = new Set(A_DE.respuestas.map(r => r.q));
    const i18 = await p8.evaluate(() => ({ estado: document.getElementById('tgc-asis-estado').textContent, debe: UI_TX.cuerpoAsisRevisado.de,
      chips: [...document.querySelectorAll('#tgc-sugeridas .tgc-chip-preg')].map(b => b.textContent) }));
    prueba('el idioma con «Preguntar» abierto: en alemán, las respuestas de asistente-de.json, sus preguntas sugeridas y su frase de la IA', pide.includes('/datos/cuerpo/asistente-de.json')
      && i18.estado === i18.debe && i18.chips.length > 0 && i18.chips.every(q => qDe.has(q)), JSON.stringify(i18));
    await idioma(p8, 'es');
    prueba('«Preguntar», «Comida» y «Su deporte»: ninguna ventana (alert, confirm)', dialogos === 0, String(dialogos));
    prueba('…y ningún error de página', e8.length === 0, e8.join(' | '));
    await c8.close();
  }

  // 18b. (la app) sin las respuestas (sin red y sin haberlas guardado nunca): su aviso y «Reintentar»,
  //      que con red otra vez las trae
  {
    const c9 = await contexto(b), p9 = await c9.newPage(), e9 = [];
    vigilar(p9, e9);
    let cortar = true;
    await p9.route('**/datos/cuerpo/asistente-*.json', r => cortar ? r.abort() : r.continue());
    await abrirApp(p9); await abrirPerfilCuerpo(p9); await suCuerpo(p9);
    await p9.click('#tgc-modo-p');
    await p9.waitForFunction(() => !document.getElementById('tgc-asis-reintentar').hidden, null, { timeout: 15000 }).catch(() => {});
    const o1 = await p9.evaluate(() => ({ estado: document.getElementById('tgc-asis-estado').textContent, debe: UI_TX.cuerpoAsisError.es,
      sinForm: document.getElementById('tgc-preg-form').hidden, re: !document.getElementById('tgc-asis-reintentar').hidden }));
    prueba('sin las respuestas: «' + o1.debe + '», con «Reintentar» y sin el formulario', o1.estado === o1.debe && o1.sinForm && o1.re, JSON.stringify(o1));
    cortar = false;
    await p9.click('#tgc-asis-reintentar');
    await p9.waitForFunction(() => !document.getElementById('tgc-preg-form').hidden, null, { timeout: 15000 }).catch(() => {});
    const o2 = await p9.evaluate(() => ({ form: !document.getElementById('tgc-preg-form').hidden, re: document.getElementById('tgc-asis-reintentar').hidden }));
    prueba('…y con red otra vez, «Reintentar» las trae', o2.form && o2.re, JSON.stringify(o2));
    prueba('…sin errores de página', e9.length === 0, e9.join(' | '));
    await c9.close();
  }

  // 19. (sin navegador) las respuestas y las guías que citan un texto de la pantalla («Últimas
  //     anotaciones», «Borrar lo anotado»…) lo citan tal cual, en los once idiomas (3 de noviembre de
  //     2026: en chino tradicional, dos respuestas citaban «最近記錄» y la pantalla dice «最近紀錄»). El
  //     polaco escribe con „…” las comillas de dentro, como su norma
  {
    const fs = require('fs'), path = require('path');
    const s = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8');
    const UI = {}; { const i = s.indexOf('var CUERPO_UI = {'), j = s.indexOf('\n  };', i);
      for (const l of s.slice(i, j).split('\n')) { const m = l.match(/^\s*"(cuerpo[A-Za-z0-9_]+)": (\{.*\}),?$/); if (m) UI[m[1]] = JSON.parse(m[2]); } }
    const L = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
    const SALTA = new Set(['v', 'k', 'u', 'f', 'id', 'cat', 'tipo', 'edad', 'rel', 'links', 'cert', 'gg', 'ej', 'sos']);
    const plano = (o, r, d) => {
      if (typeof o === 'string') d[r] = o;
      else if (Array.isArray(o)) o.forEach((x, i) => plano(x, r + '[' + i + ']', d));
      else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!SALTA.has(k)) plano(v, r + '.' + k, d);
      return d;
    };
    const lee = f => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', f), 'utf8'));
    const T = {};
    for (const l of L) {
      const d = {};
      for (const x of lee('asistente-' + l + '.json').respuestas) plano(x, 'asistente ' + x.id, d);
      for (const x of lee('deportes-' + l + '.json').deportes) plano(Object.assign({}, x, { qs: (x.qs || []).map(q => q[1]) }), 'deporte ' + x.id, d);
      T[l] = d;
    }
    /* las citas «…», con las de dentro: «Borrar los datos de «Su cuerpo»» */
    const citas = t => { const out = [];
      for (let i = t.indexOf('«'); i >= 0; i = t.indexOf('«', i + 1)) { let n = 0, j = i; for (; j < t.length; j++) { if (t[j] === '«') n++; else if (t[j] === '»' && --n === 0) break; } out.push(t.slice(i + 1, j)); }
      return out; };
    /* (12-11-2026) las comillas de dentro se escriben a la manera de cada idioma («Borrar los datos de “Su cuerpo”»,
       «Изтрий данните от „Вашето тяло“», 「删除『我的身体』数据」): se compara sin mirar de qué tipo son. Antes, una cita
       con comillas dentro no se miraba, y el búlgaro de «borrar-datos» seguía citando el botón de antes, «Изтриване…» */
    const sinComillas = t => String(t).replace(/[«»“”„‟‘’‚「」『』]/g, '"');
    const porEs = {}; for (const [k, v] of Object.entries(UI)) (porEs[sinComillas(v.es)] = porEs[sinComillas(v.es)] || []).push(k);
    const usos = []; for (const [donde, t] of Object.entries(T.es)) for (const c of citas(t)) if (porEs[sinComillas(c)]) usos.push([donde, porEs[sinComillas(c)]]);
    const malas = [];
    for (const [donde, ks] of usos) for (const l of L.slice(1)) {
      const t = sinComillas(T[l][donde] || '');
      if (!ks.some(k => t.includes(sinComillas(UI[k][l]))))
        malas.push(l + ' ' + donde + ': «' + ks.map(k => UI[k][l]).join('» o «') + '»');
    }
    prueba('las respuestas y las guías que citan un texto de la pantalla (' + usos.length + ' citas) lo citan tal cual en los once idiomas', usos.length >= 20 && !malas.length, malas.slice(0, 4).join(' · '));
    /* (12-11-2026, #120) «progresar» decía «La app guarda cuántas series hace, no el peso»: desde #120 guarda también
       las repeticiones y el peso. Ahora manda a «Su fuerza», en la pestaña «Evolución», con sus nombres tal cual */
    const malProg = L.filter(l => { const x = lee('asistente-' + l + '.json').respuestas.find(r => r.id === 'progresar'), t = sinComillas(((x || {}).r || {}).p ? x.r.p[3] : '');
      return !t.includes(sinComillas(UI.cuerpoFuerzaTit[l])) || !t.includes(sinComillas(UI.cuerpoModoEvolucion[l])); });
    prueba('«progresar» ya no dice que la app no guarda el peso: manda a «Su fuerza», en «Evolución», en los once idiomas', !malProg.length, malProg.join(' '));
    /* y la política de privacidad (ppDatosCuerpoTxt), que dice con qué botón se borra todo: ese botón, tal cual
       (3 de noviembre de 2026: en búlgaro citaba «Изтриване…», el de un módulo de antes, y la pantalla dice «Изтрий…») */
    const malPol = [];
    for (const l of L) {
      const t = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'idiomas', 'privacidad', l + '.json'), 'utf8')).ppDatosCuerpoTxt, bo = UI.cuerpoBorrar[l];
      if (!(t.includes(bo) || (l === 'pl' && t.includes(bo.replace(/«([^«»]*)»/g, '„$1”'))))) malPol.push(l + ': «' + bo + '»');
    }
    prueba('la política de privacidad cita el botón de borrar «Su cuerpo» tal cual, en los once idiomas', !malPol.length, malPol.join(' · '));
  }

  // 19b. (sin navegador; 6 de noviembre de 2026, el bloque 1 del rediseño) los niveles del mapa ya no son de
  //      oro, y el asistente lo decía en cuatro frases («tres tonos de oro», «el tono de oro más alto»…) y en
  //      lo que usa para buscar. En los once idiomas: las seis respuestas que hablan del mapa no nombran el
  //      oro; la de los colores y la frase del mapa dicen rosa, naranja y amarillo, por ese orden; y el
  //      buscador del propio módulo lleva a «colores-del-mapa» las preguntas por cada color y a
  //      «por-que-diez-series» la de por qué el amarillo empieza en 10
  {
    const fs = require('fs'), path = require('path'), vm = require('vm');
    const L = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
    const lee = l => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', 'asistente-' + l + '.json'), 'utf8')).respuestas;
    const DEL_MAPA = ['como-anotar', 'cuantas-series', 'que-cuenta-como-serie', 'colores-del-mapa', 'por-que-diez-series', 'que-entreno-hoy'];
    const sinLetra = '(?<![\\p{L}])', niLetra = '(?![\\p{L}])';
    const ORO = { es: new RegExp(sinLetra + '(oro|dorad\\p{L}*)' + niLetra, 'iu'), en: /gold/i, fr: new RegExp(sinLetra + '(or|dor[ée]e?s?)' + niLetra, 'iu'), de: /gold/i,
      it: new RegExp(sinLetra + '(oro|dorat\\p{L}*)' + niLetra, 'iu'), nl: /goud/i, zh: /金色|最深/, zht: /金色|最深/, bg: /злат/i, pl: /złot/i,
      ro: new RegExp(sinLetra + '(aur|aurul|aurului|auri\\p{L}*)' + niLetra, 'iu') };   // en chino, tampoco «el más oscuro» (最深), ni en lo que enseña ni en lo que usa para buscar: el nivel más alto es ahora el más claro
    const COLOR = { es: ['rosa', 'naranja', 'amarillo'], en: ['pink', 'orange', 'yellow'], fr: ['rose', 'orange', 'jaune'], de: ['rosa', 'orange', 'gelb'], it: ['rosa', 'arancione', 'giallo'],
      nl: ['roze', 'oranje', 'geel'], zh: ['粉色', '橙色', '黄色'], zht: ['粉紅色', '橘色', '黃色'], bg: ['розово', 'оранжево', 'жълто'], pl: ['różowy', 'pomarańczowy', 'żółty'], ro: ['roz', 'portocaliu', 'galben'] };
    /* por idioma: una pregunta por el rosa, otra por el naranja, otra por el amarillo y la de las 10 series */
    const PREG = {
      es: ['mi brazo sale rosa', '¿qué es el color naranja?', 'qué quiere decir el amarillo', '¿por qué el amarillo empieza en 10?'],
      en: ['what does pink mean?', 'why is a muscle orange?', 'what does yellow mean?', 'why does yellow start at 10?'],
      fr: ['que veut dire le rose ?', 'pourquoi un muscle est orange ?', 'ça veut dire quoi le jaune', 'pourquoi le jaune commence à 10 ?'],
      de: ['Was bedeutet Rosa?', 'Was ist die orange Farbe?', 'Was heißt Gelb', 'Warum fängt Gelb bei 10 an?'],
      it: ['cosa significa il rosa?', 'perché un muscolo è arancione?', 'cosa vuol dire il giallo', 'perché il giallo parte da 10?'],
      nl: ['wat betekent roze?', 'waarom is een spier oranje?', 'wat betekent geel', 'waarom begint geel bij 10?'],
      zh: ['粉色是什么意思？', '为什么肌肉是橙色的？', '黄色代表什么', '为什么黄色从10开始？'],
      zht: ['粉紅色是什麼意思？', '為什麼肌肉是橘色的？', '黃色代表什麼', '為什麼黃色從10開始？'],
      bg: ['какво значи розовото', 'защо един мускул е оранжев', 'какво значи жълто', 'защо жълтото започва от 10'],
      pl: ['co oznacza różowy', 'dlaczego mięsień jest pomarańczowy', 'co znaczy żółty', 'dlaczego żółty zaczyna się od 10'],
      ro: ['brațul meu e roz', 'de ce un mușchi e portocaliu?', 'ce înseamnă galbenul', 'de ce galbenul începe de la 10?']
    };
    const SALTA = new Set(['u', 'f', 'id', 'cat', 'tipo', 'edad', 'rel', 'links', 'cert']);
    const todo = (o, d) => { if (typeof o === 'string') d.push(o); else if (Array.isArray(o)) o.forEach(x => todo(x, d)); else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!SALTA.has(k)) todo(v, d); return d; };
    const M = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8'), ctx = {};
    vm.createContext(ctx); vm.runInContext(M.slice(M.indexOf('/* buscador.js —'), M.indexOf('/* ── la pantalla «Su cuerpo» ── */')), ctx);
    const oro = [], orden = [], busca = []; let textos = 0, preguntas = 0;
    for (const l of L) {
      const R = lee(l), por = Object.fromEntries(R.map(r => [r.id, r]));
      for (const id of DEL_MAPA) for (const t of todo(por[id] || {}, [])) { textos++; if (ORO[l].test(t)) oro.push(l + ' ' + id + ': ' + t.slice(0, 70)); }
      const enOrden = t => { const x = String(t || '').toLowerCase(), i = COLOR[l].map(c => x.indexOf(c.toLowerCase())); return i[0] >= 0 && i[0] < i[1] && i[1] < i[2]; };
      const frases = [((por['colores-del-mapa'] || {}).r || {}).t, (((por['como-anotar'] || {}).r || {}).p || [])[1], (((por['que-cuenta-como-serie'] || {}).r || {}).p || [])[1]];
      frases.forEach(t => { if (!enOrden(t)) orden.push(l + ': ' + String(t).slice(0, 70)); });
      const b = ctx.TG_BUSCADOR.crear({ idioma: l, respuestas: R });
      PREG[l].forEach((q, i) => { for (const edad of [30, 15, null]) { preguntas++; const x = b.buscar(q, { edad }), quiere = i === 3 ? 'por-que-diez-series' : 'colores-del-mapa';
        if (!(x.mejor && x.mejor.id === quiere)) busca.push(l + ' «' + q + '» (' + edad + '): ' + (x.mejor ? x.mejor.id : x.pista)); } });
    }
    prueba('el asistente no habla ya de oro para los niveles: ni lo que enseña ni lo que usa para buscar, en las seis respuestas del mapa y los once idiomas (' + textos + ' textos)', textos > 900 && !oro.length, oro.slice(0, 4).join(' · '));
    prueba('la respuesta de los colores y la frase del mapa dicen rosa, naranja y amarillo, por ese orden, en los once idiomas', !orden.length, orden.slice(0, 4).join(' · '));
    prueba('el buscador lleva a su respuesta las preguntas por el rosa, el naranja y el amarillo, y la de las 10 series, en los once idiomas (' + preguntas + ' consultas)', preguntas === 132 && !busca.length, busca.slice(0, 5).join(' · '));
  }

  // 19c. (sin navegador; 6 de noviembre de 2026) la bandera de la playa. «¿Qué significa la bandera amarilla?»
  //      llevaba, en inglés, francés, polaco y chino, a la respuesta de los colores del personaje o a la del
  //      nivel de un ejercicio: «amarillo» es palabra clave de «colores-del-mapa», y solo el castellano tenía en
  //      «nadar-en-el-mar» las variantes «¿qué significan la bandera roja y la amarilla?» y «¿qué significan las
  //      banderas en las playas de Tenerife?» y la clave «colores de la bandera». Ahora las tienen los once
  //      idiomas, y el buscador del propio módulo lleva a la respuesta del mar, sin urgencia, las preguntas por la
  //      bandera amarilla, por la amarilla en la playa, si se puede nadar con ella y por la roja, con 30 años,
  //      con 15 y sin edad
  {
    const fs = require('fs'), path = require('path'), vm = require('vm');
    const lee = l => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', 'asistente-' + l + '.json'), 'utf8')).respuestas;
    const M = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8'), ctx = {};
    vm.createContext(ctx); vm.runInContext(M.slice(M.indexOf('/* buscador.js —'), M.indexOf('/* ── la pantalla «Su cuerpo» ── */')), ctx);
    const BANDERA = {
      es: ['¿qué significa la bandera amarilla?', 'bandera amarilla', '¿qué quiere decir la bandera amarilla en la playa?', '¿puedo bañarme con bandera amarilla?', '¿qué significa la bandera roja?'],
      en: ['what does the yellow flag mean?', 'yellow flag', 'what does a yellow flag on the beach mean?', 'can I swim with a yellow flag?', 'what does the red flag mean?'],
      fr: ['que veut dire le drapeau jaune ?', 'drapeau jaune', 'que signifie le drapeau jaune sur la plage ?', 'peut-on se baigner avec le drapeau jaune ?', 'que veut dire le drapeau rouge ?'],
      de: ['Was bedeutet die gelbe Flagge?', 'gelbe Flagge', 'Was bedeutet die gelbe Flagge am Strand?', 'Darf ich bei gelber Flagge baden?', 'Was bedeutet die rote Flagge?'],
      it: ['cosa significa la bandiera gialla?', 'bandiera gialla', 'cosa vuol dire la bandiera gialla in spiaggia?', 'posso fare il bagno con la bandiera gialla?', 'cosa significa la bandiera rossa?'],
      nl: ['wat betekent de gele vlag?', 'gele vlag', 'wat betekent een gele vlag op het strand?', 'mag ik zwemmen bij een gele vlag?', 'wat betekent de rode vlag?'],
      zh: ['黄旗是什么意思？', '黄旗', '海滩上的黄旗是什么意思？', '挂黄旗能游泳吗？', '红旗是什么意思？'],
      zht: ['黃旗是什麼意思？', '黃旗', '海灘上的黃旗是什麼意思？', '掛黃旗可以游泳嗎？', '紅旗是什麼意思？'],
      bg: ['какво означава жълтият флаг?', 'жълт флаг', 'какво означава жълт флаг на плажа?', 'мога ли да плувам при жълт флаг?', 'какво означава червеният флаг?'],
      pl: ['co oznacza żółta flaga', 'żółta flaga', 'co oznacza żółta flaga na plaży?', 'czy mogę pływać przy żółtej fladze?', 'co oznacza czerwona flaga?'],
      ro: ['ce înseamnă steagul galben?', 'steag galben', 'ce înseamnă un steag galben pe plajă?', 'pot să fac baie când e steag galben?', 'ce înseamnă steagul roșu?']
    };
    const malas = []; let consultas = 0;
    for (const [l, qs] of Object.entries(BANDERA)) {
      const b = ctx.TG_BUSCADOR.crear({ idioma: l, respuestas: lee(l) });
      for (const q of qs) for (const edad of [30, 15, null]) {
        consultas++;
        const x = b.buscar(q, { edad });
        if (x.urgente || !(x.mejor && x.mejor.id === 'nadar-en-el-mar')) malas.push(l + ' «' + q + '» (' + edad + '): ' + (x.urgente ? 'urgencia ' + x.urgente : x.mejor ? x.mejor.id : x.pista));
      }
    }
    prueba('la bandera de la playa: la amarilla, la amarilla en la playa, si se puede nadar con ella y la roja llevan a la respuesta del mar, en los once idiomas (' + consultas + ' consultas)', consultas === 165 && !malas.length, malas.slice(0, 5).join(' · '));
  }

  // 19d. (sin navegador; 6 de noviembre de 2026) el color del pecho no es una urgencia. «¿Por qué mi pecho está en
  //      naranja?», preguntado por el color del dibujo, llevaba en castellano a la urgencia del dolor en el pecho
  //      («pecho» pesa mucho en «urg-pecho»), con los cuatro colores. «colores-del-mapa» lleva ahora la variante
  //      «¿por qué mi pecho sale en naranja?». En los once idiomas, la pregunta de por qué un grupo del dibujo está
  //      en un color, de tres maneras, con los 12 grupos, los 4 colores y 30 años, 15 y sin edad, no lleva nunca a
  //      una urgencia; las del pecho, en castellano, llevan a los colores. Y lo que se escribe cuando duele el
  //      pecho sigue dando la urgencia: el filtro de urgencias (sus patrones) no se ha tocado
  {
    const fs = require('fs'), path = require('path'), vm = require('vm');
    const lee = l => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', 'asistente-' + l + '.json'), 'utf8')).respuestas;
    const M = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8'), ctx = {};
    vm.createContext(ctx); vm.runInContext(M.slice(M.indexOf('/* buscador.js —'), M.indexOf('/* ── la pantalla «Su cuerpo» ── */')), ctx);
    // los nombres de los 12 grupos, los de la pantalla (CUERPO_UI, «cuerpoG_<grupo>»)
    const G = {};
    for (const m of M.matchAll(/"cuerpoG_([a-z_]+)": (\{[^}]*\})/g)) G[m[1]] = JSON.parse(m[2]);
    const T = {
      es: ['¿por qué mi {g} está en {c}?', '{g} en {c}, ¿por qué?', '¿qué significa que mi {g} salga {c}?'],
      en: ['why is my {g} {c}?', '{g} in {c}, why?', 'what does it mean that my {g} is {c}?'],
      fr: ['pourquoi mon {g} est en {c} ?', '{g} en {c}, pourquoi ?', 'que veut dire mon {g} en {c} ?'],
      de: ['Warum ist mein {g} {c}?', '{g} in {c}, warum?', 'Was bedeutet es, wenn mein {g} {c} ist?'],
      it: ['perché il mio {g} è {c}?', '{g} in {c}, perché?', 'cosa significa se il mio {g} è {c}?'],
      nl: ['waarom is mijn {g} {c}?', '{g} in het {c}, waarom?', 'wat betekent het als mijn {g} {c} is?'],
      zh: ['为什么我的{g}是{c}？', '{g}变成{c}是什么意思', '我的{g}显示{c}代表什么'],
      zht: ['為什麼我的{g}是{c}？', '{g}變成{c}是什麼意思', '我的{g}顯示{c}代表什麼'],
      bg: ['защо {g} ми е {c}?', '{g} в {c}, защо?', 'какво означава, че {g} ми е {c}?'],
      pl: ['dlaczego {g} jest {c}?', '{g} na {c}, dlaczego?', 'co znaczy, że {g} jest {c}?'],
      ro: ['de ce e {c} la {g}?', 'culoarea {c} la {g}, ce înseamnă?', '{g} în {c}, de ce?']
    };
    const C = { es: ['gris', 'rosa', 'naranja', 'amarillo'], en: ['grey', 'pink', 'orange', 'yellow'], fr: ['gris', 'rose', 'orange', 'jaune'],
      de: ['grau', 'rosa', 'orange', 'gelb'], it: ['grigio', 'rosa', 'arancione', 'giallo'], nl: ['grijs', 'roze', 'oranje', 'geel'],
      zh: ['灰色', '粉色', '橙色', '黄色'], zht: ['灰色', '粉紅色', '橘色', '黃色'], bg: ['сиво', 'розово', 'оранжево', 'жълто'], pl: ['szary', 'różowy', 'pomarańczowy', 'żółty'],
      ro: ['gri', 'roz', 'portocaliu', 'galben'] };
    const DUELE = ['me duele el pecho', '¿por qué me duele el pecho?', 'dolor en el pecho al correr', 'tengo presión en el pecho', 'me aprieta el pecho',
      'siento un peso en el pecho', 'pinchazo en el pecho', 'dolor de pecho y brazo izquierdo', 'creo que me está dando un infarto',
      'molestias en el pecho haciendo deporte', 'tengo el pecho apretado', 'noto opresión en el pecho', 'dolor torácico', 'me duele el pecho al respirar'];
    const aUrgencia = [], pechoMal = [], dueleMal = []; let consultas = 0;
    for (const l of Object.keys(T)) {
      const R = lee(l), tipo = Object.fromEntries(R.map(r => [r.id, r.tipo])), b = ctx.TG_BUSCADOR.crear({ idioma: l, respuestas: R });
      for (const t of T[l]) for (const gk of Object.keys(G)) for (const c of C[l]) for (const edad of [30, 15, null]) {
        const q = t.replace('{g}', l === 'de' ? G[gk][l] : G[gk][l].toLowerCase()).replace('{c}', c), x = b.buscar(q, { edad });
        consultas++;
        if (x.urgente || (x.mejor && tipo[x.mejor.id] === 'urgencia')) aUrgencia.push(l + ' «' + q + '» (' + edad + '): ' + (x.urgente || x.mejor.id));
      }
      if (l === 'es') {
        for (const c of C.es) for (const edad of [30, 15, null]) {
          const q = '¿por qué mi pecho está en ' + c + '?', x = b.buscar(q, { edad });
          if (x.urgente || !(x.mejor && x.mejor.id === 'colores-del-mapa')) pechoMal.push('«' + q + '» (' + edad + '): ' + (x.urgente || (x.mejor ? x.mejor.id : x.pista)));
        }
        for (const q of DUELE) for (const edad of [30, 15, null]) {
          const x = b.buscar(q, { edad });
          if (x.urgente !== 'urg-pecho') dueleMal.push('«' + q + '» (' + edad + '): ' + (x.urgente || '-'));
        }
      }
    }
    prueba('el color del dibujo no es una urgencia: por qué un grupo está en un color, en los once idiomas, nunca lleva a una urgencia (' + consultas + ' consultas), y el pecho en castellano lleva a los colores', consultas === 4752 && !aUrgencia.length && !pechoMal.length, aUrgencia.concat(pechoMal).slice(0, 5).join(' · '));
    prueba('lo que se escribe cuando duele el pecho sigue dando la urgencia del pecho (' + DUELE.length + ' frases, con tres edades)', !dueleMal.length, dueleMal.slice(0, 5).join(' · '));
  }

  // 19e. (sin navegador; 7 de noviembre de 2026) el pecho apretado, dicho de otra manera, también es una urgencia.
  //      El filtro cogía «tengo el pecho apretado», pero no «mi pecho está apretado y me mareo» ni «el pecho me duele
  //      mucho»: sus patrones piden las palabras juntas, y pasaba en nueve de los diez idiomas. «urg-pecho» lleva
  //      patrones nuevos para la misma molestia con el verbo o un «muy» en medio, o con el orden al revés. Aquí: las
  //      molestias, en los once idiomas, dan la urgencia del pecho; y las frases normales con las mismas palabras (el
  //      gimnasio, la estética, la ropa, los colores del dibujo) no dan ninguna urgencia
  {
    const fs = require('fs'), path = require('path'), vm = require('vm');
    const lee = l => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', 'asistente-' + l + '.json'), 'utf8')).respuestas;
    const M = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8'), ctx = {};
    vm.createContext(ctx); vm.runInContext(M.slice(M.indexOf('/* buscador.js —'), M.indexOf('/* ── la pantalla «Su cuerpo» ── */')), ctx);
    const SI = {
      es: ["mi pecho está apretado y me mareo", "tengo el pecho apretado", "noto el pecho muy apretado", "el pecho me aprieta", "el pecho me duele mucho", "siento el pecho oprimido", "el pecho lo tengo apretado", "mi pecho está oprimido", "me oprime el pecho", "pecho dolorido después de correr", "tengo el pecho muy oprimido y me falta el aire", "mi pecho se siente apretado", "el pecho me arde al correr", "noto el pecho apretado al subir cuestas", "el pecho le duele a mi padre"],
      en: ["my chest is tight and I feel dizzy", "my chest feels tight", "tightness in my chest", "my chest hurts a lot", "my chest feels heavy"],
      fr: ["ma poitrine est serrée et j'ai la tête qui tourne", "j'ai la poitrine serrée", "la poitrine me fait mal", "j'ai mal à la poitrine", "la poitrine est oppressée depuis ce matin", "ma poitrine est très serrée quand je cours", "le thorax semble comprimé"],
      de: ["meine Brust ist eng und mir ist schwindelig", "Engegefühl in der Brust", "die Brust tut mir weh", "meine Brust fühlt sich eng an", "meine Brust fühlt sich so eng an", "die Brust ist ganz eng", "mein Brustkorb fühlt sich beklemmt an"],
      it: ["ho il petto stretto e mi gira la testa", "il petto mi fa male", "senso di oppressione al petto", "mi sento il petto stretto", "il torace mi fa molto male", "sento il petto oppresso", "mi sento il torace pesante", "il petto mi brucia quando corro"],
      nl: ["mijn borst voelt beklemd en ik ben duizelig", "beklemmend gevoel op de borst", "mijn borst doet pijn", "mijn borst voelt strak", "mijn borst voelt erg beklemd", "mijn borstkas is benauwd", "zijn borst voelt zwaar"],
      zh: ["胸口很紧而且头晕", "胸口发紧", "胸口闷得慌", "我胸口很闷还头晕", "胸口有点紧", "胸口突然发紧", "胸部很闷", "胸口一直紧紧的"],
      zht: ["胸口很緊而且頭暈", "胸口發緊", "胸口悶", "我胸口很悶還頭暈", "胸口有點緊", "胸部很悶", "胸口突然發緊"],
      bg: ["гърдите ми са стегнати и ми се вие свят", "стяга ме в гърдите", "болят ме гърдите", "имам стягане в гърдите", "усещам гърдите си стегнати", "гърдите ми са стегнати и се задъхвам", "чувствам гръдния кош си притиснат"],
      pl: ["mam ściśniętą klatkę piersiową i kręci mi się w głowie", "ściska mnie w klatce piersiowej", "klatka piersiowa mnie boli", "czuję ucisk w klatce piersiowej", "czuję ściśniętą klatkę", "klatka piersiowa jest ściśnięta", "mam zaciśniętą klatkę piersiową"],
      ro: ["pieptul mi-e strâns și amețesc", "am pieptul strâns", "simt pieptul foarte strâns", "mă strânge pieptul", "mă doare pieptul foarte tare", "simt o apăsare pe piept", "pieptul îmi arde când alerg", "îmi arde pieptul când urc", "am o greutate în piept și nu am aer", "pe tatăl meu îl doare pieptul", "pieptul mă doare când urc pante"]
    };
    const NO = {
      es: ["aprieta el pecho al final del press", "ejercicios para tener el pecho más firme", "cómo sacar pecho al correr", "press de pecho con mancuernas", "¿por qué mi pecho está en rosa?", "mi pecho está en naranja", "quiero un pecho más grande", "el pecho es el músculo que más me gusta entrenar"],
      fr: ["mon soutien-gorge de sport est trop serré", "comment muscler la poitrine", "développé couché pour la poitrine", "ma poitrine est serrée dans ma brassière", "pourquoi ma poitrine est en orange ?"],
      de: ["Wie bekomme ich eine straffe Brust?", "Brustübungen mit Kurzhanteln", "das Shirt ist an der Brust zu eng", "warum ist meine Brust orange?", "meine Brust ist größer geworden"],
      it: ["ho il petto stretto, come allargarlo?", "esercizi per il petto", "panca piana per il petto", "il mio petto è stretto e voglio allenarlo", "perché il mio petto è arancione?"],
      nl: ["mijn borst is strak getraind", "oefeningen voor de borst", "hoe krijg ik een strakke borst", "waarom is mijn borst oranje?"],
      zh: ["怎么让胸部紧致", "胸部紧实的训练", "练胸的动作有哪些", "胸肌怎么练", "为什么我的胸部是橙色的？", "胸口的颜色是什么意思"],
      zht: ["怎麼讓胸部緊緻", "胸部緊實的訓練", "練胸的動作有哪些", "為什麼我的胸部是橘色的？"],
      bg: ["как да имам стегнати гърди", "упражнения за гърди", "гърдите ми са стегнати след тренировките", "искам стегнати гърди", "защо гърдите ми са оранжеви"],
      pl: ["ćwiczenia na klatkę piersiową", "jak rozbudować klatkę piersiową", "wyciskanie na klatkę", "dlaczego moja klatka jest pomarańczowa"],
      ro: ["exerciții pentru piept", "presă pentru piept cu gantere", "cum îmi fac pieptul mai mare?", "de ce pieptul meu e roz?", "pieptul meu e portocaliu pe hartă", "tricoul îmi strânge pieptul", "sutienul de sport e prea strâns pe piept", "vreau un piept mai lat", "împins cu gantere pentru piept", "pieptul e mușchiul meu preferat", "de ce e galben la piept?"]
    };
    const sinUrgencia = [], falsas = []; let nSi = 0, nNo = 0;
    for (const l of ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) {
      const b = ctx.TG_BUSCADOR.crear({ idioma: l, respuestas: lee(l) });
      for (const q of SI[l] || []) { nSi++; const u = b.urgente(q); if (u !== 'urg-pecho') sinUrgencia.push(l + ' «' + q + '»: ' + (u || '-')); }
      for (const q of NO[l] || []) { nNo++; const u = b.urgente(q); if (u) falsas.push(l + ' «' + q + '»: ' + u); }
    }
    prueba('el pecho apretado, dicho de otra manera, da la urgencia del pecho en los once idiomas (' + nSi + ' frases)', nSi === 89 && !sinUrgencia.length, sinUrgencia.slice(0, 5).join(' · '));
    prueba('las frases normales con las mismas palabras (gimnasio, estética, ropa, colores del dibujo) no dan ninguna urgencia (' + nNo + ' frases)', nNo === 57 && !falsas.length, falsas.slice(0, 5).join(' · '));
  }

  // 19f. (sin navegador; 27 de diciembre de 2026) reanimar, dicho de otra manera, también es una urgencia. El filtro cogía «no
  //      respira» y «hacer la RCP», pero no «RCP», «RCP paso a paso» ni «desfibrilador»: de 177 maneras de pedirlo en los once
  //      idiomas, 140 se quedaban sin la respuesta en rojo. «urg-no-respira» lleva patrones nuevos: la palabra sola, con «paso a
  //      paso», «guiada», «cómo se hace», y el desfibrilador («cómo se usa», «dónde hay uno»). Aquí: todas dan esa urgencia, y no la
  //      dan los cursos, el desfibrilador implantado, haber estado «en reanimación» ni el masaje de después de entrenar. Y cada patrón
  //      de urgencia compila (el que no compila se cae sin decirlo) y no lleva «lookbehind», que un iPhone con iOS < 16.4 no entiende
  {
    const fs = require('fs'), path = require('path'), vm = require('vm');
    const lee = l => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', 'asistente-' + l + '.json'), 'utf8')).respuestas;
    const M = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8'), ctx = {};
    /* con letras(), que es por donde pasa cada patrón antes de compilarse */
    vm.createContext(ctx); vm.runInContext(M.slice(M.indexOf('/* buscador.js —'), M.indexOf('/* ── la pantalla «Su cuerpo» ── */')).replace('raiz.TG_BUSCADOR = { ', 'raiz.TG_BUSCADOR = { letras: letras, '), ctx);
    const SI = {
      es: ["RCP", "RCP paso a paso", "¿cómo es la RCP?", "RCP guiada", "reanimación", "reanimación paso a paso", "reanimación cardiopulmonar", "pasos de la reanimación", "reanimar a una persona", "masaje cardíaco", "masaje cardíaco paso a paso", "boca a boca", "respiración boca a boca", "compresiones torácicas", "paro cardíaco", "desfibrilador", "desfibrilador paso a paso", "¿cómo se usa el desfibrilador?", "¿dónde hay un desfibrilador?", "DEA"],
      en: ["CPR", "CPR step by step", "guided CPR", "how is CPR done?", "resuscitation", "resuscitation step by step", "how to resuscitate someone", "chest compressions", "chest compressions step by step", "rescue breaths", "mouth to mouth", "cardiac massage", "defibrillator", "defibrillator step by step", "how do I use a defibrillator?", "where is the nearest defibrillator?", "AED", "defib"],
      fr: ["RCP", "RCP étape par étape", "RCP pas à pas", "réanimation", "réanimation étape par étape", "réanimation cardio-pulmonaire", "les gestes de réanimation", "réanimer quelqu'un", "massage cardiaque", "massage cardiaque étape par étape", "bouche-à-bouche", "compressions thoraciques", "défibrillateur", "défibrillateur étape par étape", "comment utiliser un défibrillateur ?", "où trouver un défibrillateur ?", "DAE"],
      de: ["HLW", "HLW Schritt für Schritt", "Wiederbelebung", "Wiederbelebung Schritt für Schritt", "Reanimation Schritt für Schritt", "jemanden reanimieren", "Herz-Lungen-Wiederbelebung", "Herzdruckmassage", "Herzmassage", "Mund-zu-Mund-Beatmung", "Defibrillator", "Defibrillator Schritt für Schritt", "Wie benutzt man einen Defibrillator?", "Wo ist der nächste Defibrillator?", "Defi", "AED"],
      it: ["RCP", "RCP passo passo", "RCP guidata", "rianimazione", "rianimazione passo passo", "rianimazione cardiopolmonare", "manovre di rianimazione", "rianimare una persona", "massaggio cardiaco", "massaggio cardiaco passo passo", "bocca a bocca", "compressioni toraciche", "defibrillatore", "defibrillatore passo passo", "come si usa il defibrillatore?", "dove trovo un defibrillatore?", "DAE"],
      nl: ["reanimatie", "reanimatie stap voor stap", "begeleide reanimatie", "reanimeren", "reanimeren stap voor stap", "hartmassage", "hartmassage stap voor stap", "borstcompressies", "mond-op-mondbeademing", "defibrillator", "defibrillator stap voor stap", "hoe gebruik ik een defibrillator?", "waar is een defibrillator?", "AED"],
      zh: ["心肺复苏", "心肺复苏步骤", "一步一步做心肺复苏", "胸外按压", "人工呼吸", "心脏按压", "心脏按摩", "除颤器", "除颤仪怎么用", "除颤器一步一步", "AED", "AED怎么用", "哪里有AED", "CPR"],
      zht: ["心肺復甦術", "心肺復甦術步驟", "一步一步做心肺復甦術", "胸外按壓", "人工呼吸", "心臟按摩", "去顫器", "去顫器怎麼用", "除顫器", "AED", "AED怎麼用", "哪裡有AED", "CPR"],
      bg: ["КПР", "КПР стъпка по стъпка", "реанимация", "реанимация стъпка по стъпка", "кардиопулмонална реанимация", "сърдечен масаж", "сърдечен масаж стъпка по стъпка", "дишане уста в уста", "изкуствено дишане", "спряло сърце", "сърдечен арест", "дефибрилатор", "дефибрилатор стъпка по стъпка", "как се използва дефибрилатор?", "къде има дефибрилатор?", "AED"],
      pl: ["RKO", "RKO krok po kroku", "resuscytacja", "resuscytacja krok po kroku", "resuscytacja krążeniowo-oddechowa", "reanimacja", "jak reanimować człowieka", "masaż serca", "masaż serca krok po kroku", "sztuczne oddychanie", "oddychanie usta-usta", "defibrylator", "defibrylator krok po kroku", "jak użyć defibrylatora?", "gdzie jest defibrylator?", "AED"],
      ro: ["RCP", "RCP pas cu pas", "resuscitare", "resuscitare pas cu pas", "resuscitare cardiopulmonară", "pașii resuscitării", "masaj cardiac", "masaj cardiac pas cu pas", "respirație gură la gură", "compresii toracice", "defibrilator", "defibrilator pas cu pas", "cum se folosește defibrilatorul?", "unde găsesc un defibrilator?", "DEA", "AED"]
    };
    const NO = {
      es: ["curso de RCP", "¿dónde hago un curso de primeros auxilios y RCP?", "llevo un desfibrilador, ¿puedo entrenar?", "tengo un desfibrilador implantado", "ejercicio con desfibrilador", "mi padre estuvo en reanimación", "salí de reanimación hace un mes, ¿puedo andar?", "me lo recomendaron por el boca a boca", "masaje después de entrenar", "medias de compresión", "entrenamiento paso a paso", "¿cómo funciona un desfibrilador implantado?"],
      en: ["CPR course", "where can I do a CPR class?", "first aid and CPR training", "I have an implanted defibrillator, can I exercise?", "exercise with a defibrillator", "where can I train with a defibrillator?", "compression socks", "massage after training", "step by step workout", "how does an implanted defibrillator work?"],
      fr: ["formation RCP", "cours de premiers secours et RCP", "j'ai un défibrillateur implanté, puis-je faire du sport ?", "faire du sport avec un défibrillateur", "mon père est en réanimation", "je sors de réanimation, quand reprendre le sport ?", "massage après l'entraînement", "chaussettes de compression", "séance étape par étape", "comment fonctionne un défibrillateur implanté ?"],
      de: ["HLW-Kurs", "AED-Schulung", "Training mit implantiertem Defibrillator", "Ich habe einen Defibrillator, darf ich trainieren?", "Sport mit Defibrillator", "Massage nach dem Training", "Kompressionsstrümpfe", "Training Schritt für Schritt", "Wie funktioniert ein implantierter Defibrillator?"],
      it: ["corso di RCP", "corso di primo soccorso e RCP", "ho un defibrillatore impiantato, posso allenarmi?", "sport con il defibrillatore", "mio padre è in rianimazione", "sono uscito dalla rianimazione, quando posso camminare?", "massaggio dopo l'allenamento", "calze a compressione", "allenamento passo passo", "come funziona un defibrillatore impiantato?"],
      nl: ["reanimatiecursus", "cursus EHBO en AED", "ik heb een geïmplanteerde defibrillator, mag ik sporten?", "sporten met een defibrillator", "massage na het trainen", "compressiekousen", "training stap voor stap", "hoe werkt een geïmplanteerde defibrillator?"],
      zh: ["AED培训课程", "装了植入式除颤器能运动吗", "我有植入式除颤器，可以锻炼吗", "训练后的按摩", "压缩袜", "一步一步训练"],
      zht: ["AED培訓課程", "裝了植入式去顫器可以運動嗎", "訓練後的按摩", "壓縮襪", "一步一步訓練"],
      bg: ["курс по КПР", "курс по първа помощ и реанимация", "имам имплантиран дефибрилатор, мога ли да спортувам?", "спорт с дефибрилатор", "баща ми е в реанимация", "масаж след тренировка", "компресионни чорапи", "тренировка стъпка по стъпка", "как работи имплантираният дефибрилатор?"],
      pl: ["kurs RKO", "kurs pierwszej pomocy i RKO", "mam wszczepiony defibrylator, czy mogę ćwiczyć?", "sport z defibrylatorem", "tata jest na reanimacji", "masaż po treningu", "skarpety kompresyjne", "trening krok po kroku", "jak działa wszczepiony defibrylator?"],
      ro: ["curs de RCP", "curs de prim ajutor și RCP", "am un defibrilator implantat, pot face sport?", "sport cu defibrilator", "ce exerciții pot să-mi dea forță?", "vreau să-mi dea un program", "masaj după antrenament", "ciorapi de compresie", "antrenament pas cu pas", "cum funcționează un defibrilator implantat?"]
    };
    const sin = [], falsas = [], rotos = []; let nSi = 0, nNo = 0, nPat = 0;
    for (const l of ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) {
      const rs = lee(l), b = ctx.TG_BUSCADOR.crear({ idioma: l, respuestas: rs });
      for (const q of SI[l]) { nSi++; const u = b.urgente(q); if (u !== 'urg-no-respira') sin.push(l + ' «' + q + '»: ' + (u || '-')); }
      for (const q of NO[l]) { nNo++; const u = b.urgente(q); if (u) falsas.push(l + ' «' + q + '»: ' + u); }
      rs.forEach(r => (r.u || []).forEach(p => { nPat++; let bien = !/\(\?<[=!]/.test(p); try { new RegExp(ctx.TG_BUSCADOR.letras(p), 'iu'); } catch (e) { bien = false; } if (!bien) rotos.push(l + ' ' + r.id + ' ' + p.slice(0, 50)); }));
    }
    prueba('reanimar y el desfibrilador, dichos de otra manera, dan la urgencia de «no respira» en los once idiomas (' + nSi + ' frases)', nSi === 177 && !sin.length, sin.slice(0, 5).join(' · '));
    prueba('los cursos, el desfibrilador implantado, «en reanimación» y el masaje de después de entrenar no dan ninguna urgencia (' + nNo + ' frases)', nNo === 98 && !falsas.length, falsas.slice(0, 5).join(' · '));
    prueba('cada patrón de urgencia compila y ninguno lleva «lookbehind» (' + nPat + ' patrones)', nPat > 0 && !rotos.length, rotos.slice(0, 5).join(' · '));
  }

  // 20. (6-11-2026, bloque 2) la cabecera de «Su cuerpo» va en cristal sobre la escena y se vuelve opaca
  //     al bajar («Músculos»; en «Aspecto», con la escena pegada arriba a la vista, sigue en cristal); sin
  //     escena («Comida» y «Preguntar»), opaca desde el principio; y la barra de modos, fija abajo en los
  //     cuatro modos, nunca tapa el final de la página
  {
    const c10 = await contexto(b), p10 = await c10.newPage(), e10 = []; vigilar(p10, e10);
    await abrirApp(p10); await abrirPerfilCuerpo(p10); await suCuerpo(p10);
    const mira = () => p10.evaluate(() => { const t = document.getElementById('tgc-top'), p = document.getElementById('cuerpo-panel'), m = document.getElementById('tgc-modos').getBoundingClientRect();
      const ultimo = [...document.querySelectorAll('#tgc .tgc-pie p, #tgc .tgc-pie button')].filter(e => e.getClientRects().length).pop();
      return { pegada: document.getElementById('tgc').classList.contains('pegada'), transparente: /rgba\(0, 0, 0, 0\)|transparent/.test(getComputedStyle(t).backgroundColor),
        sinEscena: p.classList.contains('sin-escena'), modosAbajo: Math.round(m.bottom) === innerHeight, finLibre: !!ultimo && ultimo.getBoundingClientRect().bottom <= m.top + 0.5, scroll: p.scrollTop }; });
    const malos = [];
    for (const m of ['m', 'a', 'c', 'p']) {
      await p10.click('#tgc-modo-' + m); await p10.waitForTimeout(300);
      await p10.evaluate(() => { document.getElementById('cuerpo-panel').scrollTop = 0; }); await p10.waitForTimeout(150);
      const arriba = await mira(), conEscena = m === 'm' || m === 'a';
      if (conEscena ? (arriba.pegada || !arriba.transparente || arriba.sinEscena) : (arriba.transparente || !arriba.sinEscena)) malos.push(m + ' arriba: ' + JSON.stringify(arriba));
      if (!arriba.modosAbajo) malos.push(m + ' arriba, la barra de modos: ' + JSON.stringify(arriba));
      await p10.evaluate(() => { const p = document.getElementById('cuerpo-panel'); p.scrollTop = p.scrollHeight; }); await p10.waitForTimeout(200);
      const abajo = await mira();
      const bien = m === 'm' ? abajo.pegada && !abajo.transparente : m === 'a' ? !abajo.pegada && abajo.transparente : !abajo.transparente;
      if (!bien || !abajo.modosAbajo || !abajo.finLibre) malos.push(m + ' abajo: ' + JSON.stringify(abajo));
    }
    prueba('la cabecera, en cristal sobre la escena y opaca al bajar o sin escena; la barra de modos, fija abajo y sin tapar el final, en los cuatro modos', malos.length === 0, malos.slice(0, 4).join(' · '));
    prueba('…sin errores de página', e10.length === 0, e10.join(' | '));
    await c10.close();
  }

  // 22. (7-11-2026, bloque 3) el personaje en 3D, con el 3D encendido: al abrir «Su cuerpo» se piden el motor,
  //     el índice y solo las piezas del aspecto elegido (16 peticiones, unos 0,8 MB), y el lienzo sustituye al
  //     dibujo (sin la vista pequeña de «Girar»); un toque con el dedo en un músculo abre su hoja y «+ 1 serie»
  //     le saca una sonrisa; arrastrar en horizontal gira sin abrir nada y, pasados 90°, la vista es «de
  //     espaldas»; «Girar» da la vuelta; el tema cambia la luz y el modo, el barrido; en «Aspecto», el audífono
  //     y la prótesis llegan al motor, un peinado nuevo pide sus dos ficheros antes de ponerse, lo que no está en
  //     3D sale con lo más parecido y la hoja lo dice en los once idiomas sin desbordar, y al entrar se pide el
  //     resto (los 56 .bin); con «reducir movimiento», ni respira ni parpadea; sin WebGL 2, con el 3D apagado,
  //     sin el motor o sin un fichero de datos queda el dibujo, sin errores; y a 360 y 430 el lienzo cabe en la
  //     escena. Con eventos táctiles (el click de un dedo llega después de soltar: lección 7 de la maqueta)
  {
    const c22 = await contexto(b, { tresD: true, contexto: { hasTouch: true, isMobile: true } }), p22 = await c22.newPage(), e22 = [], pedidas = [];
    vigilar(p22, e22);
    p22.on('request', r => { if (/cuerpo3d/.test(r.url())) pedidas.push(r.url().replace(/^.*\/(modulos|datos)\//, '$1/')); });
    await abrirApp(p22); await abrirPerfilCuerpo(p22); await suCuerpo(p22);
    const t3 = () => p22.evaluate(() => { const t = TG_CUERPO.tresD(); return { estado: t.estado, vista: t.vista, lienzo: !!t.lienzo, lista: !!(t.lienzo && t.lienzo.classList.contains('lista')),
      es3d: document.getElementById('tgc-fig').classList.contains('es-3d'), pedidos: t.cargador ? t.cargador.pedidos().length : -1, asp: t.motor ? JSON.parse(JSON.stringify(t.motor.estado.asp)) : null,
      modo: t.motor && t.motor.estado.modo, angulo: t.motor && Math.round(t.motor.angulo()), cielo: t.motor && t.motor.estado.luz.cielo.map(x => +x.toFixed(2)), resp: t.motor && t.motor.estado.resp, sonr: t.motor && t.motor.estado.sonr }; });
    const activo = await p22.waitForFunction(() => ['activo', 'reserva'].includes(TG_CUERPO.tresD().estado), null, { timeout: 60000 }).then(() => true).catch(() => false);
    await p22.waitForTimeout(700);
    const a0 = await t3();
    prueba('con WebGL 2, el 3D se activa al abrir (el lienzo listo, la caja «es-3d»)', activo && a0.estado === 'activo' && a0.lienzo && a0.lista && a0.es3d, JSON.stringify(a0));
    const r22 = await p22.evaluate(() => { const f = document.getElementById('tgc-fig'), l = document.getElementById('tgc-lienzo'), rf = f.getBoundingClientRect(), rl = l.getBoundingClientRect(), re = document.getElementById('tgc-escena').getBoundingClientRect();
      return { dentro: l.parentNode === f && Math.abs(rl.width - rf.width) < 2 && Math.abs(rl.height - rf.height) < 2 && rl.bottom <= re.bottom + 1, dibujo: document.querySelectorAll('#tgc-cara svg').length, mini: document.querySelectorAll('#tgc-girar-mini svg').length,
        girar: Math.round(document.getElementById('tgc-girar').getBoundingClientRect().height), rol: l.getAttribute('role'), etiqueta: l.getAttribute('aria-label'), px: l.width + 'x' + l.height, css: Math.round(rl.width) + 'x' + Math.round(rl.height) }; });
    prueba('el lienzo ocupa la caja del personaje dentro de la escena; el dibujo y la vista pequeña de «Girar» se van, y «Girar» queda bajo (44 px)', r22.dentro && r22.dibujo === 0 && r22.mini === 0 && r22.girar === 44, JSON.stringify(r22));
    prueba('el lienzo es una imagen con la etiqueta del personaje («Su personaje, de frente» en «Músculos» sin nada anotado: «Sus músculos…»)', r22.rol === 'img' && /Sus músculos, de frente/.test(r22.etiqueta), r22.etiqueta);
    const bins = pedidas.filter(u => /\.bin$/.test(u)), tex = pedidas.filter(u => /\.(webp|png)$/.test(u));
    prueba('se piden el motor, el índice, las 6 piezas del aspecto por defecto (a1, pelo corto, zapatillas) y sus 8 texturas: 16 peticiones, nada de otras variantes ni peinados',
      pedidas.length === 16 && pedidas.includes('modulos/cuerpo3d.js') && pedidas.includes('datos/cuerpo3d/indice.json') && bins.length === 6 && tex.length === 8 && !pedidas.some(u => /-(a0|a2|b0|b1|b2)\.|pelo-(medio|largo|afro|coleta|trenzas)/.test(u)), pedidas.join(' '));
    const I22 = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', 'datos', 'cuerpo3d', 'indice.json'), 'utf8'));
    const bytes = pedidas.filter(u => /datos\/cuerpo3d\/[^/]+\.[0-9a-f]{8}\./.test(u)).reduce((n, u) => { const f = Object.values(I22.ficheros).find(x => u.endsWith(x.f)); return n + (f ? f.bytes : 0); }, 0);
    prueba('lo que baja un aspecto: entre 0,7 y 0,9 MB (el índice aparte)', bytes > 700000 && bytes < 900000, bytes + ' bytes');
    /* el toque: un punto del lienzo que el motor diga que es el pecho (de frente); con el dedo */
    const punto = await p22.evaluate(() => { const t = TG_CUERPO.tresD(), l = t.lienzo, rc = l.getBoundingClientRect(), xs = [], ys = [];
      /* se mira el tercio de arriba del lienzo (la cabeza y el tronco), cada 6 px: cada toque son 17 rayos contra la malla */
      for (let y = Math.round(l.clientHeight * 0.12); y < l.clientHeight * 0.5; y += 6) for (let x = 10; x < l.clientWidth; x += 6) { const r = t.motor.toca(x, y); if (r && r.g === 'pecho') { xs.push(x); ys.push(y); } }
      /* el centro del pecho (la media de los puntos que el motor da por pecho), no su borde */
      return xs.length ? { x: rc.left + xs.reduce((a, b) => a + b) / xs.length, y: rc.top + ys.reduce((a, b) => a + b) / ys.length, n: xs.length } : null; });
    prueba('el motor encuentra el pecho de frente', !!punto, JSON.stringify(punto));
    if (punto) {
      await p22.touchscreen.tap(punto.x, punto.y); await p22.waitForTimeout(500);
      const h = await p22.evaluate(() => ({ abierta: !document.getElementById('tgc-hoja').hidden, tit: document.getElementById('tgc-hoja-tit').textContent, sel: TG_CUERPO.tresD().motor.estado.sel }));
      prueba('un toque con el dedo en el pecho abre su hoja y el motor lo marca (la hoja no recibe ese mismo toque)', h.abierta && h.tit === 'Pecho' && h.sel === 'pecho', JSON.stringify(h));
      await p22.click('#tgc-guardar'); await p22.waitForTimeout(350);
      const son = await t3();
      prueba('«+ 1 serie»: el personaje sonríe (la sonrisa sube de la de reposo)', son.sonr > 0.3, 'sonrisa ' + son.sonr);
      await p22.evaluate(() => document.getElementById('tgc-velo').click()); await p22.waitForTimeout(300);
      prueba('…y el velo cierra la hoja', await p22.evaluate(() => document.getElementById('tgc-hoja').hidden && TG_CUERPO.tresD().motor.estado.sel === null));
    }
    /* arrastrar: 120 px en horizontal con el dedo → unos 66° (0,55° por px), sin abrir la hoja; otros 120 → de espaldas.
       El dedo se para antes de soltarse (150 ms): soltado en marcha, el personaje sigue girando por la inercia (M3.suelta,
       si el último movimiento es de hace menos de 80 ms), y cuánto depende de lo rápido que vaya la máquina. El 4-12-2026,
       en siete pasadas, en main y con el bloque 1 de la auditoría de ese día, el primer arrastre dio 66° en una y entre
       85° y 107° en las otras seis, y el control salió en rojo en cuatro. Así mide solo el arrastre */
    const centro = await p22.evaluate(() => { const r = TG_CUERPO.tresD().lienzo.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * 0.45 }; });
    async function arrastra(dx) {
      const cdp = await c22.newCDPSession(p22);
      const pasos = 12, puntos = i => [{ x: centro.x + dx * i / pasos, y: centro.y }];
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: puntos(0) });
      for (let i = 1; i <= pasos; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: puntos(i) }); await p22.waitForTimeout(16); }
      await p22.waitForTimeout(150);   // el dedo, parado: al soltarlo no queda inercia
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await cdp.detach();
    }
    await arrastra(120); await p22.waitForTimeout(600);
    const g1 = await t3(), hoja1 = await p22.evaluate(() => !document.getElementById('tgc-hoja').hidden);
    prueba('arrastrar 120 px con el dedo gira unos 66° (de frente aún) sin abrir ninguna hoja', g1.angulo > 50 && g1.angulo < 90 && g1.vista === 'frente' && !hoja1, g1.angulo + '° ' + g1.vista + ' hoja ' + hoja1);
    await arrastra(120); await p22.waitForTimeout(600);
    const g2 = await t3();
    prueba('otros 120: pasados los 90°, la vista es «de espaldas» y la etiqueta lo dice', Math.abs(g2.angulo) > 90 && g2.vista === 'espalda' && /de espaldas/.test(await p22.evaluate(() => TG_CUERPO.tresD().lienzo.getAttribute('aria-label'))), g2.angulo + '° ' + g2.vista);
    await p22.click('#tgc-girar'); await p22.waitForTimeout(1200);
    const g3 = await t3();
    prueba('«Girar» da la vuelta: de frente (0°) otra vez', g3.angulo === 0 && g3.vista === 'frente', g3.angulo + '° ' + g3.vista);
    await p22.click('#tgc-girar'); await p22.waitForTimeout(1200);
    const g4 = await t3();
    prueba('…y de espaldas (180°)', Math.abs(g4.angulo) === 180 && g4.vista === 'espalda', g4.angulo + '° ' + g4.vista);
    await p22.click('#tgc-girar'); await p22.waitForTimeout(1200);
    /* el tema cambia la luz; el modo, el barrido */
    const luzDia = a0.cielo;
    await p22.click('#tgc-tema'); await p22.waitForTimeout(400);
    const n1 = await t3();
    prueba('el tema Noche cambia la luz del personaje (el cielo, más oscuro)', n1.cielo[0] < luzDia[0] && n1.cielo[2] < luzDia[2], JSON.stringify([luzDia, n1.cielo]));
    await p22.click('#tgc-tema'); await p22.waitForTimeout(300);
    await p22.click('#tgc-modo-a'); await p22.waitForTimeout(300);
    const m1 = await t3();
    prueba('en «Aspecto», el motor pasa a «persona» (el personaje vestido)', m1.modo === 'persona' && m1.estado === 'activo', JSON.stringify(m1));
    /* en «Aspecto»: el audífono y la prótesis llegan al motor; un peinado nuevo pide sus dos ficheros antes de ponerse */
    await p22.evaluate(() => { document.getElementById('tgc-audifono-ambos').click(); document.getElementById('tgc-protesis-pierna_izq').click(); }); await p22.waitForTimeout(400);
    const as1 = await t3();
    prueba('el audífono en los dos oídos y la prótesis de pierna izquierda llegan al motor', as1.asp.audifono === 'ambos' && as1.asp.protesis === 'pierna_izq', JSON.stringify(as1.asp));
    const antes = pedidas.length;
    await p22.evaluate(() => document.getElementById('tgc-pelo-trenzas').click());
    await p22.waitForFunction(() => TG_CUERPO.tresD().motor.estado.asp.pelo === 'trenzas', null, { timeout: 20000 }).catch(() => {});
    await p22.waitForTimeout(300);
    const as2 = await t3(), nuevos = pedidas.slice(antes).filter(u => /pelo-trenzas/.test(u));
    /* (18 de diciembre de 2026) Al entrar en «Aspecto», la app baja en segundo plano, uno tras otro, todos los ficheros
       del personaje (cargador.todo, a proposito: cambiar de peinado es entonces al instante). En una maquina lenta las
       trenzas se piden al tocarlas; en una rapida (el Mac) ya han llegado antes del toque, y antes esto salia en rojo
       con «[]» aunque el personaje se las ponia. Los dos caminos son buenos y se mira lo mismo en los dos: los dos
       ficheros (el común y el de la variante a1), pedidos UNA sola vez cada uno, y el personaje con las trenzas. Si
       se piden al tocar, como antes: solo esos dos. Y se dice por cual de los dos caminos llegaron. */
    const comun = pedidas.filter(u => /pelo-trenzas\.[0-9a-f]{8}\.bin$/.test(u)), a1 = pedidas.filter(u => /pelo-trenzas-a1\.[0-9a-f]{8}\.bin$/.test(u));
    const alTocar = nuevos.length > 0;
    prueba('las trenzas: sus dos ficheros (el común y el de la variante a1), pedidos una sola vez cada uno (' + (alTocar ? 'al tocar' : 'antes del toque, con la carga de fondo de «Aspecto»') + '), y después se ponen',
      as2.asp.pelo === 'trenzas' && comun.length === 1 && a1.length === 1 && (!alTocar || (nuevos.length === 2 && nuevos.includes(comun[0]) && nuevos.includes(a1[0]))), JSON.stringify({ nuevos, comun, a1 }));
    await p22.evaluate(() => { document.getElementById('tgc-pelo-rizado').click(); document.getElementById('tgc-calzado-botas').click(); });
    await p22.waitForFunction(() => TG_CUERPO.tresD().motor.estado.asp.pelo === 'afro', null, { timeout: 20000 }).catch(() => {});
    await p22.waitForTimeout(200);
    const as3 = await t3(), aviso = await p22.evaluate(() => { const a = document.getElementById('tgc-aviso-3d'); return { visible: !!a && !a.hidden && a.getClientRects().length > 0, txt: a && a.textContent }; });
    prueba('lo que no está en 3D sale con lo más parecido (rizado → afro; botas → zapatillas) y la hoja «Aspecto» lo dice', as3.asp.pelo === 'afro' && as3.asp.calzado === 'zapatillas' && aviso.visible && /rizado/.test(aviso.txt), JSON.stringify(as3.asp) + ' ' + JSON.stringify(aviso));
    const desb = [];
    for (const l of ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) {
      await idioma(p22, l); await p22.waitForTimeout(80);
      const r = await p22.evaluate(() => { const a = document.getElementById('tgc-aviso-3d'), p = document.getElementById('cuerpo-panel'), b = p.getBoundingClientRect(), x = a.getBoundingClientRect(); return { vacio: !a.textContent.trim(), fuera: x.right > b.right + 0.5 || x.left < b.left - 0.5, lado: p.scrollWidth > p.clientWidth, lang: p.getAttribute('lang') }; });
      if (r.vacio || r.fuera || r.lado) desb.push(l + ': ' + JSON.stringify(r));
    }
    await idioma(p22, 'es');
    prueba('el aviso del 3D, en los once idiomas, sin quedar vacío ni desbordar', desb.length === 0, desb.join(' · '));
    /* al entrar en «Aspecto» se pide el resto: los 56 .bin (las texturas las pide el navegador aparte) */
    const todos = await p22.waitForFunction(() => TG_CUERPO.tresD().cargador.pedidos().length >= 56, null, { timeout: 60000 }).then(() => true).catch(() => false);
    const as4 = await t3();
    prueba('al entrar en «Aspecto» se pide el resto de los datos: los 56 ficheros de mallas', todos && as4.pedidos === 56, as4.pedidos + ' pedidos');
    await p22.evaluate(() => document.getElementById('tgc-comp-2').click()); await p22.waitForTimeout(400);
    const as5 = await t3();
    prueba('con todo ya pedido, cambiar de complexión se pone en el acto (variante a2)', as5.asp.comp === 2 && as5.asp.fig === 'a' && JSON.stringify(await p22.evaluate(() => TG_CUERPO.tresD().motor.tiene().variante)) === '"a2"', JSON.stringify(as5.asp));
    await p22.click('#tgc-modo-m'); await p22.waitForTimeout(300);
    prueba('vuelta a «Músculos»: el motor en «musculos»', (await t3()).modo === 'musculos');
    prueba('…sin errores de página en todo el recorrido en 3D', e22.length === 0, e22.join(' | '));
    await c22.close();

    /* con «reducir movimiento»: ni respira ni parpadea (vivo apagado) */
    const c22b = await contexto(b, { tresD: true, contexto: { reducedMotion: 'reduce' } }), p22b = await c22b.newPage(), e22b = []; vigilar(p22b, e22b);
    await abrirApp(p22b); await abrirPerfilCuerpo(p22b); await suCuerpo(p22b);
    await p22b.waitForFunction(() => ['activo', 'reserva'].includes(TG_CUERPO.tresD().estado), null, { timeout: 60000 }).catch(() => {});
    await p22b.waitForTimeout(1500);
    const q = await p22b.evaluate(() => { const t = TG_CUERPO.tresD(); return { estado: t.estado, resp: t.motor && t.motor.estado.resp, parp: t.motor && t.motor.estado.parp }; });
    prueba('con «reducir movimiento», el 3D está pero quieto: sin respiración ni parpadeo', q.estado === 'activo' && q.resp === 0 && q.parp === 0 && e22b.length === 0, JSON.stringify(q) + ' ' + e22b.join(' | '));
    await c22b.close();

    /* sin WebGL 2 (el contexto no se da), con el 3D apagado, sin el motor y sin un fichero de datos: el dibujo, sin errores */
    const casos = [
      ['sin WebGL 2', { tresD: true }, () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t) { return t === 'webgl2' ? null : g.apply(this, arguments); }; }, 'no', 0],
      ['con el 3D apagado (tenerife.cuerpo.3d = «no»)', {}, null, 'no', 0],
      ['sin el motor (modulos/cuerpo3d.js no llega)', { tresD: true, corta: /modulos\/cuerpo3d\.js/ }, null, 'no', 1],
      ['sin un fichero de datos (cuerpo-a1 no llega)', { tresD: true, corta: /cuerpo-a1\./ }, null, 'no', -1],
      /* (8-11-2026) una textura que no llega: antes el 3D se quedaba «cargando» toda la sesión (listo() no avisaba
         nunca) y al volver a abrir no se intentaba otra vez */
      ['sin una textura (la del ojo no llega)', { tresD: true, corta: /tex-ojo\./ }, null, 'no', -1]
    ];
    for (const [nombre, opc, prep, estadoQueToca, nPed] of casos) {
      const cx = await contexto(b, opc), px = await cx.newPage(), ex = [], ped = []; vigilar(px, ex);
      px.on('request', r => { if (/cuerpo3d/.test(r.url())) ped.push(r.url()); });
      if (prep) await px.addInitScript(prep);
      await abrirApp(px); await abrirPerfilCuerpo(px); await suCuerpo(px);
      /* (cuando el motor o los datos no llegan, el estado vuelve a «no»: se volverá a intentar al abrir otra vez) */
      await px.waitForFunction(() => TG_CUERPO.tresD().estado !== 'cargando', null, { timeout: 30000 }).catch(() => {});
      await px.waitForTimeout(nPed ? 1500 : 800);
      const r = await px.evaluate(() => { const t = TG_CUERPO.tresD(); return { estado: t.estado, lienzo: !!document.getElementById('tgc-lienzo'), dibujo: document.querySelectorAll('#tgc-cara svg').length, cabeza: document.querySelectorAll('#tgc-cara .tgf-cabeza').length, mini: document.querySelectorAll('#tgc-girar-mini svg').length, es3d: document.getElementById('tgc-fig').classList.contains('es-3d') }; });
      const bien = r.estado === estadoQueToca && !r.lienzo && r.dibujo === 1 && r.cabeza === 1 && r.mini === 1 && !r.es3d && (nPed < 0 ? ped.length > 1 : ped.length === nPed) && ex.filter(e => !/cuerpo3d/.test(e)).length === 0;
      prueba(nombre + ': queda el dibujo (con su cabeza y la vista pequeña), sin lienzo y sin errores', bien, JSON.stringify(r) + ' peticiones ' + ped.length + ' ' + ex.join(' | '));
      if (nPed) {
        /* cerrar y volver a abrir lo intenta otra vez (y vuelve a fallar igual, sin ruido) */
        const antes = ped.length;
        await px.evaluate(() => TG_CUERPO.cerrar()); await px.waitForTimeout(200);
        await px.evaluate(() => TG_CUERPO.abrir());
        await px.waitForFunction(() => TG_CUERPO.tresD().estado !== 'cargando', null, { timeout: 30000 }).catch(() => {});
        await px.waitForTimeout(800);
        const r2 = await px.evaluate(() => ({ estado: TG_CUERPO.tresD().estado, dibujo: document.querySelectorAll('#tgc-cara svg').length }));
        prueba(nombre + ': al abrir otra vez se vuelve a intentar, y queda el dibujo igual', ped.length > antes && r2.estado === 'no' && r2.dibujo === 1 && ex.filter(e => !/cuerpo3d/.test(e)).length === 0, JSON.stringify(r2) + ' peticiones ' + antes + '→' + ped.length);
      }
      await cx.close();
    }

    /* a 360 y 430: el lienzo cabe en la escena, sin desborde */
    for (const w of [360, 430]) {
      const cw = await contexto(b, { tresD: true, contexto: { viewport: { width: w, height: 800 } } }), pw = await cw.newPage(), ew = []; vigilar(pw, ew);
      await abrirApp(pw); await abrirPerfilCuerpo(pw); await suCuerpo(pw);
      await pw.waitForFunction(() => ['activo', 'reserva'].includes(TG_CUERPO.tresD().estado), null, { timeout: 60000 }).catch(() => {});
      await pw.waitForTimeout(800);
      const r = await pw.evaluate(() => { const t = TG_CUERPO.tresD(), l = t.lienzo, p = document.getElementById('cuerpo-panel'), re = document.getElementById('tgc-escena').getBoundingClientRect(), rl = l ? l.getBoundingClientRect() : null;
        return { estado: t.estado, dentro: !!rl && rl.left >= re.left && rl.right <= re.right && rl.top >= re.top && rl.bottom <= re.bottom + 1, alto: rl && Math.round(rl.height), lado: p.scrollWidth > p.clientWidth }; });
      prueba('a ' + w + ' px: el 3D activo, el lienzo dentro de la escena (' + r.alto + ' px de alto) y sin desplazamiento de lado', r.estado === 'activo' && r.dentro && r.alto > 300 && !r.lado && ew.length === 0, JSON.stringify(r) + ' ' + ew.join(' | '));
      await cw.close();
    }

    /* el cargador, con un fichero cambiado (7-11-2026): un índice y dos .bin hechos aquí, con su suma bien puesta, en
       los que van, junto a secciones buenas, otras con nombres que empaqueta3d.py no escribe («__proto__.tri»,
       «constructor.tri», «cuerpo.__proto__», «gestos.__proto__.parp.i», «partes.__proto__»…). Las buenas llegan;
       las otras se dejan, y nada se escribe en Object.prototype ni en Object */
    {
      const ck = await contexto(b, { tresD: true }), pk = await ck.newPage(), ek = []; vigilar(pk, ek);
      const tg3d = (f, secs) => {
        let pos = 0; const cab = [], trozos = [];
        for (const [n, lon] of secs) { const t = Buffer.alloc(lon + (-lon & 3)); for (let i = 0; i < lon; i++) t[i] = i + 1; cab.push([n, pos, lon]); trozos.push(t); pos += t.length; }
        let h = Buffer.from(JSON.stringify({ v: 1, f, sec: cab }), 'utf8'); h = Buffer.concat([h, Buffer.alloc(-h.length & 3, 0x20)]);
        const l = Buffer.alloc(4); l.writeUInt32LE(h.length, 0);
        return Buffer.concat([Buffer.from('TG3D'), l, h, ...trozos]);
      };
      const binK = {
        cuerpo: tg3d('cuerpo', [['__proto__.tri', 4], ['constructor.tri', 4], ['hasOwnProperty.tri', 4], ['cuerpo.__proto__', 4], ['cuerpo.constructor', 4], ['cuerpo.tri', 8],
          ['gestos.__proto__.parp.i', 4], ['gestos.cuerpo.__proto__.i', 4], ['gestos.cuerpo.parp.__proto__', 4], ['gestos.cuerpo.parp.i', 4], ['gestos.cuerpo.parp.d', 12],
          ['partes.__proto__', 4], ['partes.constructor', 4], ['partes.cuero', 4]]),
        'cuerpo-a1': tg3d('cuerpo-a1', [['__proto__.pos', 4], ['cuerpo.pos', 12]])
      };
      const sumaK = x => require('crypto').createHash('sha256').update(x).digest('hex');
      const fichK = {}; for (const [k, x] of Object.entries(binK)) fichK[k] = { f: k + '.' + sumaK(x).slice(0, 8) + '.bin', bytes: x.length, sha256: sumaK(x) };
      const indK = { v: 1, variantes: ['a1'], alto: {}, media: {}, hitos: {}, musculos: [], grupos: [], partes: ['cuero'], gestos: { cuerpo: { parp: { s: 1, n: 2 } } },
        mallas: { cuerpo: { nv: 1, nt: 1, ns: 1, q: [1, 0, 0, 0], mat: 'piel', fich: 'cuerpo', fichVar: 'cuerpo-{v}' } }, tex: {}, ficheros: fichK };
      await pk.route(/\/prueba-cargador\//, r => {
        const u = r.request().url();
        if (/indice\.json$/.test(u)) return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(indK) });
        const k = Object.keys(fichK).find(k => u.endsWith('/' + fichK[k].f));
        return k ? r.fulfill({ status: 200, contentType: 'application/octet-stream', body: binK[k] }) : r.fulfill({ status: 404, body: '' });
      });
      await abrirApp(pk); await abrirPerfilCuerpo(pk); await suCuerpo(pk);
      await pk.waitForFunction(() => !!window.TG_CUERPO3D, null, { timeout: 60000 }).catch(() => {});
      const rk = await pk.evaluate(async () => {
        const c = TG_CUERPO3D.cargador('prueba-cargador/'); let error = null;
        try { await c.indice(); await c.piezas({ fig: 'a', comp: 1, pelo: 'calvo', calzado: 'descalzo' }); } catch (e) { error = String(e && e.message || e); }
        const D = c.datos(), o = {}, propio = (x, k) => Object.prototype.hasOwnProperty.call(x, k);
        return { error, seguro: window.isSecureContext,
          fuera: ['tri', 'pos', 'parp', 'i', 'd', 'cuero', 'nv'].filter(k => k in o).concat(['tri', 'pos'].filter(k => propio(Object, k) || propio(Object.prototype.hasOwnProperty, k))),
          protos: [D.mallas, D.mallas.cuerpo, D.gestos, D.partes, D.mallas.cuerpo.pos].every(x => Object.getPrototypeOf(x) === Object.prototype),
          raras: ['constructor', '__proto__'].filter(k => propio(D.mallas.cuerpo, k) || propio(D.partes, k) || propio(D.gestos, k) || (D.gestos.cuerpo && propio(D.gestos.cuerpo, k)) || (D.gestos.cuerpo && D.gestos.cuerpo.parp && propio(D.gestos.cuerpo.parp, k))),
          buenas: [D.mallas.cuerpo.tri && D.mallas.cuerpo.tri.length, D.mallas.cuerpo.pos.a1 && D.mallas.cuerpo.pos.a1.length, D.gestos.cuerpo && D.gestos.cuerpo.parp && D.gestos.cuerpo.parp.i.length,
            D.gestos.cuerpo && D.gestos.cuerpo.parp && D.gestos.cuerpo.parp.d.length, D.gestos.cuerpo && D.gestos.cuerpo.parp && D.gestos.cuerpo.parp.s, D.partes.cuero && D.partes.cuero.length].join(','),
          partes: Object.keys(D.partes).join(','), pedidos: c.pedidos().join(',') };
      });
      prueba('el cargador, con secciones de nombre raro («__proto__.tri», «constructor.tri», «gestos.__proto__.parp.i», «partes.__proto__»…): las buenas llegan y las otras se dejan, sin escribir en Object.prototype ni en Object',
        rk.error === null && rk.seguro && rk.fuera.length === 0 && rk.protos && rk.raras.length === 0 && rk.buenas === '8,12,4,12,1,4' && rk.partes === 'cuero' && rk.pedidos === 'cuerpo,cuerpo-a1' && ek.length === 0,
        JSON.stringify(rk) + ' ' + ek.join(' | '));
      await ck.close();
    }

    /* el mapa de músculos en WebKit (7-11-2026): va a la tarjeta con los bytes que lee el toque (guardaIds: <img> y un
       lienzo 2D de lectura, el camino que WebKit lee exacto), nunca con la imagen misma ni con createImageBitmap, que
       en WebKit cambiaba un PNG gris en ±2 (el relieve, 1-11-2026). Esta prueba corre en Chromium, que no lo ve: se
       mira el código */
    {
      const motor = require('fs').readFileSync(require('path').join(__dirname, '..', 'modulos', 'cuerpo3d.js'), 'utf8');
      const r = {
        bytes: /if \(clave === 'mus_id'\) \{\s*guardaIds\(im\);[^}]*gl\.texImage2D\(gl\.TEXTURE_2D, 0, gl\.R8, IDS\.w, IDS\.h, 0, gl\.RED, gl\.UNSIGNED_BYTE, IDS\.d\)/.test(motor),
        lectura: /function guardaIds\(im\) \{[^}]*getContext\('2d', \{ willReadFrequently: true \}\)/.test(motor),
        imagenBitmap: /\bcreateImageBitmap\s*\(/.test(motor)
      };
      prueba('el mapa de músculos va a la tarjeta con los bytes que lee el toque, de un lienzo de lectura, y no con la imagen ni con createImageBitmap (WebKit)',
        r.bytes && r.lectura && !r.imagenBitmap, JSON.stringify(r));
    }

    /* (8-11-2026) ninguna llamada de dibujo del 3D rechazada por WebGL, tampoco en el primer cuadro. Antes, el primer
       cuadro daba tres INVALID_OPERATION («Mismatch between texture format and sampler type»): la textura de la sombra
       se quedaba en la unidad 0, la que lee uTex, y una textura nueva se creaba en la unidad activa, la 7, pisando la
       sombra. Ahora la sombra vive en la 7 y las texturas se crean en la 6, que ningún sombreador lee. Se cuenta
       getError() tras cada llamada de dibujo del lienzo del 3D (el del mapa no cuenta). Pasa cuando el cuerpo llega
       antes que el resto de las piezas, como por la red de un móvil: el primer cuadro pide entonces las texturas a
       mitad del dibujo. Aquí todo llega a la vez y aspecto() las pide antes, en la 0; por eso el pelo y las zapatillas
       se retrasan 1,5 s (sin el retraso, el motor de antes también salía en verde) */
    {
      const cg = await contexto(b, { tresD: true }), pg = await cg.newPage(), eg = []; vigilar(pg, eg);
      await pg.route(/\/datos\/cuerpo3d\/(pelo|zapatillas)[^/]*\.bin$/, async r => { await new Promise(res => setTimeout(res, 1500)); return r.continue(); });
      await pg.addInitScript(() => {
        const P = WebGL2RenderingContext.prototype; window.__gl3d = { llamadas: 0, mal: [] };
        for (const n of ['drawElements', 'drawArrays']) {
          const o = P[n];
          P[n] = function () {
            const r = o.apply(this, arguments);
            if (this.canvas && this.canvas.id === 'tgc-lienzo') {
              const g = window.__gl3d, e = this.getError(); g.llamadas++;
              if (e && g.mal.length < 10) g.mal.push(n + ' n.º ' + g.llamadas + ': ' + e);
            }
            return r;
          };
        }
      });
      await abrirApp(pg); await abrirPerfilCuerpo(pg); await suCuerpo(pg);
      await pg.waitForFunction(() => ['activo', 'reserva'].includes(TG_CUERPO.tresD().estado), null, { timeout: 60000 }).catch(() => {});
      await pg.waitForTimeout(1000);
      const rg = await pg.evaluate(() => ({ estado: TG_CUERPO.tresD().estado, llamadas: window.__gl3d.llamadas, mal: window.__gl3d.mal }));
      prueba('ninguna llamada de dibujo del 3D rechazada por WebGL, tampoco en el primer cuadro (la sombra en su unidad; las texturas nuevas, en otra)',
        rg.estado === 'activo' && rg.llamadas > 20 && rg.mal.length === 0 && eg.length === 0, JSON.stringify(rg) + ' ' + eg.join(' | '));
      await cg.close();
    }
  }

  // 23. (7-11-2026, bloque 4) la semana: las tres metas (días con fuerza de 2, minutos de movimiento de 150 y
  //     grupos de 12; de 5 a 17 años, 3 y 420) y «Anotar movimiento»: su hoja (qué ha hecho, los minutos ±5 o
  //     escritos, los km ±0,5 o escritos con coma, de los cinco tipos; hoy o ayer), «Anotar» guarda en
  //     tenerife.cuerpo (mov), cierra y avisa con «Deshacer»; lo último anotado con ×; los días con movimiento
  //     llevan su punto y encienden su rayo; el detalle del día dice minutos y km; Escape, «atrás» y el velo
  //     cierran la hoja; lo guardado roto se descarta campo a campo; «Borrar los datos» lo borra; el asistente
  //     cuenta el movimiento en «¿Cómo voy esta semana?»; y los textos nuevos, en los once idiomas.
  //     (8-11-2026) Nadar y bici también suman km (Jerome: «Cuentan también»); antes, solo a pie. Y los km, al metro
  //     (tres decimales) y un tope por anotación: 200 en bici, 100 en los demás (antes, un decimal y 60)
  {
    const c23 = await contexto(b), p23 = await c23.newPage(), e23 = []; vigilar(p23, e23);
    await abrirApp(p23); await abrirPerfilCuerpo(p23); await suCuerpo(p23);
    await ejemplo(p23);
    /* el ejemplo, con movimiento: hoy 35 min y 3 km caminando; hace 3, una caminata larga sin series; hace 5, a nado, 1 km */
    const conMov = async () => {
      await p23.evaluate(() => {
        const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        const hace = n => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
        const g = JSON.parse(localStorage.getItem('tenerife.cuerpo')), t = Date.now() - 5e5;
        g.mov = [{ d: hace(0), tipo: 'caminar', min: 35, km: 3, t: t }, { d: hace(3), tipo: 'senderismo', min: 150, km: 9.5, t: t + 1 }, { d: hace(5), tipo: 'nadar', min: 30, km: 1, t: t + 2 }];
        localStorage.setItem('tenerife.cuerpo', JSON.stringify(g)); TG_CUERPO.abrir();
      });
      await p23.waitForTimeout(250);
    };
    await conMov();
    const metaDe = (pg, id) => pg.evaluate(id => { const m = document.getElementById('tgc-meta-' + id); return { n: m.querySelector('.tgc-meta-n b').textContent, de: m.querySelector('.tgc-meta-de').textContent, hecha: m.classList.contains('hecha'), raya: m.querySelector('.tgc-meta-raya i').style.width }; }, id);
    const r23 = await p23.evaluate(() => ({
      rayos: [...document.querySelectorAll('#tgc-cielo .tgc-rayo')].map(r => r.getAttribute('opacity') === '1' ? 1 : 0).join(''),
      conMov: [...document.querySelectorAll('#tgc-dias7 .tgc-dia')].map(b => b.classList.contains('con-mov') ? 1 : 0).join(''),
      hoy: document.getElementById('tgc-dia-txt').textContent, hoyG: document.getElementById('tgc-dia-grupos').textContent,
      ariaHoy: document.querySelector('#tgc-dias7 li:nth-child(7) .tgc-dia').getAttribute('aria-label'),
      ariaHace3: document.querySelector('#tgc-dias7 li:nth-child(4) .tgc-dia').getAttribute('aria-label'),
      leyenda: document.getElementById('tgc-dias7').getAttribute('aria-label'), pista: document.getElementById('tgc-pista').hidden,
      reco: document.getElementById('tgc-reco-mov').textContent, cifras: document.getElementById('tgc-cifras-mov').textContent
    }));
    const m23 = await metaDe(p23, 'mov');
    /* (bloque 7) lo anotado antes, sin intensidad, cuenta como moderado: 35 + 150 + 30, sin nada por dos */
    prueba('movimiento: 215 de 150 min (intensos ×2), cumplida, con la raya llena; lo anotado sin intensidad cuenta como moderado', m23.n === '215' && m23.de === 'de 150 min (intensos ×2)' && m23.hecha && m23.raya === '100%', JSON.stringify(m23));
    prueba('el sol: los siete rayos, también los de los días que solo tienen movimiento (hace 3 y hace 5)', r23.rayos === '1111111', r23.rayos);
    prueba('la semana: el punto del movimiento en hoy, hace 3 y hace 5', r23.conMov === '0101001', r23.conMov);
    /* (bloque 7) la línea del día dice las series y el tiempo; cada deporte, con su distancia, va debajo (sin partir
       una cifra de su unidad: con espacios duros, que aquí se leen como espacios) */
    const sp = t => String(t).replace(/\u00a0/g, ' ');
    prueba('hoy: «10 series · 35 min», y debajo sus grupos y «Caminar: 35 min y 3 km»', /: 10 series · 35 min$/.test(r23.hoy) && sp(r23.hoyG) === 'Pecho, Hombros, Tríceps · Caminar: 35 min y 3 km' && r23.ariaHoy === r23.hoy, r23.hoy + ' | ' + r23.hoyG);
    prueba('hace 3 días, solo movimiento: «2 h 30 min» (sin «0 series»)', /: 2 h 30 min$/.test(r23.ariaHace3), r23.ariaHace3);
    await p23.click('#tgc-dias7 li:nth-child(4) .tgc-dia'); await p23.waitForTimeout(80);
    prueba('…y al tocarlo, debajo dice «Senderismo: 150 min y 9,5 km»', await p23.evaluate(() => document.getElementById('tgc-dia-grupos').textContent.replace(/\u00a0/g, ' ') === 'Senderismo: 150 min y 9,5 km' && /2 h 30 min$/.test(document.getElementById('tgc-dia-txt').textContent)));
    prueba('la leyenda de la semana nombra las series y el movimiento; la recomendación del movimiento (OMS, 150 a 300) en la caja y en «Las cifras»', /series y el movimiento/.test(r23.leyenda) && /150 a 300/.test(r23.reco) && r23.cifras === r23.reco && r23.pista, JSON.stringify(r23));

    /* la hoja */
    await p23.click('#tgc-mov-btn'); await p23.waitForTimeout(350);
    const h23 = await p23.evaluate(() => ({
      abierta: !document.getElementById('tgc-hoja').hidden && !document.getElementById('tgc-pag-mov').hidden && document.getElementById('tgc-pag-grupo').hidden,
      etiqueta: document.getElementById('tgc-hoja').getAttribute('aria-labelledby'), foco: document.activeElement && document.activeElement.id,
      tit: document.getElementById('tgc-mov-tit').textContent, lema: document.getElementById('tgc-mov-lema').textContent,
      tipos: [...document.querySelectorAll('#tgc-mov-tipos .tgc-tipo')].map(b => b.dataset.tipo + ':' + b.getAttribute('aria-pressed') + ':' + b.textContent.trim() + ':' + (b.querySelector('svg') ? 1 : 0)).join(','),
      min: document.getElementById('tgc-mov-min').value, km: document.getElementById('tgc-mov-km').value, kmFila: document.getElementById('tgc-mov-km-fila').hidden, kmL: document.getElementById('tgc-mov-km-l').textContent,
      hoy: document.getElementById('tgc-mov-hoy').getAttribute('aria-pressed'), boton: document.getElementById('tgc-mov-guardar-txt').textContent, nota: document.getElementById('tgc-mov-nota').textContent,
      hist: [...document.querySelectorAll('#tgc-mov-hist .tgc-hist-fila')].map(li => li.querySelector('.tgc-hist-n').textContent).join(' | '), inerte: document.getElementById('tgc').inert,
      estado: JSON.stringify(history.state)
    }));
    prueba('«Anotar movimiento» abre su página de la hoja, con el foco en el título y su entrada en el historial', h23.abierta && h23.etiqueta === 'tgc-mov-tit' && h23.foco === 'tgc-mov-tit' && h23.inerte && h23.estado === '{"tgPerfil":1,"tgCuerpo":1,"tgCuerpoHoja":1,"tgCuerpoMov":1}', JSON.stringify(h23));
    prueba('la hoja: el título, la frase, los veinte deportes con su icono (Caminar elegido; desde el bloque 7, la bici con los de tierra y los del mar juntos), 30 min, 2,5 km, hoy, y el botón dice lo que va a anotar', h23.tit === 'Anotar movimiento' && /lo que haga en la isla cuenta/.test(h23.lema)
      && h23.tipos === 'caminar:true:Caminar:1,senderismo:false:Senderismo:1,correr:false:Correr:1,bici:false:Bici:1,nadar:false:Nadar:1,kayak:false:Kayak:1,sup:false:Pádel surf:1,surf:false:Surf:1,windsurf:false:Windsurf y kitesurf:1,buceo:false:Buceo:1,golf:false:Golf:1,padel:false:Pádel:1,escalada:false:Escalada:1,combate:false:Deportes de combate:1,funcional:false:Entrenamiento funcional:1,baloncesto:false:Baloncesto y voleibol:1,futsal:false:Fútbol sala y balonmano:1,squash:false:Squash, bádminton y tenis de mesa:1,baile:false:Baile y Zumba:1,otro:false:Otro deporte:1' && h23.min === '30' && h23.km === '2,5' && !h23.kmFila && h23.kmL === 'Kilómetros' && h23.hoy === 'true'
      && h23.boton === 'Anotar 30 min y 2,5 km' && /GR 131/.test(h23.nota), JSON.stringify(h23));   /* desde el bloque 5, la nota de a pie habla del GR 131 */
    prueba('lo último anotado: las tres, de hoy hacia atrás, con el tipo, los minutos y la distancia (a nado, en metros desde el bloque 7)', h23.hist === 'Caminar · 35 min y 3 km | Senderismo · 150 min y 9,5 km | Nadar · 30 min y 1000 m', h23.hist);
    await p23.click('#tgc-mov-tipos .tgc-tipo[data-tipo="nadar"]'); await p23.waitForTimeout(60);
    const hojaMov = () => p23.evaluate(() => ({ kmFila: document.getElementById('tgc-mov-km-fila').hidden, min: document.getElementById('tgc-mov-min').value, km: document.getElementById('tgc-mov-km').value, menos: document.getElementById('tgc-mov-km-menos').disabled, mas: document.getElementById('tgc-mov-km-mas').disabled,
      boton: document.getElementById('tgc-mov-guardar-txt').textContent, pulsado: document.querySelector('#tgc-mov-tipos .tgc-tipo[aria-pressed="true"]').dataset.tipo }));
    /* los km se escriben solo si su campo se ve: sin él, la prueba sale en rojo y no se para */
    const escribeKm = async v => { if (await p23.isVisible('#tgc-mov-km')) { await p23.fill('#tgc-mov-km', v); await p23.dispatchEvent('#tgc-mov-km', 'change'); } await p23.waitForTimeout(60); };
    const n23 = await hojaMov();
    prueba('Nadar: con el campo de la distancia (desde el 8-11-2026; en metros desde el bloque 7), en 0 y con «−» apagado, 30 min, y el botón solo dice los minutos', !n23.kmFila && n23.km === '0' && n23.menos && n23.min === '30' && n23.boton === 'Anotar 30 min' && n23.pulsado === 'nadar', JSON.stringify(n23));
    await p23.click('#tgc-mov-tipos .tgc-tipo[data-tipo="bici"]'); await p23.waitForTimeout(60);
    const bi23 = await hojaMov();
    await escribeKm('42,5');
    const bk23 = await hojaMov();
    prueba('Bici: con el campo de los kilómetros, en 0, 60 min; escritos 42,5 km, el botón los dice', !bi23.kmFila && bi23.km === '0' && bi23.min === '60' && bi23.boton === 'Anotar 60 min' && bi23.pulsado === 'bici'
      && !bk23.kmFila && bk23.km === '42,5' && !bk23.menos && bk23.boton === 'Anotar 60 min y 42,5 km', JSON.stringify([bi23, bk23]));
    await escribeKm('250'); const bt23 = await hojaMov();
    await p23.click('#tgc-mov-tipos .tgc-tipo[data-tipo="caminar"]'); await p23.waitForTimeout(60); await escribeKm('150'); const ct23 = await hojaMov();
    prueba('el tope de una anotación: en bici, 200 km («250» se queda en 200, con «+» apagado); caminando, 100', bt23.km === '200' && bt23.mas && bt23.boton === 'Anotar 60 min y 200 km'
      && ct23.pulsado === 'caminar' && ct23.km === '100' && ct23.mas, JSON.stringify([bt23, ct23]));
    await p23.click('#tgc-mov-tipos .tgc-tipo[data-tipo="senderismo"]'); await p23.waitForTimeout(60);
    const s23 = await p23.evaluate(() => ({ min: document.getElementById('tgc-mov-min').value, km: document.getElementById('tgc-mov-km').value, kmFila: document.getElementById('tgc-mov-km-fila').hidden }));
    prueba('Senderismo propone 120 min y 8 km', s23.min === '120' && s23.km === '8' && !s23.kmFila, JSON.stringify(s23));
    await p23.click('#tgc-mov-min-mas'); await p23.click('#tgc-mov-km-menos'); await p23.waitForTimeout(60);
    const pm23 = await p23.evaluate(() => ({ min: document.getElementById('tgc-mov-min').value, km: document.getElementById('tgc-mov-km').value, boton: document.getElementById('tgc-mov-guardar-txt').textContent }));
    prueba('«+» suma 5 minutos y «−» quita medio kilómetro: 125 min y 7,5 km', pm23.min === '125' && pm23.km === '7,5' && pm23.boton === 'Anotar 125 min y 7,5 km', JSON.stringify(pm23));
    await p23.fill('#tgc-mov-min', '7'); await p23.dispatchEvent('#tgc-mov-min', 'change');
    await p23.fill('#tgc-mov-km', '4,2567'); await p23.dispatchEvent('#tgc-mov-km', 'change'); await p23.waitForTimeout(60);
    const red23 = await p23.evaluate(() => document.getElementById('tgc-mov-km').value);
    await p23.fill('#tgc-mov-km', '4,25'); await p23.dispatchEvent('#tgc-mov-km', 'change'); await p23.waitForTimeout(60);
    const esc23 = await p23.evaluate(() => ({ min: document.getElementById('tgc-mov-min').value, km: document.getElementById('tgc-mov-km').value }));
    prueba('escritos a mano: 7 minutos, y «4,25» km (con coma) se queda en 4,25: al metro («4,2567» da 4,257)', esc23.min === '7' && esc23.km === '4,25' && red23 === '4,257', JSON.stringify([esc23, red23]));
    await p23.fill('#tgc-mov-min', '0'); await p23.dispatchEvent('#tgc-mov-min', 'change'); await p23.fill('#tgc-mov-km', 'abc'); await p23.dispatchEvent('#tgc-mov-km', 'change'); await p23.waitForTimeout(60);
    const mal23 = await p23.evaluate(() => ({ min: document.getElementById('tgc-mov-min').value, km: document.getElementById('tgc-mov-km').value }));
    prueba('un 0 en los minutos o letras en los km no valen: se queda lo de antes', mal23.min === '7' && mal23.km === '4,25', JSON.stringify(mal23));
    await p23.click('#tgc-mov-ayer'); await p23.waitForTimeout(60);
    prueba('«Ayer» se marca', await p23.evaluate(() => document.getElementById('tgc-mov-ayer').getAttribute('aria-pressed') === 'true' && document.getElementById('tgc-mov-hoy').getAttribute('aria-pressed') === 'false'));
    await p23.click('#tgc-mov-guardar'); await p23.waitForTimeout(450);
    const g23 = await p23.evaluate(() => {
      const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const ayer = new Date(); ayer.setDate(ayer.getDate() - 1);
      const m = TG_CUERPO.estado().mov, u = m[m.length - 1], g = JSON.parse(localStorage.getItem('tenerife.cuerpo'));
      return { n: m.length, u: u && [u.tipo, u.min, u.km, u.d === ymd(ayer), u.t > 0].join(','), guardado: g.mov.length, cerrada: document.getElementById('tgc-hoja').hidden && !document.getElementById('tgc').inert,
        toast: document.getElementById('tgc-toast-txt').textContent, deshacer: document.getElementById('tgc-toast-btn').textContent, min: document.getElementById('tgc-st-min').textContent, estado: JSON.stringify(history.state) };
    });
    /* (bloque 7) el senderismo se propone intenso (6 MET en el Compendio): sus 7 min cuentan por dos, 215 + 14 */
    prueba('«Anotar» guarda ayer (senderismo, 7 min, 4,25 km) en tenerife.cuerpo, cierra la hoja y avisa con «Deshacer»; la meta, 229 (intenso, por dos)', g23.n === 4 && g23.u === 'senderismo,7,4.25,true,true' && g23.guardado === 4 && g23.cerrada && g23.toast === 'Senderismo: 7 min y 4,25 km anotados' && g23.deshacer === 'Deshacer' && g23.min === '229' && g23.estado === '{"tgPerfil":1,"tgCuerpo":1}', JSON.stringify(g23));
    await p23.click('#tgc-toast-btn'); await p23.waitForTimeout(150);
    prueba('«Deshacer» quita lo anotado y las metas vuelven (215)', await p23.evaluate(() => TG_CUERPO.estado().mov.length === 3 && JSON.parse(localStorage.getItem('tenerife.cuerpo')).mov.length === 3 && document.getElementById('tgc-st-min').textContent === '215'));
    /* (8-11-2026) en bici, hoy, 60 min y 42,5 km: se guardan los km y suman al día */
    await p23.click('#tgc-mov-btn'); await p23.waitForTimeout(300);
    await p23.click('#tgc-mov-tipos .tgc-tipo[data-tipo="bici"]'); await p23.click('#tgc-mov-hoy'); await p23.waitForTimeout(60);
    await escribeKm('42,5');
    await p23.click('#tgc-mov-guardar'); await p23.waitForTimeout(450);
    const b23 = await p23.evaluate(() => {
      const m = TG_CUERPO.estado().mov, u = m[m.length - 1], g = JSON.parse(localStorage.getItem('tenerife.cuerpo'));
      return { n: m.length, u: u && [u.tipo, u.min, u.km].join(','), guardado: g.mov.length && g.mov[g.mov.length - 1].km, toast: document.getElementById('tgc-toast-txt').textContent,
        min: document.getElementById('tgc-st-min').textContent, hoy: document.querySelector('#tgc-dias7 li:nth-child(7) .tgc-dia').getAttribute('aria-label') };
    });
    prueba('en bici también se guardan los km: bici, 60 min y 42,5 km; avisa «Bici: 60 min y 42,5 km anotados», la meta sube a 335 (la bici se propone intensa: 60 por dos) y hoy dice «10 series · 1 h 35 min»', b23.n === 4 && b23.u === 'bici,60,42.5' && b23.guardado === 42.5
      && b23.toast === 'Bici: 60 min y 42,5 km anotados' && b23.min === '335' && /: 10 series · 1 h 35 min$/.test(b23.hoy), JSON.stringify(b23));
    await p23.click('#tgc-toast-btn'); await p23.waitForTimeout(150);
    prueba('…y «Deshacer» la quita (215)', await p23.evaluate(() => TG_CUERPO.estado().mov.length === 3 && JSON.parse(localStorage.getItem('tenerife.cuerpo')).mov.length === 3 && document.getElementById('tgc-st-min').textContent === '215'));

    /* (8-11-2026) escrita una cifra, el primer toque en otro tipo entra: al salir del campo («change») se redibujaba
       la hoja entera y el botón tocado desaparecía. Y lo escrito se toma al escribirlo («input»): «Anotar» lo guarda
       aunque no haya «change», por si el navegador no saca del campo al tocar un botón */
    const tipoMov = () => p23.evaluate(() => ({ pulsado: document.querySelector('#tgc-mov-tipos .tgc-tipo[aria-pressed="true"]').dataset.tipo, min: document.getElementById('tgc-mov-min').value, km: document.getElementById('tgc-mov-km').value }));
    await p23.click('#tgc-mov-btn'); await p23.waitForTimeout(300);
    await p23.click('#tgc-mov-min'); await p23.fill('#tgc-mov-min', '45');
    await p23.click('#tgc-mov-tipos .tgc-tipo[data-tipo="correr"]'); await p23.waitForTimeout(60);
    const tc23 = await tipoMov();
    prueba('escritos 45 minutos, el primer toque en «Correr» entra (antes se perdía) y propone sus 30 min y 5 km', tc23.pulsado === 'correr' && tc23.min === '30' && tc23.km === '5', JSON.stringify(tc23));
    await p23.click('#tgc-mov-km'); await p23.fill('#tgc-mov-km', '6,5');
    await p23.click('#tgc-mov-tipos .tgc-tipo[data-tipo="caminar"]'); await p23.waitForTimeout(60);
    const tk23 = await tipoMov();
    prueba('escritos 6,5 km, el primer toque en «Caminar» también entra (30 min y 2,5 km)', tk23.pulsado === 'caminar' && tk23.min === '30' && tk23.km === '2,5', JSON.stringify(tk23));
    await p23.click('#tgc-mov-hoy'); await p23.waitForTimeout(60);
    await p23.evaluate(() => {
      const escribe = (id, v) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); };
      escribe('tgc-mov-min', '50'); escribe('tgc-mov-km', '3,5'); document.getElementById('tgc-mov-guardar').click();
    });
    await p23.waitForTimeout(450);
    const ti23 = await p23.evaluate(() => { const m = TG_CUERPO.estado().mov, u = m[m.length - 1]; return { n: m.length, u: u && [u.tipo, u.min, u.km].join(','), toast: document.getElementById('tgc-toast-txt').textContent, min: document.getElementById('tgc-st-min').textContent }; });
    prueba('escritos 50 min y 3,5 km, «Anotar» sin salir del campo guarda lo escrito: «Caminar: 50 min y 3,5 km anotados»', ti23.n === 4 && ti23.u === 'caminar,50,3.5' && ti23.toast === 'Caminar: 50 min y 3,5 km anotados' && ti23.min === '265', JSON.stringify(ti23));
    await p23.click('#tgc-toast-btn'); await p23.waitForTimeout(150);
    prueba('…y «Deshacer» también lo quita (215)', await p23.evaluate(() => TG_CUERPO.estado().mov.length === 3 && JSON.parse(localStorage.getItem('tenerife.cuerpo')).mov.length === 3 && document.getElementById('tgc-st-min').textContent === '215'));

    /* lo último anotado: × borra, con deshacer */
    await p23.click('#tgc-mov-btn'); await p23.waitForTimeout(300);
    await p23.click('#tgc-mov-hist .tgc-hist-fila:first-child .tgc-hist-x'); await p23.waitForTimeout(150);
    const x23 = await p23.evaluate(() => ({ n: TG_CUERPO.estado().mov.length, hist: document.querySelectorAll('#tgc-mov-hist .tgc-hist-fila').length, toast: document.getElementById('tgc-toast-txt').textContent, min: document.getElementById('tgc-st-min').textContent, abierta: !document.getElementById('tgc-hoja').hidden }));
    prueba('× borra la caminata de hoy (quedan 2; 180 min), con la hoja abierta y «Deshacer»', x23.n === 2 && x23.hist === 2 && x23.toast === 'Anotación borrada' && x23.min === '180' && x23.abierta, JSON.stringify(x23));
    await p23.click('#tgc-toast-btn'); await p23.waitForTimeout(150);
    prueba('…y «Deshacer» la devuelve', await p23.evaluate(() => TG_CUERPO.estado().mov.length === 3 && document.querySelectorAll('#tgc-mov-hist .tgc-hist-fila').length === 3 && document.getElementById('tgc-st-min').textContent === '215'));
    /* Escape, «atrás» y el velo cierran la hoja, no la pantalla */
    await p23.keyboard.press('Escape'); await p23.waitForTimeout(200);
    prueba('Escape cierra la hoja del movimiento y deja «Su cuerpo»', await p23.evaluate(() => document.getElementById('tgc-hoja').hidden && TG_CUERPO.abierto() && JSON.stringify(history.state) === '{"tgPerfil":1,"tgCuerpo":1}' && document.activeElement && document.activeElement.id === 'tgc-mov-btn'));
    await p23.click('#tgc-mov-btn'); await p23.waitForTimeout(300);
    await p23.goBack(); await p23.waitForTimeout(300);
    prueba('«atrás» cierra la hoja del movimiento y deja «Su cuerpo»', await p23.evaluate(() => document.getElementById('tgc-hoja').hidden && TG_CUERPO.abierto() && !document.getElementById('perfil-panel').hidden));
    await p23.click('#tgc-mov-btn'); await p23.waitForTimeout(300);
    await p23.mouse.click(195, 60); await p23.waitForTimeout(300);
    prueba('tocar fuera (el velo) cierra la hoja del movimiento', await p23.evaluate(() => document.getElementById('tgc-hoja').hidden && TG_CUERPO.abierto()));

    /* de 5 a 17 años: 3 días y 420 min */
    await p23.evaluate(() => { localStorage.setItem('tenerife.perfil', JSON.stringify({ nacimiento: new Date().getFullYear() - 15 })); TG_CUERPO.repintar(); });
    const j23 = await p23.evaluate(() => ({ f: document.querySelector('#tgc-meta-fuerza .tgc-meta-de').textContent, m: document.querySelector('#tgc-meta-mov .tgc-meta-de').textContent, hecha: document.getElementById('tgc-meta-mov').classList.contains('hecha'),
      reco: document.getElementById('tgc-reco-mov').textContent, cifras: document.getElementById('tgc-cifras-mov').textContent }));
    prueba('menores: de 3 días con fuerza y de 420 min de movimiento (215 no la cumple), con la recomendación de la OMS para su edad (60 al día)', j23.f === 'de 3 días con fuerza' && j23.m === 'de 420 min de movimiento' && !j23.hecha && /60 minutos al día/.test(j23.reco) && /420/.test(j23.reco) && j23.cifras === j23.reco, JSON.stringify(j23));
    await p23.evaluate(() => { localStorage.removeItem('tenerife.perfil'); TG_CUERPO.repintar(); });

    /* lo guardado roto: cada campo, por su cuenta */
    await p23.evaluate(() => {
      const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const hace = n => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
      const g = JSON.parse(localStorage.getItem('tenerife.cuerpo'));
      g.mov = [{ d: hace(0), tipo: 'patinete', min: 30, km: 1 }, { d: hace(0), tipo: 'caminar', min: 0, km: 1 }, { d: hace(0), tipo: 'caminar', min: 601, km: 1 }, { d: hace(0), tipo: 'caminar', min: 30, km: 150 },
        { d: hace(0), tipo: 'nadar', min: 30, km: 5 }, { d: hace(-3), tipo: 'caminar', min: 30, km: 1 }, { d: 'ayer', tipo: 'caminar', min: 30, km: 1 }, 'nada', { d: hace(1), tipo: 'correr', min: 25.5, km: 4 }, { d: hace(1), tipo: 'correr', min: 25, km: -4, t: 'x' },
        { d: hace(2), tipo: 'bici', min: 60, km: 250 }, { d: hace(2), tipo: 'bici', min: 90, km: 123.4567 }];
      localStorage.setItem('tenerife.cuerpo', JSON.stringify(g)); TG_CUERPO.abrir();
    });
    await p23.waitForTimeout(250);
    const v23 = await p23.evaluate(() => TG_CUERPO.estado().mov.map(x => [x.tipo, x.min, x.km, x.t].join(':')).join(' | ') + ' // ' + document.getElementById('tgc-st-min').textContent);
    prueba('roto: quedan 5 (150 km caminando → 100; en bici, 250 → 200 y 123,4567 → 123,457; a nado, con sus 5 km; km negativos → 0; t raro → 0); fuera un tipo desconocido, 0 y 601 min, fechas de mañana o mal escritas, medio minuto y un texto',
      v23 === 'caminar:30:100:0 | nadar:30:5:0 | correr:25:0:0 | bici:60:200:0 | bici:90:123.457:0 // 235', v23);

    /* «Borrar los datos» se lleva el movimiento */
    await conMov();
    await p23.evaluate(() => document.getElementById('tgc-borrar').click()); await p23.evaluate(() => document.getElementById('tgc-borrar-si').click()); await p23.waitForTimeout(200);
    prueba('«Borrar los datos» borra también el movimiento: 0 min, ningún punto, ningún rayo', await p23.evaluate(() => TG_CUERPO.estado().mov.length === 0 && document.getElementById('tgc-st-min').textContent === '0' && !document.querySelector('#tgc-dias7 .con-mov') && [...document.querySelectorAll('#tgc-cielo .tgc-rayo')].every(r => r.getAttribute('opacity') !== '1')));

    /* el asistente: «¿Cómo voy esta semana?» cuenta el movimiento (215 min y 13,5 km, el de a nado también); sin movimiento, no lo nombra */
    await ejemplo(p23); await conMov();
    const pregunta = async q => { await p23.fill('#tgc-preg', q); await p23.click('#tgc-preg-enviar'); await p23.waitForFunction(() => document.querySelectorAll('#tgc-charla .tgc-turno .tgc-resp-t').length > 0, null, { timeout: 15000 }).catch(() => {}); await p23.waitForTimeout(150); };
    await p23.click('#tgc-modo-p'); await p23.waitForFunction(() => { const f = document.getElementById('tgc-preg-form'); return f && !f.hidden; }, null, { timeout: 15000 }).catch(() => {});
    await pregunta('¿Cómo voy esta semana?');
    const a23 = await p23.evaluate(() => [...document.querySelectorAll('#tgc-charla .tgc-turno:last-child .tgc-resp-p li')].map(li => li.textContent));
    /* (bloque 7) cada deporte con lo suyo, y los minutos que cuentan para la meta */
    prueba('el asistente dice el movimiento de la semana, deporte a deporte («Nadar: 30 min y 1000 m»), y los minutos que cuentan para la meta (215 de 150)', a23.some(t => t === 'Movimiento anotado en 7 días: Caminar: 35 min y 3 km, Senderismo: 150 min y 9,5 km, Nadar: 30 min y 1000 m. Para su meta cuentan 215 de 150 minutos.'), a23.join(' | '));
    await p23.evaluate(() => { const g = JSON.parse(localStorage.getItem('tenerife.cuerpo')); g.mov = []; localStorage.setItem('tenerife.cuerpo', JSON.stringify(g)); TG_CUERPO.abrir({ modo: 'preguntar' }); }); await p23.waitForTimeout(200);
    await pregunta('¿Cómo voy esta semana?');
    const a23b = await p23.evaluate(() => [...document.querySelectorAll('#tgc-charla .tgc-turno:last-child .tgc-resp-p li')].map(li => li.textContent));
    prueba('…y sin movimiento anotado, ese párrafo no sale (los demás, sí)', a23b.length === 2 && !a23b.some(t => /Movimiento anotado/.test(t)), a23b.join(' | '));
    await p23.click('#tgc-modo-m'); await p23.waitForTimeout(150);

    /* los textos nuevos, en los once idiomas: nada vacío, nada en castellano fuera del castellano, y la hoja sin desborde */
    await conMov();
    const esTx = {};
    for (const l of ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) {
      await idioma(p23, l);
      await p23.click('#tgc-mov-btn'); await p23.waitForTimeout(250);
      const t = await p23.evaluate(() => {
        const g = id => document.getElementById(id).textContent.trim();
        const vis = [...document.querySelectorAll('#tgc-pag-mov button, #tgc-pag-mov span, #tgc-pag-mov p, #tgc-pag-mov h2, #tgc-pag-mov h3')].filter(n => n.offsetParent !== null && !n.children.length && !/^[0-9,.+−×✓ ]*$/.test(n.textContent));
        const h = document.getElementById('tgc-hoja');
        return { tit: g('tgc-mov-tit'), lema: g('tgc-mov-lema'), que: g('tgc-mov-que'), min: g('tgc-mov-min-l'), km: g('tgc-mov-km-l'), nota: g('tgc-mov-nota'), boton: g('tgc-mov-guardar-txt'),
          tipos: [...document.querySelectorAll('#tgc-mov-tipos .tgc-tipo span')].map(x => x.textContent).join(','), btn: g('tgc-mov-btn'),
          metas: [...document.querySelectorAll('.tgc-meta-de')].map(x => x.textContent).join(' / '), nombres: [...document.querySelectorAll('.tgc-meta')].map(x => x.getAttribute('aria-label')).join(' / '),
          hoy: g('tgc-dia-txt'), reco: g('tgc-reco-mov'), ariaMas: document.getElementById('tgc-mov-min-mas').getAttribute('aria-label'), ariaKm: document.getElementById('tgc-mov-km-mas').getAttribute('aria-label'),
          vacios: vis.filter(n => !n.textContent.trim()).length, desborde: h.scrollWidth > h.clientWidth + 1, lang: document.getElementById('cuerpo-panel').getAttribute('lang') };
      });
      if (l === 'es') Object.assign(esTx, t);
      const claves = ['tit', 'lema', 'que', 'min', 'km', 'nota', 'boton', 'tipos', 'btn', 'metas', 'nombres', 'hoy', 'reco', 'ariaMas', 'ariaKm'];
      const vacias = claves.filter(k => !t[k]), iguales = l === 'es' ? [] : claves.filter(k => k !== 'boton' && k !== 'min' && t[k] === esTx[k]);
      prueba(l + ': la semana y la hoja del movimiento, con todos sus textos' + (l === 'es' ? '' : ', en su idioma') + ' y sin desborde', !vacias.length && !iguales.length && !t.vacios && !t.desborde && /150|420/.test(t.metas) && /12/.test(t.metas), JSON.stringify({ vacias, iguales, vacios: t.vacios, desborde: t.desborde, metas: t.metas }));
      await p23.keyboard.press('Escape'); await p23.waitForTimeout(120);
    }
    await idioma(p23, 'es');
    prueba('bloque 4: sin errores de página', e23.length === 0, e23.join(' | '));
    await c23.close();
  }

  // 24. (8-11-2026, bloque 5) la isla. «Hoy en la isla»: el tiempo de UNA zona de las seis del panel del sol
  //     (Costa Adeje por defecto, elegida en un desplegable y recordada en tenerife.cuerpo.hoy; sin geolocalización),
  //     pedido a Open-Meteo (los mismos servicios que la app; con mar solo en las zonas de costa) y cacheado 30 min:
  //     los chips (UV con su categoría de la OMS por el entero que se enseña, grados, mar, viento, lluvia o nieve),
  //     los avisos de AEMET vigentes hoy que tocan la zona (con las funciones de la app), el consejo del día (la
  //     semana y el sol de la OMS con las cuatro horas alrededor del mediodía solar de la zona) y la fuente con su
  //     hora; sin red, lo último guardado con «de hace N h»; sin nada, «Sin datos». «Cruce la isla»: el GR 131
  //     (85,55 km, decisión 5) con TODOS los km a pie anotados, en un esquema (la costa real, las seis paradas en su
  //     sitio y una curva entre ellas, con la etiqueta «Esquema»), la cuenta, la barra y la siguiente parada; al
  //     anotar con km, el marcador avanza animado; si hay trazado oficial (datos/cuerpo/gr131-trazado.json), se
  //     dibuja ese y se quita «Esquema»; uno malo se descarta. Las notas de la hoja del movimiento. Y todo en los
  //     once idiomas, con la política de privacidad nombrando la zona
  {
    const fs = require('fs'), path = require('path');
    const M24 = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8');
    /* las paradas y el total, del módulo (la misma fuente que lee tools/gr131_trazado.py) */
    const gr = M24.match(/var GR131 = \{ total: ([\d.]+), paradas: \[([\s\S]*?)\] \};/);
    const PARADAS = [...gr[2].matchAll(/\{ id: '(\w+)', nombre: '([^']+)', corto: '[^']+', km: ([\d.]+), lat: ([\d.\-]+), lon: ([\d.\-]+) \}/g)].map(m => ({ id: m[1], nombre: m[2], km: +m[3], lat: +m[4], lon: +m[5] }));
    const COSTA = (M24.match(/var COSTA = '([^']+)';/) || [])[1] || '';
    const costaPts = COSTA.split(' ').map(x => x.split(',').map(Number));
    prueba('el módulo: el GR 131 de 85,55 km con sus seis paradas en orden de km, de La Esperanza (0) a Arona (85,55), todas dentro de Tenerife', +gr[1] === 85.55 && PARADAS.length === 6 && PARADAS[0].id === 'esperanza' && PARADAS[5].id === 'arona' && PARADAS[5].km === 85.55
      && PARADAS.every((p, i) => (!i || p.km > PARADAS[i - 1].km) && p.lat > 28 && p.lat < 28.6 && p.lon > -16.95 && p.lon < -16.1), JSON.stringify(PARADAS.map(p => p.id + ':' + p.km)));
    prueba('la costa del esquema: de 200 a 400 puntos «lat,lon», todos dentro de la isla (tools/cuerpo_isla.py la saca de los límites municipales)', costaPts.length >= 200 && costaPts.length <= 400 && costaPts.every(p => p.length === 2 && p[0] > 27.98 && p[0] < 28.61 && p[1] > -16.95 && p[1] < -16.1), costaPts.length + ' puntos');

    /* Open-Meteo de pega: por la latitud de la URL se sabe la zona; Costa Adeje de día con mar, el Teide de noche con nieve */
    const TIEMPO = { current: { temperature_2m: 24.3, uv_index: 8.6, wind_speed_10m: 15.2, weather_code: 1, is_day: 1 }, daily: { uv_index_max: [9.1] } };
    const TEIDE = { current: { temperature_2m: 3.8, uv_index: 0, wind_speed_10m: 42, weather_code: 73, is_day: 0 }, daily: { uv_index_max: [7.6] } };
    const MAR = { current: { sea_surface_temperature: 21.4, wave_height: 0.8 } };
    const peticiones = [];
    /* (13-11-2026) las peticiones de «Hoy en la isla» se reconocen por sus campos: la app hace las suyas a Open-Meteo (el
       panel del mar, «Báñese hoy aquí», el cielo…), y una que cayera en la espera de 600 ms se contaba como del módulo (en la
       auditoría del bloque 35, una vez 2 en vez de 1; al repetirla, 1). Si el módulo pidiera de más, se sigue viendo */
    const delModulo = u => /^https:\/\/api\.open-meteo\.com\/v1\/forecast\?latitude=[-\d.]+&longitude=[-\d.]+&timezone=Atlantic%2FCanary&current=temperature_2m,uv_index,wind_speed_10m,weather_code,is_day&daily=uv_index_max&forecast_days=1$/.test(u) ||
      /^https:\/\/marine-api\.open-meteo\.com\/v1\/marine\?latitude=[-\d.]+&longitude=[-\d.]+&timezone=Atlantic%2FCanary&current=sea_surface_temperature,wave_height$/.test(u);
    const nuevas = desde => peticiones.slice(desde).filter(delModulo);
    let red = true;
    const c24 = await contexto(b), p24 = await c24.newPage(), e24 = []; vigilar(p24, e24);
    await p24.route('https://api.open-meteo.com/**', r => { peticiones.push(r.request().url()); if (!red) return r.abort(); r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(/latitude=28\.22/.test(r.request().url()) ? TEIDE : TIEMPO) }); });
    await p24.route('https://marine-api.open-meteo.com/**', r => { peticiones.push(r.request().url()); if (!red) return r.abort(); r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(MAR) }); });
    await p24.addInitScript(() => { window.__geo = 0; if (navigator.geolocation) { const g = navigator.geolocation; ['getCurrentPosition', 'watchPosition'].forEach(k => { const o = g[k].bind(g); g[k] = function () { window.__geo++; return o.apply(g, arguments); }; }); } });
    await abrirApp(p24); await abrirPerfilCuerpo(p24); await suCuerpo(p24);
    await ejemplo(p24);
    const conMov24 = async (mov) => {
      await p24.evaluate(mov => {
        const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        const hace = n => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
        const g = JSON.parse(localStorage.getItem('tenerife.cuerpo')), t = Date.now() - 5e5;
        g.mov = mov.map((x, i) => ({ d: hace(x[0]), tipo: x[1], min: x[2], km: x[3], t: t + i }));
        localStorage.setItem('tenerife.cuerpo', JSON.stringify(g)); TG_CUERPO.abrir();
      }, mov);
      await p24.waitForTimeout(300);
    };
    /* hoy 3 km a pie, hace 3 una caminata de 9,5, hace 5 a nado (con 5 km escritos: no cuentan) y hace 12 una travesía de 21 */
    await conMov24([[0, 'caminar', 35, 3], [3, 'senderismo', 150, 9.5], [5, 'nadar', 30, 5], [12, 'senderismo', 240, 21]]);
    await p24.waitForFunction(() => document.querySelectorAll('#tgc-hoy-chips .tgc-hoy-chip').length > 0, null, { timeout: 5000 }).catch(() => {});
    const leer24 = () => p24.evaluate(() => {
      const g = id => document.getElementById(id), sel = g('tgc-hoy-zona');
      return { orden: [...g('tgc-vista-musculos').querySelectorAll(':scope > section')].map(s => s.className.split(' ')[0]).join(' '),
        zonas: [...sel.options].map(o => o.value + ':' + o.textContent + ':' + o.getAttribute('data-sin-traducir')).join(','), zona: sel.value, zonaL: g('tgc-hoy-zona-l').textContent,
        chips: [...document.querySelectorAll('#tgc-hoy-chips .tgc-hoy-chip')].map(c => c.className.replace('tgc-hoy-chip', '').trim() + '=' + c.textContent.trim() + (c.querySelector('svg') ? '' : ' SIN-ICONO')),
        estado: g('tgc-hoy-estado').textContent, estadoOculto: g('tgc-hoy-estado').hidden, avisos: [...document.querySelectorAll('#tgc-hoy-aviso p')].map(p => p.textContent), avisoOculto: g('tgc-hoy-aviso').hidden,
        consejo: g('tgc-hoy-consejo').textContent, fuente: g('tgc-hoy-fuente').textContent, cache: localStorage.getItem('tenerife.cuerpo.hoy'),
        credito: g('tgc-hoy-credito').hidden ? '' : g('tgc-hoy-credito').textContent.replace(/\s+/g, ' ').trim(),
        creditoA: [...document.querySelectorAll('#tgc-hoy-credito a')].map(a => a.getAttribute('href') + '|' + a.textContent + '|' + a.target + '|' + a.rel).join(','),
        creditoSin: !!document.querySelector('#tgc-hoy-credito .om-credito[data-sin-traducir]'), creditoColor: (() => { const e = document.querySelector('#tgc-hoy-credito .om-credito'); return e ? getComputedStyle(e).color : ''; })(),
        fuenteColor: getComputedStyle(g('tgc-hoy-fuente')).color,
        km: g('tgc-isla-km').textContent, de: g('tgc-isla-de').textContent, sig: g('tgc-isla-sig').textContent, sub: g('tgc-isla-sub').textContent, esquema: !g('tgc-isla-esquema').hidden,
        svgs: document.querySelectorAll('#tgc-mapa svg').length, aria: document.querySelector('#tgc-mapa svg').getAttribute('aria-label'), rol: document.querySelector('#tgc-mapa svg').getAttribute('role'),
        paradas: [...document.querySelectorAll('#tgc-mapa .tgc-isla-parada')].map(p => p.querySelector('text').textContent + (p.classList.contains('pasada') ? '*' : '')).join(','),
        teide: !!document.querySelector('#tgc-mapa .tgc-isla-teide') && document.querySelector('#tgc-mapa .tgc-isla-teide-t').textContent, ruta: document.querySelector('#tgc-mapa .tgc-isla-ruta').getAttribute('stroke-dasharray'),
        marca: g('tgc-isla-marca').getAttribute('transform'), hecha: (g('tgc-isla-hecha').getAttribute('d') || '').length, barra: g('tgc-tramo-hecho').style.width, puntos: document.querySelectorAll('#tgc-tramo b').length,
        pasadasBarra: document.querySelectorAll('#tgc-tramo b.pasada').length, cifras: g('tgc-cifras-isla').textContent, geo: window.__geo,
        desborde: g('cuerpo-panel').scrollWidth > g('cuerpo-panel').clientWidth };
    });
    const r24 = await leer24();
    prueba('en «Músculos», el orden de la maqueta: la semana, «Hoy en la isla», «Cruce la isla» (y desde el bloque 8, «Senderos de la isla») y los 12 grupos', /tgc-semana tgc-hoy-isla tgc-isla tgc-send tgc-grupos/.test(r24.orden), r24.orden);
    prueba('la zona: las seis del panel del sol, sin traducir (nombres propios), Costa Adeje por defecto, con su etiqueta', r24.zonas === 'adeje:Costa Adeje:nombre propio,medano:El Médano:nombre propio,gigantes:Los Gigantes:nombre propio,puerto:Puerto de la Cruz:nombre propio,santacruz:Santa Cruz:nombre propio,teide:Teide:nombre propio' && r24.zona === 'adeje' && r24.zonaL === 'Zona del tiempo', r24.zonas + ' ' + r24.zona);
    prueba('los chips de Costa Adeje: «UV 9 · muy alto» (8,6 → 9, la categoría del entero, con su color), 24°, Mar 21° y 15 km/h, cada uno con su icono; sin lluvia ni nieve (código 1)', r24.chips.join('|') === 'uv uv-muyalto=UV 9 · muy alto|=24°|=Mar 21°|=15 km/h', r24.chips.join('|'));
    /* a la una, «a la 01:10» (tx, 12-11-2026) */
    prueba('la fuente con su hora («Open-Meteo, a las HH:MM»; a la una, «a la 01:MM»), sin estado (hay datos) y sin geolocalización', /^Open-Meteo, a (las (?!01:)\d\d|la 01):\d\d$/.test(r24.fuente) && r24.estadoOculto && r24.geo === 0, r24.fuente + ' geo ' + r24.geo);
    /* el crédito de Open-Meteo, junto a sus datos (el de la app, tgoCreditoMeteo): con el mar, el del tiempo y la frase de Copernicus */
    const CR_TIEMPO = 'Open-Meteo.com · CC BY 4.0 · DWD · NOAA · ECMWF', CR_COPERNICUS = 'Generated using E.U. Copernicus Marine Service Information';
    const CR_A = 'https://open-meteo.com/|Open-Meteo.com|_blank|noopener,https://creativecommons.org/licenses/by/4.0/|CC BY 4.0|_blank|noopener';
    prueba('el crédito de Open-Meteo junto a sus datos, el de los paneles de la app: con el mar de Costa Adeje, «' + CR_TIEMPO + ' · ' + CR_COPERNICUS + '», con sus tres enlaces (en otra pestaña), sin traducir, en el color de la fuente (no en el blanco de los paneles oscuros)',
      r24.credito === CR_TIEMPO + ' · ' + CR_COPERNICUS && r24.creditoA === CR_A + ',https://marine.copernicus.eu/|' + CR_COPERNICUS + '|_blank|noopener' && r24.creditoSin && r24.creditoColor === r24.fuenteColor, JSON.stringify([r24.credito, r24.creditoA, r24.creditoColor, r24.fuenteColor]));
    const pet = peticiones.filter(u => delModulo(u) && /latitude=28\.078/.test(u));
    prueba('dos peticiones para Costa Adeje, con sus coordenadas, la hora de Canarias y los campos de la app (temperatura, UV, viento, código, día; del mar, temperatura y ola)', pet.length === 2 && pet.some(u => /api\.open-meteo\.com\/v1\/forecast\?latitude=28\.078&longitude=-16\.737&timezone=Atlantic%2FCanary&current=temperature_2m,uv_index,wind_speed_10m,weather_code,is_day&daily=uv_index_max&forecast_days=1$/.test(u))
      && pet.some(u => /marine-api\.open-meteo\.com\/v1\/marine\?latitude=28\.078&longitude=-16\.737&timezone=Atlantic%2FCanary&current=sea_surface_temperature,wave_height$/.test(u)), pet.join(' | '));
    const cache24 = JSON.parse(r24.cache || 'null');
    prueba('lo guardado en tenerife.cuerpo.hoy: la zona, la hora y los datos (temp 24,3; UV 8,6; máx 9,1; viento 15,2; código 1; día; mar 21,4; ola 0,8)', cache24 && cache24.zona === 'adeje' && Date.now() - cache24.t < 60000 && JSON.stringify(cache24.d) === '{"temp":24.3,"uv":8.6,"uvMax":9.1,"viento":15.2,"codigo":1,"dia":true,"mar":21.4,"ola":0.8}', r24.cache);
    /* el consejo: la semana cumplida (el ejemplo con el movimiento: 5 días con fuerza, 215 min) y el sol de la OMS por el UV máximo
       del día (9,1 → 9: evitar el sol del mediodía), con las cuatro horas alrededor del mediodía solar de Costa Adeje en hora
       de Canarias, redondeadas al cuarto de hora hacia fuera: entre 3 h 45 y 4 h 30, y con las 12:45 dentro (el mediodía solar
       a −16,74° cae entre las 12:50 y las 13:23 según el día del año) */
    const horas = r24.consejo.match(/de (\d\d):(\d\d) a (\d\d):(\d\d)\)/), minA = horas && (+horas[1] * 60 + +horas[2]), minB = horas && (+horas[3] * 60 + +horas[4]);
    prueba('el consejo: «Semana cumplida…» y «Con un UV máximo de 9 hoy, la OMS pide evitar el sol del mediodía (aquí, de HH:MM a HH:MM): sombra, camiseta, crema y sombrero.»', /^Semana cumplida: fuerza y movimiento\. Lo que haga hoy es de regalo\. Con un UV máximo de 9 hoy, la OMS pide evitar el sol del mediodía \(aquí, de \d\d:\d\d a \d\d:\d\d\): sombra, camiseta, crema y sombrero\.$/.test(r24.consejo), r24.consejo);
    prueba('…las horas: cuatro alrededor del mediodía solar de la zona (de 3 h 45 a 4 h 30, con las 12:45 dentro, a cuartos de hora)', horas && minB - minA >= 225 && minB - minA <= 270 && minA <= 12 * 60 + 45 && minB >= 12 * 60 + 45 && minA % 15 === 0 && minB % 15 === 0, horas && horas[0]);
    /* la isla */
    prueba('«Cruce la isla»: 33,5 km a pie de todos los tiempos (3 + 9,5 + 21; los 5 a nado no cuentan) de 85,55, dos paradas pasadas (La Esperanza y La Caldera), la siguiente El Portillo a 9,4 km', r24.km === '33,5' && r24.de === 'de 85,55 km' && r24.sig === 'Siguiente parada: El Portillo, a 9,4\u00a0km.' && r24.paradas === 'La Esperanza*,La Caldera*,El Portillo,Guajara,Vilaflor,Arona' && r24.pasadasBarra === 1 && r24.puntos === 5, JSON.stringify([r24.km, r24.de, r24.sig, r24.paradas, r24.pasadasBarra, r24.puntos]));
    prueba('el mapa: un solo dibujo (role img, con su aria-label y los km), el esquema (etiqueta «Esquema», la ruta a puntos), el Teide, el marcador movido y el trazo hecho, y la barra al 39,16 %', r24.svgs === 1 && r24.rol === 'img' && r24.aria === 'Esquema de Tenerife con el GR 131, de La Esperanza a Arona. Lleva 33,5 km.' && r24.esquema && r24.ruta === '0.1 4.6' && r24.teide === 'Teide' && /^translate\(/.test(r24.marca) && r24.hecha > 20 && /^39\.1\d*%$/.test(r24.barra), JSON.stringify([r24.svgs, r24.rol, r24.aria, r24.esquema, r24.ruta, r24.teide, r24.marca, r24.hecha, r24.barra]));
    prueba('el subtítulo y «Las cifras»: los 85,55 km de Tenerife ON, las paradas a los km acumulados de los tramos de Webtenerife y Arona, el final, a 85,55, la costa de los límites municipales del Cabildo (2015, CC BY), OpenStreetMap (ODbL) y que el trazado entre paradas es un esquema', r24.sub === 'El GR 131, de La Esperanza a Arona, con los kilómetros que anote aquí.' && /mide 85,55 km \(Tenerife ON, Cabildo de Tenerife\)/.test(r24.cifras) && /Las paradas están a los kilómetros acumulados de los tramos de Webtenerife \(La Caldera 29,8 · El Portillo 42,9 · Degollada de Guajara 56,0 · Vilaflor 67,3\), y Arona, el final, a 85,55\./.test(r24.cifras) && /la costa sale de los límites municipales del Cabildo de Tenerife \(2015, CC BY\) y las paradas, de OpenStreetMap/.test(r24.cifras) && /OpenStreetMap, ODbL/.test(r24.cifras) && /es un esquema, no el sendero\.$/.test(r24.cifras), r24.cifras);
    prueba('nada pasa del borde', !r24.desborde);

    /* la zona cambia a Teide: una sola petición (sin mar), de noche: el UV máximo del día (7,6 → 8: evitar el sol), 4 °C, 42 km/h y nieve (código 73); se recuerda */
    const antes = peticiones.length;
    await p24.selectOption('#tgc-hoy-zona', 'teide'); await p24.waitForTimeout(600);
    const t24 = await leer24();
    prueba('Teide: una petición más (solo el tiempo, sin mar), chips «UV máx. hoy 8», 4°, 42 km/h y «Nieve» (sin mar ni UV actual: es de noche), y la zona guardada', nuevas(antes).length === 1 && /latitude=28\.22/.test(nuevas(antes)[0]) && t24.chips.join('|') === 'uv=UV máx. hoy 8|=4°|=42 km/h|tiempo=Nieve' && t24.zona === 'teide' && JSON.parse(t24.cache).zona === 'teide', JSON.stringify([nuevas(antes).length, peticiones.length - antes, t24.chips, t24.zona]));
    prueba('…y el consejo mira el entero (7,6 → 8): «evitar el sol del mediodía»', /Con un UV máximo de 8 hoy, la OMS pide evitar el sol del mediodía/.test(t24.consejo), t24.consejo);
    prueba('…y en el Teide, sin mar, el crédito del tiempo solo («' + CR_TIEMPO + '», dos enlaces)', t24.credito === CR_TIEMPO && t24.creditoA === CR_A, JSON.stringify([t24.credito, t24.creditoA]));
    /* otra vez Costa Adeje: dentro de los 30 min no se vuelve a pedir nada; el tiempo sale de la caché */
    await p24.selectOption('#tgc-hoy-zona', 'adeje'); await p24.waitForTimeout(600);
    const antes2 = peticiones.length;
    await p24.evaluate(() => { TG_CUERPO.cerrar(); }); await p24.waitForTimeout(200); await suCuerpo(p24); await p24.waitForTimeout(300);
    const v24 = await leer24();
    prueba('cerrar y abrir dentro de los 30 min: ninguna petición nueva, los chips de la caché', nuevas(antes2).length === 0 && v24.chips.length === 4 && v24.zona === 'adeje', nuevas(antes2).length + ' ' + (peticiones.length - antes2) + ' ' + v24.chips.join('|'));

    /* «Borrar los datos» se lleva también la zona y el tiempo guardados (la política dice que lo borra todo): vuelve Costa Adeje y se pide de nuevo */
    await p24.selectOption('#tgc-hoy-zona', 'teide'); await p24.waitForTimeout(600);
    const antes3 = peticiones.length;
    await p24.evaluate(() => document.getElementById('tgc-borrar').click()); await p24.evaluate(() => document.getElementById('tgc-borrar-si').click()); await p24.waitForTimeout(700);
    const bz = await leer24();
    prueba('«Borrar los datos» borra también tenerife.cuerpo.hoy: vuelve Costa Adeje, se pide otra vez y los chips llegan; 0 km en la isla', bz.cache !== null && JSON.parse(bz.cache).zona === 'adeje' && bz.zona === 'adeje' && nuevas(antes3).length > 0 && bz.chips.length === 4 && bz.km === '0', JSON.stringify([bz.zona, bz.cache && JSON.parse(bz.cache).zona, nuevas(antes3).length, peticiones.length - antes3, bz.chips.length, bz.km]));
    await ejemplo(p24); await conMov24([[0, 'caminar', 35, 3], [3, 'senderismo', 150, 9.5], [5, 'nadar', 30, 5], [12, 'senderismo', 240, 21]]);

    /* los avisos de AEMET: uno naranja de lluvia que cubre el sur (con el polígono de la zona «Este, sur y oeste» de AEMET), otro
       del mismo fenómeno que no debe repetirse, uno amarillo de viento solo en el norte; los de mañana no salen. Con wxDatos
       puesto a mano (el fichero de la app cambia cada día) */
    await p24.evaluate(() => {
      const hoy = new Date(), ini = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate(), 0, 0, 0).toISOString(), fin = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate(), 23, 59, 59).toISOString();
      const man = new Date(hoy.getTime() + 864e5), ini2 = new Date(man.getFullYear(), man.getMonth(), man.getDate(), 0, 0, 0).toISOString(), fin2 = new Date(man.getFullYear(), man.getMonth(), man.getDate(), 23, 59, 59).toISOString();
      const SUR = ['28.27,-16.85 28.31,-16.79 28.27,-16.7 28.21,-16.68 28.2,-16.64 28.25,-16.55 28.28,-16.54 28.31,-16.5 28.35,-16.48 28.39,-16.44 28.34,-16.39 28.34,-16.36 28.31,-16.36 28.2,-16.42 28.14,-16.44 28.08,-16.49 28.03,-16.55 28.03,-16.6 28.0,-16.64 28.0,-16.68 28.01,-16.71 28.05,-16.71 28.05,-16.74 28.09,-16.74 28.11,-16.77 28.21,-16.84 28.27,-16.85'];
      const NORTE = ['28.49,-16.43 28.43,-16.39 28.39,-16.44 28.35,-16.48 28.31,-16.5 28.28,-16.54 28.25,-16.55 28.2,-16.64 28.21,-16.68 28.27,-16.7 28.31,-16.79 28.27,-16.85 28.31,-16.88 28.34,-16.92 28.36,-16.92 28.37,-16.86 28.39,-16.83 28.38,-16.81 28.37,-16.75 28.38,-16.7 28.4,-16.67 28.39,-16.6 28.42,-16.55 28.42,-16.52 28.44,-16.47 28.49,-16.43'];
      window.__wxAntes = wxDatos;
      wxDatos = { avisos: [
        { id: 'a1', nivel: 'naranja', fenomeno: 'PR', inicio: ini, fin: fin, zonas: [{ codigo: '659603', nombre_es: 'Este, sur y oeste de Tenerife', poligonos: SUR }] },
        { id: 'a2', nivel: 'amarillo', fenomeno: 'PR', inicio: ini, fin: fin, zonas: [{ codigo: '659603', nombre_es: 'Este, sur y oeste de Tenerife', poligonos: SUR }] },
        { id: 'a3', nivel: 'amarillo', fenomeno: 'VI', inicio: ini, fin: fin, zonas: [{ codigo: '659601', nombre_es: 'Norte de Tenerife', poligonos: NORTE }] },
        { id: 'a4', nivel: 'rojo', fenomeno: 'TO', inicio: ini2, fin: fin2, zonas: [{ codigo: '659603', nombre_es: 'Este, sur y oeste de Tenerife', poligonos: SUR }] }
      ] };
      TG_CUERPO.repintar();
    });
    await p24.waitForTimeout(200);
    const av24 = await leer24();
    prueba('los avisos de AEMET en Costa Adeje: el naranja de lluvias de hoy («⚠️ Aviso naranja · Lluvias · AEMET» y «De 00:00 a 23:59»), uno solo por fenómeno, sin el de viento del norte ni el rojo de mañana', !av24.avisoOculto && av24.avisos.length === 1 && /^⚠️ Aviso naranja · Lluvias · AEMET 🕐 De 00:00 a 23:59$/.test(av24.avisos[0]) && !!(await p24.$('#tgc-hoy-aviso .tgc-aviso-naranja')), JSON.stringify(av24.avisos));
    await p24.selectOption('#tgc-hoy-zona', 'puerto'); await p24.waitForTimeout(600);
    const av24b = await leer24();
    prueba('en Puerto de la Cruz (norte): el amarillo de vientos, y no el del sur', av24b.avisos.length === 1 && /^⚠️ Aviso amarillo · Vientos · AEMET/.test(av24b.avisos[0]), JSON.stringify(av24b.avisos));
    await p24.evaluate(() => { wxDatos = { avisos: [] }; TG_CUERPO.repintar(); }); await p24.waitForTimeout(100);
    prueba('sin avisos, la línea no está', await p24.evaluate(() => document.getElementById('tgc-hoy-aviso').hidden && !document.querySelectorAll('#tgc-hoy-aviso p').length));
    await p24.evaluate(() => { wxDatos = window.__wxAntes; });
    await p24.selectOption('#tgc-hoy-zona', 'adeje'); await p24.waitForTimeout(600);

    /* el consejo según la semana: sin nada, el primer paso; con fuerza a medias, los días que faltan y los grupos sin anotar (los de su deporte si lo eligió); con la fuerza hecha y pocos minutos, los minutos */
    await p24.evaluate(() => { localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, series: [], mov: [] })); TG_CUERPO.abrir(); }); await p24.waitForTimeout(300);
    const c1 = await leer24();
    prueba('sin nada anotado: «Un buen primer paso…» más el sol; 0 km, La Caldera a 29,8 km, La Esperanza pasada (el inicio), barra al 0 %', /^Un buen primer paso: toque una zona de su cuerpo y anote lo que haga hoy\. Con un UV máximo de 9 hoy/.test(c1.consejo) && c1.km === '0' && c1.sig === 'Siguiente parada: La Caldera, a 29,8\u00a0km.' && c1.paradas.startsWith('La Esperanza*,La Caldera,') && c1.barra === '0%' && c1.aria.endsWith('Lleva 0 km.'), JSON.stringify([c1.consejo, c1.km, c1.sig, c1.barra]));
    await p24.evaluate(() => {
      const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, series: [{ d: ymd(new Date()), g: 'pecho', n: 3, t: 1 }], mov: [], deporte: 'senderismo' })); TG_CUERPO.abrir();
    }); await p24.waitForTimeout(300);
    const c2 = await leer24();
    prueba('un día de fuerza (pecho) y senderismo elegido: «Le falta 1 día de fuerza…» y «Para Senderismo y caminar, aún sin anotar: Cuádriceps, Glúteos y cadera, Pantorrillas y espinillas.» (los grupos prioritarios de su deporte, como los nombra el módulo)', /^Le falta 1 día de fuerza para cerrar la semana\. Para Senderismo y caminar, aún sin anotar: Cuádriceps, Glúteos y cadera, Pantorrillas y espinillas\. Con un UV máximo de 9 hoy/.test(c2.consejo), c2.consejo);
    await p24.evaluate(() => {
      const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const ayer = new Date(); ayer.setDate(ayer.getDate() - 1);
      localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, series: [{ d: ymd(new Date()), g: 'pecho', n: 3, t: 1 }, { d: ymd(ayer), g: 'dorsal', n: 3, t: 2 }], mov: [{ d: ymd(new Date()), tipo: 'caminar', min: 40, km: 3, t: 3 }] })); TG_CUERPO.abrir();
    }); await p24.waitForTimeout(300);
    const c3 = await leer24();
    prueba('dos días de fuerza y 40 min: «Le faltan 110 minutos de movimiento para cerrar la semana.»', /^Le faltan 110 minutos de movimiento para cerrar la semana\. Con un UV máximo de 9 hoy/.test(c3.consejo), c3.consejo);
    /* de 5 a 17 años: 3 días y 420 min */
    await p24.evaluate(() => { localStorage.setItem('tenerife.perfil', JSON.stringify({ nacimiento: new Date().getFullYear() - 15 })); TG_CUERPO.repintar(); }); await p24.waitForTimeout(200);
    const c4 = await leer24();
    prueba('con 15 años: «Le falta 1 día de fuerza…» (la meta es 3)', /^Le falta 1 día de fuerza para cerrar la semana\./.test(c4.consejo), c4.consejo);
    await p24.evaluate(() => { localStorage.removeItem('tenerife.perfil'); TG_CUERPO.repintar(); });

    /* anotar movimiento con km: el marcador avanza animado (1,4 s) hasta los km nuevos; la isla se enseña */
    await conMov24([[0, 'caminar', 35, 3], [3, 'senderismo', 150, 9.5], [12, 'senderismo', 240, 21]]);
    const marcaAntes = await p24.evaluate(() => document.getElementById('tgc-isla-marca').getAttribute('transform'));
    await p24.click('#tgc-mov-btn'); await p24.waitForTimeout(350);
    await p24.click('#tgc-mov-tipos .tgc-tipo[data-tipo="senderismo"]'); await p24.fill('#tgc-mov-km', '5'); await p24.dispatchEvent('#tgc-mov-km', 'change');
    const notaPie = await p24.evaluate(() => document.getElementById('tgc-mov-nota').textContent);
    await p24.click('#tgc-mov-tipos .tgc-tipo[data-tipo="nadar"]'); await p24.waitForTimeout(60);
    const notaNado = await p24.evaluate(() => document.getElementById('tgc-mov-nota').textContent);
    prueba('la nota de la hoja: a pie, «Los kilómetros a pie avanzan su travesía del GR 131.»; a nado (bloques 7 y encima), «Suma minutos y distancia a su semana. Por el agua se rodea la isla, no se cruza: su distancia no cuenta para el GR 131.»', notaPie === 'Los kilómetros a pie avanzan su travesía del GR 131.' && notaNado === 'Suma minutos y distancia a su semana. Por el agua se rodea la isla, no se cruza: su distancia no cuenta para el GR 131.', notaPie + ' | ' + notaNado);
    await p24.click('#tgc-mov-tipos .tgc-tipo[data-tipo="senderismo"]'); await p24.fill('#tgc-mov-km', '5'); await p24.dispatchEvent('#tgc-mov-km', 'change'); await p24.waitForTimeout(60);
    await p24.click('#tgc-mov-guardar'); await p24.waitForTimeout(250);
    const medio = await p24.evaluate(() => ({ marca: document.getElementById('tgc-isla-marca').getAttribute('transform'), km: document.getElementById('tgc-isla-km').textContent }));
    await p24.waitForTimeout(1700);
    const fin24 = await p24.evaluate(() => ({ marca: document.getElementById('tgc-isla-marca').getAttribute('transform'), km: document.getElementById('tgc-isla-km').textContent, sig: document.getElementById('tgc-isla-sig').textContent, barra: document.getElementById('tgc-tramo-hecho').style.width }));
    prueba('anotar 5 km a pie: 38,5 km, El Portillo a 4,4 km, la barra al 45 %, y el marcador se mueve (a los 250 ms ya no está donde estaba; a los 2 s, quieto en los 38,5)', fin24.km === '38,5' && fin24.sig === 'Siguiente parada: El Portillo, a 4,4\u00a0km.' && /^45\.0\d*%$/.test(fin24.barra) && medio.marca !== marcaAntes && fin24.marca !== marcaAntes, JSON.stringify([marcaAntes, medio, fin24]));
    await p24.evaluate(() => { TG_CUERPO.repintar(); }); await p24.waitForTimeout(50);
    prueba('…y al volver a pintar sin anotar, el marcador no se mueve del sitio', await p24.evaluate(m => document.getElementById('tgc-isla-marca').getAttribute('transform') === m, fin24.marca));
    /* la travesía entera */
    await conMov24([[1, 'senderismo', 300, 40], [8, 'senderismo', 300, 30], [20, 'caminar', 200, 16]]);
    const fin24b = await leer24();
    prueba('86 km a pie: «Ha cruzado la isla: de La Esperanza a Arona.» (desde el bloque 7, sin «a pie»: puede contar también la bici), las seis paradas pasadas y la barra al 100 %', fin24b.km === '86' && fin24b.sig === 'Ha cruzado la isla: de La Esperanza a Arona.' && fin24b.paradas.split(',').every(p => /\*$/.test(p)) && fin24b.barra === '100%' && fin24b.pasadasBarra === 5, JSON.stringify([fin24b.km, fin24b.sig, fin24b.paradas, fin24b.barra]));

    /* sin red: con la caché vieja (3 h), los chips de la caché y «de hace 3 h (sin conexión ahora)»; sin caché, «Sin datos…» y el consejo solo con la semana */
    red = false;
    await p24.evaluate(() => { const c = JSON.parse(localStorage.getItem('tenerife.cuerpo.hoy')); c.t = Date.now() - 3 * 36e5; localStorage.setItem('tenerife.cuerpo.hoy', JSON.stringify(c)); });
    await p24.reload({ waitUntil: 'load' }); await abrirApp(p24); await abrirPerfilCuerpo(p24); await suCuerpo(p24); await p24.waitForTimeout(700);
    const sr = await leer24();
    prueba('sin red, con lo guardado hace 3 h: los chips de entonces y «Open-Meteo, de hace 3 h (sin conexión ahora)»; sin estado', sr.chips.length === 4 && sr.fuente === 'Open-Meteo, de hace 3 h (sin conexión ahora)' && sr.estadoOculto, JSON.stringify([sr.chips, sr.fuente, sr.estado]));
    await p24.evaluate(() => { localStorage.removeItem('tenerife.cuerpo.hoy'); });
    await p24.reload({ waitUntil: 'load' }); await abrirApp(p24); await abrirPerfilCuerpo(p24); await suCuerpo(p24); await p24.waitForTimeout(700);
    const sn = await leer24();
    prueba('sin red y sin nada guardado: ningún chip, «Sin datos del tiempo ahora. Compruebe la conexión.», sin fuente ni crédito, y el consejo solo con la semana (sin sol)', sn.chips.length === 0 && sn.estado === 'Sin datos del tiempo ahora. Compruebe la conexión.' && !sn.estadoOculto && sn.fuente === '' && sn.credito === '' && !/OMS/.test(sn.consejo) && sn.consejo.length > 10, JSON.stringify([sn.chips, sn.estado, sn.fuente, sn.consejo]));
    red = true;

    /* el trazado oficial: un fichero válido (recto entre paradas, con los km clavados) quita «Esquema» y dibuja la línea seguida con su fuente en «Las cifras»; uno malo (km que retroceden) se descarta */
    const trazado = (malo) => { const pts = []; for (let i = 0; i < PARADAS.length - 1; i++) { const a = PARADAS[i], b = PARADAS[i + 1]; for (let k = 0; k < 20; k++) { const f = k / 20; pts.push([+(a.lat + (b.lat - a.lat) * f).toFixed(5), +(a.lon + (b.lon - a.lon) * f).toFixed(5), +(a.km + (b.km - a.km) * f).toFixed(2)]); } } pts.push([PARADAS[5].lat, PARADAS[5].lon, 85.55]); if (malo) pts[40][2] = 10; return { fuente: 'PRUEBA (no oficial)', generado: '2026-11-08', puntos: pts }; };
    let bueno = true;
    await p24.route('**/datos/cuerpo/gr131-trazado.json', r => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(trazado(!bueno)) }));
    await p24.reload({ waitUntil: 'load' }); await abrirApp(p24); await abrirPerfilCuerpo(p24); await suCuerpo(p24); await p24.waitForTimeout(700);
    const of24 = await leer24();
    prueba('con el trazado oficial: sin «Esquema», la ruta seguida (sin puntos), 101 vértices, un solo dibujo, y «Las cifras» con su fuente («El trazado del GR 131 del mapa es el oficial: PRUEBA (no oficial).»)', !of24.esquema && of24.ruta === null && of24.svgs === 1 && /El trazado del GR 131 del mapa es el oficial: PRUEBA \(no oficial\)\.$/.test(of24.cifras) && !/es un esquema/.test(of24.cifras)
      && (await p24.evaluate(() => document.querySelector('#tgc-mapa .tgc-isla-ruta').getAttribute('d').split('L').length)) === 101 && of24.paradas === 'La Esperanza*,La Caldera*,El Portillo*,Guajara*,Vilaflor*,Arona*', JSON.stringify([of24.esquema, of24.ruta, of24.svgs, of24.cifras.slice(-90)]));
    bueno = false;
    await p24.reload({ waitUntil: 'load' }); await abrirApp(p24); await abrirPerfilCuerpo(p24); await suCuerpo(p24); await p24.waitForTimeout(700);
    const mal24 = await leer24();
    prueba('un trazado malo (los km retroceden) se descarta: sigue el esquema', mal24.esquema && mal24.ruta === '0.1 4.6' && /es un esquema, no el sendero\.$/.test(mal24.cifras), JSON.stringify([mal24.esquema, mal24.ruta]));
    await p24.unroute('**/datos/cuerpo/gr131-trazado.json');

    /* los once idiomas: nada vacío, nada en castellano fuera del castellano (menos los nombres propios), sin desborde; y la política de privacidad nombra la zona de «Hoy en la isla» */
    await p24.reload({ waitUntil: 'load' }); await abrirApp(p24); await abrirPerfilCuerpo(p24); await suCuerpo(p24); await ejemplo(p24);
    await conMov24([[0, 'caminar', 35, 3], [3, 'senderismo', 150, 9.5], [12, 'senderismo', 240, 21]]);
    await p24.waitForFunction(() => document.querySelectorAll('#tgc-hoy-chips .tgc-hoy-chip').length > 0, null, { timeout: 5000 }).catch(() => {});
    const esTx24 = {};
    for (const l of ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) {
      await idioma(p24, l); await p24.waitForTimeout(100);
      const t = await p24.evaluate(l => {
        const g = id => document.getElementById(id).textContent.trim();
        return { tit: g('tgc-hoy-tit'), zonaL: g('tgc-hoy-zona-l'), chips: [...document.querySelectorAll('#tgc-hoy-chips .tgc-hoy-chip')].map(c => c.textContent.trim()).join(' | '), consejo: g('tgc-hoy-consejo'), fuente: g('tgc-hoy-fuente'),
          islaTit: g('tgc-isla-tit'), sub: g('tgc-isla-sub'), esquema: g('tgc-isla-esquema'), de: g('tgc-isla-de'), sig: g('tgc-isla-sig'), aria: document.querySelector('#tgc-mapa svg').getAttribute('aria-label'), cifras: g('tgc-cifras-isla'),
          zonas: [...document.getElementById('tgc-hoy-zona').options].map(o => o.textContent).join(','), privacidad: UI_TX.ppDatosCuerpoTxt[l], hoyTit: UI_TX.cuerpoHoyTitulo[l],
          desborde: document.getElementById('cuerpo-panel').scrollWidth > document.getElementById('cuerpo-panel').clientWidth, lang: document.getElementById('cuerpo-panel').getAttribute('lang') };
      }, l);
      if (l === 'es') Object.assign(esTx24, t);
      const claves = ['tit', 'zonaL', 'chips', 'consejo', 'fuente', 'islaTit', 'sub', 'esquema', 'de', 'sig', 'aria', 'cifras'];
      const vacias = claves.filter(k => !t[k]), iguales = l === 'es' ? [] : claves.filter(k => t[k] === esTx24[k]);
      prueba(l + ': «Hoy en la isla» y «Cruce la isla» con todos sus textos' + (l === 'es' ? '' : ', en su idioma') + ', las seis zonas con su nombre propio, sin desborde, y la política de privacidad nombra la zona de «' + t.hoyTit + '»',
        !vacias.length && !iguales.length && t.zonas === 'Costa Adeje,El Médano,Los Gigantes,Puerto de la Cruz,Santa Cruz,Teide' && !t.desborde && t.privacidad.indexOf(t.hoyTit) > 0 && /85[.,]55/.test(t.de) && /85[.,]55/.test(t.cifras) && t.lang === (l === 'zht' ? 'zh-Hant' : l === 'zh' ? 'zh-Hans' : l), JSON.stringify({ vacias, iguales, zonas: t.zonas, desborde: t.desborde, priv: t.privacidad.indexOf(t.hoyTit) }));
    }
    await idioma(p24, 'es');
    prueba('bloque 5: sin errores de página', e24.length === 0, e24.join(' | '));
    await c24.close();
  }

  // 25. (8-11-2026, bloque 6) los sellos y la postal. Once sellos que se consiguen una vez y se quedan en el dispositivo
  //     con su fecha (tenerife.cuerpo, sellos): el primer paso, los días de fuerza y los minutos de la semana (por la meta
  //     de la edad: 2 y 150; de 5 a 17 años, 3 y 420), el sol entero, los 12 grupos, 10 km a pie y las cinco paradas del
  //     GR 131. El que se cumple por primera vez se celebra con una tarjeta (diálogo modal, con la pantalla inerte debajo;
  //     varios de golpe, una sola tarjeta con los tres últimos dibujados); con una hoja abierta, la celebración espera a
  //     que se cierre y la hoja del grupo lo dice en una línea; «Seguir», Escape y TG_CUERPO.cerrarFiesta la cierran y el
  //     foco vuelve. «Su postal»: la vista previa (la escena y el personaje), «Crear mi postal» hace una imagen PNG de
  //     1080 × 1350 en un lienzo y la enseña en la tarjeta para guardarla con el dedo, compartirla (Web Share con ficheros,
  //     donde lo haya) o descargarla (tenerife-go-mi-semana.png); de noche, con la banda oscura. «Borrar los datos» se los
  //     lleva. En los once idiomas, con la política de privacidad nombrando los sellos; a 320 px; con el 3D (la foto del
  //     motor en la vista previa y en la postal, y la sonrisa); y con «reducir movimiento», sin rayos
  {
    const fs25 = require('fs'), path25 = require('path'), os25 = require('os');
    const L25 = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
    const MOV25 = [[0, 'caminar', 35, 3], [3, 'senderismo', 150, 9.5], [12, 'senderismo', 240, 21]];   /* 33,5 km a pie: La Caldera pasada, El Portillo a 9,4 */
    const leer25 = (p) => p.evaluate(() => {
      const g = id => document.getElementById(id), f = g('tgc-fiesta'), q = (s, r) => (r || f).querySelector(s), a = document.activeElement;
      const mini = g('tgc-postal-mini');
      return { orden: [...g('tgc-vista-musculos').querySelectorAll(':scope > section')].map(s => s.className.split(' ')[0]).join(' '),
        sellos: [...document.querySelectorAll('#tgc-sellos-lista .tgc-sello')].map(li => ({ id: li.dataset.id, falta: li.classList.contains('falta'), nuevo: li.classList.contains('nuevo'), svg: !!li.querySelector('svg'),
          nom: li.querySelector('.tgc-sello-nom').textContent, cond: li.querySelector('.tgc-sello-cond').textContent, sr: li.querySelector('.tgc-sr').textContent, anillo: [...li.querySelectorAll('textPath')].map(t => t.textContent).join('/') })),
        n: g('tgc-sellos-n').textContent, fiesta: !f.hidden, dentro: f.classList.contains('dentro'), tit: (q('#tgc-fiesta-tit') || {}).textContent, txt: (q('#tgc-fiesta-txt') || {}).textContent,
        botones: [...f.querySelectorAll('#tgc-fiesta-botones button')].map(b => b.textContent + (b.classList.contains('gold') ? '*' : '')), rayos: f.querySelectorAll('.tgc-fiesta-rayos i').length,
        varios: f.querySelectorAll('.tgc-fiesta-varios svg').length, grande: f.querySelectorAll('.tgc-fiesta-tarj > svg').length, dialogo: !!q('.tgc-fiesta-tarj[role="dialog"][aria-modal="true"][aria-labelledby="tgc-fiesta-tit"]'),
        foco: a ? (a.id ? '#' + a.id : a.className.split(' ')[0] + (a.dataset && a.dataset.g ? '[' + a.dataset.g + ']' : '') + (a.closest('#tgc-fiesta') ? ' (fiesta: ' + a.textContent + ')' : '')) : '', inerte: g('tgc').inert && g('tgc-modos').inert,
        hojaSello: g('tgc-hoja-sello').textContent, hojaSelloOculto: g('tgc-hoja-sello').hidden, abierto: TG_CUERPO.abierto(),
        guardado: (JSON.parse(localStorage.getItem('tenerife.cuerpo') || '{}').sellos) || null, hoyTxt: new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date()),
        hoyYmd: (d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'))(new Date()),
        postal: { tit: g('tgc-postal-tit').textContent, p: g('tgc-postal-p').textContent, btn: g('tgc-postal-btn-txt').textContent, desactivado: g('tgc-postal-btn').disabled, miniSvg: mini.querySelectorAll('svg').length, miniImg: mini.querySelectorAll('img').length,
          miniFig: !!mini.querySelector('.tgc-postal-mini-fig'), miniHtml: mini.innerHTML.length, idsRepetidos: [...mini.querySelectorAll('[id]')].filter(e => document.querySelectorAll('#' + CSS.escape(e.id)).length > 1).map(e => e.id) },
        desborde: g('cuerpo-panel').scrollWidth > g('cuerpo-panel').clientWidth };
    });
    /* la tarjeta de la postal: su imagen, sus botones, y unos píxeles de la imagen (la banda de las cifras, abajo) */
    const postal25 = (p) => p.evaluate(() => {
      const im = document.querySelector('#tgc-fiesta img.tgc-postal-img'); if (!im) return null;
      const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
      const px = (X, Y) => [...x.getImageData(X, Y, 1, 1).data].slice(0, 3);
      const colores = new Set(); for (let i = 0; i < 20; i++) colores.add(px(60 + i * 48, 200 + i * 40).join(','));
      return { src: im.src.slice(0, 5), nat: im.naturalWidth + 'x' + im.naturalHeight, alt: im.alt, completa: im.complete, banda: px(540, 1350 - 252 + 20), banda2: px(200, 1350 - 60), cielo: px(540, 40), colores: colores.size,
        tit: document.getElementById('tgc-fiesta-tit').textContent, txt: document.getElementById('tgc-fiesta-txt').textContent, botones: [...document.querySelectorAll('#tgc-fiesta-botones button')].map(b => b.textContent),
        share: !!(navigator.share && navigator.canShare), rayos: document.querySelectorAll('#tgc-fiesta .tgc-fiesta-rayos i').length, rect: (r => ({ l: Math.round(r.left), r: Math.round(r.right), t: Math.round(r.top), b: Math.round(r.bottom) }))(document.querySelector('#tgc-fiesta .tgc-fiesta-tarj').getBoundingClientRect()) };
    });
    const esperarPostal = (p) => p.waitForFunction(() => { const im = document.querySelector('#tgc-fiesta img.tgc-postal-img'); return !document.getElementById('tgc-fiesta').hidden && im && im.complete && im.naturalWidth > 0; }, null, { timeout: 20000 });
    const claro = c => c.every(v => v > 200), oscuro = c => c.every(v => v < 80);

    const c25 = await contexto(b, { fiesta: true, blob: true, contexto: { acceptDownloads: true } });
    /* Sin «Compartir» del sistema (navigator.share y navigator.canShare), como en el Chromium sin cabeza de Linux, que no lo
       tiene: asi cualquier maquina prueba «Guardar la imagen» y la descarga (18 de diciembre de 2026). El Chrome sin cabeza
       del Mac si lo tiene y su hoja no contesta nunca: la prueba no veia la descarga. El camino del iPhone, con
       «Compartir», se prueba mas abajo con uno de prueba. Solo en la prueba: la app no cambia. */
    await c25.addInitScript(() => { try { delete Navigator.prototype.share; delete Navigator.prototype.canShare; } catch (e) {} });
    const p25 = await c25.newPage(), e25 = []; vigilar(p25, e25);
    await abrirApp(p25); await abrirPerfilCuerpo(p25); await suCuerpo(p25);
    await vacio(p25); await p25.waitForTimeout(200);
    const v25 = await leer25(p25);
    prueba('en «Músculos», tras los 12 grupos, «Sus sellos» y «Su postal»', /tgc-grupos tgc-sellos tgc-postal$/.test(v25.orden), v25.orden);
    prueba('sin nada anotado: los 11 sellos pendientes («0 de 11»), cada uno con su dibujo, su nombre, su condición y «Pendiente.» para el lector de pantalla; nada guardado, ninguna celebración',
      v25.sellos.length === 11 && v25.sellos.every(s => s.falta && !s.nuevo && s.svg && s.nom && s.cond && s.sr === 'Pendiente.' && s.anillo === '') && v25.n === '0 de 11' && !v25.fiesta && v25.guardado === null, JSON.stringify([v25.n, v25.fiesta, v25.guardado, v25.sellos.map(s => s.sr)]));
    prueba('los nombres y las condiciones: Primer paso (Su primera anotación), 2 días de fuerza (En 7 días), 150 minutos (De movimiento en 7 días), Sol entero (Fuerza y movimiento), Doce de doce (Los 12 grupos en 7 días), 10 km de travesía (Camino del GR 131; «a pie» hasta el bloque 7) y las cinco paradas del GR 131 con su km (29,8 · 42,9 · 56,0 · 67,3 · 85,55)',
      v25.sellos.map(s => s.id + ':' + s.nom + '/' + s.cond).join('|') === 'primer:Primer paso/Su primera anotación|fuerza:2 días de fuerza/En 7 días|mov:150 minutos/De movimiento en 7 días|sol:Sol entero/Fuerza y movimiento|doce:Doce de doce/Los 12 grupos en 7 días|km10:10 km de travesía/Camino del GR 131|e1:La Caldera/GR 131 · km 29,8|e2:El Portillo/GR 131 · km 42,9|e3:Guajara/GR 131 · km 56,0|e4:Vilaflor/GR 131 · km 67,3|e5:Arona/GR 131 · km 85,55',
      v25.sellos.map(s => s.id + ':' + s.nom + '/' + s.cond).join('|'));
    prueba('«Su postal»: el título, el texto, «Crear mi postal» y la vista previa (la escena y el personaje dibujados, sin ids repetidos en la página)', v25.postal.tit === 'Su postal' && v25.postal.p === 'Su semana en una imagen, para guardarla o enviarla.' && v25.postal.btn === 'Crear mi postal' && !v25.postal.desactivado
      && v25.postal.miniSvg >= 2 && v25.postal.miniFig && v25.postal.miniImg === 0 && v25.postal.idsRepetidos.length === 0, JSON.stringify(v25.postal));
    prueba('nada pasa del borde', !v25.desborde);

    /* el ejemplo con 33,5 km a pie: seis sellos de golpe, con el foco puesto antes en el botón del tema (ahí tiene que volver) */
    await p25.focus('#tgc-tema');
    await ejemplo(p25, { mov: MOV25 }); await p25.waitForTimeout(500);
    const s1 = await leer25(p25);
    prueba('el ejemplo con 33,5 km a pie: seis sellos de golpe (Primer paso, 2 días de fuerza, 150 minutos, Sol entero, 10 km a pie y La Caldera), guardados con la fecha de hoy, marcados «nuevo», «6 de 11»; «Doce de doce» (11 grupos en 7 días) y las otras paradas, pendientes',
      s1.sellos.filter(s => !s.falta).map(s => s.id).join() === 'primer,fuerza,mov,sol,km10,e1' && s1.sellos.filter(s => !s.falta).every(s => s.nuevo && s.sr === 'Conseguido el ' + s1.hoyTxt + '.' && s.anillo === 'TENERIFE GO/' + s1.hoyTxt.toUpperCase()) && s1.sellos.filter(s => s.falta).every(s => !s.nuevo)
      && s1.n === '6 de 11' && s1.guardado && Object.keys(s1.guardado).sort().join() === 'e1,fuerza,km10,mov,primer,sol' && Object.values(s1.guardado).every(f => f === s1.hoyYmd), JSON.stringify([s1.n, s1.guardado, s1.sellos.filter(s => !s.falta).map(s => s.sr + ' ' + s.anillo)]));
    prueba('la celebración: una tarjeta (diálogo modal con su título) con los tres últimos sellos dibujados, «6 sellos nuevos», la lista y la frase del último («… La Caldera. Etapa 1 del GR 131 cumplida. Lleva 33,5 km de travesía.»), 14 rayos, un solo botón «Seguir» (de oro) con el foco, y la pantalla inerte debajo',
      s1.fiesta && s1.dentro && s1.dialogo && s1.varios === 3 && s1.grande === 0 && s1.tit === '6 sellos nuevos' && s1.txt === 'Primer paso, 2 días de fuerza, 150 minutos, Sol entero, 10 km de travesía, La Caldera. Etapa 1 del GR 131 cumplida. Lleva 33,5\u00a0km de travesía.' && s1.rayos === 14 && s1.botones.join() === 'Seguir*' && /fiesta: Seguir/.test(s1.foco) && s1.inerte,
      JSON.stringify([s1.fiesta, s1.dentro, s1.dialogo, s1.varios, s1.grande, s1.tit, s1.txt, s1.rayos, s1.botones, s1.foco, s1.inerte]));
    await p25.click('#tgc-fiesta-botones button'); await p25.waitForTimeout(500);
    const s2 = await leer25(p25);
    prueba('«Seguir» cierra la tarjeta: nada inerte, el foco vuelve al botón del tema, la pantalla sigue abierta y los sellos se quedan', !s2.fiesta && !s2.inerte && s2.foco === '#tgc-tema' && s2.abierto && s2.n === '6 de 11', JSON.stringify([s2.fiesta, s2.inerte, s2.foco, s2.abierto, s2.n]));

    /* al volver a abrir la app, siguen; y aunque pase la semana (todo lo anotado hace 10 días más), siguen con su fecha */
    await p25.reload({ waitUntil: 'load' }); await abrirApp(p25); await abrirPerfilCuerpo(p25); await suCuerpo(p25); await p25.waitForTimeout(400);
    const s3 = await leer25(p25);
    prueba('al volver a abrir la app: los seis sellos siguen, con «Conseguido el <hoy>.», sin la marca de nuevo y sin celebración (ya se celebraron)', s3.n === '6 de 11' && !s3.fiesta && s3.sellos.filter(s => !s.falta).length === 6 && s3.sellos.every(s => !s.nuevo) && s3.sellos.filter(s => !s.falta).every(s => s.sr === 'Conseguido el ' + s3.hoyTxt + '.'), JSON.stringify([s3.n, s3.fiesta, s3.sellos.map(s => s.sr)]));
    await p25.evaluate(() => {
      const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const atras = s => { const p = s.split('-').map(Number), d = new Date(p[0], p[1] - 1, p[2]); d.setDate(d.getDate() - 10); return ymd(d); };
      const g = JSON.parse(localStorage.getItem('tenerife.cuerpo')); g.series.forEach(s => { s.d = atras(s.d); }); g.mov.forEach(m => { m.d = atras(m.d); }); localStorage.setItem('tenerife.cuerpo', JSON.stringify(g)); TG_CUERPO.abrir();
    }); await p25.waitForTimeout(400);
    const s4 = await leer25(p25);
    const semana4 = await p25.evaluate(() => document.querySelectorAll('#tgc-cielo .tgc-rayo.on, #tgc-cielo .tgc-rayo.encendido').length + ' rayos encendidos; ' + document.querySelectorAll('#tgc-lista .tgc-fila.con').length + ' grupos con series');
    prueba('pasada la semana (todo lo anotado, 10 días más atrás): la semana en cero (ningún grupo con series en 7 días) y los seis sellos siguen con su fecha, sin celebración', s4.n === '6 de 11' && !s4.fiesta && /; 0 grupos/.test(semana4) && s4.sellos.filter(s => !s.falta).every(s => s.sr === 'Conseguido el ' + s4.hoyTxt + '.'), JSON.stringify([s4.n, s4.fiesta, semana4]));
    /* de 5 a 17 años: los sellos de la semana se llaman por la meta de su edad */
    await p25.evaluate(() => { localStorage.setItem('tenerife.perfil', JSON.stringify({ nacimiento: new Date().getFullYear() - 15 })); TG_CUERPO.repintar(); }); await p25.waitForTimeout(200);
    const s5 = await leer25(p25);
    prueba('con 15 años (perfil con el año de nacimiento): «3 días de fuerza» y «420 minutos» (las metas de la OMS para su edad); el que ya tenía sigue conseguido', s5.sellos[1].nom === '3 días de fuerza' && s5.sellos[2].nom === '420 minutos' && !s5.sellos[1].falta && !s5.sellos[2].falta && s5.n === '6 de 11', JSON.stringify([s5.sellos[1], s5.sellos[2], s5.n]));
    await p25.evaluate(() => { localStorage.removeItem('tenerife.perfil'); TG_CUERPO.repintar(); }); await p25.waitForTimeout(100);

    /* con una hoja abierta, la celebración espera: el ejemplo de hoy (11 grupos en 7 días), la hoja de los antebrazos (el que falta) y «+ 1 serie» */
    await ejemplo(p25, { mov: MOV25, sellos: s1.guardado }); await p25.waitForTimeout(300);
    await p25.click('#tgc-lista .tgc-fila[data-g="antebrazo"]'); await p25.waitForTimeout(450);
    const h0 = await leer25(p25);
    await p25.click('#tgc-guardar'); await p25.waitForTimeout(400);
    const h1 = await leer25(p25);
    prueba('con la hoja de un grupo abierta, «+ 1 serie» completa los 12 grupos: el sello se guarda y se pinta («7 de 11»), la hoja dice «Sello nuevo: Doce de doce» y la tarjeta espera (no se planta encima de la hoja)',
      h0.hojaSelloOculto && !h1.fiesta && h1.n === '7 de 11' && !h1.hojaSelloOculto && h1.hojaSello === 'Sello nuevo: Doce de doce' && h1.guardado && h1.guardado.doce === Object.values(h1.guardado)[0] && h1.sellos[4].id === 'doce' && !h1.sellos[4].falta, JSON.stringify([h0.hojaSelloOculto, h1.fiesta, h1.n, h1.hojaSello, h1.hojaSelloOculto]));
    await p25.keyboard.press('Escape'); await p25.waitForTimeout(500);
    const h2 = await leer25(p25);
    prueba('al cerrar la hoja (Escape): la tarjeta de «Doce de doce» con su sello grande, «Ha trabajado los 12 grupos musculares en 7 días.» y «Seguir»; la línea de la hoja se vacía', h2.fiesta && h2.grande === 1 && h2.varios === 0 && h2.tit === 'Doce de doce' && h2.txt === 'Ha trabajado los 12 grupos musculares en 7 días.' && h2.botones.join() === 'Seguir*' && h2.inerte && h2.hojaSelloOculto && h2.hojaSello === '',
      JSON.stringify([h2.fiesta, h2.grande, h2.varios, h2.tit, h2.txt, h2.botones, h2.inerte, h2.hojaSello, h2.hojaSelloOculto]));
    await p25.click('#tgc-fiesta-botones button'); await p25.waitForTimeout(500);
    const h3 = await leer25(p25);
    /* el foco: la rejilla se volvió a pintar con la serie, así que el botón del grupo de antes de la hoja ya no existe y la tarjeta se abrió sin nada enfocado; al cerrarla, el foco va a la flecha de la cabecera */
    prueba('«Seguir»: nada inerte y el foco en la flecha de la cabecera (el botón del grupo de antes de la hoja se volvió a pintar con la serie: ya no existe)', !h3.fiesta && !h3.inerte && h3.foco === '#tgc-back', h3.foco);

    /* «Anotar movimiento» con km que cruzan una parada: la tarjeta de la parada en cuanto se cierra la hoja; Escape la cierra */
    await p25.click('#tgc-mov-btn'); await p25.waitForTimeout(400);
    await p25.click('#tgc-mov-tipos .tgc-tipo[data-tipo="senderismo"]'); await p25.fill('#tgc-mov-km', '10'); await p25.dispatchEvent('#tgc-mov-km', 'change'); await p25.waitForTimeout(80);
    await p25.click('#tgc-mov-guardar'); await p25.waitForTimeout(900);
    const m1 = await leer25(p25);
    prueba('anotar 10 km a pie (33,5 → 43,5, pasado El Portillo, 42,9): la tarjeta «El Portillo» con «Etapa 2 del GR 131 cumplida. Lleva 43,5 km de travesía.», «8 de 11»', m1.fiesta && m1.grande === 1 && m1.tit === 'El Portillo' && m1.txt === 'Etapa 2 del GR 131 cumplida. Lleva 43,5\u00a0km de travesía.' && m1.n === '8 de 11' && m1.inerte, JSON.stringify([m1.fiesta, m1.tit, m1.txt, m1.n]));
    await p25.keyboard.press('Escape'); await p25.waitForTimeout(500);
    const m2 = await leer25(p25);
    prueba('Escape cierra solo la tarjeta: la pantalla sigue abierta, nada inerte, el foco en «Anotar movimiento»', !m2.fiesta && m2.abierto && !m2.inerte && m2.foco === '#tgc-mov-btn', JSON.stringify([m2.fiesta, m2.abierto, m2.inerte, m2.foco]));
    /* TG_CUERPO.cerrarFiesta, para quien ponga la pantalla desde fuera: una tarjeta puesta a mano, y cerrada */
    await ejemplo(p25, { mov: MOV25.concat([[1, 'senderismo', 200, 14]]), sellos: Object.assign({}, h1.guardado, { e2: null }) }); await p25.waitForTimeout(500);
    const m3 = await leer25(p25);
    await p25.evaluate(() => TG_CUERPO.cerrarFiesta()); await p25.waitForTimeout(400);
    const m4 = await leer25(p25);
    prueba('un sello guardado mal (fecha nula) se descarta al leer y se vuelve a conseguir (la tarjeta de «El Portillo» otra vez); TG_CUERPO.cerrarFiesta() la cierra', m3.fiesta && m3.tit === 'El Portillo' && !m4.fiesta && !m4.inerte && m4.n === '8 de 11', JSON.stringify([m3.fiesta, m3.tit, m4.fiesta, m4.n]));

    /* la postal: el botón se apaga mientras se prepara, la tarjeta con la imagen (1080 × 1350), «Guardar la imagen» (sin Web Share aquí) la descarga y la tarjeta sigue; «Cerrar» */
    await p25.evaluate(() => { const r = document.getElementById('tgc-postal'); document.getElementById('cuerpo-panel').scrollTop = r.offsetTop - 72;
      window.__btnTx = []; new MutationObserver(() => { const t = document.getElementById('tgc-postal-btn-txt').textContent + (document.getElementById('tgc-postal-btn').disabled ? ' (apagado)' : ''); if (window.__btnTx[window.__btnTx.length - 1] !== t) window.__btnTx.push(t); })
        .observe(document.getElementById('tgc-postal-btn'), { subtree: true, childList: true, characterData: true, attributes: true }); });
    await p25.waitForTimeout(200);
    const [descarga] = await Promise.all([p25.waitForEvent('download', { timeout: 15000 }).catch(() => null), (async () => {
      await p25.click('#tgc-postal-btn'); await esperarPostal(p25); await p25.waitForTimeout(300);
      const po = await postal25(p25), btnTx = await p25.evaluate(() => window.__btnTx), po2 = await leer25(p25);
      prueba('«Crear mi postal»: el botón pasa a «Preparando…» (apagado) y vuelve; la tarjeta con la imagen (blob, 1080 × 1350, con su alt), «Su postal», «Mantenga el dedo sobre la imagen para guardarla.», sin rayos, y los botones «Guardar la imagen» (sin Web Share con ficheros en este navegador; con él, «Compartir») y «Cerrar»',
        btnTx.join('|') === 'Preparando… (apagado)|Crear mi postal' && po && po.src === 'blob:' && po.nat === '1080x1350' && po.completa && po.alt === 'Postal: su personaje ante el Teide, con sus días de fuerza, sus minutos y sus kilómetros.' && po.tit === 'Su postal' && po.txt === 'Mantenga el dedo sobre la imagen para guardarla.' && po.rayos === 0
        && po.botones.join('|') === (po.share ? 'Compartir' : 'Guardar la imagen') + '|Cerrar' && po2.botones[0].endsWith('*') && po2.inerte && po2.dialogo, JSON.stringify([btnTx, po && [po.src, po.nat, po.alt, po.tit, po.txt, po.rayos, po.botones, po.share], po2.botones]));
      prueba('la imagen de día: la banda de las cifras clara, el cielo pintado y muchos colores (no un lienzo vacío)', po && claro(po.banda) && claro(po.banda2) && !oscuro(po.cielo) && !claro(po.cielo) && po.colores >= 8, JSON.stringify(po && [po.banda, po.banda2, po.cielo, po.colores]));
      await p25.click('#tgc-fiesta-botones button:first-child'); await p25.waitForTimeout(600);
    })()]);
    let png25 = null;
    if (descarga) { const ruta = path25.join(os25.tmpdir(), 'tgc-postal-' + process.pid + '.png'); await descarga.saveAs(ruta); png25 = fs25.readFileSync(ruta); fs25.unlinkSync(ruta); }
    const pd = await leer25(p25);
    prueba('«Guardar la imagen» descarga tenerife-go-mi-semana.png (un PNG de 1080 × 1350, de más de 100 kB) y la tarjeta sigue abierta', !!descarga && descarga.suggestedFilename() === 'tenerife-go-mi-semana.png' && png25 && png25.length > 100000 && png25.slice(0, 8).toString('hex') === '89504e470d0a1a0a' && png25.readUInt32BE(16) === 1080 && png25.readUInt32BE(20) === 1350 && pd.fiesta,
      JSON.stringify([!!descarga, descarga && descarga.suggestedFilename(), png25 && png25.length, pd.fiesta]));
    await p25.click('#tgc-fiesta-botones button:last-child'); await p25.waitForTimeout(500);
    const pc = await leer25(p25);
    prueba('«Cerrar» cierra la tarjeta de la postal: nada inerte y el foco de vuelta en «Crear mi postal»', !pc.fiesta && !pc.inerte && pc.foco === '#tgc-postal-btn', JSON.stringify([pc.fiesta, pc.inerte, pc.foco]));
    /* con «Compartir» del sistema (18 de diciembre de 2026): el iPhone lo tiene (Web Share con ficheros) y el Chromium de
       Linux de las pruebas no, asi que ese camino no lo probaba nadie. Se pone uno de prueba que apunta lo que recibe y
       contesta como el del sistema: compartido, cancelado (AbortError: no se descarga nada) o con otro error (entonces
       se descarga). El boton dice «Compartir», manda un fichero, la postal (PNG, de mas de 100 kB) con su nombre y el
       lema, y la tarjeta sigue abierta. */
    await p25.evaluate(() => {
      window.__comp = []; window.__compResp = 'bien';
      Object.defineProperty(navigator, 'canShare', { configurable: true, value: d => !!(d && Array.isArray(d.files) && d.files.length && d.files.every(f => f instanceof File)) });
      Object.defineProperty(navigator, 'share', { configurable: true, value: d => {
        const f = d.files[0]; window.__comp.push({ n: d.files.length, nombre: f.name, tipo: f.type, bytes: f.size, titulo: d.title });
        return window.__compResp === 'bien' ? Promise.resolve() : Promise.reject(new DOMException('prueba', window.__compResp)); } });
    });
    const lema25 = await p25.evaluate(() => UI_TX.cuerpoPostalLema.es), comp25 = [];
    for (const resp of ['bien', 'AbortError', 'NotAllowedError']) {
      await p25.evaluate(r => { window.__compResp = r; }, resp);
      await p25.click('#tgc-postal-btn'); await esperarPostal(p25); await p25.waitForTimeout(300);
      const ps = await postal25(p25);
      const [d] = await Promise.all([p25.waitForEvent('download', { timeout: resp === 'NotAllowedError' ? 15000 : 2500 }).catch(() => null), p25.click('#tgc-fiesta-botones button:first-child')]);
      await p25.waitForTimeout(300);
      comp25.push({ resp, botones: ps && ps.botones, share: ps && ps.share, comp: await p25.evaluate(() => window.__comp.slice(-1)[0] || null), descarga: d && d.suggestedFilename(), fiesta: (await leer25(p25)).fiesta, n: await p25.evaluate(() => window.__comp.length) });
      await p25.click('#tgc-fiesta-botones button:last-child'); await p25.waitForTimeout(400);
    }
    prueba('con «Compartir» del sistema (el del iPhone; aquí, uno de prueba): el botón dice «Compartir» y manda un fichero, tenerife-go-mi-semana.png (image/png, más de 100 kB), con el lema de la postal; compartida o cancelada, no se descarga nada; con otro error, se descarga; y la tarjeta sigue abierta',
      comp25.length === 3 && comp25.every((x, i) => x.share && x.botones && x.botones[0] === 'Compartir' && x.fiesta && x.n === i + 1 && x.comp && x.comp.n === 1 && x.comp.nombre === 'tenerife-go-mi-semana.png' && x.comp.tipo === 'image/png' && x.comp.bytes > 100000 && x.comp.titulo === lema25)
      && comp25[0].descarga === null && comp25[1].descarga === null && comp25[2].descarga === 'tenerife-go-mi-semana.png', JSON.stringify(comp25));
    await p25.evaluate(() => { delete navigator.share; delete navigator.canShare; });
    /* de noche: la vista previa se vuelve a pintar y la postal lleva la banda oscura */
    await p25.click('#tgc-tema'); await p25.waitForTimeout(500);
    const pn0 = await leer25(p25);
    await p25.click('#tgc-postal-btn'); await esperarPostal(p25); await p25.waitForTimeout(300);
    const pn = await postal25(p25);
    prueba('con el tema Noche: la vista previa se vuelve a pintar (otra escena) y la postal lleva la banda oscura, con la imagen igual de grande', pn0.postal.miniHtml !== pc.postal.miniHtml && pn && pn.nat === '1080x1350' && oscuro(pn.banda) && oscuro(pn.banda2) && pn.colores >= 8, JSON.stringify([pn0.postal.miniHtml, pc.postal.miniHtml, pn && [pn.banda, pn.banda2, pn.colores]]));
    await p25.click('#tgc-fiesta-botones button:last-child'); await p25.waitForTimeout(400);
    await p25.click('#tgc-tema'); await p25.waitForTimeout(400);

    /* los once idiomas: las dos secciones, los once sellos (los seis de la semana con nombre y condición en su idioma; las paradas, nombre propio y «GR 131 · km» con
       el número de su idioma), «8 de 11», la fecha del borde en su idioma, las 42 filas nuevas con sus plurales (pl 3, zh y zht 1, el resto 2), sin desborde, y la
       política de privacidad nombrando los sellos */
    const esTx25 = {}, SELLO_PRIV = { es: 'sellos', en: 'stamps', fr: 'tampons', de: 'Stempel', it: 'timbri', nl: 'stempels', zh: '印章', zht: '印章', bg: 'печати', pl: 'pieczątki', ro: 'ștampilele' };
    for (const l of L25) {
      await idioma(p25, l); await p25.waitForTimeout(120);
      const t = await p25.evaluate(l => {
        const g = id => document.getElementById(id).textContent.trim();
        const filas = Object.keys(UI_TX).filter(k => /^cuerpo(Sello|Sellos|Postal|Seguir|Compartir|GuardarImagen|CerrarB)/.test(k));
        return { tit: g('tgc-sellos-tit'), sub: g('tgc-sellos-sub'), n: g('tgc-sellos-n'), pTit: g('tgc-postal-tit'), pTxt: g('tgc-postal-p'), pBtn: g('tgc-postal-btn-txt'),
          sellos: [...document.querySelectorAll('#tgc-sellos-lista .tgc-sello')].map(li => ({ id: li.dataset.id, falta: li.classList.contains('falta'), nom: li.querySelector('.tgc-sello-nom').textContent, cond: li.querySelector('.tgc-sello-cond').textContent, sr: li.querySelector('.tgc-sr').textContent, anillo: [...li.querySelectorAll('textPath')].map(x => x.textContent) })),
          filas: filas.length, vacias: filas.filter(k => !UI_TX[k][l]), plurales: ['cuerpoSelloN_fuerza', 'cuerpoSelloN_mov', 'cuerpoSellosNuevos', 'cuerpoSelloT_fuerza', 'cuerpoPostalLDias'].map(k => UI_TX[k][l].split('|').length).join(''),
          pendiente: UI_TX.cuerpoSelloPendiente[l], privacidad: UI_TX.ppDatosCuerpoTxt[l], desborde: document.getElementById('cuerpo-panel').scrollWidth > document.getElementById('cuerpo-panel').clientWidth, lang: document.getElementById('cuerpo-panel').getAttribute('lang') };
      }, l);
      if (l === 'es') Object.assign(esTx25, t);
      const semana = t.sellos.slice(0, 6), paradas = t.sellos.slice(6), vacias = [...(['tit', 'sub', 'n', 'pTit', 'pTxt', 'pBtn'].filter(k => !t[k])), ...t.sellos.filter(s => !s.nom || !s.cond || !s.sr).map(s => s.id)];
      const iguales = l === 'es' ? [] : [...(['tit', 'sub', 'pTit', 'pTxt', 'pBtn'].filter(k => t[k] === esTx25[k])), ...semana.filter((s, i) => s.nom === esTx25.sellos[i].nom || s.cond === esTx25.sellos[i].cond).map(s => s.id)];
      const km = { e1: '29', e2: '42', e3: '56', e4: '67', e5: '85' };
      prueba(l + ': «' + t.tit + '» y «' + t.pTit + '» con todos sus textos' + (l === 'es' ? '' : ', en su idioma') + ', «' + t.n + '», los sellos de la semana nombrados en su idioma, las paradas con «GR 131» y su km, la fecha del borde, las 42 filas nuevas con sus plurales, sin desborde, y la política de privacidad con «' + SELLO_PRIV[l] + '»',
        !vacias.length && !iguales.length && /8/.test(t.n) && /11/.test(t.n) && paradas.every(s => /GR 131/.test(s.cond) && s.cond.indexOf(km[s.id]) >= 0) && t.sellos.filter(s => !s.falta).every(s => s.anillo.length === 2 && s.anillo[0] === 'TENERIFE GO' && s.anillo[1].length >= 6 && s.sr !== t.pendiente && s.sr.length > 8)
        && t.sellos.filter(s => s.falta).every(s => s.sr === t.pendiente && !s.anillo.length) && t.filas === 42 && !t.vacias.length && t.plurales === (l === 'pl' || l === 'ro' ? '33333' : /^zh/.test(l) ? '11111' : '22222') && !t.desborde && t.privacidad.indexOf(SELLO_PRIV[l]) > 0 && t.lang === (l === 'zht' ? 'zh-Hant' : l === 'zh' ? 'zh-Hans' : l),
        JSON.stringify({ vacias, iguales, n: t.n, filas: t.filas, vaciasTx: t.vacias, plurales: t.plurales, desborde: t.desborde, priv: t.privacidad.indexOf(SELLO_PRIV[l]), anillo: t.sellos[0].anillo, paradas: paradas.map(s => s.cond) }));
    }
    await idioma(p25, 'es');

    /* «Borrar los datos» se lleva los sellos */
    await p25.evaluate(() => document.getElementById('tgc-borrar').click()); await p25.evaluate(() => document.getElementById('tgc-borrar-si').click()); await p25.waitForTimeout(600);
    const bz25 = await leer25(p25);
    prueba('«Borrar los datos»: los sellos fuera (ninguno guardado, «0 de 11», todos pendientes) y sin celebración', bz25.guardado === null && bz25.n === '0 de 11' && bz25.sellos.every(s => s.falta) && !bz25.fiesta, JSON.stringify([bz25.guardado, bz25.n, bz25.fiesta]));
    prueba('bloque 6: sin errores de página', e25.length === 0, e25.join(' | '));
    await c25.close();

    /* a 320 px: la tarjeta de la celebración y la de la postal caben, y nada pasa del borde */
    const c25b = await contexto(b, { fiesta: true, blob: true, contexto: { viewport: { width: 320, height: 568 } } }), p25b = await c25b.newPage(), e25b = []; vigilar(p25b, e25b);
    await abrirApp(p25b); await abrirPerfilCuerpo(p25b); await suCuerpo(p25b);
    await ejemplo(p25b, { mov: MOV25 }); await p25b.waitForTimeout(500);
    const e320 = await p25b.evaluate(() => { const r = document.querySelector('#tgc-fiesta .tgc-fiesta-tarj').getBoundingClientRect(), p = document.getElementById('cuerpo-panel');
      return { fiesta: !document.getElementById('tgc-fiesta').hidden, l: Math.round(r.left), r: Math.round(r.right), t: Math.round(r.top), b: Math.round(r.bottom), desborde: p.scrollWidth > p.clientWidth, tit: document.getElementById('tgc-fiesta-tit').textContent }; });
    prueba('a 320 × 568: la tarjeta de los seis sellos cabe en la pantalla (sus 24 px de margen a cada lado, arriba y abajo dentro de 568) y nada pasa del borde', e320.fiesta && e320.l >= 16 && e320.r <= 304 && e320.t >= 0 && e320.b <= 568 && !e320.desborde && e320.tit === '6 sellos nuevos', JSON.stringify(e320));
    await p25b.click('#tgc-fiesta-botones button'); await p25b.waitForTimeout(400);
    await p25b.evaluate(() => { const r = document.getElementById('tgc-postal'); document.getElementById('cuerpo-panel').scrollTop = r.offsetTop - 72; }); await p25b.waitForTimeout(200);
    const p320 = await p25b.evaluate(() => { const b = document.getElementById('tgc-postal-btn').getBoundingClientRect(), m = document.getElementById('tgc-postal-mini'), s = document.getElementById('tgc-sellos-lista'), p = document.getElementById('cuerpo-panel');
      return { btnDentro: b.left >= 0 && b.right <= 320, btnAlto: Math.round(b.height), mini: m.offsetWidth + 'x' + m.offsetHeight, sellosDeslizan: s.scrollWidth > s.clientWidth, primero: Math.round(s.firstElementChild.getBoundingClientRect().left - document.getElementById('tgc-sellos-tit').getBoundingClientRect().left), desborde: p.scrollWidth > p.clientWidth }; });
    await p25b.click('#tgc-postal-btn'); await esperarPostal(p25b); await p25b.waitForTimeout(300);
    const pp320 = await postal25(p25b);
    prueba('a 320: «Crear mi postal» cabe (44 px de alto o más), la vista previa a 80 × 100, los sellos se deslizan en su tira sin ensanchar la página, el primero empieza debajo de su título, y la tarjeta de la postal cabe entera', p320.btnDentro && p320.btnAlto >= 44 && p320.mini === '80x100' && p320.sellosDeslizan && Math.abs(p320.primero) < 2 && !p320.desborde && pp320 && pp320.nat === '1080x1350' && pp320.rect.l >= 16 && pp320.rect.r <= 304 && pp320.rect.t >= 0 && pp320.rect.b <= 568, JSON.stringify([p320, pp320 && pp320.rect]));
    prueba('a 320: sin errores de página', e25b.length === 0, e25b.join(' | '));
    await c25b.close();

    /* con «reducir movimiento»: la tarjeta sin rayos y sin la animación del sello */
    const c25r = await contexto(b, { fiesta: true, contexto: { reducedMotion: 'reduce' } }), p25r = await c25r.newPage(), e25r = []; vigilar(p25r, e25r);
    await abrirApp(p25r); await abrirPerfilCuerpo(p25r); await suCuerpo(p25r);
    await ejemplo(p25r, { mov: MOV25 }); await p25r.waitForTimeout(400);
    const rm = await leer25(p25r);
    const anim = await p25r.evaluate(() => [document.querySelector('#tgc-sellos-lista .tgc-sello.nuevo svg'), document.querySelector('#tgc-fiesta .tgc-fiesta-varios svg')].map(e => getComputedStyle(e).animationDuration + ' ' + getComputedStyle(e).transitionDuration));
    prueba('con «reducir movimiento»: la tarjeta sale igual, sin rayos, y las animaciones del sello nuevo y de los sellos de la tarjeta duran 0,01 ms (la regla general de la pantalla)', rm.fiesta && rm.tit === '6 sellos nuevos' && rm.rayos === 0 && anim.every(a => a.split(' ').every(v => parseFloat(v) < 0.001)), JSON.stringify([rm.fiesta, rm.tit, rm.rayos, anim]));
    prueba('con «reducir movimiento»: sin errores de página', e25r.length === 0, e25r.join(' | '));
    await c25r.close();

    /* con el 3D encendido: la vista previa y la postal llevan la foto del motor, y la celebración le saca una sonrisa */
    const c25t = await contexto(b, { fiesta: true, blob: true, tresD: true }), p25t = await c25t.newPage(), e25t = []; vigilar(p25t, e25t);
    await abrirApp(p25t); await abrirPerfilCuerpo(p25t); await suCuerpo(p25t);
    const activo25 = await p25t.waitForFunction(() => ['activo', 'reserva'].includes(TG_CUERPO.tresD().estado), null, { timeout: 60000 }).then(() => true).catch(() => false);
    await p25t.waitForTimeout(700);
    const est25 = await p25t.evaluate(() => TG_CUERPO.tresD().estado);
    await ejemplo(p25t, { mov: MOV25 }); await p25t.waitForTimeout(600);
    const t3 = await leer25(p25t), son25 = await p25t.evaluate(() => { const t = TG_CUERPO.tresD(); return t.motor ? t.motor.estado.sonr : null; });
    prueba('con el 3D activo: la celebración le saca una sonrisa al personaje y la vista previa de la postal lleva la foto del motor (una imagen, no el dibujo)', activo25 && est25 === 'activo' && t3.fiesta && son25 > 0.3 && t3.postal.miniImg === 1 && t3.postal.miniSvg === 1, JSON.stringify([activo25, est25, t3.fiesta, son25, t3.postal.miniImg, t3.postal.miniSvg]));
    await p25t.click('#tgc-fiesta-botones button'); await p25t.waitForTimeout(400);
    await p25t.click('#tgc-postal-btn'); await esperarPostal(p25t); await p25t.waitForTimeout(300);
    const p3 = await postal25(p25t);
    prueba('con el 3D activo: la postal sale igual (1080 × 1350, la banda clara, muchos colores)', p3 && p3.nat === '1080x1350' && claro(p3.banda) && p3.colores >= 8, JSON.stringify(p3 && [p3.nat, p3.banda, p3.colores]));
    prueba('con el 3D: sin errores de página', e25t.length === 0, e25t.join(' | '));
    await c25t.close();
  }

  // 26. (8-11-2026, bloque 7) el movimiento, deporte a deporte. Jerome, 8-11: «todos los deportes que tenemos en la app y
  //     incluido el gimnasio deben coger datos diferentes, que son deportes diferentes»; y para el GR 131, «dejar la
  //     posibilidad a cada usuario de elegir». Catorce deportes en la hoja, cada uno con lo suyo: los minutos y la
  //     intensidad (la que propone el Compendio de Actividades Físicas de 2024: desde 6 MET, intensa); la distancia, en km
  //     (caminar, senderismo, correr, bici y kayak) o en metros (nadar); el desnivel (senderismo y correr); nada más en los
  //     demás. Para la meta de un adulto, cada minuto intenso cuenta por dos (OMS 2020); a un menor, no; lo anotado antes,
  //     sin intensidad, cuenta como moderado. «Por deporte»: las veces, el tiempo, la distancia, el ritmo (correr, por km;
  //     nadar, por 100 m), la velocidad (bici y kayak) y el desnivel; el buceo, con lo que aconseja la DAN antes de volar
  //     (12 h tras una inmersión; 18 tras varias en un día o en días seguidos). «Cruce la isla»: a pie, siempre; la bici,
  //     si la persona la elige (se guarda); el nado y el kayak, nunca (Jerome, 8-11: «A pie y bici»). «Su deporte» propone el suyo en la hoja. El asistente, «Las
  //     cifras» y la política lo dicen. Lo guardado roto, campo a campo; en los once idiomas; a 320 px y de noche
  {
    const c26 = await contexto(b), p26 = await c26.newPage(), e26 = []; vigilar(p26, e26);
    await abrirApp(p26); await abrirPerfilCuerpo(p26); await suCuerpo(p26);
    const L26 = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
    /* la semana del ejemplo: hoy, dos inmersiones; ayer, a correr con desnivel; hace 2, un sendero largo; hace 3, a nado y
       surf; hace 5, en bici; y hace 12, otro sendero (fuera de la semana, dentro de la travesía) */
    const MOV26 = [[0, 'buceo', 48, 0, { int: 'v' }], [0, 'buceo', 42, 0, { int: 'v' }], [1, 'correr', 32, 5.4, { int: 'v', des: 60 }], [2, 'senderismo', 270, 13.2, { int: 'v', des: 950 }],
      [3, 'nadar', 35, 1.4, { int: 'v' }], [3, 'surf', 90, 0, { int: 'm' }], [5, 'bici', 75, 24, { int: 'v' }], [12, 'senderismo', 240, 21]];
    const leer26 = (p) => p.evaluate(() => {
      const g = id => document.getElementById(id), m = g('tgc-meta-mov');
      return { deps: [...document.querySelectorAll('#tgc-deps-lista .tgc-dep')].map(li => li.dataset.tipo + ': ' + li.querySelector('.tgc-dep-nom').textContent + ' / ' + li.querySelector('.tgc-dep-cifras').textContent.replace(/ /g, ' ')),
        depsIco: [...document.querySelectorAll('#tgc-deps-lista .tgc-dep')].every(li => li.querySelector('.tgc-dep-ico svg')),
        dan: (document.querySelector('#tgc-deps-lista .tgc-dep-dan') || {}).textContent || '', depsOculto: g('tgc-deps').hidden, depsTit: g('tgc-deps-tit').textContent,
        min: m.querySelector('.tgc-meta-n b').textContent, de: m.querySelector('.tgc-meta-de').textContent, hecha: m.classList.contains('hecha'), larga: m.querySelector('.tgc-meta-n').classList.contains('larga'),
        lineas: m.querySelector('.tgc-meta-n b').getClientRects().length,
        hoy: g('tgc-dia-txt').textContent, hoyG: g('tgc-dia-grupos').textContent.replace(/ /g, ' '),
        km: g('tgc-isla-km').textContent, sig: g('tgc-isla-sig').textContent, grL: g('tgc-gr-l').textContent, grPie: g('tgc-gr-pie').textContent, grSiempre: g('tgc-gr-siempre').textContent,
        grRol: g('tgc-gr').getAttribute('role') + ':' + g('tgc-gr').getAttribute('aria-labelledby'),
        gr: [...document.querySelectorAll('#tgc-gr-ops .tgc-gr-op')].map(b => b.dataset.gr + ':' + b.getAttribute('aria-pressed') + ':' + b.querySelector('.tgc-gr-txt').textContent).join(','),
        guardadoGr: JSON.stringify((JSON.parse(localStorage.getItem('tenerife.cuerpo') || '{}')).gr || null),
        cifrasInt: g('tgc-cifras-int').textContent, cifrasDan: g('tgc-cifras-dan').textContent,
        desborde: g('cuerpo-panel').scrollWidth > g('cuerpo-panel').clientWidth };
    });
    const hoja26 = (p) => p.evaluate(() => {
      const g = id => document.getElementById(id), pul = document.querySelector('#tgc-mov-tipos .tgc-tipo[aria-pressed="true"]');
      return { sel: pul && pul.dataset.tipo, min: g('tgc-mov-min').value, km: g('tgc-mov-km-fila').hidden ? null : g('tgc-mov-km').value, kmL: g('tgc-mov-km-l').textContent,
        des: g('tgc-mov-des-fila').hidden ? null : g('tgc-mov-des').value, desL: g('tgc-mov-des-l') ? g('tgc-mov-des-l').textContent : '',
        int: g('tgc-mov-int-v').getAttribute('aria-pressed') === 'true' ? 'v' : (g('tgc-mov-int-m').getAttribute('aria-pressed') === 'true' ? 'm' : '?'),
        intM: g('tgc-mov-int-m').textContent.trim(), intV: g('tgc-mov-int-v').textContent.trim(), intL: g('tgc-mov-int-l') ? g('tgc-mov-int-l').textContent : '',
        ayuda: g('tgc-mov-int-ayuda').textContent, nota: g('tgc-mov-nota').textContent, boton: g('tgc-mov-guardar-txt').textContent,
        ariaKmMas: g('tgc-mov-km-mas').getAttribute('aria-label'), ariaDesMas: g('tgc-mov-des-mas').getAttribute('aria-label'), ariaDesMenos: g('tgc-mov-des-menos').getAttribute('aria-label'),
        n: document.querySelectorAll('#tgc-mov-tipos .tgc-tipo').length, iconos: [...document.querySelectorAll('#tgc-mov-tipos .tgc-tipo')].every(b => b.querySelector('svg')),
        tipos: [...document.querySelectorAll('#tgc-mov-tipos .tgc-tipo span')].map(x => x.textContent).join(','),
        hist: [...document.querySelectorAll('#tgc-mov-hist .tgc-hist-fila')].map(li => li.querySelector('.tgc-hist-n').textContent + ' @' + li.querySelector('.tgc-hist-x').getAttribute('aria-label')),
        desborde: g('tgc-hoja').scrollWidth > g('tgc-hoja').clientWidth + 1 };
    });
    const sp26 = t => String(t).replace(/ /g, ' ');
    const ultimo26 = () => p26.evaluate(() => { const m = TG_CUERPO.estado().mov, u = m[m.length - 1], gu = JSON.parse(localStorage.getItem('tenerife.cuerpo')).mov.slice(-1)[0];
      return { u: JSON.stringify([u.tipo, u.min, u.km, u.int, u.des === undefined ? '-' : u.des]), g: JSON.stringify([gu.tipo, gu.min, gu.km, gu.int, gu.des === undefined ? '-' : gu.des]), toast: document.getElementById('tgc-toast-txt').textContent, min: document.getElementById('tgc-st-min').textContent }; });

    await ejemplo(p26, { mov: MOV26, deporte: 'buceo' });
    const r26 = await leer26(p26);
    prueba('«Por deporte»: una fila por deporte de la semana, en el orden de la hoja y con su icono: las veces, el tiempo, la distancia (a nado, en metros), el ritmo (correr, por km; nadar, por 100 m), la velocidad (bici) y el desnivel',
      r26.depsTit === 'Por deporte' && !r26.depsOculto && r26.depsIco && r26.deps.join(' | ') === 'senderismo: Senderismo / 1 vez · 4 h 30 min · 13,2 km · 950 m de desnivel | correr: Correr / 1 vez · 32 min · 5,4 km · 5:56 min/km · 60 m de desnivel | bici: Bici / 1 vez · 1 h 15 min · 24 km · 19,2 km/h | nadar: Nadar / 1 vez · 35 min · 1400 m · 2:30 min/100 m | surf: Surf / 1 vez · 1 h 30 min | buceo: Buceo / 2 inmersiones · 1 h 30 min', r26.deps.join(' | '));
    prueba('el buceo: con dos inmersiones hoy, lo que aconseja la DAN antes de volar (18 horas desde la última) y que, con cualquier síntoma, pida atención médica', r26.dan === 'Si va a volar: tras varias inmersiones en un día o en varios días de buceo, la DAN aconseja esperar al menos 18 horas desde la última. Si nota cualquier síntoma, pida atención médica antes de volar.', r26.dan);
    prueba('la meta de un adulto: 592 minutos de verdad y 1094 para la meta (502 intensos por dos y 90 de surf, moderado), «de 150 min (intensos ×2)», cumplida; la cifra, una talla menor y en una sola línea', r26.min === '1094' && r26.de === 'de 150 min (intensos ×2)' && r26.hecha && r26.larga && r26.lineas === 1, JSON.stringify([r26.min, r26.de, r26.hecha, r26.larga, r26.lineas]));
    prueba('hoy: «10 series · 1 h 30 min» (las series del ejemplo y el tiempo de las dos inmersiones) y debajo, tras los grupos, «Buceo: 90 min»', /: 10 series · 1 h 30 min$/.test(r26.hoy) && / · Buceo: 90 min$/.test(r26.hoyG), r26.hoy + ' | ' + r26.hoyG);
    prueba('«Las cifras»: de dónde sale la intensidad (CDC, el Compendio de 2024, desde 6 MET, la OMS de 2020 y el «por dos») y lo del buceo y el avión (DAN, taller de 2002)', /CDC/.test(r26.cifrasInt) && /Compendio de Actividades Físicas de 2024/.test(r26.cifrasInt) && /6 MET/.test(r26.cifrasInt) && /OMS \(2020\)/.test(r26.cifrasInt) && /por dos/.test(r26.cifrasInt)
      && /12 horas/.test(r26.cifrasDan) && /18/.test(r26.cifrasDan) && /DAN, taller de 2002/.test(r26.cifrasDan), r26.cifrasInt + ' | ' + r26.cifrasDan);

    /* «Cruce la isla»: a pie, siempre; la bici, a elección (un botón con aria-pressed, guardado); el nado y el kayak, nunca
       (Jerome, 8-11-2026: «A pie y bici»; por el agua la isla se rodea, no se cruza) */
    prueba('«Cruce la isla»: 39,6 km a pie (13,2 + 5,4 + 21: la bici no cuenta si no se elige, y el nado nunca), «Cuentan para su travesía» (un grupo con su nombre), «A pie» siempre y un botón sin pulsar: En bici',
      r26.km === '39,6' && r26.grL === 'Cuentan para su travesía' && r26.grRol === 'group:tgc-gr-l' && r26.grPie === 'A pie' && r26.grSiempre === 'siempre' && r26.gr === 'bici:false:En bici' && (r26.guardadoGr === 'null' || r26.guardadoGr === '[]'),
      JSON.stringify([r26.km, r26.grL, r26.grRol, r26.grPie, r26.grSiempre, r26.gr, r26.guardadoGr]));
    const gr26 = async id => { await p26.click('#tgc-gr-ops .tgc-gr-op[data-gr="' + id + '"]'); await p26.waitForTimeout(1600); return leer26(p26); };
    const gb = await gr26('bici');
    prueba('«En bici» pulsado: sus 24 km suman (63,6), la siguiente parada se acerca (Vilaflor, a 3,7 km), el botón lo dice (aria-pressed) y se guarda', gb.km === '63,6' && gb.sig === 'Siguiente parada: Vilaflor, a 3,7\u00a0km.' && gb.gr === 'bici:true:En bici' && gb.guardadoGr === '["bici"]', JSON.stringify([gb.km, gb.sig, gb.gr, gb.guardadoGr]));
    prueba('a nado y en kayak no se cruza la isla: no hay botón para ellos, solo el de la bici', await p26.evaluate(() => !document.querySelector('#tgc-gr-ops [data-gr="nadar"]') && !document.querySelector('#tgc-gr-ops [data-gr="kayak"]') && document.querySelectorAll('#tgc-gr-ops .tgc-gr-op').length === 1));
    const gq = await gr26('bici');
    prueba('quitar la bici: 39,6 otra vez, nada guardado', gq.km === '39,6' && gq.gr === 'bici:false:En bici' && gq.guardadoGr === '[]', JSON.stringify([gq.km, gq.gr, gq.guardadoGr]));
    prueba('la isla, «Por deporte» y la meta: nada pasa del borde', !gq.desborde);

    /* la hoja: «Su deporte» (buceo) propone el buceo; cada deporte, sus campos y su intensidad */
    await p26.click('#tgc-mov-btn'); await p26.waitForTimeout(350);
    const hb = await hoja26(p26);
    prueba('la hoja: veinte deportes con su icono; con «Su deporte» en el buceo, propone el buceo: 45 min, intensa, sin distancia ni desnivel, la nota de la DAN y «Anotar 45 min»', hb.n === 20 && hb.iconos && hb.sel === 'buceo' && hb.min === '45' && hb.km === null && hb.des === null && hb.int === 'v'
      && hb.nota === 'Antes de volar, la DAN aconseja esperar al menos 12 horas tras una inmersión, y 18 tras varias en un día o en varios días de buceo.' && hb.boton === 'Anotar 45 min', JSON.stringify(hb));
    prueba('la intensidad: «Moderada» e «Intensa», con la prueba del habla y, para un adulto, que cada minuto intenso cuenta por dos (OMS)', hb.intL === 'Intensidad' && hb.intM === 'Moderada' && hb.intV === 'Intensa'
      && hb.ayuda === 'Moderada: puede hablar, pero no cantar. Intensa: no puede decir más de unas palabras sin parar a respirar. Para su meta, cada minuto intenso cuenta por dos (OMS).', JSON.stringify([hb.intL, hb.intM, hb.intV, hb.ayuda]));
    const cada = [];
    for (const t of ['caminar', 'senderismo', 'correr', 'bici', 'nadar', 'kayak', 'sup', 'surf', 'windsurf', 'buceo', 'golf', 'padel', 'escalada', 'combate', 'funcional', 'baloncesto', 'futsal', 'squash', 'baile', 'otro']) {
      await p26.click('#tgc-mov-tipos .tgc-tipo[data-tipo="' + t + '"]'); await p26.waitForTimeout(40);
      const h = await hoja26(p26); cada.push([h.sel, h.min, h.km === null ? '-' : h.kmL + ' ' + h.km, h.des === null ? '-' : h.des, h.int, h.nota].join(':'));
    }
    const PIE = 'Los kilómetros a pie avanzan su travesía del GR 131.', ELIGE = 'Su distancia no cuenta para el GR 131, salvo que lo elija en «Cruce la isla».', AGUA = 'Suma minutos y distancia a su semana. Por el agua se rodea la isla, no se cruza: su distancia no cuenta para el GR 131.', MIN = 'Suma minutos a su semana.', DAN = hb.nota;
    const ESPERADO = ['caminar:30:Kilómetros 2,5:-:m:' + PIE, 'senderismo:120:Kilómetros 8:0:v:' + PIE, 'correr:30:Kilómetros 5:0:v:' + PIE, 'bici:60:Kilómetros 0:-:v:' + ELIGE, 'nadar:30:Metros 0:-:v:' + AGUA,
      'kayak:60:Kilómetros 0:-:m:' + AGUA, 'sup:60:-:-:v:' + MIN, 'surf:90:-:-:m:' + MIN, 'windsurf:90:-:-:m:' + MIN, 'buceo:45:-:-:v:' + DAN, 'golf:240:-:-:m:' + MIN, 'padel:90:-:-:m:' + MIN, 'escalada:120:-:-:v:' + MIN, 'combate:60:-:-:v:' + MIN, 'funcional:60:-:-:v:' + MIN, 'baloncesto:60:-:-:v:' + MIN, 'futsal:60:-:-:v:' + MIN, 'squash:60:-:-:v:' + MIN, 'baile:60:-:-:v:' + MIN, 'otro:30:-:-:m:' + MIN];
    const malos26 = ESPERADO.filter((x, i) => cada[i] !== x);
    prueba('cada deporte, lo suyo: los minutos que propone; la distancia en km (caminar, senderismo, correr, bici, kayak) o en metros (nadar); el desnivel (senderismo y correr); la intensidad del Compendio (desde 6 MET, intensa); y su nota (a pie, el GR 131; la bici, «salvo que lo elija»; el nado y el kayak, que por el agua la isla se rodea; el buceo, la DAN; los demás, los minutos)',
      !malos26.length, malos26.map(x => cada[ESPERADO.indexOf(x)]).join(' || '));

    /* a nado, en metros: de 50 en 50; escritos 1500; moderada; «Anotar» lo guarda en km, al metro */
    await p26.click('#tgc-mov-tipos .tgc-tipo[data-tipo="nadar"]'); await p26.click('#tgc-mov-km-mas'); await p26.waitForTimeout(40);
    const n1 = await hoja26(p26);
    await p26.fill('#tgc-mov-km', '1500'); await p26.dispatchEvent('#tgc-mov-km', 'change'); await p26.waitForTimeout(40);
    const n2 = await hoja26(p26);
    await p26.fill('#tgc-mov-km', '12000'); await p26.dispatchEvent('#tgc-mov-km', 'change'); await p26.waitForTimeout(40);
    const n3 = await hoja26(p26);
    await p26.fill('#tgc-mov-km', '1500'); await p26.dispatchEvent('#tgc-mov-km', 'change');
    await p26.click('#tgc-mov-int-m'); await p26.waitForTimeout(40);
    const n4 = await hoja26(p26);
    prueba('a nado, en metros: «+» suma 50 («50 metros más»), escritos 1500 el botón dice «Anotar 30 min y 1500 m», 12000 se queda en 10000 (el tope, 10 km) y «Moderada» se marca',
      n1.km === '50' && n1.ariaKmMas === '50 metros más' && n1.boton === 'Anotar 30 min y 50 m' && n2.km === '1500' && n2.boton === 'Anotar 30 min y 1500 m' && n3.km === '10000' && n4.km === '1500' && n4.int === 'm', JSON.stringify([n1.km, n1.ariaKmMas, n1.boton, n2.km, n2.boton, n3.km, n4.km, n4.int]));
    await p26.click('#tgc-mov-guardar'); await p26.waitForTimeout(450);
    const u1 = await ultimo26();
    prueba('«Anotar»: nadar, 30 min, 1,5 km, moderada (en la memoria y en tenerife.cuerpo), «Nadar: 30 min y 1500 m anotados», y la meta sube 30 (moderado): 1124', u1.u === '["nadar",30,1.5,"m","-"]' && u1.g === u1.u && u1.toast === 'Nadar: 30 min y 1500 m anotados' && u1.min === '1124', JSON.stringify(u1));

    /* a correr, con desnivel: de 50 en 50, tope 4000, letras no; intensa; lo último anotado lo dice */
    await p26.click('#tgc-mov-btn'); await p26.waitForTimeout(350);
    await p26.click('#tgc-mov-tipos .tgc-tipo[data-tipo="correr"]'); await p26.click('#tgc-mov-des-mas'); await p26.click('#tgc-mov-des-mas'); await p26.waitForTimeout(40);
    const d1 = await hoja26(p26);
    await p26.fill('#tgc-mov-des', '5000'); await p26.dispatchEvent('#tgc-mov-des', 'change'); await p26.waitForTimeout(40);
    const d2 = await hoja26(p26);
    await p26.fill('#tgc-mov-des', 'abc'); await p26.dispatchEvent('#tgc-mov-des', 'change'); await p26.waitForTimeout(40);
    const d3 = await hoja26(p26);
    await p26.fill('#tgc-mov-des', '250'); await p26.dispatchEvent('#tgc-mov-des', 'change'); await p26.waitForTimeout(40);
    const d4 = await hoja26(p26);
    prueba('el desnivel, a correr: «Desnivel positivo (m)», «+» de 50 en 50 («50 metros más»; 100), 5000 se queda en 4000, letras no (4000) y escritos 250; intensa', d1.desL === 'Desnivel positivo (m)' && d1.des === '100' && d1.ariaDesMas === '50 metros más' && d1.ariaDesMenos === '50 metros menos'
      && d2.des === '4000' && d3.des === '4000' && d4.des === '250' && d4.int === 'v', JSON.stringify([d1.desL, d1.des, d1.ariaDesMas, d2.des, d3.des, d4.des, d4.int]));
    await p26.click('#tgc-mov-guardar'); await p26.waitForTimeout(450);
    const u2 = await ultimo26();
    prueba('«Anotar»: correr, 30 min, 5 km, intensa, 250 m de desnivel; la meta sube 60 (intenso, por dos): 1184', u2.u === '["correr",30,5,"v",250]' && u2.g === u2.u && u2.toast === 'Correr: 30 min y 5 km anotados' && u2.min === '1184', JSON.stringify(u2));
    await p26.click('#tgc-mov-btn'); await p26.waitForTimeout(350);
    const hh = await hoja26(p26);
    prueba('lo último anotado: «Correr · 30 min y 5 km · 250 m de desnivel» con la marca «Intensa», y la × lo dice entero («… · Intensa»); el nado, sin marca', /^Correr · 30 min y 5 km · 250 m de desnivelIntensa @Borrar: Correr · 30 min y 5 km · 250 m de desnivel · Intensa, /.test(sp26(hh.hist[0])) && /^Nadar · 30 min y 1500 m @/.test(sp26(hh.hist[1])), hh.hist.slice(0, 2).join(' || '));
    /* el golf: sin distancia ni desnivel, moderado */
    await p26.click('#tgc-mov-tipos .tgc-tipo[data-tipo="golf"]'); await p26.waitForTimeout(40);
    await p26.click('#tgc-mov-guardar'); await p26.waitForTimeout(450);
    const u3 = await ultimo26();
    prueba('el golf: 240 min, moderado, sin km ni desnivel; la meta, 1424', u3.u === '["golf",240,0,"m","-"]' && u3.toast === 'Golf: 240 min anotados' && u3.min === '1424', JSON.stringify(u3));

    /* de 5 a 17 años: nada por dos (892 minutos de verdad, de 420), y la ayuda no dice lo de «por dos» */
    await p26.evaluate(() => { localStorage.setItem('tenerife.perfil', JSON.stringify({ nacimiento: new Date().getFullYear() - 15 })); TG_CUERPO.repintar(); }); await p26.waitForTimeout(100);
    const j26 = await leer26(p26);
    await p26.click('#tgc-mov-btn'); await p26.waitForTimeout(350);
    const jh = await hoja26(p26);
    prueba('con 15 años: 892 de 420 min de movimiento (los minutos de verdad: a un menor, nada cuenta por dos) y la ayuda de la intensidad sin el «por dos»', j26.min === '892' && j26.de === 'de 420 min de movimiento' && j26.hecha && jh.ayuda === 'Moderada: puede hablar, pero no cantar. Intensa: no puede decir más de unas palabras sin parar a respirar.', JSON.stringify([j26.min, j26.de, jh.ayuda]));
    await p26.keyboard.press('Escape'); await p26.waitForTimeout(150);
    await p26.evaluate(() => { localStorage.removeItem('tenerife.perfil'); TG_CUERPO.repintar(); });

    /* «Su deporte» propone el suyo: el mar, a nado; el ciclismo, la bici; la carrera, correr; sin deporte, caminar. Elegido en
       su lista con la pantalla abierta, la hoja propone el nuevo (lo de la última vez se olvida) */
    const propone = [];
    for (const [dep, tipo] of [['mar', 'nadar'], ['ciclismo', 'bici'], ['carrera', 'correr'], ['surf', 'surf'], ['golf', 'golf'], ['otro', 'otro'], ['', 'caminar']]) {
      await p26.selectOption('#tgc-dep-sel', dep); await p26.waitForTimeout(150);
      await p26.click('#tgc-mov-btn'); await p26.waitForTimeout(300);
      const h = await hoja26(p26); propone.push((dep || '(nada)') + '→' + h.sel + (h.sel === tipo ? '' : ' (y no ' + tipo + ')'));
      await p26.keyboard.press('Escape'); await p26.waitForTimeout(120);
    }
    prueba('«Su deporte» propone el suyo en la hoja: el mar, a nado; el ciclismo, la bici; la carrera, correr; el surf, el golf y «Otro», los suyos; sin deporte, caminar', !propone.some(x => / \(y no /.test(x)), propone.join(', '));

    /* el buceo y el avión (la DAN: 12 h tras una sola inmersión; 18 tras varias en un día o varios días de buceo): una
       inmersión ayer, 12 h; una hace 3 días, nada (ya pasaron); una hoy y otra ayer, 18 h; una ayer y otra hace 4 días, 18 h */
    const danCon = async mov => { await ejemplo(p26, { mov }); return (await leer26(p26)).dan; };
    const dn1 = await danCon([[1, 'buceo', 50, 0, { int: 'v' }]]), dn2 = await danCon([[3, 'buceo', 50, 0, { int: 'v' }]]), dn3 = await danCon([[0, 'buceo', 50, 0, { int: 'v' }], [1, 'buceo', 40, 0, { int: 'v' }]]),
      dn4 = await danCon([[1, 'buceo', 50, 0, { int: 'v' }], [4, 'buceo', 45, 0, { int: 'v' }]]);
    prueba('el buceo y el avión: una inmersión ayer, «al menos 12 horas»; una hace 3 días, nada (ya pasaron las 18 h); una hoy y otra ayer, y una ayer y otra hace 4 días (varios días de buceo en la semana), «18 horas»',
      dn1 === 'Si va a volar: la DAN aconseja esperar al menos 12 horas desde la última inmersión. Si nota cualquier síntoma, pida atención médica antes de volar.' && dn2 === '' && /18 horas/.test(dn3) && /18 horas/.test(dn4), JSON.stringify([dn1, dn2, dn3, dn4]));

    /* el asistente: «¿Cómo voy esta semana?», deporte a deporte, y los minutos que cuentan para la meta */
    await ejemplo(p26, { mov: MOV26 });
    await p26.click('#tgc-modo-p'); await p26.waitForFunction(() => { const f = document.getElementById('tgc-preg-form'); return f && !f.hidden; }, null, { timeout: 15000 }).catch(() => {});
    await p26.fill('#tgc-preg', '¿Cómo voy esta semana?'); await p26.click('#tgc-preg-enviar');
    await p26.waitForFunction(() => document.querySelectorAll('#tgc-charla .tgc-turno .tgc-resp-t').length > 0, null, { timeout: 15000 }).catch(() => {}); await p26.waitForTimeout(150);
    const a26 = await p26.evaluate(() => [...document.querySelectorAll('#tgc-charla .tgc-turno:last-child .tgc-resp-p li')].map(li => li.textContent));
    prueba('el asistente: «Movimiento anotado en 7 días: Senderismo: 270 min y 13,2 km, …, Buceo: 90 min. Para su meta cuentan 1094 de 150 minutos.»',
      a26.some(t => t === 'Movimiento anotado en 7 días: Senderismo: 270 min y 13,2 km, Correr: 32 min y 5,4 km, Bici: 75 min y 24 km, Nadar: 35 min y 1400 m, Surf: 90 min, Buceo: 90 min. Para su meta cuentan 1094 de 150 minutos.'), a26.join(' | '));
    await p26.click('#tgc-modo-m'); await p26.waitForTimeout(150);

    /* lo guardado roto: la intensidad que no es 'v' o 'm' (o falta), moderada; el desnivel, solo en los que lo piden, de 1 a
       4000; la distancia, solo en los que la piden, con su tope (a nado, 10 km); lo elegido para el GR 131, de la lista y sin repetir */
    await p26.evaluate(() => {
      const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const g = JSON.parse(localStorage.getItem('tenerife.cuerpo')), h = ymd(new Date());
      g.mov = [{ d: h, tipo: 'caminar', min: 30, km: 2, int: 'x', des: 300 }, { d: h, tipo: 'senderismo', min: 60, km: 4, int: 'v', des: 5000 }, { d: h, tipo: 'correr', min: 30, km: 5, des: -5 },
        { d: h, tipo: 'golf', min: 120, km: 3, int: 'v' }, { d: h, tipo: 'nadar', min: 30, km: 12 }, { d: h, tipo: 'escalada', min: 60, int: 'V', des: 200 }, { d: h, tipo: 'senderismo', min: 60, km: 3, des: 120.6 }];
      g.gr = ['bici', 'bici', 'coche', 'nadar', 7];
      localStorage.setItem('tenerife.cuerpo', JSON.stringify(g)); TG_CUERPO.abrir();
    });
    await p26.waitForTimeout(250);
    const v26 = await p26.evaluate(() => { const s = TG_CUERPO.estado(); return s.mov.map(x => [x.tipo, x.min, x.km, x.int, x.des === undefined ? '-' : x.des].join(':')).join(' | ') + ' // ' + JSON.stringify(s.gr); });
    prueba('roto: la intensidad rara o que falta, moderada; el desnivel fuera donde no va (caminar, escalada) o si es negativo, 5000 → 4000 y 120,6 → 121; los km del golf, fuera; a nado, 12 km → 10; para el GR 131, solo la bici, una vez (el nado, fuera: no se elige)',
      v26 === 'caminar:30:2:m:- | senderismo:60:4:v:4000 | correr:30:5:m:- | golf:120:0:v:- | nadar:30:10:m:- | escalada:60:0:m:- | senderismo:60:3:m:121 // ["bici"]', v26);
    await p26.click('#tgc-mov-btn'); await p26.waitForTimeout(350);
    await p26.click('#tgc-mov-tipos .tgc-tipo[data-tipo="bici"]'); await p26.waitForTimeout(40);
    const hbe = await hoja26(p26);
    await p26.keyboard.press('Escape'); await p26.waitForTimeout(300);
    prueba('con la bici elegida, su nota en la hoja: «Su distancia también cuenta para su travesía del GR 131: lo eligió en «Cruce la isla».»', hbe.nota === 'Su distancia también cuenta para su travesía del GR 131: lo eligió en «Cruce la isla».', hbe.nota);
    await p26.evaluate(() => { const g = JSON.parse(localStorage.getItem('tenerife.cuerpo')); g.gr = 'bici'; localStorage.setItem('tenerife.cuerpo', JSON.stringify(g)); TG_CUERPO.abrir(); }); await p26.waitForTimeout(150);
    prueba('…y si lo elegido no es una lista, nada elegido', await p26.evaluate(() => JSON.stringify(TG_CUERPO.estado().gr) === '[]'));

    /* en los once idiomas: la semana por deporte, la isla y la hoja con sus textos (nada vacío, nada en castellano fuera del
       castellano, sin marcadores ni «|» sueltos), los plurales de cada idioma, y la política con el GR 131 */
    await ejemplo(p26, { mov: MOV26 });
    const es26 = {};
    for (const l of L26) {
      await idioma(p26, l);
      const v = await leer26(p26);
      await p26.click('#tgc-mov-btn'); await p26.waitForTimeout(250);
      await p26.click('#tgc-mov-tipos .tgc-tipo[data-tipo="nadar"]'); await p26.waitForTimeout(40);
      const hn = await hoja26(p26);
      await p26.click('#tgc-mov-tipos .tgc-tipo[data-tipo="correr"]'); await p26.waitForTimeout(40);
      const hc = await hoja26(p26);
      await p26.click('#tgc-mov-tipos .tgc-tipo[data-tipo="buceo"]'); await p26.waitForTimeout(40);
      const hb2 = await hoja26(p26);
      const ui = await p26.evaluate(l => ({ veces: UI_TX.cuerpoVeces[l].split('|').length, inm: UI_TX.cuerpoInmersiones[l].split('|').length, priv: UI_TX.ppDatosCuerpoTxt[l],
        lang: document.getElementById('cuerpo-panel').getAttribute('lang') }), l);
      await p26.keyboard.press('Escape'); await p26.waitForTimeout(120);
      const t = { deps: v.deps.join(' // '), dan: v.dan, depsTit: v.depsTit, grL: v.grL, gr: v.gr, grPie: v.grPie, cifrasInt: v.cifrasInt, cifrasDan: v.cifrasDan, de: v.de,
        kmL: hn.kmL, notaNado: hn.nota, ariaKm: hn.ariaKmMas, desL: hc.desL, ariaDes: hc.ariaDesMas, notaPie: hc.nota, intL: hc.intL, intM: hc.intM, intV: hc.intV, ayuda: hc.ayuda, notaBuceo: hb2.nota, tipos: hc.tipos };
      if (l === 'es') Object.assign(es26, t);
      const vacias = Object.keys(t).filter(k => !t[k]), iguales = l === 'es' ? [] : Object.keys(t).filter(k => t[k] === es26[k]);
      const sueltos = Object.keys(t).filter(k => /[{}|]/.test(t[k]));
      const formas = ui.veces === (l === 'pl' || l === 'ro' ? 3 : /^zh/.test(l) ? 1 : 2) && ui.inm === ui.veces;
      prueba(l + ': «Por deporte», la isla con lo que cuenta para la travesía y la hoja (metros, desnivel, intensidad, las notas) con todos sus textos' + (l === 'es' ? '' : ', en su idioma') + ', sin marcadores sueltos, con los plurales del idioma, sin desborde, y la política con el GR 131',
        !vacias.length && !iguales.length && !sueltos.length && formas && !v.desborde && !hn.desborde && !hc.desborde && ui.priv.indexOf('GR 131') > 0 && /GR 131/.test(t.notaNado) && t.dan.length > 40,
        JSON.stringify({ vacias, iguales, sueltos, formas: [ui.veces, ui.inm], desborde: [v.desborde, hn.desborde, hc.desborde], priv: ui.priv.indexOf('GR 131'), lang: ui.lang }));
    }
    await idioma(p26, 'es');
    prueba('la política (es): el movimiento con el deporte, la intensidad, la distancia, el desnivel y si se elige contar la bici para el GR 131', await p26.evaluate(() => /la intensidad/.test(UI_TX.ppDatosCuerpoTxt.es) && /el desnivel/.test(UI_TX.ppDatosCuerpoTxt.es) && /si elige contar la bici para el GR 131/.test(UI_TX.ppDatosCuerpoTxt.es)));
    prueba('bloque 7: sin errores de página', e26.length === 0, e26.join(' | '));
    await c26.close();

    /* a 320 px y de noche: la cifra de la meta en una línea, los botones de la travesía elegidos como «A pie», y nada pasa del borde */
    const c26b = await contexto(b, { contexto: { viewport: { width: 320, height: 568 } } }), p26b = await c26b.newPage(), e26b = []; vigilar(p26b, e26b);
    await abrirApp(p26b); await abrirPerfilCuerpo(p26b); await suCuerpo(p26b);
    await p26b.click('#tgc-tema'); await p26b.waitForTimeout(200);
    await ejemplo(p26b, { mov: MOV26, gr: [] });
    await idioma(p26b, 'en'); await p26b.waitForTimeout(500);   /* el color de los botones cambia con una transición corta */
    /* un solo botón (la bici): su color sin pulsar, antes de pulsarlo */
    const no320 = await p26b.evaluate(() => getComputedStyle(document.querySelector('#tgc-gr-ops .tgc-gr-op[aria-pressed="false"]')).backgroundColor);
    await p26b.click('#tgc-gr-ops .tgc-gr-op[data-gr="bici"]'); await p26b.waitForTimeout(1700);
    const n320 = await leer26(p26b);
    const col = await p26b.evaluate(() => { const a = getComputedStyle(document.querySelector('.tgc-gr-fijo')), b = getComputedStyle(document.querySelector('#tgc-gr-ops .tgc-gr-op[aria-pressed="true"]')), c = { backgroundColor: '' };
      const si = document.querySelector('#tgc-gr-ops .tgc-gr-op[aria-pressed="true"] .tgc-gr-si'), ico = document.querySelector('#tgc-gr-ops .tgc-gr-op[aria-pressed="true"] .tgc-gr-ico');
      return { fijo: a.backgroundColor + '/' + a.color, si: b.backgroundColor + '/' + b.color, no: c.backgroundColor, marca: getComputedStyle(si).display !== 'none' && getComputedStyle(ico).display === 'none', tema: TG_CUERPO.tema() }; });
    col.no = no320;
    await p26b.click('#tgc-mov-btn'); await p26b.waitForTimeout(300);
    await p26b.click('#tgc-mov-tipos .tgc-tipo[data-tipo="senderismo"]'); await p26b.waitForTimeout(40);
    const h320 = await hoja26(p26b);
    prueba('a 320 px, de noche y en inglés: «1,094» en una línea, «Por deporte» y la isla sin desborde, la hoja (senderismo, con desnivel e intensidad) tampoco; la bici elegida, del color de «A pie» y con su marca en lugar del icono',
      n320.min === '1,094' && n320.lineas === 1 && !n320.desborde && !h320.desborde && h320.des === '0' && col.tema === 'noche' && col.si === col.fijo && col.no !== col.si.split('/')[0] && col.marca, JSON.stringify([n320.min, n320.lineas, n320.desborde, h320.desborde, h320.des, col]));
    prueba('a 320 px: sin errores de página', e26b.length === 0, e26b.join(' | '));
    await c26b.close();
  }

  // 27. (8-11-2026, bloque 8) el mapa de «Cruce la isla» con su relieve, el compañero de travesía y «Senderos de la isla».
  //     Jerome, 8-11: «No me gusta la línea. Quiero algo interactivo que adelante con la gente […] Un bici si en bici […]
  //     Caminando puedes hacer diferentes personajes, como un perro canario (presa canario), un lagarto, una persona. ¿La mapa
  //     puedes poner diferentes rutas? Para que la gente pueda intentar lograr un 100 %». El fondo: dos WebP (de día y de
  //     noche, que se cambian con el tema) con la costa de COSTA debajo; el Teide con su altitud, la escala y el norte, sin
  //     que ninguna etiqueta tape un punto. La ruta:
  //     la funda, lo que falta a puntos rojos, lo hecho del color del movimiento. El compañero: el de a pie elegido sin nada
  //     anotado; la bici elegida si lo último que cuenta es en bici; a nado o en kayak, el de antes (no cuentan); mira hacia donde va; anda mientras
  //     avanza; los colores de «Aspecto»; el selector, guardado y validado. Los senderos: los de la guía (places[], «senderismo»),
  //     por zonas; marcar y desmarcar; la cuenta, el porcentaje (hacia abajo) y la barra; los puntos del mapa (uno lleva a su
  //     fila); las celebraciones; lo guardado validado; «Borrar los datos» se lo lleva; «Las cifras» con las dos notas de
  //     Copernicus palabra por palabra; la política; y los once idiomas sin desborde a 320 px
  {
    const c27 = await contexto(b), p27 = await c27.newPage(), e27 = []; vigilar(p27, e27);
    await abrirApp(p27); await abrirPerfilCuerpo(p27); await suCuerpo(p27);
    await vacio(p27); await p27.waitForTimeout(300);
    const leer27 = () => p27.evaluate(() => {
      const g = id => document.getElementById(id), svg = document.querySelector('#tgc-mapa svg'), arte = g('tgc-isla-comp').querySelector('.tgc-comp-arte');
      return {
        ims: [...svg.querySelectorAll('image.tgc-isla-relieve')].map(i => i.getAttribute('href') + ':' + getComputedStyle(i).display),
        costa: !!svg.querySelector('.tgc-isla-tierra'), alt: g('tgc-isla-alt').textContent, km10: g('tgc-isla-km10').textContent, norte: g('tgc-isla-norte').textContent,
        funda: !!svg.querySelector('.tgc-isla-funda'), ruta: svg.querySelector('.tgc-isla-ruta').getAttribute('stroke-dasharray'), rutaColor: getComputedStyle(svg.querySelector('.tgc-isla-ruta')).stroke,
        hechaColor: getComputedStyle(g('tgc-isla-hecha')).stroke, mov: getComputedStyle(document.getElementById('cuerpo-panel')).getPropertyValue('--mov').trim(),
        comp: g('tgc-isla-marca').getAttribute('data-comp'), giro: g('tgc-isla-giro').getAttribute('transform'), filtro: arte ? arte.getAttribute('filter') : '', html: g('tgc-isla-comp').innerHTML,
        pie: [...document.querySelectorAll('#tgc-comp-pie .tgc-comp-op')].map(x => x.dataset.comp + (x.getAttribute('aria-pressed') === 'true' ? '*' : '') + ':' + x.textContent).join(','),
        bici: [...document.querySelectorAll('#tgc-comp-bici .tgc-comp-op')].map(x => x.dataset.comp + (x.getAttribute('aria-pressed') === 'true' ? '*' : '')).join(','), biciVisible: !g('tgc-comp-bici-f').hidden,
        puntos: svg.querySelectorAll('.tgc-isla-sendero').length, puntosHechos: svg.querySelectorAll('.tgc-isla-sendero.hecho').length,
        pc: g('tgc-send-pc').textContent, de: g('tgc-send-de').textContent, barra: g('tgc-send-hecho').style.width, sub: g('tgc-send-sub').textContent,
        zonas: [...document.querySelectorAll('#tgc-send-lista details')].map(d => d.dataset.zona + ':' + d.querySelector('.tgc-send-zc').textContent).join(','),
        filas: document.querySelectorAll('#tgc-send-lista .tgc-send-op').length, cifrasMapa: g('tgc-cifras-mapa').textContent, cifrasSend: g('tgc-cifras-send').textContent,
        orden: [...g('tgc-vista-musculos').querySelectorAll(':scope > section')].map(s => s.className.split(' ')[0]).join(' '),
        guardado: JSON.parse(localStorage.getItem('tenerife.cuerpo') || 'null')
      };
    });
    const v0 = await leer27();
    const totalSend = await p27.evaluate(() => places.filter(p => p.category === 'senderismo').length), grSend = await p27.evaluate(() => places.filter(p => p.category === 'senderismo' && /\bGR-? ?131\b/.test(p.name)).length);
    const fondos = await p27.evaluate(() => Promise.all(['dia', 'noche'].map(t => new Promise(r => { const i = new Image(); i.onload = () => r(i.naturalWidth + 'x' + i.naturalHeight); i.onerror = () => r('error'); i.src = './datos/cuerpo/isla-relieve-' + t + '.webp'; }))));
    prueba('el fondo: los dos relieves (de día a la vista, de noche escondido), 1074 × 906 los dos, y la costa debajo por si no cargan', v0.ims.join(',') === './datos/cuerpo/isla-relieve-dia.webp:inline,./datos/cuerpo/isla-relieve-noche.webp:none' && fondos.join(',') === '1074x906,1074x906' && v0.costa, JSON.stringify([v0.ims, fondos, v0.costa]));
    prueba('el Teide con su altitud («3715 m»), la escala («10 km») y el norte («N»)', v0.alt === '3715 m' && v0.km10 === '10 km' && v0.norte === 'N', JSON.stringify([v0.alt, v0.km10, v0.norte]));
    /* ninguna etiqueta del mapa tapa un punto de sendero o una parada (la caja entera del texto, con 1,2 de margen alrededor
       de cada punto): con la altitud del Teide a la izquierda del pico, la salida de Pico Viejo caía encima de la cifra */
    const choques27 = await p27.evaluate(() => {
      const svg = document.querySelector('#tgc-mapa svg'), caja = el => { const k = el.getBBox(); return { x0: k.x, y0: k.y, x1: k.x + k.width, y1: k.y + k.height, n: el.textContent }; };
      const etiquetas = [...svg.querySelectorAll('.tgc-isla-teide-t, #tgc-isla-alt, .tgc-isla-parada text, #tgc-isla-km10, #tgc-isla-norte')].map(caja);
      const puntos = [...svg.querySelectorAll('.tgc-isla-sendero .punto')].map(c => ({ x: +c.getAttribute('cx'), y: +c.getAttribute('cy'), r: +c.getAttribute('r') + 1.2, n: c.parentNode.getAttribute('data-id') }))
        .concat([...svg.querySelectorAll('.tgc-isla-parada circle:not(.nucleo)')].map(c => ({ x: +c.getAttribute('cx'), y: +c.getAttribute('cy'), r: +c.getAttribute('r') + 1, n: 'parada ' + c.parentNode.getAttribute('data-km') })));
      const mal = [];
      etiquetas.forEach(e => puntos.forEach(p => { if (Math.hypot(Math.max(e.x0, Math.min(p.x, e.x1)) - p.x, Math.max(e.y0, Math.min(p.y, e.y1)) - p.y) < p.r) mal.push(e.n + ' × ' + p.n); }));
      return { mal, etiquetas: etiquetas.length, puntos: puntos.length };
    });
    prueba('ninguna etiqueta del mapa (el Teide y su altitud, las seis paradas, la escala y el norte) tapa un punto de sendero o una parada', !choques27.mal.length && choques27.etiquetas === 10 && choques27.puntos === totalSend - grSend + 6, JSON.stringify(choques27));
    prueba('la ruta: la funda, lo que falta a puntos rojos (el esquema) y lo hecho del color del movimiento', v0.funda && v0.ruta === '0.1 4.6' && /^rgb\(200, 49, 43\)$/.test(v0.rutaColor) && v0.hechaColor === 'rgb(11, 124, 134)', JSON.stringify([v0.funda, v0.ruta, v0.rutaColor, v0.hechaColor]));
    prueba('sin nada anotado: el compañero de a pie de serie (senderista), mirando hacia donde va la ruta (al suroeste: girado), con su contorno de pegatina', v0.comp === 'persona' && v0.giro === 'scale(-1 1)' && v0.filtro === 'url(#tgc-pegatina)' && /class="pierna-a"/.test(v0.html), JSON.stringify([v0.comp, v0.giro, v0.filtro]));
    prueba('«Su compañero de travesía»: a pie, senderista (elegido), presa canario y lagarto tizón; la fila de la bici, escondida (la bici no cuenta)', v0.pie === 'persona*:Senderista,perro:Presa canario,lagarto:Lagarto tizón' && !v0.biciVisible, JSON.stringify([v0.pie, v0.biciVisible]));
    prueba('en «Músculos»: la semana, «Hoy en la isla», «Cruce la isla», «Senderos de la isla» y los 12 grupos', /tgc-semana tgc-hoy-isla tgc-isla tgc-send tgc-grupos/.test(v0.orden), v0.orden);

    /* elegir el presa canario: se guarda, el mapa lo pone y el botón lo dice */
    await p27.click('#tgc-comp-pie .tgc-comp-op[data-comp="perro"]'); await p27.waitForTimeout(150);
    const v1 = await leer27();
    prueba('elegir el presa canario: se guarda (comp.pie), va por el mapa y su botón queda pulsado', v1.guardado && v1.guardado.comp && v1.guardado.comp.pie === 'perro' && v1.comp === 'perro' && /^persona:Senderista,perro\*:Presa canario/.test(v1.pie), JSON.stringify([v1.guardado && v1.guardado.comp, v1.comp, v1.pie]));
    prueba('…y da un saltito en el mapa', await p27.evaluate(() => document.getElementById('tgc-isla-marca').classList.contains('salta')));

    /* según lo último anotado que cuenta: bici (si cuenta) o a pie; el nado y el kayak no cuentan nunca (Jerome, 8-11-2026:
       «A pie y bici»: por el agua la isla se rodea, no se cruza) */
    const conComp = async (mov, gr, comp, aspecto) => { await ejemplo(p27, Object.assign({ mov, gr, comp }, aspecto ? { aspecto } : {})); await p27.waitForTimeout(250); return leer27(); };
    const b1 = await conComp([[2, 'caminar', 60, 5], [0, 'bici', 60, 20]], ['bici'], { pie: 'perro', bici: 'electrica' });
    prueba('lo último en bici, con la bici elegida para la travesía: va la bici eléctrica elegida; la fila de la bici sale, con la eléctrica pulsada', b1.comp === 'electrica' && b1.biciVisible && b1.bici === 'carretera,montana,electrica*', JSON.stringify([b1.comp, b1.biciVisible, b1.bici]));
    const b2 = await conComp([[2, 'bici', 60, 20], [0, 'senderismo', 120, 8]], ['bici'], { pie: 'lagarto', bici: 'montana' });
    prueba('lo último a pie (senderismo), aunque antes fuera en bici: va el de a pie elegido (el lagarto tizón)', b2.comp === 'lagarto', b2.comp);
    const b3 = await conComp([[2, 'caminar', 60, 5], [0, 'bici', 60, 20]], [], { pie: 'perro', bici: 'montana' });
    prueba('lo último en bici, pero la bici no cuenta para la travesía: va el de a pie (el presa canario) y la fila de la bici no sale', b3.comp === 'perro' && !b3.biciVisible, JSON.stringify([b3.comp, b3.biciVisible]));
    const b4 = await conComp([[1, 'caminar', 60, 5], [0, 'nadar', 40, 1.5]], ['nadar'], { pie: 'perro', bici: 'montana' });
    const b5 = await conComp([[1, 'caminar', 60, 5], [0, 'kayak', 60, 6]], ['kayak'], { pie: 'perro', bici: 'montana' });
    prueba('lo último a nado o en kayak (aunque lo guardado diga que cuentan: al leerlo, para el GR 131 solo queda la bici): el compañero sigue siendo el de a pie, el presa canario',
      b4.comp === 'perro' && b5.comp === 'perro', JSON.stringify([b4.comp, b5.comp]));
    const b6 = await conComp([[0, 'caminar', 60, 5]], [], { pie: 'persona', bici: 'carretera' }, Object.assign({}, await p27.evaluate(() => TG_FIGURA.normaliza(null)), { piel: 9, arribaColor: 3, abajoColor: 6, peloColor: 0, calzadoColor: 8 }));
    const F27 = await p27.evaluate(() => ({ piel: TG_FIGURA.PIEL[9], arriba: TG_FIGURA.ROPA_COLOR[3], abajo: TG_FIGURA.ROPA_COLOR[6], pelo: TG_FIGURA.PELO_COLOR[0], calzado: TG_FIGURA.ROPA_COLOR[8] }));
    prueba('la persona lleva los colores de «Aspecto» (piel, ropa de arriba y de abajo, pelo y calzado), en el mapa y en su botón', b6.comp === 'persona' && Object.values(F27).every(c => b6.html.indexOf(c) >= 0) &&
      await p27.evaluate(c => document.querySelector('#tgc-comp-pie .tgc-comp-op[data-comp="persona"]').innerHTML.indexOf(c) >= 0, F27.piel), JSON.stringify(F27));
    /* (encima del bloque 8) el compañero va por encima de los textos del mapa: la etiqueta que le queda debajo (una parada, el
       Teide o su altitud) se aclara mientras él está ahí y vuelve al irse. Como en las capturas del 9-11: a pie a 29,2 km, el
       senderista sobre «La Caldera»; en bici a 53,2 km, la de montaña sobre «3715 m». A 10 km no hay ninguna debajo. Y nunca
       una aclarada sin el compañero encima, ni una con él encima sin aclarar (las cajas en pantalla, ya quieto) */
    const etisDe = async pg => { await pg.waitForTimeout(450); return pg.evaluate(() => {
      const c = document.getElementById('tgc-isla-comp').getBoundingClientRect(), r = [];
      document.querySelectorAll('#tgc-mapa svg .tgc-isla-teide-t, #tgc-isla-alt, #tgc-mapa svg .tgc-isla-parada text').forEach(t => {
        const k = t.getBoundingClientRect(), encima = k.width > 0 && k.left < c.right && k.right > c.left && k.top < c.bottom && k.bottom > c.top;
        r.push({ n: t.textContent, encima, op: Number(getComputedStyle(t).opacity) });
      });
      return { aclaradas: r.filter(x => x.op < 0.5).map(x => x.n), malAclaradas: r.filter(x => (x.op < 0.5) !== x.encima).map(x => x.n + (x.encima ? ' (encima, sin aclarar)' : ' (aclarada sin nada encima)')), ops: r.map(x => x.n + ':' + x.op).join(',') };
    }); };
    await conComp([[0, 'senderismo', 300, 29.2]], [], { pie: 'persona', bici: 'carretera' }); const et1 = await etisDe(p27);
    prueba('a pie a 29,2 km, el senderista encima de «La Caldera»: la etiqueta se aclara; las demás, no', et1.aclaradas.indexOf('La Caldera') >= 0 && !et1.malAclaradas.length, JSON.stringify(et1));
    await conComp([[1, 'senderismo', 120, 10], [0, 'bici', 200, 43.2]], ['bici'], { pie: 'persona', bici: 'montana' }); const et2 = await etisDe(p27);
    prueba('en bici a 53,2 km, la de montaña encima de la altitud del Teide: «3715 m» se aclara; las que no tiene encima, no', et2.aclaradas.indexOf('3715 m') >= 0 && !et2.malAclaradas.length, JSON.stringify(et2));
    await conComp([[0, 'senderismo', 200, 10]], [], { pie: 'lagarto', bici: 'carretera' }); const et3 = await etisDe(p27);
    prueba('a 10 km, sin ninguna etiqueta debajo: ninguna aclarada (y «3715 m», que lo estaba, vuelve)', !et3.aclaradas.length && !et3.malAclaradas.length, JSON.stringify(et3));
    /* …y con «reducir movimiento», con el mapa ya pintado: ahí la app hace de cada cambio una transición de 0,01 ms y lo que se lee
       en el momento es lo de antes (la primera versión del arreglo iba un paso por detrás). A pie a 29,2 km; pulsar «En bici» (la
       bici, 24 km más: 53,2, la de montaña junto al Teide): «3715 m» aclarada y «La Caldera» ya no */
    {
      const cR = await contexto(b, { contexto: { reducedMotion: 'reduce' } }), pR = await cR.newPage(), eR = []; vigilar(pR, eR);
      await abrirApp(pR); await abrirPerfilCuerpo(pR); await suCuerpo(pR);
      await ejemplo(pR, { mov: [[1, 'senderismo', 300, 29.2], [0, 'bici', 60, 24]], gr: [], comp: { pie: 'persona', bici: 'montana' } });
      const r1 = await etisDe(pR);
      prueba('con «reducir movimiento», a pie a 29,2 km: «La Caldera» aclarada; las demás, no', r1.aclaradas.indexOf('La Caldera') >= 0 && !r1.malAclaradas.length, JSON.stringify(r1));
      await pR.click('#tgc-gr-ops .tgc-gr-op[data-gr="bici"]');
      const r2 = await etisDe(pR), cmp2 = await pR.evaluate(() => document.getElementById('tgc-isla-marca').getAttribute('data-comp') + ' ' + document.getElementById('tgc-isla-km').textContent);
      prueba('…y al pulsar «En bici» (la de montaña, 53,2 km): «3715 m» aclarada y «La Caldera» ya no, sin esperar a otro pintado', cmp2 === 'montana 53,2' && r2.aclaradas.indexOf('3715 m') >= 0 && r2.aclaradas.indexOf('La Caldera') < 0 && !r2.malAclaradas.length, cmp2 + ' ' + JSON.stringify(r2));
      prueba('…sin errores de página', !eR.length, eR.join(' | '));
      await cR.close();
    }
    const roto = await p27.evaluate(() => { localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, comp: { pie: 'gato', bici: '<b>' }, senderos: { 'prtf-1-mercedes-cruz-carmen': '2020-01-01', 'Mal Id': '2026-01-01', 'montana-blanca': '2999-01-01', 'sendero-chinyero': 'ayer' } })); TG_CUERPO.abrir(); return JSON.parse(localStorage.getItem('tenerife.cuerpo') || 'null'); });
    await p27.waitForTimeout(200);
    const v2 = await leer27();
    prueba('lo guardado roto: un compañero que no está → los de serie; de los senderos, solo el id bien escrito con su fecha (ni ids raros, ni fechas futuras, ni «ayer»)', v2.comp === 'persona' && /^persona\*/.test(v2.pie) && v2.de === '1 de ' + totalSend + ' senderos', JSON.stringify([v2.comp, v2.pie, v2.de, roto && roto.senderos]));

    /* «Senderos de la isla» */
    await vacio(p27); await p27.waitForTimeout(250);
    const s0 = await leer27();
    const zonaDe = await p27.evaluate(() => { const r = {}; document.querySelectorAll('#tgc-send-lista details').forEach(d => d.querySelectorAll('.tgc-send-op').forEach(b => { r[b.dataset.id] = d.dataset.zona; })); return r; });
    prueba('los senderos son los de la guía: ' + totalSend + ' filas (places[], «senderismo»), un punto en el mapa por cada uno menos las ' + grSend + ' etapas del GR 131 (que son la ruta)', totalSend >= 30 && s0.filas === totalSend && s0.puntos === totalSend - grSend && s0.sub === 'Los ' + totalSend + ' senderos de la guía. Márquelos cuando los haga y llegue al 100 %.', JSON.stringify([totalSend, s0.filas, s0.puntos, s0.sub]));
    prueba('por zonas, en este orden: Anaga, Teno, Teide, Norte y Sur, con su cuenta («0 de N»), que suman todos', /^anaga:0 de \d+,teno:0 de \d+,teide:0 de \d+,norte:0 de \d+,sur:0 de \d+$/.test(s0.zonas) && s0.zonas.split(',').reduce((a, z) => a + Number(z.split(' de ')[1]), 0) === totalSend, s0.zonas);
    prueba('cada sendero en su zona: PR-TF 1 en Anaga, Teno Alto en Teno, Montaña Blanca en Teide, Chinyero en Norte, el tramo 5 del GR 131 en Sur', zonaDe['prtf-1-mercedes-cruz-carmen'] === 'anaga' && zonaDe['sendero-teno-baracan'] === 'teno' && zonaDe['montana-blanca'] === 'teide' && zonaDe['sendero-chinyero'] === 'norte' && zonaDe['gr131-tramo5-vilaflor-arona'] === 'sur', JSON.stringify(zonaDe));
    prueba('sin ninguno: «0 %», «0 de ' + totalSend + ' senderos», la barra a cero', s0.pc.replace(/\s/g, '') === '0%' && s0.de === '0 de ' + totalSend + ' senderos' && s0.barra === '0%', JSON.stringify([s0.pc, s0.de, s0.barra]));
    await p27.evaluate(() => { document.querySelector('#tgc-send-lista details[data-zona="anaga"]').open = true; });
    await p27.click('#tgc-send-lista .tgc-send-op[data-id="prtf-1-mercedes-cruz-carmen"]'); await p27.waitForTimeout(150);
    const s1 = await leer27();
    const fila1 = await p27.evaluate(() => { const b = document.querySelector('#tgc-send-lista .tgc-send-op[data-id="prtf-1-mercedes-cruz-carmen"]'); return { pres: b.getAttribute('aria-pressed'), meta: b.querySelector('.tgc-send-meta').textContent, hoy: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }) }; });
    const pc1 = Math.floor(1 / totalSend * 100);
    prueba('marcar PR-TF 1: pulsado, «Hecho el (hoy)», ' + pc1 + ' % (hacia abajo), «1 de ' + totalSend + ' senderos», Anaga «1 de …», su punto del mapa en verde y guardado con la fecha de hoy', fila1.pres === 'true' && fila1.meta === 'Hecho el ' + fila1.hoy && s1.pc.replace(/\s/g, '') === pc1 + '%' && s1.de === '1 de ' + totalSend + ' senderos' && /^anaga:1 de /.test(s1.zonas) && s1.puntosHechos === 1 && s1.guardado.senderos['prtf-1-mercedes-cruz-carmen'] === await p27.evaluate(() => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }), JSON.stringify([fila1, s1.pc, s1.de, s1.zonas.split(',')[0], s1.puntosHechos]));
    await p27.click('#tgc-send-lista .tgc-send-op[data-id="prtf-1-mercedes-cruz-carmen"]'); await p27.waitForTimeout(120);
    const s2 = await leer27();
    prueba('…y desmarcarlo: vuelve a 0, sin punto verde y sin nada guardado', s2.de === '0 de ' + totalSend + ' senderos' && s2.puntosHechos === 0 && !Object.keys(s2.guardado.senderos).length, JSON.stringify([s2.de, s2.puntosHechos, s2.guardado.senderos]));
    /* el porcentaje, hacia abajo: con todos menos uno no dice 100 */
    const ids = await p27.evaluate(() => places.filter(p => p.category === 'senderismo').map(p => p.id));
    const conSend = async n => { await p27.evaluate(l => { const g = JSON.parse(localStorage.getItem('tenerife.cuerpo') || '{"v":1}'); g.senderos = {}; l.forEach(id => { g.senderos[id] = '2026-11-01'; }); localStorage.setItem('tenerife.cuerpo', JSON.stringify(g)); TG_CUERPO.abrir(); }, ids.slice(0, n)); await p27.waitForTimeout(150); return leer27(); };
    const casi = await conSend(totalSend - 1), todo = await conSend(totalSend);
    prueba('el porcentaje va hacia abajo: con ' + (totalSend - 1) + ' de ' + totalSend + ', «' + Math.floor((totalSend - 1) / totalSend * 100) + ' %» (no 100); con todos, «100 %», la barra llena y todas las zonas completas', casi.pc.replace(/\s/g, '') === Math.floor((totalSend - 1) / totalSend * 100) + '%' && todo.pc.replace(/\s/g, '') === '100%' && todo.barra === '100%' && await p27.evaluate(() => [...document.querySelectorAll('#tgc-send-lista details')].every(d => d.classList.contains('completa'))), JSON.stringify([casi.pc, todo.pc, todo.barra]));
    /* un punto del mapa lleva a su fila: abre su zona y la enfoca */
    await vacio(p27); await p27.waitForTimeout(200);
    await p27.evaluate(() => { const g = document.querySelector('#tgc-mapa .tgc-isla-sendero[data-id="sendero-teno-baracan"] .toque'); g.dispatchEvent(new MouseEvent('click', { bubbles: true })); });
    await p27.waitForTimeout(400);
    prueba('tocar un punto del mapa (Teno Alto): se abre Teno y la fila queda enfocada', await p27.evaluate(() => document.querySelector('#tgc-send-lista details[data-zona="teno"]').open && document.activeElement && document.activeElement.dataset.id === 'sendero-teno-baracan'));
    /* «Las cifras» y la política */
    /* 17-11-2026: el relieve es el MDT05 del IGN, con una nota (fuente.credito; su fuente.responsabilidad está vacía). Las notas
       que pide la licencia del relieve, las de su .json y solo esas, palabra por palabra; y el modelo que nombra el texto, el suyo */
    const rel = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', 'mapa', 'tenerife-relieve.json'), 'utf8')).fuente;
    const notasRel = [rel.credito, rel.responsabilidad].filter(Boolean);
    const modeloRel = rel.id === 'ign-mdt05' ? /modelo digital del terreno MDT05 del Instituto Geográfico Nacional/ : /Copernicus GLO-30/;
    prueba('«Las cifras»: el fondo del mapa (el relieve, ' + (rel.id === 'ign-mdt05' ? 'el MDT05 del IGN' : 'el Copernicus GLO-30') + '; OpenStreetMap ODbL; las líneas del mar no son profundidades) con ' + (notasRel.length === 1 ? 'la nota' : 'las ' + notasRel.length + ' notas') + ' de la licencia del relieve palabra por palabra; y de dónde salen los senderos', notasRel.length > 0 && notasRel.every(x => s0.cifrasMapa.indexOf('«' + x + '»') >= 0) && (s0.cifrasMapa.match(/«/g) || []).length === notasRel.length && modeloRel.test(s0.cifrasMapa) && (rel.id !== 'ign-mdt05' || !/Copernicus/.test(s0.cifrasMapa)) && /OpenStreetMap, ODbL/.test(s0.cifrasMapa) && /no profundidades/.test(s0.cifrasMapa) && s0.cifrasSend === 'Los senderos son los ' + totalSend + ' de la guía, con el nombre, el punto de salida y los datos de su ficha. Lo que marca como hecho lo apunta usted y se queda solo en este aparato.', s0.cifrasMapa.slice(0, 120));
    prueba('la política (es): los senderos marcados como hechos y el compañero de la travesía', await p27.evaluate(() => /los senderos que marque como hechos \(con su fecha\), el compañero que elija para la travesía/.test(UI_TX.ppDatosCuerpoTxt.es)));
    /* «Borrar los datos» se lleva el compañero y los senderos */
    await conComp([[0, 'caminar', 60, 5]], [], { pie: 'lagarto', bici: 'montana' });
    await p27.evaluate(() => { const g = JSON.parse(localStorage.getItem('tenerife.cuerpo')); g.senderos = { 'montana-blanca': '2026-11-01' }; localStorage.setItem('tenerife.cuerpo', JSON.stringify(g)); TG_CUERPO.abrir(); });
    await p27.waitForTimeout(150);
    await p27.evaluate(() => { document.getElementById('tgc-borrar').click(); document.getElementById('tgc-borrar-si').click(); }); await p27.waitForTimeout(250);
    const v3 = await leer27();
    prueba('«Borrar los datos de «Su cuerpo»» se lleva el compañero y los senderos (vuelve el senderista, 0 senderos)', v3.comp === 'persona' && /^0 de /.test(v3.de) && (!v3.guardado || !v3.guardado.senderos || !Object.keys(v3.guardado.senderos).length), JSON.stringify([v3.comp, v3.de]));
    /* el compañero anda mientras avanza: anotar 4 km a pie */
    await conComp([[1, 'caminar', 60, 10]], [], { pie: 'perro', bici: 'carretera' });
    await p27.click('#tgc-mov-btn'); await p27.waitForTimeout(350);
    await p27.click('#tgc-mov-tipos .tgc-tipo[data-tipo="caminar"]'); await p27.fill('#tgc-mov-km', '4'); await p27.dispatchEvent('#tgc-mov-km', 'change'); await p27.waitForTimeout(60);
    await p27.click('#tgc-mov-guardar'); await p27.waitForTimeout(300);
    const andando = await p27.evaluate(() => ({ anda: document.getElementById('tgc-isla-marca').classList.contains('anda'), comp: document.getElementById('tgc-isla-marca').getAttribute('data-comp'), anim: getComputedStyle(document.querySelector('#tgc-isla-comp .pierna-a')).animationName }));
    await p27.waitForTimeout(1700);
    const quieto = await p27.evaluate(() => ({ anda: document.getElementById('tgc-isla-marca').classList.contains('anda'), anim: getComputedStyle(document.querySelector('#tgc-isla-comp .pierna-a')).animationName }));
    prueba('anotar 4 km a pie: el presa canario anda mientras avanza (las patas se mueven) y a los 2 s se para', andando.anda && andando.comp === 'perro' && andando.anim === 'tgc-paso' && !quieto.anda && quieto.anim === 'none', JSON.stringify([andando, quieto]));
    /* de noche: el relieve de noche */
    await p27.click('#tgc-tema'); await p27.waitForTimeout(200);
    const n27 = await leer27();
    prueba('de noche: el relieve de noche a la vista y el de día escondido', n27.ims.join(',') === './datos/cuerpo/isla-relieve-dia.webp:none,./datos/cuerpo/isla-relieve-noche.webp:inline', n27.ims.join(','));
    await p27.click('#tgc-tema'); await p27.waitForTimeout(150);
    /* los once idiomas: nada vacío, nada en castellano fuera del castellano */
    const malos27 = [];
    for (const l of ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) {
      await idioma(p27, l);
      const r = await p27.evaluate(() => {
        const g = id => document.getElementById(id);
        return { tit: g('tgc-comp-l').textContent, ayuda: g('tgc-comp-ayuda').textContent, send: g('tgc-send-tit').textContent, sub: g('tgc-send-sub').textContent, de: g('tgc-send-de').textContent,
          nombres: [...document.querySelectorAll('#tgc-comp-pie .tgc-comp-nom, #tgc-comp-bici .tgc-comp-nom')].map(n => n.textContent), norte: g('tgc-isla-norte').textContent, alt: g('tgc-isla-alt').textContent,
          zonas: [...document.querySelectorAll('#tgc-send-lista .tgc-send-zn')].map(n => n.textContent), cifras: g('tgc-cifras-mapa').textContent };
      });
      const textos = [r.tit, r.ayuda, r.send, r.sub, r.de, r.norte, r.alt, r.cifras].concat(r.nombres);
      if (textos.some(t => !t || !t.trim())) malos27.push(l + ': vacío');
      if (l !== 'es' && [r.tit, r.ayuda, r.send, r.sub].some(t => /compañero|Senderos de la isla|Márquelos/.test(t))) malos27.push(l + ': castellano');
      if (/^zh/.test(l) && ![r.tit, r.send, r.sub, r.norte].every(t => /[一-鿿]/.test(t))) malos27.push(l + ': sin chino');
      if (l === 'bg' && ![r.tit, r.send, r.sub, r.norte].every(t => /[Ѐ-ӿ]/.test(t))) malos27.push(l + ': sin cirílico');
      if (r.zonas.length !== 5) malos27.push(l + ': zonas ' + r.zonas.length);
    }
    await idioma(p27, 'es');
    prueba('los textos del bloque 8 en los once idiomas: nada vacío, nada en castellano fuera del castellano, el chino en chino y el búlgaro en cirílico', malos27.length === 0, malos27.join(' | '));
    prueba('bloque 8: sin errores de página', e27.length === 0, e27.join(' | '));
    await c27.close();

    /* las celebraciones: el primero, el 25 % y el 100 % */
    const c27f = await contexto(b, { fiesta: true }), p27f = await c27f.newPage(), e27f = []; vigilar(p27f, e27f);
    await abrirApp(p27f); await abrirPerfilCuerpo(p27f); await suCuerpo(p27f); await vacio(p27f); await p27f.waitForTimeout(250);
    const fiesta = async () => { await p27f.waitForTimeout(450); const r = await p27f.evaluate(() => { const f = document.getElementById('tgc-fiesta'); const n = t => (t || '').replace(/\u00a0/g, ' '); return { abierta: !f.hidden, tit: n((f.querySelector('#tgc-fiesta-tit') || {}).textContent), txt: n((f.querySelector('#tgc-fiesta-txt') || {}).textContent), arte: !!f.querySelector('.tgc-send-arte') }; }); await p27f.keyboard.press('Escape'); await p27f.waitForTimeout(350); return r; };
    await p27f.evaluate(() => { document.querySelector('#tgc-send-lista details[data-zona="anaga"]').open = true; });
    await p27f.click('#tgc-send-lista .tgc-send-op[data-id="prtf-1-mercedes-cruz-carmen"]');
    const f1 = await fiesta();
    prueba('el primer sendero: la celebración «Su primer sendero» («PR-TF 1 · Las Mercedes — Cruz del Carmen: el primero de los ' + totalSend + ' senderos de la guía.»), con su dibujo', f1.abierta && f1.tit === 'Su primer sendero' && f1.txt === 'PR-TF 1 · Las Mercedes — Cruz del Carmen: el primero de los ' + totalSend + ' senderos de la guía.' && f1.arte, JSON.stringify(f1));
    const cuarto = Math.ceil(totalSend / 4);
    await p27f.evaluate(l => { const g = JSON.parse(localStorage.getItem('tenerife.cuerpo')); l.forEach(id => { g.senderos[id] = '2026-11-01'; }); localStorage.setItem('tenerife.cuerpo', JSON.stringify(g)); TG_CUERPO.abrir(); }, ids.filter(id => id !== 'prtf-1-mercedes-cruz-carmen' && id !== 'montana-blanca').slice(0, cuarto - 2));
    await p27f.waitForTimeout(200);
    await p27f.evaluate(() => { document.querySelector('#tgc-send-lista details[data-zona="teide"]').open = true; });
    await p27f.click('#tgc-send-lista .tgc-send-op[data-id="montana-blanca"]');
    const f2 = await fiesta();
    prueba('al pasar del 25 %: «El 25 % de los senderos» y «Lleva ' + cuarto + ' de ' + totalSend + '. Cada sendero, una parte nueva de la isla.»', f2.abierta && f2.tit === 'El 25 % de los senderos' && f2.txt === 'Lleva ' + cuarto + ' de ' + totalSend + '. Cada sendero, una parte nueva de la isla.', JSON.stringify(f2));
    await p27f.evaluate(l => { const g = JSON.parse(localStorage.getItem('tenerife.cuerpo')); l.forEach(id => { g.senderos[id] = '2026-11-01'; }); localStorage.setItem('tenerife.cuerpo', JSON.stringify(g)); TG_CUERPO.abrir(); }, ids.filter(id => id !== 'sendero-chinyero'));
    await p27f.waitForTimeout(200);
    await p27f.evaluate(() => { document.querySelector('#tgc-send-lista details[data-zona="norte"]').open = true; });
    await p27f.click('#tgc-send-lista .tgc-send-op[data-id="sendero-chinyero"]');
    const f3 = await fiesta();
    prueba('el último: «Todos los senderos» y «Ha hecho los ' + totalSend + ' senderos de la guía: el 100 %.»', f3.abierta && f3.tit === 'Todos los senderos' && f3.txt === 'Ha hecho los ' + totalSend + ' senderos de la guía: el 100 %.', JSON.stringify(f3));
    prueba('las celebraciones: sin errores de página', e27f.length === 0, e27f.join(' | '));
    await c27f.close();

    /* a 320 px, de noche y en los once idiomas: nada pasa del borde. Hasta el 18-11-2026 se miraba solo en alemán,
       búlgaro y polaco, y solo la vista de entrada; con las cajas a 16 px (nota 48, 4a), la zona del tiempo de «Hoy en
       la isla» se salía a 320 px en francés y el deporte en búlgaro. Ahora, en los once idiomas, «Cruce la isla» y
       «Senderos de la isla» como antes, y el panel entero en las cinco vistas, diciendo qué se sale (lo que va en una
       tira que se desliza de lado, como los sellos, aparte: no se sale, se desliza). Y también a 360 y 375 px (los
       anchos de muchos Android y del iPhone SE): ahí el botón de la postal se salía hasta 28 px en francés, alemán,
       neerlandés y búlgaro, y ya pasaba en la app publicada */
    const ANCHOS27 = [320, 360, 375];
    for (const w of ANCHOS27) {
      const c27b = await contexto(b, { contexto: { viewport: { width: w, height: 568 } } }), p27b = await c27b.newPage(), e27b = []; vigilar(p27b, e27b);
      await abrirApp(p27b); await abrirPerfilCuerpo(p27b); await suCuerpo(p27b);
      await p27b.click('#tgc-tema'); await p27b.waitForTimeout(150);
      await ejemplo(p27b, { mov: [[1, 'caminar', 60, 5], [0, 'bici', 60, 20]], gr: ['bici'], comp: { pie: 'perro', bici: 'montana' }, senderos: { 'montana-blanca': '2026-11-01' } });
      for (const l of ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) {
        await idioma(p27b, l); await p27b.waitForTimeout(150);
        const malVista = [];
        for (const m of ['m', 'a', 'c', 'e', 'p']) {
          await p27b.evaluate(m => document.getElementById('tgc-modo-' + m).click(), m); await p27b.waitForTimeout(150);
          await p27b.evaluate(() => document.querySelectorAll('#tgc-send-lista details').forEach(d => { d.open = true; }));
          const r = await p27b.evaluate(() => {
            const p = document.getElementById('cuerpo-panel'), b = p.getBoundingClientRect();
            const sale = n => { if (!n.getClientRects().length || n.closest('svg')) return false; const x = n.getBoundingClientRect(); return x.right > b.right + 0.5 || x.left < b.left - 0.5; };
            const enTira = n => { for (let a = n.parentElement; a && a !== p; a = a.parentElement) if (getComputedStyle(a).overflowX !== 'visible') return true; return false; };
            const nombre = n => n.id || (typeof n.className === 'string' ? n.className : '') || n.tagName;
            return { anchos: [...p.querySelectorAll('#tgc-isla *, #tgc-send *')].filter(sale).map(nombre).slice(0, 5),
              otros: [...p.querySelectorAll('*')].filter(n => sale(n) && !enTira(n)).map(nombre).slice(0, 5), psw: p.scrollWidth, pcw: p.clientWidth };
          });
          if (m === 'm') prueba('a ' + w + ' px, de noche, en ' + l + ': «Cruce la isla» (con las dos filas del compañero) y «Senderos de la isla» (todas las zonas abiertas) sin desborde', r.anchos.length === 0, r.anchos.join(','));
          if (r.psw > r.pcw || r.otros.length) malVista.push(m + ': ' + r.psw + '>' + r.pcw + ' ' + r.otros.join(','));
        }
        prueba('a ' + w + ' px, de noche, en ' + l + ': nada de «Su cuerpo» pasa del borde, en sus cinco vistas (con las cajas a 16 px, y la postal)', malVista.length === 0, malVista.join(' | '));
      }
      prueba('a ' + w + ' px: sin errores de página', e27b.length === 0, e27b.join(' | '));
      await c27b.close();
    }
  }

  // 28. (10-11-2026, #99; Jerome: «Que todo sea juntos») la pestaña «Evolución»: «Sus datos» y «Su evolución» del perfil,
  //     dentro de «Su cuerpo». En la pestaña Cuerpo del perfil, solo la tarjeta; la barra, de cinco, en orden y sin
  //     rótulos cortados (360 y 390 px, once idiomas); las dos tarjetas, prestadas (las mismas, no una copia), con los
  //     colores de Día y de Noche; los km, juntos: los de antes del perfil (con «Borrar») y los de «Anotar
  //     movimiento» (con el nombre de su deporte; el surf, sin km, no cuenta); «Anotar movimiento» abre la hoja y lo
  //     anotado suma; un peso guardado avisa en el aviso de «Su cuerpo»; al cerrar, vuelven al perfil, ocultas; al
  //     volver a abrir, otra vez en «Evolución»; un tipo de deporte con HTML no entra; y sin TG_PERFIL.prestar (el
  //     prototipo), la pestaña no sale
  {
    const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const hace = n => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
    const perfil = { v: 1, nombre: 'Alex', avatar: '', unidades: 'metric', altura_cm: 178, nacimiento: 1990, objetivo_kg: 78, creado: hace(30), rango: 30, tab: 'km', pestana: 'cuerpo',
      medidas: [0, 3, 6, 9].map(n => ({ d: hace(n), kg: 80 - n / 10 })), km: [{ id: 'antes-1-a1b2c3d4e5f6', d: hace(2), km: 4.2 }, { id: 'antes-2-a1b2c3d4e5f6', d: hace(20), km: 10 }] };
    const T0 = Date.now() - 3600e3;
    const cuerpo = { v: 1, series: [], gr: [], mov: [[0, 'bici', 60, 24], [1, 'senderismo', 300, 29.2], [3, 'nadar', 30, 0.05], [0, 'surf', 90, 0], [4, '<img src=x onerror=alert(1)>', 30, 7]]
      .map((x, i) => ({ d: hace(x[0]), tipo: x[1], min: x[2], km: x[3], int: 'm', t: T0 + i })) };
    /* los de «Su cuerpo» que valen: 24 + 29,2 + 0,05 (el tipo con HTML no es un deporte de la lista: «Su cuerpo» no lo lee).
       En metros, como los cuenta el perfil: 4,2 + 24 + 29,2 + 0,05 son 57.450 m, «57,5 km» (con los decimales de la
       máquina daba 57,4499… y salía «57,4») */
    const M = { total: 4200 + 10000 + 24000 + 29200 + 50, siete: 4200 + 24000 + 29200 + 50, hoy: 24000 };
    const NOMBRE = { es: 'Evolución', en: 'Progress', fr: 'Évolution', de: 'Verlauf', it: 'Progressi', nl: 'Voortgang', zh: '进展', zht: '進展', bg: 'Напредък', pl: 'Postępy', ro: 'Evoluție' };
    const TOT = { es: 'Total', en: 'Total', fr: 'Total', de: 'Gesamt', it: 'Totale', nl: 'Totaal', zh: '累计', zht: '累計', bg: 'Общо', pl: 'Łącznie', ro: 'Total' };
    const c28 = await contexto(b), p28 = await c28.newPage(), e28 = []; vigilar(p28, e28);
    await c28.addInitScript(([p, c]) => { try { if (!sessionStorage.getItem('s28')) { localStorage.setItem('tenerife.perfil', p); localStorage.setItem('tenerife.cuerpo', c); sessionStorage.setItem('s28', '1'); } } catch (e) {} },
      [JSON.stringify(perfil), JSON.stringify(cuerpo)]);
    await abrirApp(p28); await abrirPerfilCuerpo(p28);
    await p28.waitForFunction(() => window.TG_CUERPO, null, { timeout: 15000 }); await p28.waitForTimeout(200);
    const tab = await p28.evaluate(() => ({ datos: document.getElementById('tgp-datos').hidden, evo: document.getElementById('tgp-evo').hidden, tarjeta: !!document.getElementById('tgp-cuerpo').getClientRects().length,
      padre: document.getElementById('tgp-datos').parentNode.id }));
    prueba('28: en la pestaña Cuerpo del perfil, solo la tarjeta de «Su cuerpo» («Sus datos» y «Su evolución», ocultas en su sitio)', tab.datos && tab.evo && tab.tarjeta && tab.padre === 'tgp-p-cuerpo', JSON.stringify(tab));
    await suCuerpo(p28);
    const barra = () => p28.evaluate(() => [...document.querySelectorAll('#tgc-modos button')].filter(x => x.getClientRects().length).map(x => {
      const t = x.querySelector('.txt'), rg = document.createRange(); rg.selectNodeContents(t);
      const lineas = new Set([...rg.getClientRects()].map(q => Math.round(q.top))).size;
      return { id: x.id, txt: t.textContent, partida: lineas > 1 && !/\s/.test(t.textContent.trim()), fuera: t.scrollWidth > t.clientWidth + 1 || x.scrollWidth > x.clientWidth + 1 };
    }));
    const b0 = await barra();
    prueba('28: la barra, de cinco y en orden: Músculos · Aspecto · Comida · Evolución · Preguntar', b0.map(x => x.id).join() === 'tgc-modo-m,tgc-modo-a,tgc-modo-c,tgc-modo-e,tgc-modo-p', b0.map(x => x.txt).join(' · '));
    await p28.evaluate(() => { window.__antes28 = [document.getElementById('tgp-datos'), document.getElementById('tgp-evo')]; });
    await p28.click('#tgc-modo-e'); await p28.waitForTimeout(300);
    const v = await p28.evaluate(() => {
      const nodos = window.__antes28;
      const m = document.getElementById('tgc-evo-montaje'), d = document.getElementById('tgp-datos'), e = document.getElementById('tgp-evo');
      return { vista: !document.getElementById('tgc-vista-evolucion').hidden, escena: document.getElementById('tgc-escena').hidden, pulsado: document.getElementById('tgc-modo-e').getAttribute('aria-pressed'),
        dentro: m.contains(d) && m.contains(e) && !d.hidden && !e.hidden, mismos: d === nodos[0] && e === nodos[1], unaVez: document.querySelectorAll('#tgp-datos, #tgp-evo').length === 2,
        fondo: getComputedStyle(e).backgroundColor, titulo: getComputedStyle(e.querySelector('h2')).color };
    });
    prueba('28: «Evolución»: las dos tarjetas del perfil dentro (las mismas, sin copia), sin la escena, con el botón pulsado', v.vista && v.escena && v.pulsado === 'true' && v.dentro && v.mismos && v.unaVez, JSON.stringify(v));
    prueba('28: de Día, con los colores de «Su cuerpo»: la tarjeta blanca y el título en su tinta', v.fondo === 'rgb(255, 255, 255)' && v.titulo === 'rgb(18, 35, 58)', v.fondo + ' / ' + v.titulo);
    /* los km, juntos */
    await p28.click('#tgp-evo-tabs [data-tab="km"]'); await p28.waitForTimeout(250);
    const km = () => p28.evaluate(() => ({ v: [...document.querySelectorAll('#tgp-km-tiles .tgp-tile .v')].map(t => t.textContent), k: [...document.querySelectorAll('#tgp-km-tiles .tgp-tile .k')].map(t => t.textContent),
      filas: [...document.querySelectorAll('#tgp-km-log li')].map(li => ({ km: li.children[1].textContent, x: !!li.querySelector('.x'), q: (li.querySelector('.q') || {}).textContent || '' })),
      html: !!document.querySelector('#tgp-evo img, #tgp-evo [onerror]') }));
    const f = m => new Intl.NumberFormat('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(Math.round(m / 100) / 10) + ' km';
    const k1 = await km();
    prueba('28: los km juntos: 7 días, hoy y «Total» (los de antes y los de «Anotar movimiento»; el surf, sin km, y el tipo con HTML, fuera)', JSON.stringify(k1.v) === JSON.stringify([f(M.siete), f(M.hoy), f(M.total)]) && k1.v[0] === '57,5 km' && k1.k[2] === 'Total', JSON.stringify(k1));
    prueba('28: la lista: los de antes con «Borrar»; los de «Su cuerpo», con el nombre de su deporte; sin HTML de nadie', k1.filas.length === 5 && k1.filas.filter(x => x.x).length === 2 &&
      k1.filas.filter(x => !x.x).map(x => x.q).join() === 'Bici,Senderismo,Nadar' && !k1.html, JSON.stringify(k1.filas));
    /* «Anotar movimiento»: la hoja; caminar, con sus km, y el total sube */
    await p28.click('#tgp-km-anotar'); await p28.waitForTimeout(400);
    const h = await p28.evaluate(() => ({ hoja: !document.getElementById('tgc-hoja').hidden, mov: !document.getElementById('tgc-pag-mov').hidden }));
    await p28.click('#tgc-mov-tipos .tgc-tipo[data-tipo="caminar"]'); await p28.waitForTimeout(150);
    const kmC = await p28.evaluate(() => Number(String(document.getElementById('tgc-mov-km').value).replace(',', '.')));
    await p28.click('#tgc-mov-guardar'); await p28.waitForTimeout(500);
    const k2 = await km(), foco = await p28.evaluate(() => document.activeElement && document.activeElement.id);
    prueba('28: «Anotar movimiento» abre la hoja de «Su cuerpo»; lo anotado (caminar, ' + kmC + ' km) suma en el momento, y el foco vuelve al botón', h.hoja && h.mov && kmC > 0 &&
      k2.v[2] === f(M.total + Math.round(kmC * 1000)) && k2.filas[0].q === 'Caminar' && foco === 'tgp-km-anotar', JSON.stringify({ h, k2: k2.v, primera: k2.filas[0], foco }));
    /* un peso: «Guardado ✓», en el aviso de «Su cuerpo» */
    await p28.click('#tgp-evo-tabs [data-tab="peso"]'); await p28.waitForTimeout(150);
    await p28.fill('#tgp-peso-nuevo', '79,6'); await p28.click('#tgp-add-peso button[type="submit"]'); await p28.waitForTimeout(250);
    const av = await p28.evaluate(() => ({ t: document.getElementById('tgc-toast').classList.contains('show') ? document.getElementById('tgc-toast-txt').textContent : '', esp: tx('perfilGuardado'),
      kg: (JSON.parse(localStorage.getItem('tenerife.perfil')).medidas || []).filter(m => m.kg === 79.6).length }));
    prueba('28: un peso guardado en «Evolución» se guarda en el perfil, y «Guardado ✓» sale en el aviso de «Su cuerpo»', av.t === av.esp && av.kg === 1, JSON.stringify(av));
    /* Noche */
    await p28.click('#tgc-tema'); await p28.waitForTimeout(200);
    const n = await p28.evaluate(() => ({ fondo: getComputedStyle(document.getElementById('tgp-evo')).backgroundColor, titulo: getComputedStyle(document.querySelector('#tgp-evo h2')).color,
      esquema: getComputedStyle(document.getElementById('tgc-evo-montaje')).colorScheme }));
    await p28.click('#tgc-tema'); await p28.waitForTimeout(150);
    prueba('28: de Noche, también los de «Su cuerpo»: la tarjeta en su azul de noche, el título claro y los controles oscuros', n.fondo === 'rgb(27, 35, 48)' && n.titulo === 'rgb(240, 236, 228)' && n.esquema === 'dark', JSON.stringify(n));
    /* los once idiomas: la barra a 390 y a 360, y los textos de las dos tarjetas */
    const malI = [];
    for (const L of Object.keys(NOMBRE)) {
      await idioma(p28, L); await p28.waitForTimeout(150);
      await p28.click('#tgp-evo-tabs [data-tab="km"]'); await p28.waitForTimeout(120);
      for (const w of [390, 360]) {
        await p28.setViewportSize({ width: w, height: 844 }); await p28.waitForTimeout(120);
        (await barra()).filter(x => x.partida || x.fuera).forEach(x => malI.push(L + '@' + w + ' barra: ' + x.txt));
      }
      const r = await p28.evaluate(() => {
        const m = document.getElementById('tgc-evo-montaje'), out = [];
        m.querySelectorAll('[data-tx]').forEach(n => { if (n.getClientRects().length && !n.textContent.trim()) out.push('vacío ' + n.getAttribute('data-tx')); });
        const w = document.createTreeWalker(m, NodeFilter.SHOW_TEXT); let t;
        while ((t = w.nextNode())) { const s = t.data.trim(); if (s && /\b(perfil|cuerpo|medida)[A-Z]\w+/.test(s)) out.push('clave ' + s); }
        m.querySelectorAll('*').forEach(e => { if (!e.getClientRects().length || e.closest('svg, .tgp-tip')) return; const q = e.getBoundingClientRect(); if (q.right > innerWidth + 1 || q.left < -1) out.push('fuera ' + (e.id || e.className)); });
        return { out, nombre: document.querySelector('#tgc-modo-e .txt').textContent, total: document.querySelectorAll('#tgp-km-tiles .tgp-tile .k')[2].textContent,
          anotar: document.querySelector('#tgp-km-anotar span').textContent, hoja: tx('cuerpoMovAnotar') };
      });
      r.out.forEach(x => malI.push(L + ': ' + x));
      if (r.nombre !== NOMBRE[L]) malI.push(L + ': la pestaña dice «' + r.nombre + '»');
      if (r.total !== TOT[L]) malI.push(L + ': «Total» dice «' + r.total + '»');
      if (r.anotar !== r.hoja) malI.push(L + ': el botón dice «' + r.anotar + '» y la hoja «' + r.hoja + '»');
    }
    await idioma(p28, 'es'); await p28.setViewportSize({ width: 390, height: 844 }); await p28.waitForTimeout(150);
    prueba('28: en los once idiomas: la pestaña con su nombre, sin cortar a 390 ni a 360 px; «Total» y «Anotar movimiento» (el mismo de la hoja), traducidos; nada vacío, ninguna clave suelta, nada fuera', !malI.length, malI.slice(0, 8).join(' | '));
    /* cerrar: vuelven al perfil, ocultas; al abrir otra vez, en «Evolución» y prestadas otra vez */
    await p28.keyboard.press('Escape'); await p28.waitForTimeout(400);
    const c1 = await p28.evaluate(() => ({ abierto: TG_CUERPO.abierto(), padres: [document.getElementById('tgp-datos').parentNode.id, document.getElementById('tgp-evo').parentNode.id].join(),
      ocultas: document.getElementById('tgp-datos').hidden && document.getElementById('tgp-evo').hidden, clase: document.getElementById('tgc-evo-montaje').classList.contains('tgp'), perfil: !document.getElementById('perfil-panel').hidden }));
    prueba('28: al cerrar «Su cuerpo» (Escape), las dos vuelven a la pestaña Cuerpo del perfil, ocultas, y el perfil sigue abierto', !c1.abierto && c1.padres === 'tgp-p-cuerpo,tgp-p-cuerpo' && c1.ocultas && !c1.clase && c1.perfil, JSON.stringify(c1));
    await suCuerpo(p28);
    const c2 = await p28.evaluate(() => ({ e: document.getElementById('tgc-modo-e').getAttribute('aria-pressed'), dentro: document.getElementById('tgc-evo-montaje').contains(document.getElementById('tgp-evo')) }));
    prueba('28: al volver a abrir, sigue en «Evolución», con las dos dentro', c2.e === 'true' && c2.dentro, JSON.stringify(c2));
    /* sin TG_PERFIL.prestar (como en el prototipo): la pestaña no sale y no se puede pedir */
    await p28.keyboard.press('Escape'); await p28.waitForTimeout(300);
    const sin = await p28.evaluate(() => {
      const p = TG_PERFIL.prestar; TG_PERFIL.prestar = undefined;
      TG_CUERPO.abrir({ modo: 'evolucion' });
      const r = { boton: document.getElementById('tgc-modo-e').hidden, musculos: document.getElementById('tgc-modo-m').getAttribute('aria-pressed'), vista: document.getElementById('tgc-vista-evolucion').hidden };
      TG_CUERPO.cerrar(); TG_PERFIL.prestar = p; return r;
    });
    await p28.waitForTimeout(300);
    prueba('28: sin TG_PERFIL.prestar (el prototipo), «Evolución» no sale, y pedirla abre «Músculos»', sin.boton && sin.musculos === 'true' && sin.vista, JSON.stringify(sin));
    prueba('28: sin errores de página', e28.length === 0, e28.join(' | '));
    await c28.close();
  }

  // 29. (12-11-2026, #120; Jérôme: «A y B si») «¿Qué entreno hoy?» en «Músculos», con lo anotado: cada grupo dos veces
  //     por semana, la segunda cuando ya están todos, y nunca antes de 48 horas (lo de hoy o de ayer descansa); delante,
  //     los prioritarios de su deporte y luego el que hace más que no se trabaja; el caso de Jérôme (pecho el lunes: el
  //     miércoles no sale pecho); el sitio de cada día (en casa, con el material que marque), guardado y con los
  //     ejercicios de ese sitio al abrir un grupo; «¿Por qué?», con las dos respuestas y sus fuentes; once idiomas; y lo
  //     guardado que no vale, fuera
  {
    const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const hace = n => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
    const c29 = await contexto(b), p29 = await c29.newPage(), e29 = []; vigilar(p29, e29);
    await abrirApp(p29); await abrirPerfilCuerpo(p29); await suCuerpo(p29);
    const G29 = await p29.evaluate(() => TG_FIGURA.GRUPOS.slice());
    /* filas [hace cuántos días, grupo, series]; lo demás (deporte, sitio, material) tal cual */
    const poner = (filas, extra) => p29.evaluate(([f, ex]) => {
      const T0 = Date.now() - 5e6;
      localStorage.setItem('tenerife.cuerpo', JSON.stringify(Object.assign({ v: 1, series: f.map((x, i) => ({ d: x[0], g: x[1], n: x[2], t: T0 + i })) }, ex || {})));
      TG_CUERPO.abrir();
    }, [filas.map(x => [hace(x[0]), x[1], x[2]]), extra || null]).then(() => p29.waitForTimeout(200));
    const nombres = () => p29.evaluate(() => Object.fromEntries([...document.querySelectorAll('#tgc-lista .tgc-fila')].map(b => [b.dataset.g, b.querySelector('.tgc-fila-nom').firstChild.textContent])));
    const plan = () => p29.evaluate(() => ({
      abierto: !document.getElementById('tgc-plan-cuerpo').hidden, exp: document.getElementById('tgc-plan-btn').getAttribute('aria-expanded'),
      btn: document.getElementById('tgc-plan-btn-txt').textContent, res: document.getElementById('tgc-plan-resumen').textContent,
      tit: document.getElementById('tgc-plan-tit').textContent, txt: document.getElementById('tgc-plan-txt').textContent,
      lista: !document.getElementById('tgc-plan-lista').hidden,
      grupos: [...document.querySelectorAll('#tgc-plan-lista .tgc-plan-g')].map(b => b.dataset.g),
      prio: [...document.querySelectorAll('#tgc-plan-lista .tgc-plan-g.prio')].map(b => b.dataset.g),
      metas: Object.fromEntries([...document.querySelectorAll('#tgc-plan-lista .tgc-plan-g')].map(b => [b.dataset.g, b.querySelector('.tgc-plan-g-meta').textContent])),
      desc: document.getElementById('tgc-plan-descansan').hidden ? null : document.getElementById('tgc-plan-descansan').textContent,
      sitios: [...document.querySelectorAll('#tgc-plan-sitios button')].map(b => b.dataset.sitio + ':' + b.getAttribute('aria-pressed')),
      casaTxt: (document.querySelector('#tgc-plan-sitios [data-sitio="casa"]') || {}).textContent,
      mat: !document.getElementById('tgc-plan-mat').hidden, matAbierto: document.getElementById('tgc-plan-mat').open,
      matSel: document.getElementById('tgc-plan-mat-sel').hidden ? null : document.getElementById('tgc-plan-mat-sel').textContent, mats: [...document.querySelectorAll('#tgc-plan-mats button')].map(b => b.dataset.mat + ':' + b.getAttribute('aria-pressed')),
      donde: document.getElementById('tgc-plan-donde').textContent, porque: document.getElementById('tgc-plan-porque').textContent }));
    const abrirPlan = async () => { if (!(await plan()).abierto) { await p29.click('#tgc-plan-btn'); await p29.waitForTimeout(250); } };
    const N = await nombres();
    const lis = gs => gs.map(g => N[g]).join(', ');
    const D48 = 'Para un mismo grupo, el ACSM (2011) aconsejaba al menos 48 horas entre sesiones.';
    const OMS = 'La OMS recomienda a los adultos ejercicios de fuerza al menos 2 días por semana, con todos los grupos musculares principales, y de 5 a 17 años, al menos 3 días.';
    const SUAVE = 'Descansar no es estar quieto: caminar o moverse suave en los días libres también suma para la salud.';
    const sin = (gs, quita) => gs.filter(g => quita.indexOf(g) < 0);

    // sin nada anotado: un primer día de cuerpo completo, con los seis grupos del asistente y el nivel inicial
    await poner([]);
    const NADA = ['pecho', 'dorsal', 'hombros', 'core', 'cuadriceps', 'isquios'];
    const p0 = await plan();
    prueba('29: el botón «¿Qué entreno hoy?», cerrado, con «Para hoy: …» debajo', p0.btn === '¿Qué entreno hoy?' && !p0.abierto && p0.exp === 'false' && p0.res === 'Para hoy: ' + lis(NADA) + '.', JSON.stringify(p0));
    await abrirPlan();
    const p0b = await plan();
    prueba('29: sin nada anotado, «Hoy le tocan» los seis del primer día, de nivel inicial; nadie descansa', p0b.abierto && p0b.exp === 'true' && p0b.tit === 'Hoy le tocan' &&
      p0b.txt === 'Todavía no tiene nada anotado. Para empezar, un día de cuerpo completo con ejercicios de nivel inicial:' && JSON.stringify(p0b.grupos) === JSON.stringify(NADA) && p0b.desc === null, JSON.stringify(p0b));
    prueba('29: «¿Dónde entrena hoy?», cuatro sitios y ninguno elegido; el material, escondido', p0b.donde === '¿Dónde entrena hoy?' &&
      p0b.sitios.join() === 'gimnasio:false,casa:false,fuera:false,calistenia:false' && p0b.casaTxt === 'En casa' && !p0b.mat && p0b.porque === '¿Por qué?', JSON.stringify(p0b));
    await p29.click('#tgc-plan-lista [data-g="pecho"]'); await p29.waitForSelector('.tgc-ej-fila', { timeout: 8000 }); await p29.waitForTimeout(150);
    const h0 = await p29.evaluate(() => ({ tit: document.getElementById('tgc-hoja-tit').textContent, niv: document.querySelector('#tgc-ej-niv [aria-pressed="true"]').dataset.v,
      ent: document.querySelector('#tgc-ej-ent [aria-pressed="true"]').dataset.v, niveles: [...new Set([...document.querySelectorAll('.tgc-ej-fila .tgc-ej-niv')].map(e => e.textContent))] }));
    prueba('29: el primer día, «Pecho» abre su hoja con el nivel inicial y todos los sitios', h0.tit === N.pecho && h0.niv === '1' && h0.ent === 'todos' && h0.niveles.join() === 'Inicial', JSON.stringify(h0));
    await p29.keyboard.press('Escape'); await p29.waitForTimeout(250);

    // el caso de Jérôme: pecho el lunes; el miércoles (dos días después) no sale pecho, y no descansa (ya pasaron 48 h)
    await poner([[2, 'pecho', 4]]);
    const p1 = await plan();
    prueba('29: Jérôme: pecho hace 2 días; hoy no sale pecho, salen los otros 11 y nadie descansa', JSON.stringify(p1.grupos) === JSON.stringify(sin(G29, ['pecho'])) && p1.desc === null &&
      p1.txt === 'Los grupos sin series en los últimos 7 días.', JSON.stringify(p1));

    // hoy o ayer: descansa (48 horas); los demás, primero el que hace más que no se trabaja
    await poner([[0, 'pecho', 3], [1, 'dorsal', 3], [3, 'hombros', 3], [20, 'biceps', 3], [12, 'triceps', 3], [9, 'core', 3]].concat(sin(G29, ['pecho', 'dorsal', 'hombros', 'biceps', 'triceps', 'core']).map(g => [8, g, 2])));
    const p2 = await plan();
    const esp2 = ['biceps', 'triceps', 'core'].concat(sin(G29, ['pecho', 'dorsal', 'hombros', 'biceps', 'triceps', 'core']));
    prueba('29: el que hace más que no se trabaja, primero (20, 12 y 9 días; los de 8, en su orden)', JSON.stringify(p2.grupos) === JSON.stringify(esp2), JSON.stringify(p2.grupos));
    prueba('29: lo de hoy y ayer descansa: «Descansan hoy (los trabajó ayer u hoy): Pecho, Dorsales.» y las 48 horas del ACSM', p2.desc === 'Descansan hoy (los trabajó ayer u hoy): ' + lis(['pecho', 'dorsal']) + '. ' + D48, p2.desc);
    prueba('29: cada grupo dice cuándo se trabajó por última vez', p2.metas.biceps.indexOf('hace 20 días') >= 0 && p2.metas.core.indexOf('hace 9 días') >= 0, JSON.stringify(p2.metas));

    // todos una vez: la segunda vuelta, sin los que llevan dos días ni los de hoy y ayer
    await poner(G29.map(g => [3, g, 3]).concat([[1, 'pecho', 3], [1, 'espalda_alta', 3]]));
    const p3 = await plan();
    prueba('29: con los 12 trabajados, la segunda vez: los que llevan un día, sin los que descansan', JSON.stringify(p3.grupos) === JSON.stringify(sin(G29, ['pecho', 'espalda_alta'])) &&
      p3.tit === 'Hoy le tocan' && p3.txt === 'Ya ha trabajado los 12 grupos en los últimos 7 días; estos, un solo día. ' + OMS && p3.res === 'Para hoy: ' + lis(sin(G29, ['pecho', 'espalda_alta'])) + '.', JSON.stringify(p3));
    // todos ayer: lo que queda descansa
    await poner(G29.map(g => [1, g, 3]));
    const p4 = await plan();
    prueba('29: todo trabajado ayer: «Hoy, descanso», sin lista, y descansan los 12', p4.tit === 'Hoy, descanso' && !p4.lista && p4.grupos.length === 0 && p4.res === 'Hoy, descanso o actividad suave.' &&
      p4.txt === 'Lo que le queda lo trabajó ayer u hoy. ' + SUAVE && p4.desc === 'Descansan hoy (los trabajó ayer u hoy): ' + lis(G29) + '. ' + D48, JSON.stringify(p4));
    // todos dos días: hecho
    await poner(G29.map(g => [5, g, 3]).concat(G29.map(g => [3, g, 3])));
    const p5 = await plan();
    prueba('29: los 12 con dos días o más: «Hoy, descanso» y nadie descansa por las 48 horas', p5.tit === 'Hoy, descanso' && p5.grupos.length === 0 && p5.desc === null &&
      p5.txt === 'Ha trabajado los 12 grupos al menos 2 días en los últimos 7. ' + SUAVE, JSON.stringify(p5));

    // con un deporte: sus prioritarios delante (la misma marca que la lista de los 12)
    const dep = await p29.evaluate(() => [...document.querySelectorAll('#tgc-dep-sel option')].map(o => o.value).filter(Boolean)[0]);
    await poner([[2, 'pecho', 4]], { deporte: dep });
    const prio = await p29.evaluate(() => [...document.querySelectorAll('#tgc-lista .tgc-fila.prio')].map(b => b.dataset.g));
    const p6 = await plan();
    const esp6 = prio.filter(g => g !== 'pecho').concat(sin(G29, prio.concat(['pecho'])));
    prueba('29: con «' + dep + '», sus prioritarios delante y marcados, y la frase que lo dice', prio.length > 0 && JSON.stringify(p6.grupos) === JSON.stringify(esp6) &&
      JSON.stringify(p6.prio) === JSON.stringify(prio.filter(g => g !== 'pecho')) && p6.txt === 'Los grupos sin series en los últimos 7 días. Delante, los prioritarios para su deporte.', JSON.stringify({ prio, p6 }));

    // el sitio del día y el material de casa: se guardan y filtran los ejercicios (nota 37: con la lista ya revisada y sin
    // nada marcado; lo que sale marcado de entrada lo mira la prueba 37)
    await poner([[0, 'pecho', 3]], { material: [], matRev: 1 });
    const datos29 = await p29.evaluate(async () => (await (await fetch('datos/cuerpo/ejercicios.json')).json()).ejercicios);
    const cuenta = (g, f) => datos29.filter(x => x.g.includes(g) && f(x)).length;
    /* (bloque 35) en casa, además, nada de correr ni desplazarse (patrón «locomocion») */
    const casaCon = tiene => x => x.p !== 'locomocion' && x.m.every(m => m === 'ninguno' || m === 'pared' || tiene.includes(m));
    await p29.click('#tgc-plan-sitios [data-sitio="gimnasio"]'); await p29.waitForTimeout(150);
    const p7 = await plan();
    prueba('29: «Gimnasio», elegido y guardado; cada grupo con sus ejercicios de gimnasio', p7.sitios.join() === 'gimnasio:true,casa:false,fuera:false,calistenia:false' &&
      await p29.evaluate(() => JSON.parse(localStorage.getItem('tenerife.cuerpo')).sitio === 'gimnasio') && p7.metas.dorsal.indexOf(cuenta('dorsal', x => x.e.includes('gimnasio')) + ' ejercicios') === 0, JSON.stringify(p7.metas));
    await p29.click('#tgc-plan-sitios [data-sitio="casa"]'); await p29.waitForTimeout(150);
    const p8 = await plan();
    /* (bloque 35) 22 materiales (con botellas, silla, toalla, mochila, mesa y cubo), y dorsales ya tiene ejercicios sin material;
       «ningún ejercicio con lo que tiene», en la 36 con el catálogo de antes */
    const nDor0 = cuenta('dorsal', casaCon([]));
    prueba('29: «En casa»: «¿Qué tiene en casa?», abierto, con 22 materiales sin marcar; dorsales, los ' + nDor0 + ' que no necesitan nada', p8.mat && p8.matAbierto && p8.matSel === null && p8.mats.length === 22 && p8.mats.every(m => /:false$/.test(m)) &&
      nDor0 > 0 && p8.metas.dorsal.indexOf(nDor0 + ' ejercicio') === 0, JSON.stringify(p8));
    await p29.click('#tgc-plan-mats [data-mat="barra_dominadas"]'); await p29.waitForTimeout(150);
    const p9 = await plan(), nDor = cuenta('dorsal', casaCon(['barra_dominadas']));
    prueba('29: con la barra de dominadas, dorsales ya tiene ' + nDor + ' ejercicios, el material se guarda y la lista sigue abierta mientras marca', nDor > nDor0 && p9.metas.dorsal.indexOf(nDor + ' ejercicio') === 0 &&
      p9.matAbierto && p9.matSel === 'Barra de dominadas' &&
      JSON.stringify(await p29.evaluate(() => JSON.parse(localStorage.getItem('tenerife.cuerpo')).material)) === '["barra_dominadas"]', JSON.stringify(p9.metas));
    await p29.click('#tgc-plan-lista [data-g="dorsal"]'); await p29.waitForSelector('.tgc-ej-fila', { timeout: 8000 }); await p29.waitForTimeout(150);
    const h9 = await p29.evaluate(() => ({ ent: document.querySelector('#tgc-ej-ent [aria-pressed="true"]').dataset.v, ids: [...document.querySelectorAll('.tgc-ej-fila')].map(b => b.dataset.id),
      ayuda: document.getElementById('tgc-ej-casa-ayuda').hidden ? null : document.getElementById('tgc-ej-casa-ayuda').textContent }));
    const esp9 = datos29.filter(x => x.g.includes('dorsal') && casaCon(['barra_dominadas'])(x)).map(x => x.id);
    prueba('29: «Dorsales» abre su hoja «En casa», con esos ejercicios y la frase que lo explica', h9.ent === 'casa' && JSON.stringify(h9.ids) === JSON.stringify(esp9) &&
      h9.ayuda === 'En casa: los ejercicios con el material que marcó en «¿Qué entreno hoy?».', JSON.stringify(h9));
    await p29.keyboard.press('Escape'); await p29.waitForTimeout(250);

    // al volver otro día con el material ya marcado, la lista sale plegada y la línea dice lo marcado
    await p29.evaluate(() => { TG_CUERPO.cerrar(); }); await p29.waitForTimeout(300);
    await p29.reload({ waitUntil: 'load' }); await abrirApp(p29); await abrirPerfilCuerpo(p29); await suCuerpo(p29); await abrirPlan();
    const p10 = await plan();
    prueba('29: otro día, «En casa» sigue elegido y su material plegado, con «Barra de dominadas» a la vista', p10.sitios.indexOf('casa:true') >= 0 && p10.mat && !p10.matAbierto &&
      p10.matSel === 'Barra de dominadas', JSON.stringify(p10));
    // la continuidad en la ficha: al abrir un ejercicio, sus series, repeticiones y peso de la última vez
    await poner([[3, 'pecho', 5]]);
    await p29.evaluate(() => { const e = JSON.parse(localStorage.getItem('tenerife.cuerpo')); e.series[0].e = 'press-banca-barra'; e.series[0].r = 8; e.series[0].kg = 42.5; localStorage.setItem('tenerife.cuerpo', JSON.stringify(e)); TG_CUERPO.abrir(); });
    await p29.waitForTimeout(200);
    await p29.click('#tgc-lista .tgc-fila[data-g="pecho"]'); await p29.waitForSelector('.tgc-ej-fila', { timeout: 8000 });
    await p29.click('#tgc-ej-ent [data-v="todos"]'); await p29.click('.tgc-ej-fila[data-id="press-banca-barra"]'); await p29.waitForTimeout(250);
    const f10 = await p29.evaluate(() => ({ n: document.getElementById('tgc-ej-n').value, r: document.getElementById('tgc-ej-reps').value, kg: document.getElementById('tgc-ej-kg').value,
      ult: document.getElementById('tgc-ej-ultima').textContent }));
    prueba('29: la ficha sigue donde lo dejó: 5 series, 8 repeticiones y 42,5 kg, como la última vez', f10.n === '5' && f10.r === '8' && f10.kg === '42,5' &&
      f10.ult === 'La última vez, hace 3 días: 5 × 8 con 42,5 kg', JSON.stringify(f10));
    await p29.keyboard.press('Escape'); await p29.waitForTimeout(150); await p29.keyboard.press('Escape'); await p29.waitForTimeout(250);
    await poner([[0, 'pecho', 3]], { sitio: 'casa', material: ['barra_dominadas'], matRev: 1 }); await abrirPlan();
    // «¿Por qué?»: «Preguntar», con las dos respuestas y sus fuentes
    await p29.click('#tgc-plan-porque');
    await p29.waitForFunction(() => document.querySelectorAll('#tgc-charla .tgc-resp').length >= 2, null, { timeout: 10000 }).catch(() => {});
    await p29.waitForTimeout(200);
    const q29 = await p29.evaluate(() => ({ modo: document.getElementById('tgc-modo-p').getAttribute('aria-pressed'), charla: document.getElementById('tgc-charla').textContent,
      fuentes: document.querySelectorAll('#tgc-charla .tgc-resp-f').length }));
    prueba('29: «¿Por qué?» abre «Preguntar» con «¿Cuántas veces por semana trabajo cada músculo?» y «¿Cuántos días de descanso necesito?», con sus fuentes',
      q29.modo === 'true' && q29.charla.indexOf('¿Cuántas veces por semana trabajo cada músculo?') >= 0 && q29.charla.indexOf('¿Cuántos días de descanso necesito?') >= 0 && q29.fuentes >= 2, JSON.stringify(q29).slice(0, 300));
    await p29.click('#tgc-modo-m'); await p29.waitForTimeout(250);

    // once idiomas: el botón es la pregunta del asistente; sus textos, sin marcas sueltas ni castellano fuera del castellano
    const Q = { en: 'What should I train today?', fr: 'Qu’est-ce que j’entraîne aujourd’hui ?', de: 'Was trainiere ich heute?', it: 'Cosa alleno oggi?', nl: 'Wat train ik vandaag?',
      zh: '今天练什么？', zht: '今天練什麼？', bg: 'Какво да тренирам днес?', pl: 'Co dziś trenować?', ro: 'Ce antrenez azi?' };
    const es29 = await plan();
    for (const [l, q] of Object.entries(Q)) {
      await idioma(p29, l);
      const m = await plan();
      const txts = [m.res, m.tit, m.txt, m.donde, m.porque, m.casaTxt].concat(Object.values(m.metas));
      prueba('29, ' + l + ': «' + q + '», y la tarjeta en su idioma', m.btn === q && txts.every(t => t && t.indexOf('{') < 0) &&
        [m.tit, m.txt, m.donde, m.porque, m.casaTxt].every((t, i) => t !== [es29.tit, es29.txt, es29.donde, es29.porque, es29.casaTxt][i]), JSON.stringify(m).slice(0, 400));
    }
    await idioma(p29, 'es');

    // lo guardado: el sitio, de la lista; el material, de la lista y sin repetir
    await p29.evaluate(() => { localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, series: [], sitio: 'piscina', material: ['mancuernas', 'mancuernas', '<img src=x>', 'maquina', 'banda'], matRev: 1 })); TG_CUERPO.abrir(); });
    const v29 = await p29.evaluate(() => { const e = TG_CUERPO.estado(); return { sitio: e.sitio, material: e.material }; });
    prueba('29: lo guardado que no vale, fuera: un sitio que no es de la lista, materiales repetidos, con HTML o de gimnasio', v29.sitio === '' && JSON.stringify(v29.material) === '["mancuernas","banda"]', JSON.stringify(v29));
    prueba('29: sin errores de página', e29.length === 0, e29.join(' | '));
    await c29.close();
  }

  // 30. (12-11-2026, #120) «¿Qué entreno hoy?» en «Preguntar», con el mismo cálculo que la tarjeta de «Músculos»:
  //     cada caso con su texto (los nuevos: la segunda vez de la semana y el descanso de 48 horas), «en casa» entre los
  //     filtros, la fuente de las 48 horas (Garber et al., ACSM 2011) entre sus fuentes, los grupos como botones que abren
  //     su hoja con el sitio de hoy (el primer día, con el nivel inicial), y los once idiomas
  {
    const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const hace = n => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
    const c30 = await contexto(b), p30 = await c30.newPage(), e30 = []; vigilar(p30, e30);
    await abrirApp(p30); await abrirPerfilCuerpo(p30); await suCuerpo(p30);
    const G30 = await p30.evaluate(() => TG_FIGURA.GRUPOS.slice());
    const N30 = await p30.evaluate(() => Object.fromEntries([...document.querySelectorAll('#tgc-lista .tgc-fila')].map(b => [b.dataset.g, b.querySelector('.tgc-fila-nom').firstChild.textContent])));
    const sin = (gs, quita) => gs.filter(g => quita.indexOf(g) < 0);
    const lis = gs => gs.map(g => N30[g]).join(', ');
    const poner = (filas, extra) => p30.evaluate(([f, ex]) => {
      const T0 = Date.now() - 5e6;
      localStorage.setItem('tenerife.cuerpo', JSON.stringify(Object.assign({ v: 1, series: f.map((x, i) => ({ d: x[0], g: x[1], n: x[2], t: T0 + i })) }, ex || {})));
      TG_CUERPO.abrir();
    }, [filas.map(x => [hace(x[0]), x[1], x[2]]), extra || null]).then(() => p30.waitForTimeout(200));
    /* la pregunta, ya hecha (su chip de «Preguntar»), y la última tarjeta de respuesta */
    const preguntar = async () => {
      await p30.click('#tgc-modo-p');
      await p30.waitForFunction(() => document.querySelector('#tgc-sugeridas .tgc-chip-preg[data-id="que-entreno-hoy"]'), null, { timeout: 10000 });
      await p30.evaluate(() => { const v = document.getElementById('tgc-asis-vaciar'); if (v && !v.hidden) v.click(); });
      await p30.click('#tgc-sugeridas .tgc-chip-preg[data-id="que-entreno-hoy"]');
      await p30.waitForFunction(() => document.querySelectorAll('#tgc-charla .tgc-resp').length >= 1, null, { timeout: 8000 });
      await p30.waitForTimeout(150);
      return p30.evaluate(() => {
        const rs = document.querySelectorAll('#tgc-charla .tgc-resp'), r = rs[rs.length - 1];
        return { t: (r.querySelector('.tgc-resp-t') || {}).textContent, p: [...r.querySelectorAll('.tgc-resp-p li')].map(x => x.textContent),
          grupos: [...r.querySelectorAll('.tgc-resp-links button[data-plan]')].map(x => x.dataset.g), plan: [...new Set([...r.querySelectorAll('.tgc-resp-links button[data-plan]')].map(x => x.dataset.plan))],
          botones: [...r.querySelectorAll('.tgc-resp-links button[data-plan]')].map(x => x.textContent),
          fuentes: [...r.querySelectorAll('.tgc-resp-f li a')].map(a => a.textContent) };
      });
    };
    const D48 = 'Para un mismo grupo, el ACSM (2011) aconsejaba al menos 48 horas entre sesiones.';
    const OMS = 'La OMS recomienda a los adultos ejercicios de fuerza al menos 2 días por semana, con todos los grupos musculares principales, y de 5 a 17 años, al menos 3 días.';

    await poner([[0, 'pecho', 3], [1, 'dorsal', 3], [3, 'hombros', 3]]);
    const a1 = await preguntar();
    const esp1 = sin(G30, ['pecho', 'dorsal', 'hombros']);
    prueba('30: lo que falta, como en la tarjeta: «Le faltan por trabajar en los últimos 7 días: …», y un botón por grupo', a1.t === 'Le faltan por trabajar en los últimos 7 días: ' + lis(esp1) + '.' &&
      JSON.stringify(a1.grupos) === JSON.stringify(esp1) && a1.plan.join() === 'faltan' && a1.botones[0] === 'Ver ' + N30[esp1[0]], JSON.stringify(a1).slice(0, 400));
    prueba('30: los filtros que nombra, con «en casa»', a1.p[0] === 'Toque cualquiera de esos grupos para ver sus ejercicios, con filtros por gimnasio, en casa, fuera o calistenia y por nivel.', a1.p[0]);
    prueba('30: sus tres fuentes, con la de las 48 horas (Garber et al., ACSM 2011)', a1.fuentes.length === 3 && /Garber/.test(a1.fuentes[2]), JSON.stringify(a1.fuentes));

    await poner(G30.map(g => [3, g, 3]).concat([[1, 'pecho', 3]]));
    const a2 = await preguntar();
    const esp2 = sin(G30, ['pecho']);
    prueba('30: la segunda vez de la semana, con la OMS y las 48 horas', a2.t === 'Ya ha trabajado los 12 grupos en los últimos 7 días. Para la segunda vez de la semana le tocan: ' + lis(esp2) + '.' &&
      a2.p[0] === OMS && a2.p[1] === D48 + ' Los que trabajó ayer u hoy no salen.' && JSON.stringify(a2.grupos) === JSON.stringify(esp2) && a2.plan.join() === 'segunda', JSON.stringify(a2).slice(0, 500));

    await poner(G30.map(g => [1, g, 3]));
    const a3 = await preguntar();
    prueba('30: lo que queda, trabajado ayer u hoy: descanso, sin botones de grupo', a3.t === 'Lo que le queda lo trabajó ayer u hoy: ' + lis(G30) + '. Hoy puede descansar o moverse suave.' &&
      a3.p[0] === D48 && a3.grupos.length === 0, JSON.stringify(a3).slice(0, 400));

    await poner(G30.map(g => [5, g, 3]).concat(G30.map(g => [3, g, 3])));
    const a4 = await preguntar();
    prueba('30: los 12 con dos días o más: la respuesta de siempre, «Ha trabajado los 12 grupos…»', /^Ha trabajado los 12 grupos en los últimos 7 días/.test(a4.t) && a4.grupos.length === 0, JSON.stringify(a4).slice(0, 300));

    // el primer día: los seis grupos del texto, como botones, con el nivel inicial al abrirlos; y el sitio de hoy
    await poner([], { sitio: 'fuera' });
    const a5 = await preguntar();
    prueba('30: sin nada anotado, los seis grupos del primer día como botones', JSON.stringify(a5.grupos) === JSON.stringify(['pecho', 'dorsal', 'hombros', 'core', 'cuadriceps', 'isquios']) && a5.plan.join() === 'nada', JSON.stringify(a5).slice(0, 300));
    await p30.click('#tgc-charla .tgc-resp:last-child .tgc-resp-links button[data-g="core"]');
    await p30.waitForSelector('.tgc-ej-fila', { timeout: 8000 }); await p30.waitForTimeout(150);
    const h5 = await p30.evaluate(() => ({ tit: document.getElementById('tgc-hoja-tit').textContent, niv: document.querySelector('#tgc-ej-niv [aria-pressed="true"]').dataset.v,
      ent: document.querySelector('#tgc-ej-ent [aria-pressed="true"]').dataset.v, modo: document.getElementById('tgc-modo-m').getAttribute('aria-pressed') }));
    prueba('30: «Ver Abdomen…» abre su hoja en «Músculos», «Fuera» (el sitio de hoy) y el nivel inicial', h5.tit === N30.core && h5.niv === '1' && h5.ent === 'fuera' && h5.modo === 'true', JSON.stringify(h5));
    await p30.keyboard.press('Escape'); await p30.waitForTimeout(250);

    // once idiomas: la respuesta en su idioma, sin marcas sueltas, y los botones «Ver …» traducidos
    await poner([[0, 'pecho', 3]]);
    const aEs = await preguntar();
    for (const l of ['en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) {
      await idioma(p30, l);
      const a = await preguntar();
      prueba('30, ' + l + ': la respuesta y sus botones en su idioma', a.t && a.t.indexOf('{') < 0 && a.t !== aEs.t && a.p.every(x => x.indexOf('{') < 0) && a.grupos.length === 11 &&
        a.botones.every(x => x && x.indexOf('Ver ') !== 0 && x.indexOf('{') < 0) && a.fuentes.length === 3, JSON.stringify(a).slice(0, 300));
    }
    await idioma(p30, 'es');
    prueba('30: sin errores de página', e30.length === 0, e30.join(' | '));
    await c30.close();
  }

  // 31. (12-11-2026, #120) «Su fuerza», en «Evolución»: cada ejercicio anotado con repeticiones o peso, el más reciente
  //     primero, con cuántas veces, la última, la mejor marca (el peso más alto; sin peso, las más repeticiones) y la
  //     primera, y su línea pequeña; lo anotado sin repeticiones ni peso no sale; sin nada, la ayuda; once idiomas
  {
    const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const hace = n => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
    const c31 = await contexto(b), p31 = await c31.newPage(), e31 = []; vigilar(p31, e31);
    await abrirApp(p31); await abrirPerfilCuerpo(p31); await suCuerpo(p31);
    /* [hace cuántos días, ejercicio, grupo, series, repeticiones, kg] */
    const F = [[20, 'press-banca-barra', 'pecho', 3, 10, 40], [10, 'press-banca-barra', 'pecho', 3, 8, 45], [3, 'press-banca-barra', 'pecho', 3, 10, 45],
      [1, 'press-banca-barra', 'pecho', 4, 6, 50], [5, 'dominadas', 'dorsal', 3, 6, 0], [2, 'dominadas', 'dorsal', 3, 8, 0], [4, 'curl-mancuernas', 'biceps', 3, 0, 0]];
    const leer31 = () => p31.evaluate(() => ({
      tit: document.getElementById('tgc-fuerza-tit').textContent, ayuda: document.getElementById('tgc-fuerza-ayuda').hidden ? null : document.getElementById('tgc-fuerza-ayuda').textContent,
      lista: !document.getElementById('tgc-fuerza-lista').hidden,
      ej: [...document.querySelectorAll('#tgc-fuerza-lista .tgc-fuerza-ej')].map(li => ({ nom: li.querySelector('.tgc-fuerza-nom').textContent, veces: li.querySelector('.tgc-fuerza-veces').textContent,
        datos: [...li.querySelectorAll('.tgc-fuerza-datos li')].map(x => x.textContent), mejor: (li.querySelector('.tgc-fuerza-datos .mejor') || {}).textContent,
        puntos: (li.querySelector('.tgc-fuerza-linea polyline') || { getAttribute: () => '' }).getAttribute('points').split(' ').filter(Boolean).length,
        bolita: !!li.querySelector('.tgc-fuerza-linea circle') })),
      visible: !!document.getElementById('tgc-fuerza').getClientRects().length }));
    // sin nada con repeticiones ni peso: la ayuda
    await p31.evaluate(() => { localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, series: [] })); TG_CUERPO.abrir(); });
    await p31.click('#tgc-modo-e'); await p31.waitForTimeout(300);
    const v0 = await leer31();
    prueba('31: «Su fuerza» en «Evolución»; sin nada anotado con repeticiones o peso, la ayuda', v0.visible && v0.tit === 'Su fuerza' && !v0.lista && v0.ej.length === 0 &&
      v0.ayuda === 'Cuando anote un ejercicio con sus repeticiones o su peso, aquí verá cómo progresa: la primera vez, la última y la mejor.', JSON.stringify(v0));
    await p31.click('#tgc-modo-m'); await p31.waitForTimeout(200);
    await p31.evaluate(f => {
      const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const hace = n => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
      const T0 = Date.now() - 5e6;
      const series = f.map((x, i) => { const s = { d: hace(x[0]), g: x[2], n: x[3], t: T0 + i * 100, e: x[1] }; if (x[4]) s.r = x[4]; if (x[5]) s.kg = x[5]; return s; });
      localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, series })); TG_CUERPO.abrir();
    }, F);
    await p31.click('#tgc-modo-e');
    await p31.waitForFunction(() => document.querySelectorAll('#tgc-fuerza-lista .tgc-fuerza-ej').length === 2 && !/^[a-z0-9-]+$/.test(document.querySelector('#tgc-fuerza-lista .tgc-fuerza-nom').textContent), null, { timeout: 8000 }).catch(() => {});
    const nombres31 = await p31.evaluate(async () => { const d = await (await fetch('datos/cuerpo/ejercicios-es.json')).json(); return { press: d['press-banca-barra'][0], dom: d['dominadas'][0] }; });
    const v1 = await leer31();
    const [pr, dm] = v1.ej;
    prueba('31: dos ejercicios, el más reciente primero (el curl, sin repeticiones ni peso, no sale)', v1.ej.length === 2 && pr.nom === nombres31.press && dm.nom === nombres31.dom && !v1.ayuda, JSON.stringify(v1).slice(0, 300));
    prueba('31: press de banca: 4 veces; la última y la mejor, 4 × 6 con 50 kg; la primera, 3 × 10 con 40 kg', pr.veces === '4 veces' &&
      /^Última vez: 4 × 6 con 50 kg \(.+\)$/.test(pr.datos[0]) && /^Mejor marca: 4 × 6 con 50 kg \(.+\)$/.test(pr.datos[1]) && /^Primera vez: 3 × 10 con 40 kg \(.+\)$/.test(pr.datos[2]) &&
      pr.mejor === pr.datos[1], JSON.stringify(pr));
    prueba('31: dominadas, sin peso: la mejor marca, la de más repeticiones (3 × 8)', dm.veces === '2 veces' && /^Última vez: 3 × 8 \(.+\)$/.test(dm.datos[0]) &&
      /^Mejor marca: 3 × 8 \(.+\)$/.test(dm.datos[1]) && /^Primera vez: 3 × 6 \(.+\)$/.test(dm.datos[2]), JSON.stringify(dm));
    prueba('31: la línea pequeña: 4 pesos del press y 2 repeticiones de las dominadas, con el último punto marcado', pr.puntos === 4 && dm.puntos === 2 && pr.bolita && dm.bolita, JSON.stringify([pr.puntos, dm.puntos]));
    // a igual peso, la de más repeticiones es la mejor
    await p31.click('#tgc-modo-m'); await p31.waitForTimeout(200);
    await p31.evaluate(() => {
      const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const hace = n => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
      const T0 = Date.now() - 5e6;
      localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, series: [{ d: hace(6), g: 'cuadriceps', n: 3, t: T0, e: 'sentadilla-trasera-barra', r: 12, kg: 60 },
        { d: hace(2), g: 'cuadriceps', n: 3, t: T0 + 100, e: 'sentadilla-trasera-barra', r: 8, kg: 60 }] })); TG_CUERPO.abrir();
    });
    await p31.click('#tgc-modo-e'); await p31.waitForTimeout(400);
    const v2 = await leer31();
    prueba('31: a igual peso, la mejor marca es la de más repeticiones (3 × 12 con 60 kg, no la última)', v2.ej.length === 1 && /^Mejor marca: 3 × 12 con 60 kg \(.+\)$/.test(v2.ej[0].datos[1]) &&
      /^Última vez: 3 × 8 con 60 kg/.test(v2.ej[0].datos[0]), JSON.stringify(v2.ej));
    // once idiomas
    const TIT = { en: 'Your strength', fr: 'Votre force', de: 'Ihre Kraft', it: 'Forza', nl: 'Uw kracht', zh: '我的力量', zht: '我的力量', bg: 'Вашата сила', pl: 'Siła', ro: 'Forța dumneavoastră' };
    for (const [l, t] of Object.entries(TIT)) {
      await idioma(p31, l);
      const m = await leer31();
      prueba('31, ' + l + ': «' + t + '», con sus fechas y cifras en su idioma', m.tit === t && m.ej.length === 1 && m.ej[0].datos.every(x => x && x.indexOf('{') < 0) &&
        m.ej[0].datos[1] !== v2.ej[0].datos[1] && m.ej[0].veces.indexOf('{') < 0, JSON.stringify(m.ej).slice(0, 300));
    }
    await idioma(p31, 'es');
    prueba('31: sin errores de página', e31.length === 0, e31.join(' | '));
    await c31.close();
  }

  // 32. (12-11-2026, #120) la política de privacidad dice lo que «Su cuerpo» guarda de nuevo, en los once idiomas: las
  //     repeticiones y el peso, y el sitio donde entrena con el material de casa, citando el botón «¿Qué entreno hoy?»
  //     tal cual (cuerpoPlanBtn); y la app lleva ese mismo texto (index.html, que escribe tools/generar_privacidad.py)
  {
    const fs = require('fs'), path = require('path');
    const s = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8');
    const UI = {}; { const i = s.indexOf('var CUERPO_UI = {'), j = s.indexOf('\n  };', i);
      for (const l of s.slice(i, j).split('\n')) { const m = l.match(/^\s*"(cuerpo[A-Za-z0-9_]+)": (\{.*\}),?$/); if (m) UI[m[1]] = JSON.parse(m[2]); } }
    const CARGA = { es: 'si los escribe, las repeticiones y el peso', en: 'if you enter them, the reps and the weight', fr: 'si vous les indiquez, les répétitions et le poids',
      de: 'wenn Sie sie angeben, die Wiederholungen und das Gewicht', it: 'se li scrive, le ripetizioni e il peso', nl: 'als u die invult, de herhalingen en het gewicht',
      zh: '您填写的次数与重量', zht: '您填寫的次數與重量', bg: 'повторенията и тежестта, ако ги въведете', pl: 'powtórzenia i ciężar, jeśli zostaną podane',
      ro: 'dacă le scrieți, repetările și greutatea' };
    /* (nota 34) y el nivel que elija para las rutinas */
    const SITIO = { es: 'el sitio donde entrena, el material que marque para casa y el nivel que elija', en: 'the place where you train, the equipment you tick for home and the level you choose',
      fr: 'le lieu où vous vous entraînez, le matériel coché pour la maison et le niveau choisi', de: 'den Ort, an dem Sie trainieren, die Geräte, die Sie für zu Hause markieren, und das Niveau, das Sie wählen',
      it: 'il luogo dove si allena, gli attrezzi segnati per casa e il livello scelto', nl: 'de plek waar u traint, het materiaal dat u voor thuis aanvinkt en het niveau dat u kiest',
      zh: '选择的训练地点、在家可用的器材和训练水平', zht: '選擇的訓練地點、在家可用的器材和訓練程度', bg: 'мястото, където тренирате, уредите, които отбележите за вкъщи, и нивото, което изберете',
      pl: 'miejsce treningu, sprzęt zaznaczony jako dostępny w domu i wybrany poziom treningu',
      ro: 'locul unde vă antrenați, echipamentul pe care îl bifați pentru acasă și nivelul pe care îl alegeți' };
    const idx = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    const mal32 = [];
    for (const l of Object.keys(CARGA)) {
      const t = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'idiomas', 'privacidad', l + '.json'), 'utf8')).ppDatosCuerpoTxt;
      const bt = UI.cuerpoPlanBtn[l], cita = /^zh/.test(l) ? '「' + bt + '」' : '«' + bt + '»';
      if (!t.includes(CARGA[l])) mal32.push(l + ': las repeticiones y el peso');
      if (!t.includes(SITIO[l])) mal32.push(l + ': el sitio, el material y el nivel');
      if (!t.includes(cita)) mal32.push(l + ': ' + cita);
      if (!idx.includes(JSON.stringify(t).slice(1, -1))) mal32.push(l + ': index.html no lleva el texto de idiomas/privacidad');
    }
    prueba('32: la política de privacidad dice, en los once idiomas, las repeticiones y el peso, el sitio, el material de casa y (nota 34) el nivel, y cita «¿Qué entreno hoy?» tal cual; la app lleva ese texto',
      Object.keys(CARGA).length === 11 && !mal32.length, mal32.join(' · '));
  }

  // 33. (12-11-2026) «Preguntar»: lo que dice cada fuente, entre comillas una sola vez. 163 citas de cada idioma ya traían
  //     las suyas («…» […] «…») y salían dobles («« … »»); las que no las traen, entre comillas, como antes
  {
    const c33 = await contexto(b), p33 = await c33.newPage(), e33 = []; vigilar(p33, e33);
    await abrirApp(p33); await abrirPerfilCuerpo(p33); await suCuerpo(p33);
    await p33.click('#tgc-modo-p');
    await p33.waitForFunction(() => document.querySelector('#tgc-sugeridas .tgc-chip-preg[data-id="que-entreno-hoy"]'), null, { timeout: 10000 });
    await p33.click('#tgc-sugeridas .tgc-chip-preg[data-id="que-entreno-hoy"]');
    await p33.waitForFunction(() => document.querySelectorAll('#tgc-charla .tgc-resp').length >= 1, null, { timeout: 8000 });
    await p33.waitForTimeout(150);
    const q33 = await p33.evaluate(() => [...document.querySelectorAll('#tgc-charla .tgc-resp-leido')].map(p => p.lastChild.textContent));
    const d33 = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', 'datos', 'cuerpo', 'asistente-es.json'), 'utf8')).respuestas.find(r => r.id === 'que-entreno-hoy').f.map(f => f.leido);
    prueba('33: «Preguntar»: lo que dice cada fuente, entre comillas una sola vez (las 3 de «¿Qué entreno hoy?»: 1 sin comillas en los datos y 2 que ya las traen)',
      q33.length === 3 && d33.filter(t => /^«/.test(t)).length === 2 && q33.every(t => /^«/.test(t) && /»$/.test(t) && !/««|»»/.test(t)) &&
      q33.every((t, i) => t === (/^«/.test(d33[i]) ? d33[i] : '«' + d33[i] + '»')), JSON.stringify(q33.map(t => t.slice(0, 30) + '…' + t.slice(-10))));
    prueba('33: sin errores de página', e33.length === 0, e33.join(' | '));
    await c33.close();
  }

  // 34. (12-11-2026, nota 34; Jérôme: «2 si cámbialo») «progresar» da la regla del ACSM de 2009, leída en su PDF: subir
  //     el peso un 2–10 % cuando, con el mismo peso, salen 1 o 2 repeticiones más de las marcadas en dos sesiones
  //     seguidas (menos en los músculos pequeños y más en los grandes); su fuente, la primera, con lo leído; certeza
  //     moderada (una postura de consenso); y ya no dice que no hay regla; en los once idiomas
  {
    const fs = require('fs'), path = require('path');
    const REGLA = { es: ['El ACSM (2009) da una regla', '1 o 2 repeticiones más', 'dos sesiones seguidas', 'entre un 2 y un 10 %'],
      en: ['The ACSM (2009) gives a rule', '1 or 2 more repetitions', 'two sessions in a row', 'by 2 to 10%'],
      fr: ['L’ACSM (2009) donne une règle', '1 ou 2 répétitions de plus', 'deux séances de suite', 'de 2 à 10 %'],
      de: ['Das ACSM (2009) nennt eine Regel', '1 oder 2 Wiederholungen mehr', 'zwei Einheiten hintereinander', 'um 2 bis 10 %'],
      it: ['L’ACSM (2009) dà una regola', '1 o 2 ripetizioni in più', 'due sedute di fila', 'dal 2 al 10 %'],
      nl: ['Het ACSM (2009) geeft een regel', '1 of 2 herhalingen meer', 'twee sessies achter elkaar', 'met 2 tot 10 %'],
      zh: ['ACSM（2009）给出了一条规则', '多做 1 到 2 次', '连续两次训练', '增加 2% 到 10%'],
      zht: ['ACSM（2009）給出了一條規則', '多做 1 到 2 次', '連續兩次訓練', '增加 2% 到 10%'],
      bg: ['ACSM (2009) дава правило', '1 или 2 повторения повече', 'две поредни тренировки', 'с 2 до 10 %'],
      pl: ['ACSM (2009) podaje regułę', '1 lub 2 powtórzenia więcej', 'dwa kolejne treningi', 'o 2–10%'],
      ro: ['ACSM (2009) dă o regulă', '1 sau 2 repetări mai mult', 'la două sesiuni la rând', 'cu 2–10 %'] };
    const VIEJO = /no dan una regla|do not give a rule|pas de règle chiffrée|keine Regel mit Zahlen|non danno una regola|geen regel met cijfers|没有给出带数字的规则|沒有給出具體數字的規則|не дават правило|nie podają reguły/;
    const mal34 = [];
    for (const [l, trozos] of Object.entries(REGLA)) {
      const r = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', 'asistente-' + l + '.json'), 'utf8')).respuestas.find(x => x.id === 'progresar');
      if (!r) { mal34.push(l + ': sin «progresar»'); continue; }
      for (const t of trozos) if (!r.r.t.includes(t)) mal34.push(l + ': falta «' + t + '»');
      if (VIEJO.test(r.r.t)) mal34.push(l + ': sigue diciendo que no hay regla');
      if (r.f.length !== 3 || r.f[0].url !== 'https://sfu.ca/~ryand/kin343/ACSMresistance.pdf' || !r.f[0].leido.includes('2–10% increase in load be applied') ||
          !r.f[0].leido.includes('lower percent for small muscle mass exercises') || !/2009/.test(r.f[0].titulo)) mal34.push(l + ': la fuente del ACSM de 2009');
      if (r.cert !== 'moderada') mal34.push(l + ': certeza ' + r.cert);
      if (r.r.p.length !== 4) mal34.push(l + ': ' + r.r.p.length + ' puntos');
    }
    prueba('34: «progresar» da la regla del ACSM de 2009 (2–10 %, 1 o 2 repeticiones más, dos sesiones seguidas), con su fuente la primera y lo leído, en los once idiomas',
      Object.keys(REGLA).length === 11 && !mal34.length, mal34.join(' · '));
  }

  // 35. (12-11-2026, nota 34; Jérôme: «3 si», «4 si», «Si todo en verde sube») las rutinas en «¿Qué entreno hoy?»: el
  //     nivel (después del sitio, guardado; «A tope» solo a mayores de edad, con la nota de la edad), la sesión de hoy (la
  //     A el primer día; la misma si hoy ya hizo algo de ella; la siguiente si no), lo que descansa (48 horas) y el día de
  //     descanso, cada pauta con sus cifras, la frase de esfuerzo y las fuentes con lo leído; en casa, lo que se puede con
  //     lo marcado y los sustitutos; fuera, sin banda, a calistenia; una fila abre su ficha; once idiomas; y lo guardado
  //     que no vale, fuera
  {
    const fs = require('fs'), path = require('path');
    const DAT = n => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', n), 'utf8'));
    const RU = DAT('rutinas.json'), NOM = DAT('ejercicios-es.json');
    const s35 = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8');
    const UI = {}; { const i = s35.indexOf('var CUERPO_UI = {'), j = s35.indexOf('\n  };', i);
      for (const l of s35.slice(i, j).split('\n')) { const m = l.match(/^\s*"(cuerpo[A-Za-z0-9_]+)": (\{.*\}),?$/); if (m) UI[m[1]] = JSON.parse(m[2]); } }
    const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const hace = n => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
    const ANIO = new Date().getFullYear();
    const S = id => RU.s.find(s => s.id === id);
    const rg = v => v[0] === v[1] ? String(v[0]) : v[0] + '–' + v[1];
    /* la pauta como debe leerse en castellano: «2–3 × 8–12 · Descanso: 1–2 min», «2–3 × 10–30 s», «3 × 5 × 20–30 s» */
    const pautaEs = k => { const q = RU.p[k]; let o = q.r ? rg(q.s) + ' × ' + rg(q.r) + (q.t ? ' × ' + rg(q.t) + ' s' : '') : rg(q.s) + ' × ' + rg(q.t) + ' s';
      if (q.d) o += ' · Descanso: ' + (q.d[0] % 60 === 0 && q.d[1] % 60 === 0 ? rg([q.d[0] / 60, q.d[1] / 60]) + ' min' : rg(q.d) + ' s'); return o; };
    const c35 = await contexto(b), p35 = await c35.newPage(), e35 = []; vigilar(p35, e35);
    await abrirApp(p35); await abrirPerfilCuerpo(p35); await suCuerpo(p35);
    /* lo anotado: [hace cuántos días, ejercicio], una fila por grupo principal (como anota la ficha); el año de nacimiento, en el perfil */
    const poner = (ejs, extra, nac) => p35.evaluate(([f, ex, na]) => {
      const T0 = Date.now() - 5e6;
      localStorage.setItem('tenerife.cuerpo', JSON.stringify(Object.assign({ v: 1, series: f.map((x, i) => ({ d: x[0], g: x[1], n: 3, t: T0 + i, e: x[2] })) }, ex || {})));
      const pf = JSON.parse(localStorage.getItem('tenerife.perfil') || '{}'); if (na) pf.nacimiento = na; else delete pf.nacimiento;
      localStorage.setItem('tenerife.perfil', JSON.stringify(pf));
      TG_CUERPO.abrir();
    }, [ejs.flatMap(([n, id]) => RU.x[id][0].map(g => [hace(n), g, id])), extra || null, nac || null]).then(() => p35.waitForTimeout(250));
    const leer = () => p35.evaluate(() => {
      const $ = id => document.getElementById(id), vis = id => !$(id).hidden;
      return {
        abierto: vis('tgc-plan-cuerpo'), res: $('tgc-plan-resumen').textContent,
        nivelVis: vis('tgc-plan-nivel-f'), nivelTit: $('tgc-plan-nivel-tit').textContent,
        niveles: [...document.querySelectorAll('#tgc-plan-niveles button')].map(b => b.dataset.nivel + ':' + b.textContent + ':' + b.getAttribute('aria-pressed')),
        edad: vis('tgc-plan-edad') ? $('tgc-plan-edad').textContent : null,
        ses: vis('tgc-ses'), sesTit: $('tgc-ses-tit').textContent, sesNom: $('tgc-ses-nom').textContent,
        esf: vis('tgc-ses-esf') ? $('tgc-ses-esf').textContent : null,
        sust: vis('tgc-ses-sust') ? [...$('tgc-ses-sust-txt').children].filter(x => x.tagName === 'P').map(x => x.textContent) : null,
        sustTit: $('tgc-ses-sust-tit').textContent,
        banda: vis('tgc-ses-banda') ? $('tgc-ses-banda').textContent : null, calentar: $('tgc-ses-calentar').textContent,
        ejs: [...document.querySelectorAll('#tgc-ses-lista > li')].map(li => ({ id: li.querySelector('.tgc-ses-ej-btn').dataset.id,
          nom: li.querySelector('.tgc-ses-ej-nom').textContent, pauta: li.querySelector('.tgc-ses-ej-pauta').textContent,
          esf: (li.querySelector('.tgc-ses-ej-esf') || {}).textContent || null, no: (li.querySelector('.tgc-ses-no') || {}).textContent || null,
          alt: (li.querySelector('.tgc-ses-alt summary') || {}).textContent || null, alts: [...li.querySelectorAll('.tgc-ses-alts button')].map(x => x.dataset.id + ':' + x.firstChild.textContent) })),
        /* (el nombre de cada alternativa: desde el 15-11-2026 puede llevar detrás el 🎬 de los que tienen vídeo, sección 43) */
        fsum: (document.querySelector('#tgc-ses-f .tgc-resp-f summary') || {}).textContent || null,
        fuentes: [...document.querySelectorAll('#tgc-ses-f .tgc-resp-f li')].map(li => ({ c: li.querySelector('a').textContent, u: li.querySelector('a').getAttribute('href'),
          rel: li.querySelector('a').rel, tg: li.querySelector('a').target, l: li.querySelector('.tgc-resp-leido').lastChild.textContent })),
        tit: vis('tgc-plan-tit') ? $('tgc-plan-tit').textContent : null, txt: vis('tgc-plan-txt') ? $('tgc-plan-txt').textContent : null,
        lista: vis('tgc-plan-lista'), desc: vis('tgc-plan-descansan') ? $('tgc-plan-descansan').textContent : null,
        sitios: [...document.querySelectorAll('#tgc-plan-sitios button')].filter(x => x.getAttribute('aria-pressed') === 'true').map(x => x.dataset.sitio) };
    });
    const abrirPlan = async () => { if (!(await leer()).abierto) { await p35.click('#tgc-plan-btn'); await p35.waitForTimeout(250); } };
    const esperarSes = () => p35.waitForFunction(() => !document.getElementById('tgc-ses').hidden && document.querySelectorAll('#tgc-ses-lista > li').length > 0, null, { timeout: 10000 }).catch(() => {});
    const ESF = RU.p['n1-general'].x.es, TOPE = RU.p['tope-musculo'].x.es;
    const fuentesDe = id => { const ks = []; S(id).e.forEach(z => RU.p[z[1]].f.forEach(k => { if (ks.indexOf(k) < 0) ks.push(k); })); return ks; };

    // sin sitio, no se pregunta el nivel; con el sitio, los cuatro niveles (sin año de nacimiento, también «A tope») y el plan por grupos
    await poner([], { sitio: '' }); await abrirPlan();
    const a0 = await leer();
    prueba('35: sin sitio elegido no se pregunta el nivel, y no hay sesión', !a0.nivelVis && !a0.ses && a0.edad === null, JSON.stringify(a0).slice(0, 300));
    await poner([], { sitio: 'gimnasio' }); await abrirPlan();
    const a1 = await leer();
    prueba('35: con el sitio, «¿A qué nivel entrena?» con Inicial, Intermedio, Avanzado y «A tope», ninguno elegido; sin nivel, el plan por grupos de siempre',
      a1.nivelVis && a1.nivelTit === '¿A qué nivel entrena?' && JSON.stringify(a1.niveles) === JSON.stringify(['1:Inicial:false', '2:Intermedio:false', '3:Avanzado:false', '4:A tope:false']) &&
      !a1.ses && a1.tit === 'Hoy le tocan' && a1.lista && a1.edad === null, JSON.stringify(a1).slice(0, 400));

    // el nivel se guarda al tocarlo; el primer día, la sesión A, con cada ejercicio, su pauta, la frase de esfuerzo y las fuentes
    await p35.click('#tgc-plan-niveles [data-nivel="1"]'); await esperarSes();
    const a2 = await leer(), g1a = S('gimnasio-1-a'), st2 = await p35.evaluate(() => TG_CUERPO.estado().nivel);
    const fk = fuentesDe('gimnasio-1-a');
    prueba('35: «Inicial» se guarda (nivel 1) y sale «Su sesión de hoy», «Sesión A · Inicial»; arriba, cerrado, «Para hoy: Sesión A · Inicial.»; sin el plan por grupos',
      st2 === 1 && a2.ses && a2.sesTit === 'Su sesión de hoy' && a2.sesNom === 'Sesión A · Inicial' && a2.res === 'Para hoy: Sesión A · Inicial.' &&
      a2.tit === null && a2.txt === null && !a2.lista && a2.desc === null && a2.niveles[0] === '1:Inicial:true', JSON.stringify(a2).slice(0, 400));
    prueba('35: los ' + g1a.e.length + ' ejercicios de la sesión A del gimnasio, en su orden, con su nombre y su pauta («' + pautaEs('n1-general') + '»), sin «Hoy no»',
      a2.ejs.length === g1a.e.length && a2.ejs.every((e, i) => e.id === g1a.e[i][0] && e.nom === NOM[e.id][0] && e.pauta === pautaEs(g1a.e[i][1]) && !e.no),
      JSON.stringify(a2.ejs.map(e => e.id + ' ' + e.pauta)).slice(0, 400));
    prueba('35: la frase de esfuerzo, una vez arriba («' + ESF.slice(0, 40) + '…»); las alternativas de cada uno, con su nombre; «Antes de empezar: cómo calentar»; ni sustitutos ni banda',
      a2.esf === ESF && a2.ejs.every(e => !e.esf) && a2.ejs.every((e, i) => JSON.stringify(e.alts) === JSON.stringify(g1a.e[i][2].map(x => x + ':' + NOM[x][0])) && (e.alts.length ? e.alt === 'Alternativas' : e.alt === null)) &&
      a2.calentar === 'Antes de empezar: cómo calentar' && a2.sust === null && a2.banda === null, JSON.stringify([a2.esf, a2.ejs[0]]).slice(0, 300));
    prueba('35: las ' + fk.length + ' fuentes de sus cifras, con su nombre corto, su enlace (pestaña nueva, noopener) y lo leído entre comillas',
      a2.fsum === fk.length + ' fuentes' && a2.fuentes.length === fk.length && a2.fuentes.every((f, i) => f.c === RU.f[fk[i]].c && f.u === RU.f[fk[i]].u && /^https:\/\//.test(f.u) &&
        f.tg === '_blank' && /noopener/.test(f.rel) && f.l === RU.f[fk[i]].l && /^«/.test(f.l) && /»$/.test(f.l)), JSON.stringify(a2.fuentes.map(f => f.c)));

    // hoy ya hizo algo de la A: sigue la A, sin «Hoy no»; la A ayer (un ejercicio): la B, con «Hoy no» solo en lo de esos grupos
    await poner([[0, 'prensa-piernas']], { sitio: 'gimnasio', nivel: 1 }); await esperarSes();
    const a3 = await leer();
    prueba('35: con algo de la sesión A anotado hoy, la sesión de hoy sigue siendo la A, sin «Hoy no» en nada', a3.sesNom === 'Sesión A · Inicial' && a3.ejs.every(e => !e.no), a3.sesNom);
    await poner([[1, 'prensa-piernas']], { sitio: 'gimnasio', nivel: 1 }); await esperarSes();
    const a4 = await leer(), g1b = S('gimnasio-1-b'), ayerG = RU.x['prensa-piernas'][0];
    const noEsperado = g1b.e.filter(z => RU.x[z[0]][0].some(g => ayerG.indexOf(g) >= 0)).map(z => z[0]);
    prueba('35: con la A ayer, la B; «Hoy no: este grupo se trabajó ayer u hoy (48 horas).» solo en lo de cuádriceps y glúteos (' + noEsperado.join(', ') + ')',
      a4.sesNom === 'Sesión B · Inicial' && a4.ejs.length === g1b.e.length && noEsperado.length > 0 &&
      JSON.stringify(a4.ejs.filter(e => e.no).map(e => e.id)) === JSON.stringify(noEsperado) && a4.ejs.filter(e => e.no).every(e => e.no === 'Hoy no: este grupo se trabajó ayer u hoy (48 horas).'),
      JSON.stringify(a4.ejs.map(e => e.id + (e.no ? ' NO' : ''))).slice(0, 400));
    // la A entera ayer: todo lo de la B descansa: «Hoy, descanso»; la A entera hace dos días: la B, sin «Hoy no»
    await poner(g1a.e.map(z => [1, z[0]]), { sitio: 'gimnasio', nivel: 1 }); await p35.waitForTimeout(300);
    const a5 = await leer();
    prueba('35: con la A entera ayer, todo lo de la B descansa: «Hoy, descanso», sin sesión; cerrado, «Hoy, descanso o actividad suave.»',
      !a5.ses && a5.tit === 'Hoy, descanso' && a5.txt === 'Lo que le queda lo trabajó ayer u hoy. Descansar no es estar quieto: caminar o moverse suave en los días libres también suma para la salud.' &&
      a5.res === 'Hoy, descanso o actividad suave.' && !a5.lista && /^Descansan hoy/.test(a5.desc || ''), JSON.stringify(a5).slice(0, 400));
    await poner(g1a.e.map(z => [2, z[0]]), { sitio: 'gimnasio', nivel: 1 }); await esperarSes();
    const a6 = await leer();
    prueba('35: con la A entera hace dos días, la B y nada descansa', a6.sesNom === 'Sesión B · Inicial' && a6.ejs.every(e => !e.no), a6.sesNom);
    // seis días seguidos con fuerza anotada (uno de cada sesión de «A tope», de lunes a sábado): el séptimo, descanso total
    // (el consenso ECSS/ACSM, 2013); con algo anotado hoy, la sesión de hoy
    const top = ['gimnasio-3-tope-k', 'gimnasio-3-tope-j', 'gimnasio-3-tope-i', 'gimnasio-3-tope-h', 'gimnasio-3-tope-g', 'gimnasio-3-tope-f'].map(S);
    await poner(top.map((s, i) => [i + 1, s.e[0][0]]), { sitio: 'gimnasio', nivel: 4 }); await p35.waitForTimeout(300);
    const a6b = await leer(), SEMANA = 'Lleva 6 días seguidos entrenando: hoy, descanso total. El consenso sobre sobreentrenamiento (ECSS/ACSM, 2013) aconseja a los deportistas al menos un día de descanso total a la semana.';
    prueba('35: con fuerza anotada los 6 días anteriores, «Hoy, descanso» y «' + SEMANA.slice(0, 45) + '…»; cerrado, «Hoy, descanso o actividad suave.»',
      !a6b.ses && a6b.tit === 'Hoy, descanso' && a6b.txt === SEMANA && a6b.res === 'Hoy, descanso o actividad suave.', JSON.stringify([a6b.ses, a6b.tit, a6b.txt, a6b.res]));
    await poner(top.map((s, i) => [i + 1, s.e[0][0]]).concat([[0, top[0].e[0][0]]]), { sitio: 'gimnasio', nivel: 4 }); await esperarSes();
    const a6c = await leer();
    prueba('35: con algo de la sesión anotado también hoy, la sesión de hoy (la K, la última hecha)', a6c.ses && a6c.sesNom === 'Sesión K · A tope', a6c.sesNom);
    await poner(top.slice(1).map((s, i) => [i + 2, s.e[0][0]]), { sitio: 'gimnasio', nivel: 4 }); await esperarSes();
    const a6d = await leer();
    prueba('35: con 5 de los 6 días anteriores (ayer sin nada), hay sesión', a6d.ses && !a6d.txt, JSON.stringify([a6d.ses, a6d.sesNom, a6d.txt]));

    // en casa: lo que se puede con lo marcado (o la alternativa que sí), los sustitutos y las pautas de segundos
    const c1a = S('casa-1-a'), puede = (id, mat) => RU.x[id][1].every(m => m === 'ninguno' || m === 'pared' || mat.indexOf(m) >= 0);
    const enCasa = mat => { const r = c1a.e.map(z => [z[0]].concat(z[2]).filter(id => puede(id, mat))[0]).filter(Boolean); return r.length ? r : c1a.e.map(z => z[0]); };   // (nota 42) sin ninguno que se pueda, no sale
    await poner([], { sitio: 'casa', material: [], matRev: 1, nivel: 1 }); await esperarSes();   // (nota 37) la lista ya revisada y sin nada marcado
    const a7 = await leer(), MS = ['mancuernas', 'disco', 'banco', 'general'];
    prueba('35: en casa sin nada marcado, cada ejercicio el de la sesión o su primera alternativa sin material (' + enCasa([]).filter(id => !c1a.e.some(z => z[0] === id)).join(', ') + '); sin ninguna, no sale (nota 42)',
      a7.sesNom === 'Sesión A · Inicial' && JSON.stringify(a7.ejs.map(e => e.id)) === JSON.stringify(enCasa([])) && enCasa([]).some(id => !c1a.e.some(z => z[0] === id)), JSON.stringify(a7.ejs.map(e => e.id)));
    prueba('35: en casa, «¿Sin mancuernas, disco o banco?» con los cuatro textos de los sustitutos (y sus fuentes)',
      a7.sustTit === '¿Sin mancuernas, disco o banco?' && JSON.stringify(a7.sust) === JSON.stringify(MS.map(m => RU.h[m].t.es)), JSON.stringify(a7.sust).slice(0, 300));
    const hom = a7.ejs.find(e => e.id === 'empuje-isometrico-hombro-pared'), pla = a7.ejs.find(e => e.id === 'plancha-antebrazos');
    prueba('35: las pautas de segundos: «3 × 5 × 20–30 s» (empuje isométrico, NHS) y «2–3 × 10–30 s» (plancha, Harvard)', hom && hom.pauta === '3 × 5 × 20–30 s' && pla && pla.pauta === '2–3 × 10–30 s',
      JSON.stringify([hom, pla]));
    /* (nota 37) la sesión A de casa pide botellas y una silla: con eso marcado, sus ejercicios tal cual; con mancuernas y
       banco, lo que pide botellas o silla pasa a su alternativa con mancuernas o banco (lo de antes del bloque 37). Las
       dos, con la lista ya revisada (matRev: 1): marcado justo eso */
    const MC = [...new Set(c1a.e.flatMap(z => RU.x[z[0]][1]).filter(m => m !== 'ninguno' && m !== 'pared'))];
    await poner([], { sitio: 'casa', material: MC, matRev: 1, nivel: 1 }); await esperarSes();
    const a8 = await leer();
    prueba('35: en casa con lo que pide la sesión marcado (' + MC.join(', ') + '), los ejercicios de la sesión tal cual', JSON.stringify(a8.ejs.map(e => e.id)) === JSON.stringify(enCasa(MC)) &&
      JSON.stringify(enCasa(MC)) === JSON.stringify(c1a.e.map(z => z[0])), JSON.stringify(a8.ejs.map(e => e.id)));
    await poner([], { sitio: 'casa', material: ['mancuernas', 'banco'], matRev: 1, nivel: 1 }); await esperarSes();
    const a8b = await leer(), conM = enCasa(['mancuernas', 'banco']);
    prueba('35: en casa con mancuernas y banco marcados, lo que pide botellas o silla pasa a su alternativa (' + conM.filter((id, i) => id !== c1a.e[i][0]).join(', ') + ')',
      JSON.stringify(a8b.ejs.map(e => e.id)) === JSON.stringify(conM) && conM.includes('remo-mancuerna-un-brazo') && conM.includes('curl-mancuernas'), JSON.stringify(a8b.ejs.map(e => e.id)));

    // fuera, con banda en la sesión: el botón lleva a la sesión de calistenia del mismo nivel
    await poner([], { sitio: 'fuera', nivel: 2 }); await esperarSes();
    const a9 = await leer();
    prueba('35: fuera (Intermedio), «¿Sin banda elástica? …» a la vista', a9.sesNom === 'Sesión A · Intermedio' && JSON.stringify(a9.ejs.map(e => e.id)) === JSON.stringify(S('fuera-2-a').e.map(z => z[0])) &&
      a9.banda === '¿Sin banda elástica? Haga la sesión de calistenia del mismo nivel, en un parque con barras.', JSON.stringify([a9.sesNom, a9.banda]));
    await p35.click('#tgc-ses-banda'); await esperarSes();
    const a10 = await leer(), st10 = await p35.evaluate(() => TG_CUERPO.estado().sitio);
    prueba('35: «sin banda» pasa a «Calistenia» (guardado) y enseña su sesión A de Intermedio', st10 === 'calistenia' && JSON.stringify(a10.sitios) === '["calistenia"]' &&
      a10.sesNom === 'Sesión A · Intermedio' && JSON.stringify(a10.ejs.map(e => e.id)) === JSON.stringify(S('calistenia-2-a').e.map(z => z[0])) && a10.banda === null, JSON.stringify([st10, a10.sitios, a10.sesNom]));

    // «A tope»: la sesión F, con la frase de «A tope» arriba y, en el ejercicio pesado del día, la suya
    await poner([], { sitio: 'gimnasio', nivel: 4 }); await esperarSes();
    const a11 = await leer(), g4f = S('gimnasio-3-tope-f');
    const pesado = g4f.e.filter(z => z[1] === 'n3-fuerza').map(z => z[0]);
    prueba('35: «A tope», «Sesión F · A tope», con «' + TOPE.slice(0, 30) + '…» arriba y, en el ejercicio pesado (' + pesado.join(', ') + '), «Pare cada serie…»',
      a11.sesNom === 'Sesión F · A tope' && a11.esf === TOPE && pesado.length === 1 && a11.ejs.filter(e => e.esf).map(e => e.id).join() === pesado.join() &&
      a11.ejs.find(e => e.id === pesado[0]).esf === ESF && a11.ejs.find(e => e.id === pesado[0]).pauta === pautaEs('n3-fuerza'), JSON.stringify([a11.sesNom, a11.esf, a11.ejs.map(e => e.esf)]).slice(0, 400));

    // la edad: menores, sin «A tope» y con la respuesta de la NSCA; «A tope» guardado de un menor no vale; desde 65, la nota de mayores
    await poner([], { sitio: 'gimnasio', nivel: 4 }, ANIO - 15); await p35.waitForTimeout(300);
    const a12 = await leer();
    prueba('35: con 14 o 15 años, sin «A tope»; «A tope» guardado no vale (ningún nivel elegido, sin sesión); «Tiene menos de 18 años: antes de entrenar, lea esto.»',
      JSON.stringify(a12.niveles) === JSON.stringify(['1:Inicial:false', '2:Intermedio:false', '3:Avanzado:false']) && !a12.ses && a12.edad === 'Tiene menos de 18 años: antes de entrenar, lea esto.',
      JSON.stringify([a12.niveles, a12.ses, a12.edad]));
    await p35.click('#tgc-plan-edad');
    await p35.waitForFunction(() => document.querySelectorAll('#tgc-charla .tgc-resp').length >= 1, null, { timeout: 10000 }).catch(() => {});
    const q12 = await p35.evaluate(() => ({ modo: document.getElementById('tgc-modo-p').getAttribute('aria-pressed'), charla: document.getElementById('tgc-charla').textContent }));
    prueba('35: la nota de menores abre «Preguntar» con «¿Pueden los adolescentes hacer pesas?»', q12.modo === 'true' && q12.charla.includes('¿Pueden los adolescentes hacer pesas?'), q12.charla.slice(0, 200));
    await p35.click('#tgc-modo-m'); await p35.waitForTimeout(200);
    await poner([], { sitio: 'gimnasio', nivel: 3 }, ANIO - 70); await abrirPlan(); await esperarSes();
    const a13 = await leer();
    prueba('35: con 69 o 70 años, los cuatro niveles y «Tiene 65 años o más: antes de «A tope», lea esto.»', a13.niveles.length === 4 && a13.edad === 'Tiene 65 años o más: antes de «A tope», lea esto.' && a13.ses,
      JSON.stringify([a13.niveles, a13.edad]));
    await p35.click('#tgc-plan-edad');
    await p35.waitForFunction(() => document.querySelectorAll('#tgc-charla .tgc-resp').length >= 1, null, { timeout: 10000 }).catch(() => {});
    const q13 = await p35.evaluate(() => document.getElementById('tgc-charla').textContent);
    prueba('35: la nota de mayores abre «Preguntar» con «Tengo más de 65 años: ¿qué ejercicio me conviene?»', q13.includes('Tengo más de 65 años: ¿qué ejercicio me conviene?'), q13.slice(0, 200));
    await p35.click('#tgc-modo-m'); await p35.waitForTimeout(200);

    // «Antes de empezar: cómo calentar» abre su respuesta; una fila de la sesión abre la ficha de su ejercicio
    await poner([], { sitio: 'gimnasio', nivel: 1 }); await abrirPlan(); await esperarSes();
    await p35.click('#tgc-ses-calentar');
    await p35.waitForFunction(() => document.querySelectorAll('#tgc-charla .tgc-resp').length >= 1, null, { timeout: 10000 }).catch(() => {});
    const q14 = await p35.evaluate(() => document.getElementById('tgc-charla').textContent);
    prueba('35: «Antes de empezar: cómo calentar» abre «¿Cómo caliento antes de entrenar?»', q14.includes('¿Cómo caliento antes de entrenar?'), q14.slice(0, 200));
    await p35.click('#tgc-modo-m'); await p35.waitForTimeout(200); await abrirPlan(); await esperarSes();
    await p35.click('#tgc-ses-lista > li:nth-child(3) .tgc-ses-ej-btn');
    await p35.waitForFunction(() => !document.getElementById('tgc-pag-ej').hidden, null, { timeout: 8000 }).catch(() => {});
    const f15 = await p35.evaluate(() => ({ ej: !document.getElementById('tgc-pag-ej').hidden, nom: document.getElementById('tgc-ej-nom').textContent }));
    prueba('35: tocar la tercera fila abre la ficha de «' + NOM[g1a.e[2][0]][0] + '»', f15.ej && f15.nom === NOM[g1a.e[2][0]][0], JSON.stringify(f15));
    await p35.keyboard.press('Escape'); await p35.waitForTimeout(150); await p35.keyboard.press('Escape'); await p35.waitForTimeout(250);

    // los once idiomas: los rótulos, el nombre de la sesión, los niveles, las pautas, el esfuerzo y los nombres de los ejercicios
    await poner([], { sitio: 'gimnasio', nivel: 1 }); await abrirPlan(); await esperarSes();
    for (const l of ['en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) {
      await idioma(p35, l); await p35.waitForTimeout(300); await esperarSes();
      await p35.waitForFunction(n => { const x = document.querySelector('#tgc-ses-lista .tgc-ses-ej-nom'); return x && !x.textContent.includes(n); }, NOM[g1a.e[0][0]][0], { timeout: 8000 }).catch(() => {});
      const m = await leer(), NL = DAT('ejercicios-' + l + '.json');
      const nom = (UI.cuerpoRutSesion[l]).replace('{letra}', 'A').replace('{nivel}', UI.cuerpoNivel_1[l]);
      const sr = UI.cuerpoCargaSR[l].replace('{series}', '2–3').replace('{reps}', '8–12'), dsc = UI.cuerpoRutDesc[l].replace('{t}', UI.cuerpoMin[l].replace('{n}', '1–2'));
      const textos = [m.res, m.nivelTit, m.sesTit, m.sesNom, m.esf, m.calentar].concat(m.niveles, m.ejs.map(e => e.pauta), m.ejs.map(e => e.nom));
      prueba('35, ' + l + ': la sesión en su idioma («' + nom + '», «' + sr + ' · ' + dsc + '»), con los niveles, el esfuerzo y los nombres de los ejercicios',
        m.sesTit === UI.cuerpoRutHoy[l] && m.sesNom === nom && m.nivelTit === UI.cuerpoPlanNivel[l] && m.calentar === UI.cuerpoRutCalentar[l] &&
        JSON.stringify(m.niveles.map(x => x.split(':')[1])) === JSON.stringify([UI.cuerpoNivel_1[l], UI.cuerpoNivel_2[l], UI.cuerpoNivel_3[l], UI.cuerpoNivelTope[l]]) &&
        m.esf === RU.p['n1-general'].x[l] && m.ejs[0].pauta === sr + ' · ' + dsc && m.ejs.every(e => e.nom === (NL[e.id] || NOM[e.id])[0]) &&
        textos.every(t => t && t.indexOf('{') < 0), JSON.stringify([m.sesNom, m.ejs[0], m.esf]).slice(0, 300));
    }
    await idioma(p35, 'es');

    // lo guardado: el nivel, solo 1 a 4 (un número; ni texto ni otro valor)
    const v35 = [];
    for (const n of [7, 0, '2', 2.5, null, 4]) {
      await p35.evaluate(n => { localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, series: [], sitio: 'gimnasio', nivel: n })); TG_CUERPO.abrir(); }, n);
      v35.push(await p35.evaluate(() => TG_CUERPO.estado().nivel));
    }
    prueba('35: lo guardado que no vale, fuera: el nivel solo de 1 a 4 (7, 0, «2», 2,5 y nada se quedan sin nivel; 4 vale)', JSON.stringify(v35) === '[0,0,0,0,0,4]', JSON.stringify(v35));
    prueba('35: sin errores de página', e35.length === 0, e35.join(' | '));
    await c35.close();
  }

  // 36. (13-11-2026, bloque 35) los ejercicios nuevos para casa y fuera: 950 fichas (las 533 de antes, iguales y delante, y 417
  //     nuevas); el sitio «casa» en el catálogo (lo que solo lleva «casa» no sale en gimnasio, fuera ni calistenia) y la regla
  //     de casa (todo el material sin nada, la pared o marcado, y sin correr ni desplazarse); seis materiales nuevos que se
  //     marcan en «¿Qué tiene en casa?» (22) y el aparato biosaludable, que no; todas las fuentes de una ficha (hasta 6; antes,
  //     4, y dos de las 533 traen 5); las cifras del
  //     asistente con el catálogo, en los once idiomas; y con el catálogo de antes, «ningún ejercicio con lo que tiene»
  {
    const fs = require('fs'), path = require('path'), crypto = require('crypto');
    const DAT = n => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', n), 'utf8'));
    const D36 = DAT('ejercicios.json').ejercicios, NOM = DAT('ejercicios-es.json'), nom = id => (NOM[id] || [id])[0], hay = id => D36.some(x => x.id === id);
    const s36 = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8');
    const UI = {}; { const i = s36.indexOf('var CUERPO_UI = {'), j = s36.indexOf('\n  };', i);
      for (const l of s36.slice(i, j).split('\n')) { const m = l.match(/^\s*"(cuerpo[A-Za-z0-9_]+)": (\{.*\}),?$/); if (m) UI[m[1]] = JSON.parse(m[2]); } }
    /* la huella de los 533 publicados el 13-11-2026 (datos/cuerpo/ejercicios.json antes del bloque 35) */
    /* (nota 47, 14-11-2026) una de esas 533, «pino-pared», lleva dos fuentes más (su ficha dice ahora cómo se sube y cómo se baja):
       las tres huellas son las de después de ese cambio. Antes eran 781ea591…0fd8b, 51c2effd…7db0 y d7c2569e…d43c */
    /* (nota 51, 17-11-2026) y cuatro de esas 533 llevan ahora la toalla en su material («paseo-granjero-toalla», «dominada-con-toallas»,
       «cuadriceps-isometrico-toalla» y «estiramiento-pantorrilla-toalla»: la pedían sus pasos y su nombre, y su material no la decía):
       las tres huellas son las de después de ese cambio. Antes eran 70019d63…03a0, de77a61e…26f6 y ba7f58a8…ce79 */
    /* (nota 52, 17-11-2026) y dos más: «curl-isquios-toalla» lleva la toalla en su material (su paso 1 la pide) y «pino-pared», una
       fuente más (Trainwell: su paso 2 acaba ahora en «o hasta donde le resulte cómodo»): las tres huellas son las de después de
       ese cambio. Antes eran 35db9560…289d, 27b55398…61f2 y 25010d76…ff6f */
    /* (nota 129, 12-12-2026) y una más: «sentarse-levantarse-pie-adelantado» lleva la silla en su material, y no el banco (su paso 1
       dice «Siéntese en una silla firme apoyada contra la pared» y su vídeo enseña una silla desde la nota 84; Jerome: «Cámbialo a
       silla»): las tres huellas son las de después de ese cambio. Antes eran 571c00e1…413a, 1e019100…0086 y 7fc9f990…62ff */
    /* (nota 146, 20-12-2026) y otra: esa misma ficha, «sentarse-levantarse-pie-adelantado», es de casa (e: ["casa"]) y ya no de
       «Fuera»: con la silla en su material salía bien en «En casa», y su ficha y su vídeo decían «Fuera» (las otras 50 fichas que
       piden silla ya eran de casa). Sale también de la sesión «fuera-3-e» de las rutinas, donde era una alternativa. Las tres
       huellas son las de después de ese cambio. Antes eran 8dbc533d…5002, 8bef62bb…2b8a y 44b85c65…e4a7 */
    /* (nota 148, 21-12-2026) y tres más: «cuadriceps-isometrico-toalla», «curl-isquios-toalla» y «estiramiento-pantorrilla-toalla»
       son de casa y de fuera (e: ["casa","fuera"], como las otras 226 fichas de los dos sitios): con la toalla en su material
       (notas 51 y 52) salían en «En casa» y su ficha decía solo «Fuera» (Jérôme: «Arréglalo»). Las tres huellas son las de
       después de ese cambio. Antes eran a6bf309f…8ef2, 6bc34afd…15fc y 4229e234…8fbd */
    const H533 = '13ad25a50e98ef19108a377fd00d4944a5a6bf2085e1f2e328f586e86cc9f5af';
    /* (nota 37) y la de las 950 publicadas el 13-11-2026 con el bloque 35: la 951, la búlgara en una silla, va detrás */
    const H950 = '8f7e6d274d2180fdce30597aa76e2f3adef1194801013234019e4d05f650e4bb';
    /* (nota 43) y la de las 951 de la nota 37: detrás van 7 de las 13 fichas del bloque 35 que se quedaron fuera, ya comprobadas */
    const H951 = '0d033a1cf790b7079c44c8ab5016d435667e72858ac70aa9e2496bbd0e620120', N43 = ['press-pecho-de-pie-biosaludable', 'remo-inclinado-una-pierna-botellas', 'curl-biceps-biosaludable', 'abdominal-silla-biosaludable', 'abdominal-silla-mantenido-biosaludable', 'cangrejo-bajando-escaleras', 'salto-desde-primer-escalon'];
    const ENT = ['gimnasio', 'fuera', 'calistenia', 'casa'], NUEVOS = ['botella', 'silla', 'toalla', 'mochila', 'mesa', 'cubo'];
    prueba('36: 958 fichas: las 533 de antes, iguales y delante (su huella), las 417 del bloque 35 detrás (las 950, con su huella), la búlgara en una silla (nota 37; las 951, con su huella) y 7 de las 13 que se quedaron fuera (nota 43); ningún id repetido',
      D36.length === 958 && crypto.createHash('sha256').update(JSON.stringify(D36.slice(0, 533))).digest('hex') === H533 &&
      crypto.createHash('sha256').update(JSON.stringify(D36.slice(0, 950))).digest('hex') === H950 && D36[950].id === 'sentadilla-bulgara-silla' &&
      crypto.createHash('sha256').update(JSON.stringify(D36.slice(0, 951))).digest('hex') === H951 && JSON.stringify(D36.slice(951).map(x => x.id)) === JSON.stringify(N43) &&
      new Set(D36.map(x => x.id)).size === 958, D36.length + '');
    /* (nota 146) de las 533 de antes, una sola era de casa: la de la silla; (nota 148) y las tres de toalla, de casa y de fuera */
    const CASA533 = ['sentarse-levantarse-pie-adelantado', 'cuadriceps-isometrico-toalla', 'curl-isquios-toalla', 'estiramiento-pantorrilla-toalla'];
    prueba('36: cada ficha, con su sitio (gimnasio, fuera, calistenia o casa) y de 1 a 6 fuentes en https; correr o desplazarse, solo en las nuevas; de las 533 de antes, de casa solo la de la silla y las tres de toalla',
      D36.every(x => x.e.length && x.e.every(e => ENT.includes(e)) && x.f.length >= 1 && x.f.length <= 6 && x.f.every(q => /^https:\/\//.test(q[1]))) &&
      D36.slice(0, 533).every(x => x.p !== 'locomocion' && (!x.e.includes('casa') || CASA533.includes(x.id))) &&
      D36.slice(0, 533).filter(x => x.e.includes('casa')).length === CASA533.length && D36.some(x => x.p === 'locomocion'), '');
    const casa = tiene => x => x.p !== 'locomocion' && x.m.every(m => m === 'ninguno' || m === 'pared' || tiene.includes(m));
    const c36 = await contexto(b), p36 = await c36.newPage(), e36 = []; vigilar(p36, e36);
    await abrirApp(p36); await abrirPerfilCuerpo(p36); await suCuerpo(p36);
    /* (nota 37) con la lista de casa ya revisada (matRev: 1) y sin nada marcado si la escena no marca nada: lo que marca cada
       escena es lo que hay (sin «material», valida() parte de lo de entrada); lo marcado de entrada lo mira la 37 */
    const poner = extra => p36.evaluate(ex => { localStorage.setItem('tenerife.cuerpo', JSON.stringify(Object.assign({ v: 1, series: [], material: [], matRev: 1 }, ex))); TG_CUERPO.abrir(); }, extra).then(() => p36.waitForTimeout(250));
    const hoja = async (g, ent) => {
      await p36.click('#tgc-lista .tgc-fila[data-g="' + g + '"]'); await p36.waitForSelector('.tgc-ej-fila', { timeout: 8000 });
      await p36.click('#tgc-ej-ent [data-v="' + ent + '"]'); await p36.waitForTimeout(150);
      const ids = await p36.evaluate(() => [...document.querySelectorAll('.tgc-ej-fila')].map(b => b.dataset.id));
      await p36.keyboard.press('Escape'); await p36.waitForTimeout(200);
      return ids;
    };
    const del = (g, f) => D36.filter(x => x.g.includes(g) && f(x)).map(x => x.id);
    // «¿Qué tiene en casa?»: 22, con los seis nuevos por su nombre; el aparato biosaludable no se marca
    const abrirPlan = async pg => { if (await pg.evaluate(() => document.getElementById('tgc-plan-cuerpo').hidden)) { await pg.click('#tgc-plan-btn'); await pg.waitForTimeout(250); } };
    await poner({ sitio: 'casa' }); await abrirPlan(p36);
    const m1 = await p36.evaluate(() => [...document.querySelectorAll('#tgc-plan-mats [data-mat]')].map(b => [b.dataset.mat, b.textContent.trim()]));
    const esN = { botella: 'Botellas o garrafas', silla: 'Silla', toalla: 'Toalla', mochila: 'Mochila o bolsas con peso', mesa: 'Mesa o encimera', cubo: 'Cubo con arroz o arena' };
    prueba('36: «¿Qué tiene en casa?», con 22 materiales: los seis nuevos con su nombre (' + Object.values(esN).join(', ') + ') y sin el aparato biosaludable',
      m1.length === 22 && NUEVOS.every(k => m1.some(([d, t]) => d === k && t.includes(esN[k]))) && !m1.some(([d]) => d === 'biosaludable'), JSON.stringify(m1.slice(16)));
    // la regla de casa en la hoja de cada grupo
    const a0 = await hoja('antebrazo', 'casa');
    await poner({ sitio: 'casa', material: ['cubo'] });
    const a1 = await hoja('antebrazo', 'casa');
    prueba('36: antebrazos «En casa»: los cubos de arroz solo con «Cubo con arroz o arena» marcado (' + a0.length + ' → ' + a1.length + ')',
      JSON.stringify(a0) === JSON.stringify(del('antebrazo', casa([]))) && JSON.stringify(a1) === JSON.stringify(del('antebrazo', casa(['cubo']))) &&
      !a0.includes('cubo-arroz-hundir-y-agarrar') && a1.includes('cubo-arroz-hundir-y-agarrar') && a1.includes('cubo-arroz-muneca-giros-dedos'), JSON.stringify([a0.length, a1.length]));
    await poner({ sitio: 'casa' });
    const k0 = await hoja('core', 'casa'), k1 = await hoja('core', 'fuera');
    prueba('36: core: correr («Carrera con los brazos al frente», sin material) sale fuera y no en casa; en casa, nada de correr ni desplazarse',
      k1.includes('carrera-brazos-al-frente') && !k0.includes('carrera-brazos-al-frente') && JSON.stringify(k0) === JSON.stringify(del('core', casa([]))) &&
      k0.every(id => D36.find(x => x.id === id).p !== 'locomocion'), JSON.stringify([k0.length, k1.length]));
    const solo = [];
    for (const ent of ['gimnasio', 'fuera', 'calistenia', 'todos']) solo.push((await hoja('pecho', ent)).includes('flexion-inclinada-mesa'));
    const pm0 = (await hoja('pecho', 'casa')).includes('flexion-inclinada-mesa');
    await poner({ sitio: 'casa', material: ['mesa'] });
    const pm1 = (await hoja('pecho', 'casa')).includes('flexion-inclinada-mesa');
    prueba('36: lo que solo lleva «casa» («' + nom('flexion-inclinada-mesa') + '») no sale en gimnasio, fuera ni calistenia; sí en «Todos», y en «En casa» con la mesa marcada',
      JSON.stringify(solo) === '[false,false,false,true]' && !pm0 && pm1, JSON.stringify({ solo, pm0, pm1 }));
    // lo guardado: solo lo que se marca en casa
    await p36.evaluate(() => { localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, series: [], sitio: 'casa', material: ['biosaludable', 'silla', 'cubo', 'silla', 'otra'], matRev: 1 })); TG_CUERPO.abrir(); });
    await p36.waitForTimeout(200);
    const g36 = await p36.evaluate(() => TG_CUERPO.estado().material);
    prueba('36: lo guardado que no vale, fuera: el aparato biosaludable y lo desconocido no se quedan, y nada repetido', JSON.stringify(g36) === '["silla","cubo"]', JSON.stringify(g36));
    // una ficha con seis fuentes, y la de una ficha de casa, en castellano y en inglés
    const ficha = async (g, id) => {
      await p36.click('#tgc-lista .tgc-fila[data-g="' + g + '"]'); await p36.waitForSelector('.tgc-ej-fila', { timeout: 8000 });
      await p36.click('#tgc-ej-ent [data-v="todos"]'); await p36.click('.tgc-ej-fila[data-id="' + id + '"]'); await p36.waitForTimeout(250);
      const r = await p36.evaluate(() => ({ nom: document.getElementById('tgc-ej-nom').textContent,
        f: [...document.querySelectorAll('#tgc-ej-fuentes a')].map(a => [a.getAttribute('href'), a.target, a.rel]),
        chips: [...document.querySelectorAll('#tgc-ej-chips li')].map(li => li.textContent.trim()) }));
      await p36.keyboard.press('Escape'); await p36.waitForTimeout(150); await p36.keyboard.press('Escape'); await p36.waitForTimeout(200);
      return r;
    };
    await poner({});
    /* «curl-maquina», de las 533, trae 5 fuentes y hasta ahora enseñaba 4; «abdominal-banco-biosaludable», nueva, también 5 */
    const f5 = [];
    for (const [g, id] of [['biceps', 'curl-maquina'], ['core', 'abdominal-banco-biosaludable']]) {
      const x = D36.find(y => y.id === id) || { f: [] }, r = hay(id) ? await ficha(g, id) : { f: [], chips: [] };
      f5.push({ id, n: r.f.length, ok: x.f.length === 5 && r.f.length === 5 && r.f.every((e, i) => e[0] === x.f[i][1] && e[1] === '_blank' && /noopener/.test(e[2])), chips: r.chips });
    }
    prueba('36: las cinco fuentes de «' + nom('curl-maquina') + '» (antes salían 4) y de «' + nom('abdominal-banco-biosaludable') + '», en https, en otra pestaña y sin opener; esta, con «Aparato biosaludable»',
      f5.every(r => r.ok) && f5[1].chips.includes('Aparato biosaludable'), JSON.stringify(f5).slice(0, 300));
    /* (13-11-2026; Jérôme: «con un link con las fuentes que si aparecen 6 es demasiado») las fuentes de la ficha, plegadas tras
       «› Fuentes» y su número, como en «Preguntar»: al tocarlo se abren; otra ficha, o la misma al volver a abrirla, plegadas */
    const estadoF = () => p36.evaluate(() => { const d = document.getElementById('tgc-ej-fuentes-det'), a = document.querySelector('#tgc-ej-fuentes a');
      if (!d) return { falta: 'tgc-ej-fuentes-det' };
      return { abierto: d.open, oculto: d.hidden, tit: document.getElementById('tgc-ej-fuentes-tit').textContent, n: (document.getElementById('tgc-ej-fuentes-n') || {}).textContent,
               /* checkVisibility: el contenido de un details plegado tiene caja (content-visibility: hidden) pero no se pinta */
               enlaces: document.querySelectorAll('#tgc-ej-fuentes a').length, visible: !!(a && (a.checkVisibility ? a.checkVisibility() : a.getClientRects().length)) }; });
    const abrirF = async (g, id) => {
      await p36.click('#tgc-lista .tgc-fila[data-g="' + g + '"]'); await p36.waitForSelector('.tgc-ej-fila', { timeout: 8000 });
      await p36.click('#tgc-ej-ent [data-v="todos"]'); await p36.click('.tgc-ej-fila[data-id="' + id + '"]'); await p36.waitForTimeout(250);
      return estadoF();
    };
    const tocarF = async () => { if (await p36.$('#tgc-ej-fuentes-det > summary')) { await p36.click('#tgc-ej-fuentes-det > summary'); await p36.waitForTimeout(150); } };
    const salirF = async () => { await p36.keyboard.press('Escape'); await p36.waitForTimeout(150); await p36.keyboard.press('Escape'); await p36.waitForTimeout(200); };
    const pl = [];
    if (hay('curl-maquina') && hay('abdominal-banco-biosaludable')) {
      pl.push(await abrirF('biceps', 'curl-maquina'));
      await tocarF(); pl.push(await estadoF()); await salirF();
      pl.push(await abrirF('biceps', 'curl-maquina')); await tocarF(); await salirF();
      pl.push(await abrirF('core', 'abdominal-banco-biosaludable')); await salirF();
    }
    prueba('36: las fuentes de la ficha, plegadas tras «Fuentes» y su número (5): al tocarlo se abren; otra ficha, o la misma al volver, plegadas',
      pl.length === 4 && !pl[0].abierto && !pl[0].oculto && pl[0].tit === 'Fuentes' && pl[0].n === '5' && pl[0].enlaces === 5 && !pl[0].visible &&
      pl[1].abierto && pl[1].visible && !pl[2].abierto && !pl[2].visible && !pl[3].abierto && pl[3].n === '5' && !pl[3].visible, JSON.stringify(pl));
    const vacia = { chips: [] };
    const rc = hay('flexion-inclinada-mesa') ? await ficha('pecho', 'flexion-inclinada-mesa') : vacia;
    await idioma(p36, 'en');
    const rcEn = hay('flexion-inclinada-mesa') ? await ficha('pecho', 'flexion-inclinada-mesa') : vacia;
    await idioma(p36, 'es');
    prueba('36: una ficha de casa dice «En casa» y «Mesa o encimera»; en inglés, «At home» y «Table or worktop»',
      rc.chips.includes('En casa') && rc.chips.includes('Mesa o encimera') && rcEn.chips.includes('At home') && rcEn.chips.includes('Table or worktop'), JSON.stringify([rc.chips, rcEn.chips]));
    // las cifras del asistente, con el catálogo, en los once idiomas (sin navegador)
    const niv = [1, 2, 3].map(n => D36.filter(x => x.n === n).length);
    const mal36 = [];
    for (const l of ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) {
      const A = DAT('asistente-' + l + '.json'), R = id => (A.respuestas || A).find ? (A.respuestas || A).find(r => r.id === id) : (A.respuestas || A)[id];
      const enc = R('encontrar-ejercicios').r, nv = R('nivel-del-ejercicio').r;
      const nums = t => (t.match(/\d+/g) || []).map(Number);
      const filtros = enc.p[0], total = enc.p[enc.p.length - 1], deFuente = nums(nv.p[0]), niveles = nums(nv.p[3]);
      if (![UI.cuerpoEnt_gimnasio[l], UI.cuerpoEnt_fuera[l], UI.cuerpoEnt_calistenia[l], UI.cuerpoSitio_casa[l]].every(t => filtros.includes(t))) mal36.push(l + ': filtros «' + filtros + '»');
      if (!nums(total).includes(D36.length)) mal36.push(l + ': total «' + total + '»');
      if (!(deFuente.includes(D36.length) && deFuente.filter(n => n !== D36.length).reduce((s, n) => s + n, 0) === D36.length)) mal36.push(l + ': de la fuente «' + nv.p[0] + '»');
      if (JSON.stringify(niveles) !== JSON.stringify(niv)) mal36.push(l + ': niveles «' + nv.p[3] + '»');
    }
    prueba('36: el asistente, con el catálogo, en los once idiomas: los cuatro sitios del filtro «Dónde» con el nombre de la app, ' + D36.length +
      ' ejercicios, de la fuente y estimados que suman ' + D36.length + ', y ' + niv.join(', ') + ' por nivel', !mal36.length, mal36.slice(0, 3).join(' | '));
    prueba('36: sin errores de página', e36.length === 0, e36.join(' | '));
    await c36.close();
    // con el catálogo de antes (las 533 primeras): dorsales en casa sin nada marcado, «ningún ejercicio con lo que tiene»
    const c36b = await contexto(b), p36b = await c36b.newPage(), e36b = []; vigilar(p36b, e36b);
    await p36b.route('**/datos/cuerpo/ejercicios.json', async r => {
      const res = await r.fetch(), j = await res.json(); j.ejercicios = j.ejercicios.slice(0, 533);
      await r.fulfill({ response: res, body: JSON.stringify(j), headers: Object.assign({}, res.headers(), { 'content-type': 'application/json' }) });
    });
    await abrirApp(p36b); await abrirPerfilCuerpo(p36b); await suCuerpo(p36b);
    await p36b.evaluate(() => { localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, series: [], sitio: 'casa', matRev: 1 })); TG_CUERPO.abrir(); });
    await p36b.waitForTimeout(250); await abrirPlan(p36b);
    await p36b.waitForFunction(() => /ejercicio/.test((document.querySelector('#tgc-plan-lista [data-g="dorsal"]') || {}).textContent || ''), null, { timeout: 8000 }).catch(() => {});
    const md = await p36b.evaluate(() => (document.querySelector('#tgc-plan-lista [data-g="dorsal"]') || {}).textContent || '');
    prueba('36: con el catálogo de antes, dorsales en casa sin nada marcado: «ningún ejercicio con lo que tiene»', md.includes('ningún ejercicio con lo que tiene'), md.slice(0, 120));
    prueba('36: sin errores de página (catálogo de antes)', e36b.length === 0, e36b.join(' | '));
    await c36b.close();
  }

  // 37. (13-11-2026, nota 37; Jérôme: «Déjalas auto seleccionadas y la gente quita lo que no tiene») «¿Qué tiene en
  //     casa?»: botellas, silla, toalla y mesa, marcadas de entrada y con la lista abierta mientras no se revisa; con
  //     ellas, la sesión A de casa tal cual; lo que se quita se queda quitado (otro día también) y lo que lo pide pasa a su
  //     alternativa; cerrar la lista también la deja revisada; lo guardado antes de la nota 37 recibe las cuatro; lo
  //     revisado, tal cual; lo que no vale, fuera; once idiomas
  {
    const fs = require('fs'), path = require('path');
    const RU = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', 'rutinas.json'), 'utf8'));
    const s37 = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8');
    const UI = {}; { const i = s37.indexOf('var CUERPO_UI = {'), j = s37.indexOf('\n  };', i);
      for (const l of s37.slice(i, j).split('\n')) { const m = l.match(/^\s*"(cuerpo[A-Za-z0-9_]+)": (\{.*\}),?$/); if (m) UI[m[1]] = JSON.parse(m[2]); } }
    const AY = UI.cuerpoPlanMatAyuda || {}, ENT = ['botella', 'silla', 'toalla', 'mesa'], orden = a => JSON.stringify(a.slice().sort());
    const c37 = await contexto(b), p37 = await c37.newPage(), e37 = []; vigilar(p37, e37);
    await abrirApp(p37); await abrirPerfilCuerpo(p37); await suCuerpo(p37);
    /* lo guardado (null: nada) y «Su cuerpo» otra vez, como al volver a abrirlo */
    const poner = o => p37.evaluate(o => { if (o) localStorage.setItem('tenerife.cuerpo', JSON.stringify(o)); else localStorage.removeItem('tenerife.cuerpo'); TG_CUERPO.abrir(); }, o || null)
      .then(() => p37.waitForTimeout(250));
    const guardado = () => p37.evaluate(() => { const g = JSON.parse(localStorage.getItem('tenerife.cuerpo') || '{}'); return { material: g.material, matRev: g.matRev }; });
    const estado = () => p37.evaluate(() => { const e = TG_CUERPO.estado(); return { material: e.material.slice(), matRev: e.matRev }; });
    const ver = () => p37.evaluate(() => { const $ = id => document.getElementById(id); return {
      plan: !$('tgc-plan-cuerpo').hidden, mat: !$('tgc-plan-mat').hidden, abierta: $('tgc-plan-mat').open,
      sel: $('tgc-plan-mat-sel').hidden ? null : $('tgc-plan-mat-sel').textContent, ayuda: $('tgc-plan-mat-ayuda').textContent,
      nom: Object.fromEntries([...document.querySelectorAll('#tgc-plan-mats button')].map(x => [x.dataset.mat, x.textContent])),
      marcados: [...document.querySelectorAll('#tgc-plan-mats button[aria-pressed="true"]')].map(x => x.dataset.mat),
      ses: !$('tgc-ses').hidden, ejs: [...document.querySelectorAll('#tgc-ses-lista > li .tgc-ses-ej-btn')].map(x => x.dataset.id) }; });
    const abrirPlan = async () => { if (!(await ver()).plan) { await p37.click('#tgc-plan-btn'); await p37.waitForTimeout(250); } };
    const sitio = async v => { await p37.click('#tgc-plan-sitios [data-sitio="' + v + '"]'); await p37.waitForTimeout(250); };
    /* «Gimnasio» y otra vez «En casa»: la lista vuelve a abrirse o plegarse sola, como otro día */
    const casaOtraVez = async () => { await abrirPlan(); await sitio('gimnasio'); await sitio('casa'); };
    const esperarSes = () => p37.waitForFunction(() => !document.getElementById('tgc-ses').hidden && document.querySelectorAll('#tgc-ses-lista > li').length > 0, null, { timeout: 10000 }).catch(() => {});
    const c1a = RU.s.find(s => s.id === 'casa-1-a'), tal = JSON.stringify(c1a.e.map(z => z[0]));
    const puede = (id, mat) => RU.x[id][1].every(m => m === 'ninguno' || m === 'pared' || mat.indexOf(m) >= 0);
    const enCasa = mat => { const r = c1a.e.map(z => [z[0]].concat(z[2]).filter(id => puede(id, mat))[0]).filter(Boolean); return r.length ? r : c1a.e.map(z => z[0]); };   // (nota 42) sin ninguno que se pueda, no sale

    // la primera vez (nada guardado): «En casa», con las cuatro marcadas, la lista abierta y el texto que lo explica
    await poner(null); await abrirPlan(); await sitio('casa');
    const r0 = await ver(), s0 = await estado(), g0 = await guardado();
    prueba('37: la primera vez, «En casa»: botellas, silla, toalla y mesa marcadas (y guardadas), sin revisar, la lista abierta y el texto que dice que se quite lo que no se tenga',
      r0.mat && r0.abierta && orden(r0.marcados) === orden(ENT) && r0.sel === ENT.map(m => r0.nom[m]).join(', ') && r0.ayuda === AY.es &&
      JSON.stringify(s0) === JSON.stringify({ material: ENT, matRev: 0 }) && JSON.stringify(g0) === JSON.stringify(s0), JSON.stringify([r0.marcados, r0.sel, r0.abierta, s0, g0]));
    await p37.click('#tgc-plan-niveles [data-nivel="1"]'); await esperarSes();
    const r1 = await ver();
    prueba('37: con lo marcado de entrada, la sesión A de casa (Inicial) sale tal cual, sin ninguna alternativa', r1.ses && JSON.stringify(r1.ejs) === tal &&
      JSON.stringify(enCasa(ENT)) === tal, JSON.stringify(r1.ejs));

    // quita las botellas: se guarda sin ellas y revisado, la lista sigue abierta mientras marca y lo que las pide pasa a su alternativa
    const sinB = ['silla', 'toalla', 'mesa'];
    await p37.click('#tgc-plan-mats [data-mat="botella"]'); await p37.waitForTimeout(250); await esperarSes();
    const r2 = await ver(), g2 = await guardado();
    prueba('37: al quitar las botellas, se guarda sin ellas y revisado, y lo que las pide pasa a su alternativa (' + enCasa(sinB).filter(id => !c1a.e.some(z => z[0] === id)).join(', ') + ') o, sin ninguna, no sale (nota 42)',
      r2.abierta && JSON.stringify(g2) === JSON.stringify({ material: sinB, matRev: 1 }) && JSON.stringify(r2.ejs) === JSON.stringify(enCasa(sinB)) &&
      JSON.stringify(enCasa(sinB)) !== tal, JSON.stringify([r2.ejs, g2]));

    // otro día: siguen quitadas, y la lista sale plegada con lo marcado en la línea de debajo
    await p37.evaluate(() => { TG_CUERPO.cerrar(); }); await p37.waitForTimeout(300);
    await p37.reload({ waitUntil: 'load' }); await abrirApp(p37); await abrirPerfilCuerpo(p37); await suCuerpo(p37); await abrirPlan(); await esperarSes();
    const r3 = await ver();
    prueba('37: otro día, las botellas siguen quitadas, la lista plegada con «' + sinB.map(m => r3.nom[m]).join(', ') + '» a la vista y la sesión con su alternativa',
      r3.mat && !r3.abierta && orden(r3.marcados) === orden(sinB) && r3.sel === sinB.map(m => r3.nom[m]).join(', ') && JSON.stringify(r3.ejs) === JSON.stringify(enCasa(sinB)),
      JSON.stringify([r3.abierta, r3.marcados, r3.sel, r3.ejs]));

    // cerrar la lista sin cambiar nada también la deja revisada: las cuatro se quedan, y la próxima vez sale plegada
    await poner(null); await abrirPlan(); await sitio('casa');
    const r4a = await ver();
    await p37.click('#tgc-plan-mat > summary'); await p37.waitForTimeout(300);
    const g4 = await guardado();
    await casaOtraVez();
    const r4 = await ver();
    prueba('37: al cerrar la lista sin cambiar nada, queda revisada con las cuatro, y la próxima vez sale plegada', r4a.abierta &&
      JSON.stringify(g4) === JSON.stringify({ material: ENT, matRev: 1 }) && r4.mat && !r4.abierta && orden(r4.marcados) === orden(ENT), JSON.stringify([r4a.abierta, g4, r4.abierta, r4.marcados]));

    // lo guardado antes de la nota 37 (sin matRev): las cuatro se suman a lo que tenía, sin revisar y con la lista abierta
    await poner({ v: 1, series: [], sitio: 'casa', material: ['mancuernas'] });
    const s5 = await estado();
    await casaOtraVez();
    const r5 = await ver(), g5 = await guardado();
    prueba('37: lo guardado antes de la nota 37: las cuatro se suman a lo que tenía (mancuernas), sin revisar, con la lista abierta, y así se guarda',
      JSON.stringify(s5) === JSON.stringify({ material: ['mancuernas'].concat(ENT), matRev: 0 }) && r5.abierta && orden(r5.marcados) === orden(['mancuernas'].concat(ENT)) &&
      JSON.stringify(g5) === JSON.stringify(s5), JSON.stringify([s5, r5.abierta, r5.marcados, g5]));

    // revisada: lo guardado tal cual (sin nada marcado, nada y la lista abierta; con la banda, solo la banda y plegada)
    await poner({ v: 1, series: [], sitio: 'casa', material: [], matRev: 1 });
    const s6 = await estado(); await casaOtraVez(); const r6 = await ver();
    await poner({ v: 1, series: [], sitio: 'casa', material: ['banda'], matRev: 1 });
    const s7 = await estado(); await casaOtraVez(); const r7 = await ver();
    prueba('37: revisada, lo guardado tal cual: sin nada marcado, nada (y la lista abierta); con la banda, solo la banda (y plegada)',
      JSON.stringify(s6) === JSON.stringify({ material: [], matRev: 1 }) && r6.abierta && !r6.marcados.length && r6.sel === null &&
      JSON.stringify(s7) === JSON.stringify({ material: ['banda'], matRev: 1 }) && !r7.abierta && JSON.stringify(r7.marcados) === '["banda"]' && r7.sel === r7.nom.banda,
      JSON.stringify([s6, r6.abierta, s7, r7.abierta, r7.sel]));

    // lo guardado que no vale: solo matRev 1 cuenta como revisada
    const v37 = [];
    for (const mr of [true, '1', 2, 0, null]) { await poner({ v: 1, series: [], material: [], matRev: mr }); v37.push(await estado()); }
    prueba('37: lo guardado que no vale: con matRev true, «1», 2, 0 o nada, la lista no está revisada y lleva las cuatro',
      v37.every(e => JSON.stringify(e) === JSON.stringify({ material: ENT, matRev: 0 })), JSON.stringify(v37));

    // once idiomas: el texto de la lista
    const mal37 = [];
    for (const l of ['en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) {
      await idioma(p37, l);
      const t = await p37.evaluate(() => document.getElementById('tgc-plan-mat-ayuda').textContent);
      if (!AY[l] || t !== AY[l] || t === AY.es || t.indexOf('{') >= 0) mal37.push(l + ': ' + t);
    }
    await idioma(p37, 'es');
    prueba('37: el texto de «¿Qué tiene en casa?» en los once idiomas', !mal37.length && ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'].every(l => typeof AY[l] === 'string' && AY[l]), mal37.join(' | '));
    prueba('37: sin errores de página', e37.length === 0, e37.join(' | '));
    await c37.close();
  }

  // 40. (13-11-2026, nota 40; Jérôme: «Hazme un plan completo de estiramiento. Cuerpo completo. Zona individuales. Fuera
  //     y adentro. Con y sin material»; para la app, «Junto a las rutinas») los estiramientos en «¿Qué entreno hoy?»: tras
  //     el sitio, Fuerza o Estiramientos (no se guarda); el cuerpo completo y los 12 grupos, dentro y fuera, con lo que hay
  //     (en casa, lo marcado; lo que no se puede, a su alternativa, y sin ninguna, fuera); la pauta del ACSM y la de los
  //     mayores; el texto y las fuentes; «¿antes o después?» abre su
  //     respuesta; una fila abre su ficha; al final de la sesión de fuerza, «Después: estire lo que ha trabajado»; el
  //     resumen; once idiomas; y un fichero que no vale, fuera
  {
    const fs = require('fs'), path = require('path');
    const DAT = n => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', n), 'utf8'));
    const ES = DAT('estiramientos.json'), RU = DAT('rutinas.json'), NOM = DAT('ejercicios-es.json');
    const s40 = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8');
    const UI = {}; { const i = s40.indexOf('var CUERPO_UI = {'), j = s40.indexOf('\n  };', i);
      for (const l of s40.slice(i, j).split('\n')) { const m = l.match(/^\s*"(cuerpo[A-Za-z0-9_]+)": (\{.*\}),?$/); if (m) UI[m[1]] = JSON.parse(m[2]); } }
    const ANIO = new Date().getFullYear(), G40 = ['pecho', 'dorsal', 'espalda_alta', 'hombros', 'biceps', 'triceps', 'antebrazo', 'core', 'gluteos', 'cuadriceps', 'isquios', 'pantorrilla'];
    const ENT = ['botella', 'silla', 'toalla', 'mesa'];
    const LISTA = (si, z) => ES.z.find(q => q.si === si && q.z === z).e;
    const puede = (id, hay) => ES.x[id][1].every(m => m === 'ninguno' || hay.indexOf(m) >= 0);
    /* lo que sale: de cada fila, el primero que se pueda; la fila sin ninguno que se pueda no sale (sin ninguna, la lista tal cual) */
    const ver = (lista, hay) => { const r = lista.map(w => [w[0]].concat(w[1]).filter(id => puede(id, hay))[0]).filter(Boolean); return r.length ? r : lista.map(w => w[0]); };
    const c40 = await contexto(b), p40 = await c40.newPage(), e40 = []; vigilar(p40, e40);
    await abrirApp(p40); await abrirPerfilCuerpo(p40); await suCuerpo(p40);
    /* lo guardado (sin series, o las de unos ejercicios) y el año de nacimiento del perfil; «Su cuerpo» otra vez */
    const poner = (extra, nac) => p40.evaluate(([ex, na]) => {
      localStorage.setItem('tenerife.cuerpo', JSON.stringify(Object.assign({ v: 1, series: [] }, ex || {})));
      const pf = JSON.parse(localStorage.getItem('tenerife.perfil') || '{}'); if (na) pf.nacimiento = na; else delete pf.nacimiento;
      localStorage.setItem('tenerife.perfil', JSON.stringify(pf));
      TG_CUERPO.abrir();
    }, [extra || null, nac || null]).then(() => p40.waitForTimeout(250));
    const leer = () => p40.evaluate(() => {
      const $ = id => document.getElementById(id), vis = id => !$(id).hidden;
      return {
        abierto: vis('tgc-plan-cuerpo'), res: $('tgc-plan-resumen').textContent,
        queVis: vis('tgc-plan-que-f'), queTit: $('tgc-plan-que-tit').textContent,
        que: [...document.querySelectorAll('#tgc-plan-que button')].map(x => x.dataset.que + ':' + x.textContent + ':' + x.getAttribute('aria-pressed')),
        nivelVis: vis('tgc-plan-nivel-f'), ses: vis('tgc-ses'), porque: vis('tgc-plan-porque'), lista: vis('tgc-plan-lista'),
        sesEstirar: vis('tgc-ses-estirar') && vis('tgc-ses') ? $('tgc-ses-estirar').textContent : null,
        sesIds: [...document.querySelectorAll('#tgc-ses-lista > li .tgc-ses-ej-btn')].map(x => x.dataset.id),
        est: vis('tgc-est'), estTit: $('tgc-est-tit').textContent, nom: $('tgc-est-nom').textContent,
        como: $('tgc-est-como').textContent, intro: $('tgc-est-intro').textContent, antes: $('tgc-est-antes').textContent,
        zonas: [...document.querySelectorAll('#tgc-est-zonas button')].map(x => x.dataset.zona + ':' + x.getAttribute('aria-pressed')),
        zonasTxt: [...document.querySelectorAll('#tgc-est-zonas button')].map(x => x.textContent),
        ejs: [...document.querySelectorAll('#tgc-est-lista > li')].map(li => ({ id: li.querySelector('.tgc-ses-ej-btn').dataset.id,
          nom: li.querySelector('.tgc-ses-ej-nom').textContent, pauta: li.querySelector('.tgc-ses-ej-pauta').textContent,
          alts: [...li.querySelectorAll('.tgc-ses-alts button')].map(x => x.dataset.id) })),
        fuentes: [...document.querySelectorAll('#tgc-est-f .tgc-resp-f li')].map(li => ({ c: li.querySelector('a').textContent, u: li.querySelector('a').getAttribute('href'),
          tg: li.querySelector('a').target, rel: li.querySelector('a').rel, l: li.querySelector('.tgc-resp-leido').lastChild.textContent })),
        txt: vis('tgc-plan-txt') ? $('tgc-plan-txt').textContent : null };
    });
    const abrirPlan = async () => { if (!(await leer()).abierto) { await p40.click('#tgc-plan-btn'); await p40.waitForTimeout(250); } };
    const que = async v => { await p40.click('#tgc-plan-que [data-que="' + v + '"]'); await p40.waitForTimeout(250); };
    const zona = async v => { await p40.click('#tgc-est-zonas [data-zona="' + v + '"]'); await p40.waitForTimeout(200); };
    const esperarEst = () => p40.waitForFunction(() => !document.getElementById('tgc-est').hidden && document.querySelectorAll('#tgc-est-lista > li').length > 0, null, { timeout: 10000 }).catch(() => {});
    const esperarSes = () => p40.waitForFunction(() => !document.getElementById('tgc-ses').hidden && document.querySelectorAll('#tgc-ses-lista > li').length > 0, null, { timeout: 10000 }).catch(() => {});
    const ids = r => JSON.stringify(r.ejs.map(e => e.id));
    const PA = '2–4 × 10–30 s', PM = '2 × 30–60 s';

    // sin sitio, no se pregunta qué hacer; con el sitio, Fuerza (elegida) o Estiramientos, y en Fuerza el nivel como hasta ahora
    await poner({ sitio: '' }); await abrirPlan();
    const f0 = await leer();
    prueba('40: sin sitio elegido no se pregunta qué hacer hoy', !f0.queVis && !f0.est, JSON.stringify([f0.queVis, f0.est]));
    await poner({ sitio: 'casa', material: ENT, matRev: 1 }); await abrirPlan();
    const f1 = await leer();
    prueba('40: con el sitio, «¿Qué quiere hacer hoy?» con «Fuerza» (elegida) y «Estiramientos»; con Fuerza, el nivel y nada de estiramientos',
      f1.queVis && f1.queTit === UI.cuerpoPlanQue.es && JSON.stringify(f1.que) === JSON.stringify(['fuerza:' + UI.cuerpoTipo_fuerza.es + ':true', 'estirar:' + UI.cuerpoPlanQue_estirar.es + ':false']) &&
      f1.nivelVis && !f1.est && f1.porque, JSON.stringify(f1).slice(0, 400));

    // Estiramientos en casa, con lo de entrada: el cuerpo completo, uno por grupo, con su pauta, su texto y sus fuentes
    await que('estirar'); await esperarEst();
    const f2 = await leer(), dentroEnt = ver(LISTA('dentro', 'cuerpo'), ['pared'].concat(ENT));
    prueba('40: «Estiramientos»: sin nivel, sin sesión, sin el plan por grupos ni «¿Por qué?»; «Sus estiramientos», «Cuerpo completo · En casa» y las 13 zonas',
      f2.est && !f2.nivelVis && !f2.ses && !f2.lista && !f2.porque && f2.estTit === UI.cuerpoEstTit.es && f2.nom === UI.cuerpoEstCuerpo.es + ' · ' + UI.cuerpoSitio_casa.es &&
      JSON.stringify(f2.zonas) === JSON.stringify(['cuerpo:true'].concat(G40.map(g => g + ':false'))), JSON.stringify([f2.nom, f2.zonas]).slice(0, 400));
    prueba('40: el cuerpo completo en casa: 12 estiramientos, uno de cada grupo, con su nombre y «' + PA + '»',
      ids(f2) === JSON.stringify(dentroEnt) && new Set(f2.ejs.map(e => ES.x[LISTA('dentro', 'cuerpo')[f2.ejs.indexOf(e)][0]][0][0])).size === 12 &&
      f2.ejs.every(e => e.nom === NOM[e.id][0] && e.pauta === PA), ids(f2));
    const fk = [...new Set(ES.p.adulto.f.concat(ES.i.f))];
    prueba('40: arriba, cómo estirar (ACSM, Mayo Clinic) y para qué y cuándo (también la Cochrane y el NHS), con sus ' + fk.length + ' fuentes y lo leído, en pestaña nueva',
      f2.como === ES.p.adulto.x.es && f2.intro === ES.i.t.es && JSON.stringify(f2.fuentes.map(q => q.c)) === JSON.stringify(fk.map(k => ES.f[k].c)) &&
      f2.fuentes.every((q, i) => q.u === ES.f[fk[i]].u && q.l === ES.f[fk[i]].l && q.tg === '_blank' && /noopener/.test(q.rel)), JSON.stringify(f2.fuentes.map(q => q.c)));

    // cerrado, el resumen lo dice
    await p40.click('#tgc-plan-btn'); await p40.waitForTimeout(200);
    const f3 = await leer();
    prueba('40: cerrado, «Para hoy: Estiramientos · Cuerpo completo.»', !f3.abierto && f3.res === UI.cuerpoPlanPara.es.replace('{lista}', UI.cuerpoPlanQue_estirar.es + ' · ' + UI.cuerpoEstCuerpo.es), f3.res);
    await abrirPlan(); await esperarEst();

    // una zona: los isquiotibiales
    await zona('isquios');
    const f4 = await leer();
    prueba('40: «Isquiotibiales»: sus ' + LISTA('dentro', 'isquios').length + ' estiramientos y la zona marcada',
      ids(f4) === JSON.stringify(ver(LISTA('dentro', 'isquios'), ['pared'].concat(ENT))) &&
      f4.zonas.includes('isquios:true') && f4.nom.indexOf(UI.cuerpoG_isquios.es) === 0, JSON.stringify([ids(f4), f4.nom]));
    await zona('cuerpo');

    // en casa sin nada marcado, lo que pide silla pasa a su alternativa; en el gimnasio, lo de un gimnasio; fuera y en calistenia, la lista de fuera
    await poner({ sitio: 'casa', material: [], matRev: 1 }); await abrirPlan(); await esperarEst();
    const f5 = await leer(), sinNada = ver(LISTA('dentro', 'cuerpo'), ['pared']);
    prueba('40: en casa sin nada marcado, lo que pide algo pasa a su alternativa (' + sinNada.filter((id, i) => id !== LISTA('dentro', 'cuerpo')[i][0]).join(', ') + ')',
      ids(f5) === JSON.stringify(sinNada) && sinNada.some((id, i) => id !== LISTA('dentro', 'cuerpo')[i][0]), ids(f5));
    await zona('triceps');
    const f5b = await leer(), quita = LISTA('dentro', 'triceps').filter(w => ![w[0]].concat(w[1]).some(id => puede(id, ['pared']))).map(w => w[0]);
    prueba('40: en casa sin nada marcado, lo que no se puede con nada no sale (en «Tríceps», ' + quita.map(id => '«' + NOM[id][0] + '»').join(', ') + ')',
      quita.length > 0 && ids(f5b) === JSON.stringify(ver(LISTA('dentro', 'triceps'), ['pared'])) && f5b.ejs.length === LISTA('dentro', 'triceps').length - quita.length &&
      f5b.ejs.every(e => quita.indexOf(e.id) < 0 && e.alts.every(a => quita.indexOf(a) < 0)), JSON.stringify([ids(f5b), quita]));
    await zona('cuerpo');
    await poner({ sitio: 'gimnasio' }); await abrirPlan(); await esperarEst();
    const f6 = await leer();
    prueba('40: en el gimnasio, con lo que hay en un gimnasio', ids(f6) === JSON.stringify(ver(LISTA('dentro', 'cuerpo'), ['pared'].concat(ES.h.gimnasio))) &&
      f6.nom === UI.cuerpoEstCuerpo.es + ' · ' + UI.cuerpoEnt_gimnasio.es, JSON.stringify([ids(f6), f6.nom]));
    await poner({ sitio: 'fuera' }); await abrirPlan(); await esperarEst();
    const f7 = await leer();
    await poner({ sitio: 'calistenia' }); await abrirPlan(); await esperarEst();
    const f8 = await leer();
    prueba('40: fuera y en calistenia, los de fuera (pared, banco o escalón)', ids(f7) === JSON.stringify(ver(LISTA('fuera', 'cuerpo'), ['pared'].concat(ES.h.fuera))) &&
      ids(f8) === JSON.stringify(ver(LISTA('fuera', 'cuerpo'), ['pared'].concat(ES.h.calistenia))) && f7.nom === UI.cuerpoEstCuerpo.es + ' · ' + UI.cuerpoEnt_fuera.es &&
      ids(f7) !== ids(f6), JSON.stringify([ids(f7), f7.nom]).slice(0, 400));
    // todas las zonas, dentro y fuera: con lo de entrada en casa, ninguna lista vacía y cada estiramiento con nombre y pauta
    const malZ = [];
    for (const [sitio, si, hay] of [['casa', 'dentro', ['pared'].concat(ENT)], ['fuera', 'fuera', ['pared'].concat(ES.h.fuera)]]) {
      await poner({ sitio, material: ENT, matRev: 1 }); await abrirPlan(); await esperarEst();
      for (const z of G40) {
        await zona(z);
        const r = await leer();
        if (ids(r) !== JSON.stringify(ver(LISTA(si, z), hay)) || !r.ejs.length || r.ejs.some(e => e.nom !== NOM[e.id][0] || e.pauta !== PA)) malZ.push(si + ':' + z + ' ' + ids(r));
      }
      await zona('cuerpo');
    }
    prueba('40: las 12 zonas, dentro y fuera, con su lista, sus nombres y su pauta', !malZ.length, malZ.join(' | '));

    // desde los 65 (año de nacimiento del perfil), la pauta de los mayores
    await poner({ sitio: 'casa', material: ENT, matRev: 1 }, ANIO - 70); await abrirPlan(); await esperarEst();
    const f9 = await leer();
    prueba('40: con 69 o 70 años, «' + PM + '» y el texto de los mayores', f9.ejs.length === 12 && f9.ejs.every(e => e.pauta === PM) && f9.como === ES.p.mayor.x.es, JSON.stringify([f9.ejs[0], f9.como]).slice(0, 300));
    await poner({ sitio: 'casa', material: ENT, matRev: 1 }); await abrirPlan(); await esperarEst();

    // «¿Tengo que estirar antes o después de entrenar?» abre la respuesta del asistente; una fila abre su ficha
    await p40.click('#tgc-est-antes');
    await p40.waitForFunction(() => document.querySelectorAll('#tgc-charla .tgc-resp').length >= 1, null, { timeout: 10000 }).catch(() => {});
    await p40.waitForTimeout(200);
    const q40 = await p40.evaluate(() => ({ modo: document.getElementById('tgc-modo-p').getAttribute('aria-pressed'), charla: document.getElementById('tgc-charla').textContent }));
    prueba('40: «' + UI.cuerpoEstAntes.es + '» abre «Preguntar» con esa respuesta', q40.modo === 'true' && q40.charla.indexOf(UI.cuerpoEstAntes.es) >= 0, q40.charla.slice(0, 200));
    await p40.click('#tgc-modo-m'); await p40.waitForTimeout(250); await abrirPlan(); await esperarEst();
    const pri = (await leer()).ejs[0];
    await p40.click('#tgc-est-lista > li:first-child .tgc-ses-ej-btn'); await p40.waitForTimeout(400);
    const h40 = await p40.evaluate(() => ({ abierta: !document.getElementById('tgc-hoja').hidden, nom: document.getElementById('tgc-ej-nom').textContent }));
    prueba('40: tocar el primero abre la ficha de «' + NOM[pri.id][0] + '»', h40.abierta && h40.nom === NOM[pri.id][0], JSON.stringify(h40));
    await p40.keyboard.press('Escape'); await p40.waitForTimeout(150); await p40.keyboard.press('Escape'); await p40.waitForTimeout(250);

    // de la sesión de fuerza (Intermedio A: el tronco) a los estiramientos de lo trabajado; y otra vez a Fuerza
    await poner({ sitio: 'casa', material: ENT, matRev: 1, nivel: 2 }); await abrirPlan();
    await que('fuerza'); await esperarSes();
    const f10 = await leer(), gs = [...new Set(f10.sesIds.flatMap(id => RU.x[id][0]))];
    await p40.click('#tgc-ses-estirar'); await esperarEst();
    const f11 = await leer(), deSes = ver(LISTA('dentro', 'cuerpo').filter(w => gs.includes(ES.x[w[0]][0][0])), ['pared'].concat(ENT));
    prueba('40: al final de la sesión, «' + UI.cuerpoSesEstirar.es + '»; lleva a «Sesión de hoy», con un estiramiento por grupo de la sesión (' + gs.length + ')',
      f10.sesEstirar === UI.cuerpoSesEstirar.es && f11.est && f11.zonas[0] === 'sesion:true' && f11.zonasTxt[0] === UI.cuerpoEstSesion.es &&
      ids(f11) === JSON.stringify(deSes) && gs.length > 0 && gs.length < 12 && f11.ejs.length === gs.length && f11.nom.indexOf(UI.cuerpoEstSesion.es) === 0 &&
      JSON.stringify(f11.que.map(x => x.split(':')[2])) === '["false","true"]',
      JSON.stringify([f10.sesEstirar, gs, ids(f11), f11.zonas.slice(0, 2)]).slice(0, 400));
    await que('fuerza'); await esperarSes();
    const f12 = await leer();
    prueba('40: otra vez «Fuerza»: la sesión y el nivel, sin estiramientos', f12.ses && f12.nivelVis && !f12.est && f12.porque, JSON.stringify([f12.ses, f12.nivelVis, f12.est]));

    // no se guarda: al volver a abrir la app, Fuerza
    await que('estirar'); await esperarEst();
    await p40.evaluate(() => { TG_CUERPO.cerrar(); }); await p40.waitForTimeout(300);
    await p40.reload({ waitUntil: 'load' }); await abrirApp(p40); await abrirPerfilCuerpo(p40); await suCuerpo(p40); await abrirPlan();
    const f13 = await leer(), g13 = await p40.evaluate(() => JSON.parse(localStorage.getItem('tenerife.cuerpo')));
    prueba('40: no se guarda: otro día sale «Fuerza» elegida, y lo guardado no lleva nada de estiramientos',
      JSON.stringify(f13.que.map(x => x.split(':')[2])) === '["true","false"]' && !f13.est && !Object.keys(g13).some(k => /est|que/i.test(k)), JSON.stringify([f13.que, Object.keys(g13)]));

    // once idiomas
    await que('estirar'); await esperarEst();
    const es40 = await leer(), mal40 = [];
    for (const l of ['en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) {
      await idioma(p40, l); await p40.waitForTimeout(300);
      await p40.waitForFunction(n => { const x = document.querySelector('#tgc-est-lista .tgc-ses-ej-nom'); return x && x.textContent !== n; }, es40.ejs[0].nom, { timeout: 8000 }).catch(() => {});
      const m = await leer(), NL = DAT('ejercicios-' + l + '.json');
      const pa = UI.cuerpoRutSeg[l].replace('{series}', '2–4').replace('{seg}', '10–30');
      const t = [m.queTit, m.estTit, m.nom, m.como, m.intro, m.antes].concat(m.zonasTxt, m.que.map(x => x.split(':')[1]));
      if (m.queTit !== UI.cuerpoPlanQue[l] || m.estTit !== UI.cuerpoEstTit[l] || m.como !== ES.p.adulto.x[l] || m.intro !== ES.i.t[l] || m.antes !== UI.cuerpoEstAntes[l] ||
          m.nom !== UI.cuerpoEstCuerpo[l] + ' · ' + UI.cuerpoSitio_casa[l] || m.zonasTxt[0] !== UI.cuerpoEstCuerpo[l] || m.zonasTxt[1] !== UI.cuerpoG_pecho[l] ||
          m.que[1].split(':')[1] !== UI.cuerpoPlanQue_estirar[l] || m.ejs.some(e => e.pauta !== pa || e.nom !== (NL[e.id] || NOM[e.id])[0]) ||
          t.some(x => !x || x.indexOf('{') >= 0)) mal40.push(l + ': ' + JSON.stringify([m.queTit, m.nom, m.ejs[0]]).slice(0, 160));
    }
    await idioma(p40, 'es');
    prueba('40: en los once idiomas: la pregunta, las dos opciones, el título, las zonas, la pauta, los textos y los nombres', !mal40.length, mal40.join(' | '));
    prueba('40: sin errores de página', e40.length === 0, e40.join(' | '));
    await c40.close();

    // un fichero que no vale (otra versión): «Estiramientos» dice que no se ha podido cargar, sin romper nada
    const c40b = await contexto(b), p40b = await c40b.newPage(), e40b = []; vigilar(p40b, e40b);
    await c40b.route('**/datos/cuerpo/estiramientos.json', r => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(Object.assign({}, ES, { v: 2 })) }));
    await abrirApp(p40b); await abrirPerfilCuerpo(p40b); await suCuerpo(p40b);
    await p40b.evaluate(() => { localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, series: [], sitio: 'fuera' })); TG_CUERPO.abrir(); });
    await p40b.waitForTimeout(250); await p40b.click('#tgc-plan-btn'); await p40b.waitForTimeout(250);
    await p40b.click('#tgc-plan-que [data-que="estirar"]'); await p40b.waitForTimeout(1200);
    const r40b = await p40b.evaluate(() => ({ est: !document.getElementById('tgc-est').hidden, txt: document.getElementById('tgc-plan-txt').hidden ? null : document.getElementById('tgc-plan-txt').textContent }));
    prueba('40: un estiramientos.json que no vale: no se usa y lo dice («' + UI.cuerpoErrorEj.es + '»), sin errores de página', !r40b.est && r40b.txt === UI.cuerpoErrorEj.es && e40b.length === 0,
      JSON.stringify([r40b, e40b]));
    await c40b.close();
  }

  // 42. (13-11-2026, nota 42; Jérôme: «si uno no tiene botella como hace ejercicio con botella») en las rutinas de casa,
  //     lo que no se puede con nada de lo marcado no sale, como en los estiramientos: sin botellas, el curl de la sesión A;
  //     sin nada marcado, nada que pida material; con mochila, el curl con mochila; en el gimnasio, la sesión tal cual; y
  //     si en una sesión no quedara ninguno, la sesión tal cual (no «Hoy, descanso»)
  {
    const fs = require('fs'), path = require('path');
    const RU = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', 'rutinas.json'), 'utf8'));
    const S42 = (si, n, l) => RU.s.find(q => q.si === si && q.n === n && q.l === l);
    const c1a = S42('casa', 1, 'A'), mains = c1a.e.map(z => z[0]);
    const puede = (id, mat) => RU.x[id][1].every(m => m === 'ninguno' || m === 'pared' || mat.indexOf(m) >= 0);
    /* lo que sale: de cada ejercicio, el primero que se pueda; sin ninguno, fuera; si no quedara ninguno, la sesión tal cual */
    const enCasa = mat => { const r = c1a.e.map(z => [z[0]].concat(z[2]).filter(id => puede(id, mat))[0]).filter(Boolean); return r.length ? r : mains; };
    const sinNinguno = mat => c1a.e.filter(z => ![z[0]].concat(z[2]).some(id => puede(id, mat)));
    const c42 = await contexto(b), p42 = await c42.newPage(), e42 = []; vigilar(p42, e42);
    await abrirApp(p42); await abrirPerfilCuerpo(p42); await suCuerpo(p42);
    const poner = o => p42.evaluate(o => { localStorage.setItem('tenerife.cuerpo', JSON.stringify(Object.assign({ v: 1, series: [] }, o))); TG_CUERPO.abrir(); }, o)
      .then(() => p42.waitForTimeout(250));
    const leer = () => p42.evaluate(() => { const $ = id => document.getElementById(id); return {
      abierto: !$('tgc-plan-cuerpo').hidden, ses: !$('tgc-ses').hidden, nom: $('tgc-ses-nom').textContent,
      tit: $('tgc-plan-tit').hidden ? null : $('tgc-plan-tit').textContent,
      ejs: [...document.querySelectorAll('#tgc-ses-lista > li .tgc-ses-ej-btn')].map(x => x.dataset.id),
      alts: [...document.querySelectorAll('#tgc-ses-lista > li')].map(li => [...li.querySelectorAll('.tgc-ses-alts button')].map(x => x.dataset.id)) }; });
    const abrirPlan = async () => { if (!(await leer()).abierto) { await p42.click('#tgc-plan-btn'); await p42.waitForTimeout(250); } };
    const esperarSes = () => p42.waitForFunction(() => !document.getElementById('tgc-ses').hidden && document.querySelectorAll('#tgc-ses-lista > li').length > 0, null, { timeout: 10000 }).catch(() => {});

    // sin botellas (silla, toalla y mesa marcadas): el curl con botellas no sale, ni sus alternativas (con mancuernas, mochila o banda)
    const sinB = ['silla', 'toalla', 'mesa'], q1 = sinNinguno(sinB), ids1 = q1.flatMap(z => [z[0]].concat(z[2]));
    await poner({ sitio: 'casa', material: sinB, matRev: 1, nivel: 1 }); await abrirPlan(); await esperarSes();
    const r1 = await leer();
    prueba('42: sin botellas, en la sesión A de casa (Inicial) no sale «' + q1.map(z => z[0]).join(', ') + '» ni sus alternativas; los otros ' + (mains.length - q1.length) + ', como antes',
      r1.ses && r1.nom === 'Sesión A · Inicial' && q1.length === 1 && JSON.stringify(r1.ejs) === JSON.stringify(enCasa(sinB)) && r1.ejs.length === mains.length - 1 &&
      !r1.ejs.some(id => ids1.includes(id)) && !r1.alts.flat().some(id => ids1.includes(id)), JSON.stringify([r1.nom, r1.ejs, q1.map(z => z[0])]));

    // sin nada marcado: nada que pida material, y sale la sesión, no «Hoy, descanso»
    await poner({ sitio: 'casa', material: [], matRev: 1, nivel: 1 }); await abrirPlan(); await esperarSes();
    const r2 = await leer();
    prueba('42: sin nada marcado, la sesión A sale sin nada que pida material (' + enCasa([]).length + ' de ' + mains.length + '), y no «Hoy, descanso»',
      r2.ses && r2.tit === null && JSON.stringify(r2.ejs) === JSON.stringify(enCasa([])) && r2.ejs.length < mains.length &&
      r2.ejs.every(id => puede(id, [])) && r2.alts.flat().every(id => puede(id, [])), JSON.stringify([r2.ses, r2.tit, r2.ejs]));

    // con mochila y sin botellas: el curl sale con su alternativa con mochila
    await poner({ sitio: 'casa', material: ['mochila'], matRev: 1, nivel: 1 }); await abrirPlan(); await esperarSes();
    const r3 = await leer();
    prueba('42: con mochila y sin botellas, el curl sale con su alternativa con mochila, y la sesión entera',
      r3.ses && JSON.stringify(r3.ejs) === JSON.stringify(enCasa(['mochila'])) && r3.ejs.includes('curl-biceps-mochila') && r3.ejs.length === mains.length, JSON.stringify(r3.ejs));

    // en el gimnasio no se quita nada: la sesión tal cual
    await poner({ sitio: 'gimnasio', nivel: 1 }); await abrirPlan(); await esperarSes();
    const r4 = await leer(), g1a = S42('gimnasio', 1, 'A');
    prueba('42: en el gimnasio no se quita nada: la sesión A tal cual', r4.ses && r4.nom === 'Sesión A · Inicial' && JSON.stringify(r4.ejs) === JSON.stringify(g1a.e.map(z => z[0])), JSON.stringify(r4.ejs));
    prueba('42: sin errores de página', e42.length === 0, e42.join(' | '));
    await c42.close();

    // si en una sesión no quedara ninguno: un rutinas.json de prueba en el que todo lo de la sesión A de casa pide botellas
    const RX = JSON.parse(JSON.stringify(RU));
    c1a.e.forEach(z => [z[0]].concat(z[2]).forEach(id => { RX.x[id][1] = ['botella']; }));
    const c42b = await contexto(b), p42b = await c42b.newPage(), e42b = []; vigilar(p42b, e42b);
    await c42b.route('**/datos/cuerpo/rutinas.json', r => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(RX) }));
    await abrirApp(p42b); await abrirPerfilCuerpo(p42b); await suCuerpo(p42b);
    await p42b.evaluate(() => { localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, series: [], sitio: 'casa', material: [], matRev: 1, nivel: 1 })); TG_CUERPO.abrir(); });
    await p42b.waitForTimeout(250); await p42b.click('#tgc-plan-btn');
    await p42b.waitForFunction(() => !document.getElementById('tgc-ses').hidden && document.querySelectorAll('#tgc-ses-lista > li').length > 0, null, { timeout: 10000 }).catch(() => {});
    const r5 = await p42b.evaluate(() => ({ ses: !document.getElementById('tgc-ses').hidden, tit: document.getElementById('tgc-plan-tit').hidden ? null : document.getElementById('tgc-plan-tit').textContent,
      ejs: [...document.querySelectorAll('#tgc-ses-lista > li .tgc-ses-ej-btn')].map(x => x.dataset.id) }));
    prueba('42: si en una sesión no quedara ninguno (todo pide botellas y no hay), sale la sesión tal cual, no «Hoy, descanso»; sin errores de página',
      r5.ses && r5.tit === null && JSON.stringify(r5.ejs) === JSON.stringify(mains) && e42b.length === 0, JSON.stringify([r5, e42b]));
    await c42b.close();
  }

  // 43. (15-11-2026; Jérôme: «los vídeos que acompañan los ejercicios son un poco complicados de encontrar. Cuando pone el
  //     nombre de los ejercicios un emoji vídeo y un botón cuando selecciona el ejercicio») 🎬 detrás del nombre de los
  //     ejercicios con vídeo (datos/cuerpo/con-video.json) en las listas que abren su ficha (el grupo, la sesión del día y sus
  //     alternativas, las variantes y «Variante de …»), «🎬 Solo con vídeo» en los filtros del grupo y «🎬 Ver el vídeo» en la
  //     ficha, que lleva al vídeo y lo pone en marcha; en los once idiomas. Sin el índice: ni 🎬, ni filtro, ni botón, y la
  //     ficha enseña el vídeo como antes; sin el módulo del vídeo, el botón se va; un índice con basura no pinta nada raro
  {
    const fs = require('fs'), path = require('path');
    const LEE = f => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', f), 'utf8'));
    const CV = LEE('con-video.json').pasos, EJS = LEE('ejercicios.json').ejercicios, ES = LEE('ejercicios-es.json');
    const enPecho = EJS.filter(x => x.g.includes('pecho')), conV = enPecho.filter(x => CV[x.id]), sinV = enPecho.find(x => !CV[x.id]);
    const EJ1 = 'press-banca-barra', VAR1 = EJS.find(x => x.v === EJ1 && CV[x.id]);
    const VID = '\u{1F3AC}';
    /* los tres textos nuevos (src/textos.py de «Su cuerpo»): lo que dice el lector del 🎬, el filtro y el botón */
    const TXT = { es: ['con vídeo', 'Solo con vídeo', 'Ver el vídeo'], en: ['with video', 'With video only', 'Watch the video'],
      fr: ['avec vidéo', 'Avec vidéo uniquement', 'Voir la vidéo'], de: ['mit Video', 'Nur mit Video', 'Video ansehen'],
      it: ['con video', 'Solo con video', 'Vedi il video'], nl: ['met video', 'Alleen met video', 'Bekijk de video'],
      zh: ['有视频', '仅显示有视频的', '观看视频'], zht: ['有影片', '僅顯示有影片的', '觀看影片'],
      bg: ['с видео', 'Само с видео', 'Виж видеото'], pl: ['z filmem', 'Tylko z filmem', 'Zobacz film'],
      ro: ['cu video', 'Doar cu video', 'Vedeți videoclipul'] };
    const grupo43 = async (pg, g) => { await pg.click('.tgc-fila[data-g="' + g + '"]'); await pg.waitForSelector('#tgc-ej-lista .tgc-ej-fila', { timeout: 15000 }); await pg.waitForTimeout(150); };
    const lista43 = pg => pg.evaluate(() => [...document.querySelectorAll('#tgc-ej-lista .tgc-ej-fila')].map(b => {
      const v = b.querySelectorAll('.tgc-vid'), n = b.querySelector('.tgc-ej-nombre'), m = b.querySelector('.tgc-ej-meta');
      return { id: b.dataset.id, n: v.length, nom: n ? n.textContent : null, lab: v[0] ? v[0].getAttribute('aria-label') : null, rol: v[0] ? v[0].getAttribute('role') : null,
        txt: v[0] ? v[0].textContent : null, linea: v[0] && m ? v[0].getBoundingClientRect().bottom <= m.getBoundingClientRect().top + 1 : null,
        /* pegado: el 🎬 en la línea de la última letra del nombre (no solo, en una línea suya) */
        pegado: v[0] && n && n.firstChild ? (() => { const r = document.createRange(), x = n.firstChild; r.setStart(x, x.length - 1); r.setEnd(x, x.length);
          return Math.abs(r.getBoundingClientRect().top - v[0].getBoundingClientRect().top) < 8; })() : null };
    }));
    const filtro43 = pg => pg.evaluate(() => { const $ = id => document.getElementById(id), b = $('tgc-ej-vid');
      return { visto: !!b && !$('tgc-ej-vid-fila').hidden && b.offsetParent !== null, txt: b ? $('tgc-ej-vid-txt').textContent : null, ico: b ? b.querySelector('.tgc-vid-ico').textContent : null,
        pulsado: b ? b.getAttribute('aria-pressed') : null, est: $('tgc-ej-estado').textContent, ids: [...document.querySelectorAll('#tgc-ej-lista .tgc-ej-fila')].map(x => x.dataset.id) }; });
    const ficha43 = pg => pg.evaluate(() => { const $ = id => document.getElementById(id), b = $('tgc-ej-vervideo'), v = $('tgc-ej-video');
      const bb = b && b.getBoundingClientRect(), cb = $('tgc-ej-chips').getBoundingClientRect(), vb = v.getBoundingClientRect(), g = v.querySelector('.tgv-gran');
      return { visto: !!b && !b.hidden && b.offsetParent !== null, txt: b ? $('tgc-ej-vervideo-txt').textContent : null, ico: b ? b.querySelector('.tgc-vid-ico').textContent : null,
        oro: !!b && b.classList.contains('gold'), entre: !!b && !b.hidden && bb.top >= cb.bottom - 1 && bb.bottom <= vb.top + 1,
        video: !v.hidden && !!v.querySelector('.tgv'), suena: !!g && v.querySelector('.tgv').getAttribute('data-estado') === 'marcha' }; });

    const c43 = await contexto(b), p43 = await c43.newPage(), e43 = []; vigilar(p43, e43);
    await abrirApp(p43); await abrirPerfilCuerpo(p43); await suCuerpo(p43); await vacio(p43);
    await grupo43(p43, 'pecho');
    const L1 = await lista43(p43);
    prueba('43: en el grupo del pecho, 🎬 detrás del nombre de los ' + conV.length + ' de ' + enPecho.length + ' ejercicios que tienen vídeo, y de ninguno más; el nombre, solo el nombre',
      L1.length === enPecho.length && L1.filter(f => f.n).length === conV.length && L1.every(f => f.n === (CV[f.id] ? 1 : 0) && f.nom === ES[f.id][0]),
      JSON.stringify(L1.filter(f => f.n !== (CV[f.id] ? 1 : 0) || f.nom !== ES[f.id][0]).slice(0, 3)));
    prueba('43: el 🎬 es un dibujo con «con vídeo» para el lector de pantalla, en la línea del nombre (encima del material y el nivel)',
      L1.some(f => f.n) && L1.filter(f => f.n).every(f => f.lab === 'con vídeo' && f.rol === 'img' && f.txt === VID && f.linea), JSON.stringify(L1.find(f => f.n)));

    // el filtro: visible, apagado; encendido, solo los que tienen vídeo (y el número lo dice); con el nivel, los dos a la vez
    const f0 = await filtro43(p43);
    await p43.click('#tgc-ej-vid', { timeout: 3000 }).catch(() => {}); await p43.waitForTimeout(150);
    const f1 = await filtro43(p43);
    prueba('43: «🎬 Solo con vídeo» en los filtros del grupo; al tocarlo, solo los ' + conV.length + ' con vídeo (y lo dice el número), y pulsado',
      f0.visto && f0.txt === 'Solo con vídeo' && f0.ico === VID && f0.pulsado === 'false' && f0.ids.length === enPecho.length &&
      f1.pulsado === 'true' && JSON.stringify(f1.ids) === JSON.stringify(conV.map(x => x.id)) && f1.est === conV.length + ' ejercicios', JSON.stringify([f0, f1]).slice(0, 400));
    await p43.click('#tgc-ej-niv [data-v="1"]'); await p43.waitForTimeout(150);
    const f2 = await filtro43(p43), n1 = conV.filter(x => (x.n || 1) === 1).map(x => x.id);
    await p43.click('#tgc-ej-niv [data-v="0"]'); await p43.click('#tgc-ej-vid', { timeout: 3000 }).catch(() => {}); await p43.waitForTimeout(150);
    const f3 = await filtro43(p43);
    prueba('43: con «Inicial» además, los ' + n1.length + ' de nivel inicial con vídeo; tocado otra vez, todos (' + enPecho.length + ')',
      n1.length > 0 && JSON.stringify(f2.ids) === JSON.stringify(n1) && f3.pulsado === 'false' && f3.ids.length === enPecho.length, JSON.stringify([f2.ids.length, n1.length, f3.pulsado, f3.ids.length]));

    // la ficha de uno con vídeo: el botón, dorado, entre las etiquetas y el vídeo; el vídeo, quieto hasta que se toca
    await p43.click('.tgc-ej-fila[data-id="' + EJ1 + '"]');
    await p43.waitForFunction(() => document.querySelector('#tgc-ej-video .tgv'), null, { timeout: 15000 }).catch(() => {});
    const k1 = await ficha43(p43);
    prueba('43: en la ficha de uno con vídeo, «🎬 Ver el vídeo» (dorado), entre las etiquetas y el vídeo; el vídeo, quieto hasta que se toca',
      k1.visto && k1.txt === 'Ver el vídeo' && k1.ico === VID && k1.oro && k1.entre && k1.video && !k1.suena, JSON.stringify(k1));
    // con la ficha bajada hasta el final (el vídeo fuera de la vista), el botón sube hasta el vídeo y lo pone en marcha
    await p43.evaluate(() => { const h = document.getElementById('tgc-hoja'); h.scrollTop = h.scrollHeight; }); await p43.waitForTimeout(250);
    const fuera = await p43.evaluate(() => { const h = document.getElementById('tgc-hoja').getBoundingClientRect(), v = document.getElementById('tgc-ej-video').getBoundingClientRect(); return v.bottom <= h.top + 1 || v.top >= h.bottom - 1; });
    await p43.evaluate(() => { const x = document.getElementById('tgc-ej-vervideo'); if (x) x.click(); }); await p43.waitForTimeout(1200);
    const k2 = await p43.evaluate(() => { const h = document.getElementById('tgc-hoja').getBoundingClientRect(), v = document.getElementById('tgc-ej-video'), r = v.getBoundingClientRect();
      return { arriba: Math.round(r.top - h.top), suena: !!v.querySelector('.tgv[data-estado="marcha"]') }; });
    prueba('43: con la ficha bajada (el vídeo fuera de la vista), «Ver el vídeo» sube hasta él y lo pone en marcha',
      fuera && k2.arriba >= 0 && k2.arriba <= 40 && k2.suena, JSON.stringify([fuera, k2]));
    // sus variantes, con su 🎬; y en la variante, «Variante de …» con el suyo
    const vs = await p43.evaluate(() => [...document.querySelectorAll('#tgc-ej-variantes .tgc-ej-var')].map(b => [b.dataset.id, b.querySelectorAll('.tgc-vid').length, b.firstChild.textContent]));
    prueba('43: las variantes de la ficha llevan 🎬 si tienen vídeo (' + vs.filter(v => v[1]).length + ' de ' + vs.length + '), y el nombre igual',
      !!VAR1 && vs.length > 0 && vs.some(v => v[0] === VAR1.id) && vs.every(v => v[1] === (CV[v[0]] ? 1 : 0) && v[2] === ES[v[0]][0]), JSON.stringify(vs).slice(0, 300));
    await p43.click('#tgc-ej-variantes .tgc-ej-var[data-id="' + VAR1.id + '"]'); await p43.waitForTimeout(300);
    const vb = await p43.evaluate(() => { const b = document.getElementById('tgc-ej-variante'); return { visto: !b.hidden, id: b.dataset.id, n: b.querySelectorAll('.tgc-vid').length, txt: b.firstChild.textContent }; });
    prueba('43: en la ficha de una variante, «Variante de …» lleva el 🎬 de su base, que tiene vídeo',
      vb.visto && vb.id === EJ1 && vb.n === 1 && vb.txt === 'Variante de ' + ES[EJ1][0], JSON.stringify(vb));
    // la ficha de uno sin vídeo: ni botón ni vídeo
    await p43.keyboard.press('Escape'); await p43.waitForTimeout(250);
    await p43.click('.tgc-ej-fila[data-id="' + sinV.id + '"]'); await p43.waitForTimeout(1500);
    const k3 = await ficha43(p43);
    prueba('43: en la ficha de uno sin vídeo («' + ES[sinV.id][0] + '»), ni el botón ni el vídeo', !k3.visto && !k3.video, JSON.stringify(k3));
    await p43.keyboard.press('Escape'); await p43.waitForTimeout(200);

    // la sesión del día (gimnasio, Inicial): 🎬 en los ejercicios y en las alternativas que tienen vídeo; y si el filtro estaba
    // encendido, un ejercicio de la sesión abre su grupo con el filtro apagado (como el nivel)
    await p43.click('#tgc-ej-vid', { timeout: 3000 }).catch(() => {}); await p43.waitForTimeout(100);
    await p43.keyboard.press('Escape'); await p43.waitForTimeout(250);
    await p43.evaluate(() => { localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, series: [], sitio: 'gimnasio', nivel: 1 })); TG_CUERPO.abrir(); });
    await p43.waitForTimeout(250);
    if (await p43.evaluate(() => document.getElementById('tgc-plan-cuerpo').hidden)) { await p43.click('#tgc-plan-btn'); await p43.waitForTimeout(250); }
    await p43.waitForFunction(() => !document.getElementById('tgc-ses').hidden && document.querySelectorAll('#tgc-ses-lista > li').length > 0, null, { timeout: 10000 }).catch(() => {});
    const R = await p43.evaluate(() => [...document.querySelectorAll('#tgc-ses-lista > li')].map(li => { const b = li.querySelector('.tgc-ses-ej-btn');
      return { id: b.dataset.id, n: b.querySelectorAll('.tgc-vid').length, nom: b.querySelector('.tgc-ses-ej-nom').textContent,
        alts: [...li.querySelectorAll('.tgc-ses-alts button')].map(a => [a.dataset.id, a.querySelectorAll('.tgc-vid').length, a.firstChild.textContent]) }; }));
    const alts = R.flatMap(f => f.alts);
    prueba('43: en la sesión del día, 🎬 en los ejercicios (' + R.filter(f => f.n).length + ' de ' + R.length + ') y alternativas (' + alts.filter(a => a[1]).length + ' de ' + alts.length + ') con vídeo, y en ninguno más; el nombre, solo el nombre',
      R.length > 0 && R.some(f => f.n) && R.every(f => f.n === (CV[f.id] ? 1 : 0) && f.nom === ES[f.id][0]) && alts.every(a => a[1] === (CV[a[0]] ? 1 : 0) && a[2] === ES[a[0]][0]),
      JSON.stringify(R).slice(0, 400));
    const sinVr = R.find(f => !f.n) || R[0];
    await p43.click('#tgc-ses-lista .tgc-ses-ej-btn[data-id="' + sinVr.id + '"]'); await p43.waitForTimeout(400);
    await p43.keyboard.press('Escape'); await p43.waitForTimeout(250);
    const f4 = await filtro43(p43);
    prueba('43: un ejercicio de la sesión abre su grupo con «Solo con vídeo» apagado (estaba encendido), y la lista lo trae',
      f4.pulsado === 'false' && f4.ids.includes(sinVr.id), JSON.stringify([f4.pulsado, f4.ids.length, sinVr.id]));
    await p43.keyboard.press('Escape'); await p43.waitForTimeout(200);

    // en los once idiomas: el filtro, lo que dice el lector del 🎬 (los mismos en cada idioma) y el botón de la ficha
    await vacio(p43);
    const malI = [];
    for (const l of ['en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro', 'es']) {
      await idioma(p43, l);
      await grupo43(p43, 'pecho');
      /* todos los sitios: la sesión del día dejó «Gimnasio» puesto */
      await p43.click('#tgc-ej-ent [data-v="todos"]'); await p43.waitForTimeout(150);
      await p43.waitForFunction(t => { const v = document.querySelector('#tgc-ej-lista .tgc-vid'); return v && v.getAttribute('aria-label') === t; }, TXT[l][0], { timeout: 10000 }).catch(() => {});
      const L = await lista43(p43), F = await filtro43(p43);
      await p43.click('.tgc-ej-fila[data-id="' + EJ1 + '"]'); await p43.waitForTimeout(300);
      const K = await ficha43(p43);
      const bien = L.filter(f => f.n).length === conV.length && L.filter(f => f.n).every(f => f.lab === TXT[l][0] && f.pegado) && F.visto && F.txt === TXT[l][1] && K.visto && K.txt === TXT[l][2];
      if (!bien) malI.push(l + ': ' + JSON.stringify([L.filter(f => f.n).length, (L.find(f => f.n) || {}).lab, L.filter(f => f.n && !f.pegado).map(f => f.id).slice(0, 3), F.txt, K.txt]));
      await p43.keyboard.press('Escape'); await p43.waitForTimeout(150); await p43.keyboard.press('Escape'); await p43.waitForTimeout(150);
    }
    prueba('43: en los once idiomas, el filtro, el botón y lo que dice el lector del 🎬, cada uno en el suyo, y el 🎬 en los ' + conV.length + ' del pecho, pegado a la última palabra (nunca solo en una línea)', malI.length === 0, malI.join(' | '));
    prueba('43: sin errores de página', e43.length === 0, e43.join(' | '));
    await c43.close();

    // sin el módulo del vídeo (no llega): el botón se va y la ficha queda como estaba; el 🎬 de la lista sigue (sale del índice)
    const c43b = await contexto(b, { corta: /\/modulos\/entrenador\.js/ }), p43b = await c43b.newPage(), e43b = []; vigilar(p43b, e43b);
    await abrirApp(p43b); await abrirPerfilCuerpo(p43b); await suCuerpo(p43b); await vacio(p43b);
    await grupo43(p43b, 'pecho');
    const Lb = await lista43(p43b);
    await p43b.click('.tgc-ej-fila[data-id="' + EJ1 + '"]'); await p43b.waitForTimeout(1500);
    const kb = await ficha43(p43b);
    prueba('43: sin el módulo del vídeo, el botón se va y la ficha queda sin vídeo; el 🎬 de la lista sigue; sin errores de página',
      Lb.filter(f => f.n).length === conV.length && !kb.visto && !kb.video && e43b.length === 0, JSON.stringify([Lb.filter(f => f.n).length, kb, e43b]));
    await c43b.close();

    // sin el índice (no llega): ni 🎬, ni filtro, ni botón; la ficha enseña el vídeo como antes
    const c43c = await contexto(b), p43c = await c43c.newPage(), e43c = []; vigilar(p43c, e43c);
    await c43c.route('**/datos/cuerpo/con-video.json', r => r.fulfill({ status: 404, contentType: 'text/plain', body: '' }));
    await abrirApp(p43c); await abrirPerfilCuerpo(p43c); await suCuerpo(p43c); await vacio(p43c);
    await grupo43(p43c, 'pecho');
    const Lc = await lista43(p43c), Fc = await filtro43(p43c);
    await p43c.click('.tgc-ej-fila[data-id="' + EJ1 + '"]');
    await p43c.waitForFunction(() => document.querySelector('#tgc-ej-video .tgv'), null, { timeout: 15000 }).catch(() => {});
    const kc = await ficha43(p43c), ec = e43c.filter(e => !/^404 .*\/datos\/cuerpo\/con-video\.json$/.test(e));
    prueba('43: sin el índice, ni 🎬 ni filtro ni botón, y la ficha enseña el vídeo como antes; sin otros errores',
      Lc.length === enPecho.length && Lc.every(f => f.n === 0) && !Fc.visto && !kc.visto && kc.video && ec.length === 0, JSON.stringify([Lc.filter(f => f.n).length, Fc.visto, kc, ec]));
    await c43c.close();

    // un índice con basura: solo cuenta la fila buena (un id del catálogo con los pasos de su ficha); nada se ejecuta
    const otros = conV.filter(x => x.id !== EJ1 && x.id !== VAR1.id);
    const basura = '{"pasos": {"<img src=x onerror=window.__malo43=1>": 3, "__proto__": 3, "constructor": 4, "' + EJ1 + '": ' + CV[EJ1] + ', "' + VAR1.id + '": "' + CV[VAR1.id] + '", "' +
      otros[0].id + '": ' + (CV[otros[0].id] + 1) + ', "' + otros[1].id + '": 2.5}}';
    const c43d = await contexto(b), p43d = await c43d.newPage(), e43d = []; vigilar(p43d, e43d);
    await c43d.route('**/datos/cuerpo/con-video.json', r => r.fulfill({ status: 200, contentType: 'application/json', body: basura }));
    await abrirApp(p43d); await abrirPerfilCuerpo(p43d); await suCuerpo(p43d); await vacio(p43d);
    await grupo43(p43d, 'pecho');
    const Ld = await lista43(p43d), malo = await p43d.evaluate(() => window.__malo43 === undefined && !document.querySelector('#cuerpo-panel img[src="x"]'));
    prueba('43: un índice con basura (HTML, __proto__, pasos en texto, de más o con decimales): solo el 🎬 de la fila buena; nada se ejecuta; sin errores',
      Ld.filter(f => f.n).map(f => f.id).join() === EJ1 && malo && e43d.length === 0, JSON.stringify([Ld.filter(f => f.n).map(f => f.id), malo, e43d]));
    await c43d.close();
  }

  // 44. (19-11-2026, bloque 1 de los deportes de interior; Jerome: «Aquí sigue sin poder poner gimnasio o calisteña»)
  //     «Su deporte» con «Gimnasio» y «Calistenia», delante de «Otro deporte». Sin navegador: los 11 ficheros de las guías
  //     tienen las mismas fichas y en el orden de DEPORTES; cada deporte, su nombre en los 11 idiomas; las dos fichas
  //     nuevas, con las cifras del castellano en cada idioma, las preguntas del asistente de cada idioma, sus ejercicios en
  //     el catálogo, sus fuentes en https (7 y 12) y sin grupos prioritarios. En la pantalla: el desplegable; las dos
  //     fichas (la certeza, las secciones, los ejercicios con su marca, las 12 fuentes en otra pestaña y sin opener); un
  //     ejercicio de la ficha abre su ficha; el personaje sin marcas; la hoja del movimiento propone caminar (lo suyo son
  //     las series); en inglés, chino y búlgaro; y a 320 px, en alemán y en búlgaro, nada se sale.
  {
    const fs = require('fs'), path = require('path');
    const s = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8');
    const UI = {}; { const i = s.indexOf('var CUERPO_UI = {'), j = s.indexOf('\n  };', i);
      for (const l of s.slice(i, j).split('\n')) { const m = l.match(/^\s*"(cuerpo[A-Za-z0-9_]+)": (\{.*\}),?$/); if (m) UI[m[1]] = JSON.parse(m[2]); } }
    const DEPS = JSON.parse(s.match(/var DEPORTES = (\[.*?\]);/)[1]), ids = DEPS.map(d => d.id);
    const L11 = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
    const lee = f => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', f), 'utf8'));
    /* (bloque 2) entre «Calistenia» y «Otro deporte» van ahora los deportes de combate (prueba 45) */
    prueba('44: «Gimnasio» y «Calistenia» en DEPORTES, delante de «Otro deporte» y sin grupos prioritarios', ids.join().includes('gimnasio,calistenia,') && ids[ids.length - 1] === 'otro'
      && DEPS.filter(d => d.id === 'gimnasio' || d.id === 'calistenia').every(d => !d.prio.length && !d.sec.length), ids.join());
    const malNom = []; for (const id of ids) for (const l of L11) if (!UI['cuerpoDep_' + id] || !String(UI['cuerpoDep_' + id][l] || '').trim()) malNom.push(id + ' ' + l);
    prueba('44: cada deporte de la lista, con su nombre en los 11 idiomas', !malNom.length, malNom.join(' '));
    const G = {}, malOrden = [];
    for (const l of L11) {
      const d = lee('deportes-' + l + '.json'); G[l] = {};
      if (d.deportes.map(x => x.id).join() !== ids.join()) malOrden.push(l + ': ' + d.deportes.map(x => x.id).join());
      for (const x of d.deportes) G[l][x.id] = x;
    }
    prueba('44: las guías de los 11 idiomas tienen las mismas fichas, en el orden de la lista', !malOrden.length, malOrden.join(' | '));
    /* las cifras de cada texto, las del castellano (sin separadores de millares) */
    const cifras = t => (String(t).replace(/[  ]/g, '').replace(/(\d)[.,](?=\d{3}(?!\d))/g, '$1').replace(/,/g, '.').match(/\d+(?:\.\d+)?/g) || []).sort().join();
    const plano = (o, r, d) => {
      if (typeof o === 'string') d[r] = o;
      else if (Array.isArray(o)) o.forEach((x, i) => plano(x, r + '[' + i + ']', d));
      else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!['url', 'fecha', 'id', 'grado', 'cert', 'gg', 'sos', 'qs'].includes(k)) plano(v, r + '.' + k, d);
      return d;
    };
    const EJS = new Set(lee('ejercicios.json').ejercicios.map(x => x.id)), malNuevas = [];
    for (const id of ['gimnasio', 'calistenia']) {
      const es = plano(G.es[id] || {}, id, {});
      for (const l of L11) {
        const x = G[l][id]; if (!x) { malNuevas.push(l + ' ' + id + ': no está'); continue; }
        const t = plano(x, id, {});
        for (const [r, v] of Object.entries(es)) if (cifras(v) !== cifras(t[r])) malNuevas.push(l + ' ' + r + ': cifras');
        if (x.f.length !== (id === 'gimnasio' ? 7 : 12) || !x.f.every(f => /^https:\/\//.test(f.url) && f.titulo.trim())) malNuevas.push(l + ' ' + id + ': fuentes');
        if (x.ej.length !== (id === 'gimnasio' ? 0 : 10) || x.ej.some(e => !EJS.has(e.id))) malNuevas.push(l + ' ' + id + ': ejercicios');
        /* las preguntas, las del asistente de su idioma, letra a letra; el rumano, desde que tenga el suyo (R17–R20):
           hoy no existe datos/cuerpo/asistente-ro.json y sus seis preguntas nuevas esperan en su nota (la 57) */
        if (fs.existsSync(path.join(__dirname, '..', 'datos', 'cuerpo', 'asistente-' + l + '.json'))) {
          const A = {}; for (const r of lee('asistente-' + l + '.json').respuestas) A[r.id] = r;
          for (const q of x.qs) if (!A[q[0]] || A[q[0]].q !== q[1] || A[q[0]].edad !== q[2]) malNuevas.push(l + ' ' + id + ': la pregunta ' + q[0]);
        } else if (l !== 'ro') malNuevas.push(l + ': sin asistente-' + l + '.json');
        if (l !== 'es' && x.t === G.es[id].t) malNuevas.push(l + ' ' + id + ': en castellano');
      }
    }
    prueba('44: las dos fichas nuevas en los 11 idiomas: las cifras del castellano en cada texto, 7 y 12 fuentes en https, los 10 ejercicios de calistenia en el catálogo y las preguntas del asistente de cada idioma',
      !malNuevas.length, malNuevas.slice(0, 6).join(' · '));

    /* en la pantalla */
    const c44 = await contexto(b), p44 = await c44.newPage(), e44 = []; vigilar(p44, e44);
    await abrirApp(p44); await abrirPerfilCuerpo(p44); await suCuerpo(p44); await vacio(p44);
    await p44.click('#tgc-modo-m'); await p44.waitForTimeout(150);
    const opts = await p44.evaluate(() => [...document.querySelectorAll('#tgc-dep-sel option')].map(o => o.value + ':' + o.textContent));
    prueba('44: el desplegable, con «Gimnasio» y «Calistenia» delante de «Otro deporte»', opts.join('|').includes('gimnasio:Gimnasio|calistenia:Calistenia|') && opts[opts.length - 1] === 'otro:Otro deporte', opts.join('|'));
    const ficha44 = async () => {
      await p44.waitForFunction(() => !document.getElementById('tgc-dep-ficha').hidden, null, { timeout: 15000 }).catch(() => {});
      return p44.evaluate(() => {
        const f = document.getElementById('tgc-dep-ficha');
        return { visto: !f.hidden, cert: (f.querySelector('.tgc-cert') || {}).textContent || '', t: (f.querySelector('.tgc-dep-t') || {}).textContent || '',
          secs: [...f.querySelectorAll('.tgc-dep-sec > summary')].map(x => x.textContent), prio: document.querySelectorAll('#cuerpo-panel .tgf-prio').length,
          gs: f.querySelectorAll('.tgc-dep-gs').length, fuentes: [...f.querySelectorAll('.tgc-dep-f a')].map(a => [a.href, a.target, a.rel]),
          guardado: JSON.parse(localStorage.getItem('tenerife.cuerpo')).deporte };
      });
    };
    await p44.selectOption('#tgc-dep-sel', 'gimnasio');
    const g1 = await ficha44();
    prueba('44: «Gimnasio»: su ficha (certeza alta, sin «Ejercicios de la biblioteca», 7 fuentes), guardado, y el personaje sin grupos prioritarios',
      g1.visto && g1.cert === 'Certeza alta' && /^El gimnasio es entrenamiento de fuerza/.test(g1.t) && g1.secs.length === 7 && !g1.secs.includes('Ejercicios de la biblioteca')
      && g1.secs[g1.secs.length - 1] === '7 fuentes' && g1.prio === 0 && g1.gs === 0 && g1.guardado === 'gimnasio', JSON.stringify(g1));
    await p44.selectOption('#tgc-dep-sel', 'calistenia');
    const c1 = await ficha44();
    await p44.evaluate(() => { const d = [...document.querySelectorAll('#tgc-dep-ficha .tgc-dep-sec')].find(x => x.querySelector('.tgc-dep-ej')); if (d) d.open = true; });
    await p44.waitForFunction(() => document.querySelectorAll('#tgc-dep-ficha .tgc-dep-ej li button').length >= 10, null, { timeout: 15000 }).catch(() => {});
    const c2 = await p44.evaluate(() => [...document.querySelectorAll('#tgc-dep-ficha .tgc-dep-ej li button')].map(x => x.dataset.ej + ':' + (x.querySelector('.tgc-dep-tag') || {}).textContent));
    prueba('44: «Calistenia»: su ficha (certeza moderada, 8 secciones), sus 10 ejercicios con su marca (2 «De los estudios») y sus 12 fuentes en otra pestaña y sin opener',
      c1.visto && c1.cert === 'Certeza moderada' && /^La calistenia es entrenamiento de fuerza/.test(c1.t) && c1.secs.length === 8 && c1.secs.includes('Ejercicios de la biblioteca')
      && c2.length === 10 && c2.filter(x => /:De los estudios$/.test(x)).length === 2 && c2[0] === 'flexion:De los estudios'
      && c1.fuentes.length === 12 && c1.fuentes.every(f => /^https:\/\//.test(f[0]) && f[1] === '_blank' && /noopener/.test(f[2])) && c1.prio === 0 && c1.guardado === 'calistenia',
      JSON.stringify([c1, c2]));
    /* un ejercicio de la ficha abre su ficha, en «Músculos» */
    await p44.click('#tgc-dep-ficha .tgc-dep-ej button[data-ej="dominadas"]');
    await p44.waitForFunction(() => !document.getElementById('tgc-pag-ej').hidden, null, { timeout: 15000 }).catch(() => {});
    const abre = await p44.evaluate(() => ({ ej: !document.getElementById('tgc-pag-ej').hidden, nom: document.getElementById('tgc-ej-nom').textContent }));
    prueba('44: un ejercicio de la ficha de calistenia abre su ficha', abre.ej && /^Dominadas/.test(abre.nom), JSON.stringify(abre));
    await p44.keyboard.press('Escape'); await p44.waitForTimeout(150); await p44.keyboard.press('Escape'); await p44.waitForTimeout(200);
    /* la hoja del movimiento: con gimnasio o calistenia propone caminar (lo suyo se anota en series) */
    const propone = [];
    for (const dep of ['gimnasio', 'calistenia']) {
      if (!(await p44.evaluate(() => TG_CUERPO.abierto()))) await suCuerpo(p44);
      await p44.selectOption('#tgc-dep-sel', dep); await p44.waitForTimeout(150);
      await p44.click('#tgc-mov-btn'); await p44.waitForTimeout(300);
      propone.push(dep + '→' + await p44.evaluate(() => { const x = document.querySelector('#tgc-mov-tipos .tgc-tipo[aria-pressed="true"]'); return x ? x.dataset.tipo : '?'; }));
      await p44.keyboard.press('Escape'); await p44.waitForTimeout(150);
    }
    prueba('44: con «Gimnasio» o «Calistenia», la hoja del movimiento propone caminar (se anotan en series)', propone.join() === 'gimnasio→caminar,calistenia→caminar', propone.join());
    /* en otros idiomas: el nombre y la ficha, en el suyo */
    const enIdiomas = [];
    for (const l of ['en', 'zh', 'bg']) {
      await idioma(p44, l);
      if (!(await p44.evaluate(() => TG_CUERPO.abierto()))) await suCuerpo(p44);
      await p44.selectOption('#tgc-dep-sel', 'calistenia');
      await p44.waitForFunction(t => { const x = document.querySelector('#tgc-dep-ficha .tgc-dep-t'); return x && x.textContent === t; }, G[l].calistenia.t, { timeout: 15000 }).catch(() => {});
      const r = await p44.evaluate(() => ({ op: [...document.querySelectorAll('#tgc-dep-sel option')].filter(o => ['gimnasio', 'calistenia', 'otro'].includes(o.value)).map(o => o.textContent).join('|'), t: (document.querySelector('#tgc-dep-ficha .tgc-dep-t') || {}).textContent || '' }));
      if (r.op !== [UI.cuerpoDep_gimnasio[l], UI.cuerpoDep_calistenia[l], UI.cuerpoDep_otro[l]].join('|') || r.t !== G[l].calistenia.t) enIdiomas.push(l + ': ' + JSON.stringify(r));
    }
    prueba('44: en inglés, chino y búlgaro, los nombres y la ficha de calistenia en su idioma', !enIdiomas.length, enIdiomas.join(' | '));
    /* a 320 px, en alemán y en búlgaro (las palabras más largas): ni el desplegable ni las fichas se salen */
    await p44.setViewportSize({ width: 320, height: 700 }); await p44.waitForTimeout(200);
    const desb = [];
    for (const l of ['de', 'bg']) {
      await idioma(p44, l);
      for (const dep of ['gimnasio', 'calistenia']) {
        await p44.selectOption('#tgc-dep-sel', dep);
        await p44.waitForFunction(t => { const x = document.querySelector('#tgc-dep-ficha .tgc-dep-t'); return x && x.textContent === t; }, G[l][dep].t, { timeout: 15000 }).catch(() => {});
        await p44.evaluate(() => document.querySelectorAll('#tgc-dep-ficha details').forEach(d => { d.open = true; })); await p44.waitForTimeout(300);
        const d = await p44.evaluate(() => {
          const c = document.getElementById('tgc-deporte'), r = c.getBoundingClientRect(), fuera = [];
          c.querySelectorAll('*').forEach(e => { const q = e.getBoundingClientRect(); if (q.width && (q.right > r.right + 1 || q.left < r.left - 1)) fuera.push(e.tagName + '.' + e.className); });
          return { ancho: document.documentElement.scrollWidth, fuera: fuera.slice(0, 3) };
        });
        if (d.ancho > 320 || d.fuera.length) desb.push(l + ' ' + dep + ': ' + JSON.stringify(d));
      }
    }
    prueba('44: a 320 px, en alemán y en búlgaro, ni el desplegable ni las dos fichas (abiertas) se salen', !desb.length, desb.join(' | '));
    prueba('44: sin errores de página', e44.length === 0, e44.join(' | '));
    await c44.close();
  }

  // 45. (19-11-2026, bloque 2 de los deportes de interior; Jerome: «deporte adentro también como boxeo , deporte de combate en
  //     general aquí en la isla está full») Los deportes de combate en «Su deporte», por familias: «Boxeo y kickboxing»,
  //     «Jiu-jitsu, judo y lucha» y «Karate y taekwondo», delante de «Otro deporte»; y en la hoja del movimiento, «Deportes de
  //     combate» (Compendio 2024, 15430: 10,3 MET, intensa). Sin navegador: el orden y los grupos de DEPORTES, los nombres en
  //     los 11 idiomas, las tres fichas en los 11 (las cifras del castellano, 11, 10 y 11 fuentes en https, sus ejercicios en
  //     el catálogo, las preguntas del asistente de cada idioma), y MOV, DEP_MOV e ICONOS_MOV. En la pantalla: el desplegable,
  //     las tres fichas (certeza baja, los grupos del personaje con su nota, los ejercicios con su marca, las fuentes en otra
  //     pestaña y sin opener, la lucha canaria en «En Tenerife»), la hoja que propone «Deportes de combate» y lo anota, en
  //     inglés, chino y búlgaro, y a 320 px, en alemán y en búlgaro, nada se sale (ni las fichas ni la hoja de 15 deportes).
  {
    const fs = require('fs'), path = require('path');
    const s = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8');
    const UI = {}; { const i = s.indexOf('var CUERPO_UI = {'), j = s.indexOf('\n  };', i);
      for (const l of s.slice(i, j).split('\n')) { const m = l.match(/^\s*"(cuerpo[A-Za-z0-9_]+)": (\{.*\}),?$/); if (m) UI[m[1]] = JSON.parse(m[2]); } }
    const DEPS = JSON.parse(s.match(/var DEPORTES = (\[.*?\]);/)[1]), ids = DEPS.map(d => d.id), D = {}; DEPS.forEach(d => { D[d.id] = d; });
    const L11 = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'], NUEVAS = ['boxeo', 'jiujitsu', 'karate'];
    const GRUPOS = { boxeo: ['cuadriceps,gluteos', 'hombros,triceps,core'], jiujitsu: ['cuadriceps,gluteos,pecho,dorsal', 'triceps,biceps'], karate: ['cuadriceps,gluteos,pantorrilla', 'isquios,core'] };
    prueba('45: los deportes de combate en DEPORTES, tras «Calistenia» y delante de «Otro deporte», con sus grupos prioritarios y secundarios',
      ids.join().includes('gimnasio,calistenia,boxeo,jiujitsu,karate,') && ids[ids.length - 1] === 'otro' && NUEVAS.every(id => D[id].prio.join() === GRUPOS[id][0] && D[id].sec.join() === GRUPOS[id][1]),
      ids.join() + ' ' + JSON.stringify(NUEVAS.map(id => D[id])));
    const malNom = []; for (const k of NUEVAS.map(id => 'cuerpoDep_' + id).concat(['cuerpoMov_combate'])) for (const l of L11) if (!UI[k] || !String(UI[k][l] || '').trim()) malNom.push(k + ' ' + l);
    prueba('45: sus tres nombres y el de la hoja («Deportes de combate»), en los 11 idiomas', !malNom.length && UI.cuerpoDep_jiujitsu.es === 'Jiu-jitsu, judo y lucha' && UI.cuerpoMov_combate.es === 'Deportes de combate', malNom.join(' '));
    const lee = f => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', f), 'utf8'));
    const G = {}, malOrden = [];
    for (const l of L11) {
      const d = lee('deportes-' + l + '.json'); G[l] = {};
      if (d.deportes.map(x => x.id).join() !== ids.join()) malOrden.push(l + ': ' + d.deportes.map(x => x.id).join());
      for (const x of d.deportes) G[l][x.id] = x;
    }
    prueba('45: las guías de los 11 idiomas, con las tres fichas nuevas y en el orden de la lista', !malOrden.length, malOrden.join(' | '));
    const cifras = t => (String(t).replace(/[\u00a0\u202f]/g, '').replace(/(\d)[.,](?=\d{3}(?!\d))/g, '$1').replace(/,/g, '.').match(/\d+(?:\.\d+)?/g) || []).sort().join();
    const plano = (o, r, d) => {
      if (typeof o === 'string') d[r] = o;
      else if (Array.isArray(o)) o.forEach((x, i) => plano(x, r + '[' + i + ']', d));
      else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!['url', 'fecha', 'id', 'grado', 'cert', 'gg', 'sos', 'qs'].includes(k)) plano(v, r + '.' + k, d);
      return d;
    };
    const NF = { boxeo: 11, jiujitsu: 10, karate: 11 }, NEJ = { boxeo: 4, jiujitsu: 5, karate: 4 }, GG = { boxeo: 'I', jiujitsu: 'D', karate: 'I' };
    const EJS = new Set(lee('ejercicios.json').ejercicios.map(x => x.id)), malNuevas = [];
    for (const id of NUEVAS) {
      const es = plano(G.es[id] || {}, id, {});
      for (const l of L11) {
        const x = G[l][id]; if (!x) { malNuevas.push(l + ' ' + id + ': no está'); continue; }
        const t = plano(x, id, {});
        for (const [r, v] of Object.entries(es)) if (cifras(v) !== cifras(t[r])) malNuevas.push(l + ' ' + r + ': cifras');
        if (x.cert !== 'baja' || x.gg !== GG[id]) malNuevas.push(l + ' ' + id + ': certeza o grupos');
        if (x.f.length !== NF[id] || !x.f.every(f => /^https:\/\//.test(f.url) && f.titulo.trim())) malNuevas.push(l + ' ' + id + ': fuentes');
        if (x.ej.length !== NEJ[id] || x.ej.some(e => !EJS.has(e.id)) || x.ej.filter(e => e.grado === 'D').length !== (id === 'jiujitsu' ? 3 : 0)) malNuevas.push(l + ' ' + id + ': ejercicios');
        /* las preguntas, las del asistente de su idioma, letra a letra; el rumano, desde que tenga el suyo (R17–R20): sus
           cuatro preguntas nuevas esperan en la nota 58 */
        if (fs.existsSync(path.join(__dirname, '..', 'datos', 'cuerpo', 'asistente-' + l + '.json'))) {
          const A = {}; for (const r of lee('asistente-' + l + '.json').respuestas) A[r.id] = r;
          for (const q of x.qs) if (!A[q[0]] || A[q[0]].q !== q[1] || A[q[0]].edad !== q[2]) malNuevas.push(l + ' ' + id + ': la pregunta ' + q[0]);
        } else if (l !== 'ro') malNuevas.push(l + ': sin asistente-' + l + '.json');
        if (l !== 'es' && x.t === G.es[id].t) malNuevas.push(l + ' ' + id + ': en castellano');
      }
    }
    prueba('45: las tres fichas en los 11 idiomas: las cifras del castellano en cada texto, certeza baja, 11, 10 y 11 fuentes en https, sus ejercicios en el catálogo (3 «De los estudios» en el jiu-jitsu) y las preguntas del asistente de cada idioma',
      !malNuevas.length, malNuevas.slice(0, 6).join(' · '));
    /* la hoja: «combate» delante de «otro», 60 min, 10,3 MET (intensa), el código del Compendio, su icono, y los tres deportes la proponen */
    const mov = s.match(/\{ id: 'combate', min: (\d+), met: ([\d.]+), cod: '(\d+)' \},\n/), dm = s.match(/var DEP_MOV = (\{[^}]*\});/);
    const depMov = dm ? JSON.parse(dm[1].replace(/(\w+):/g, '"$1":').replace(/'/g, '"')) : {};
    prueba('45: en MOV, «combate» (60 min, 10,3 MET del código 15430: intensa), con su icono, y los tres deportes de combate la proponen (DEP_MOV)',
      !!mov && mov[1] === '60' && mov[2] === '10.3' && mov[3] === '15430' && /\n {4}combate: icoMov\('/.test(s) && NUEVAS.every(id => depMov[id] === 'combate'), JSON.stringify([mov && mov.slice(1), depMov]));

    /* en la pantalla */
    const c45 = await contexto(b), p45 = await c45.newPage(), e45 = []; vigilar(p45, e45);
    await abrirApp(p45); await abrirPerfilCuerpo(p45); await suCuerpo(p45); await vacio(p45);
    await p45.click('#tgc-modo-m'); await p45.waitForTimeout(150);
    const opts = await p45.evaluate(() => [...document.querySelectorAll('#tgc-dep-sel option')].map(o => o.value + ':' + o.textContent));
    /* (bloque 3a) el desplegable va por grupos: los tres, juntos en el suyo; «Otro deporte», el último (prueba 46) */
    prueba('45: el desplegable, con los tres deportes de combate juntos y «Otro deporte» el último', opts.join('|').includes('boxeo:Boxeo y kickboxing|jiujitsu:Jiu-jitsu, judo y lucha|karate:Karate y taekwondo|') && opts[opts.length - 1] === 'otro:Otro deporte', opts.join('|'));
    const ficha45 = async () => {
      await p45.waitForFunction(() => !document.getElementById('tgc-dep-ficha').hidden, null, { timeout: 15000 }).catch(() => {});
      return p45.evaluate(() => {
        const f = document.getElementById('tgc-dep-ficha');
        return { visto: !f.hidden, cert: (f.querySelector('.tgc-cert') || {}).textContent || '', t: (f.querySelector('.tgc-dep-t') || {}).textContent || '',
          secs: [...f.querySelectorAll('.tgc-dep-sec > summary')].map(x => x.textContent),
          prio: [...f.querySelectorAll('.tgc-dep-gs .tgc-dep-g:not(.sec)')].map(x => x.dataset.g).join(), sec: [...f.querySelectorAll('.tgc-dep-gs .tgc-dep-g.sec')].map(x => x.dataset.g).join(),
          grado: (f.querySelector('.tgc-dep-grado') || {}).textContent || '', figura: document.querySelectorAll('#cuerpo-panel .tgf-prio').length,
          isla: [...f.querySelectorAll('.tgc-dep-sec')].map(d => d.textContent).join(' '),
          fuentes: [...f.querySelectorAll('.tgc-dep-f a')].map(a => [a.href, a.target, a.rel]), guardado: JSON.parse(localStorage.getItem('tenerife.cuerpo')).deporte };
      });
    };
    const fichas = {};
    for (const id of NUEVAS) {
      await p45.selectOption('#tgc-dep-sel', id);
      await p45.waitForFunction(t => { const x = document.querySelector('#tgc-dep-ficha .tgc-dep-t'); return x && x.textContent === t; }, G.es[id].t, { timeout: 15000 }).catch(() => {});
      fichas[id] = await ficha45();
    }
    const malF = NUEVAS.filter(id => { const x = fichas[id]; return !(x.visto && x.cert === 'Certeza baja' && x.t === G.es[id].t && x.secs.length === 8 && x.secs.includes('Ejercicios de la biblioteca')
      && x.secs[x.secs.length - 1] === NF[id] + ' fuentes' && x.prio === GRUPOS[id][0] && x.sec === GRUPOS[id][1] && x.figura > 0 && x.guardado === id
      && x.fuentes.length === NF[id] && x.fuentes.every(f => /^https:\/\//.test(f[0]) && f[1] === '_blank' && /noopener/.test(f[2]))); });
    prueba('45: las tres fichas: certeza baja, 8 secciones, sus fuentes en otra pestaña y sin opener, el personaje con sus grupos prioritarios y secundarios, y se guarda',
      !malF.length, JSON.stringify(malF.map(id => [id, fichas[id]])));
    prueba('45: la nota de los grupos: del ensayo en el jiu-jitsu («De los estudios»), deducidos en el boxeo y el karate',
      fichas.jiujitsu.grado === UI.cuerpoDepGrado_D.es && fichas.boxeo.grado === UI.cuerpoDepGrado_I.es && fichas.karate.grado === UI.cuerpoDepGrado_I.es,
      JSON.stringify(NUEVAS.map(id => fichas[id].grado)));
    prueba('45: «En Tenerife» del jiu-jitsu, con la lucha canaria (Bien de Interés Cultural, Decreto 82/2018)', /La lucha canaria, Bien de Interés Cultural desde 2018/.test(fichas.jiujitsu.isla) && /Decreto 82\/2018/.test(fichas.jiujitsu.isla));
    /* los ejercicios del jiu-jitsu: los tres del ensayo primero, con su marca */
    await p45.selectOption('#tgc-dep-sel', 'jiujitsu'); await p45.waitForTimeout(150);
    await p45.evaluate(() => { const d = [...document.querySelectorAll('#tgc-dep-ficha .tgc-dep-sec')].find(x => x.querySelector('.tgc-dep-ej')); if (d) d.open = true; });
    await p45.waitForFunction(() => document.querySelectorAll('#tgc-dep-ficha .tgc-dep-ej li button').length >= 5, null, { timeout: 15000 }).catch(() => {});
    const ej45 = await p45.evaluate(() => [...document.querySelectorAll('#tgc-dep-ficha .tgc-dep-ej li button')].map(x => x.dataset.ej + ':' + (x.querySelector('.tgc-dep-tag') || {}).textContent));
    prueba('45: los 5 ejercicios del jiu-jitsu, los 3 del ensayo («De los estudios»: sentadilla, press de banca y dominadas) primero', ej45.join() === 'sentadilla-trasera-barra:De los estudios,press-banca-barra:De los estudios,dominadas:De los estudios,dominada-con-toallas:Indirecto,suspension-barra:Indirecto', ej45.join());
    /* la hoja del movimiento: con cada deporte de combate propone «Deportes de combate», 60 min, intensa, sin distancia */
    const hoja45 = () => p45.evaluate(() => {
      const g = id => document.getElementById(id), pul = document.querySelector('#tgc-mov-tipos .tgc-tipo[aria-pressed="true"]');
      return { sel: pul && pul.dataset.tipo, nom: pul && pul.textContent.trim(), icono: !!(pul && pul.querySelector('svg')), min: g('tgc-mov-min').value, km: g('tgc-mov-km-fila').hidden ? null : g('tgc-mov-km').value,
        int: g('tgc-mov-int-v').getAttribute('aria-pressed') === 'true' ? 'v' : 'm', nota: g('tgc-mov-nota').textContent, boton: g('tgc-mov-guardar-txt').textContent,
        n: document.querySelectorAll('#tgc-mov-tipos .tgc-tipo').length, orden: [...document.querySelectorAll('#tgc-mov-tipos .tgc-tipo')].map(x => x.dataset.tipo).slice(-2).join(),
        desborde: g('tgc-hoja').scrollWidth > g('tgc-hoja').clientWidth + 1 };
    });
    const propone = [];
    for (const dep of NUEVAS) {
      if (!(await p45.evaluate(() => TG_CUERPO.abierto()))) await suCuerpo(p45);
      await p45.selectOption('#tgc-dep-sel', dep); await p45.waitForTimeout(150);
      await p45.click('#tgc-mov-btn'); await p45.waitForTimeout(300);
      const h = await hoja45(); propone.push(dep + '→' + [h.sel, h.nom, h.icono, h.min, h.km, h.int, h.nota, h.boton, h.n, h.orden].join(':'));
      if (dep !== 'karate') { await p45.keyboard.press('Escape'); await p45.waitForTimeout(150); }
    }
    const P = 'combate:Deportes de combate:true:60::v:Suma minutos a su semana.:Anotar 60 min:20:baile,otro';
    prueba('45: con los tres deportes de combate, la hoja (20 deportes) propone «Deportes de combate», con su icono: 60 min, intensa, sin distancia, y «Anotar 60 min»',
      propone.join('|') === NUEVAS.map(d => d + '→' + P).join('|'), propone.join(' | '));
    await p45.click('#tgc-mov-guardar'); await p45.waitForTimeout(450);
    const g45 = await p45.evaluate(() => { const m = TG_CUERPO.estado().mov, u = m[m.length - 1]; return { u: u && [u.tipo, u.min, u.km, u.int].join(','), toast: document.getElementById('tgc-toast-txt').textContent }; });
    prueba('45: «Anotar» guarda «combate», 60 min, intensos, y avisa «Deportes de combate: 60 min anotados»', g45.u === 'combate,60,0,v' && g45.toast === 'Deportes de combate: 60 min anotados', JSON.stringify(g45));
    /* en otros idiomas: los nombres, la ficha del karate y el nombre de la hoja, en el suyo */
    const enIdiomas = [];
    for (const l of ['en', 'zh', 'bg']) {
      await idioma(p45, l);
      if (!(await p45.evaluate(() => TG_CUERPO.abierto()))) await suCuerpo(p45);
      await p45.selectOption('#tgc-dep-sel', 'karate');
      await p45.waitForFunction(t => { const x = document.querySelector('#tgc-dep-ficha .tgc-dep-t'); return x && x.textContent === t; }, G[l].karate.t, { timeout: 15000 }).catch(() => {});
      const r = await p45.evaluate(() => ({ op: [...document.querySelectorAll('#tgc-dep-sel option')].filter(o => ['boxeo', 'jiujitsu', 'karate', 'otro'].includes(o.value)).map(o => o.textContent).join('|'), t: (document.querySelector('#tgc-dep-ficha .tgc-dep-t') || {}).textContent || '' }));
      await p45.click('#tgc-mov-btn'); await p45.waitForTimeout(300);
      const h = await hoja45(); await p45.keyboard.press('Escape'); await p45.waitForTimeout(150);
      if (r.op !== [UI.cuerpoDep_boxeo[l], UI.cuerpoDep_jiujitsu[l], UI.cuerpoDep_karate[l], UI.cuerpoDep_otro[l]].join('|') || r.t !== G[l].karate.t || h.sel !== 'combate' || h.nom !== UI.cuerpoMov_combate[l])
        enIdiomas.push(l + ': ' + JSON.stringify([r, h.sel, h.nom]));
    }
    prueba('45: en inglés, chino y búlgaro, los tres nombres, la ficha del karate y «Deportes de combate» en la hoja, en su idioma', !enIdiomas.length, enIdiomas.join(' | '));
    /* a 320 px, en alemán y en búlgaro: ni el desplegable ni las tres fichas (abiertas) ni la hoja de 15 deportes se salen */
    await p45.setViewportSize({ width: 320, height: 700 }); await p45.waitForTimeout(200);
    const desb = [];
    for (const l of ['de', 'bg']) {
      await idioma(p45, l);
      if (!(await p45.evaluate(() => TG_CUERPO.abierto()))) await suCuerpo(p45);
      for (const dep of NUEVAS) {
        await p45.selectOption('#tgc-dep-sel', dep);
        await p45.waitForFunction(t => { const x = document.querySelector('#tgc-dep-ficha .tgc-dep-t'); return x && x.textContent === t; }, G[l][dep].t, { timeout: 15000 }).catch(() => {});
        await p45.evaluate(() => document.querySelectorAll('#tgc-dep-ficha details').forEach(d => { d.open = true; })); await p45.waitForTimeout(300);
        const d = await p45.evaluate(() => {
          const c = document.getElementById('tgc-deporte'), r = c.getBoundingClientRect(), fuera = [];
          c.querySelectorAll('*').forEach(e => { const q = e.getBoundingClientRect(); if (q.width && (q.right > r.right + 1 || q.left < r.left - 1)) fuera.push(e.tagName + '.' + e.className); });
          return { ancho: document.documentElement.scrollWidth, fuera: fuera.slice(0, 3) };
        });
        if (d.ancho > 320 || d.fuera.length) desb.push(l + ' ' + dep + ': ' + JSON.stringify(d));
      }
      await p45.click('#tgc-mov-btn'); await p45.waitForTimeout(300);
      const h = await hoja45(); if (h.desborde || h.n !== 20) desb.push(l + ' hoja: ' + JSON.stringify(h));
      await p45.keyboard.press('Escape'); await p45.waitForTimeout(150);
    }
    prueba('45: a 320 px, en alemán y en búlgaro, ni el desplegable ni las tres fichas (abiertas) ni la hoja de 20 deportes se salen', !desb.length, desb.join(' | '));
    prueba('45: sin errores de página', e45.length === 0, e45.join(' | '));
    await c45.close();
  }

  // 46. (19-11-2026, bloque 3a de los deportes de interior; Jerome: «y todo los deportes interiores posibles») Tres fichas
  //     más en «Su deporte», delante de «Otro deporte»: «Escalada» (el nombre que ya estaba en CUERPO_UI), «Yoga y Pilates»
  //     y «Entrenamiento funcional». El desplegable va por grupos (seis, con su nombre en los 11 idiomas; «Otro deporte»,
  //     suelto y el último). En la hoja del movimiento, «Entrenamiento funcional» (Compendio 2024, 02040: 7,5 MET,
  //     intensa); la escalada propone la escalada, y el yoga, ligero (2,3 MET), caminar. Sin navegador: DEPORTES y
  //     GRUPOS_DEP, los nombres en los 11 idiomas, las tres fichas en los 11 (las cifras del castellano, 9, 11 y 7 fuentes en
  //     https, sus ejercicios en el catálogo, las preguntas del asistente de cada idioma), y MOV, DEP_MOV e ICONOS_MOV. En la
  //     pantalla: el desplegable por grupos, las tres fichas (la escalada con sus grupos «De los estudios» y el Teide en «En
  //     Tenerife»; el yoga y el funcional, sin grupos), la hoja con cada una, en inglés, chino y búlgaro, y a 320 px en alemán
  //     y en búlgaro nada se sale.
  {
    const fs = require('fs'), path = require('path');
    const s = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8');
    const UI = {}; { const i = s.indexOf('var CUERPO_UI = {'), j = s.indexOf('\n  };', i);
      for (const l of s.slice(i, j).split('\n')) { const m = l.match(/^\s*"(cuerpo[A-Za-z0-9_]+)": (\{.*\}),?$/); if (m) UI[m[1]] = JSON.parse(m[2]); } }
    const DEPS = JSON.parse(s.match(/var DEPORTES = (\[.*?\]);/)[1]), ids = DEPS.map(d => d.id), D = {}; DEPS.forEach(d => { D[d.id] = d; });
    const gm = s.match(/var GRUPOS_DEP = (\[.*?\]);/), GR = gm ? JSON.parse(gm[1]) : [];
    const L11 = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'], NUEVAS = ['escalada', 'yoga', 'funcional'];
    const GRUPOS = { escalada: ['antebrazo', 'dorsal,biceps,core'], yoga: ['', ''], funcional: ['', ''] };
    prueba('46: «Escalada», «Yoga y Pilates» y «Entrenamiento funcional» en DEPORTES, tras los de combate y delante de «Otro deporte», con sus grupos (la escalada: antebrazo; dorsal, bíceps y core; los otros dos, sin grupos)',
      ids.join().includes('karate,escalada,yoga,funcional,') && ids[ids.length - 1] === 'otro' && NUEVAS.every(id => D[id].prio.join() === GRUPOS[id][0] && D[id].sec.join() === GRUPOS[id][1]),
      ids.join() + ' ' + JSON.stringify(NUEVAS.map(id => D[id])));
    /* los grupos del desplegable: seis, en su orden; cada deporte de la lista, en uno y solo uno; «otro», en ninguno */
    const enGrupos = GR.flatMap(g => g.deps), cuenta = {}; enGrupos.forEach(x => { cuenta[x] = (cuenta[x] || 0) + 1; });
    const GRUPO_DE = {}; GR.forEach(g => g.deps.forEach(x => { GRUPO_DE[x] = g.id; }));
    /* (bloque 3b) siete grupos: «Deportes de equipo», entre el agua y la raqueta (prueba 47) */
    prueba('46: GRUPOS_DEP: siete grupos (al aire libre, en el agua, de equipo, raqueta, fuerza, combate y sala), cada deporte en uno y solo uno, «Otro deporte» fuera; la escalada al aire libre, el funcional en fuerza y el yoga en sala',
      GR.map(g => g.id).join() === 'aire,agua,equipo,raqueta,fuerza,combate,sala' && ids.filter(x => x !== 'otro').every(x => cuenta[x] === 1) && !cuenta.otro && enGrupos.length === ids.length - 1
      && GRUPO_DE.escalada === 'aire' && GRUPO_DE.funcional === 'fuerza' && GRUPO_DE.yoga === 'sala' && GR.find(g => g.id === 'combate').deps.join() === 'boxeo,jiujitsu,karate',
      JSON.stringify(GR));
    const malNom = [];
    for (const k of NUEVAS.map(id => 'cuerpoDep_' + id).concat(['cuerpoMov_funcional'], GR.map(g => 'cuerpoDepGrupo_' + g.id)))
      for (const l of L11) if (!UI[k] || !String(UI[k][l] || '').trim() || (l !== 'es' && l !== 'en' && UI[k][l] === UI[k].es && !/^(Yoga|Fuerza)/.test(UI[k].es))) malNom.push(k + ' ' + l);
    prueba('46: los tres nombres, el de la hoja («Entrenamiento funcional») y los seis grupos del desplegable, en los 11 idiomas',
      !malNom.length && UI.cuerpoDep_escalada.es === 'Escalada' && UI.cuerpoDep_yoga.es === 'Yoga y Pilates' && UI.cuerpoMov_funcional.es === 'Entrenamiento funcional' && UI.cuerpoDepGrupo_sala.es === 'Clases en sala', malNom.join(' '));
    const lee = f => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', f), 'utf8'));
    const G = {}, malOrden = [];
    for (const l of L11) {
      const d = lee('deportes-' + l + '.json'); G[l] = {};
      if (d.deportes.map(x => x.id).join() !== ids.join()) malOrden.push(l + ': ' + d.deportes.map(x => x.id).join());
      for (const x of d.deportes) G[l][x.id] = x;
    }
    prueba('46: las guías de los 11 idiomas, con las tres fichas nuevas y en el orden de la lista', !malOrden.length, malOrden.join(' | '));
    const cifras = t => (String(t).replace(/[  ]/g, '').replace(/(\d)[.,](?=\d{3}(?!\d))/g, '$1').replace(/,/g, '.').match(/\d+(?:\.\d+)?/g) || []).sort().join();
    const plano = (o, r, d) => {
      if (typeof o === 'string') d[r] = o;
      else if (Array.isArray(o)) o.forEach((x, i) => plano(x, r + '[' + i + ']', d));
      else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!['url', 'fecha', 'id', 'grado', 'cert', 'gg', 'sos', 'qs'].includes(k)) plano(v, r + '.' + k, d);
      return d;
    };
    /* lo que las fichas copian de otras (ya revisado: el título de la AEMET lleva el mes en cifra en chino) no se coteja */
    const copiado = l => { const c = new Set(); for (const x of Object.values(G[l])) if (!NUEVAS.includes(x.id)) Object.values(plano(x, '', {})).forEach(v => c.add(v)); return c; };
    const NF = { escalada: 9, yoga: 11, funcional: 7 }, NEJ = { escalada: 6, yoga: 6, funcional: 6 }, ND = { escalada: 3, yoga: 0, funcional: 0 };
    const CERT = { escalada: 'baja', yoga: 'moderada', funcional: 'baja' }, GG = { escalada: 'D', yoga: 'I', funcional: 'I' };
    const EJS = new Set(lee('ejercicios.json').ejercicios.map(x => x.id)), malNuevas = [];
    for (const id of NUEVAS) {
      const es = plano(G.es[id] || {}, id, {});
      for (const l of L11) {
        const x = G[l][id]; if (!x) { malNuevas.push(l + ' ' + id + ': no está'); continue; }
        const t = plano(x, id, {}), cop = copiado(l);
        for (const [r, v] of Object.entries(es)) if (!cop.has(t[r]) && cifras(v) !== cifras(t[r])) malNuevas.push(l + ' ' + r + ': cifras');
        if (x.cert !== CERT[id] || x.gg !== GG[id]) malNuevas.push(l + ' ' + id + ': certeza o grupos');
        if (x.f.length !== NF[id] || !x.f.every(f => /^https:\/\//.test(f.url) && f.titulo.trim())) malNuevas.push(l + ' ' + id + ': fuentes');
        if (x.ej.length !== NEJ[id] || x.ej.some(e => !EJS.has(e.id)) || x.ej.filter(e => e.grado === 'D').length !== ND[id]) malNuevas.push(l + ' ' + id + ': ejercicios');
        /* las preguntas, las del asistente de su idioma, letra a letra; el rumano, desde que tenga el suyo (R17–R20): sus
           siete preguntas nuevas esperan en la nota 59 */
        if (fs.existsSync(path.join(__dirname, '..', 'datos', 'cuerpo', 'asistente-' + l + '.json'))) {
          const A = {}; for (const r of lee('asistente-' + l + '.json').respuestas) A[r.id] = r;
          for (const q of x.qs) if (!A[q[0]] || A[q[0]].q !== q[1] || A[q[0]].edad !== q[2]) malNuevas.push(l + ' ' + id + ': la pregunta ' + q[0]);
        } else if (l !== 'ro') malNuevas.push(l + ': sin asistente-' + l + '.json');
        if (l !== 'es' && x.t === G.es[id].t) malNuevas.push(l + ' ' + id + ': en castellano');
      }
    }
    prueba('46: las tres fichas en los 11 idiomas: las cifras del castellano en cada texto, su certeza (baja, moderada y baja), 9, 11 y 7 fuentes en https, sus ejercicios en el catálogo (3 «De los estudios» en la escalada) y las preguntas del asistente de cada idioma',
      !malNuevas.length, malNuevas.slice(0, 6).join(' · '));
    /* la hoja: «funcional» (60 min, 7,5 MET: intensa, 02040), con su icono; la escalada y el funcional proponen los suyos; el yoga, nada (caminar) */
    const mov = s.match(/\{ id: 'funcional', min: (\d+), met: ([\d.]+), cod: '(\d+)' \},\n/), dm = s.match(/var DEP_MOV = (\{[^}]*\});/);
    const depMov = dm ? JSON.parse(dm[1].replace(/(\w+):/g, '"$1":').replace(/'/g, '"')) : {};
    prueba('46: en MOV, «funcional» (60 min, 7,5 MET del código 02040: intensa), con su icono; DEP_MOV: la escalada propone la escalada, el funcional el suyo, y el yoga ninguno (caminar)',
      !!mov && mov[1] === '60' && mov[2] === '7.5' && mov[3] === '02040' && /\n {4}funcional: icoMov\('/.test(s) && depMov.escalada === 'escalada' && depMov.funcional === 'funcional' && !('yoga' in depMov),
      JSON.stringify([mov && mov.slice(1), depMov]));

    /* en la pantalla */
    const c46 = await contexto(b), p46 = await c46.newPage(), e46 = []; vigilar(p46, e46);
    await abrirApp(p46); await abrirPerfilCuerpo(p46); await suCuerpo(p46); await vacio(p46);
    await p46.click('#tgc-modo-m'); await p46.waitForTimeout(150);
    const des = () => p46.evaluate(() => {
      const sel = document.getElementById('tgc-dep-sel');
      return { grupos: [...sel.querySelectorAll('optgroup')].map(g => g.label + ':' + [...g.querySelectorAll('option')].map(o => o.value).join(',')),
        sueltas: [...sel.children].filter(x => x.tagName === 'OPTION').map(x => x.value), n: sel.querySelectorAll('option').length,
        ultima: (sel.querySelector('option:last-of-type') || {}).value, ultimaEn: sel.lastElementChild && sel.lastElementChild.tagName + ':' + sel.lastElementChild.value };
    });
    const d1 = await des();
    /* (bloque 3b) con «Deportes de equipo», el squash junto al pádel y el baile junto al yoga (prueba 47) */
    const ESP = ['Al aire libre:senderismo,carrera,ciclismo,golf,escalada', 'En el agua:mar,surf,buceo', 'Deportes de equipo:baloncesto,futsal', 'Deportes de raqueta:padel,squash', 'Fuerza:gimnasio,calistenia,funcional', 'Deportes de combate:boxeo,jiujitsu,karate', 'Clases en sala:yoga,baile'];
    prueba('46: el desplegable, por grupos: «Al aire libre» (con la escalada), «En el agua», «Deportes de raqueta», «Fuerza» (con el funcional), «Deportes de combate» y «Clases en sala» (el yoga); «Ninguno» arriba y «Otro deporte» abajo, sueltos',
      d1.grupos.join(' | ') === ESP.join(' | ') && d1.sueltas.join() === ',otro' && d1.n === ids.length + 1 && d1.ultimaEn === 'OPTION:otro', JSON.stringify(d1));
    const ficha46 = async () => {
      await p46.waitForFunction(() => !document.getElementById('tgc-dep-ficha').hidden, null, { timeout: 15000 }).catch(() => {});
      return p46.evaluate(() => {
        const f = document.getElementById('tgc-dep-ficha');
        return { visto: !f.hidden, cert: (f.querySelector('.tgc-cert') || {}).textContent || '', t: (f.querySelector('.tgc-dep-t') || {}).textContent || '',
          secs: [...f.querySelectorAll('.tgc-dep-sec > summary')].map(x => x.textContent),
          prio: [...f.querySelectorAll('.tgc-dep-gs .tgc-dep-g:not(.sec)')].map(x => x.dataset.g).join(), sec: [...f.querySelectorAll('.tgc-dep-gs .tgc-dep-g.sec')].map(x => x.dataset.g).join(),
          gs: f.querySelectorAll('.tgc-dep-gs').length, grado: (f.querySelector('.tgc-dep-grado') || {}).textContent || '', figura: document.querySelectorAll('#cuerpo-panel .tgf-prio').length,
          isla: [...f.querySelectorAll('.tgc-dep-sec')].map(d => d.textContent).join(' '),
          fuentes: [...f.querySelectorAll('.tgc-dep-f a')].map(a => [a.href, a.target, a.rel]), guardado: JSON.parse(localStorage.getItem('tenerife.cuerpo')).deporte };
      });
    };
    const fichas = {};
    for (const id of NUEVAS) {
      await p46.selectOption('#tgc-dep-sel', id);
      await p46.waitForFunction(t => { const x = document.querySelector('#tgc-dep-ficha .tgc-dep-t'); return x && x.textContent === t; }, G.es[id].t, { timeout: 15000 }).catch(() => {});
      fichas[id] = await ficha46();
    }
    const CERTL = { baja: 'Certeza baja', moderada: 'Certeza moderada' };
    const malF = NUEVAS.filter(id => { const x = fichas[id]; return !(x.visto && x.cert === CERTL[CERT[id]] && x.t === G.es[id].t && x.secs.length === 8 && x.secs.includes('Ejercicios de la biblioteca')
      && x.secs[x.secs.length - 1] === NF[id] + ' fuentes' && x.prio === GRUPOS[id][0] && x.sec === GRUPOS[id][1] && (id === 'escalada' ? x.figura > 0 && x.gs === 1 : x.figura === 0 && x.gs === 0)
      && x.guardado === id && x.fuentes.length === NF[id] && x.fuentes.every(f => /^https:\/\//.test(f[0]) && f[1] === '_blank' && /noopener/.test(f[2]))); });
    prueba('46: las tres fichas: su certeza, 8 secciones, sus fuentes en otra pestaña y sin opener, el personaje con los grupos de la escalada y sin marcas con el yoga y el funcional, y se guarda',
      !malF.length, JSON.stringify(malF.map(id => [id, fichas[id]])));
    prueba('46: la escalada: la nota de sus grupos («De los estudios») y, en «En Tenerife», la escalada en el Teide (Decreto 182/2025, Roques de García)',
      fichas.escalada.grado === UI.cuerpoDepGrado_D.es && /En el Parque Nacional del Teide, la escalada hay que comunicarla antes/.test(fichas.escalada.isla) && /Decreto 182\/2025/.test(fichas.escalada.isla) && /Roques de García/.test(fichas.escalada.isla),
      JSON.stringify([fichas.escalada.grado, fichas.escalada.isla.slice(0, 200)]));
    /* los ejercicios de la escalada: los 3 de los estudios primero, con su marca */
    await p46.selectOption('#tgc-dep-sel', 'escalada'); await p46.waitForTimeout(150);
    await p46.evaluate(() => { const d = [...document.querySelectorAll('#tgc-dep-ficha .tgc-dep-sec')].find(x => x.querySelector('.tgc-dep-ej')); if (d) d.open = true; });
    await p46.waitForFunction(() => document.querySelectorAll('#tgc-dep-ficha .tgc-dep-ej li button').length >= 6, null, { timeout: 15000 }).catch(() => {});
    const ej46 = await p46.evaluate(() => [...document.querySelectorAll('#tgc-dep-ficha .tgc-dep-ej li button')].map(x => x.dataset.ej + ':' + (x.querySelector('.tgc-dep-tag') || {}).textContent));
    prueba('46: los 6 ejercicios de la escalada, los 3 de los estudios («De los estudios»: curl de muñeca, jalón al pecho y curl de bíceps) primero',
      ej46.join() === 'curl-muneca-barra:De los estudios,jalon-al-pecho:De los estudios,curl-mancuernas:De los estudios,suspension-barra:Indirecto,dominadas:Indirecto,plancha-antebrazos:Indirecto', ej46.join());
    /* la hoja del movimiento: la escalada propone la escalada (120 min, intensa); el yoga, caminar; el funcional, el suyo (60 min, intensa) */
    const hoja46 = () => p46.evaluate(() => {
      const g = id => document.getElementById(id), pul = document.querySelector('#tgc-mov-tipos .tgc-tipo[aria-pressed="true"]');
      return { sel: pul && pul.dataset.tipo, nom: pul && pul.textContent.trim(), icono: !!(pul && pul.querySelector('svg')), min: g('tgc-mov-min').value, km: g('tgc-mov-km-fila').hidden ? null : g('tgc-mov-km').value,
        int: g('tgc-mov-int-v').getAttribute('aria-pressed') === 'true' ? 'v' : 'm', boton: g('tgc-mov-guardar-txt').textContent,
        n: document.querySelectorAll('#tgc-mov-tipos .tgc-tipo').length, orden: [...document.querySelectorAll('#tgc-mov-tipos .tgc-tipo')].map(x => x.dataset.tipo).slice(-3).join(),
        desborde: g('tgc-hoja').scrollWidth > g('tgc-hoja').clientWidth + 1 };
    });
    const propone = [];
    for (const dep of NUEVAS) {
      if (!(await p46.evaluate(() => TG_CUERPO.abierto()))) await suCuerpo(p46);
      await p46.selectOption('#tgc-dep-sel', dep); await p46.waitForTimeout(150);
      await p46.click('#tgc-mov-btn'); await p46.waitForTimeout(300);
      const h = await hoja46(); propone.push(dep + '→' + [h.sel, h.nom, h.icono, h.min, h.km, h.int, h.boton, h.n, h.orden].join(':'));
      if (dep !== 'funcional') { await p46.keyboard.press('Escape'); await p46.waitForTimeout(150); }
    }
    const ESPH = ['escalada→escalada:Escalada:true:120::v:Anotar 120 min:20:squash,baile,otro', 'yoga→caminar:Caminar:true:30:2,5:m:Anotar 30 min y 2,5 km:20:squash,baile,otro',
      'funcional→funcional:Entrenamiento funcional:true:60::v:Anotar 60 min:20:squash,baile,otro'];
    prueba('46: la hoja (20 deportes desde el bloque 3b, «Entrenamiento funcional» tras «Deportes de combate», con su icono): la escalada propone la escalada (120 min, intensa), el yoga caminar y el funcional el suyo (60 min, intensa, sin distancia)',
      propone.join(' | ') === ESPH.join(' | '), propone.join(' | '));
    await p46.click('#tgc-mov-guardar'); await p46.waitForTimeout(450);
    const g46 = await p46.evaluate(() => { const m = TG_CUERPO.estado().mov, u = m[m.length - 1]; return { u: u && [u.tipo, u.min, u.km, u.int].join(','), toast: document.getElementById('tgc-toast-txt').textContent }; });
    prueba('46: «Anotar» guarda «funcional», 60 min, intensos, y avisa «Entrenamiento funcional: 60 min anotados»', g46.u === 'funcional,60,0,v' && g46.toast === 'Entrenamiento funcional: 60 min anotados', JSON.stringify(g46));
    /* en otros idiomas: los grupos, los nombres (en el orden del desplegable: la escalada al aire libre, el funcional en
       fuerza y el yoga en sala), la ficha del yoga y el funcional en la hoja, en el suyo */
    const enIdiomas = [];
    for (const l of ['en', 'zh', 'bg']) {
      await idioma(p46, l);
      if (!(await p46.evaluate(() => TG_CUERPO.abierto()))) await suCuerpo(p46);
      await p46.selectOption('#tgc-dep-sel', 'yoga');
      await p46.waitForFunction(t => { const x = document.querySelector('#tgc-dep-ficha .tgc-dep-t'); return x && x.textContent === t; }, G[l].yoga.t, { timeout: 15000 }).catch(() => {});
      const r = await p46.evaluate(() => ({ gr: [...document.querySelectorAll('#tgc-dep-sel optgroup')].map(g => g.label).join('|'),
        op: [...document.querySelectorAll('#tgc-dep-sel option')].filter(o => ['escalada', 'yoga', 'funcional'].includes(o.value)).map(o => o.textContent).join('|'),
        t: (document.querySelector('#tgc-dep-ficha .tgc-dep-t') || {}).textContent || '' }));
      await p46.selectOption('#tgc-dep-sel', 'funcional'); await p46.waitForTimeout(200);
      await p46.click('#tgc-mov-btn'); await p46.waitForTimeout(300);
      const h = await hoja46(); await p46.keyboard.press('Escape'); await p46.waitForTimeout(150);
      if (r.gr !== GR.map(g => UI['cuerpoDepGrupo_' + g.id][l]).join('|') || r.op !== [UI.cuerpoDep_escalada[l], UI.cuerpoDep_funcional[l], UI.cuerpoDep_yoga[l]].join('|') || r.t !== G[l].yoga.t
        || h.sel !== 'funcional' || h.nom !== UI.cuerpoMov_funcional[l]) enIdiomas.push(l + ': ' + JSON.stringify([r, h.sel, h.nom]));
    }
    prueba('46: en inglés, chino y búlgaro, los seis grupos, los tres nombres, la ficha del yoga y «Entrenamiento funcional» en la hoja, en su idioma', !enIdiomas.length, enIdiomas.join(' | '));
    /* a 320 px, en alemán y en búlgaro: ni el desplegable ni las tres fichas (abiertas) ni la hoja de 16 deportes se salen */
    await p46.setViewportSize({ width: 320, height: 700 }); await p46.waitForTimeout(200);
    const desb = [];
    for (const l of ['de', 'bg']) {
      await idioma(p46, l);
      if (!(await p46.evaluate(() => TG_CUERPO.abierto()))) await suCuerpo(p46);
      for (const dep of NUEVAS) {
        await p46.selectOption('#tgc-dep-sel', dep);
        await p46.waitForFunction(t => { const x = document.querySelector('#tgc-dep-ficha .tgc-dep-t'); return x && x.textContent === t; }, G[l][dep].t, { timeout: 15000 }).catch(() => {});
        await p46.evaluate(() => document.querySelectorAll('#tgc-dep-ficha details').forEach(d => { d.open = true; })); await p46.waitForTimeout(300);
        const d = await p46.evaluate(() => {
          const c = document.getElementById('tgc-deporte'), r = c.getBoundingClientRect(), fuera = [];
          c.querySelectorAll('*').forEach(e => { const q = e.getBoundingClientRect(); if (q.width && (q.right > r.right + 1 || q.left < r.left - 1)) fuera.push(e.tagName + '.' + e.className); });
          return { ancho: document.documentElement.scrollWidth, fuera: fuera.slice(0, 3) };
        });
        if (d.ancho > 320 || d.fuera.length) desb.push(l + ' ' + dep + ': ' + JSON.stringify(d));
      }
      await p46.click('#tgc-mov-btn'); await p46.waitForTimeout(300);
      const h = await hoja46(); if (h.desborde || h.n !== 20) desb.push(l + ' hoja: ' + JSON.stringify(h));
      await p46.keyboard.press('Escape'); await p46.waitForTimeout(150);
    }
    prueba('46: a 320 px, en alemán y en búlgaro, ni el desplegable ni las tres fichas (abiertas) ni la hoja de 20 deportes se salen', !desb.length, desb.join(' | '));
    prueba('46: sin errores de página', e46.length === 0, e46.join(' | '));
    await c46.close();
  }

  // 47. (19-11-2026, bloque 3b de los deportes de interior; Jerome: «y todo los deportes interiores posibles») Las cuatro
  //     fichas que faltaban, delante de «Otro deporte»: «Baloncesto y voleibol» y «Fútbol sala y balonmano», en un grupo
  //     nuevo del desplegable («Deportes de equipo», entre «En el agua» y «Deportes de raqueta»); «Squash, bádminton y
  //     tenis de mesa», con el pádel, y «Baile y Zumba», con el yoga. En la hoja del movimiento, una entrada por ficha,
  //     con el nombre de la ficha y el código del Compendio 2024 de su primer deporte (7,5, 7,8, 7,3 y 6,5 MET: las
  //     cuatro, intensas), y su icono. Sin navegador: DEPORTES y GRUPOS_DEP, los nombres en los 11 idiomas, las cuatro
  //     fichas en los 11 (las cifras del castellano, 12, 10, 10 y 10 fuentes en https, sus ejercicios en el catálogo, las
  //     preguntas del asistente de cada idioma), y MOV, DEP_MOV e ICONOS_MOV. En la pantalla: el desplegable de siete
  //     grupos, las cuatro fichas (el fútbol sala, con sus grupos «De los estudios» y los 5 ejercicios del FIFA 11+
  //     primero), la hoja con cada una, en inglés, chino y búlgaro, y a 320 px en alemán y en búlgaro nada se sale.
  {
    const fs = require('fs'), path = require('path');
    const s = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8');
    const UI = {}; { const i = s.indexOf('var CUERPO_UI = {'), j = s.indexOf('\n  };', i);
      for (const l of s.slice(i, j).split('\n')) { const m = l.match(/^\s*"(cuerpo[A-Za-z0-9_]+)": (\{.*\}),?$/); if (m) UI[m[1]] = JSON.parse(m[2]); } }
    const DEPS = JSON.parse(s.match(/var DEPORTES = (\[.*?\]);/)[1]), ids = DEPS.map(d => d.id), D = {}; DEPS.forEach(d => { D[d.id] = d; });
    const gm = s.match(/var GRUPOS_DEP = (\[.*?\]);/), GR = gm ? JSON.parse(gm[1]) : [];
    const L11 = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'], NUEVAS = ['baloncesto', 'futsal', 'squash', 'baile'];
    const GRUPOS = { baloncesto: ['cuadriceps,gluteos,pantorrilla', 'core,hombros'], futsal: ['isquios,cuadriceps,gluteos,core', 'hombros,espalda_alta'],
      squash: ['cuadriceps,gluteos,pantorrilla', 'hombros,antebrazo'], baile: ['cuadriceps,gluteos,pantorrilla', 'core'] };
    prueba('47: «Baloncesto y voleibol», «Fútbol sala y balonmano», «Squash, bádminton y tenis de mesa» y «Baile y Zumba» en DEPORTES, tras el funcional y delante de «Otro deporte», con sus grupos prioritarios y secundarios',
      ids.join().includes('funcional,baloncesto,futsal,squash,baile,otro') && ids[ids.length - 1] === 'otro' && NUEVAS.every(id => D[id].prio.join() === GRUPOS[id][0] && D[id].sec.join() === GRUPOS[id][1]),
      ids.join() + ' ' + JSON.stringify(NUEVAS.map(id => D[id])));
    /* los grupos del desplegable: siete, en su orden; cada deporte de la lista, en uno y solo uno; «otro», en ninguno */
    const enGrupos = GR.flatMap(g => g.deps), cuenta = {}; enGrupos.forEach(x => { cuenta[x] = (cuenta[x] || 0) + 1; });
    const deGrupo = id => (GR.find(g => g.id === id) || { deps: [] }).deps.join();
    prueba('47: GRUPOS_DEP: siete grupos, con «Deportes de equipo» entre «En el agua» y «Deportes de raqueta»; en él, el baloncesto y el fútbol sala; el squash, con el pádel; el baile, con el yoga; cada deporte en uno y solo uno, y «Otro deporte» fuera',
      GR.map(g => g.id).join() === 'aire,agua,equipo,raqueta,fuerza,combate,sala' && deGrupo('equipo') === 'baloncesto,futsal' && deGrupo('raqueta') === 'padel,squash' && deGrupo('sala') === 'yoga,baile'
      && ids.filter(x => x !== 'otro').every(x => cuenta[x] === 1) && !cuenta.otro && enGrupos.length === ids.length - 1, JSON.stringify(GR));
    const malNom = [];
    for (const k of NUEVAS.map(id => 'cuerpoDep_' + id).concat(NUEVAS.map(id => 'cuerpoMov_' + id), ['cuerpoDepGrupo_equipo']))
      for (const l of L11) if (!UI[k] || !String(UI[k][l] || '').trim() || (l !== 'es' && UI[k][l] === UI[k].es)) malNom.push(k + ' ' + l);
    prueba('47: los cuatro nombres del desplegable, los cuatro de la hoja (los mismos que su ficha) y el del grupo nuevo, en los 11 idiomas',
      !malNom.length && UI.cuerpoDep_baloncesto.es === 'Baloncesto y voleibol' && UI.cuerpoDep_baile.es === 'Baile y Zumba' && UI.cuerpoDepGrupo_equipo.es === 'Deportes de equipo'
      && NUEVAS.every(id => UI['cuerpoMov_' + id] && JSON.stringify(UI['cuerpoMov_' + id]) === JSON.stringify(UI['cuerpoDep_' + id])), malNom.join(' '));
    const lee = f => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', f), 'utf8'));
    const G = {}, malOrden = [];
    for (const l of L11) {
      const d = lee('deportes-' + l + '.json'); G[l] = {};
      if (d.deportes.map(x => x.id).join() !== ids.join()) malOrden.push(l + ': ' + d.deportes.map(x => x.id).join());
      for (const x of d.deportes) G[l][x.id] = x;
    }
    prueba('47: las guías de los 11 idiomas, con las cuatro fichas nuevas y en el orden de la lista', !malOrden.length, malOrden.join(' | '));
    const cifras = t => (String(t).replace(/[  ]/g, '').replace(/(\d)[.,](?=\d{3}(?!\d))/g, '$1').replace(/,/g, '.').match(/\d+(?:\.\d+)?/g) || []).sort().join();
    const plano = (o, r, d) => {
      if (typeof o === 'string') d[r] = o;
      else if (Array.isArray(o)) o.forEach((x, i) => plano(x, r + '[' + i + ']', d));
      else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!['url', 'fecha', 'id', 'grado', 'cert', 'gg', 'sos', 'qs'].includes(k)) plano(v, r + '.' + k, d);
      return d;
    };
    /* lo que las fichas copian de otras (ya revisado) no se coteja */
    const copiado = l => { const c = new Set(); for (const x of Object.values(G[l])) if (!NUEVAS.includes(x.id)) Object.values(plano(x, '', {})).forEach(v => c.add(v)); return c; };
    const NF = { baloncesto: 12, futsal: 10, squash: 10, baile: 10 }, NEJ = { baloncesto: 6, futsal: 7, squash: 6, baile: 6 }, ND = { baloncesto: 0, futsal: 5, squash: 0, baile: 0 };
    const GG = { baloncesto: 'I', futsal: 'D', squash: 'I', baile: 'I' };
    const EJS = new Set(lee('ejercicios.json').ejercicios.map(x => x.id)), malNuevas = [];
    for (const id of NUEVAS) {
      const es = plano(G.es[id] || {}, id, {});
      for (const l of L11) {
        const x = G[l][id]; if (!x) { malNuevas.push(l + ' ' + id + ': no está'); continue; }
        const t = plano(x, id, {}), cop = copiado(l);
        for (const [r, v] of Object.entries(es)) if (!cop.has(t[r]) && cifras(v) !== cifras(t[r])) malNuevas.push(l + ' ' + r + ': cifras');
        if (x.cert !== 'baja' || x.gg !== GG[id]) malNuevas.push(l + ' ' + id + ': certeza o grupos');
        if (x.f.length !== NF[id] || !x.f.every(f => /^https:\/\//.test(f.url) && f.titulo.trim())) malNuevas.push(l + ' ' + id + ': fuentes');
        if (x.ej.length !== NEJ[id] || x.ej.some(e => !EJS.has(e.id)) || x.ej.filter(e => e.grado === 'D').length !== ND[id]) malNuevas.push(l + ' ' + id + ': ejercicios');
        /* las preguntas, las del asistente de su idioma, letra a letra; el rumano, desde que tenga el suyo (R17–R20): sus
           tres preguntas nuevas esperan en la nota 60 */
        if (fs.existsSync(path.join(__dirname, '..', 'datos', 'cuerpo', 'asistente-' + l + '.json'))) {
          const A = {}; for (const r of lee('asistente-' + l + '.json').respuestas) A[r.id] = r;
          for (const q of x.qs) if (!A[q[0]] || A[q[0]].q !== q[1] || A[q[0]].edad !== q[2]) malNuevas.push(l + ' ' + id + ': la pregunta ' + q[0]);
        } else if (l !== 'ro') malNuevas.push(l + ': sin asistente-' + l + '.json');
        if (l !== 'es' && x.t === G.es[id].t) malNuevas.push(l + ' ' + id + ': en castellano');
      }
    }
    prueba('47: las cuatro fichas en los 11 idiomas: las cifras del castellano en cada texto, certeza baja, 12, 10, 10 y 10 fuentes en https, sus ejercicios en el catálogo (5 «De los estudios» en el fútbol sala) y las preguntas del asistente de cada idioma',
      !malNuevas.length, malNuevas.slice(0, 6).join(' · '));
    /* la hoja: las cuatro, tras el funcional y delante de «otro», con su icono; cada ficha propone la suya */
    const movs = s.match(/\{ id: 'funcional', min: 60, met: 7\.5, cod: '02040' \},\n\s*\{ id: 'baloncesto', min: (\d+), met: ([\d.]+), cod: '(\d+)' \},\n\s*\{ id: 'futsal', min: (\d+), met: ([\d.]+), cod: '(\d+)' \},\n\s*\{ id: 'squash', min: (\d+), met: ([\d.]+), cod: '(\d+)' \},\n\s*\{ id: 'baile', min: (\d+), met: ([\d.]+), cod: '(\d+)' \},\n\s*\{ id: 'otro'/);
    const dm = s.match(/var DEP_MOV = (\{[^}]*\});/), depMov = dm ? JSON.parse(dm[1].replace(/(\w+):/g, '"$1":').replace(/'/g, '"')) : {};
    prueba('47: en MOV, las cuatro tras el funcional y delante de «otro»: 60 min y el MET del Compendio 2024 de su primer deporte (15055: 7,5; 15195: 7,8; 15652: 7,3; 02310: 6,5), las cuatro intensas, con su icono; DEP_MOV: cada ficha propone la suya',
      !!movs && movs.slice(1).join() === '60,7.5,15055,60,7.8,15195,60,7.3,15652,60,6.5,02310' && NUEVAS.every(id => new RegExp('\\n {4}' + id + ": icoMov\\('").test(s) && depMov[id] === id),
      JSON.stringify([movs && movs.slice(1), depMov]));

    /* en la pantalla */
    const c47 = await contexto(b), p47 = await c47.newPage(), e47 = []; vigilar(p47, e47);
    await abrirApp(p47); await abrirPerfilCuerpo(p47); await suCuerpo(p47); await vacio(p47);
    await p47.click('#tgc-modo-m'); await p47.waitForTimeout(150);
    const d1 = await p47.evaluate(() => {
      const sel = document.getElementById('tgc-dep-sel');
      return { grupos: [...sel.querySelectorAll('optgroup')].map(g => g.label + ':' + [...g.querySelectorAll('option')].map(o => o.value).join(',')),
        sueltas: [...sel.children].filter(x => x.tagName === 'OPTION').map(x => x.value), n: sel.querySelectorAll('option').length,
        ultimaEn: sel.lastElementChild && sel.lastElementChild.tagName + ':' + sel.lastElementChild.value };
    });
    const ESP = ['Al aire libre:senderismo,carrera,ciclismo,golf,escalada', 'En el agua:mar,surf,buceo', 'Deportes de equipo:baloncesto,futsal', 'Deportes de raqueta:padel,squash',
      'Fuerza:gimnasio,calistenia,funcional', 'Deportes de combate:boxeo,jiujitsu,karate', 'Clases en sala:yoga,baile'];
    prueba('47: el desplegable, en siete grupos: «Deportes de equipo» (baloncesto y fútbol sala) entre «En el agua» y «Deportes de raqueta» (pádel y squash), y «Clases en sala» con el yoga y el baile; «Ninguno» arriba y «Otro deporte» abajo, sueltos',
      d1.grupos.join(' | ') === ESP.join(' | ') && d1.sueltas.join() === ',otro' && d1.n === ids.length + 1 && d1.ultimaEn === 'OPTION:otro', JSON.stringify(d1));
    const ficha47 = async () => {
      await p47.waitForFunction(() => !document.getElementById('tgc-dep-ficha').hidden, null, { timeout: 15000 }).catch(() => {});
      return p47.evaluate(() => {
        const f = document.getElementById('tgc-dep-ficha');
        return { visto: !f.hidden, cert: (f.querySelector('.tgc-cert') || {}).textContent || '', t: (f.querySelector('.tgc-dep-t') || {}).textContent || '',
          secs: [...f.querySelectorAll('.tgc-dep-sec > summary')].map(x => x.textContent),
          prio: [...f.querySelectorAll('.tgc-dep-gs .tgc-dep-g:not(.sec)')].map(x => x.dataset.g).join(), sec: [...f.querySelectorAll('.tgc-dep-gs .tgc-dep-g.sec')].map(x => x.dataset.g).join(),
          gs: f.querySelectorAll('.tgc-dep-gs').length, grado: (f.querySelector('.tgc-dep-grado') || {}).textContent || '', figura: document.querySelectorAll('#cuerpo-panel .tgf-prio').length,
          fuentes: [...f.querySelectorAll('.tgc-dep-f a')].map(a => [a.href, a.target, a.rel]), guardado: JSON.parse(localStorage.getItem('tenerife.cuerpo')).deporte };
      });
    };
    const fichas = {};
    for (const id of NUEVAS) {
      await p47.selectOption('#tgc-dep-sel', id);
      await p47.waitForFunction(t => { const x = document.querySelector('#tgc-dep-ficha .tgc-dep-t'); return x && x.textContent === t; }, G.es[id].t, { timeout: 15000 }).catch(() => {});
      fichas[id] = await ficha47();
    }
    const malF = NUEVAS.filter(id => { const x = fichas[id]; return !(x.visto && x.cert === 'Certeza baja' && x.t === G.es[id].t && x.secs.length === 8 && x.secs.includes('Ejercicios de la biblioteca')
      && x.secs[x.secs.length - 1] === NF[id] + ' fuentes' && x.prio === GRUPOS[id][0] && x.sec === GRUPOS[id][1] && x.figura > 0 && x.gs === 1
      && x.grado === UI['cuerpoDepGrado_' + GG[id]].es && x.guardado === id && x.fuentes.length === NF[id] && x.fuentes.every(f => /^https:\/\//.test(f[0]) && f[1] === '_blank' && /noopener/.test(f[2]))); });
    prueba('47: las cuatro fichas: certeza baja, 8 secciones, sus fuentes en otra pestaña y sin opener, el personaje con sus grupos (los del fútbol sala, «De los estudios»; los otros, deducidos), y se guarda',
      !malF.length, JSON.stringify(malF.map(id => [id, fichas[id]])));
    /* los ejercicios del fútbol sala: los 5 del FIFA 11+ primero, con su marca */
    await p47.selectOption('#tgc-dep-sel', 'futsal'); await p47.waitForTimeout(150);
    await p47.evaluate(() => { const d = [...document.querySelectorAll('#tgc-dep-ficha .tgc-dep-sec')].find(x => x.querySelector('.tgc-dep-ej')); if (d) d.open = true; });
    await p47.waitForFunction(() => document.querySelectorAll('#tgc-dep-ficha .tgc-dep-ej li button').length >= 7, null, { timeout: 15000 }).catch(() => {});
    const ej47 = await p47.evaluate(() => [...document.querySelectorAll('#tgc-dep-ficha .tgc-dep-ej li button')].map(x => x.dataset.ej + ':' + (x.querySelector('.tgc-dep-tag') || {}).textContent));
    prueba('47: los 7 ejercicios del fútbol sala, los 5 del FIFA 11+ («De los estudios»: nórdico, planchas, sentadilla a una pierna y zancada) primero',
      ej47.join() === 'curl-nordico:De los estudios,plancha-antebrazos:De los estudios,plancha-lateral:De los estudios,sentadilla-una-pierna:De los estudios,zancada-caminando:De los estudios,copenhague:Indirecto,rotacion-externa-banda:Indirecto', ej47.join());
    /* la hoja del movimiento: cada ficha propone la suya (60 min, intensa, sin distancia); 20 deportes */
    const hoja47 = () => p47.evaluate(() => {
      const g = id => document.getElementById(id), pul = document.querySelector('#tgc-mov-tipos .tgc-tipo[aria-pressed="true"]');
      return { sel: pul && pul.dataset.tipo, nom: pul && pul.textContent.trim(), icono: !!(pul && pul.querySelector('svg')), min: g('tgc-mov-min').value, km: g('tgc-mov-km-fila').hidden ? null : g('tgc-mov-km').value,
        int: g('tgc-mov-int-v').getAttribute('aria-pressed') === 'true' ? 'v' : 'm', boton: g('tgc-mov-guardar-txt').textContent,
        n: document.querySelectorAll('#tgc-mov-tipos .tgc-tipo').length, orden: [...document.querySelectorAll('#tgc-mov-tipos .tgc-tipo')].map(x => x.dataset.tipo).slice(-3).join(),
        desborde: g('tgc-hoja').scrollWidth > g('tgc-hoja').clientWidth + 1 };
    });
    const propone = [];
    for (const dep of NUEVAS) {
      if (!(await p47.evaluate(() => TG_CUERPO.abierto()))) await suCuerpo(p47);
      await p47.selectOption('#tgc-dep-sel', dep); await p47.waitForTimeout(150);
      await p47.click('#tgc-mov-btn'); await p47.waitForTimeout(300);
      const h = await hoja47(); propone.push(dep + '→' + [h.sel, h.nom, h.icono, h.min, h.km, h.int, h.boton, h.n, h.orden].join(':'));
      if (dep !== 'baile') { await p47.keyboard.press('Escape'); await p47.waitForTimeout(150); }
    }
    const ESPH = NUEVAS.map(d => d + '→' + d + ':' + UI['cuerpoMov_' + d].es + ':true:60::v:Anotar 60 min:20:squash,baile,otro');
    prueba('47: la hoja (20 deportes; los cuatro nuevos, con su icono, entre «Entrenamiento funcional» y «Otro deporte»): cada ficha propone la suya, 60 min, intensa, sin distancia',
      propone.join(' | ') === ESPH.join(' | '), propone.join(' | '));
    await p47.click('#tgc-mov-guardar'); await p47.waitForTimeout(450);
    const g47 = await p47.evaluate(() => { const m = TG_CUERPO.estado().mov, u = m[m.length - 1]; return { u: u && [u.tipo, u.min, u.km, u.int].join(','), toast: document.getElementById('tgc-toast-txt').textContent }; });
    prueba('47: «Anotar» guarda «baile», 60 min, intensos, y avisa «Baile y Zumba: 60 min anotados»', g47.u === 'baile,60,0,v' && g47.toast === 'Baile y Zumba: 60 min anotados', JSON.stringify(g47));
    /* en otros idiomas: los grupos, los cuatro nombres (en el orden del desplegable), la ficha del baile y el squash en la hoja */
    const enIdiomas = [];
    for (const l of ['en', 'zh', 'bg']) {
      await idioma(p47, l);
      if (!(await p47.evaluate(() => TG_CUERPO.abierto()))) await suCuerpo(p47);
      await p47.selectOption('#tgc-dep-sel', 'baile');
      await p47.waitForFunction(t => { const x = document.querySelector('#tgc-dep-ficha .tgc-dep-t'); return x && x.textContent === t; }, G[l].baile.t, { timeout: 15000 }).catch(() => {});
      const r = await p47.evaluate(n => ({ gr: [...document.querySelectorAll('#tgc-dep-sel optgroup')].map(g => g.label).join('|'),
        op: [...document.querySelectorAll('#tgc-dep-sel option')].filter(o => n.includes(o.value)).map(o => o.textContent).join('|'),
        t: (document.querySelector('#tgc-dep-ficha .tgc-dep-t') || {}).textContent || '' }), NUEVAS);
      await p47.selectOption('#tgc-dep-sel', 'squash'); await p47.waitForTimeout(200);
      await p47.click('#tgc-mov-btn'); await p47.waitForTimeout(300);
      const h = await hoja47(); await p47.keyboard.press('Escape'); await p47.waitForTimeout(150);
      if (r.gr !== GR.map(g => UI['cuerpoDepGrupo_' + g.id][l]).join('|') || r.op !== NUEVAS.map(id => UI['cuerpoDep_' + id][l]).join('|') || r.t !== G[l].baile.t
        || h.sel !== 'squash' || h.nom !== UI.cuerpoMov_squash[l]) enIdiomas.push(l + ': ' + JSON.stringify([r, h.sel, h.nom]));
    }
    prueba('47: en inglés, chino y búlgaro, los siete grupos, los cuatro nombres, la ficha del baile y el squash en la hoja, en su idioma', !enIdiomas.length, enIdiomas.join(' | '));
    /* a 320 px, en alemán y en búlgaro: ni el desplegable ni las cuatro fichas (abiertas) ni la hoja de 20 deportes se salen */
    await p47.setViewportSize({ width: 320, height: 700 }); await p47.waitForTimeout(200);
    const desb = [];
    for (const l of ['de', 'bg']) {
      await idioma(p47, l);
      if (!(await p47.evaluate(() => TG_CUERPO.abierto()))) await suCuerpo(p47);
      for (const dep of NUEVAS) {
        await p47.selectOption('#tgc-dep-sel', dep);
        await p47.waitForFunction(t => { const x = document.querySelector('#tgc-dep-ficha .tgc-dep-t'); return x && x.textContent === t; }, G[l][dep].t, { timeout: 15000 }).catch(() => {});
        await p47.evaluate(() => document.querySelectorAll('#tgc-dep-ficha details').forEach(d => { d.open = true; })); await p47.waitForTimeout(300);
        const d = await p47.evaluate(() => {
          const c = document.getElementById('tgc-deporte'), r = c.getBoundingClientRect(), fuera = [];
          c.querySelectorAll('*').forEach(e => { const q = e.getBoundingClientRect(); if (q.width && (q.right > r.right + 1 || q.left < r.left - 1)) fuera.push(e.tagName + '.' + e.className); });
          return { ancho: document.documentElement.scrollWidth, fuera: fuera.slice(0, 3) };
        });
        if (d.ancho > 320 || d.fuera.length) desb.push(l + ' ' + dep + ': ' + JSON.stringify(d));
      }
      await p47.click('#tgc-mov-btn'); await p47.waitForTimeout(300);
      const h = await hoja47(); if (h.desborde || h.n !== 20) desb.push(l + ' hoja: ' + JSON.stringify(h));
      await p47.keyboard.press('Escape'); await p47.waitForTimeout(150);
    }
    prueba('47: a 320 px, en alemán y en búlgaro, ni el desplegable ni las cuatro fichas (abiertas) ni la hoja de 20 deportes se salen', !desb.length, desb.join(' | '));
    prueba('47: sin errores de página', e47.length === 0, e47.join(' | '));
    await c47.close();
  }

  /* ── 48. (nota 146, 20-12-2026) los cinco fallos que salieron probando la web publicada, y sus hermanos: el
        estiramiento que contaba como fuerza (y lo anotado antes de su marca), los kilómetros y el desnivel que volvían
        al vaciarlos, la ficha de la silla que decía «Fuera», lo que no vale en los campos de número de la ficha, las
        dos confirmaciones de borrado que seguían abiertas, y «Deshacer» tras «−», que perdía repeticiones y peso ── */
  {
    const fs = require('fs'), path = require('path');
    const dato = f => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', f), 'utf8'));
    const D48 = dato('ejercicios.json').ejercicios, R48 = dato('rutinas.json'), P48 = Object.fromEntries(D48.map(x => [x.id, x]));
    const SILLA = 'sentarse-levantarse-pie-adelantado', EST = 'estiramiento-cuadriceps-de-pie';
    /* (fallo 3) sin navegador: el catálogo y las rutinas */
    const sillas = D48.filter(x => x.m.includes('silla'));
    prueba('48: la ficha de «Sentarse y levantarse con un pie adelantado» es de casa (pide una silla), como todas las que piden silla',
      JSON.stringify(P48[SILLA].e) === '["casa"]' && JSON.stringify(P48[SILLA].m) === '["silla"]' && sillas.length >= 51 && sillas.every(x => JSON.stringify(x.e) === '["casa"]'),
      JSON.stringify([P48[SILLA].e, P48[SILLA].m, sillas.length, sillas.filter(x => JSON.stringify(x.e) !== '["casa"]').map(x => x.id)]));
    const usados = new Set(), sinSitio = [];
    for (const s of R48.s) for (const e of s.e) for (const id of [e[0]].concat(e[2] || [])) { usados.add(id); if (['gimnasio', 'fuera', 'calistenia'].includes(s.si) && !(P48[id] && P48[id].e.includes(s.si))) sinSitio.push(s.id + ':' + id); }
    prueba('48: en las rutinas, cada ejercicio y cada alternativa de una sesión de gimnasio, de fuera o de calistenia es de ese sitio (la de la silla ya no es alternativa en «Fuera»), y «x» tiene los ejercicios que se usan, ni uno más',
      sinSitio.length === 0 && !usados.has(SILLA) && !(SILLA in R48.x) && JSON.stringify([...usados].sort()) === JSON.stringify(Object.keys(R48.x).sort()), JSON.stringify([sinSitio.slice(0, 5), usados.size, Object.keys(R48.x).length]));

    /* en la pantalla */
    const c48 = await contexto(b), p48 = await c48.newPage(), e48 = []; vigilar(p48, e48);
    await abrirApp(p48); await abrirPerfilCuerpo(p48); await suCuerpo(p48); await vacio(p48);
    await p48.click('#tgc-modo-m'); await p48.waitForTimeout(150);
    const hoy48 = await p48.evaluate(() => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); });
    const metas = () => p48.evaluate(() => ({ dias: document.getElementById('tgc-st-dias').textContent, grupos: (document.querySelector('#tgc-meta-grupos .tgc-meta-n b') || {}).textContent,
      rayos: [...document.querySelectorAll('#tgc-cielo .tgc-rayo')].map(r => r.getAttribute('opacity') === '1' ? 1 : 0).join(''), dia: document.getElementById('tgc-dia-txt').textContent,
      deDia: document.getElementById('tgc-dia-grupos').textContent, pista: !document.getElementById('tgc-pista').hidden, plan: document.getElementById('tgc-plan-resumen').textContent }));
    const filas = () => p48.evaluate(() => TG_CUERPO.estado().series.map(x => { const y = Object.assign({}, x); delete y.t; return JSON.stringify(y); }));
    const aviso = () => p48.evaluate(() => document.getElementById('tgc-toast').classList.contains('show') ? document.getElementById('tgc-toast-txt').textContent : '');
    const visto = id => p48.evaluate(i => { const n = document.getElementById(i); return !!(n && !n.hidden && n.getClientRects().length); }, id);
    const hojaAbierta = () => p48.evaluate(() => !document.getElementById('tgc-hoja').hidden);
    const conLista = () => p48.waitForFunction(() => !document.getElementById('tgc-hoja').hidden && document.querySelectorAll('#tgc-ej-lista > li').length > 0, null, { timeout: 15000 });
    const ficha = async (g, busca, id) => {
      if (!(await hojaAbierta())) await p48.click('#tgc-grupos button[data-g="' + g + '"]');
      await conLista();
      await p48.click('#tgc-ej-ent [data-v="todos"]'); await p48.fill('#tgc-ej-buscar', busca); await p48.waitForTimeout(250);
      await p48.click('#tgc-ej-lista [data-id="' + id + '"]'); await p48.waitForTimeout(350);
    };
    const cerrarHojas = async () => { for (let i = 0; i < 3 && await hojaAbierta(); i++) { await p48.keyboard.press('Escape'); await p48.waitForTimeout(300); } };
    /* como lo escribe una persona: los campos de número no dejan a fill() poner «1e» */
    const escribir = async (sel, txt) => { await p48.click(sel); await p48.keyboard.press('Control+A'); await p48.keyboard.press('Delete'); if (txt) await p48.keyboard.type(txt); };
    const poner = async s => { await p48.evaluate(s => { localStorage.setItem('tenerife.cuerpo', JSON.stringify(s)); TG_CUERPO.abrir(); }, s); await p48.waitForTimeout(250); };

    /* (fallo 1) un estiramiento, anotado desde su ficha, sin nada más */
    const m0 = await metas();
    await ficha('cuadriceps', 'estiramiento de cuadriceps de pie', EST);
    const chipsEst = await p48.evaluate(() => [...document.querySelectorAll('#tgc-ej-chips li')].map(x => x.textContent).join(' · '));
    await escribir('#tgc-ej-n', '1'); await p48.click('#tgc-ej-guardar'); await p48.waitForTimeout(450);
    const fEst = await filas(), hEst = await p48.evaluate(() => ({ series: document.getElementById('tgc-h-series').textContent, dias: document.getElementById('tgc-h-dias').textContent,
      menos: document.getElementById('tgc-menos').disabled, hist: [...document.querySelectorAll('#tgc-hist .tgc-hist-fila .tgc-hist-n')].map(x => x.textContent) }));
    await cerrarHojas();
    const m1 = await metas(), sello1 = await p48.evaluate(() => !!TG_CUERPO.estado().sellos.primer);
    prueba('48: un estiramiento anotado desde su ficha se guarda con su marca (est: 1) y no es fuerza: «Días con fuerza» y «Grupos trabajados» siguen en 0, su grupo sigue con 0 series y 0/7 días, y «−» no tiene nada que quitar',
      /Estiramiento/.test(chipsEst) && fEst.length === 1 && /"g":"cuadriceps","n":1,"e":"estiramiento-cuadriceps-de-pie","est":1/.test(fEst[0]) && m0.dias === '0' && m1.dias === '0' && m1.grupos === '0' && hEst.series === '0' && hEst.dias === '0/7' && hEst.menos === true,
      JSON.stringify([chipsEst, fEst, m1.dias, m1.grupos, hEst]));
    prueba('48: …y se ve: en «Lo último anotado», «Estiramiento: 1 serie» con su nombre; en el día, «Estiramientos» y «Estiramientos: Cuádriceps» (ya no «1 serie»); su rayo, encendido, y el primer paso, sellado',
      hEst.hist.length === 1 && hEst.hist[0].startsWith('Estiramiento: 1 serie') && /Estiramiento de cuádriceps de pie/.test(hEst.hist[0]) && /: Estiramientos$/.test(m1.dia) && m1.deDia === 'Estiramientos: Cuádriceps' && m0.rayos === '0000000' && m1.rayos === '0000001' && sello1,
      JSON.stringify([hEst.hist, m1.dia, m1.deDia, m0.rayos, m1.rayos, sello1]));
    prueba('48: …y solo con un estiramiento, «¿Qué entreno hoy?» dice lo mismo que sin nada anotado, y la pista del primer paso sigue a la vista',
      m0.plan.length > 10 && m1.plan === m0.plan && m0.pista === true && m1.pista === true, JSON.stringify([m0.plan, m1.plan, m0.pista, m1.pista]));
    await ficha('pecho', 'flexion de brazos', 'flexion');
    await escribir('#tgc-ej-n', '2'); await escribir('#tgc-ej-reps', ''); await p48.click('#tgc-ej-guardar'); await p48.waitForTimeout(450); await cerrarHojas();
    const m2 = await metas();
    prueba('48: …y la fuerza del mismo día sí cuenta: 1 día con fuerza, 1 grupo trabajado, «2 series · Estiramientos» en el día y «Pecho · Estiramientos: Cuádriceps» debajo',
      m2.dias === '1' && m2.grupos === '1' && /: 2 series · Estiramientos$/.test(m2.dia) && m2.deDia === 'Pecho · Estiramientos: Cuádriceps', JSON.stringify(m2));

    /* «−» quita fuerza, no estiramientos; y «Deshacer» devuelve la anotación entera */
    await poner({ v: 1, estRev: 1, series: [{ d: hoy48, g: 'cuadriceps', n: 1, t: 1000, e: 'sentadilla', r: 12, kg: 40 }, { d: hoy48, g: 'cuadriceps', n: 2, t: 2000, e: EST, est: 1 }] });
    await p48.click('#tgc-grupos button[data-g="cuadriceps"]'); await conLista(); await p48.waitForTimeout(200);
    const antesMenos = await p48.evaluate(() => ({ series: document.getElementById('tgc-h-series').textContent, menos: document.getElementById('tgc-menos').disabled }));
    await p48.click('#tgc-menos'); await p48.waitForTimeout(300);
    const trasMenos = await filas();
    await p48.click('#tgc-toast-btn'); await p48.waitForTimeout(300);
    const trasDeshacer = await filas();
    await cerrarHojas();
    prueba('48: «−» quita la serie de fuerza y deja el estiramiento (aunque se anotara después), y «Deshacer» la devuelve entera, con sus repeticiones y su peso (antes volvía sin ellos)',
      antesMenos.series === '1' && antesMenos.menos === false && trasMenos.length === 1 && /"est":1/.test(trasMenos[0]) && trasDeshacer.length === 2 &&
      trasDeshacer.some(x => /"e":"sentadilla"/.test(x) && /"r":12/.test(x) && /"kg":40/.test(x)) && trasDeshacer.some(x => /"est":1/.test(x)), JSON.stringify([antesMenos, trasMenos, trasDeshacer]));

    /* «Su fuerza»: la flexión con sus repeticiones, y no el estiramiento */
    await p48.evaluate(s => { localStorage.setItem('tenerife.cuerpo', JSON.stringify(s)); TG_CUERPO.abrir({ modo: 'evolucion' }); },
      { v: 1, estRev: 1, series: [{ d: hoy48, g: 'cuadriceps', n: 2, t: 1000, e: EST, est: 1, r: 30 }, { d: hoy48, g: 'pecho', n: 3, t: 2000, e: 'flexion', r: 10 }] });
    await p48.waitForFunction(() => document.querySelectorAll('#tgc-fuerza-lista > li').length > 0, null, { timeout: 15000 }).catch(() => {});
    await p48.waitForTimeout(300);
    const fz = await p48.evaluate(() => ({ modo: document.getElementById('tgc-modo-e').getAttribute('aria-pressed'), l: [...document.querySelectorAll('#tgc-fuerza-lista > li')].map(x => x.textContent) }));
    prueba('48: en «Su fuerza» sale la flexión con sus repeticiones, y no el estiramiento', fz.modo === 'true' && fz.l.length === 1 && /Flexión de brazos/.test(fz.l[0]), JSON.stringify(fz).slice(0, 300));
    await p48.click('#tgc-modo-m'); await p48.waitForTimeout(250);

    /* (fallo 2) los kilómetros y el desnivel, vaciados */
    await vacio(p48);
    const mov48 = () => p48.evaluate(() => ({ km: document.getElementById('tgc-mov-km').value, des: document.getElementById('tgc-mov-des').value, boton: document.getElementById('tgc-mov-guardar-txt').textContent, menos: document.getElementById('tgc-mov-km-menos').disabled }));
    await p48.click('#tgc-mov-btn'); await p48.waitForTimeout(350);
    await p48.click('#tgc-mov-tipos .tgc-tipo[data-tipo="caminar"]'); await p48.waitForTimeout(150);
    await p48.fill('#tgc-mov-min', '10'); await p48.dispatchEvent('#tgc-mov-min', 'change'); await p48.waitForTimeout(80);
    const k0 = await mov48();
    await p48.click('#tgc-mov-km'); await p48.fill('#tgc-mov-km', ''); await p48.waitForTimeout(80);
    const k1 = await mov48();
    await p48.click('#tgc-mov-min'); await p48.waitForTimeout(150);
    const k2 = await mov48();
    await p48.click('#tgc-mov-guardar'); await p48.waitForTimeout(600);
    const k3 = await p48.evaluate(() => ({ mov: TG_CUERPO.estado().mov.map(x => [x.tipo, x.min, x.km].join()), isla: document.getElementById('tgc-isla-km').textContent }));
    prueba('48: «Anotar movimiento → Caminar», 10 minutos y los kilómetros vaciados: el botón dice «Anotar 10 min», el campo se queda en 0 (ya no vuelven los 2,5 km) y se guardan 10 minutos sin distancia, que no suman al GR 131',
      k0.km === '2,5' && k0.boton === 'Anotar 10 min y 2,5 km' && k1.km === '' && k1.boton === 'Anotar 10 min' && k2.km === '0' && k2.boton === 'Anotar 10 min' && k2.menos === true && JSON.stringify(k3.mov) === '["caminar,10,0"]' && k3.isla === '0',
      JSON.stringify([k0, k1, k2, k3]));
    await p48.click('#tgc-mov-btn'); await p48.waitForTimeout(350);
    await p48.click('#tgc-mov-tipos .tgc-tipo[data-tipo="nadar"]'); await p48.waitForTimeout(150);
    await p48.fill('#tgc-mov-km', '500'); await p48.dispatchEvent('#tgc-mov-km', 'change'); await p48.waitForTimeout(80);
    const n0 = (await mov48()).km;
    await p48.click('#tgc-mov-km'); await p48.fill('#tgc-mov-km', ''); await p48.click('#tgc-mov-min'); await p48.waitForTimeout(150);
    const n1 = (await mov48()).km;
    await p48.click('#tgc-mov-tipos .tgc-tipo[data-tipo="senderismo"]'); await p48.waitForTimeout(150);
    await p48.fill('#tgc-mov-des', '300'); await p48.dispatchEvent('#tgc-mov-des', 'change'); await p48.waitForTimeout(80);
    const d0 = (await mov48()).des;
    await p48.click('#tgc-mov-des'); await p48.fill('#tgc-mov-des', ''); await p48.click('#tgc-mov-min'); await p48.waitForTimeout(150);
    const d1 = (await mov48()).des, s0 = (await mov48()).km;
    await p48.click('#tgc-mov-km'); await p48.fill('#tgc-mov-km', 'abc'); await p48.click('#tgc-mov-min'); await p48.waitForTimeout(150);
    const s1 = (await mov48()).km;
    await p48.click('#tgc-mov-guardar'); await p48.waitForTimeout(600);
    const sen = await p48.evaluate(() => { const x = TG_CUERPO.estado().mov.slice(-1)[0]; return [x.tipo, x.km, 'des' in x].join(); });
    prueba('48: …lo mismo a nado (500 metros escritos y vaciados: 0) y con el desnivel del senderismo (300 escritos y vaciado: 0, y se guarda sin desnivel; antes volvían los 300); las letras siguen dejando lo de antes',
      n0 === '500' && n1 === '0' && d0 === '300' && d1 === '0' && s0 !== '0' && s1 === s0 && sen === 'senderismo,' + s0.replace(',', '.') + ',false', JSON.stringify([n0, n1, d0, d1, s0, s1, sen]));

    /* (fallo 4) lo que no vale en los campos de número de la ficha */
    await vacio(p48);
    const AV = 'Revise las repeticiones (un número entero de 1 a 200) y el peso en kilos (por ejemplo, 12,5).', reps = {};
    for (const txt of ['1e', 'e', '', '12']) {
      await ficha('pecho', 'flexion de brazos', 'flexion');
      await escribir('#tgc-ej-reps', txt);
      await p48.click('#tgc-ej-guardar'); await p48.waitForTimeout(450);
      const f = await filas();
      reps[txt || 'vacio'] = { n: f.length, aviso: await aviso(), mal: await p48.evaluate(() => document.getElementById('tgc-ej-reps').getAttribute('aria-invalid')), ult: f.slice(-1)[0] || '' };
      await cerrarHojas();
    }
    prueba('48: en la ficha, «1e» o «e» en Repeticiones no guardan nada y lo dicen (antes se guardaban las series sin repeticiones y sin aviso); el campo vacío sigue valiendo y 12 se guarda como 3 × 12',
      reps['1e'].n === 0 && reps['1e'].aviso === AV && reps['1e'].mal === 'true' && reps.e.n === 0 && reps.e.aviso === AV && reps.e.mal === 'true' &&
      reps.vacio.n === 1 && !/"r":/.test(reps.vacio.ult) && reps.vacio.mal === null && reps['12'].n === 2 && /"n":3,"e":"flexion","r":12/.test(reps['12'].ult), JSON.stringify(reps));
    await ficha('pecho', 'flexion de brazos', 'flexion');
    const nDe = async txt => { await escribir('#tgc-ej-n', txt); await p48.click('#tgc-ej-reps'); await p48.waitForTimeout(150); return p48.evaluate(() => document.getElementById('tgc-ej-n').value); };
    const nIni = await p48.evaluate(() => document.getElementById('tgc-ej-n').value), nLetras = await nDe('e'), nMixto = await nDe('1e'), nVacio = await nDe(''), nCinco = await nDe('5');
    await cerrarHojas();
    prueba('48: …y en «¿Cuántas series?», letras o el campo vacío dejan lo que había (antes saltaba a 1 y se guardaba 1 serie), y un número se toma',
      nIni === '3' && nLetras === '3' && nMixto === '3' && nVacio === '3' && nCinco === '5', JSON.stringify([nIni, nLetras, nMixto, nVacio, nCinco]));

    /* (fallo 5) las confirmaciones de borrado no sobreviven a un cambio de pestaña ni a cerrar la pantalla */
    await vacio(p48);
    await p48.click('#tgc-modo-c'); await p48.waitForTimeout(300);
    await p48.click('#tgc-com-empezar'); await p48.waitForTimeout(250);
    await p48.click('#tgc-com-dia button[data-d="1"]:not([disabled])'); await p48.waitForTimeout(200);
    const com0 = await p48.evaluate(() => JSON.stringify(TG_CUERPO.estado().comida.d)), vueltas = [];
    for (const l of ['m', 'a', 'e', 'p']) {
      await p48.click('#tgc-com-borrar'); await p48.waitForTimeout(150);
      const pedida = await visto('tgc-com-borrar-si');
      await p48.click('#tgc-modo-' + l); await p48.waitForTimeout(300);
      const llego = await p48.evaluate(l => document.getElementById('tgc-modo-' + l).getAttribute('aria-pressed') === 'true', l);
      await p48.click('#tgc-modo-c'); await p48.waitForTimeout(300);
      vueltas.push(l + (pedida && llego ? '' : '?') + ((await visto('tgc-com-borrar-si')) ? ':sigue' : '') + ((await visto('tgc-com-borrar')) ? '' : ':sin botón'));
    }
    await p48.click('#tgc-com-borrar'); await p48.waitForTimeout(150);
    await p48.click('#tgc-back'); await p48.waitForFunction(() => !TG_CUERPO.abierto(), null, { timeout: 8000 }); await p48.waitForTimeout(250);
    await suCuerpo(p48); await p48.click('#tgc-modo-c'); await p48.waitForTimeout(300);
    const comCerrar = await visto('tgc-com-borrar-si'), com1 = await p48.evaluate(() => JSON.stringify(TG_CUERPO.estado().comida.d));
    prueba('48: en «Comida», la confirmación de «Borrar lo anotado» se cancela al salir a otra pestaña (las cuatro) y al cerrar la pantalla: al volver hay que pedirla otra vez, y las raciones siguen',
      vueltas.join() === 'm,a,e,p' && comCerrar === false && com0 === com1 && com0.length > 2, JSON.stringify([vueltas, comCerrar, com0, com1]));
    await p48.click('#tgc-com-borrar'); await p48.waitForTimeout(150); await p48.click('#tgc-com-borrar-si'); await p48.waitForTimeout(300);
    prueba('48: …y pedida y confirmada, borra lo anotado', (await p48.evaluate(() => JSON.stringify(TG_CUERPO.estado().comida.d))) === '{}' && !(await visto('tgc-com-borrar-si')), '');
    await p48.click('#tgc-modo-m'); await p48.waitForTimeout(300);
    await poner({ v: 1, estRev: 1, series: [{ d: hoy48, g: 'pecho', n: 2, t: 5 }] });
    const pedirBorrar = async () => { await p48.evaluate(() => document.getElementById('tgc-borrar').scrollIntoView({ block: 'center' })); await p48.click('#tgc-borrar'); await p48.waitForTimeout(150); };
    await pedirBorrar(); const b0 = await visto('tgc-borrar-si');
    await p48.click('#tgc-modo-e'); await p48.waitForTimeout(300); const b1 = await visto('tgc-borrar-si'), b1b = await visto('tgc-borrar');
    await p48.click('#tgc-modo-m'); await p48.waitForTimeout(300);
    await pedirBorrar();
    await p48.click('#tgc-back'); await p48.waitForFunction(() => !TG_CUERPO.abierto(), null, { timeout: 8000 }); await p48.waitForTimeout(250);
    await suCuerpo(p48);
    const b2 = await visto('tgc-borrar-si'), b2n = await p48.evaluate(() => TG_CUERPO.estado().series.length);
    await pedirBorrar(); await p48.click('#tgc-borrar-si'); await p48.waitForTimeout(300);
    const b3 = await p48.evaluate(() => TG_CUERPO.estado().series.length);
    prueba('48: …y la de «Borrar los datos», al pie: también se cancela al cambiar de pestaña y al cerrar la pantalla (los datos siguen); pedida y confirmada, borra',
      b0 === true && b1 === false && b1b === true && b2 === false && b2n === 1 && b3 === 0, JSON.stringify([b0, b1, b1b, b2, b2n, b3]));

    /* (fallo 3) en la app: la ficha de la silla, su lista y su vídeo */
    await poner({ v: 1, series: [], material: ['silla'], matRev: 1 });
    await p48.click('#tgc-grupos button[data-g="cuadriceps"]'); await conLista();
    const ids48 = () => p48.evaluate(() => [...document.querySelectorAll('#tgc-ej-lista .tgc-ej-fila')].map(x => x.dataset.id));
    await p48.fill('#tgc-ej-buscar', ''); await p48.click('#tgc-ej-ent [data-v="fuera"]'); await p48.waitForTimeout(250);
    const enFuera = (await ids48()).includes(SILLA);
    await p48.click('#tgc-ej-ent [data-v="casa"]'); await p48.waitForTimeout(250);
    const enCasa = (await ids48()).includes(SILLA);
    await p48.click('#tgc-ej-lista [data-id="' + SILLA + '"]'); await p48.waitForTimeout(400);
    const chipsSilla = await p48.evaluate(() => [...document.querySelectorAll('#tgc-ej-chips li')].map(x => x.textContent).join(' · '));
    await p48.waitForFunction(() => document.querySelectorAll('#tgc-ej-video .tgv-etiquetas span').length > 0, null, { timeout: 20000 }).catch(() => {});
    const etqVideo = await p48.evaluate(() => [...document.querySelectorAll('#tgc-ej-video .tgv-etiquetas span')].map(x => x.textContent).join(' · '));
    await p48.keyboard.press('Escape'); await p48.waitForTimeout(350);
    await p48.click('#tgc-ej-ent [data-v="todos"]'); await cerrarHojas();
    prueba('48: en la app, «Sentarse y levantarse con un pie adelantado» sale en «En casa» (con la silla marcada) y no en «Fuera», y su ficha y su vídeo dicen «En casa · Intermedio · Silla»',
      enCasa && !enFuera && chipsSilla === 'En casa · Intermedio · Silla' && etqVideo === 'En casa · Intermedio · Silla', JSON.stringify([enCasa, enFuera, chipsSilla, etqVideo]));
    prueba('48: sin errores de página', e48.length === 0, e48.join(' | '));
    await c48.close();

    /* (fallo 1) lo anotado ANTES de la marca: se repasa una vez con el catálogo, en cuanto la pantalla se abre */
    const c48b = await contexto(b), p48b = await c48b.newPage(), e48b = [], pedidos = []; vigilar(p48b, e48b);
    let cortar48 = true;
    p48b.on('request', r => { if (/\/datos\/cuerpo\/ejercicios\.json/.test(r.url())) pedidos.push(r.url()); });
    await p48b.route('**/datos/cuerpo/ejercicios.json', r => cortar48 ? r.abort() : r.continue());
    await abrirApp(p48b); await abrirPerfilCuerpo(p48b); await suCuerpo(p48b);
    const mira = () => p48b.evaluate(() => { const s = TG_CUERPO.estado(), g = JSON.parse(localStorage.getItem('tenerife.cuerpo') || '{}'); return { rev: s.estRev, marcadas: s.series.filter(x => x.est).map(x => x.e).join(),
      guardado: [g.estRev === 1 ? 1 : 0, (g.series || []).filter(x => x.est).map(x => x.e).join()].join('|'), dias: document.getElementById('tgc-st-dias').textContent,
      grupos: (document.querySelector('#tgc-meta-grupos .tgc-meta-n b') || {}).textContent, dia: document.getElementById('tgc-dia-txt').textContent }; });
    const viejo = { v: 1, series: [{ d: hoy48, g: 'cuadriceps', n: 2, t: 1000, e: EST }, { d: hoy48, g: 'pecho', n: 3, t: 2000, e: 'flexion', r: 10 }, { d: hoy48, g: 'dorsal', n: 1, t: 3000 }] };
    await p48b.evaluate(s => { localStorage.setItem('tenerife.cuerpo', JSON.stringify(s)); TG_CUERPO.abrir(); }, viejo); await p48b.waitForTimeout(900);
    const sinRed = await mira(), ped1 = pedidos.length;
    cortar48 = false;
    await p48b.evaluate(() => TG_CUERPO.abrir());
    await p48b.waitForFunction(() => TG_CUERPO.estado().estRev === 1, null, { timeout: 15000 }).catch(() => {});
    await p48b.waitForTimeout(300);
    const conRed = await mira(), ped2 = pedidos.length;
    await p48b.evaluate(() => TG_CUERPO.abrir()); await p48b.waitForTimeout(500);
    const ped3 = pedidos.length;
    prueba('48: lo anotado antes de la marca: sin red no se toca nada (y sin errores); con red se repasa con el catálogo, el estiramiento queda marcado y guardado, y la semana, bien (1 día con fuerza, 2 grupos, «4 series · Estiramientos»); y no se vuelve a pedir',
      sinRed.rev === 0 && sinRed.marcadas === '' && sinRed.grupos === '3' && ped1 === 1 && conRed.rev === 1 && conRed.marcadas === EST && conRed.guardado === '1|' + EST && conRed.dias === '1' && conRed.grupos === '2' &&
      /: 4 series · Estiramientos$/.test(conRed.dia) && ped2 === 2 && ped3 === 2, JSON.stringify([sinRed, ped1, conRed, ped2, ped3]));
    await p48b.evaluate(s => { localStorage.setItem('tenerife.cuerpo', JSON.stringify(s)); TG_CUERPO.abrir(); }, { v: 1, series: [{ d: hoy48, g: 'dorsal', n: 1, t: 3000 }] }); await p48b.waitForTimeout(600);
    const sinFicha = await mira();
    prueba('48: …sin anotaciones de ficha, el repaso ni pide el catálogo ni lo da por hecho en lo guardado', pedidos.length === 2 && sinFicha.guardado === '0|', JSON.stringify([pedidos.length, sinFicha]));
    await p48b.evaluate(s => { localStorage.setItem('tenerife.cuerpo', JSON.stringify(s)); TG_CUERPO.abrir(); },
      { v: 1, estRev: 1, series: [{ d: hoy48, g: 'dorsal', n: 1, t: 1, est: 1 }, { d: hoy48, g: 'pecho', n: 1, t: 2, e: 'flexion', est: true }, { d: hoy48, g: 'core', n: 1, t: 3, e: 'plancha', est: 1 }] });
    await p48b.waitForTimeout(300);
    const marcas = await p48b.evaluate(() => TG_CUERPO.estado().series.map(x => x.est || 0).join());
    prueba('48: …y al leer lo guardado, la marca solo vale con su ejercicio y con el valor 1', marcas === '0,0,1', marcas);
    prueba('48: sin errores de página (lo anotado antes)', e48b.length === 0, e48b.join(' | '));
    await c48b.close();
  }

  /* ── 49. (nota 148, 21-12-2026) lo que la nota 146 dejó «visto y no tocado» y Jérôme mandó arreglar: la frase del asistente
        sobre las series anotadas desde una ficha (las de un estiramiento ya no suman), en los once idiomas y con su fuente
        rumana, y las tres fichas de toalla que decían solo «Fuera» y salen en «En casa» ── */
  {
    const fs = require('fs'), path = require('path');
    const json49 = f => JSON.parse(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'));
    const D49 = json49('datos/cuerpo/ejercicios.json').ejercicios, P49 = Object.fromEntries(D49.map(x => [x.id, x]));
    const TOALLA = ['cuadriceps-isometrico-toalla', 'curl-isquios-toalla', 'estiramiento-pantorrilla-toalla'], DE_CASA = ['botella', 'silla', 'toalla', 'mochila', 'mesa', 'cubo'];
    const soloCasa = D49.filter(x => x.m.some(m => DE_CASA.includes(m)) && x.m.every(m => DE_CASA.includes(m) || m === 'ninguno' || m === 'pared'));
    prueba('49: las tres fichas de toalla que decían solo «Fuera» son de casa y de fuera, como las demás de los dos sitios; y ninguna ficha que solo pide cosas de casa (botella, silla, toalla, mochila, mesa o cubo) se queda sin «casa»',
      TOALLA.every(id => JSON.stringify(P49[id].e) === '["casa","fuera"]') && soloCasa.length >= 167 && soloCasa.every(x => x.e.includes('casa')),
      JSON.stringify([TOALLA.map(id => P49[id].e), soloCasa.length, soloCasa.filter(x => !x.e.includes('casa')).map(x => x.id)]));

    /* el asistente, sin navegador: el tercer párrafo de «¿Qué cuenta como una serie en la app?», en los once idiomas */
    const L49 = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'], SERIE = 'que-cuenta-como-serie';
    const EST49 = { es: /estiramiento/, en: /stretch/, fr: /étirement/, de: /Dehnübung/, it: /allungamento/, nl: /rekoefening/, zh: /拉伸/, zht: /伸展/, bg: /разтягане/, pl: /rozciągania/, ro: /întinderi/ };
    const FUE49 = { es: /entrenamiento de fuerza/, en: /strength training/, fr: /renforcement musculaire/, de: /Krafttraining/, it: /allenamento di forza/, nl: /krachttraining/,
      zh: /力量训练/, zht: /肌力訓練/, bg: /силова тренировка/, pl: /trening siłowy/, ro: /antrenament de forță/ };
    const malAsis = [], p2 = {};
    for (const l of L49) {
      const r = json49('datos/cuerpo/asistente-' + l + '.json').respuestas.find(x => x.id === SERIE), p = (r && r.r && r.r.p) || [];
      p2[l] = p[2] || '';
      const frases = p2[l].split(/[.。]\s*/).filter(Boolean);       /* la frase de la ficha y, detrás, la del estiramiento */
      if (p.length !== 4 || frases.length !== 2 || EST49[l].test(frases[0]) || !EST49[l].test(frases[1]) || !FUE49[l].test(frases[1])) malAsis.push(l + ': ' + p2[l].slice(0, 140));
    }
    prueba('49: el asistente, en «¿Qué cuenta como una serie en la app?», dice en los once idiomas que las series de un estiramiento se anotan aparte y no cuentan como entrenamiento de fuerza: detrás de la frase de la ficha, en su mismo párrafo y sin mover los demás',
      !malAsis.length, malAsis.join(' | '));
    const roF = json49('idiomas/ro-fuente/asistente-2.json').respuestas.find(x => x.id === SERIE);
    prueba('49: la fuente rumana va anclada a ese castellano: traduce el párrafo de hoy, y su rumano es el del fichero',
      !!roF && roF.es.r.p[2] === p2.es && roF.ro.r.p[2] === p2.ro, JSON.stringify(roF && [roF.es.r.p[2], roF.ro.r.p[2]]).slice(0, 300));

    /* en la pantalla */
    const c49 = await contexto(b), p49 = await c49.newPage(), e49 = []; vigilar(p49, e49);
    await abrirApp(p49); await abrirPerfilCuerpo(p49); await suCuerpo(p49); await vacio(p49);
    await p49.click('#tgc-modo-m'); await p49.waitForTimeout(150);
    await p49.click('#tgc-grupos button[data-g="isquios"]');
    await p49.waitForFunction(() => !document.getElementById('tgc-hoja').hidden && document.querySelectorAll('#tgc-ej-lista > li').length > 0, null, { timeout: 15000 });
    const ids49 = () => p49.evaluate(() => [...document.querySelectorAll('#tgc-ej-lista .tgc-ej-fila')].map(x => x.dataset.id));
    await p49.fill('#tgc-ej-buscar', ''); await p49.click('#tgc-ej-ent [data-v="fuera"]'); await p49.waitForTimeout(250);
    const tFuera = (await ids49()).includes('curl-isquios-toalla');
    await p49.click('#tgc-ej-ent [data-v="casa"]'); await p49.waitForTimeout(250);
    const tCasa = (await ids49()).includes('curl-isquios-toalla');
    await p49.click('#tgc-ej-lista [data-id="curl-isquios-toalla"]'); await p49.waitForTimeout(400);
    const chipsT = await p49.evaluate(() => [...document.querySelectorAll('#tgc-ej-chips li')].map(x => x.textContent).join(' · '));
    await p49.waitForFunction(() => document.querySelectorAll('#tgc-ej-video .tgv-etiquetas span').length > 0, null, { timeout: 20000 }).catch(() => {});
    const etqT = await p49.evaluate(() => [...document.querySelectorAll('#tgc-ej-video .tgv-etiquetas span')].map(x => x.textContent).join(' · '));
    await p49.keyboard.press('Escape'); await p49.waitForTimeout(350);
    await p49.click('#tgc-ej-ent [data-v="todos"]');
    for (let i = 0; i < 3 && await p49.evaluate(() => !document.getElementById('tgc-hoja').hidden); i++) { await p49.keyboard.press('Escape'); await p49.waitForTimeout(300); }
    prueba('49: en la app, «Curl de isquios deslizando los talones» sale en «Fuera» y en «En casa» (la toalla va marcada de entrada), su ficha dice «En casa · Fuera · Intermedio · Toalla» y su vídeo, «En casa · Intermedio · Toalla»',
      tFuera && tCasa && chipsT === 'En casa · Fuera · Intermedio · Toalla' && etqT === 'En casa · Intermedio · Toalla', JSON.stringify([tFuera, tCasa, chipsT, etqT]));
    await p49.click('#tgc-modo-p'); await p49.waitForTimeout(300);
    await p49.fill('#tgc-preg', '¿Qué cuenta como una serie en la app?'); await p49.click('#tgc-preg-enviar');
    await p49.waitForFunction(() => document.querySelectorAll('#tgc-charla .tgc-turno:last-child .tgc-resp-p li').length >= 4, null, { timeout: 15000 }).catch(() => {});
    const resp49 = await p49.evaluate(() => [...document.querySelectorAll('#tgc-charla .tgc-turno:last-child .tgc-resp-p li')].map(x => x.textContent));
    prueba('49: y en «Preguntar», «¿Qué cuenta como una serie en la app?» lo dice en su tercer punto', resp49.length === 4 && resp49[2] === p2.es && EST49.es.test(resp49[2]), JSON.stringify(resp49).slice(0, 400));
    prueba('49: sin errores de página', e49.length === 0, e49.join(' | '));
    await c49.close();
  }

  // 50. (26-12-2026, nota 168; Jerome: «Aqui el modo cuerpo , mira los errores […] Y mira los errores en las vídeos») BUSCAR EN TODOS los
  //     ejercicios, desde los grupos: por el nombre, el músculo o el material, sin acentos; el atajo junto a la figura. LOS FILTROS dicen lo que
  //     dejan fuera, y se quitan de un toque. EL AVISO DE DATOS de «Evolución» no se contradice con el de su tarjeta. LA PISTA no tapa la cabeza.
  //     Y EL VÍDEO EN PAUSA: el paso se lee entero, el dibujo es el suyo, «Girar» gira, la barra lleva a Jérôme por el movimiento con el dedo y
  //     con el teclado, la lupa acerca, al reanudar empieza el paso; se para al bloquear el móvil; y el botón grande no tapa la cara ni el nombre.
  {
    const c50 = await contexto(b, { contexto: { hasTouch: true, isMobile: true } }), p50 = await c50.newPage(), e50 = []; vigilar(p50, e50);
    const dedo50 = await c50.newCDPSession(p50), toca50 = (tipo, x, y) => dedo50.send('Input.dispatchTouchEvent', { type: tipo, touchPoints: tipo === 'touchEnd' ? [] : [{ x, y, id: 1 }] });
    await abrirApp(p50); await abrirPerfilCuerpo(p50); await suCuerpo(p50); await vacio(p50);
    const TOD50 = require('../datos/cuerpo/ejercicios.json').ejercicios, ES50 = require('../datos/cuerpo/ejercicios-es.json'), nom50 = id => ES50[id][0], sin50 = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const busca50 = async q => { await p50.fill('#tgc-todo-buscar', q); await p50.waitForFunction(() => !/…$/.test(document.getElementById('tgc-todo-estado').textContent) || !document.getElementById('tgc-todo-buscar').value, null, { timeout: 15000 }); await p50.waitForTimeout(80);
      return p50.evaluate(() => ({ est: document.getElementById('tgc-todo-estado').textContent, ids: [...document.querySelectorAll('#tgc-todo-lista .tgc-ej-fila')].map(x => x.dataset.id), mas: (document.querySelector('#tgc-todo-lista > li.tgc-ayuda') || {}).textContent || '', grupos: !document.getElementById('tgc-lista').hidden, gs: document.getElementById('tgc-lista').hidden ? '' : [...document.querySelectorAll('#tgc-lista li:not([hidden]) [data-g]')].map(x => x.dataset.g).join(), total: (/\d+/.exec(document.getElementById('tgc-todo-estado').textContent) || [0])[0], meta: (document.querySelector('#tgc-todo-lista .tgc-ej-grupo') || {}).textContent })); };

    /* el atajo junto a la figura: los grupos, con su título debajo de la cabecera, no tapado */
    await p50.click('#tgc-ir-grupos'); await p50.waitForTimeout(1500);
    const at = await p50.evaluate(() => { const t = document.getElementById('tgc-grupos-tit').getBoundingClientRect(), c = document.getElementById('tgc-top').getBoundingClientRect(), q = document.getElementById('tgc-todo-buscar').getBoundingClientRect(); return { hueco: Math.round(t.top - c.bottom), ve: q.bottom < innerHeight, foco: document.activeElement.id }; });
    prueba('50: «Buscar un ejercicio o elegir un grupo», junto a la figura, baja a los grupos: su título y el buscador, a la vista debajo de la cabecera', at.hueco >= 4 && at.hueco <= 28 && at.ve && at.foco === 'tgc-grupos-tit', JSON.stringify(at));
    const b1 = await busca50('FLEXION diam'), b2 = await busca50('banda pecho'), b3 = await busca50('zzz'), b4 = await busca50('mancuernas'), b5 = await busca50('');
    const mat50 = await p50.evaluate(ms => ms.map(m => [m, tx('cuerpoMat_' + m)]), [...new Set([].concat(...TOD50.map(x => x.m)))]), gr50 = await p50.evaluate(() => Object.fromEntries([...document.querySelectorAll('#tgc-lista [data-g]')].map(e => [e.dataset.g, tx('cuerpoG_' + e.dataset.g)]))), M50 = Object.fromEntries(mat50);
    /* la cuenta, hecha aquí con los datos: todas las palabras, en el nombre, en sus grupos o en su material */
    const cuenta50 = q => TOD50.filter(x => { const t = sin50([nom50(x.id)].concat(x.g.map(g => gr50[g]), x.m.map(m => M50[m])).join(' ')); return sin50(q).split(/\s+/).every(w => t.includes(w)); }).map(x => x.id);
    prueba('50: busca en los ' + TOD50.length + ' a la vez, sin acentos ni mayúsculas, por el nombre, el músculo y el material: «FLEXION diam», ' + b1.ids.length + '; «banda pecho», ' + b2.ids.length + ' (los de la cuenta hecha con los datos), con su músculo a la vista',
      b1.ids.join() === 'flexion-diamante' && b1.est === '1 ejercicio' && b1.meta === 'Tríceps' && !b1.grupos && b2.ids.length > 1 && JSON.stringify(b2.ids.slice().sort()) === JSON.stringify(cuenta50('banda pecho').sort()), JSON.stringify([b1, b2.ids, cuenta50('banda pecho')]).slice(0, 400));
    prueba('50: sin resultados lo dice y propone cómo seguir; con muchos, los 30 primeros y cuántos quedan; y sin nada escrito, los 12 grupos',
      !b3.ids.length && /^No hay ningún ejercicio con esas palabras\./.test(b3.est) && b4.ids.length === 30 && b4.mas === 'Y ' + (cuenta50('mancuerna').length - 30) + ' más. Siga escribiendo para encontrar el suyo.' && b5.grupos && !b5.ids.length, JSON.stringify([b3.est, b4.ids.length, b4.mas, b5]).slice(0, 300));
    /* el orden: los que empiezan por lo escrito, los que lo llevan en el nombre y los demás; en cada parte, los básicos delante de sus variantes, y por orden de letras */
    const or50 = async q => { const r = (await busca50(q)).ids, w = sin50(q).split(' '), P = id => { const n = sin50(nom50(id)), en = w.every(k => n.includes(k)); return [en && n.startsWith(w[0]) ? 0 : en && (' ' + n).includes(' ' + w[0]) ? 1 : en ? 2 : 3, TOD50.find(x => x.id === id).v ? 1 : 0, n]; }, L = r.map(P); return { r, mal: L.slice(1).filter((x, i) => { const y = L[i]; return y[0] > x[0] || (y[0] === x[0] && (y[1] > x[1] || (y[1] === x[1] && y[2] > x[2]))); }).length }; };
    const o1 = await or50('flexion'), o2 = await or50('press banca'), o3 = await or50('dominada');
    prueba('50: primero lo que se busca: los que empiezan por lo escrito, y de ellos los básicos delante de sus variantes («flexión», la de brazos; «press banca», el de barra; «dominada», las dominadas)',
      o1.r[0] === 'flexion' && o2.r[0] === 'press-banca-barra' && o3.r[0] === 'dominadas' && !o1.mal && !o2.mal && !o3.mal, JSON.stringify([o1.r.slice(0, 3), o2.r.slice(0, 3), o3.r.slice(0, 3), o1.mal, o2.mal, o3.mal]));
    /* como lo escribe la gente: en plural, con su nombre de la calle, con una errata, sin el guion; y con las partes del cuerpo, las tarjetas de sus grupos encima y sus ejercicios los primeros */
    const PIERNAS50 = 'gluteos,cuadriceps,isquios,pantorrilla', calle50 = [], prim50 = ids => ids.slice(0, 10).map(id => TOD50.find(x => x.id === id).g[0]);
    for (const [l, q, primero, gs] of [['es', 'flexiones', 'flexion', ''], ['es', 'flecion', 'flexion', ''], ['es', 'Dominadas', 'dominadas', ''], ['es', 'pesas rusas', '', ''], ['es', 'piernas', '', PIERNAS50], ['es', 'gemelos', '', 'pantorrilla'], ['es', 'pec', '', 'pecho'], ['es', 'abdominales', '', 'core'],
      ['en', 'push ups', 'flexion', ''], ['en', 'pushups', 'flexion', ''], ['en', 'pull-ups', 'dominadas', ''], ['en', 'legs', '', PIERNAS50], ['fr', 'pompes', 'flexion', ''], ['fr', 'gainage', '', ''], ['fr', 'jambes', '', PIERNAS50], ['de', 'Liegestutze', 'flexion', ''], ['de', 'Klimmzüge', 'dominadas', ''], ['de', 'gesass', '', 'gluteos'], ['de', 'Beine', '', PIERNAS50],
      ['it', 'flessioni', '', ''], ['it', 'stacchi', '', ''], ['it', 'gambe', '', PIERNAS50], ['nl', 'push-ups', 'flexion', ''], ['nl', 'benen', '', PIERNAS50], ['zh', '俯卧撑', 'flexion', ''], ['zh', '腿', '', PIERNAS50], ['zht', '伏地挺身', 'flexion', ''], ['zht', '腹肌', '', 'core'], ['bg', 'клекове', '', ''], ['bg', 'крака', '', PIERNAS50], ['pl', 'pompki', 'flexion', ''], ['pl', 'lydki', '', 'pantorrilla'], ['pl', 'nogi', '', PIERNAS50], ['ro', 'flotari', 'flexion', ''], ['ro', 'picioare', '', PIERNAS50],
      ['de', 'Armen', '', 'biceps,triceps,antebrazo'], ['ro', 'pieptul', '', 'pecho'], ['bg', 'краката', '', PIERNAS50], ['bg', 'коремът', '', 'core']]) {
      if (await p50.evaluate(() => currentLang) !== l) { await p50.evaluate(l => setLang(l), l); await p50.waitForTimeout(500); }
      const r = await busca50(q); if (!r.ids.length || (primero && r.ids[0] !== primero) || r.gs !== gs || (gs && !prim50(r.ids).every(g => gs.split(',').includes(g)))) calle50.push([l, q, r.ids.length, r.ids[0], r.gs]);
    }
    const ital50 = await (async () => { await p50.evaluate(() => setLang('it')); await p50.waitForTimeout(500); return (await busca50('flessioni sulle braccia')).ids; })();
    await p50.evaluate(() => setLang('es')); await p50.waitForTimeout(500); const nada50 = await busca50('yoga'), fl50 = await busca50('flexiones'), si50 = await busca50('flexión');
    prueba('50: como lo escribe la gente, en los once idiomas: el plural («flexiones»), el artículo pegado del rumano y del búlgaro («pieptul», «краката»), el otro nombre («push-ups», «flessioni», «gainage»), sin tildes ni guion, con una errata («flecion») y las partes del cuerpo («piernas»: sus cuatro grupos encima, y sus ejercicios los primeros)',
      !calle50.length && ital50[0] === 'flexion' && fl50.total === si50.total && +fl50.total > 30 && !nada50.ids.length, JSON.stringify([calle50, ital50.slice(0, 2), fl50.total, si50.total, nada50.ids.length]));
    await busca50('diamante'); await p50.click('#tgc-todo-lista [data-id="flexion-diamante"]'); await p50.waitForTimeout(500);
    const ab = await p50.evaluate(() => [document.getElementById('tgc-ej-nom').textContent, document.getElementById('tgc-hoja').hidden]); await p50.click('#tgc-ej-volver'); await p50.waitForTimeout(400);
    const vu = await p50.evaluate(() => [document.getElementById('tgc-hoja-tit').textContent, document.querySelectorAll('#tgc-ej-lista .tgc-ej-fila').length]);
    prueba('50: tocar uno abre su ficha, y al volver, su grupo entero', ab[0] === nom50('flexion-diamante') && ab[1] === false && vu[0] === 'Tríceps' && vu[1] === TOD50.filter(x => x.g.includes('triceps')).length, JSON.stringify([ab, vu]));

    /* los filtros: lo que dejan fuera */
    await p50.click('#tgc-ej-niv [data-v="1"]'); await p50.fill('#tgc-ej-buscar', 'diamante'); await p50.waitForTimeout(150);
    const lee50 = () => p50.evaluate(() => { const $ = id => document.getElementById(id); return { est: $('tgc-ej-estado').textContent, ocu: $('tgc-ej-ocultos').hidden ? '' : $('tgc-ej-ocultos').textContent, boton: !$('tgc-ej-quitar').hidden && $('tgc-ej-quitar').textContent.trim(), n: document.querySelectorAll('#tgc-ej-lista .tgc-ej-fila').length, q: $('tgc-ej-buscar').value, niv: $('tgc-ej-niv').querySelector('[aria-pressed="true"]').dataset.v }; });
    const f1 = await lee50(); await p50.click('#tgc-ej-quitar'); await p50.waitForTimeout(150); const f2 = await lee50();
    prueba('50: en la hoja de un grupo se busca igual: «flexiones», las que se llaman «flexión»', await p50.evaluate(async () => { const q = document.getElementById('tgc-ej-buscar'), v = q.value; q.value = 'flexiones'; q.dispatchEvent(new Event('input', { bubbles: true })); const a = document.querySelectorAll('#tgc-ej-lista .tgc-ej-fila').length; q.value = 'flexion'; q.dispatchEvent(new Event('input', { bubbles: true })); const b = document.querySelectorAll('#tgc-ej-lista .tgc-ej-fila').length; q.value = v; q.dispatchEvent(new Event('input', { bubbles: true })); return a > 0 && a === b; }));
    prueba('50: con «Inicial» puesto y «diamante» escrito: no hay ninguno, pero dice que el filtro deja fuera 1 más, cuál es, y «Quitar los filtros» lo enseña sin borrar lo escrito',
      f1.n === 0 && f1.ocu === 'Estos filtros dejan fuera 1 más: Inicial.' && f1.boton === 'Quitar los filtros' && f2.n === 1 && !f2.ocu && !f2.boton && f2.q === 'diamante' && f2.niv === '0', JSON.stringify([f1, f2]));
    await p50.click('#tgc-hoja-cerrar'); await p50.waitForTimeout(400); await p50.evaluate(() => { document.getElementById('cuerpo-panel').scrollTop = 0; document.getElementById('tgc-plan-btn').click(); }); await p50.waitForTimeout(500);
    await p50.evaluate(() => document.querySelector('#tgc-plan-lista button[data-g="pecho"], #tgc-plan-lista [data-g="pecho"]').click()); await p50.waitForTimeout(600); const f3 = await lee50();
    prueba('50: desde «¿Qué entreno hoy?» sin nada anotado se llega con «Inicial» puesto, y la lista dice cuántos más hay de los otros niveles', f3.niv === '1' && f3.n === TOD50.filter(x => x.g.includes('pecho') && x.n === 1).length && f3.ocu === 'Estos filtros dejan fuera ' + TOD50.filter(x => x.g.includes('pecho') && x.n !== 1).length + ' más: Inicial.', JSON.stringify(f3));
    await p50.click('#tgc-hoja-cerrar'); await p50.waitForTimeout(400);
    /* los que pone la app, solo para esa visita; los que toca la persona, suyos: ni el plan ni el buscador se los quitan */
    const pecho50 = async () => { await p50.evaluate(() => document.querySelector('#tgc-lista button[data-g="pecho"]').click()); await p50.waitForTimeout(400); return lee50(); }, cierra50 = async () => { await p50.click('#tgc-hoja-cerrar'); await p50.waitForTimeout(400); };
    const g1 = await pecho50(); await p50.click('#tgc-ej-niv [data-v="2"]'); await p50.waitForTimeout(100); await cierra50();
    await busca50('diamante'); await p50.click('#tgc-todo-lista [data-id="flexion-diamante"]'); await p50.waitForTimeout(400); await p50.click('#tgc-ej-volver'); await p50.waitForTimeout(300); const g2 = await lee50(); await cierra50(); await busca50('');
    await p50.evaluate(() => { document.getElementById('tgc-plan-btn').click(); }); await p50.waitForTimeout(400); await p50.evaluate(() => document.querySelector('#tgc-plan-lista [data-g="pecho"]').click()); await p50.waitForTimeout(500); const g3 = await lee50(); await cierra50();
    const g4 = await pecho50(); await p50.click('#tgc-ej-quitar'); await cierra50(); const g5 = await pecho50(); await cierra50();
    const nP50 = n => TOD50.filter(x => x.g.includes('pecho') && (!n || x.n === n)).length;
    prueba('50: el «Inicial» que pone el plan no se queda puesto para los demás grupos; y el nivel que elige la persona sigue puesto después de pasar por el buscador (que enseña el grupo entero) y por el plan',
      g1.niv === '0' && g1.n === nP50(0) && !g1.ocu && g2.niv === '0' && g3.niv === '1' && g3.n === nP50(1) && g4.niv === '2' && g4.n === nP50(2) && g5.niv === '0' && g5.n === nP50(0), JSON.stringify([g1, g2, g3, g4, g5].map(x => [x.niv, x.n, x.ocu])));

    /* el aviso de datos, por pestaña; y en los once idiomas, los dos textos */
    const av = {}; for (const m of ['m', 'e', 'c', 'p', 'a']) { await p50.evaluate(m => document.getElementById('tgc-modo-' + m).click(), m); await p50.waitForTimeout(250); av[m] = await p50.evaluate(() => document.getElementById('tgc-privacidad').textContent); }
    const tx50 = await p50.evaluate(() => ['cuerpoPrivacidadEvo', 'cuerpoBuscarTodo', 'cuerpoBuscarTodoPh', 'cuerpoBuscarNada', 'cuerpoBuscarMas', 'cuerpoIrGrupos', 'cuerpoEjOcultos', 'cuerpoEjQuitar'].map(k => [k, Object.keys(UI_TX[k] || {}).length, new Set(Object.values(UI_TX[k] || {})).size]));
    prueba('50: el aviso del pie: en «Evolución» dice que el peso y los datos del perfil van a la cuenta si se activa, como su tarjeta; en las demás, que todo se queda en el dispositivo; y los textos nuevos, en los once idiomas',
      /^Sus series, su movimiento y sus comidas se guardan solo en este dispositivo\. .*también en su cuenta si usted lo activa/.test(av.e) && ['m', 'c', 'p', 'a'].every(k => av[k] === 'Todo se guarda solo en este dispositivo. No se sube a ninguna parte.') && tx50.every(t => t[1] === 11 && t[2] >= 9), JSON.stringify([av, tx50]).slice(0, 400));

    /* la pista de encima de la figura: en una línea o dos, y sin tapar la cabeza */
    await p50.evaluate(() => document.getElementById('tgc-modo-m').click()); await p50.waitForTimeout(200); const pi = [];
    for (const w of [320, 390]) { await p50.setViewportSize({ width: w, height: 780 }); for (const l of ['es', 'de', 'bg', 'fr']) { await idioma(p50, l); await p50.waitForTimeout(250);
      pi.push(await p50.evaluate(([w, l]) => { const p = document.getElementById('tgc-pista').getBoundingClientRect(); let a = 1e9; document.querySelectorAll('#tgc-cara svg path, #tgc-cara svg ellipse').forEach(e => { const q = e.getBoundingClientRect(); if (q.width > 2 && q.height > 2) a = Math.min(a, q.top); }); return { w, l, alto: Math.round(p.height), hueco: Math.round(a - p.bottom), dentro: p.left >= 11 && p.right <= innerWidth - 11 }; }, [w, l])); } }
    prueba('50: la pista «Toque su cuerpo…», en una línea o dos y por encima de la cabeza, a 320 y a 390 px, en cuatro idiomas', pi.every(x => x.alto < 58 && x.hueco >= 0 && x.dentro), JSON.stringify(pi.filter(x => x.alto >= 58 || x.hueco < 0 || !x.dentro)));
    await idioma(p50, 'es');

    /* ── el vídeo en pausa ── */
    const abre50 = async id => { await p50.evaluate(() => { document.getElementById('tgc-todo-buscar').value = ''; document.querySelector('#tgc-lista button[data-g="pecho"]').click(); }); await p50.waitForSelector('#tgc-ej-lista [data-id="' + id + '"]', { timeout: 15000 }); await p50.evaluate(id => document.querySelector('#tgc-ej-lista [data-id="' + id + '"]').click(), id); await p50.waitForSelector('.tgv-escena svg', { timeout: 15000 }); await p50.waitForTimeout(400); await p50.evaluate(() => document.querySelector('.tgv-escena').scrollIntoView({ block: 'start' })); await p50.waitForTimeout(300); };
    const V50 = () => p50.evaluate(() => { const q = s => document.querySelector('#tgc-ej-video ' + s), v = e => !!e && !e.hidden && e.getClientRects().length > 0, R = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }, d = q('.tgv-desliza'), ps = [...document.querySelectorAll('.tgv-paso-t .tgv-pal')];
      let h = 0; const x = [...document.querySelectorAll('.tgv-escena svg path')].map(e => e.getAttribute('d')).join(); for (let i = 0; i < x.length; i += 7) h = (h * 31 + x.charCodeAt(i)) | 0;
      return { est: q('.tgv').getAttribute('data-estado'), n: q('.tgv-paso-n').textContent, texto: q('.tgv-paso-t').textContent, pal: ps.length, ven: ps.filter(e => getComputedStyle(e).opacity === '1' || e.classList.contains('ve')).length, barra: v(d), p: +(d.style.getPropertyValue('--p') || -1), caja: R(d), gran: v(q('.tgv-gran')), g: R(q('.tgv-gran')), lupa: v(q('.tgv-lupa')), dib: h, pausa: [...document.querySelectorAll('.tgv-cab .tgv-chip')].filter(v).map(e => e.textContent.trim()).join('|'), girar: !document.querySelectorAll('.tgv-mandos .tgv-btn')[4].disabled, y: document.getElementById('tgc-hoja').scrollTop, foco: document.activeElement.className }; });
    const boton50 = n => p50.evaluate(n => document.querySelectorAll('.tgv-mandos .tgv-btn')[n - 1].click(), n);
    await p50.setViewportSize({ width: 390, height: 844 }); await abre50('flexion'); const N50 = (await p50.evaluate(() => document.querySelectorAll('#tgc-ej-pasos li').length));
    const v0 = await V50(), pasos50 = []; for (let i = 0; i < N50; i++) { await boton50(3); await p50.waitForTimeout(450); pasos50.push(await V50()); }
    const FI50 = ES50.flexion[1];
    prueba('50: el vídeo, sin tocar: su botón en el centro y nada de la pausa', v0.est === 'inicio' && v0.gran && !v0.barra && !v0.lupa && !/pausa/.test(v0.pausa), JSON.stringify(v0));
    prueba('50: parado, con «Paso siguiente», los ' + N50 + ' pasos se leen enteros, dicen «En pausa», y no hay ningún botón encima del dibujo', pasos50.length === N50 && pasos50.every((x, i) => x.pal > 0 && x.ven === x.pal && x.texto.replace(/^Consejo de Jérôme/, '').trim().endsWith(FI50[i].slice(-30)) && x.est === 'pausa' && /En pausa/.test(x.pausa) && !x.gran), JSON.stringify(pasos50.map(x => [x.n, x.pal, x.ven, x.est, x.pausa, x.gran])));
    /* el paso del movimiento */
    while (!(await V50()).barra && +(await V50()).n !== 1) { await boton50(1); await p50.waitForTimeout(300); } await p50.waitForTimeout(700);
    /* la cámara tarda lo que tarde el ordenador en pintarla: se mira cuando el dibujo lleva un rato quieto, y no a un plazo fijo */
    const quieta50 = async () => { let v = await V50(), n = 0; for (let i = 0; i < 80 && n < 4; i++) { await p50.waitForTimeout(120); const w = await V50(); n = w.dib === v.dib ? n + 1 : 0; v = w; } return v; };
    const m0 = await quieta50(); await boton50(5); const m1 = await quieta50(); await boton50(5); const m2 = await quieta50();
    prueba('50: «Girar», parado, lo enseña desde el otro lado, y otra vez, vuelve; sin reanudar', m0.barra && m0.girar && m1.dib !== m0.dib && m1.est === 'pausa' && m1.p === m0.p && m2.dib === m0.dib, JSON.stringify([m0.dib, m1.dib, m2.dib, m1.est, m0.p, m1.p]));
    const y50 = m0.caja[1] + m0.caja[3] / 2, x50 = u => m0.caja[0] + 20 + (m0.caja[2] - 40) * u;
    await toca50('touchStart', x50(.5), y50); for (const u of [.6, .7, .8, .9]) { await toca50('touchMove', x50(u), y50); await p50.waitForTimeout(50); } const d1 = await V50(); await toca50('touchMove', x50(.1), y50); await p50.waitForTimeout(80); await toca50('touchEnd'); await p50.waitForTimeout(80); const d2 = await V50();
    prueba('50: la barra, con el dedo: lleva a Jérôme al 90 % del movimiento y de vuelta al 10 %, con el mismo texto y en pausa', Math.abs(d1.p - .9) < .02 && Math.abs(d2.p - .1) < .02 && d1.dib !== m2.dib && d2.dib !== d1.dib && d2.texto === m0.texto && d2.est === 'pausa' && d2.y === m0.y, JSON.stringify([d1.p, d2.p, d2.est, d2.y, m0.y]));
    await toca50('touchStart', x50(.8), y50); for (let i = 1; i <= 8; i++) { await toca50('touchMove', x50(.8), y50 - i * 14); await p50.waitForTimeout(16); } await toca50('touchEnd'); await p50.waitForTimeout(500); const d3 = await V50(); await p50.evaluate(() => document.querySelector('.tgv-escena').scrollIntoView({ block: 'start' })); await p50.waitForTimeout(250);
    prueba('50: bajar por la ficha con el dedo encima de la barra baja la ficha, y no mueve a Jérôme', Math.abs(d3.p - d2.p) < .01 && d3.y > m0.y + 40, JSON.stringify([d2.p, d3.p, d3.y - m0.y]));
    await p50.focus('.tgv-desliza input'); await p50.keyboard.press('Home'); await p50.waitForTimeout(60); const t1 = (await V50()).p; await p50.keyboard.press('End'); await p50.waitForTimeout(60); const t2 = (await V50()).p; await p50.keyboard.press('ArrowLeft'); await p50.waitForTimeout(60); const t3 = (await V50()).p;
    prueba('50: y con el teclado: Inicio, Fin y las flechas', t1 === 0 && t2 > .995 && t3 > .97 && t3 < .996, JSON.stringify([t1, t2, t3]));
    const l0 = await quieta50(); await p50.evaluate(() => document.querySelector('.tgv-lupa').click()); const l1 = await quieta50(), lp = await p50.evaluate(() => document.querySelector('.tgv-lupa').getAttribute('aria-pressed')); await p50.evaluate(() => document.querySelector('.tgv-lupa').click()); const l2 = await quieta50();
    prueba('50: la lupa acerca lo que nombra el paso, y al tocarla otra vez, se aleja', l0.lupa && l1.dib !== l0.dib && lp === 'true' && l2.dib === l0.dib && l1.est === 'pausa', JSON.stringify([l0.dib, l1.dib, l2.dib, lp]));
    await boton50(2); await p50.waitForTimeout(500); const r1 = await V50(); await p50.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); }); await p50.waitForTimeout(60); const r2 = await V50(); await p50.evaluate(() => { delete document.hidden; });
    prueba('50: al reanudar se va la barra y sigue; y al bloquear el móvil, se para', r1.est === 'marcha' && !r1.barra && !r1.lupa && r2.est === 'pausa' && r2.pal === r2.ven, JSON.stringify([r1.est, r1.barra, r2.est]));

    /* el botón grande: ni la cara ni el nombre */
    const tapa50 = () => p50.evaluate(() => { const g = document.querySelector('.tgv-gran').getBoundingClientRect(), e = document.querySelector('.tgv-escena').getBoundingClientRect(), pisa = r => Math.min(r.right, g.right) - Math.max(r.left, g.left) > .5 && Math.min(r.bottom, g.bottom) - Math.max(r.top, g.top) > 1.5; let n = 0;
      document.querySelectorAll('.tgv-kicker, .tgv-nombre, .tgv-etiquetas span').forEach(x => { if (getComputedStyle(x).display === 'none') return; const c = x.getBoundingClientRect(), k = document.createRange(); k.selectNodeContents(x); [...k.getClientRects()].forEach(r => { if (r.width > 1 && r.top + r.height / 2 < c.bottom && pisa(r)) n++; }); });
      return { est: document.querySelector('.tgv').getAttribute('data-estado'), letras: n, x: (g.left + g.width / 2 - e.left) / e.width, y: (g.top + g.height / 2 - e.top) / e.height, d: g.width, tit: (document.querySelector('.tgv-titulo').getBoundingClientRect().top - e.top) / e.height }; });
    const gr = []; await p50.click('#tgc-ej-cerrar'); await p50.waitForTimeout(400);
    for (const [w, l, id] of [[390, 'es', 'flexion'], [320, 'de', 'press-inclinado-mancuernas-agarre-neutro'], [320, 'bg', 'press-inclinado-mancuernas-agarre-neutro']]) { await p50.setViewportSize({ width: w, height: 780 }); await idioma(p50, l); await p50.waitForTimeout(500); await abre50(id); const a = await tapa50(); for (let i = 0; i < 12; i++) await p50.evaluate(() => { const b = document.querySelectorAll('.tgv-mandos .tgv-btn')[2]; if (!b.disabled) b.click(); }); await p50.waitForTimeout(500); gr.push([w, l, a, await tapa50()]); await p50.click('#tgc-ej-cerrar'); await p50.waitForTimeout(400); }
    prueba('50: el botón grande no pisa el nombre ni al empezar ni al acabar; al acabar va abajo a la derecha, lejos de la cara, y el nombre queda por debajo de la barbilla (también a 320 px con un nombre largo)',
      gr.every(x => x[2].est === 'inicio' && x[2].letras === 0 && x[2].d >= 44 && x[2].tit > .55 && x[3].est === 'fin' && x[3].letras === 0 && x[3].x > .75 && x[3].y > .75 && x[3].tit > .55), JSON.stringify(gr));

    /* un nombre con una palabra muy larga ensanchaba la ficha y dejaba la ✕ fuera del móvil; y a 320 px, las pestañas se partían y la sesión se salía */
    await p50.setViewportSize({ width: 320, height: 700 }); const an50 = [];
    for (const [l, id] of [['de', 'press-inclinado-mancuernas-agarre-neutro'], ['de', 'movilidad-tobillo-semi-rodillas'], ['nl', 'protraccion-escapular-tumbado'], ['bg', 'press-inclinado-mancuernas-agarre-neutro'], ['es', 'flexion']]) {
      await idioma(p50, l); await p50.waitForTimeout(400); const g = TOD50.find(x => x.id === id).g[0];
      await p50.evaluate(g => document.querySelector('#tgc-lista button[data-g="' + g + '"]').click(), g); await p50.waitForSelector('#tgc-ej-lista [data-id="' + id + '"]', { state: 'attached', timeout: 15000 }); await p50.evaluate(id => document.querySelector('#tgc-ej-lista [data-id="' + id + '"]').click(), id); await p50.waitForTimeout(500);
      an50.push(await p50.evaluate(id => { const h = document.getElementById('tgc-hoja'), t = document.getElementById('tgc-ej-nom'), x = document.getElementById('tgc-ej-cerrar').getBoundingClientRect(), v = document.getElementById('tgc-ej-volver').getBoundingClientRect(), r = document.createRange(), partidas = []; const n = t.firstChild, re = /[\p{L}\p{N}]{4,}/gu; let m; while ((m = re.exec(n.data))) { r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); if (new Set([...r.getClientRects()].map(k => Math.round(k.top))).size > 1) partidas.push(m[0]); }
        return { id, ancho: h.scrollWidth - h.clientWidth, x: x.right <= innerWidth - 10 && x.width >= 43, letra: parseFloat(getComputedStyle(t).fontSize), partidas, junto: x.left - v.right > 0 }; }, id));
      await p50.click('#tgc-ej-cerrar'); await p50.waitForTimeout(350);
    }
    prueba('50: a 320 px, la ficha con el nombre más largo no ensancha la hoja: la ✕ a la vista, ninguna palabra partida, y la letra, la de siempre si cabe', an50.every(x => x.ancho <= 0 && x.x && !x.partidas.length && x.letra >= 20) && an50[4].letra === 30, JSON.stringify(an50));
    const tb50 = []; for (const l of ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) { await idioma(p50, l); await p50.waitForTimeout(250); const r = await p50.evaluate(() => [...document.querySelectorAll('#tgc-modos button .txt')].filter(t => { const n = t.firstChild, r = document.createRange(); return n.data.split(/\s+/).some(w => { const i = n.data.indexOf(w); r.setStart(n, i); r.setEnd(n, i + w.length); return new Set([...r.getClientRects()].map(k => Math.round(k.top))).size > 1; }); }).map(t => t.textContent)); if (r.length) tb50.push(l + ': ' + r.join()); }
    prueba('50: a 320 px, las cinco pestañas sin partir en los once idiomas', !tb50.length, tb50.join(' | '));
    await idioma(p50, 'de'); await p50.evaluate(async () => { const e = ms => new Promise(f => setTimeout(f, ms)), b = document.getElementById('tgc-plan-btn'); if (b.getAttribute('aria-expanded') !== 'true') b.click(); await e(300); document.querySelector('#tgc-plan-sitios button:nth-child(2)').click(); await e(400); const n = document.querySelector('#tgc-plan-niveles button'); if (n) n.click(); await e(500); document.querySelectorAll('.tgc-ses-alt').forEach(d => { d.open = true; }); });
    const se50 = await p50.evaluate(() => { const l = [...document.querySelectorAll('#tgc-ses-lista .tgc-ver')].filter(e => e.getClientRects().length); return { n: l.length, fuera: l.filter(e => e.getBoundingClientRect().right > innerWidth).map(e => e.textContent), ancho: document.getElementById('cuerpo-panel').scrollWidth }; });
    prueba('50: a 320 px, en alemán, las otras opciones de la sesión bajan de línea y no se salen de la pantalla', se50.n > 3 && !se50.fuera.length && se50.ancho <= 320, JSON.stringify(se50));
    /* lo que dicen los buscadores vacíos, entero: a 320 px se cortaba en inglés, francés, alemán, italiano, búlgaro, polaco y rumano */
    const ph50 = []; for (const w of [320, 360, 390]) { await p50.setViewportSize({ width: w, height: 700 }); for (const l of ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) { await idioma(p50, l); await p50.waitForTimeout(120); for (const m of ['musculos', 'preguntar']) { await p50.evaluate(m => TG_CUERPO.abrir({ modo: m }), m); await p50.waitForTimeout(120); if (m === 'musculos') { await p50.evaluate(() => document.querySelector('#tgc-lista button[data-g="pecho"]').click()); await p50.waitForTimeout(160); }
      ph50.push(...(await p50.evaluate(() => ['tgc-todo-buscar', 'tgc-ej-buscar', 'tgc-preg'].map(i => document.getElementById(i)).filter(e => e && e.getClientRects().length && !e.value).map(e => { const s = getComputedStyle(e), z = getComputedStyle(e, '::placeholder'), g = document.createElement('canvas').getContext('2d'); g.font = z.fontWeight + ' ' + z.fontSize + ' ' + z.fontFamily; return [e.id, Math.round(g.measureText(e.placeholder).width), Math.floor(e.getBoundingClientRect().width - ['paddingLeft', 'paddingRight', 'borderLeftWidth', 'borderRightWidth'].reduce((t, k) => t + (parseFloat(s[k]) || 0), 0))]; }))).map(x => [w, l, ...x])); if (m === 'musculos') { await p50.evaluate(() => document.getElementById('tgc-hoja-cerrar').click()); await p50.waitForTimeout(120); } } } }
    prueba('50: lo que dicen los tres buscadores vacíos cabe entero a 320, 360 y 390 px, en los once idiomas (' + ph50.length + ' medidas)', ph50.length === 99 && ph50.every(x => x[3] <= x[4]), JSON.stringify(ph50.filter(x => x[3] > x[4])));
    prueba('50: sin errores de página', e50.length === 0, e50.join(' | '));
    await c50.close();

    /* el personaje en 3D: el dibujo no se va hasta que el lienzo ya está en la pantalla (se veía un momento la caja vacía) */
    const c50b = await contexto(b, { tresD: true, contexto: { hasTouch: true, isMobile: true } }), p50b = await c50b.newPage(), e50b = []; vigilar(p50b, e50b); await abrirApp(p50b);
    const cu50 = await p50b.evaluate(async () => { const f = []; await abrirCuerpo({ modo: 'musculos' }); const t0 = performance.now(); let fin = 0;
      while (performance.now() - t0 < 60000 && !(fin && performance.now() - fin > 900)) { await new Promise(q => requestAnimationFrame(q)); const l = document.getElementById('tgc-lienzo'), g = document.getElementById('tgc-giro'), c = document.getElementById('tgc-cara'); if (!g) continue; const lista = !!l && l.classList.contains('lista'); if (lista && !fin) fin = performance.now(); f.push([lista, +getComputedStyle(g).opacity, !!c.querySelector('svg'), l && lista ? +getComputedStyle(l).opacity : 0]); }
      return { n: f.length, vacios: f.filter(x => !x[0] && (x[1] < 1 || !x[2])).length, pronto: f.filter(x => x[0] && x[3] < .3 && x[1] < .95).length, acaba: f.length && f[f.length - 1], es3d: TG_CUERPO.tresD().estado }; });
    prueba('50: del dibujo al 3D, siempre hay un cuerpo a la vista: el dibujo está entero hasta que el lienzo tiene su primer cuadro', cu50.es3d === 'activo' && cu50.n > 10 && cu50.vacios === 0 && cu50.pronto === 0 && cu50.acaba[0] && cu50.acaba[1] === 0 && !cu50.acaba[2], JSON.stringify(cu50));
    prueba('50: sin errores de página, con el 3D', e50b.length === 0, e50b.join(' | '));
    await c50b.close();
  }

  // 51. (27-12-2026; sí de Jerome) CORREGIR lo ya anotado: el lápiz de cada línea de «Lo último anotado», «Corregir» en la ficha de un ejercicio y
  //     su formulario; «Ver anteriores»; y la respuesta del asistente que lo explica
  {
    const fs = require('fs'), path = require('path'), vm = require('vm'), L51 = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
    const dia51 = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
    const T51 = Date.now() - 6e8, DOS = 'press-mancuernas-juntas', UNO = 'press-banca-barra', EST51 = 'estiramiento-cuadriceps-de-pie';
    const base51 = () => { const s = []; for (let k = 20; k > 8; k--) s.push({ d: dia51(-k), g: 'pecho', n: 3, t: T51 - k * 864e5, e: UNO, r: 10, kg: 60 });
      s.push({ d: dia51(-2), g: 'pecho', n: 4, t: T51 + 1e6, e: UNO, r: 8, kg: 62.5 }, { d: dia51(-1), g: 'pecho', n: 3, t: T51 + 2e6 }, { d: dia51(0), g: 'pecho', n: 4, t: T51 + 3e6, e: DOS, r: 12, kg: 12.5 }, { d: dia51(0), g: 'triceps', n: 4, t: T51 + 3e6 + 1, e: DOS, r: 12, kg: 12.5 }); return s; };
    const c51 = await contexto(b), p51 = await c51.newPage(), e51 = []; vigilar(p51, e51); await abrirApp(p51);
    const pon51 = async (series, g) => { await p51.evaluate(s => { localStorage.setItem('tenerife.cuerpo', JSON.stringify(s)); if (window.TG_CUERPO && TG_CUERPO.abierto()) TG_CUERPO.cerrar(); }, { v: 1, estRev: 1, matRev: 1, series }); await p51.waitForTimeout(350);
      await p51.evaluate(() => abrirCuerpo({ modo: 'musculos' })); await p51.waitForFunction(() => window.TG_CUERPO && TG_CUERPO.abierto()); await p51.evaluate(() => TG_CUERPO.abrir()); await p51.waitForTimeout(250);
      if (g) { await p51.evaluate(g => document.querySelector('#tgc-lista button[data-g="' + g + '"]').click(), g); await p51.waitForSelector('#tgc-ej-lista > li', { state: 'attached', timeout: 15000 }); await p51.waitForTimeout(250); } };
    const E51 = () => p51.evaluate(() => { const $ = i => document.getElementById(i), ve = n => !!n && n.getClientRects().length > 0, c = $('tgc-corr'), li = c.closest('li'), a = document.activeElement;
      return { filas: [...document.querySelectorAll('#tgc-hist > li')].map(x => x.querySelector('.tgc-hist-n').firstChild.textContent + ' · ' + x.querySelector('.tgc-hist-f').textContent), lapiz: [...document.querySelectorAll('#tgc-hist .tgc-hist-ed')].map(x => [x.getAttribute('aria-label'), x.getAttribute('aria-expanded')]),
        equis: document.querySelectorAll('#tgc-hist .tgc-hist-x').length, mas: ve($('tgc-hist-mas')), abierto: ve(c), en: li ? [...li.parentNode.children].indexOf(li) : ve(c) ? 'ficha' : null, tit: $('tgc-corr-tit').textContent, titVe: ve($('tgc-corr-tit')), nombre: c.getAttribute('aria-labelledby'),
        n: $('tgc-corr-n').value, r: $('tgc-corr-reps').value, kg: $('tgc-corr-kg').value, conCarga: [ve($('tgc-corr-reps')), ve($('tgc-corr-kg'))], dia: $('tgc-corr-dia').textContent, antes: $('tgc-corr-antes').disabled, despues: $('tgc-corr-despues').disabled, varios: ve($('tgc-corr-varios')) ? $('tgc-corr-varios').textContent : '',
        nueva: ve($('tgc-ej-nueva')), foco: a && (a.id || a.className + (a.dataset.i ? ':' + a.dataset.i : '')), hoja: !$('tgc-hoja').hidden, ficha: ve($('tgc-pag-ej')), aviso: $('tgc-toast').classList.contains('show') ? $('tgc-toast-txt').textContent + ($('tgc-toast-btn').hidden ? '' : ' [' + $('tgc-toast-btn').textContent + ']') : '',
        mal: ['tgc-corr-reps', 'tgc-corr-kg'].filter(i => $(i).getAttribute('aria-invalid') === 'true'), ultima: ve($('tgc-ej-ultima')) ? $('tgc-ej-ultima').textContent : '', series: $('tgc-h-series').textContent }; });
    const st51 = () => p51.evaluate(() => TG_CUERPO.estado().series), ls51 = () => p51.evaluate(() => JSON.parse(localStorage.getItem('tenerife.cuerpo')).series), J = x => JSON.stringify(x);
    const toca51 = async (sel, ms) => { await p51.evaluate(s => document.querySelector(s).click(), sel); await p51.waitForTimeout(ms || 120); };
    const lapiz51 = async k => { await p51.evaluate(k => document.querySelectorAll('#tgc-hist .tgc-hist-ed')[k].click(), k); await p51.waitForTimeout(120); };
    const pone51 = async (id, v) => { if (!(await p51.evaluate(i => document.getElementById(i).getClientRects().length > 0, id))) return; await p51.click('#' + id); await p51.keyboard.press('Control+A'); await p51.keyboard.press('Delete'); if (v) await p51.keyboard.type(v); };

    /* la lista */
    await pon51(base51(), 'pecho'); const a1 = await E51(), corta51 = await p51.evaluate(d => { const f = new Date(d + 'T12:00:00'); return f.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }); }, dia51(0));
    prueba('51: cada línea de «Lo último anotado» lleva su lápiz, con su nombre, al lado de la ×', a1.filas.length === 6 && a1.lapiz.length === 6 && a1.equis === 6 && a1.lapiz[0][0] === 'Corregir: 4 × 12 con 12,5 kg, ' + corta51 && a1.lapiz.every(x => x[1] === 'false') && !a1.abierto, J([a1.lapiz[0], a1.filas]));
    await toca51('#tgc-hist-mas'); const a2 = await E51();
    prueba('51: «Ver anteriores» enseña las demás (antes, lo de antes de las seis últimas no se podía ni ver), y el foco va a la primera de ellas', a1.mas && a2.filas.length === 15 && !a2.mas && /tgc-hist-ed/.test(a2.foco) && a2.foco === 'tgc-hist-ed:' + (await st51()).findIndex(x => x.d === dia51(-12)), J([a1.mas, a2.filas.length, a2.mas, a2.foco]));

    /* el formulario, en su línea */
    await lapiz51(0); const a3 = await E51();
    prueba('51: el lápiz abre el formulario dentro de su línea, con lo que se anotó: las series, las repeticiones, el peso y el día (de hoy no se pasa), y dice en qué otro grupo se corrige', a3.abierto && a3.en === 0 && a3.lapiz[0][1] === 'true' && a3.lapiz.filter(x => x[1] === 'true').length === 1 && a3.n === '4' && a3.r === '12' && a3.kg === '12,5' && a3.dia === 'Hoy' && a3.despues && !a3.antes && a3.varios === 'También se corrige en: Tríceps.' && a3.nombre === 'tgc-corr-tit' && a3.tit === a1.lapiz[0][0] && !a3.titVe && a3.foco === 'tgc-corr', J(a3).slice(0, 380));
    await lapiz51(1); const a4 = await E51(); await lapiz51(1); const a5 = await E51();
    prueba('51: otro lápiz lo pasa a su línea; sin ejercicio, solo las series y el día; y el mismo lápiz lo cierra y se queda el foco', a4.en === 1 && a4.lapiz.filter(x => x[1] === 'true').length === 1 && a4.n === '3' && !a4.conCarga[0] && !a4.conCarga[1] && a4.dia === 'Ayer' && !a4.despues && !a4.varios && !a5.abierto && a5.foco === 'tgc-hist-ed:13' && !a5.nueva, J([a4, a5.abierto, a5.foco]).slice(0, 380));

    /* guardar: las dos filas, y solo lo que se cambió; y deshacer, exacto */
    const s0 = J(await st51()); await lapiz51(0); await toca51('#tgc-corr-menos'); await pone51('tgc-corr-kg', '15'); for (let k = 0; k < 3; k++) await toca51('#tgc-corr-antes', 40);
    const larga51 = await p51.evaluate(([d, h]) => { const f = new Date(d + 'T12:00:00'), o = { weekday: 'long', day: 'numeric', month: 'long' }; if (d.slice(0, 4) !== h.slice(0, 4)) o.year = 'numeric'; return f.toLocaleDateString('es-ES', o); }, [dia51(-3), dia51(0)]), a6 = await E51(); await toca51('#tgc-corr-guardar', 250); const a7 = await E51(), s1 = await st51();
    const quiere51 = JSON.parse(s0).map(x => x.e === DOS ? Object.assign({}, x, { n: 3, kg: 15, d: dia51(-3) }) : x);
    prueba('51: el día se elige por su nombre («' + larga51 + '») y se guarda todo en las dos filas del ejercicio, la del pecho y la del tríceps; la hora, el ejercicio, las repeticiones y las demás, sin tocar', a6.dia === larga51 && a6.n === '3' && J(s1) === J(quiere51) && J(await ls51()) === J(quiere51), J([a6.dia, s1.slice(-2)]));
    prueba('51: …se cierra, se dice con «Deshacer», la línea cambia de sitio y el foco sigue en su lápiz', !a7.abierto && a7.aviso === 'Anotación corregida [Deshacer]' && a7.filas[2].startsWith('3 × 12 con 15 kg') && a7.foco === 'tgc-hist-ed:14', J([a7.aviso, a7.filas.slice(0, 3), a7.foco]));
    await toca51('#tgc-toast-btn', 250); prueba('51: «Deshacer» lo deja exactamente como estaba, también lo guardado', J(await st51()) === s0 && J(await ls51()) === s0, J((await st51()).slice(-2)));

    /* con «−», un grupo puede tener una serie menos: corregir el peso no la devuelve; y si se quita con el formulario abierto, lo sigue */
    await toca51('#tgc-menos', 150); await lapiz51(0); await pone51('tgc-corr-kg', '14'); await toca51('#tgc-corr-guardar', 200); const s2 = (await st51()).slice(-2);
    prueba('51: solo se cambia lo que la persona ha cambiado: el pecho sigue con una serie menos que el tríceps, y el peso, en los dos', s2[0].n === 3 && s2[1].n === 4 && s2[0].kg === 14 && s2[1].kg === 14, J(s2));
    await lapiz51(0); await toca51('#tgc-menos', 200); const a8 = await E51(); await pone51('tgc-corr-kg', '13'); await toca51('#tgc-corr-guardar', 200); const s3 = (await st51()).slice(-2);
    prueba('51: y si se quita una serie con «−» mientras se corrige, el formulario sigue abierto y la cuenta también baja', a8.abierto && a8.n === '2' && s3[0].n === 2 && s3[1].n === 4 && s3[0].kg === 13, J([a8.abierto, a8.n, s3]));

    /* lo que no vale; vaciar; Intro, Escape y Cancelar; sin cambios no se escribe; y si no se puede guardar */
    await pon51(base51(), 'pecho'); await lapiz51(0); await pone51('tgc-corr-reps', '0'); await toca51('#tgc-corr-guardar', 150); const a9 = await E51(); await pone51('tgc-corr-reps', '12'); await pone51('tgc-corr-kg', '12,5,1'); await toca51('#tgc-corr-guardar', 150); const a10 = await E51();
    prueba('51: unas repeticiones o un peso que no valen no se guardan: se dice, se marca el campo y el foco va a él', a9.abierto && a9.mal.join() === 'tgc-corr-reps' && a9.foco === 'tgc-corr-reps' && a9.aviso.length > 10 && a10.abierto && a10.mal.join() === 'tgc-corr-kg' && a10.foco === 'tgc-corr-kg' && J(await st51()) === s0, J([a9.mal, a9.foco, a9.aviso, a10.mal, a10.foco]));
    await pone51('tgc-corr-n', ''); await p51.keyboard.press('Tab'); const n1 = (await E51()).n; await pone51('tgc-corr-n', '99'); await p51.keyboard.press('Tab'); const n2 = (await E51()).n; await p51.keyboard.press('Escape'); await p51.waitForTimeout(150); const a11 = await E51();
    prueba('51: las series, vacías, son las que había, y no pasan de 30; Escape cierra solo el formulario, sin guardar', n1 === '4' && n2 === '30' && !a11.abierto && a11.hoja && a11.foco === 'tgc-hist-ed:14' && J(await st51()) === s0, J([n1, n2, a11.abierto, a11.hoja, a11.foco]));
    await lapiz51(0); await pone51('tgc-corr-kg', '99'); await toca51('#tgc-corr-no', 150); const a12 = await E51(), ig12 = J(await st51()) === s0; await lapiz51(0); const a13 = await E51();
    const graba51 = f => p51.evaluate(async f => { const o = Storage.prototype.setItem; let n = 0; Storage.prototype.setItem = function (k) { if (k === 'tenerife.cuerpo') n++; return o.apply(this, arguments); }; document.querySelector(f).click(); await new Promise(r => setTimeout(r, 150)); Storage.prototype.setItem = o; return n; }, f);
    const veces = await graba51('#tgc-corr-guardar'), a14 = await E51();
    prueba('51: «Cancelar» no guarda y al volver a abrirlo está lo anotado; y guardar sin haber cambiado nada solo lo cierra', !a12.abierto && ig12 && a13.kg === '12,5' && veces === 0 && !a14.abierto, J([a12.abierto, ig12, a13.kg, veces, a14.abierto]));
    await lapiz51(0); await pone51('tgc-corr-kg', ''); await pone51('tgc-corr-reps', ''); await p51.keyboard.press('Enter'); await p51.waitForTimeout(200); const s4 = (await st51()).slice(-2), a15 = await E51();
    prueba('51: Intro guarda, y vaciar las repeticiones y el peso los quita de los dos grupos', s4.every(x => !('r' in x) && !('kg' in x) && x.n === 4) && a15.filas[0].startsWith('4 series'), J([s4, a15.filas[0]]));
    await toca51('#tgc-toast-btn', 200); await lapiz51(0); await pone51('tgc-corr-kg', '20'); await p51.evaluate(() => { window.__set51 = Storage.prototype.setItem; Storage.prototype.setItem = function () { throw new Error('lleno'); }; }); await toca51('#tgc-corr-guardar', 200); const a16 = await E51(), s5 = J(await st51()); await p51.evaluate(() => { Storage.prototype.setItem = window.__set51; });
    prueba('51: si el dispositivo no deja guardar, se dice, no cambia nada y lo escrito sigue ahí', a16.abierto && a16.kg === '20' && a16.aviso.length > 10 && !/Deshacer/.test(a16.aviso) && s5 === s0 && J(await ls51()) === s0, J([a16.abierto, a16.kg, a16.aviso, s5 === s0]));
    await p51.evaluate(() => document.querySelector('#tgc-hist .tgc-hist-x').click()); await p51.waitForTimeout(150); const a17 = await E51(); await toca51('#tgc-toast-btn', 200); const a17b = await E51();
    prueba('51: borrar con la × la línea que se corrige cierra el formulario, y «Deshacer» devuelve la línea, no el formulario', !a17.abierto && a17.filas.length === 6 && a17.filas[0].startsWith('3 series') && !a17b.abierto && a17b.filas[0] === a16.filas[0] && J(await st51()) === s0, J([a17.abierto, a17.filas[0], a17b.abierto, a17b.filas[0]]));

    /* otra anotación del mismo ejercicio el mismo día, lo de antes de guardar la hora y los estiramientos */
    const s6 = [{ d: dia51(-1), g: 'pecho', n: 3, t: 0, e: DOS }, { d: dia51(-1), g: 'triceps', n: 3, t: 0, e: DOS }, { d: dia51(-1), g: 'pecho', n: 5, t: 0, e: DOS }, { d: dia51(0), g: 'pecho', n: 2, t: T51, e: DOS, r: 10 }, { d: dia51(0), g: 'triceps', n: 2, t: T51 + 1, e: DOS, r: 10 }, { d: dia51(0), g: 'pecho', n: 2, t: T51 + 9e5, e: DOS, r: 9 }, { d: dia51(0), g: 'triceps', n: 2, t: T51 + 9e5 + 1, e: DOS, r: 9 }, { d: dia51(0), g: 'cuadriceps', n: 1, t: T51 + 5, e: EST51, est: 1 }];
    await pon51(s6, 'pecho'); await lapiz51(1); await toca51('#tgc-corr-mas'); await toca51('#tgc-corr-guardar', 200); const s7 = await st51(); await lapiz51(3); const a18 = await E51(); await toca51('#tgc-corr-mas'); await toca51('#tgc-corr-guardar', 200); const s8 = await st51();
    prueba('51: de dos veces el mismo ejercicio el mismo día, solo la que se toca; y lo anotado antes de guardar la hora, con su pareja', s7.map(x => x.n).join() === '3,3,5,3,3,2,2,1' && a18.n === '3' && s8.map(x => x.n).join() === '4,4,5,3,3,2,2,1', J([s7.map(x => x.n), a18.filas, s8.map(x => x.n)]));
    await pon51(s6, 'cuadriceps'); const a19 = await E51(); await lapiz51(0); await toca51('#tgc-corr-antes'); await toca51('#tgc-corr-guardar', 200); const s9 = (await st51())[7];
    prueba('51: un estiramiento se corrige y sigue siendo un estiramiento', a19.lapiz[0][0].startsWith('Corregir: Estiramiento: 1 serie, ') && s9.est === 1 && s9.d === dia51(-1) && s9.n === 1 && s9.t === T51 + 5, J([a19.lapiz, s9]));

    /* (28-12-2026; sí de Jerome) la «×» de lo anotado con un ejercicio de dos grupos principales lo borra en los dos, y el aviso dice en qué otro
       (antes, en el otro la serie seguía contando) */
    const equis51 = async k => { await p51.evaluate(k => document.querySelectorAll('#tgc-hist .tgc-hist-x')[k].click(), k); await p51.waitForTimeout(150); }, rej51 = g => p51.evaluate(g => document.querySelector('#tgc-lista button[data-g="' + g + '"]').textContent, g);
    await pon51(base51(), 'pecho'); const r1 = [await rej51('pecho'), await rej51('triceps')]; await equis51(0); const x1 = await E51(), sx1 = await st51(), r2 = [await rej51('pecho'), await rej51('triceps')], quedan51 = J(JSON.parse(s0).slice(0, -2));
    prueba('51: la «×» borra lo anotado con un ejercicio de dos grupos en los dos, también en lo guardado y en la cuenta de la semana, y el aviso dice en qué otro', J(sx1) === quedan51 && J(await ls51()) === quedan51 && r1[0] !== r2[0] && r1[1] !== r2[1] && x1.aviso === 'Anotación borrada, también en: Tríceps [Deshacer]' && x1.filas[0].startsWith('3 series'), J([sx1.length, r1, r2, x1.aviso, x1.filas[0]]));
    await toca51('#tgc-toast-btn', 200); prueba('51: …y «Deshacer» devuelve las dos filas, cada una a su sitio, también lo guardado', J(await st51()) === s0 && J(await ls51()) === s0, J((await st51()).slice(-2)));
    await pon51(base51(), 'triceps'); await equis51(0); const x2 = await E51(), sx2 = J(await st51()); await toca51('#tgc-toast-btn', 200); const sx2b = J(await st51()); await pon51(base51(), 'pecho'); await equis51(1); const x3 = await E51(), sx3 = await st51(); await toca51('#tgc-toast-btn', 200);
    prueba('51: desde el otro grupo, lo mismo; y lo anotado sin ejercicio, solo esa línea y sin decir ningún otro', sx2 === quedan51 && x2.aviso === 'Anotación borrada, también en: Pecho [Deshacer]' && sx2b === s0 && J(sx3) === J(JSON.parse(s0).filter((_, i) => i !== 13)) && x3.aviso === 'Anotación borrada [Deshacer]' && J(await st51()) === s0, J([x2.aviso, sx2 === quedan51, sx2b === s0, sx3.length, x3.aviso]));
    await pon51(s6, 'pecho'); await equis51(1); const sx4 = (await st51()).map(x => x.n + x.g[0] + (x.r || '')).join(); await equis51(2); const sx5 = (await st51()).map(x => x.n + x.g[0] + (x.r || '')).join(); await toca51('#tgc-toast-btn', 200); const sx6 = (await st51()).map(x => x.n + x.g[0] + (x.r || '')).join();
    prueba('51: de dos veces el mismo ejercicio el mismo día, la «×» borra solo la que se toca; y lo de antes de guardar la hora, con su pareja', sx4 === '3p,3t,5p,2p9,2t9,1c' && sx5 === '5p,2p9,2t9,1c' && sx6 === sx4, J([sx4, sx5, sx6]));
    await pon51(base51(), 'pecho'); await p51.evaluate(() => { window.__set51 = Storage.prototype.setItem; Storage.prototype.setItem = function () { throw new Error('lleno'); }; }); await equis51(0); const x7 = await E51(), sx7 = J(await st51()); await p51.evaluate(() => { Storage.prototype.setItem = window.__set51; });
    prueba('51: si el dispositivo no deja guardar, la «×» no borra nada, y se dice', sx7 === s0 && J(await ls51()) === s0 && x7.filas[0].startsWith('4 × 12') && x7.aviso.length > 10 && !/Deshacer/.test(x7.aviso), J([sx7 === s0, x7.filas[0], x7.aviso]));

    /* la ficha */
    await pon51(base51(), 'pecho'); await toca51('#tgc-ej-lista [data-id="' + DOS + '"]', 400); const h1 = await p51.evaluate(() => history.length), f1 = await E51(); await toca51('#tgc-ej-corregir', 200); const f2 = await E51(), h2 = await p51.evaluate(() => history.length);
    prueba('51: en la ficha, «Corregir» al lado de «La última vez» abre lo mismo donde se anota, que espera mientras tanto, y dice qué se corrige', f1.ultima === 'La última vez, hoy: 4 × 12 con 12,5 kg' && f1.nueva && !f1.abierto && f2.abierto && f2.en === 'ficha' && !f2.nueva && f2.titVe && f2.tit === a1.lapiz[0][0] && f2.kg === '12,5' && !f2.varios && h2 === h1, J([f1.ultima, f1.nueva, f2.en, f2.nueva, f2.tit, h1, h2]));
    await pone51('tgc-corr-kg', '17,5'); await toca51('#tgc-corr-guardar', 250); const f3 = await E51(), nk = await p51.evaluate(() => document.getElementById('tgc-ej-kg').value);
    prueba('51: …y al guardar cambian «La última vez» y el peso que propone la próxima', f3.ultima === 'La última vez, hoy: 4 × 12 con 17,5 kg' && !f3.abierto && f3.nueva && nk === '17,5' && f3.foco === 'tgc-ej-corregir' && (await st51()).slice(-2).every(x => x.kg === 17.5), J([f3.ultima, nk, f3.foco]));
    await toca51('#tgc-toast-btn', 200); await toca51('#tgc-ej-corregir', 200); await p51.goBack(); await p51.waitForTimeout(350); const f4 = await E51(); await toca51('#tgc-ej-lista [data-id="' + DOS + '"]', 400); const f5 = await E51();
    prueba('51: «atrás» con el formulario abierto vuelve al grupo, y al entrar otra vez en la ficha está cerrado', f4.hoja && !f4.ficha && !f4.abierto && f5.ficha && !f5.abierto && f5.nueva && J(await st51()) === s0, J([f4.hoja, f4.ficha, f4.abierto, f5.ficha, f5.abierto, f5.nueva]));

    /* al cambiar de idioma, lo escrito se queda; y en los once, a 320 px, entero */
    await toca51('#tgc-ej-volver', 300); await p51.setViewportSize({ width: 320, height: 700 }); await lapiz51(0); await pone51('tgc-corr-kg', '18'); for (let k = 0; k < 3; k++) await toca51('#tgc-corr-antes', 30);
    const mal51 = [], dias51 = new Set(), S51 = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8'), fila51 = k => JSON.parse(S51.match(new RegExp('^    "' + k + '": (\\{.*\\}),?$', 'm'))[1]);
    const F51 = Object.fromEntries(['cuerpoCorregir', 'cuerpoGuardarCambios', 'cuerpoCorrVarios', 'cuerpoDiaAntes', 'cuerpoDiaDespues', 'cuerpoHistMas'].map(k => [k, fila51(k)]));
    for (const l of L51) { await idioma(p51, l); await p51.waitForTimeout(150);
      const r = await p51.evaluate(() => { const $ = i => document.getElementById(i), h = $('tgc-hoja'), c = $('tgc-corr'), rc = c.getBoundingClientRect(), fuera = [...c.querySelectorAll('button, input, span, label, p')].filter(e => e.getClientRects().length).filter(e => { const r = e.getBoundingClientRect(); return r.left < rc.left - 1 || r.right > rc.right + 1 || e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline' && e.tagName !== 'INPUT'; }).map(e => e.id || e.textContent.slice(0, 20));
        return { ancho: h.scrollWidth - h.clientWidth, fuera, kg: $('tgc-corr-kg').value, dia: $('tgc-corr-dia').textContent, guardar: $('tgc-corr-guardar').textContent, varios: $('tgc-corr-varios').textContent, antes: $('tgc-corr-antes').getAttribute('aria-label'), despues: $('tgc-corr-despues').getAttribute('aria-label'), mas: $('tgc-hist-mas').textContent, ficha: $('tgc-ej-corregir').textContent,
          chicos: [...c.querySelectorAll('button, input')].filter(e => e.getClientRects().length && (e.getBoundingClientRect().height < 43.5 || e.getBoundingClientRect().width < 43.5)).map(e => e.id) }; });
      dias51.add(r.dia); const va = r.varios.split(F51.cuerpoCorrVarios[l].split('{lista}')[0]).length === 2;
      if (r.ancho > 0 || r.fuera.length || r.chicos.length || r.kg !== '18' || r.guardar !== F51.cuerpoGuardarCambios[l] || !va || r.antes !== F51.cuerpoDiaAntes[l] || r.despues !== F51.cuerpoDiaDespues[l] || r.mas !== F51.cuerpoHistMas[l] || r.ficha !== F51.cuerpoCorregir[l]) mal51.push(l + ' ' + J(r)); }
    prueba('51: en los once idiomas, a 320 px, el formulario entero, con botones de 44 px, sus textos y el día en cada idioma, y sin perder lo escrito al cambiar', !mal51.length && dias51.size >= 10, mal51.slice(0, 2).join(' | ') + ' ' + dias51.size);
    /* el aviso de la «×», en los once idiomas, a 320 px: sus palabras, entero dentro de la pantalla y con su «Deshacer» */
    await toca51('#tgc-corr-no', 150); const malX = [], BV51 = fila51('cuerpoBorradaVarios'), TR51 = fila51('cuerpoG_triceps'), DE51 = fila51('cuerpoDeshacer');
    for (const l of L51) { await idioma(p51, l); await p51.waitForTimeout(150); await equis51(0); await p51.waitForTimeout(250);
      const r = await p51.evaluate(() => { const t = document.getElementById('tgc-toast'), n = document.getElementById('tgc-toast-txt'), z = document.getElementById('tgc-toast-btn'), c = t.getBoundingClientRect(), d = z.getBoundingClientRect(), a = n.getBoundingClientRect(); return { txt: n.textContent, btn: z.textContent, dentro: c.left >= 0 && c.right <= innerWidth && a.left >= c.left && d.right <= c.right + 1 && a.right <= d.left + 1 && n.scrollWidth <= n.clientWidth + 1, ve: t.classList.contains('show') && d.height > 20 }; });
      await toca51('#tgc-toast-btn', 150); if (r.txt !== BV51[l].replace('{lista}', TR51[l]) || r.btn !== DE51[l] || !r.dentro || !r.ve || J(await st51()) !== s0) malX.push(l + ' ' + J(r)); }
    prueba('51: el aviso de la «×», en los once idiomas, a 320 px: con sus palabras y el nombre del otro grupo, entero en la pantalla y con «Deshacer»', !malX.length && new Set(L51.map(l => BV51[l])).size === 11, malX.slice(0, 3).join(' | '));
    await idioma(p51, 'es'); prueba('51: sin errores de página', e51.length === 0, e51.join(' | ')); await c51.close();

    /* el asistente, sin navegador: a quien pregunta cómo se corrige, su respuesta; y a quien pregunta cómo se anota o cómo se borra, la de siempre */
    const PREG51 = { es: ['¿cómo corrijo una serie?', 'cambiar el peso que anoté', 'puse mal las repeticiones', '¿cómo anoto?', 'borrar todo'], en: ['how do I correct a set?', 'change the weight I logged', 'I logged it wrong', 'how do i log', 'wipe everything'],
      fr: ['comment corriger une série ?', 'modifier une note', 'je me suis trompé en notant', 'comment je note', 'tout effacer'], de: ['Wie korrigiere ich einen Satz?', 'das eingetragene Gewicht ändern', 'falsche Wiederholungen eingetragen', 'Wie trage ich was ein?', 'alles löschen'],
      it: ['come correggo una serie?', 'cambiare il peso annotato', 'ho sbagliato ad annotare', 'come annoto', 'cancellare tutto'], nl: ['hoe corrigeer ik een set?', 'het genoteerde gewicht wijzigen', 'ik heb het verkeerd genoteerd', 'hoe noteer ik', 'alles wissen'],
      zh: ['怎么修改一组记录？', '改重量记录', '记错次数怎么改', '怎么记录', '全部删掉'], zht: ['怎麼修改一組紀錄？', '改重量紀錄', '記錯次數怎麼改', '怎麼記錄', '全部刪掉'], bg: ['как да поправя серия?', 'да променя записаната тежест', 'сбърках при записването', 'как да запиша тренировка', 'изтрий всичко'],
      pl: ['jak poprawić serię?', 'zmienić zapisany ciężar', 'pomyliłem się przy wpisie', 'jak zapisywać serie', 'usunąć wszystko'], ro: ['cum corectez o serie?', 'schimb greutatea notată', 'am greșit când am notat', 'cum notez', 'șterg tot'] };
    const x51 = {}; vm.createContext(x51); vm.runInContext(S51.slice(S51.indexOf('/* buscador.js —'), S51.indexOf('/* ── la pantalla «Su cuerpo» ── */')), x51); const malA = [];
    for (const l of L51) { const R = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', 'asistente-' + l + '.json'), 'utf8')).respuestas, bu = x51.TG_BUSCADOR.crear({ idioma: l, respuestas: R }), nu = R.find(r => r.id === 'corregir-anotacion');
      if (!nu || nu.r.p.length !== 5 || !nu.r.t.includes(F51.cuerpoGuardarCambios[l]) || !nu.r.p[1].includes(F51.cuerpoCorregir[l])) malA.push(l + ' sin la respuesta o sin sus botones');
      PREG51[l].forEach((q, i) => { const m = bu.buscar(q, { edad: 30 }).mejor, quiere = i < 3 ? 'corregir-anotacion' : i === 3 ? 'como-anotar' : 'borrar-datos'; if (!m || m.id !== quiere) malA.push(l + ' «' + q + '»: ' + (m && m.id)); }); }
    prueba('51: el asistente explica cómo se corrige una anotación, con el nombre de sus botones, y lo encuentra quien lo pregunta, en los once idiomas (55 preguntas, dos de cada cinco de anotar y de borrar)', !malA.length, malA.slice(0, 5).join(' · '));
  }

  // 52. (27-12-2026) LA SESIÓN DE HOY NO CAMBIA A MITAD DEL ENTRENAMIENTO. El primer ejercicio de 12 de las 68 sesiones está también en otra: al
  //     anotarlo, la tarjeta saltaba a esa otra (con la B empezada, a la A), y al día siguiente volvía a tocar la que ya se había hecho. Y con la
  //     primera serie anotada se borraban todos los «Hoy no» de lo que se trabajó ayer
  {
    const fs = require('fs'), path = require('path'), vm = require('vm'), RU = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', 'rutinas.json'), 'utf8')), S52 = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8');
    const dia52 = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
    const filas52 = (n, id, k) => RU.x[id][0].map((g, q) => ({ d: dia52(n), g, n: 3, t: Date.now() - 9e8 + n * 864e5 + (k || 0) * 1000 + q, e: id })), grupos52 = {};
    RU.s.forEach(s => (grupos52[s.si + ' ' + s.n] = grupos52[s.si + ' ' + s.n] || []).push(s)); Object.values(grupos52).forEach(g => g.sort((a, b) => a.l < b.l ? -1 : 1));
    /* sin navegador: la función que elige la sesión, la del propio módulo, con las 68 en todos sus pasos */
    const x52 = { st: { series: [], sitio: '', nivel: 0 }, RUT: { s: RU.s }, hoy: () => dia52(0), nivelRut: () => x52.st.nivel }; vm.createContext(x52);
    vm.runInContext(S52.slice(S52.indexOf('  function sesionesDe('), S52.indexOf('  /* al menos un día de descanso total')), x52);
    const elige = (q, series) => { x52.st = { sitio: q.si, nivel: q.n, series }; const r = x52.sesionHoy(); return r.s.id + (r.deHoy ? ' (hoy)' : ''); }, mal52 = [[], [], [], []]; let pasos52 = 0, unos52 = 0;
    for (const ss of Object.values(grupos52)) ss.forEach((q, i) => { const N = ss.length, ant = ss[(i + N - 1) % N], sig = ss[(i + 1) % N], antes = ant.e.flatMap((z, k) => filas52(-3, z[0], k)), va = [];
      if (elige(q, antes) !== q.id) mal52[0].push(q.id + ': ' + elige(q, antes));
      q.e.forEach((z, k) => { va.push(...filas52(0, z[0], k)); pasos52++; const r = elige(q, antes.concat(va)); if (r !== q.id + ' (hoy)') mal52[1].push(q.id + ' tras ' + (k + 1) + ': ' + r); });
      const uno = elige(q, antes.concat(filas52(-1, q.e[0][0]))); if (uno !== sig.id) mal52[2].push(q.id + ', al día siguiente: ' + uno);
      /* empezando por cualquiera de los suyos, titular o alternativa */
      q.e.forEach(z => [z[0]].concat(z[2]).forEach(a => { unos52++; const r = elige(q, antes.concat(filas52(0, a))); if (r !== q.id + ' (hoy)') mal52[3].push(q.id + ' con ' + a + ': ' + r); })); });
    prueba('52: en las 68 sesiones, con la anterior hecha hace tres días toca la siguiente, y sigue siendo ella tras anotar cada ejercicio, del primero al último (' + pasos52 + ' pasos)', RU.s.length === 68 && !mal52[0].length && !mal52[1].length, mal52[0].concat(mal52[1]).slice(0, 14).join(' · '));
    prueba('52: …también si empieza por cualquier otro de los suyos, o por una alternativa (' + unos52 + ' comienzos)', unos52 > 1000 && !mal52[3].length, mal52[3].slice(0, 14).join(' · '));
    prueba('52: …y si solo se hizo su primer ejercicio, al día siguiente toca la que viene después, no la misma otra vez', !mal52[2].length, mal52[2].slice(0, 14).join(' · '));
    const [A52, B52] = grupos52['gimnasio 1'], soloA = A52.e.map(z => z[0]).filter(id => !B52.e.some(z => z[0] === id || z[2].includes(id)));
    prueba('52: si se anotan más ejercicios de otra que de la que tocaba, la sesión de hoy es esa otra', soloA.length >= 2 && elige(B52, A52.e.flatMap((z, k) => filas52(-3, z[0], k)).concat(filas52(0, soloA[0], 0), filas52(0, soloA[1], 1))) === A52.id + ' (hoy)', soloA.join());

    /* en la pantalla: la tarjeta, antes y después de anotar en la ficha de verdad */
    const c52 = await contexto(b), p52 = await c52.newPage(), e52 = []; vigilar(p52, e52); await abrirApp(p52); await p52.evaluate(() => abrirCuerpo({ modo: 'musculos' })); await p52.waitForFunction(() => window.TG_CUERPO && TG_CUERPO.abierto());
    const pon52 = async (q, series) => { await p52.evaluate(s => { localStorage.setItem('tenerife.cuerpo', JSON.stringify(s)); TG_CUERPO.abrir(); if (document.getElementById('tgc-plan-btn').getAttribute('aria-expanded') !== 'true') document.getElementById('tgc-plan-btn').click(); }, { v: 1, estRev: 1, matRev: 1, sitio: q.si, nivel: q.n, series });
      await p52.waitForFunction(() => document.querySelectorAll('#tgc-ses-lista > li').length > 0 || !document.getElementById('tgc-plan-tit').hidden, null, { timeout: 15000 }); await p52.waitForTimeout(150); };
    const L52 = () => p52.evaluate(() => ({ ses: document.getElementById('tgc-ses').hidden ? 'sin sesión' : document.getElementById('tgc-ses-nom').textContent, res: document.getElementById('tgc-plan-resumen').textContent, no: [...document.querySelectorAll('#tgc-ses-lista > li')].filter(li => li.querySelector('.tgc-ses-no')).map(li => li.querySelector('.tgc-ses-ej-btn').dataset.id), ids: [...document.querySelectorAll('#tgc-ses-lista .tgc-ses-ej-btn')].map(x => x.dataset.id) }));
    const hechaA = n => A52.e.flatMap((z, k) => filas52(n, z[0], k));
    await pon52(B52, hechaA(-3)); const v1 = await L52();
    await p52.evaluate(id => document.querySelector('#tgc-ses-lista [data-id="' + id + '"]').click(), B52.e[0][0]); await p52.waitForTimeout(300); await p52.evaluate(() => document.getElementById('tgc-ej-guardar').click()); await p52.waitForTimeout(200); await p52.evaluate(() => document.getElementById('tgc-ej-cerrar').click()); await p52.waitForTimeout(300); const v2 = await L52();
    prueba('52: en la tarjeta: toca la B, se anota su primer ejercicio en su ficha (' + B52.e[0][0] + ', que también está en la A) y la tarjeta sigue en la B', v1.ses === 'Sesión B · Inicial' && v2.ses === v1.ses && v2.res === v1.res && JSON.stringify(v2.ids) === JSON.stringify(v1.ids), JSON.stringify([v1.ses, v2.ses, v2.res]));
    /* lo de ayer descansa hoy, antes y después de empezar */
    const AYER = 'prensa-piernas', gA = RU.x[AYER][0], cansa = B52.e.map(z => z[0]).filter(id => RU.x[id][0].some(g => gA.includes(g))), libre = B52.e.map(z => z[0]).find(id => !cansa.includes(id));
    await pon52(B52, filas52(-1, AYER)); const w1 = await L52(); await pon52(B52, filas52(-1, AYER).concat(filas52(0, libre))); const w2 = await L52();
    prueba('52: lo que trabajó ayer lleva «Hoy no» antes de empezar la sesión y también con una serie ya anotada (' + cansa.join(', ') + ')', cansa.length > 0 && w1.ses === 'Sesión B · Inicial' && w2.ses === w1.ses && JSON.stringify(w1.no) === JSON.stringify(cansa) && JSON.stringify(w2.no) === JSON.stringify(cansa), JSON.stringify([w1.no, w2.no]));
    await pon52(B52, filas52(-1, AYER).concat(filas52(0, cansa[0]))); const w3 = await L52();
    prueba('52: …y si aun así lo hace, ese ya no lo lleva', w3.ses === w1.ses && JSON.stringify(w3.no) === JSON.stringify(cansa.slice(1)), JSON.stringify(w3));
    await pon52(B52, hechaA(-1)); const y1 = await L52(); await pon52(B52, hechaA(-1).concat(filas52(0, B52.e[1][0]))); const y2 = await L52(); const con = B52.e.findIndex(z => z[2].length); await pon52(B52, hechaA(-1).concat(filas52(0, B52.e[con][2][0]))); const y3 = await L52(), quedan = k => B52.e.map(z => z[0]).filter((id, i) => i !== k);
    prueba('52: con toda la sesión trabajada ayer, «Hoy, descanso»; si aun así empieza, con uno suyo o con una alternativa, la sesión se queda en pantalla y los demás llevan «Hoy no»', y1.ses === 'sin sesión' && /descanso/.test(y1.res) && y2.ses === 'Sesión B · Inicial' && JSON.stringify(y2.no) === JSON.stringify(quedan(1)) && con >= 0 && y3.ses === y2.ses && JSON.stringify(y3.no) === JSON.stringify(quedan(con)), JSON.stringify([y1, y2, y3]).slice(0, 500));
    /* lo que se hace hoy no cansa a lo que queda de la misma sesión: una con dos ejercicios del mismo grupo */
    const par52 = RU.s.filter(q => q.si === 'gimnasio').map(q => { for (const [i, z] of q.e.entries()) { const o = q.e.slice(i + 1).find(y => RU.x[y[0]][0].some(g => RU.x[z[0]][0].includes(g))); if (o) return [q, z[0], o[0]]; } return null; }).find(Boolean), ssP = grupos52[par52[0].si + ' ' + par52[0].n], antP = ssP[(ssP.indexOf(par52[0]) + ssP.length - 1) % ssP.length];
    await pon52(par52[0], antP.e.flatMap((z, k) => filas52(-3, z[0], k)).concat(filas52(0, par52[1]))); const z1 = await L52();
    prueba('52: lo que se hace hoy no pone «Hoy no» a lo que queda de la sesión, aunque sea del mismo grupo (' + par52[1] + ' y ' + par52[2] + ')', z1.ids.includes(par52[2]) && !z1.no.length, JSON.stringify([par52[0].id, z1]));
    /* …y lo que se hizo hoy fuera de la sesión, sí */
    await pon52(B52, [{ d: dia52(0), g: gA[0], n: 3, t: Date.now() - 1e6 }]); const z2 = await L52(), deG = (z2.ses === 'Sesión A · Inicial' ? A52 : B52).e.map(z => z[0]).filter(id => RU.x[id][0].includes(gA[0]));
    const otro52 = z2.ids.find(id => !deG.includes(id)); await pon52(B52, [{ d: dia52(0), g: gA[0], n: 3, t: Date.now() - 1e6 }].concat(RU.x[otro52][0].map((g, q) => ({ d: dia52(0), g, n: 1, t: Date.now() - 1e4 + q, e: otro52 })))); const z4 = await L52();
    prueba('52: si hoy ya anotó ese grupo por su cuenta, lo suyo lleva «Hoy no» antes de empezar la sesión y también después de anotar la primera serie', deG.length > 0 && JSON.stringify(z2.no) === JSON.stringify(deG) && z4.ses === z2.ses && JSON.stringify(z4.no) === JSON.stringify(deG), JSON.stringify([z2, z4]));
    await pon52(B52, hechaA(-3).concat([{ d: dia52(-1), g: 'cuadriceps', n: 1, t: Date.now() - 9e7, e: 'estiramiento-cuadriceps-de-pie', est: 1 }])); const z3 = await L52();
    prueba('52: un estiramiento de ayer no pone «Hoy no»: no es fuerza', z3.ses === 'Sesión B · Inicial' && B52.e.some(z => RU.x[z[0]][0].includes('cuadriceps')) && !z3.no.length, JSON.stringify(z3));
    prueba('52: sin errores de página', e52.length === 0, e52.join(' | ')); await c52.close();
  }

  // 53. (27-12-2026) LA SESIÓN, EJERCICIO A EJERCICIO: «Empezar la sesión», cada serie con un toque (las mismas filas que la ficha), el descanso de la
  //     pauta contado por la hora, el cronómetro de lo que se aguanta, las alternativas, «Deshacer», terminar, dejarla y volver, y a medianoche.
  //     Con un reloj de la prueba (las 10 de la mañana) y un sonido, una vibración y una pantalla encendida que apuntan lo que se les pide
  {
    const fs = require('fs'), path = require('path'), vm = require('vm'), RU = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', 'rutinas.json'), 'utf8')), S53 = fs.readFileSync(path.join(__dirname, '..', 'modulos', 'cuerpo.js'), 'utf8');
    const las10 = new Date(); las10.setHours(10, 0, 0, 0); const SES = id => RU.s.find(s => s.id === id), J = JSON.stringify;
    const dia53 = n => { const d = new Date(las10); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
    const filas53 = (n, id, k, mas) => RU.x[id][0].map((g, q) => Object.assign({ d: dia53(n), g, n: 2, t: las10.getTime() + n * 864e5 + (k || 0) * 1000 + q, e: id }, mas || {}));

    /* sin navegador: en qué hueco cuenta cada ejercicio, con la función del propio módulo y las 68 sesiones */
    const x53 = { notas: {} }; vm.createContext(x53); vm.runInContext('function notasEj(id) { return notas[id] || []; }\n' + S53.slice(S53.indexOf('  function seriesDeSesion('), S53.indexOf('  function guiaEjs(')), x53);
    const cuenta53 = (q, id, alt) => { x53.notas = { [id]: [{ d: 'hoy', n: 2, t: 5 }, { d: 'ayer', n: 9, t: 1 }] }; return x53.seriesDeSesion(q.e.map(z => ({ id: z[0], alts: z[2], p: RU.p[z[1]] })), alt || null, 'hoy').map(o => o.n); }, malos53 = []; let casos53 = 0;
    RU.s.forEach(q => q.e.forEach((z, k) => { const solo = (n, i) => n.every((v, j) => v === (j === i ? 2 : 0)), prim = a => q.e.findIndex(y => y[2].includes(a)); casos53 += 1 + 2 * z[2].length;
      if (!solo(cuenta53(q, z[0]), k)) malos53.push(q.id + ' ' + z[0]);
      z[2].forEach(a => { if (!solo(cuenta53(q, a), prim(a))) malos53.push(q.id + ' ' + a); if (!solo(cuenta53(q, a, { [z[0]]: a }), k)) malos53.push(q.id + ' ' + a + ' elegido en ' + z[0]); }); }));
    prueba('53: en las 68 sesiones, cada titular cuenta en su hueco, cada alternativa en el que se eligió (o en el primero que la tiene), y lo de ayer en ninguno (' + casos53 + ' casos)', casos53 > 2000 && !malos53.length, malos53.slice(0, 10).join(' · '));

    const FALSO53 = () => {
      window.__s = { pitidos: 0, vibra: 0, vela: 0, suelta: 0, audios: 0, cerrados: 0 }; const f = () => {};
      window.AudioContext = window.webkitAudioContext = class { constructor() { this.state = 'running'; this.currentTime = 0; this.destination = {}; __s.audios++; } resume() { return Promise.resolve(); } close() { __s.cerrados++; this.state = 'closed'; return Promise.resolve(); }
        createOscillator() { return { frequency: {}, connect: f, start() { __s.pitidos++; }, stop: f }; } createGain() { return { gain: { setValueAtTime: f, exponentialRampToValueAtTime: f }, connect: f }; } };
      Object.defineProperty(navigator, 'vibrate', { configurable: true, value: () => { __s.vibra++; return true; } });
      Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request: () => { __s.vela++; return Promise.resolve({ released: false, release() { if (!this.released) { this.released = true; __s.suelta++; } return Promise.resolve(); }, addEventListener: f }); } } });
    };
    const abre53 = async (opc, hora) => { const c = await contexto(b, opc), p = await c.newPage(), e = []; vigilar(p, e); await c.addInitScript(FALSO53); await p.clock.install({ time: hora || las10 }); await abrirApp(p); return { c, p, e }; };
    const pon53 = async (p, id, series) => { const q = SES(id); if (await p.evaluate(() => !!window.TG_CUERPO && TG_CUERPO.abierto() && (TG_CUERPO.cerrar(), true))) await p.waitForTimeout(250); await p.evaluate(s => { localStorage.setItem('tenerife.cuerpo', JSON.stringify(s)); return abrirCuerpo({ modo: 'musculos' }); }, { v: 1, estRev: 1, matRev: 1, sitio: q.si, nivel: q.n, material: ['mancuernas', 'disco', 'banda', 'banco', 'barra', 'garrafas', 'mochila', 'silla', 'pared', 'toalla', 'esterilla', 'botella', 'bolsa', 'escalon'], series: series || [] });
      await p.waitForFunction(() => window.TG_CUERPO && TG_CUERPO.abierto()); await p.evaluate(() => { const x = document.getElementById('tgc-plan-btn'); if (x.getAttribute('aria-expanded') !== 'true') x.click(); }); await p.waitForFunction(() => document.querySelectorAll('#tgc-ses-lista > li').length > 0 || !document.getElementById('tgc-plan-tit').hidden, null, { timeout: 15000 }); await p.waitForTimeout(120); };
    /* con la sesión anterior del grupo hecha hace tres días, toca esta */
    const antes53 = id => { const q = SES(id), ss = RU.s.filter(z => z.si === q.si && z.n === q.n && !!z.tope === !!q.tope).sort((a, z) => a.l < z.l ? -1 : 1), a = ss[(ss.indexOf(q) + ss.length - 1) % ss.length]; return a === q ? [] : a.e.flatMap((z, k) => filas53(-3, z[0], k)); };
    const G53 = p => p.evaluate(() => { const $ = id => document.getElementById(id), v = id => !!$(id) && $(id).getClientRects().length > 0, t = id => v(id) ? $(id).textContent.replace(/\s+/g, ' ').trim() : '', a = document.activeElement, s = JSON.parse(localStorage.getItem('tenerife.cuerpo') || '{}'), r = $('tgc-guia-si').getBoundingClientRect(), D = new Date(), d = D.getFullYear() + '-' + String(D.getMonth() + 1).padStart(2, '0') + '-' + String(D.getDate()).padStart(2, '0');
      return { abierta: v('tgc-pag-guia'), panel: !!window.TG_CUERPO && TG_CUERPO.abierto(), num: t('tgc-guia-num'), nom: t('tgc-guia-nom'), pauta: t('tgc-guia-pauta'), ultima: t('tgc-guia-ultima'), tit: t('tgc-guia-stit') || t('tgc-guia-rtit'), cifra: t('tgc-guia-cifra'), si: t('tgc-guia-si'), oro: $('tgc-guia-si').classList.contains('gold'), otro: t('tgc-guia-otro'), dice: t('tgc-guia-dice'), deshacer: v('tgc-guia-deshacer'),
        reps: v('tgc-guia-reps') ? $('tgc-guia-reps').value : null, gris: $('tgc-guia-reps').placeholder, kg: v('tgc-guia-kg') ? $('tgc-guia-kg').value : null, crono: t('tgc-guia-crono'), segs: [...$('tgc-guia-segs').children].map(x => x.className).join('|'), foco: a ? a.id : '', sitio: [Math.round(r.top), Math.round(r.bottom)], fin: t('tgc-guia-fin-tit'),
        filas: (s.series || []).filter(x => x.e && x.d === d).map(x => x.e + '/' + x.g + ' ' + x.n + (x.r ? ' r' + x.r : '') + (x.kg ? ' kg' + x.kg : '')), boton: t('tgc-ses-guia'), hecha: t('tgc-ses-hecha'), historia: (history.state || {}).tgCuerpoGuia, s: Object.assign({}, window.__s) }; });
    /* un toque de verdad (con el botón a la vista y sin nada encima), pasado el rato en que el botón cambia */
    /* los segundos que marca el reloj. Entre un toque y la mirada pasan segundos de verdad (más, con la máquina cargada), y el reloj de la prueba también los
       cuenta: «queda» deja hasta diez; y para llegar al final de un descanso se avanza lo que marca, ni más ni menos */
    const seg = x => x.cifra.split(':').reduce((s, v) => s * 60 + +v, 0), queda = (x, n) => /^\d+:\d\d$/.test(x.cifra) && seg(x) <= n && seg(x) >= n - 10, lleva = (x, a, b) => / s$/.test(x.cifra) && parseInt(x.cifra, 10) >= a && parseInt(x.cifra, 10) <= b;
    const toca53 = async (p, s) => { await p.clock.fastForward(750); await p.click(s[0] === '#' || s[0] === '.' ? s : '#' + s, { timeout: 6000 }); await p.waitForTimeout(40); };
    const abreG = async p => { await p.evaluate(() => document.getElementById('tgc-ses-guia').scrollIntoView({ block: 'center' })); await toca53(p, 'tgc-ses-guia'); await p.waitForFunction(() => !document.getElementById('tgc-pag-guia').hidden); await p.evaluate(() => Promise.all(document.getElementById('tgc-hoja').getAnimations().map(a => a.finished.catch(() => 0)))); await p.waitForTimeout(40); };
    const cierra53 = async p => { await p.click('#tgc-guia-cerrar'); await p.waitForTimeout(160); };

    const parte53 = (nombre, f) => f().catch(x => prueba('53: ' + nombre + ', hasta el final', false, String(x && x.message || x).slice(0, 300)));
    await Promise.all([
      /* A. de la tarjeta a la última serie, en un móvil normal */
      parte53('la sesión entera', async () => {
        const { c, p, e } = await abre53(), A = SES('gimnasio-1-a'), uno = A.e[0][0], [g1, g2] = RU.x[uno][0], antes = antes53('gimnasio-1-a').concat(filas53(-9, uno, 0, { n: 3, r: 10, kg: 40 }));
        await pon53(p, 'gimnasio-1-a', antes);
        const t0 = await p.evaluate(() => { const r = q => document.querySelector(q).getBoundingClientRect(); return { txt: document.getElementById('tgc-ses-guia').textContent.trim(), encima: r('#tgc-ses-guia').bottom <= r('#tgc-ses-lista').top && r('#tgc-ses-guia').top >= r('#tgc-ses-calentar').bottom - 1, hecha: document.getElementById('tgc-ses-hecha').hidden, nombres: [...document.querySelectorAll('#tgc-ses-lista .tgc-ses-ej-btn')].map(x => (x.querySelector('.tgc-ses-ej-nom') || x).textContent.replace(/^\d+\.\s*/, '').replace('🎬', '').trim()), pautas: [...document.querySelectorAll('#tgc-ses-lista .tgc-ses-ej-pauta')].map(x => x.textContent.trim()), h: history.length }; });
        prueba('53: en la tarjeta de la sesión, encima de los ejercicios, «Empezar la sesión»', t0.txt === 'Empezar la sesión' && t0.encima && t0.hecha, J(t0));
        await abreG(p); const a1 = await G53(p), rol = await p.evaluate(() => { const h = document.getElementById('tgc-hoja'); return [h.getAttribute('role'), h.getAttribute('aria-labelledby'), document.getElementById('tgc-guia-ant').disabled, document.getElementById('tgc-guia-sig').disabled, h.scrollTop]; });
        prueba('53: la primera: «Ejercicio 1 de 10», su nombre y su pauta como en la tarjeta, la última vez, y las repeticiones y el peso de la última vez ya puestos', a1.abierta && a1.num === 'Ejercicio 1 de 10' && t0.nombres[0].includes(a1.nom) && a1.pauta === t0.pautas[0] && a1.ultima === 'La última vez, hace 9 días: 3 × 10 con 40 kg' && a1.reps === '10' && a1.kg === '40' && a1.tit === 'Serie 1 de 2–3' && a1.si === 'Serie hecha' && a1.oro && a1.otro === '' && a1.dice === '' && !a1.deshacer && a1.segs === ' es' + '|'.repeat(9), J([a1, t0.nombres[0]]));
        prueba('53: …el foco, en el nombre; la hoja, con ese nombre; «Ejercicio anterior», apagado; y se pide que la pantalla no se apague', a1.foco === 'tgc-guia-nom' && J(rol) === J(['dialog', 'tgc-guia-nom', true, false, 0]) && a1.s.vela === 1 && a1.s.audios === 1, J([a1.foco, rol, a1.s]));
        /* la primera serie: dos toques seguidos en el mismo botón anotan una sola */
        await p.clock.fastForward(750); await p.evaluate(() => { const x = document.getElementById('tgc-guia-si'); x.click(); x.click(); }); await p.waitForTimeout(40); const a2 = await G53(p);
        const cruda = await p.evaluate(id => JSON.parse(localStorage.getItem('tenerife.cuerpo')).series.filter(x => x.e === id).slice(-2), uno);
        prueba('53: «Serie hecha», aunque se le dé dos veces seguidas, anota UNA serie, en sus dos grupos, y empieza el descanso: 1:00, el menor de «1–2 min»', J(a2.filas) === J([uno + '/' + g1 + ' 1 r10 kg40', uno + '/' + g2 + ' 1 r10 kg40']) && a2.tit === 'Descanso: 1–2 min' && queda(a2, 60) && a2.si === 'Saltar el descanso' && !a2.oro && a2.dice === 'Serie 1 anotada.' && a2.deshacer && a2.otro === '', J(a2));
        prueba('53: …con el botón en el mismo sitio, y el ejercicio a medias en la raya', J(a2.sitio) === J(a1.sitio) && a2.segs.startsWith('ya es|'), J([a1.sitio, a2.sitio, a2.segs]));
        /* el descanso: alargarlo, dejarlo acabar y el siguiente */
        await toca53(p, 'tgc-guia-desc-mas'); const a3 = await G53(p); for (let k = 0; k < 7; k++) await p.evaluate(() => document.getElementById('tgc-guia-desc-menos').click()); const a4 = await G53(p); for (let k = 0; k < 2; k++) await p.evaluate(() => document.getElementById('tgc-guia-desc-mas').click());
        await p.clock.fastForward(30000); await p.waitForTimeout(60); const a5 = await G53(p);
        prueba('53: «+15 s» lo alarga y «−15 s» lo acorta, hasta 15 segundos y no menos', queda(a3, 75) && queda(a4, 15) && /^Descanso/.test(a3.tit) && a2.s.pitidos === 0, J([a3.cifra, a4.cifra]));
        await p.clock.fastForward(seg(a5) * 1000 + 300); await p.waitForTimeout(60); const a6 = await G53(p);
        prueba('53: al acabar el descanso, dos pitidos y una vibración, «Serie 2 de 2–3» y «Descanso terminado. Serie 2, cuando quiera.»', (/^Descanso/.test(a5.tit) ? a6.s.pitidos === 2 && a6.s.vibra === 1 : a5.s.pitidos === 2) && a6.tit === 'Serie 2 de 2–3' && a6.dice === 'Descanso terminado. Serie 2, cuando quiera.' && !a6.deshacer && a6.si === 'Serie hecha' && J(a6.sitio) === J(a1.sitio), J([a5, a6]));
        /* la segunda, igual: suma en la misma anotación; y el descanso, el que se dejó puesto (45 s) */
        await toca53(p, 'tgc-guia-si'); const a7 = await G53(p);
        prueba('53: la segunda, con lo mismo, suma en la misma anotación (2 × 10 con 40 kg), y el descanso de este ejercicio se queda como se dejó (45 s)', J(a7.filas) === J([uno + '/' + g1 + ' 2 r10 kg40', uno + '/' + g2 + ' 2 r10 kg40']) && queda(a7, 45) && a7.otro === 'Siguiente ejercicio' && a7.segs.startsWith('si es|'), J(a7));
        await toca53(p, 'tgc-guia-si'); const a8 = await G53(p); await p.fill('#tgc-guia-kg', '42,5'); await toca53(p, 'tgc-guia-reps-mas'); await toca53(p, 'tgc-guia-si'); const a9 = await G53(p);
        prueba('53: «Saltar el descanso» pasa a la serie 3, sin pitido; con otro peso y otra repetición, una anotación nueva; y con las 3, hecho: «Siguiente ejercicio»', a8.tit === 'Serie 3 de 2–3' && a8.s.pitidos === 2 && J(a9.filas.slice(2)) === J([uno + '/' + g1 + ' 1 r11 kg42.5', uno + '/' + g2 + ' 1 r11 kg42.5']) && a9.filas[0].endsWith(' 2 r10 kg40') && a9.tit === '3 series' && a9.si === 'Siguiente ejercicio' && a9.oro && a9.otro === 'Otra serie' && a9.cifra === '' && a9.reps === null, J([a8, a9]));
        prueba('53: el botón grande no se mueve en toda la sesión: en la serie, en el descanso, con «Siguiente ejercicio» debajo y con el ejercicio hecho', [a2, a6, a7, a8, a9].every(x => J(x.sitio) === J(a1.sitio)), J([a1, a2, a6, a7, a8, a9].map(x => x.sitio)));
        await toca53(p, 'tgc-guia-otro'); const b1 = await G53(p); await toca53(p, 'tgc-guia-si'); const b2 = await G53(p); await toca53(p, 'tgc-guia-deshacer'); const b3 = await G53(p);
        prueba('53: «Otra serie» deja hacer la cuarta («Serie 4»), con los campos como estaban, y «Deshacer» quita solo esa', b1.tit === 'Serie 4' && b1.reps === '11' && b1.kg === '42,5' && b2.tit === '4 series' && b2.filas[2].endsWith(' 2 r11 kg42.5') && b3.tit === '3 series' && b3.filas[2].endsWith(' 1 r11 kg42.5') && b3.filas[3].endsWith(' 1 r11 kg42.5') && !b3.deshacer && b3.dice === '' && b3.foco === 'tgc-guia-si', J([b1, b2, b3]));
        /* el segundo ejercicio: nunca anotado */
        await toca53(p, 'tgc-guia-si'); const d1 = await G53(p); await toca53(p, 'tgc-guia-reps-mas'); const d2 = await G53(p); await toca53(p, 'tgc-guia-reps-mas'); await toca53(p, 'tgc-guia-reps-menos'); const d3 = await G53(p);
        prueba('53: el siguiente, nunca anotado: sin ninguna cifra puesta (en gris, 8–12); «+» pone la primera, 8', d1.num === 'Ejercicio 2 de 10' && d1.foco === 'tgc-guia-nom' && d1.reps === '' && d1.gris === '8–12' && d1.kg === '' && d1.ultima === '' && d1.tit === 'Serie 1 de 2–3' && d2.reps === '8' && d3.reps === '8', J([d1, d2.reps, d3.reps]));
        const nada = d1.filas.length; await p.fill('#tgc-guia-kg', 'mucho'); await toca53(p, 'tgc-guia-si'); const d4 = await G53(p), mal4 = await p.getAttribute('#tgc-guia-kg', 'aria-invalid'); await p.fill('#tgc-guia-kg', '', { timeout: 3000 }).catch(() => {}); await p.fill('#tgc-guia-reps', '900', { timeout: 3000 }).catch(() => {}); await toca53(p, 'tgc-guia-si'); const d5 = await G53(p);
        prueba('53: con un peso o unas repeticiones que no valen no anota nada, lo dice y va al campo', d4.filas.length === nada && mal4 === 'true' && d4.dice.length > 20 && d4.foco === 'tgc-guia-kg' && !d4.cifra && d5.filas.length === nada && d5.foco === 'tgc-guia-reps' && d5.dice === d4.dice, J([d4, d5, mal4]));
        await p.fill('#tgc-guia-reps', ''); await toca53(p, 'tgc-guia-si'); const d6 = await G53(p), cr6 = await p.evaluate(id => JSON.parse(localStorage.getItem('tenerife.cuerpo')).series.filter(x => x.e === id).slice(-1)[0], A.e[1][0]); await toca53(p, 'tgc-guia-deshacer'); const d7 = await G53(p);
        prueba('53: con los campos vacíos se anota la serie sin cifras; «Deshacer» la quita entera, para el descanso y vuelve a «Serie 1»', d6.filas.length === nada + RU.x[A.e[1][0]][0].length && J(Object.keys(cr6).sort()) === J(['d', 'e', 'g', 'n', 't']) && /^Descanso/.test(d6.tit) && d7.filas.length === nada && d7.tit === 'Serie 1 de 2–3' && d7.cifra === '' && !d7.deshacer, J([d6, cr6, d7]));
        /* las mismas filas que la ficha */
        const claves = Object.keys(cruda[0]).sort().join() + '|' + (cruda[1].t - cruda[0].t);
        await cierra53(p); await p.evaluate(id => document.querySelector('#tgc-ses-lista [data-id="' + id + '"]').click(), uno); await p.waitForTimeout(250); await p.evaluate(() => { document.getElementById('tgc-ej-reps').value = '7'; document.getElementById('tgc-ej-kg').value = '50'; document.getElementById('tgc-ej-guardar').click(); }); await p.waitForTimeout(120);
        const deF = await p.evaluate(id => JSON.parse(localStorage.getItem('tenerife.cuerpo')).series.filter(x => x.e === id).slice(-2), uno); await p.evaluate(() => document.getElementById('tgc-ej-cerrar').click()); await p.waitForTimeout(200);
        prueba('53: lo que guarda es lo mismo que guarda la ficha: las mismas filas, con los mismos datos', deF[0].kg === 50 && Object.keys(deF[0]).sort().join() + '|' + (deF[1].t - deF[0].t) === claves, J([claves, deF]));
        /* al volver: «Seguir», en el primero que falta; las flechas, de uno en uno; una alternativa */
        const s1 = await G53(p); await abreG(p); const s2 = await G53(p); await p.click('#tgc-guia-sig'); const s3 = await G53(p); await p.click('#tgc-guia-ant'); await p.click('#tgc-guia-ant'); const s4 = await G53(p);
        prueba('53: al cerrarla, el botón dice «Seguir con la sesión»; vuelve al primero que falta (el 2), y las flechas van de uno en uno', s1.boton === 'Seguir con la sesión' && s2.num === 'Ejercicio 2 de 10' && s3.num === 'Ejercicio 3 de 10' && s4.num === 'Ejercicio 1 de 10' && s4.si === 'Siguiente ejercicio', J([s1.boton, s2.num, s3.num, s4.num, s4.si]));
        await toca53(p, 'tgc-guia-si'); await toca53(p, 'tgc-guia-si'); await toca53(p, 'tgc-guia-si'); await toca53(p, 'tgc-guia-si'); const s5 = await G53(p); await toca53(p, 'tgc-guia-otro'); const s6 = await G53(p);
        prueba('53: desde el mínimo de la pauta se puede seguir sin esperar: «Siguiente ejercicio», debajo del botón, y el descanso no pasa al siguiente', /^Descanso/.test(s5.tit) && s5.otro === 'Siguiente ejercicio' && s6.num === 'Ejercicio 3 de 10' && s6.tit === 'Serie 1 de 2–3' && s6.cifra === '' && s6.segs.startsWith('si|si| es|'), J([s5.tit, s5.otro, s6]));
        const alts = () => p.evaluate(() => [...document.querySelectorAll('#tgc-guia-alts button')].map(x => x.dataset.id)), al1 = await alts(), tres = A.e[2]; await p.evaluate(() => { document.getElementById('tgc-guia-alt').open = true; }); await p.click('#tgc-guia-alts button[data-id="' + tres[2][1] + '"]'); await p.waitForTimeout(60); const s7 = await G53(p), al2 = await alts(); await toca53(p, 'tgc-guia-si'); const s8 = await G53(p); await cierra53(p); await abreG(p); const s9 = await G53(p);
        prueba('53: una alternativa se pone con un toque, se anota ella, cuenta en ese ejercicio, y al volver sigue ella; la de siempre queda entre las alternativas', J(al1) === J(tres[2]) && s7.nom !== s6.nom && s7.num === s6.num && s7.foco === 'tgc-guia-nom' && J(al2) === J([tres[0]].concat(tres[2].filter(x => x !== tres[2][1]))) && s8.filas.slice(-1)[0].startsWith(tres[2][1] + '/') && s8.segs.startsWith('si|si|ya es|') && s9.nom === s7.nom && s9.num === s7.num, J([al1, al2, s7, s8, s9]));
        /* dejarla con el descanso en marcha */
        await p.clock.fastForward(3000); await p.waitForTimeout(40); const s10 = await G53(p), baja = seg(s9) - seg(s10);
        prueba('53: al cerrarla con el descanso en marcha y volver, el descanso sigue por donde va, y el reloj sigue andando', /^Descanso/.test(s9.tit) && /^0:/.test(s9.cifra) && !s9.deshacer && /^Descanso/.test(s10.tit) && baja >= 3, J([s9, s10.tit, s10.cifra])); await cierra53(p); await p.clock.fastForward(20000); await abreG(p); const u1 = await G53(p); await cierra53(p); await p.clock.fastForward(90000); await abreG(p); const u2 = await G53(p);
        prueba('53: …lo que se ha estado fuera cuenta, y si se acabó entretanto, la serie que sigue, sin pitido', /^Descanso/.test(u1.tit) && seg(u1) > 0 && seg(u1) <= 40 && u2.tit === 'Serie 2 de 2–3' && u2.s.pitidos === u1.s.pitidos, J([s9.cifra, u1, u2]));
        await toca53(p, 'tgc-guia-si'); await p.clock.fastForward(600000); await p.waitForTimeout(80); const u3 = await G53(p);
        prueba('53: si el móvil se durmió y el descanso se acabó hace rato, lo dice y no pita', u3.tit === 'Serie 3 de 2–3' && /^Descanso terminado/.test(u3.dice) && u3.s.pitidos === u2.s.pitidos && u3.s.vibra === u2.s.vibra, J([u2.s, u3]));
        /* sin sonido */
        await toca53(p, 'tgc-guia-si'); const n0 = await G53(p); await toca53(p, 'tgc-guia-si'); await toca53(p, 'tgc-guia-si'); await toca53(p, 'tgc-guia-son'); const son = await p.getAttribute('#tgc-guia-son', 'aria-pressed'), so = await G53(p); await p.clock.fastForward(seg(so) * 1000 + 300); await p.waitForTimeout(60); const u4 = await G53(p);
        prueba('53: con «Avisar con sonido» quitado, vibra y no pita', son === 'false' && u4.tit === 'Serie 2 de 2–3' && u4.s.pitidos === n0.s.pitidos && u4.s.vibra === n0.s.vibra + 1, J([son, n0.tit, u4.tit, n0.s, u4.s]));
        for (let k = 0; k < 3; k++) await p.click('#tgc-guia-ant'); const sj = await G53(p); await toca53(p, 'tgc-guia-si'); const sk = await G53(p);
        prueba('53: «Siguiente ejercicio» se salta los que ya están hechos: del 1 al 4', sj.num === 'Ejercicio 1 de 10' && sj.si === 'Siguiente ejercicio' && sk.num === 'Ejercicio 4 de 10' && sk.tit === 'Serie 2 de 2–3', J([sj.num, sj.si, sk.num, sk.tit]));
        /* la hora del móvil, atrasada en medio de un descanso */
        await toca53(p, 'tgc-guia-si'); const sl = await G53(p); await p.clock.fastForward(750); await p.evaluate(() => { const n = Date.now; Date.now = () => n() - 36e5; try { document.getElementById('tgc-guia-si').click(); } finally { Date.now = n; } }); const sm = await G53(p); await toca53(p, 'tgc-guia-deshacer'); const sn = await G53(p);
        prueba('53: si al móvil le atrasan la hora, el botón principal responde igual', /^Descanso/.test(sl.tit) && sm.tit === 'Serie 3 de 2–3' && sn.tit === sk.tit, J([sl.tit, sm.tit, sn.tit]));
        /* las cuatro maneras de cerrarla: solo ella */
        await cierra53(p); const h1 = await p.evaluate(() => ({ l: history.length, s: history.state })), z = []; for (const [que, f] of [['atrás', () => p.goBack()], ['Escape', () => p.keyboard.press('Escape')], ['el velo', () => p.mouse.click(195, 30)], ['la ✕', () => p.click('#tgc-guia-cerrar')]]) try { await abreG(p); const x0 = await G53(p); await f(); await p.waitForTimeout(260); const x1 = await G53(p); z.push(que + ': ' + [x0.abierta, x1.abierta, x1.panel, x1.foco, x1.s.vela - x1.s.suelta, x1.s.audios - x1.s.cerrados, x1.historia === h1.s.tgCuerpoGuia].join()); if (x1.abierta) await cierra53(p); } catch (x) { z.push(que + ': ' + String(x.message).slice(0, 60)); } const h2 = await p.evaluate(() => history.state);
        prueba('53: «atrás», Escape, el velo y la ✕ cierran solo la sesión: «Su cuerpo» sigue, el foco vuelve a su botón, la pantalla ya puede apagarse y el sonido se cierra', z.length === 4 && z.every(x => x.endsWith(': true,false,true,tgc-ses-guia,0,0,true')) && J(h1.s) === J(h2), J([z, h1, h2]));
        /* el último: terminar sin haberlo hecho todo, y volver a uno desde la lista */
        await abreG(p); await p.evaluate(() => { const s = document.getElementById('tgc-guia-sig'); while (!s.disabled) s.click(); }); const w1 = await G53(p); await toca53(p, 'tgc-guia-otro'); const w2 = await G53(p), l2 = await p.evaluate(() => ({ n: document.getElementById('tgc-guia-fin-n').textContent, nom: document.getElementById('tgc-guia-fin-nom').textContent, li: [...document.querySelectorAll('#tgc-guia-fin-l > li')].map(x => (x.querySelector('button') ? 'b ' : 'd ') + x.querySelector('.tgc-guia-fin-que').textContent), lab: document.getElementById('tgc-hoja').getAttribute('aria-labelledby') })); await p.click('#tgc-guia-fin-l > li:nth-child(5) button', { timeout: 3000 }).catch(() => {}); await p.waitForTimeout(60); const w3 = await G53(p);
        prueba('53: en el último, «Terminar la sesión» (aunque falten): lo anotado de cada uno, y lo que falta, «Sin hacer», que lleva a ese ejercicio', w1.num === 'Ejercicio 10 de 10' && w1.otro === 'Terminar la sesión' && w2.fin === 'Sesión terminada' && w2.foco === 'tgc-guia-fin-tit' && l2.lab === 'tgc-guia-fin-tit' && l2.nom === 'Sesión A · Inicial' && l2.n === '10 series · 4 ejercicios' && J(l2.li) === J(['d 2 × 10 con 40 kg · 1 × 11 con 42,5 kg · 1 × 7 con 50 kg', 'd 2 series', 'd 3 series', 'b 1 serie'].concat(Array(6).fill('b Sin hacer'))) && w3.num === 'Ejercicio 5 de 10' && w3.tit === 'Serie 1 de 2–3', J([w1.otro, w2.fin, w2.foco, l2, w3.num]));
        /* en otro idioma, con el descanso en marcha */
        await toca53(p, 'tgc-guia-si'); await p.evaluate(() => { const n = document.getElementById('tgc-guia-nom'); window.__n = [n.textContent]; new MutationObserver(() => __n.push(n.textContent)).observe(n, { childList: true, characterData: true, subtree: true }); setLang('de'); }); await p.waitForTimeout(900); const kn = await p.evaluate(() => __n), k1 = await G53(p); await p.evaluate(() => setLang('es')); await p.waitForTimeout(500); const k2 = await G53(p);
        prueba('53: al cambiar de idioma con ella abierta, todo cambia y el descanso sigue', k1.si === 'Pause überspringen' && k1.num === 'Übung 5 von 10' && k1.nom !== w3.nom && kn.every(x => x === w3.nom || x === k1.nom) && /^Pause/.test(k1.tit) && k2.nom === w3.nom && /^Descanso/.test(k2.tit), J([kn, k1, k2.nom]));
        /* sin sitio para guardar */
        await toca53(p, 'tgc-guia-si'); await p.evaluate(() => { window.__set = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (k === 'tenerife.cuerpo') throw new Error('lleno'); return window.__set.call(this, k, v); }; }); const f0 = await G53(p); await toca53(p, 'tgc-guia-si'); const f1 = await G53(p), av = await p.evaluate(() => [document.getElementById('tgc-toast').classList.contains('show'), document.getElementById('tgc-toast-txt').textContent]); await p.fill('#tgc-guia-kg', '5'); await toca53(p, 'tgc-guia-si'); const fb = await G53(p); await p.evaluate(() => { Storage.prototype.setItem = window.__set; }); await toca53(p, 'tgc-guia-si'); const f2 = await G53(p), de5 = f2.filas.filter(x => x.startsWith(A.e[4][0] + '/'));
        prueba('53: si no se puede guardar, lo dice, no cuenta la serie ni empieza el descanso (sumando a la anterior y con una nueva); y luego anota una, no dos', f0.tit === 'Serie 2 de 2–3' && f1.tit === f0.tit && f1.cifra === '' && fb.tit === f0.tit && fb.cifra === '' && av[0] && av[1].length > 10 && f2.dice === 'Serie 2 anotada.' && de5.length === 2 && / 1$/.test(de5[0]) && / 1 kg5$/.test(de5[1]), J([f0.tit, f1.tit, f1.cifra, fb.tit, av, f2.dice, de5]));
        /* borrar los datos: tampoco queda lo escrito en la sesión */
        await p.fill('#tgc-guia-kg', '77').catch(() => {}); await toca53(p, 'tgc-guia-si'); await p.fill('#tgc-guia-kg', '77'); await cierra53(p); await p.evaluate(() => { document.getElementById('tgc-borrar').click(); document.getElementById('tgc-borrar-si').click(); }); await p.waitForTimeout(150); await pon53(p, 'gimnasio-1-a', []); await abreG(p); await p.evaluate(() => { for (let k = 0; k < 4; k++) document.getElementById('tgc-guia-sig').click(); }); const bo = await G53(p);
        prueba('53: tras «Borrar los datos», la sesión no se acuerda de nada: ni de lo escrito', bo.num === 'Ejercicio 5 de 10' && bo.kg === '' && bo.reps === '' && !bo.filas.length, J(bo));
        prueba('53: sin errores de página (la sesión entera)', e.length === 0, e.join(' | ')); await c.close();
      }),
      /* B. lo que se aguanta, lo que no tiene descanso, el vídeo, terminarla entera, la medianoche y los sellos */
      parte53('el cronómetro, el vídeo y el final', async () => {
        const { c, p, e } = await abre53(), C = SES('calistenia-1-a'), ir = async n => { await p.evaluate(n => { document.getElementById('tgc-guia-nom').focus(); const g = () => +document.getElementById('tgc-guia-num').textContent.match(/\d+/)[0]; let k = 0; while (g() !== n && k++ < 20) document.getElementById(g() < n ? 'tgc-guia-sig' : 'tgc-guia-ant').click(); }, n); await p.waitForTimeout(40); };
        await pon53(p, 'calistenia-1-a', antes53('calistenia-1-a')); await abreG(p); await ir(8); const a1 = await G53(p); await toca53(p, 'tgc-guia-crono'); const a2 = await G53(p); await p.clock.fastForward(5000); await p.waitForTimeout(50); const a3 = await G53(p); await p.clock.fastForward(10000); await p.waitForTimeout(50); const a4 = await G53(p); await p.clock.fastForward(10000); await p.waitForTimeout(50); const a5 = await G53(p);
        prueba('53: lo que se aguanta (colgarse, 10–20 s): su cronómetro, sin repeticiones; «Prepárese», de 5 a 1', a1.crono === 'Cronómetro · 10–20 s' && a1.reps === null && a1.kg === '' && a1.tit === 'Serie 1 de 3–5' && a2.tit === 'Prepárese' && /^[345]$/.test(a2.cifra) && a2.si === 'Serie hecha' && a2.otro === 'Parar' && a2.foco === 'tgc-guia-si', J([a1, a2]));
        prueba('53: …cuenta hacia arriba, con un pitido al empezar, uno a los 10 («puede parar, o seguir hasta 20 s») y dos a los 20', a3.tit === 'Serie 1 de 3–5 · 10–20 s' && lleva(a3, 0, 7) && a3.s.pitidos === 1 && lleva(a4, 10, 17) && a4.dice === '10 s: puede parar, o seguir hasta 20 s.' && a4.s.pitidos === 2 && lleva(a5, 20, 27) && a5.dice === '20 s: ya puede parar.' && a5.s.pitidos === 4 && !a5.filas.length, J([a3, a4, a5]));
        await toca53(p, 'tgc-guia-si'); const a6 = await G53(p); await toca53(p, 'tgc-guia-si'); await toca53(p, 'tgc-guia-crono'); await p.clock.fastForward(9000); await toca53(p, 'tgc-guia-otro'); const a7 = await G53(p);
        prueba('53: …«Serie hecha» la anota y empieza el minuto de descanso; «Parar» no anota nada', J(a6.filas) === J(RU.x['suspension-barra'][0].map(g => 'suspension-barra/' + g + ' 1')) && queda(a6, 60) && a6.dice === 'Serie 1 anotada.' && a7.filas.length === a6.filas.length && a7.tit === 'Serie 2 de 3–5' && a7.crono !== '', J([a6, a7]));
        await ir(10); const p1 = await G53(p); await toca53(p, 'tgc-guia-si'); const p2 = await G53(p);
        prueba('53: la plancha, sin descanso en su pauta: no cuenta ninguno, lo dice, y sigue «Serie 2»', p1.pauta === '2–3 × 10–30 s' && p2.cifra === '' && p2.tit === 'Serie 2 de 2–3' && p2.dice === 'Serie 1 anotada. Este ejercicio no tiene un descanso marcado: siga cuando quiera.' && p2.deshacer, J([p1.pauta, p2]));
        /* el vídeo: encima de la consola, y se para al anotar */
        await ir(1); await toca53(p, 'tgc-guia-vervideo'); await p.waitForSelector('#tgc-guia-video .tgv-escena svg', { timeout: 20000 }); await p.waitForTimeout(500);
        const V = () => p.evaluate(() => { const r = q => document.querySelector(q).getBoundingClientRect(), t = document.querySelector('#tgc-guia-video .tgv'), b = document.getElementById('tgc-guia-vervideo'); return { est: t ? t.getAttribute('data-estado') : null, txt: b.textContent.replace('🎬', '').trim(), exp: b.getAttribute('aria-expanded'), cabe: t ? r('#tgc-guia-video .tgv-mandos').bottom <= r('#tgc-guia-consola').top + 1 && r('#tgc-guia-video .tgv-escena').top >= r('#tgc-hoja').top - 1 : null, px: t ? [r('#tgc-hoja').top, r('#tgc-guia-video .tgv-escena').top, r('#tgc-guia-video .tgv-mandos').bottom, r('#tgc-guia-consola').top].map(Math.round) : null, ficha: document.getElementById('tgc-ej-video').childElementCount }; });
        for (let k = 0, y0 = -1, igual = 0; k < 75 && igual < 4; k++) { const y = await p.evaluate(() => document.getElementById('tgc-hoja').scrollTop); igual = y > 0 && y === y0 ? igual + 1 : 0; y0 = y; await p.waitForTimeout(80); }      /* baja hasta él poco a poco: hasta que se para */
        const v1 = await V(); await toca53(p, 'tgc-guia-si'); const v2 = await V(), g2 = await G53(p); await p.evaluate(() => { document.getElementById('tgc-hoja').scrollTop = 0; }); await p.click('#tgc-guia-sig'); await p.waitForTimeout(80); const v3 = await V();
        prueba('53: el vídeo del ejercicio se abre ahí mismo, entero encima del botón; al anotar la serie se para, y con otro ejercicio se quita', v1.est && !/pausa|inicio/.test(v1.est) && v1.txt === 'Cerrar el vídeo' && v1.exp === 'true' && v1.cabe === true && v1.ficha === 0 && /pausa/.test(v2.est) && /^Descanso/.test(g2.tit) && v3.est === null && v3.txt === 'Ver el vídeo' && v3.exp === 'false', J([v1, v2, g2.tit, v3]));
        /* en otro idioma, con el vídeo abierto y los textos del nuevo aún de camino: hasta que llegan, como estaba; y entonces, todo a la vez */
        const DE53 = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'cuerpo', 'ejercicios-de.json'), 'utf8'))[C.e[0][0]]; let llega; const camino = new Promise(r => { llega = r; }); await c.route(/ejercicios-de\.json/, async r => { await camino; await r.continue().catch(() => {}); });
        const I = () => p.evaluate(() => ({ nom: document.getElementById('tgc-guia-nom').textContent, pasos: [...document.querySelectorAll('#tgc-guia-pasos li')].map(x => x.textContent), alts: [...document.querySelectorAll('#tgc-guia-alts button')].map(x => x.textContent), vid: document.getElementById('tgc-guia-video').textContent }));
        await ir(1); await toca53(p, 'tgc-guia-vervideo'); await p.waitForSelector('#tgc-guia-video .tgv-escena svg', { timeout: 20000 }); const i1 = await I(); await p.evaluate(() => setLang('de')); await p.waitForTimeout(350); const i2 = await I(); llega(); await p.waitForFunction(n => document.getElementById('tgc-guia-nom').textContent === n, DE53[0], { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(400); const i3 = await I(); await p.evaluate(() => setLang('es')); await p.waitForTimeout(500); const i4 = await I();
        prueba('53: en otro idioma, con el vídeo abierto: hasta que llegan sus textos, como estaba; y entonces el nombre, los pasos, las alternativas y el vídeo, en el nuevo', J([i2.nom, i2.pasos, i2.alts]) === J([i1.nom, i1.pasos, i1.alts]) && i3.nom === DE53[0] && J(i3.pasos) === J(DE53[1]) && i3.alts.length === i1.alts.length && i3.alts.every((x, k) => x !== i1.alts[k]) && i3.vid.includes(DE53[0]) && !i3.vid.includes(i1.nom) && i1.vid.includes(i1.nom) && J([i4.nom, i4.pasos, i4.alts]) === J([i1.nom, i1.pasos, i1.alts]) && i4.vid.includes(i1.nom), J([i1, i2.nom, i3, i4.nom]));
        await ir(3); const o1 = await G53(p); await p.evaluate(() => document.querySelector('#tgc-guia-alts button').click()); await p.waitForTimeout(50); const o2 = await G53(p); await cierra53(p); await abreG(p); await ir(3); const o3 = await G53(p);
        prueba('53: la alternativa elegida sigue puesta al volver aunque aún no se haya hecho ninguna serie', o2.nom !== o1.nom && o3.nom === o2.nom && o3.num === o1.num, J([o1.nom, o2.nom, o3.nom, o3.num])); await cierra53(p);
        /* las 5 repeticiones aguantando 20–30 s contra la pared */
        await pon53(p, 'casa-1-a', antes53('casa-1-a')); await abreG(p); await ir(5); const q1 = await G53(p);
        prueba('53: la que se aguanta y se repite (empuje contra la pared) lleva las dos cosas: repeticiones y cronómetro', q1.pauta === '3 × 5 × 20–30 s' && q1.reps === '' && q1.gris === '5' && q1.crono === 'Cronómetro · 20–30 s', J(q1)); await cierra53(p);
        /* la más corta, entera */
        const corta = RU.s.filter(q => q.si === 'gimnasio').sort((a, z) => a.e.length - z.e.length)[0]; await pon53(p, corta.id, antes53(corta.id)); await abreG(p); let vueltas = 0, dichos = []; const c0 = await G53(p);
        for (let x = await G53(p); !x.fin && vueltas++ < 60; x = await G53(p)) { if (/(^|\|)si es/.test(x.segs)) { dichos.push(x.otro); await toca53(p, 'tgc-guia-otro'); } else await toca53(p, 'tgc-guia-si'); }
        const f1 = await G53(p), l1 = await p.evaluate(() => ({ b: document.querySelectorAll('#tgc-guia-fin-l button').length, li: document.querySelectorAll('#tgc-guia-fin-l > li.hecho').length, n: document.getElementById('tgc-guia-fin-n').textContent })), minimo = corta.e.reduce((s, z) => s + RU.p[z[1]].s[0], 0); await toca53(p, 'tgc-guia-fin-cerrar'); await p.waitForTimeout(150); const f2 = await G53(p);
        prueba('53: una sesión entera con el mínimo de cada pauta (' + corta.id + '): ' + minimo + ' series, ninguna «Sin hacer», y la tarjeta dice «Sesión de hoy, hecha.», con el foco', c0.num === 'Ejercicio 1 de ' + corta.e.length && dichos.filter(x => x === 'Siguiente ejercicio').length === corta.e.length - 1 && dichos.slice(-1)[0] === 'Terminar la sesión' && f1.fin === 'Sesión terminada' && !l1.b && l1.li === corta.e.length && l1.n === minimo + ' series · ' + corta.e.length + ' ejercicios' && f2.boton === '' && f2.hecha === 'Sesión de hoy, hecha.' && f2.foco === 'tgc-ses-hecha', J([c0.num, dichos, f1.fin, l1, f2.boton, f2.hecha, f2.foco]));
        /* y al estirar */
        await pon53(p, 'gimnasio-1-b', antes53('gimnasio-1-b')); await abreG(p); await toca53(p, 'tgc-guia-si'); await p.evaluate(() => { const s = document.getElementById('tgc-guia-sig'); while (!s.disabled) s.click(); }); await toca53(p, 'tgc-guia-otro'); await toca53(p, 'tgc-guia-fin-estirar'); await p.waitForTimeout(700); const es = await p.evaluate(() => ({ hoja: document.getElementById('tgc-hoja').hidden, est: document.getElementById('tgc-est').getClientRects().length > 0, zona: (document.activeElement.dataset || {}).zona }));
        prueba('53: «Después: estire lo que ha trabajado», desde el final, abre los estiramientos de esa sesión', es.hoja && es.est && es.zona === 'sesion', J(es));
        /* la hoja, para quien abre otra encima, y todo lo de ayer trabajado */
        await pon53(p, 'gimnasio-1-b', SES('gimnasio-1-b').e.flatMap((z, k) => filas53(-1, z[0], k))); const dd = await p.evaluate(() => { const x = document.getElementById('tgc-ses-guia'); return [x.getClientRects().length, document.getElementById('tgc-ses').hidden]; });
        prueba('53: el día que toca descansar no hay ningún «Empezar la sesión»', dd[0] === 0, J(dd));
        prueba('53: sin errores de página (cronómetro, vídeo y final)', e.length === 0, e.join(' | ')); await c.close();

        /* a medianoche: a las 23:50 de ayer */
        const noche = new Date(las10); noche.setHours(23, 50, 0, 0); const m = await abre53({}, noche); await pon53(m.p, 'gimnasio-1-a', antes53('gimnasio-1-a')); await abreG(m.p); await toca53(m.p, 'tgc-guia-si'); await m.p.clock.fastForward(20 * 60000); await m.p.waitForTimeout(80); const M = () => m.p.evaluate(() => ({ ds: JSON.parse(localStorage.getItem('tenerife.cuerpo')).series.filter(x => x.e === 'prensa-piernas' && x.t > Date.now() - 9e6).map(x => x.d + ' ' + x.n), ab: !document.getElementById('tgc-pag-guia').hidden && !document.getElementById('tgc-hoja').hidden, hoy: new Date().getDate() }));
        await toca53(m.p, 'tgc-guia-si'); const m1 = await M(), mt = await G53(m.p); await toca53(m.p, 'tgc-guia-si'); await toca53(m.p, 'tgc-guia-reps-mas'); await toca53(m.p, 'tgc-guia-si'); const mu = await M(); await m.p.clock.fastForward(3 * 3600000); await m.p.waitForTimeout(80); await m.p.evaluate(() => document.getElementById('tgc-guia-si').click()); await m.p.waitForTimeout(200); const m2 = await M(), todas = await m.p.evaluate(() => JSON.parse(localStorage.getItem('tenerife.cuerpo')).series.filter(x => x.e === 'prensa-piernas').map(x => x.d + ' ' + x.n));
        prueba('53: a quien pasa la medianoche entrenando, las series se le anotan en el día en que empezó (la que suma a la anterior y la nueva); y si la deja abierta y vuelve horas después, se cierra sin anotar nada', m1.hoy !== noche.getDate() && J(m1.ds) === J([dia53(0) + ' 2', dia53(0) + ' 2']) && J(mu.ds) === J([dia53(0) + ' 2', dia53(0) + ' 2', dia53(0) + ' 1', dia53(0) + ' 1']) && mt.dice === 'Serie 2 anotada.' && m1.ab && !m2.ab && J(todas) === J(mu.ds) && !m.e.length, J([m1, mt.dice, mu, m2, todas, m.e]));
        /* a las 23 de ese día, una serie; y a las 12 y pico la cierra: la tarjeta ya es la del día nuevo */
        await m.p.clock.fastForward(20 * 3600000); await abreG(m.p); await toca53(m.p, 'tgc-guia-si'); const tarjeta = () => m.p.evaluate(() => document.getElementById('tgc-ses-guia-txt').textContent), m3 = await tarjeta(); await m.p.clock.fastForward(3600000); await cierra53(m.p); const m4 = await tarjeta(), m5 = await G53(m.p);
        prueba('53: si al cerrarla ya es otro día, la tarjeta es la de ese día: «Empezar la sesión», no «Seguir»', m3 === 'Seguir con la sesión' && m4 === 'Empezar la sesión' && m5.boton === m4 && !m.e.length, J([m3, m4, m5, m.e]));
        await m.c.close();

        /* los sellos esperan a que se cierre */
        const f = await abre53({ fiesta: true }); await pon53(f.p, 'gimnasio-1-a', []); await abreG(f.p); await toca53(f.p, 'tgc-guia-si'); await f.p.waitForTimeout(900); const s0 = await f.p.evaluate(() => document.getElementById('tgc-fiesta').hidden); await cierra53(f.p); await f.p.clock.fastForward(3000); const s1 = await f.p.waitForFunction(() => !document.getElementById('tgc-fiesta').hidden, null, { timeout: 8000 }).then(() => true, () => false);
        prueba('53: la celebración de un sello no se planta encima de la sesión: espera a que se cierre', s0 && s1 && !f.e.length, J([s0, s1, f.e])); await f.c.close();
      }),
      /* C. los once idiomas a 320 × 568: nada se sale, nada se parte, y arriba se ven el nombre y la pauta */
      parte53('los once idiomas', async () => {
        const { c, p, e } = await abre53({ contexto: { viewport: { width: 320, height: 568 } } }), malL = [];
        await pon53(p, 'calistenia-1-a', antes53('calistenia-1-a').concat(filas53(-9, 'sentadilla-peso-corporal', 0, { r: 12, kg: 12.5 }))); let caras = 0, textos = 0; const UI = await p.evaluate(() => Object.keys(UI_TX).filter(x => /^cuerpoGuia/.test(x)).length);
        for (const l of ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']) {
          await p.evaluate(l => { window.LG53 = l; setLang(l); }, l); await p.waitForFunction(l => { const g = document.getElementById('tgc-ses-guia'); return g && document.documentElement.lang && !!UI_TX.cuerpoGuiaEmpezar[l]; }, l); await p.waitForTimeout(350);
          await p.evaluate(() => document.getElementById('tgc-ses-guia').click()); await p.waitForTimeout(80);
          const mira = async cara => { caras++; const r = await p.evaluate(cara => { const h = document.getElementById('tgc-hoja'), H = h.getBoundingClientRect(), out = [], vis = n => n.getClientRects().length > 0; if (h.scrollWidth > h.clientWidth) out.push('la hoja se sale ' + (h.scrollWidth - h.clientWidth));
              const todo = [...document.querySelectorAll('#tgc-pag-guia *')].filter(vis); todo.forEach(n => { const x = n.getBoundingClientRect(); if (x.right > H.right + 1 || x.left < H.left - 1) out.push('fuera: ' + (n.id || n.className)); });
              [...document.querySelectorAll('#tgc-pag-guia button, #tgc-pag-guia summary, #tgc-pag-guia .tgc-guia-tit, #tgc-pag-guia label')].filter(vis).forEach(n => { if (n.scrollWidth > n.clientWidth + 1 && getComputedStyle(n).display !== 'inline') out.push('no cabe: ' + (n.id || n.textContent)); });
              const s = document.getElementById(cara === 'fin' ? 'tgc-guia-fin-x' : 'tgc-guia-si'), b = s.getBoundingClientRect(), q = document.elementFromPoint((b.left + b.right) / 2, (b.top + b.bottom) / 2); if (!q || !s.contains(q)) out.push('el botón, tapado'); if (b.bottom > innerHeight) out.push('el botón, fuera');
              if (cara !== 'fin') { const c = document.getElementById('tgc-guia-consola'), top = c.getBoundingClientRect().top; if (c.classList.contains('suelta')) out.push('consola suelta'); if (document.getElementById('tgc-guia-pauta').getBoundingClientRect().bottom > top + 1) out.push('la pauta, tapada'); }
              const txt = todo.filter(n => !n.childElementCount).map(n => n.textContent + ' ' + (n.getAttribute('aria-label') || '')).join(' | '); if (/cuerpo[A-Z]|undefined|NaN|\{\w+\}/.test(txt)) out.push('texto: ' + txt.match(/.{0,20}(cuerpo[A-Z]|undefined|NaN|\{\w+\}).{0,20}/)[0]);
              /* cada texto, contra la tabla: tiene que ser una de sus frases en este idioma (con sus números), y ninguna otra cosa */
              const esc = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\\\{\w+\\\}/g, '.+?'), frases = Object.keys(UI_TX).filter(k => /^cuerpo(Guia|RutDesc|NSeries|NEjercicios|RutSesion|Deshacer|SesEstirar|CerrarB|EjReps$|EjKg$|ComoSeHace|RutAlt|EjVerVideo|EjUltima|SegN)/.test(k)).reduce((a, k) => a.concat(String(UI_TX[k][LG53]).split('|')), []).map(esc), una = '(?:' + frases.join('|') + ')', RE = new RegExp('^[−+]?' + una + '(?:\\s?(?:·\\s)?' + una + ')*$');
              const ajenos = [...document.querySelectorAll('#tgc-pag-guia button:not(.tgc-icon-btn):not([data-id]):not([data-i]), #tgc-pag-guia summary, #tgc-pag-guia .tgc-guia-tit, #tgc-pag-guia label, #tgc-guia-num, #tgc-guia-dice, #tgc-guia-ultima, #tgc-guia-fin-tit, #tgc-guia-fin-n, #tgc-guia-fin-nom, .tgc-guia-falta .tgc-guia-fin-que')].filter(vis).map(n => n.textContent.replace('🎬', '').trim()).filter(t => /[^\d\s.,:×–−+-]/.test(t)); ajenos.filter(t => !RE.test(t)).forEach(t => out.push('no es de este idioma: ' + t));
              return { out, textos: ajenos.length }; }, cara); if (r.out.length) malL.push(l + ' ' + cara + ': ' + r.out.slice(0, 3).join(', ')); textos += r.textos; };
          const pulsa = async id => { await p.clock.fastForward(750); await p.evaluate(i => document.getElementById(i).click(), id); await p.waitForTimeout(50); }, va = n => p.evaluate(n => { const g = () => [...document.getElementById('tgc-guia-segs').children].findIndex(x => /es/.test(x.className)) + 1; let k = 0; while (g() !== n && k++ < 20) document.getElementById(g() < n ? 'tgc-guia-sig' : 'tgc-guia-ant').click(); }, n);
          await va(1); if (await p.evaluate(() => document.getElementById('tgc-guia-serie').classList.contains('hecha'))) await pulsa('tgc-guia-otro'); await mira('serie'); await pulsa('tgc-guia-si'); if (await p.evaluate(() => document.getElementById('tgc-guia-reloj').hidden)) { await pulsa('tgc-guia-deshacer'); await pulsa('tgc-guia-deshacer').catch(() => {}); } await mira('descanso'); await pulsa('tgc-guia-deshacer');
          await va(8); await mira('aguanta'); await pulsa('tgc-guia-crono'); await mira('prepara'); await p.clock.fastForward(16000); await p.waitForTimeout(50); await mira('cuenta'); await pulsa('tgc-guia-si'); await mira('descanso 2'); await p.clock.fastForward(61000); await p.waitForTimeout(50); await mira('lista'); await va(10); await pulsa('tgc-guia-si'); await mira('sin descanso'); await pulsa('tgc-guia-deshacer'); await pulsa('tgc-guia-otro'); await mira('fin'); await p.evaluate(() => document.getElementById('tgc-guia-fin-x').click()); await p.waitForTimeout(120);
          /* lo anotado de esta vuelta, fuera: la siguiente empieza igual */
          await pon53(p, 'calistenia-1-a', antes53('calistenia-1-a').concat(filas53(-9, 'sentadilla-peso-corporal', 0, { r: 12, kg: 12.5 })));
        }
        prueba('53: en los once idiomas, a 320 × 568, las ' + caras + ' caras (serie, descanso, cronómetro, final…): nada se sale ni se parte, el botón siempre a la vista, encima el nombre y la pauta, y los ' + textos + ' textos, cada uno el de su idioma', UI === 28 && caras === 99 && textos > 900 && !malL.length, UI + ' de 28, ' + caras + ' caras, ' + textos + ' textos: ' + malL.slice(0, 12).join(' · '));
        await p.evaluate(() => setLang('es')); await p.setViewportSize({ width: 740, height: 360 }); await p.waitForTimeout(300); await abreG(p); const tu = await p.evaluate(() => { const c = document.getElementById('tgc-guia-consola'), h = document.getElementById('tgc-hoja'); document.getElementById('tgc-guia-si').click(); const s = c.classList.contains('suelta'); h.scrollTop = h.scrollHeight; const b = document.getElementById('tgc-guia-si').getBoundingClientRect(); return [s, h.scrollWidth <= h.clientWidth, b.top >= 0 && b.bottom <= innerHeight]; });
        prueba('53: con el móvil tumbado, la consola no se come la pantalla: va detrás de lo demás, y se llega a su botón', tu.every(Boolean), J(tu));
        prueba('53: sin errores de página (los once idiomas)', e.length === 0, e.join(' | ')); await c.close();
      })
    ]);
  }

  // 54. (27-12-2026) LAS DOS ESQUINAS DE LA HOJA, con el velo detrás también mientras algo se mueve dentro (la barra del descanso, el vídeo): con un
  //     fondo liso, Chromium lo pintaba en la capa que se desplaza, la daba por opaca de lado a lado y dejaba de pintar el velo detrás de las curvas:
  //     dos triángulos claros. Se miran los puntos de la pantalla, con el reloj de verdad y con las pantallas ×1 y ×3
  {
    const zlib = require('zlib');
    /* los puntos de una captura: el PNG de Chromium (8 bits por color, sin entrelazar), deshechos sus cinco filtros */
    const png54 = buf => {
      let w = 0, h = 0, c = 4; const trozos = [];
      for (let o = 8; o < buf.length;) { const n = buf.readUInt32BE(o), k = buf.toString('latin1', o + 4, o + 8), x = buf.subarray(o + 8, o + 8 + n); if (k === 'IHDR') { w = x.readUInt32BE(0); h = x.readUInt32BE(4); c = x[9] === 6 ? 4 : 3; } else if (k === 'IDAT') trozos.push(x); o += 12 + n; }
      const r = zlib.inflateSync(Buffer.concat(trozos)), L = w * c, s = Buffer.alloc(h * L);
      for (let y = 0; y < h; y++) for (let i = 0, f = r[y * (L + 1)]; i < L; i++) {
        const a = i >= c ? s[y * L + i - c] : 0, b = y ? s[(y - 1) * L + i] : 0, q = i >= c && y ? s[(y - 1) * L + i - c] : 0, p = a + b - q, pa = Math.abs(p - a), pb = Math.abs(p - b), pq = Math.abs(p - q);
        s[y * L + i] = r[y * (L + 1) + 1 + i] + [0, a, b, (a + b) >> 1, pa <= pb && pa <= pq ? a : pb <= pq ? b : q][f];
      }
      return (x, y) => [...s.subarray((y * w + x) * c, (y * w + x) * c + 3)];
    };
    /* en cada captura, 3 y 6 píxeles por debajo del borde de arriba y pegado a cada lado (fuera de la curva), el color es el que hay 8 por encima de la hoja: el del velo */
    const esquinas54 = async (p, dsf, veces, antes) => {
      const malas = []; let vistas = 0;
      for (let k = 0; k < veces; k++) {
        if (antes) await antes(k);
        const t = await p.evaluate(() => Math.round(document.getElementById('tgc-hoja').getBoundingClientRect().top)), v = png54(await p.screenshot({ clip: { x: 0, y: t - 12, width: 390, height: 40 } }));
        const q = (x, y) => v(Math.round(x * dsf), Math.round(y * dsf));
        [2, 387].forEach(x => [15, 18].forEach(y => { vistas++; const a = q(x, 4), z = q(x, y); if (a.reduce((s, n, i) => s + Math.abs(n - z[i]), 0) > 90) malas.push('captura ' + (k + 1) + ', x ' + x + ': velo ' + a + ', esquina ' + z); }));
        await p.waitForTimeout(60);
      }
      return { malas, vistas };
    };
    await Promise.all([1, 3].map(async dsf => {
      const c = await contexto(b, { contexto: { deviceScaleFactor: dsf, isMobile: true, hasTouch: true } }), p = await c.newPage(), e = []; vigilar(p, e);
      try {
        await abrirApp(p); await p.evaluate(() => { localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, estRev: 1, matRev: 1, material: ['banco', 'barra'], sitio: 'calistenia', nivel: 1, series: [] })); localStorage.setItem('tenerife.cuerpo.tema', 'dia'); abrirCuerpo({ modo: 'musculos' }); });
        await p.waitForFunction(() => window.TG_CUERPO && TG_CUERPO.abierto()); await p.evaluate(() => { const x = document.getElementById('tgc-plan-btn'); if (x.getAttribute('aria-expanded') !== 'true') x.click(); });
        await p.waitForFunction(() => !document.getElementById('tgc-ses').hidden && !document.getElementById('tgc-ses-guia').hidden, null, { timeout: 15000 });
        await p.evaluate(() => document.getElementById('tgc-ses-guia').click()); await p.waitForTimeout(900); await p.evaluate(() => { document.getElementById('tgc-guia-si').click(); for (let i = 0; i < 12; i++) document.getElementById('tgc-guia-desc-mas').click(); }); await p.waitForTimeout(600);
        const anda = () => p.evaluate(() => document.getAnimations().some(a => a.effect && a.effect.target && a.effect.target.id === 'tgc-guia-barra')); let andaba = 0;
        const d = await esquinas54(p, dsf, 6, async () => { andaba += await anda() ? 1 : 0; });
        prueba('54: ×' + dsf + ', en el descanso de la sesión guiada, con la barra andando, las dos esquinas de la hoja siguen con el velo (' + d.vistas + ' puntos)', d.vistas === 24 && andaba >= 4 && !d.malas.length, 'andaba en ' + andaba + ' · ' + d.malas.slice(0, 4).join(' · '));
        await p.evaluate(() => document.getElementById('tgc-guia-cerrar').click()); await p.waitForTimeout(500);
        await p.evaluate(() => document.querySelector('#tgc-lista button[data-g="pecho"]').click()); await p.waitForSelector('#tgc-ej-lista > li', { state: 'attached' }); await p.waitForTimeout(300); await p.evaluate(() => document.querySelector('#tgc-ej-lista [data-id="flexion"]').click());
        await p.waitForFunction(() => { const x = [...document.querySelectorAll('#tgc-hoja button')].find(z => z.textContent.includes('Ver el vídeo') && z.getClientRects().length); if (!x) return false; x.click(); return true; }, null, { timeout: 15000, polling: 200 });
        await p.waitForSelector('#tgc-hoja .tgv-escena', { timeout: 15000 }); await p.waitForTimeout(1500); let pasos = 0;
        const v = await esquinas54(p, dsf, 24, async k => { if (k % 3) return; pasos += await p.evaluate(k => { const x = [...document.querySelectorAll('#tgc-hoja .tgv button')].find(z => z.getClientRects().length && z.getAttribute('aria-label') === (k % 9 === 6 ? 'Paso anterior' : 'Paso siguiente')); if (x) x.click(); return x ? 1 : 0; }, k); });
        prueba('54: ×' + dsf + ', con el vídeo de un ejercicio en marcha y cambiando de paso (' + pasos + ' veces), también (' + v.vistas + ' puntos)', v.vistas === 96 && pasos === 8 && !v.malas.length, 'pasos ' + pasos + ' · ' + v.malas.slice(0, 4).join(' · '));
      } catch (x) { prueba('54: ×' + dsf + ', hasta el final', false, String(x && x.message || x).slice(0, 300)); }
      prueba('54: ×' + dsf + ', sin errores de página', e.length === 0, e.join(' | ')); await c.close();
    }));
  }

  prueba('ningún error en toda la prueba', errores.length === 0, errores.join(' | '));
  console.log('\n  ' + (ok + mal) + ' controles, ' + (mal ? mal + ' en rojo' : 'todos en verde'));
  await b.close();
  process.exit(mal ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
