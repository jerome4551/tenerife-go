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
 * LO QUE SE QUEDA VIEJO (27 de diciembre de 2026, nota 172). Seis lugares
 * decian en su texto que estaban cerrados y no llevaban estado: se proponian
 * igual y nadie los miraba. Y otros tres cerrados, o cuatro con la piscina
 * de Tabaiba, ni lo decian. Por eso:
 *   · quien dice «Cerrada» al empezar, o da un aviso con fecha, lleva estado,
 *     fuente y fecha: sale en la incidencia semanal del robot en cuanto pasan
 *     catorce dias sin comprobarlo;
 *   · y el aviso del Teide esta en todas sus fichas o en ninguna, con el estado
 *     de cada una (tools/teide_hielo.js). Tenerife ON ya no enseñaba la noticia
 *     de la restriccion, pero nadie habia publicado que se hubiera levantado:
 *     que no se encuentre no es que no este, y el aviso sigue.
 * Y soloAviso, la ficha que no es un sitio sino algo que hay que saber
 * («Perros en el Teide»: el Plan Rector del Parque Nacional no los deja entrar,
 * y la app decia que con correa si): lleva su «⚠️» y tampoco se propone.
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
 *     la lista de la puesta de sol, solo con lo que se puede proponer; el
 *     globo del aparcamiento, con la frase del corte. Con todo «abierto», como
 *     siempre. Y ninguna respuesta nombra un lugar cerrado sin declararlo;
 *   · y que la respuesta que nombra un lugar cerrado no mande a el (nota 158,
 *     ese mismo dia): con la frase del cierre delante de la de siempre, el
 *     Asistente decia que la carretera de Punta de Teno esta cortada y, a
 *     renglon seguido, que se va en la guagua lanzadera, que TITSA tiene
 *     suspendida; y lo mismo con Anaga y las playas de Benijo. Ahora la de
 *     siempre no sale: va la frase y la respuesta del cierre
 *     (faq/fuente/cerrado/), con lo que propone en su lugar para tocarlo. Sin
 *     ella (un faq/ de antes, guardado en el movil), o si lo que propone se
 *     cierra tambien, la frase sola;
 *   · y que lo cerrado se diga cuando se nombra. «Playa de Benijo», «plage de
 *     Benijo», «¿está abierta la playa de Las Gaviotas?» daban la lista de
 *     alrededor sin decir nada: 84 de 111 preguntas asi, en los once idiomas,
 *     en la web del 25-12-2026. Y de una respuesta larga, que se vea el
 *     principio, que es donde va el aviso.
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
/* El Teide con hielo y nieve. Desde el 1-11-2026 el Cabildo restringe siete senderos o tramos de ellos (nota 48), «hasta que una nueva
   resolucion deje sin efecto las medidas». O el aviso esta en todas estas fichas (delante, el mismo, con su fecha, y cada una con su estado)
   o en ninguna (al final, la regla de siempre, la misma y sin fecha; resolucion del Cabildo de octubre de 2026, apartado septimo): lo pone y
   lo quita tools/teide_hielo.js, aqui y en tres respuestas del Asistente (tools/probar_faq.js). La Rambleta es «abierto»: a ese mirador se
   sube en teleferico, y lo restringido son los senderos que salen de el. El mirador de Montaña Blanca no esta en la lista: el tramo
   restringido del PNT 07 empieza en su cima. */
const TEIDE_HIELO = { 'montana-blanca': 'restringido', 'ruta-pico-viejo': 'restringido', 'pico-teide-cumbre': 'restringido',
  'mir-fortaleza-teide': 'restringido', 'mir-pico-viejo': 'restringido', 'mir-rambleta-teide': 'abierto' };
/* Un aviso con fecha: «Desde el 1 de noviembre de 2026», «(diciembre de 2026)». Con «hoy», «sigue», «cerrad»… en la misma frase */
const MES = '(?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre) de 20\\d\\d';

let malos = 0, total = 0;
const caso = (nombre, ok, detalle) => {
  total++;
  if (!ok) malos++;
  console.log((ok ? '  ok   ' : ' FALLA ') + nombre + (ok || !detalle ? '' : '\n        ' + String(detalle).slice(0, 600)));
};

