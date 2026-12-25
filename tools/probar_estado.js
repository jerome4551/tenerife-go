#!/usr/bin/env node
/* probar_estado.js — el estado de los lugares, en toda la app (30 de octubre
 * de 2026).
 *
 * POR QUE EXISTE. Jerome: «Regla general, sin excepciones por nombre: añadir
 * en el JSON por id los campos estado, fuente y verificado. El planificador
 * solo propone POIs sin estado o con estado "abierto"». Los Patos, cerrada por
 * decreto: «Fuera del planificador y de cualquier sugerencia o puntuación de
 * baño. Se queda en el mapa, con aviso de cierre». La Bodega Frontos,
 * «solo_reserva»: fuera del planificador. Y desde el 16 de noviembre de 2026
 * (nota 48), «restringido»: los senderos del Teide con hielo y nieve, que el
 * Cabildo deja solo para personas expertas o con guía acreditado; no es
 * «cerrado», pero tampoco se propone mientras dure.
 *
 * QUE MIRA, con su propia regla y no con la de la app:
 *   · los datos: cada estado es «abierto», «cerrado», «solo_reserva» o
 *     «restringido», con su
 *     fuente (https) y la fecha en que se verifico (AAAA-MM-DD); y los dos de
 *     Jerome, con el suyo;
 *   · que sigan en el mapa con su aviso: su ficha, en los once idiomas,
 *     empieza por «⚠️»;
 *   · que no se propongan en ninguna parte: «Organice su día» y su «Otro», el
 *     dado, «¿Dónde me baño hoy?», las sugerencias de «Ruta del día» y las
 *     listas del Asistente (por categoria y «qué hacer»). Con los de verdad
 *     y, para que no dependa de donde caen, poniendo un estado de prueba a
 *     lugares que si salen (y quitandoselo al acabar); con «abierto», vuelven;
 *   · y por su nombre el Asistente sigue dando su ficha;
 *   · y lo escrito a mano (25 de diciembre de 2026: la tarjeta de la puesta de
 *     sol proponia Punta de Teno, con la TF-445 cortada, y la playa de Benijo,
 *     cerrada y con multa; el Asistente mandaba a las dos, y el aparcamiento
 *     de Buenavista hablaba de una guagua que no sale). En los once idiomas:
 *     la lista de la puesta de sol, solo con lo que se puede proponer; las
 *     respuestas que nombran algo cerrado, con la frase del cierre delante; el
 *     globo del aparcamiento, con la del corte. Con todo «abierto», como
 *     siempre. Y ninguna respuesta nombra un lugar cerrado sin declararlo.
 *
 *     node tools/probar_estado.js [puerto]
 */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const fs = require('fs'), path = require('path');
const PUERTO = process.argv[2] || '8766';
const BASE = 'http://127.0.0.1:' + PUERTO + '/index.html';
const RAIZ = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
const IDIOMAS = ((html.match(/SUPPORTED_LANGS\s*=\s*\[([^\]]*)\]/) || [, ''])[1])
  .split(',').map(x => x.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
/* los dos que verifico Jerome el 30 de octubre de 2026 */
const DE_JEROME = { 'playa-los-patos': 'cerrado', 'bodega-frontos-granadilla': 'solo_reserva' };
const ESTADOS = ['abierto', 'cerrado', 'solo_reserva', 'restringido'];
/* El Teide con hielo y nieve (Cabildo, desde el 1-11-2026, sin fecha de fin; nota 48): tres fichas que se sugerían,
   ahora «restringido» y con el aviso; y La Rambleta, con el aviso pero sugerible (es el mirador del teleférico, no un
   sendero). QUITAR este bloque, con el aviso de las fichas y su estado, cuando el Cabildo levante la restricción. */
const TEIDE_HIELO = ['montana-blanca', 'ruta-pico-viejo', 'pico-teide-cumbre'];
const TEIDE_HIELO_SOLO_AVISO = ['mir-rambleta-teide'];

let malos = 0, total = 0;
const caso = (nombre, ok, detalle) => {
  total++;
  if (!ok) malos++;
  console.log((ok ? '  ok   ' : ' FALLA ') + nombre + (ok || !detalle ? '' : '\n        ' + String(detalle).slice(0, 600)));
};

const EN_LA_PAGINA = async () => {
  const NO = p => !!p && !!p.estado && p.estado !== 'abierto';
  const out = {};
  out.datos = places.filter(p => 'estado' in p || 'fuente' in p || 'verificado' in p)
    .map(p => ({ id: p.id, estado: p.estado, fuente: p.fuente, verificado: p.verificado }));
  out.noSugeribles = places.filter(NO).map(p => p.id);
  const azar = Math.random;
  const conSemilla = (s, fn) => {
    let a = s;
    Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    try { return fn(); } finally { Math.random = azar; }
  };

  /* lo que propone cada parte, en ids */
  const planificador = (tarjetas, tiempo, zona, modo, semillas) => {
    const ids = new Set();
    for (let s = 1; s <= semillas; s++) conSemilla(s, () => {
      dpiReset(); dpiTime = tiempo; dpiSelectedZones = tarjetas.slice(); dpiZone = tarjetas.length === 1 ? tarjetas[0] : 'custom'; dpiZona = zona; dpiTransport = modo;
      dpiGenerate();
      dpCurrentStops.forEach(p => ids.add(p.id));
      for (let i = 0; i < dpCurrentStops.length; i++) { dpiSwapOne(i); ids.add(dpCurrentStops[i].id); }
    });
    return [...ids];
  };
  const dado = () => dadoPool().map(p => p.id);
  const bano = async () => {
    let pedidos = [];
    const orig = window.fetchPlayasHoyCached;
    window.fetchPlayasHoyCached = async lista => { pedidos = lista.map(x => x.id); return null; };
    let holder = document.getElementById('bano-hoy-holder'), puesto = false;
    if (!holder) { holder = document.createElement('div'); holder.id = 'bano-hoy-holder'; document.body.appendChild(holder); puesto = true; }
    // solo se piden de dia y con el panel del mar delante (nota 153)
    const noche = TGO_SOL.noche, panel = document.getElementById('mar-panel'), estaba = panel.style.display;
    TGO_SOL.noche = () => false; panel.style.display = 'block';
    try { await renderBanoHoy(); } finally { window.fetchPlayasHoyCached = orig; TGO_SOL.noche = noche; panel.style.display = estaba; if (puesto) holder.remove(); }
    return pedidos;
  };
  const ruta = () => Object.keys(DAY_TRIP_ZONES).flatMap(z => {
    selectDayTripZone(z);
    return [...document.querySelectorAll('#daytrip-catalog-list .catalog-item-add')]
      .map(b => ((b.getAttribute('onclick') || '').match(/toggleDayTripStop\('([^']+)'\)/) || [])[1]).filter(Boolean);
  });
  const asistente = pregunta => {
    const r = chatResolve(pregunta, null), o = chatBuildReply(r);
    let ids = [];
    const orig = window.chatShowSet;
    window.chatShowSet = lista => { ids = lista.slice(); };
    try { const a = (o.actions || [])[0]; if (a && a.run) a.run(); } finally { window.chatShowSet = orig; }
    return { kind: r.kind, ids, poi: r.p ? r.p.id : null };
  };
  const partes = {
    'Organice su día (Playa & Mar, Norte)': () => planificador(['playa'], 'halfday', 'norte', 'coche', 30),
    'Organice su día (Gastronomía, Sur)': () => planificador(['gastronomia'], 'fullday', 'sur', 'coche', 30),
    'Organice su día (Sorpréndeme, toda la isla)': () => planificador(['mix'], 'fullday', 'igual', 'coche', 20),
    'el dado': dado,
    '«¿Dónde me baño hoy?»': bano,
    'las sugerencias de «Ruta del día»': ruta,
    'el Asistente, «playas nudistas»': () => asistente('playas nudistas').ids,
    'el Asistente, «playas»': () => asistente('playas').ids,
    'el Asistente, «bodegas»': () => asistente('bodegas').ids,
    'el Asistente, «qué hacer en el norte»': () => asistente('que hacer en el norte').ids,
  };

  /* 1. con los de verdad: ninguno de los que no se sugieren */
  out.deVerdad = {};
  for (const [k, fn] of Object.entries(partes)) {
    const ids = await fn();
    out.deVerdad[k] = { n: ids.length, malos: ids.filter(id => NO(places.find(p => p.id === id))) };
  }

  /* 2. con un estado de prueba en lugares que si salen: desaparecen; con «abierto», vuelven */
  out.prueba = {};
  for (const [k, fn] of Object.entries(partes)) {
    const antes = [...new Set(await fn())].filter(id => !NO(places.find(p => p.id === id)));
    const elegidos = antes.slice(0, 3).map(id => places.find(p => p.id === id));
    const res = { elegidos: elegidos.map(p => p.id) };
    for (const estado of ['cerrado', 'solo_reserva', 'restringido']) {
      elegidos.forEach(p => { p.estado = estado; });
      const ids = await fn();
      res[estado] = elegidos.filter(p => ids.includes(p.id)).map(p => p.id);
    }
    elegidos.forEach(p => { p.estado = 'abierto'; });
    const ids = await fn();
    res.abierto = elegidos.filter(p => ids.includes(p.id)).map(p => p.id);
    elegidos.forEach(p => { delete p.estado; });
    out.prueba[k] = res;
  }

  /* 3. por su nombre, el Asistente sigue dando su ficha */
  out.porNombre = {
    'playa-los-patos': asistente('Playa de Los Patos'),
    'bodega-frontos-granadilla': asistente('Bodega Frontos'),
  };
  return out;
};

/* ── lo escrito a mano ─────────────────────────────────────────────────────
   Las respuestas del Asistente que nombran un lugar «cerrado» lo declaran en faq/fuente («lugares»), y la app pone
   delante la frase del cierre. Se buscan por la palabra propia de su nombre (sin «Playa», «Faro»…). Las de aqui la
   llevan por otra cosa, una por una: el macizo de Teno, que no esta cerrado, y el Observatorio de Izaña. */
const PALABRAS_COMUNES = new Set(('playa los las del de la el san norte noroeste costa virgen kayak surf avanzado area recreativa zona acampada'
  + ' faro parapente despegue punta icod vinos llanos jose').split(' '));
const NOMBRAN_OTRA_COSA = { 'mov-05': 'Teno', 'exc-01': 'Teno', 'exc-03': 'Teno', 'pra-08': 'Teno', 'app-25': 'Izaña' };
const PALABRA = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const faq = {};
for (const L of IDIOMAS) faq[L] = JSON.parse(fs.readFileSync(path.join(RAIZ, 'faq', L + '.json'), 'utf8')).e;
const listaPuesta = [...((html.match(/var MC_PUESTA = \[([\s\S]*?)\];/) || [, ''])[1]).matchAll(/\['([^']+)', (?:'([^']+)'|null)\]/g)].map(m => [m[1], m[2] || null]);

const A_MANO = async ({ idiomas, primera, preguntas, puesta }) => {
  const espera = async (fn, que) => { for (let i = 0; i < 200; i++) { if (fn()) return; await new Promise(r => setTimeout(r, 50)); } throw new Error('no llega: ' + que); };
  const btn = document.getElementById('mc-btn'), panel = document.getElementById('mc-panel');
  const sol = () => {
    if (panel.style.display === 'block') btn.click();
    btn.click();
    const e = document.querySelector('#mc-sunset .mc-sunset-spots');
    const txt = e ? e.textContent : null;
    btn.click();
    return txt;
  };
  const mira = L => {
    const r = { sol: sol(), globo: null, respuestas: {} };
    const d = document.createElement('div'); d.innerHTML = htmlGlobo(places.find(p => p.id === 'pk-buenavista-casco')); r.globo = d.textContent;
    for (const id of Object.keys(preguntas[L])) {
      const q = chatResolve(preguntas[L][id], null);
      r.respuestas[id] = { kind: q.kind, id: q.item && q.item.id, texto: chatBuildReply(q).answer,
        /* y si la respuesta sale encima de una lista de lugares (kind «cat» con su respuesta) */
        conLista: chatBuildReply({ kind: 'cat', cats: { keys: ['playa'], label: 'X' }, kb: chatEntradaPorId(id) }).answer };
    }
    return r;
  };
  const out = { hoy: {}, abierto: {}, frases: {}, aviso: {} };
  const conEstado = places.filter(p => p.estado && p.estado !== 'abierto').map(p => [p, p.estado]);
  for (const L of idiomas) {
    setLang(L);
    await espera(() => { const e = TG_FAQ.entradas().find(x => x.id === primera[L][0]); return e && e.label === primera[L][1]; }, 'faq/' + L);
    await espera(() => L === 'es' || !!places.find(p => p.id === 'pk-buenavista-casco').parking.aviso[L], 'idiomas/' + L);
    out.frases[L] = Object.fromEntries(Object.entries(AVISO_CIERRE).map(([id, k]) => [id, (UI_TX[k] || {})[L]]));
    out.aviso[L] = places.find(p => p.id === 'pk-buenavista-casco').parking.aviso[L];
    out.hoy[L] = mira(L);
    conEstado.forEach(([p]) => { p.estado = 'abierto'; });
    try { out.abierto[L] = mira(L); } finally { conEstado.forEach(([p, e]) => { p.estado = e; }); }
  }
  /* un sitio de la lista que hoy sale: con cada estado de los que no se proponen, fuera */
  setLang('es');
  out.quitar = {};
  for (const [n, id] of puesta) {
    const p = id && places.find(x => x.id === id);
    if (!p || (p.estado && p.estado !== 'abierto')) continue;
    const antes = p.estado, tenia = 'estado' in p;
    out.quitar[n] = ['cerrado', 'solo_reserva', 'restringido'].map(e => { p.estado = e; return sol(); });
    if (tenia) p.estado = antes; else delete p.estado;
  }
  out.estados = Object.fromEntries(puesta.filter(x => x[1]).map(([, id]) => { const p = places.find(x => x.id === id); return [id, p ? (p.estado || null) : 'NO EXISTE']; }));
  out.nombres = places.map(p => p.name);
  out.cerrados = places.filter(p => p.estado === 'cerrado').map(p => [p.id, p.name]);
  out.cierres = Object.keys(AVISO_CIERRE).filter(id => !places.some(p => p.id === id));
  return out;
};

(async () => {
  const nav = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium' });
  const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  const pg = await ctx.newPage();
  const errores = [];
  pg.on('pageerror', e => errores.push(e.message));
  await pg.route('**/router.project-osrm.org/**', r => r.abort());
  await pg.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tenerife.welcome.seen', '1');
    localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); localStorage.setItem('tenerife.lang', 'es'); } catch (e) {} });
  await pg.goto(BASE, { waitUntil: 'networkidle' });
  await pg.waitForFunction(() => typeof dpiGenerate === 'function' && typeof chatResolve === 'function' && typeof TITSA_LINES !== 'undefined' && TITSA_LINES.length > 0, null, { timeout: 30000 });
  await pg.evaluate(() => { if (typeof chatBuildIndex === 'function') chatBuildIndex(); });
  const d = await pg.evaluate(EN_LA_PAGINA);
  const conLugares = faq.es.filter(e => (e.s || []).length);
  const preguntas = Object.fromEntries(IDIOMAS.map(L => [L, Object.fromEntries(conLugares.map(e => [e.id, faq[L].find(x => x.id === e.id).l]))]));
  const m = await pg.evaluate(A_MANO, { idiomas: IDIOMAS, primera: Object.fromEntries(IDIOMAS.map(L => [L, [faq[L][0].id, faq[L][0].l]])), preguntas, puesta: listaPuesta });
  await nav.close();

  console.log('=== los datos ===');
  const malDato = d.datos.filter(x => !ESTADOS.includes(x.estado) || !/^https:\/\/[^\s]+$/.test(x.fuente || '')
    || !/^\d{4}-\d{2}-\d{2}$/.test(x.verificado || '') || isNaN(Date.parse(x.verificado)));
  caso(`${d.datos.length} lugares con estado: cada uno «abierto», «cerrado», «solo_reserva» o «restringido», con su fuente (https) y su fecha (AAAA-MM-DD)`,
    d.datos.length > 0 && malDato.length === 0, JSON.stringify(malDato));
  const jerome = Object.entries(DE_JEROME).map(([id, e]) => { const x = d.datos.find(y => y.id === id); return [id, e, x && x.estado]; });
  caso(`los de Jerome: ${jerome.map(([id, e]) => id + ', ' + e).join('; ')}`, jerome.every(([, e, v]) => e === v), JSON.stringify(jerome));
  const teide = TEIDE_HIELO.map(id => { const x = d.datos.find(y => y.id === id); return [id, x && x.estado]; });
  caso(`el Teide con hielo y nieve: ${TEIDE_HIELO.join(', ')}, «restringido» y fuera de las sugerencias`,
    teide.every(([id, e]) => e === 'restringido' && d.noSugeribles.includes(id)), JSON.stringify(teide));
  const rambleta = TEIDE_HIELO_SOLO_AVISO.map(id => [id, (d.datos.find(y => y.id === id) || {}).estado, d.noSugeribles.includes(id)]);
  caso(`${TEIDE_HIELO_SOLO_AVISO.join(', ')}: sin estado, se sigue sugiriendo`, rambleta.every(([, e, no]) => e === undefined && !no), JSON.stringify(rambleta));
  const sinAvisoTeide = [];
  for (const L of IDIOMAS) for (const id of TEIDE_HIELO.concat(TEIDE_HIELO_SOLO_AVISO)) {
    const desc = L === 'es' ? ((html.split('id:"' + id + '"')[1] || '').match(/desc:\{ es:"([^"]*)"/) || [])[1]
      : (JSON.parse(fs.readFileSync(path.join(RAIZ, 'idiomas', L + '.json'), 'utf8'))[id] || {}).desc;
    if (!desc || !desc.startsWith('⚠️') || !desc.includes('PNT 07') || !desc.includes('Tenerife ON')) sinAvisoTeide.push(L + ' ' + id);
  }
  caso(`las ${TEIDE_HIELO.length + TEIDE_HIELO_SOLO_AVISO.length} fichas del Teide llevan delante el aviso del Cabildo (⚠️, PNT 07…, Tenerife ON) en los ${IDIOMAS.length} idiomas`,
    sinAvisoTeide.length === 0, sinAvisoTeide.join(', '));
  const sinAviso = [];
  for (const L of IDIOMAS) for (const id of d.noSugeribles) {
    const desc = L === 'es' ? ((html.split('id:"' + id + '"')[1] || '').match(/desc:\{ es:"([^"]*)"/) || [])[1]
      : (JSON.parse(fs.readFileSync(path.join(RAIZ, 'idiomas', L + '.json'), 'utf8'))[id] || {}).desc;
    if (!desc || !desc.startsWith('⚠️')) sinAviso.push(L + ' ' + id);
  }
  caso(`siguen en el mapa con su aviso: la ficha de los ${d.noSugeribles.length} que no se sugieren empieza por «⚠️» en los ${IDIOMAS.length} idiomas`,
    d.noSugeribles.length > 0 && sinAviso.length === 0, sinAviso.join(', '));

  console.log('\n=== con los de verdad, ninguno ===');
  for (const [k, v] of Object.entries(d.deVerdad)) caso(`${k}: ${v.n} lugares, ninguno de los que no se sugieren`, v.n > 0 && v.malos.length === 0, v.malos.join(', '));

  console.log('\n=== con un estado de prueba en lugares que si salen ===');
  for (const [k, v] of Object.entries(d.prueba)) {
    caso(`${k}: con «cerrado», con «solo_reserva» y con «restringido» desaparecen, con «abierto» vuelven (${v.elegidos.join(', ')})`,
      v.elegidos.length > 0 && v.cerrado.length === 0 && v.solo_reserva.length === 0 && v.restringido.length === 0 && v.abierto.length === v.elegidos.length, JSON.stringify(v));
  }

  console.log('\n=== por su nombre ===');
  for (const [id, v] of Object.entries(d.porNombre)) caso(`el Asistente, por su nombre, da la ficha de ${id}`, v.kind === 'poi' && v.poi === id, JSON.stringify(v));

  console.log('\n=== lo escrito a mano ===');
  const cierra = id => d.datos.some(x => x.id === id && x.estado === 'cerrado');
  const sale = id => { const e = m.estados[id]; return !e || e === 'abierto'; };
  caso(`la puesta de sol: ${listaPuesta.length} sitios, cada uno con su ficha, y el que no la tiene (${listaPuesta.filter(x => !x[1]).map(x => x[0]).join(', ')}) no la tiene de verdad`,
    listaPuesta.length >= 3 && !Object.values(m.estados).includes('NO EXISTE')
    && listaPuesta.filter(x => !x[1]).every(([n]) => !m.nombres.some(y => PALABRA(y).includes(PALABRA(n).split(' ')[0]))), JSON.stringify([listaPuesta, m.estados]));
  const quedan = listaPuesta.filter(([, id]) => !id || sale(id)).map(x => x[0]), fuera = listaPuesta.filter(([, id]) => id && !sale(id)).map(x => x[0]);
  const malSol = IDIOMAS.filter(L => !m.hoy[L].sol || !m.hoy[L].sol.endsWith(quedan.join(' · ')) || fuera.some(n => m.hoy[L].sol.includes(n)));
  caso(`la puesta de sol, en los ${IDIOMAS.length} idiomas: ${quedan.join(' · ')}${fuera.length ? ' (fuera: ' + fuera.join(', ') + ')' : ''}`,
    quedan.length > 0 && malSol.length === 0, malSol.map(L => L + ': ' + m.hoy[L].sol).join(' / '));
  const todos = listaPuesta.map(x => x[0]).join(' · ');
  const malTodos = IDIOMAS.filter(L => !m.abierto[L].sol || !m.abierto[L].sol.endsWith(todos));
  caso('con todo «abierto», vuelven los de siempre, en los ' + IDIOMAS.length, malTodos.length === 0, malTodos.map(L => L + ': ' + m.abierto[L].sol).join(' / '));
  caso(`con «cerrado», «solo_reserva» o «restringido», cada uno se va (${Object.keys(m.quitar).join(', ')})`,
    Object.keys(m.quitar).length > 0 && Object.entries(m.quitar).every(([n, v]) => v.every(x => x && !x.includes(n))), JSON.stringify(m.quitar));

  const malFrase = [];
  for (const L of IDIOMAS) for (const [id, f] of Object.entries(m.frases[L])) if (!f || (L !== 'es' && f === m.frases.es[id])) malFrase.push(L + ' ' + id);
  caso(`la frase de cada cierre (${Object.keys(m.frases.es).join(', ')}), escrita en los ${IDIOMAS.length} idiomas, y de lugares que existen`, malFrase.length === 0 && m.cierres.length === 0, malFrase.concat(m.cierres).join(', '));
  const sinFrase = conLugares.flatMap(e => e.s.filter(id => !m.frases.es[id]).map(id => e.id + ' → ' + id));
  caso(`las respuestas del Asistente que declaran lugares (${conLugares.map(e => e.id + ': ' + e.s.join(', ')).join('; ')}): cada lugar, con su frase`, conLugares.length > 0 && sinFrase.length === 0, sinFrase.join(', '));
  const malHoy = [], malAbierto = [];
  for (const L of IDIOMAS) for (const e of conLugares) {
    const a = faq[L].find(x => x.id === e.id).a, r = m.hoy[L].respuestas[e.id], ab = m.abierto[L].respuestas[e.id];
    const delante = e.s.filter(cierra).map(id => '⚠️ ' + m.frases[L][id]).concat(a).join('\n\n');
    if (r.kind !== 'kb' || r.id !== e.id || r.texto !== delante || !r.conLista.startsWith(delante + '\n\n')) malHoy.push(L + ' ' + e.id + ': ' + r.texto.slice(0, 90));
    if (ab.texto !== a || !ab.conLista.startsWith(a + '\n\n')) malAbierto.push(L + ' ' + e.id + ': ' + ab.texto.slice(0, 90));
  }
  caso(`y al preguntarlas, en los ${IDIOMAS.length} idiomas, la frase del cierre va delante`, malHoy.length === 0, malHoy.join(' / '));
  caso('con todo «abierto», la respuesta de siempre', malAbierto.length === 0, malAbierto.join(' / '));
  const sinDeclarar = [];
  for (const [id, nombre] of m.cerrados) {
    const propias = PALABRA(nombre).split(/[^a-z0-9ñ]+/).filter(w => w.length > 3 && !PALABRAS_COMUNES.has(w));
    for (const e of faq.es) for (const w of propias) {
      if (!new RegExp('(^|[^a-z0-9])' + w + '([^a-z0-9]|$)').test(PALABRA(e.a + ' ' + (e.n || '')))) continue;
      if ((e.s || []).some(x => PALABRA((m.cerrados.find(y => y[0] === x) || ['', ''])[1]).includes(w))) continue;
      if (NOMBRAN_OTRA_COSA[e.id] && PALABRA(NOMBRAN_OTRA_COSA[e.id]) === w) continue;
      sinDeclarar.push(e.id + ' nombra «' + w + '» (' + id + ')');
    }
  }
  caso(`ninguna de las ${faq.es.length} respuestas nombra uno de los ${m.cerrados.length} lugares cerrados sin declararlo`, m.cerrados.length > 0 && sinDeclarar.length === 0, sinDeclarar.join(', '));
  const teno = cierra('faro-teno') || cierra('kayak-punta-teno');
  const malGlobo = IDIOMAS.filter(L => m.hoy[L].globo.includes('⚠️ ' + m.frases[L]['faro-teno']) !== teno || m.hoy[L].globo.includes(m.aviso[L]) !== !teno
    || m.abierto[L].globo.includes(m.frases[L]['faro-teno']) || !m.abierto[L].globo.includes('⚠️ ' + m.aviso[L]));
  caso(`el aparcamiento de Buenavista, en los ${IDIOMAS.length} idiomas: ${teno ? 'la carretera cortada, y no la guagua que no sale' : 'su aviso de siempre'}; con todo «abierto», su aviso`, malGlobo.length === 0,
    malGlobo.map(L => L + ': ' + m.hoy[L].globo).join(' / '));
  caso('sin errores de pagina', errores.length === 0, errores.join(' / '));

  console.log('\n' + (malos ? malos + ' de ' + total + ' fallan' : total + ' de ' + total));
  process.exit(malos ? 1 : 0);
})().catch(e => { console.error(e && e.stack || e); process.exit(2); });