const EN_LA_PAGINA = async () => {
  const NO = p => !!p && (!!p.soloAviso || (!!p.estado && p.estado !== 'abierto'));
  const out = {};
  out.datos = places.filter(p => 'estado' in p || 'fuente' in p || 'verificado' in p)
    .map(p => ({ id: p.id, estado: p.estado, fuente: p.fuente, verificado: p.verificado }));
  out.noSugeribles = places.filter(NO).map(p => p.id);
  out.soloAviso = places.filter(p => 'soloAviso' in p).map(p => [p.id, p.soloAviso, p.estado || null]);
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
    'Organice su día (Con mascotas, toda la isla)': () => planificador(['petfriendly'], 'fullday', 'igual', 'coche', 20),
    'el Asistente, «sitios para perros»': () => asistente('sitios para perros').ids,
    'el Asistente, «senderos con perro»': () => asistente('senderos con perro').ids,
    'el Asistente, «playas para perros»': () => asistente('playas para perros').ids,
    'el Asistente, «qué hacer en el norte»': () => asistente('que hacer en el norte').ids,
  };

  /* 1. con los de verdad: ninguno de los que no se sugieren */
  out.deVerdad = {};
  for (const [k, fn] of Object.entries(partes)) {
    const ids = await fn();
    out.deVerdad[k] = { n: ids.length, malos: ids.filter(id => NO(places.find(p => p.id === id))) };
  }

  /* y lo que se pide con perro, solo de «Con mascotas» (nota 172: «senderos con perro» empezaba por los Roques de García) */
  out.conPerro = Object.fromEntries(['senderos con perro', 'playas para perros', '¿puedo llevar a mi perro al Teide?'].map(q => [q, asistente(q).ids.map(id => places.find(p => p.id === id)).map(p => [p.id, p.category === 'petfriendly' && !p.soloAviso])]));
  /* igual con lo accesible («senderos accesibles» daba el de Masca a la playa), y «del Teide», lo del Teide, primero a lo que se llega en coche */
  out.accesible = Object.fromEntries(['senderos accesibles', 'playas accesibles', 'playa para silla de ruedas', 'miradores accesibles'].map(q => [q, asistente(q).ids.map(id => places.find(p => p.id === id)).map(p => [p.id, p.category === 'accesible' || (p.cats || []).includes('accesible')])]));
  out.miradores = asistente('miradores').ids.slice(0, 6).map(id => places.find(p => p.id === id)).map(p => [p.id, p.category === 'mirador' || /^mirador/i.test(p.name)]);
  out.delTeide = Object.fromEntries(['miradores del Teide', 'miradores cerca del Teide', 'Teide viewpoints', 'restaurantes en el Teide', 'senderos del Teide'].map(q => {
    const T = places.find(p => p.id === 'teide'), l = asistente(q).ids.map(id => places.find(p => p.id === id)); return [q, l.slice(0, 6).map(p => [p.id, Math.round(chatDistKm(T.lat, T.lng, p.lat, p.lng) * 10) / 10, !!(reglaCoche(p) && reglaCoche(p).aPie)])]; }));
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
    'teide-petfriendly': asistente('Perros en el Teide'),
  };
  return out;
};

/* ── lo escrito a mano ─────────────────────────────────────────────────────
   Las respuestas del Asistente que nombran un lugar «cerrado» lo declaran en faq/fuente («lugares»), y la app pone
   delante la frase del cierre. Se buscan por la palabra propia de su nombre (sin «Playa», «Faro»…). Las de aqui la
   llevan por otra cosa, una por una: el macizo de Teno, que no esta cerrado, y el Observatorio de Izaña. */
const PALABRAS_COMUNES = new Set(('playa los las del de la el san norte noroeste costa virgen kayak surf avanzado area recreativa zona acampada'
  + ' faro parapente despegue punta icod vinos llanos jose campamento caldera orotava madre agua granadilla teatro palacio laguna santa cruz buenavista').split(' '));
const NOMBRAN_OTRA_COSA = { 'mov-05': 'Teno', 'exc-01': 'Teno', 'exc-03': 'Teno', 'pra-08': 'Teno', 'app-25': 'Izaña' };
const PALABRA = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const faq = {};
for (const L of IDIOMAS) faq[L] = JSON.parse(fs.readFileSync(path.join(RAIZ, 'faq', L + '.json'), 'utf8')).e;
const listaPuesta = [...((html.match(/var MC_PUESTA = \[([\s\S]*?)\];/) || [, ''])[1]).matchAll(/\['([^']+)', (?:'([^']+)'|null)\]/g)].map(m => [m[1], m[2] || null]);

/* La guagua lanzadera, como la llama la respuesta de siempre en cada idioma: en la del cierre no puede estar */
const LANZADERA = { es: 'lanzadera', en: 'shuttle', fr: 'navette', de: 'Shuttlebus', it: 'navetta', nl: 'pendelbus', zh: '接驳', zht: '接駁', bg: 'совалка', pl: 'wahadłow', ro: 'navetă' };
/* Como pregunta la gente por un sitio cerrado, en cada idioma, y cual es. (En bulgaro y en chino, con el nombre en letra
   latina: «Бенихо» o «贝尼霍» no los conoce el asistente, y tampoco los de los demas lugares.) */
const NOMBRADOS = {
  es: [['playa de benijo', 'benijo'], ['benijo', 'benijo'], ['¿está abierta la playa de benijo?', 'benijo'], ['¿dónde está la playa de benijo?', 'benijo'], ['como llegar a benijo', 'benijo'],
    ['playas cerca de benijo', 'benijo'], ['qué hacer en benijo', 'benijo'], ['bañarse en benijo', 'benijo'], ['surf en benijo', 'surf-benijo'], ['playa de las gaviotas', 'playa-las-gaviotas'],
    ['restaurantes cerca de playa de las gaviotas', 'playa-las-gaviotas'], ['playa de los patos', 'playa-los-patos'], ['faro de teno', 'faro-teno'], ['kayak en teno', 'kayak-punta-teno'],
    ['camping la caldera', 'camping-la-caldera'], ['barbacoa los frailes', 'ar-los-frailes'], ['teatro guimerá', 'teatro-guimera'],
    ['playa de los barqueros', 'playa-barqueros-buenavista'], ['parapente izaña', 'pp-izana'], ['pr-tf 51', 'sendero-prtf-51-punta-teno']],
  en: [['benijo beach', 'benijo'], ['is benijo beach open', 'benijo'], ['how to get to benijo beach', 'benijo'], ['las gaviotas beach', 'playa-las-gaviotas'], ['los patos beach', 'playa-los-patos'], ['los barqueros beach', 'playa-barqueros-buenavista'],
    ['teno lighthouse', 'faro-teno'], ['surf benijo', 'surf-benijo'], ['paragliding izaña', 'pp-izana']],
  fr: [['plage de benijo', 'benijo'], ['la plage de benijo est-elle ouverte ?', 'benijo'], ['où est la plage de benijo', 'benijo'], ['plage de las gaviotas', 'playa-las-gaviotas'], ['phare de teno', 'faro-teno']],
  de: [['strand benijo', 'benijo'], ['ist der strand von benijo offen', 'benijo'], ['wo ist der strand benijo', 'benijo'], ['strand los patos', 'playa-los-patos'], ['campingplatz la caldera', 'camping-la-caldera']],
  it: [['spiaggia di benijo', 'benijo'], ['la spiaggia di benijo è aperta?', 'benijo'], ['dove si trova la spiaggia di benijo', 'benijo'], ['spiaggia las gaviotas', 'playa-las-gaviotas'], ['faro di teno', 'faro-teno']],
  nl: [['strand benijo', 'benijo'], ['is het strand van benijo open', 'benijo'], ['waar is het strand van benijo', 'benijo'], ['strand los patos', 'playa-los-patos'], ['vuurtoren teno', 'faro-teno']],
  pl: [['plaża benijo', 'benijo'], ['czy plaża benijo jest otwarta', 'benijo'], ['jak dojechać na plażę benijo', 'benijo'], ['plaza las gaviotas', 'playa-las-gaviotas'], ['latarnia teno', 'faro-teno']],
  ro: [['plaja benijo', 'benijo'], ['plaja benijo este deschisă?', 'benijo'], ['unde este plaja benijo', 'benijo'], ['plaja los patos', 'playa-los-patos'], ['farul teno', 'faro-teno']],
  bg: [['плаж benijo', 'benijo'], ['плажът benijo отворен ли е', 'benijo'], ['къде е плаж benijo', 'benijo'], ['плаж los patos', 'playa-los-patos'], ['фар тено', 'faro-teno']],
  zh: [['benijo 海滩', 'benijo'], ['benijo海滩在哪里', 'benijo'], ['las gaviotas 海滩', 'playa-las-gaviotas'], ['特诺灯塔', 'faro-teno']],
  zht: [['benijo 海灘', 'benijo'], ['benijo海灘在哪裡', 'benijo'], ['las gaviotas 海灘', 'playa-las-gaviotas'], ['特諾燈塔', 'faro-teno']],
};
/* y lo que lleva palabras de algo cerrado y no lo nombra: ni un aviso */
const NO_NOMBRADOS = ['webcam benijo', 'despegue de parapente', 'pico mas alto de espana', 'acceso al parque', '¿El teleférico llega al pico?', 'playas en anaga', 'faros', 'camping', 'playa de las teresitas', 'taganana'];

const A_MANO = async ({ idiomas, primera, preguntas, puesta, nombrados, noNombrados }) => {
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
      const q = chatResolve(preguntas[L][id], null), o = chatBuildReply(q);
      r.respuestas[id] = { kind: q.kind, id: q.item && q.item.id, texto: o.answer, pois: (o.pois || []).map(p => p.id),
        /* y si la respuesta sale encima de una lista de lugares (kind «cat» con su respuesta) */
        conLista: chatBuildReply({ kind: 'cat', cats: { keys: ['playa'], label: 'X' }, kb: chatEntradaPorId(id) }).answer };
    }
    return r;
  };
  const out = { hoy: {}, cerrado: {}, abierto: {}, frases: {}, aviso: {}, nombrar: {}, antes: {} };
  const conEstado = places.filter(p => p.estado && p.estado !== 'abierto').map(p => [p, p.estado]);
  const con = (ids, estado, fn) => {
    const ps = ids.map(id => places.find(p => p.id === id)), eran = ps.map(p => ['estado' in p, p.estado]);
    ps.forEach(p => { p.estado = estado; });
    try { return fn(); } finally { ps.forEach((p, i) => { if (eran[i][0]) p.estado = eran[i][1]; else delete p.estado; }); }
  };
  const declarados = [...new Set(TG_FAQ.entradas().flatMap(e => e.lugares))];
  /* lo que se nombra: la frase de su ficha (o la de AVISO_CIERRE), o su fila con «⚠️» si hay varios para elegir */
  const dice = (L, [q, id]) => {
    chatPending = null; chatLastPoiId = null;
    const p = places.find(x => x.id === id), f = TG_ANTES.primeraFrase(p), r = chatResolve(q, null), o = chatBuildReply(r), fila = (o.pois || []).find(x => x.id === id);
    return { q, id, kind: r.kind, si: (!!f && o.answer.includes(f)) || o.answer.startsWith('⚠️ ' + nombreLugar(p)) || (!!AVISO_CIERRE[id] && o.answer.includes(tx(AVISO_CIERRE[id]))),
      fila: !!fila && fila.sub.startsWith('⚠️'), aviso: /^⚠️/.test(o.answer), texto: o.answer.slice(0, 140) };
  };
  await new Promise((si, no) => { const e = document.createElement('script'); e.src = 'modulos/antes.js'; e.onload = si; e.onerror = () => no(new Error('no llega modulos/antes.js')); document.head.appendChild(e); });
  for (const L of idiomas) {
    setLang(L);
    await espera(() => { const e = TG_FAQ.entradas().find(x => x.id === primera[L][0]); return e && e.label === primera[L][1]; }, 'faq/' + L);
    await espera(() => L === 'es' || !!places.find(p => p.id === 'pk-buenavista-casco').parking.aviso[L], 'idiomas/' + L);
    out.frases[L] = Object.fromEntries(Object.entries(AVISO_CIERRE).map(([id, k]) => [id, (UI_TX[k] || {})[L]]));
    out.aviso[L] = places.find(p => p.id === 'pk-buenavista-casco').parking.aviso[L];
    out.hoy[L] = mira(L);
    out.cerrado[L] = con(declarados, 'cerrado', () => mira(L));
    out.nombrar[L] = { si: con([...new Set(nombrados[L].map(x => x[1]))], 'cerrado', () => nombrados[L].map(x => dice(L, x))) };
    conEstado.forEach(([p]) => { p.estado = 'abierto'; });
    try { out.abierto[L] = mira(L); out.nombrar[L].no = nombrados[L].map(x => dice(L, x)); } finally { conEstado.forEach(([p, e]) => { p.estado = e; }); }
    /* la primera frase del aviso: la del asistente y la de «Antes de salir», la misma, en todas las fichas que lo llevan */
    const conAviso = places.filter(p => /^\s*⚠/.test(String(localized(p.desc) || '')));
    out.antes[L] = { n: conAviso.length, malos: conAviso.filter(p => !primeraFraseAviso(p) || primeraFraseAviso(p) !== TG_ANTES.primeraFrase(p)).map(p => p.id) };
  }
  /* un sitio de la lista que hoy sale: con cada estado de los que no se proponen, fuera */
  setLang('es');
  await espera(() => { const e = TG_FAQ.entradas().find(x => x.id === primera.es[0]); return e && e.label === primera.es[1]; }, 'faq/es');
  /* sin la respuesta del cierre (un faq/ de antes) y con lo que propone cerrado tambien: la frase sola, y nada que tocar */
  out.soloFrase = {};
  for (const it of TG_FAQ.entradas().filter(e => e.lugares.length)) {
    const r = () => { const o = chatBuildReply({ kind: 'kb', item: it }); return [o.answer, (o.pois || []).length]; };
    out.soloFrase[it.id] = con(it.lugares, 'cerrado', () => [r(), (() => { const x = it.cerrado, l = it.enSuLugar; it.cerrado = ''; it.enSuLugar = []; try { return r(); } finally { it.cerrado = x; it.enSuLugar = l; } })(),
      con(it.enSuLugar.slice(0, 1), 'cerrado', r)]);
  }
  out.noNombrados = noNombrados.map(q => { chatPending = null; chatLastPoiId = null; const x = chatResolve(q, null); return [q, x.kind, chatBuildReply(x).answer.slice(0, 90)]; });
  /* y en todos los lugares que se pueden proponer, preguntando que hay cerca: ni un aviso de otro */
  out.deOtro = places.filter(lugarSugerible).map(p => { chatPending = null; chatLastPoiId = null; const x = chatResolve('playas cerca de ' + p.name, null); return x.kind === 'poi' ? '' : (/^⚠️[^\n]*/.exec(chatBuildReply(x).answer) || [''])[0] && p.id; }).filter(Boolean);
  out.sugeribles = places.filter(lugarSugerible).length;
  /* lo que propone cada respuesta del cierre, hoy */
  out.enSuLugar = Object.fromEntries(TG_FAQ.entradas().filter(e => e.lugares.length).map(e => [e.id, e.enSuLugar.filter(id => !lugarSugerible(places.find(p => p.id === id)))]));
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
  const m = await pg.evaluate(A_MANO, { idiomas: IDIOMAS, primera: Object.fromEntries(IDIOMAS.map(L => [L, [faq[L][0].id, faq[L][0].l]])), preguntas, puesta: listaPuesta, nombrados: NOMBRADOS, noNombrados: NO_NOMBRADOS });
  /* en la pantalla: una respuesta larga (aviso, respuesta y lista) se ve desde su principio; una corta, con el final a la vista */
  const vista = [];
  await pg.evaluate(() => { places.find(p => p.id === 'benijo').estado = 'cerrado'; openChatPanel(); });
  await pg.waitForFunction(() => document.querySelectorAll('#chat-messages .chat-body').length > 0, null, { timeout: 10000 });   // la bienvenida
  for (const [q, larga] of [['playa de benijo', true], ['hola', false]]) {
    await pg.waitForFunction(() => !chatIsTyping, null, { timeout: 10000 });
    const antes = await pg.evaluate(() => document.querySelectorAll('#chat-messages .chat-body').length);
    await pg.evaluate(q => processUserMessage(q), q);
    await pg.waitForFunction(n => document.querySelectorAll('#chat-messages .chat-body').length > n, antes, { timeout: 10000 });
    /* el desplazamiento del chat es suave: se mira cuando ha acabado, cinco veces seguidas en el mismo sitio (a los 250 ms, en
       una maquina cargada, iba a medio camino) */
    await pg.evaluate(() => new Promise(listo => {
      const c = document.getElementById('chat-messages'); let y = -1, n = 0, t = 0;
      const mira = () => { n = c.scrollTop === y ? n + 1 : 0; y = c.scrollTop; if (n >= 5 || ++t > 100) listo(); else setTimeout(mira, 100); };
      setTimeout(mira, 200);
    }));
    vista.push(await pg.evaluate(([q, larga]) => {
      const c = document.getElementById('chat-messages'), b = [...c.querySelectorAll('.chat-bubble.bot')].pop(), r = b.getBoundingClientRect(), k = c.getBoundingClientRect();
      return { q, larga, texto: b.querySelector('.chat-body').textContent.slice(0, 40), arriba: Math.round(r.top - k.top), alto: c.clientHeight, cabe: c.scrollHeight - (r.top - k.top + c.scrollTop) <= c.clientHeight, final: Math.round(c.scrollHeight - c.scrollTop - c.clientHeight) };
    }, [q, larga]));
  }
  await nav.close();

  console.log('=== los datos ===');
  const malDato = d.datos.filter(x => !ESTADOS.includes(x.estado) || !/^https:\/\/[^\s]+$/.test(x.fuente || '')
    || !/^\d{4}-\d{2}-\d{2}$/.test(x.verificado || '') || isNaN(Date.parse(x.verificado)));
  caso(`${d.datos.length} lugares con estado: cada uno «abierto», «cerrado», «solo_reserva» o «restringido», con su fuente (https) y su fecha (AAAA-MM-DD)`,
    d.datos.length > 0 && malDato.length === 0, JSON.stringify(malDato));
  const jerome = Object.entries(DE_JEROME).map(([id, e]) => { const x = d.datos.find(y => y.id === id); return [id, e, x && x.estado]; });
  caso(`los de Jerome: ${jerome.map(([id, e]) => id + ', ' + e).join('; ')}`, jerome.every(([, e, v]) => e === v), JSON.stringify(jerome));
  caso(`las que solo avisan (soloAviso): ${d.soloAviso.map(x => x[0]).join(', ')}; con su fuente (https) y sin estado, que es para lo que cambia`, d.soloAviso.length > 0 && d.soloAviso.every(x => /^https:\/\/\S+$/.test(x[1]) && !x[2]), JSON.stringify(d.soloAviso));
  const enIdioma = (L, id) => L === 'es' ? ((html.split('id:"' + id + '"')[1] || '').match(/desc:\{ es:"([^"]*)"/) || [])[1]
    : (JSON.parse(fs.readFileSync(path.join(RAIZ, 'idiomas', L + '.json'), 'utf8'))[id] || {}).desc;
  const hielo = Object.keys(TEIDE_HIELO), estadoDe = id => (d.datos.find(y => y.id === id) || {}).estado;
  const puesto = hielo.some(id => (enIdioma('es', id) || '').startsWith('⚠️')), malTeide = [];
  const nombra = x => /PNT 07/.test(x) && /28/.test(x) && /Tenerife ON/.test(x);
  for (const L of IDIOMAS) {
    const t = hielo.map(id => enIdioma(L, id) || '');
    let n = 0; while (t.every(x => x.length > n && x[n] === t[0][n])) n++;
    let m = 0; while (t.every(x => x.length > m && x[x.length - 1 - m] === t[0][t[0].length - 1 - m])) m++;
    const aviso = t[0].slice(0, n), regla = t[0].slice(t[0].length - m);   // lo que tienen las seis al principio, y al final
    if (puesto && !(aviso.startsWith('⚠️') && nombra(aviso) && /20\d\d/.test(aviso))) malTeide.push(L + ': no empiezan por el mismo aviso, con su fecha: ' + aviso.slice(0, 80));
    if (puesto && nombra(regla)) malTeide.push(L + ': el aviso delante y la regla detrás, que dicen lo mismo');
    if (!puesto && t.some(x => x.startsWith('⚠️'))) malTeide.push(L + ': alguna empieza por un aviso que en castellano no está');
    if (!puesto && !(nombra(regla) && regla.match(/Tenerife ON/g).length > 1 && !/20\d\d/.test(regla))) malTeide.push(L + ': no acaban con la regla del hielo, sin fecha: ' + regla.slice(0, 80));
  }
  for (const id of hielo) {
    const quiere = puesto ? TEIDE_HIELO[id] : undefined, tiene = estadoDe(id);
    if (tiene !== quiere) malTeide.push(id + ': ' + (tiene || 'sin estado') + ', y ' + (puesto ? 'con el aviso puesto es «' + quiere + '»' : 'sin el aviso no lleva'));
    if (d.noSugeribles.includes(id) !== (quiere === 'restringido')) malTeide.push(id + (quiere === 'restringido' ? ': se propone' : ': no se propone'));
  }
  caso(`el Teide con hielo o nieve (${hielo.join(', ')}), en los ${IDIOMAS.length} idiomas: ` + (puesto ? 'el mismo aviso delante, con su fecha; restringidos y sin proponer, menos La Rambleta'
    : 'sin aviso ni estado, y la misma regla al final, sin fecha'), malTeide.length === 0, malTeide.join(' / '));
  /* lo que dice que esta cerrado, o avisa con una fecha, lleva su estado: si no, se propone igual y el robot no lo mira */
  const sinEstado = [];
  const trozos = html.slice(html.indexOf('const places = ['), html.indexOf('\n];', html.indexOf('const places = ['))).split(/\n(?= {2}\{ id:")/).slice(1);
  for (const b of trozos) {
    const id = (b.match(/id:"([^"]+)"/) || [])[1], t = (b.match(/desc:\{ es:"([^"]*)"/) || [, ''])[1], est = (b.match(/\bestado:"([^"]*)"/) || [])[1];
    if (/^⚠️ (?:Cerrad[oa]|Sin acceso)/.test(t) && est !== 'cerrado') sinEstado.push(id + ' dice que está cerrado y su estado es ' + (est || 'ninguno'));
    for (const f of t.split(/(?<=[.!?]) /)) if (new RegExp('(?:[Dd]esde el \\d+ de |\\()' + MES).test(f) && /cerrad|cortad|restring|aviso|obras|prohíb|suspend/i.test(f) && !est) sinEstado.push(id + ' avisa con fecha y no tiene estado: ' + f.slice(0, 90));
  }
  caso(`de ${trozos.length} fichas, la que dice «Cerrada» o avisa con una fecha lleva su estado, su fuente y su fecha`, trozos.length > 1000 && sinEstado.length === 0, [...new Set(sinEstado)].join(' / '));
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

  for (const [q, v] of Object.entries(d.conPerro)) caso(`el Asistente, «${q}»: ${v.length} lugares, todos de «Con mascotas»`, v.length > 0 && v.every(x => x[1]), JSON.stringify(v.filter(x => !x[1]).slice(0, 8)));
  for (const [q, v] of Object.entries(d.accesible)) caso(`el Asistente, «${q}»: ${v.length} lugares, todos de «Accesible»`, v.length > 0 && v.every(x => x[1]), JSON.stringify(v.filter(x => !x[1]).slice(0, 8)));
  caso(`el Asistente, «miradores»: los seis primeros son miradores, y no una cumbre ni un sendero (${d.miradores.map(x => x[0]).join(', ')})`, d.miradores.length === 6 && d.miradores.every(x => x[1]), JSON.stringify(d.miradores));
  for (const [q, v] of Object.entries(d.delTeide)) caso(`el Asistente, «${q}»: los seis primeros, los de alrededor${/senderos/.test(q) ? '' : ', y a los que llega el coche'} (${v.map(x => x[0]).join(', ')})`,
    v.length === 6 && v.every(x => x[1] < 20 && (/senderos/.test(q) || !x[2])), JSON.stringify(v));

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
  const teno = () => cierra('faro-teno') || cierra('kayak-punta-teno');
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
  /* la respuesta que toca: la de siempre, o la frase del cierre y la del cierre con lo que propone */
  const malEstado = { hoy: [], cerrado: [], abierto: [] };
  for (const S of Object.keys(malEstado)) for (const L of IDIOMAS) for (const e of conLugares) {
    const f = faq[L].find(x => x.id === e.id), r = m[S][L].respuestas[e.id], c = S === 'cerrado' || (S === 'hoy' && e.s.some(cierra));
    const debe = c ? e.s.map(id => '⚠️ ' + m.frases[L][id]).concat(f.x).join('\n\n') : f.a;
    if (r.kind !== 'kb' || r.id !== e.id || r.texto !== debe || !r.conLista.startsWith(debe + '\n\n') || (c ? e.r : []).join() !== r.pois.join()) malEstado[S].push(L + ' ' + e.id + ': ' + r.texto.slice(0, 200));
  }
  caso(`al preguntarlas con el lugar «cerrado», en los ${IDIOMAS.length} idiomas: la frase del cierre y la respuesta del cierre, no la de siempre, y debajo lo que propone (${conLugares.map(e => e.id + ': ' + e.r.join(', ')).join('; ')})`,
    malEstado.cerrado.length === 0, malEstado.cerrado.join(' / '));
  caso(`y hoy, lo que toca con su ficha de hoy (${conLugares.map(e => e.id + (e.s.some(cierra) ? ', la del cierre' : ', la de siempre')).join('; ')})`, malEstado.hoy.length === 0, malEstado.hoy.join(' / '));
  caso('con todo «abierto», la respuesta de siempre, sin nada debajo', malEstado.abierto.length === 0, malEstado.abierto.join(' / '));
  const manda = IDIOMAS.flatMap(L => {
    const t = faq[L].find(x => x.id === 'pla-15'), a = faq[L].find(x => x.id === 'pla-14'), w = LANZADERA[L];
    return [!w || !t.a.includes(w) ? L + ': la de siempre de Punta de Teno no dice «' + w + '»' : '', w && t.x.includes(w) ? L + ': la del cierre manda a la lanzadera' : '', !t.x.includes('369') ? L + ': la del cierre no dice que la 369 no sale' : '',
      !a.a.includes('Benijo') ? L + ': la de siempre de Anaga no nombra Benijo' : '', a.x.includes('Benijo') ? L + ': la del cierre manda a Benijo' : ''];
  }).filter(Boolean);
  caso(`la del cierre no manda alli, en los ${IDIOMAS.length} idiomas: ni a la guagua lanzadera de Punta de Teno, ni a la playa de Benijo`, manda.length === 0, manda.join(' / '));
  const malSolo = Object.entries(m.soloFrase).filter(([id, [bien, vieja, otra]]) => {
    const e = conLugares.find(x => x.id === id), f = '⚠️ ' + m.frases.es[e.s[0]];
    return bien[0] !== f + '\n\n' + e.x || bien[1] !== e.r.length || vieja[0] !== f || vieja[1] !== 0 || otra[0] !== f || otra[1] !== 0;
  });
  caso('sin la respuesta del cierre (un faq/ de antes, guardado en el movil), o si lo que propone se cierra tambien: la frase sola, nunca la de siempre', Object.keys(m.soloFrase).length === conLugares.length && malSolo.length === 0, JSON.stringify(malSolo));
  caso('lo que propone cada una se puede proponer hoy', Object.values(m.enSuLugar).every(v => v.length === 0), JSON.stringify(m.enSuLugar) + ': cambie la respuesta y «en_su_lugar» en faq/fuente/cerrado/respuestas.json');
  const sinDeclarar = [];
  for (const [id, nombre] of m.cerrados) {
    const propias = PALABRA(nombre).split(/[^a-z0-9ñ]+/).filter(w => w.length > 3 && !PALABRAS_COMUNES.has(w));
    for (const e of faq.es) for (const w of propias) {
      if (!new RegExp('(^|[^a-z0-9])' + w + '([^a-z0-9]|$)').test(PALABRA(e.a + ' ' + (e.n || '') + ' ' + (e.x || '')))) continue;
      if ((e.s || []).some(x => PALABRA((m.cerrados.find(y => y[0] === x) || ['', ''])[1]).includes(w))) continue;
      if (NOMBRAN_OTRA_COSA[e.id] && PALABRA(NOMBRAN_OTRA_COSA[e.id]) === w) continue;
      sinDeclarar.push(e.id + ' nombra «' + w + '» (' + id + ')');
    }
  }
  caso(`ninguna de las ${faq.es.length} respuestas nombra uno de los ${m.cerrados.length} lugares cerrados sin declararlo`, m.cerrados.length > 0 && sinDeclarar.length === 0, sinDeclarar.join(', '));
  /* y las fichas que el Asistente lee tampoco mandan a lo que no funciona: detras del corte, la del kayak decia «acceso solo en bus lanzadera TF-369 … o bicicleta» y
     la del faro, por donde se va; la de Taganana, que esta abierta, contaba Benijo entre sus playas; y el PR-TF 58 acababa «combinable con PR-TF 51» y con «bus de regreso» */
  const ficha = (L, id, c) => L === 'es' ? ((html.split('id:"' + id + '"')[1] || '').match(new RegExp(c + ':\\{ es:"([^"]*)"')) || [])[1] : (JSON.parse(fs.readFileSync(path.join(RAIZ, 'idiomas', L + '.json'), 'utf8'))[id] || {})[c];
  const BENIJO = /Benijo|[贝貝]尼霍|Бенихо/, malFicha = [];
  for (const L of IDIOMAS) {
    if (teno()) for (const id of ['faro-teno', 'kayak-punta-teno', 'sendero-prtf-51-punta-teno', 'sendero-prtf-58-camino-risco']) {
      const t = ficha(L, id, 'desc') || '';
      if (!t || t.includes(LANZADERA[L]) || /TF-369/.test(t)) malFicha.push(L + ' ' + id + ': la lanzadera');
      if (!/TF-445/.test(t.slice(0, 320)) || !t.startsWith('⚠️')) malFicha.push(L + ' ' + id + ': no dice el corte de la TF-445 delante');
      if (id.includes('prtf-58') && /PR-TF 51/.test(t)) malFicha.push(L + ' ' + id + ': combinado con el PR-TF 51, que acaba en la carretera cortada');
    }
    if (cierra('benijo') && (!ficha(L, 'nucleo-taganana', 'desc') || BENIJO.test(ficha(L, 'nucleo-taganana', 'desc')))) malFicha.push(L + ' nucleo-taganana: Benijo entre sus playas');
  }
  caso(`las fichas de Teno (el faro, el kayak, el PR-TF 51 y el PR-TF 58) y la de Taganana, en los ${IDIOMAS.length} idiomas: el corte delante, sin la guagua que no sale ni la playa cerrada`, malFicha.length === 0, malFicha.join(' / '));
  /* el kayak de Punta de Teno: quien puede pasar cuando la carretera esta abierta, como lo dice el Ayuntamiento (buenavistadelnorte.es, 25-12-2026): el que lleva una
     embarcacion o un equipo grande, de 8:15 a 20:15; el que tiene la tarjeta azul; y los taxis. La ficha decia «solo» el primero. El horario es solo del primero: va antes */
  const TARJETA = { es: 'tarjeta azul de aparcamiento', en: 'blue badge', fr: 'carte de stationnement', de: 'blauen Parkausweis', it: 'contrassegno blu', nl: 'gehandicaptenparkeerkaart', zh: '行动不便者停车证', zht: '行動不便者停車證',
    bg: 'синята карта за паркиране', pl: 'kartą parkingową', ro: 'cardul albastru de parcare' };
  const TAXI = { es: 'los taxis', en: 'taxis', fr: 'les taxis', de: 'Taxis', it: 'i taxi', nl: 'taxi’s', zh: '出租车', zht: '計程車', bg: 'такситата', pl: 'taksówki', ro: 'taxiurile' };
  const malKayak = IDIOMAS.filter(L => { const t = ficha(L, 'kayak-punta-teno', 'desc') || '', i = t.indexOf('20:15'), j = t.indexOf(TARJETA[L] || '¿?'), k = t.indexOf(TAXI[L] || '¿?'); return !(i > 0 && j > i && k > j); });
  caso(`el kayak de Punta de Teno, en los ${IDIOMAS.length} idiomas: con la carretera abierta pasan también la tarjeta azul y los taxis, y el horario es solo de quien lleva la embarcación`, malKayak.length === 0, malKayak.join(', '));
  const nSi = IDIOMAS.reduce((n, L) => n + m.nombrar[L].si.length, 0);
  const calla = IDIOMAS.flatMap(L => m.nombrar[L].si.filter(x => !x.si && !x.fila).map(x => L + ' «' + x.q + '» → ' + x.kind + ': ' + x.texto));
  caso(`lo cerrado, dicho cuando se nombra: ${nSi} preguntas en los ${IDIOMAS.length} idiomas («playa de Benijo», «plage de Benijo»…), con la frase de su ficha o, si hay varios para elegir, con «⚠️» en su fila`, nSi > 60 && calla.length === 0, calla.join(' / '));
  const deMas = IDIOMAS.flatMap(L => m.nombrar[L].no.filter(x => x.kind !== 'poi' && (x.aviso || x.fila)).map(x => L + ' «' + x.q + '» → ' + x.texto));
  caso('con todo «abierto», ni un aviso', deMas.length === 0, deMas.join(' / '));
  const malNo = m.noNombrados.filter(x => x[1] !== 'poi' && /^⚠️/.test(x[2]) && !(x[1] === 'kb' && conLugares.some(e => x[2].includes(m.frases.es[e.s[0]].slice(0, 30)))));
  caso(`y lo que no se nombra no se dice (${NO_NOMBRADOS.map(x => '«' + x + '»').join(', ')})`, malNo.length === 0, JSON.stringify(malNo));
  caso(`«playas cerca de…» con los ${m.sugeribles} lugares que se pueden proponer: ningun aviso de otro`, m.sugeribles > 1000 && m.deOtro.length === 0, m.deOtro.join(', '));
  const malAntes = IDIOMAS.filter(L => !(m.antes[L].n > 10) || m.antes[L].malos.length);
  caso(`la frase del aviso, la misma que en «Antes de salir», en las fichas que lo llevan (${m.antes.es.n} en castellano) y en los ${IDIOMAS.length} idiomas`, malAntes.length === 0, JSON.stringify(malAntes.map(L => [L, m.antes[L]])));
  const malVista = vista.filter(v => v.larga ? (v.cabe || !/^⚠️/.test(v.texto) || v.arriba < 0 || v.arriba > 40) : !(v.final <= 1 && v.arriba >= 0));
  caso('en la pantalla, la respuesta que no cabe se ve desde su «⚠️», y la que cabe, entera', vista.length === 2 && malVista.length === 0, JSON.stringify(vista));
  const malGlobo = IDIOMAS.filter(L => m.hoy[L].globo.includes('⚠️ ' + m.frases[L]['faro-teno']) !== teno() || m.hoy[L].globo.includes(m.aviso[L]) !== !teno()
    || m.abierto[L].globo.includes(m.frases[L]['faro-teno']) || !m.abierto[L].globo.includes('⚠️ ' + m.aviso[L]));
  caso(`el aparcamiento de Buenavista, en los ${IDIOMAS.length} idiomas: ${teno() ? 'la carretera cortada, y no la guagua que no sale' : 'su aviso de siempre'}; con todo «abierto», su aviso`, malGlobo.length === 0,
    malGlobo.map(L => L + ': ' + m.hoy[L].globo).join(' / '));
  caso('sin errores de pagina', errores.length === 0, errores.join(' / '));

  console.log('\n' + (malos ? malos + ' de ' + total + ' fallan' : total + ' de ' + total));
  process.exit(malos ? 1 : 0);
})().catch(e => { console.error(e && e.stack || e); process.exit(2); });
