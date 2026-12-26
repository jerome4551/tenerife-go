#!/usr/bin/env node
/* Los 7 controles de la seccion 6 del documento de reconstruccion (y el 8; el 9, de la nota 124; el 10, de la 127; el 11, de la 128;
 * el 12 y el 13, de la 131; el 14 y el 15, de la 133; y el 16, de la 164).
 * Se lanza tras cada fase. Sale con codigo 1 si falla alguno.
 *
 *     node tools/verificar_red.js
 *
 * No modifica nada: lee datos/titsa.js, donde vive la red desde el 9 de
 * octubre de 2026, y evalua sus estructuras. Y mira que index.html la cargue.  */
'use strict';
const fs = require('fs');
const path = require('path');

const RAIZ = path.dirname(__dirname);
const RUTA_RED = 'datos/titsa.js';
const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
const src = fs.existsSync(path.join(RAIZ, RUTA_RED)) ? fs.readFileSync(path.join(RAIZ, RUTA_RED), 'utf8') : '';

function grab(decl, abre) {
  const i = src.indexOf(decl);
  if (i < 0) return null;
  const o = src.indexOf(abre, i);
  const cierra = abre === '[' ? ']' : '}';
  let d = 0, q = null;
  for (let k = o; k < src.length; k++) {
    const c = src[k], p = src[k - 1];
    if (q) { if (c === q && p !== '\\') q = null; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === abre) d++;
    else if (c === cierra) { d--; if (d === 0) return eval('(' + src.slice(o, k + 1) + ')'); }
  }
  return null;
}

const BBOX = { laMin: 27.9, laMax: 28.65, loMin: -17.05, loMax: -16.0 };
const UMBRAL_PAREJA_M = 80;

const norm = s => (s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

const metros = (a, b) => {
  const R = 6371000, r = Math.PI / 180;
  const dLa = (b[0] - a[0]) * r, dLo = (b[1] - a[1]) * r;
  const h = Math.sin(dLa / 2) ** 2
          + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

const LINES = grab('const TITSA_LINES = [', '[');
const CAT = grab('const TITSA_PARADAS = {', '{');

let fallos = 0;
const ok = (n, cond, detalle) => {
  if (!cond) fallos++;
  console.log('  ' + (cond ? 'OK   ' : 'FALLO') + '  ' + n + (detalle ? '  ·  ' + detalle : ''));
};

/* ── DONDE VIVE LA RED, Y QUE LA APP LA CARGUE ─────────────────────────────
   El 9 de octubre de 2026 TITSA_PARADAS y TITSA_LINES salieron de index.html
   a datos/titsa.js, tal cual. Tres cosas que ningun otro control de este
   fichero veria si se rompen:
     · si index.html deja de cargarlo, la app sigue en pie SIN GUAGUAS
       (TITSA_SIN_DATOS) y todo lo de abajo, que mira los datos, da verde;
     · si la red vuelve a estar tambien en index.html, hay dos copias y solo
       una es la que se ve;
     · si en datos/titsa.js entra codigo, deja de ser un fichero de datos que
       se puede regenerar entero. */
console.log('Donde vive la red\n');
{
  const declara = /^\s*(?:const|let|var)\s+TITSA_(?:LINES|PARADAS)\b/m.test(html);
  ok('la red no esta tambien en index.html', !declara, declara ? 'index.html declara TITSA_LINES o TITSA_PARADAS' : '');
  const etiquetas = [...html.matchAll(/<script\b[^>]*\bsrc\s*=\s*["']\.?\/?datos\/titsa\.js["'][^>]*>/gi)];
  const primerUso = (() => {
    const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi; let m;
    while ((m = re.exec(html))) if (!/\bsrc\s*=/i.test(m[1]) && /\bTITSA_(?:LINES|PARADAS)\b/.test(m[2].replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, ''))) return m.index;
    return -1;
  })();
  const sincrona = etiquetas.length === 1 && !/\b(?:defer|async)\b/i.test(etiquetas[0][0]);
  ok('index.html carga ' + RUTA_RED + ' una vez, sin defer ni async', sincrona,
     etiquetas.length === 1 ? etiquetas[0][0].replace(/\s+/g, ' ').slice(0, 50) : etiquetas.length + ' etiquetas');
  ok('y antes del primer codigo que usa la red', etiquetas.length === 1 && primerUso > etiquetas[0].index,
     'etiqueta en ' + (etiquetas.length ? html.slice(0, etiquetas[0].index).split('\n').length : '-') +
     ' · primer uso en ' + (primerUso >= 0 ? html.slice(0, primerUso).split('\n').length : '-'));
  let solo = false, detalle = 'no existe';
  if (src) {
    try {
      const acorn = require('./acorn_local');
      const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'script' });
      const que = ast.body.map(n => n.type === 'VariableDeclaration' && n.kind === 'const' && n.declarations.length === 1 ? n.declarations[0].id.name : n.type);
      let raro = '';
      (function mira(n) {
        if (!n || typeof n !== 'object' || raro) return;
        if (Array.isArray(n)) { n.forEach(mira); return; }
        if (typeof n.type === 'string' && !['Program', 'VariableDeclaration', 'VariableDeclarator', 'Identifier', 'ObjectExpression', 'ArrayExpression', 'Property', 'Literal', 'UnaryExpression'].includes(n.type)) raro = n.type;
        if (n.type === 'Property' && n.computed) raro = 'clave calculada';
        for (const k of Object.keys(n)) if (k !== 'key' && k !== 'type') mira(n[k]);
      })(ast);
      solo = que.join() === 'TITSA_PARADAS,TITSA_LINES' && !raro;
      detalle = solo ? 'las dos constantes, literales puros' : 'trae ' + que.join(', ') + (raro ? ' · ' + raro : '');
    } catch (e) { detalle = 'no se puede analizar: ' + e.message; }
  }
  ok(RUTA_RED + ' son datos y nada mas', solo, detalle);
}

console.log('\nControles de la seccion 6\n');

if (!LINES) { console.log('  FALLO  no encuentro TITSA_LINES en ' + RUTA_RED); process.exit(1); }
/* Antes de la fase 2 no habia catalogo y los controles 2 y 3 se saltaban.
   Esa fase acabo hace meses: hoy, sin catalogo, la red esta rota. */
if (!CAT) { console.log('  FALLO  no encuentro TITSA_PARADAS en ' + RUTA_RED); process.exit(1); }

// Hidratar igual que la app: leyendo el fichero crudo, las lineas regeneradas
// tienen claves, no objetos, y sin este paso los controles 5, 6 y 7 miden mal.
let hidratadas = 0;
if (CAT) for (const line of LINES) {
  if (!Array.isArray(line.paradas) || typeof line.paradas[0] !== 'string') continue;
  const term = new Set(line.terminales || []);
  const usados = new Set();
  line.paradas = line.paradas.map((ref, i) => {
    const p = CAT[ref];
    if (!p) return null;
    let pid = line.id + '-' + ref;
    if (usados.has(pid)) pid = pid + '-' + i;
    usados.add(pid);
    return { id: pid, stopId: ref, nombre: p.n, lat: p.la, lng: p.lo,
             municipio: p.m, esTerminal: term.has(ref) };
  }).filter(Boolean);
  hidratadas++;
}
const sinHidratar = LINES.filter(l => Array.isArray(l.paradas) && typeof l.paradas[0] === 'string');
if (hidratadas) console.log('  (hidratadas %d lineas para medir)\n', hidratadas);
if (sinHidratar.length) {
  console.log('  AVISO  %d lineas con claves sin resolver: %s\n',
    sinHidratar.length, sinHidratar.map(l => l.id).join(' '));
}
const todas = LINES.flatMap(l => (Array.isArray(l.paradas) ? l.paradas : []))
                   .filter(p => p && typeof p === 'object');
const ids = {};
todas.forEach(p => { ids[p.id] = (ids[p.id] || 0) + 1; });
const dupId = Object.keys(ids).filter(k => ids[k] > 1);

// 1 · bbox
const fuera = [];
if (CAT) for (const k of Object.keys(CAT)) {
  const e = CAT[k];
  if (!(e.la >= BBOX.laMin && e.la <= BBOX.laMax && e.lo >= BBOX.loMin && e.lo <= BBOX.loMax))
    fuera.push(k + ' ' + e.n);
}
for (const p of todas) {
  if (!(p.lat >= BBOX.laMin && p.lat <= BBOX.laMax && p.lng >= BBOX.loMin && p.lng <= BBOX.loMax))
    fuera.push((p.id || '?') + ' ' + p.nombre);
}
ok('1 · bbox, cero excepciones', fuera.length === 0,
   fuera.length ? fuera.slice(0, 5).join(' | ') : (CAT ? Object.keys(CAT).length + ' del catalogo + ' : '') + todas.length + ' paradas');

// 2 · integridad referencial
if (CAT) {
  const huerfanas = [];
  for (const l of LINES) {
    if (!Array.isArray(l.paradas)) continue;
    for (const ref of l.paradas) {
      if (typeof ref === 'string' && !CAT[ref]) huerfanas.push(l.id + '/' + ref);
    }
    for (const t of (l.terminales || [])) if (!CAT[t]) huerfanas.push(l.id + '/terminal ' + t);
  }
  ok('2 · integridad referencial', huerfanas.length === 0,
     huerfanas.length ? huerfanas.slice(0, 5).join(' | ') : 'ninguna clave huerfana');
} else {
  console.log('  --     2 · integridad referencial  ·  aun no hay TITSA_PARADAS');
}

// 3 · dos claves con el mismo rotulo, a mas de 80 m
if (CAT) {
  const porNom = new Map();
  for (const k of Object.keys(CAT)) {
    const n = norm(CAT[k].n);
    if (!porNom.has(n)) porNom.set(n, []);
    porNom.get(n).push(k);
  }
  const juntas = [];
  for (const [n, ks] of porNom) {
    for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) {
      const a = CAT[ks[i]], b = CAT[ks[j]];
      const d = metros([a.la, a.lo], [b.la, b.lo]);
      if (d <= UMBRAL_PAREJA_M) juntas.push(a.n + ': ' + ks[i] + '/' + ks[j] + ' a ' + d.toFixed(0) + ' m');
    }
  }
  ok('3 · agrupacion ida/vuelta', juntas.length === 0,
     juntas.length ? juntas.slice(0, 5).join(' | ') : 'ningun rotulo repetido a menos de 80 m');
} else {
  console.log('  --     3 · agrupacion ida/vuelta  ·  aun no hay TITSA_PARADAS');
}

// 4 · terminales
const malT = [];
for (const l of LINES) {
  if (!Array.isArray(l.terminales)) continue;
  if (l.terminales.length !== 2) { malT.push(l.id + ': ' + l.terminales.length + ' terminales'); continue; }
  const claves = Array.isArray(l.paradas) && typeof l.paradas[0] === 'string'
    ? l.paradas : (l.paradas || []).map(p => p.stopId).filter(Boolean);
  for (const t of l.terminales) if (!claves.includes(t)) malT.push(l.id + ': terminal ' + t + ' fuera de paradas');
}
const conT = LINES.filter(l => Array.isArray(l.terminales)).length;
ok('4 · terminales', malT.length === 0,
   malT.length ? malT.slice(0, 5).join(' | ') : conT + ' lineas con terminales[], todas con 2 y dentro');

// 5 · aeropuertos: los filtros devuelven lista no vacia
const TFS = [28.0445, -16.5722], TFN = [28.4827, -16.3414];
const TFS_IDS = ['7571', '8326'], TFN_IDS = ['4537'];
const sirve = (l, ids, C) => (l.paradas || []).some(p =>
  (p.stopId && ids.includes(p.stopId)) || (p.lat === C[0] && p.lng === C[1]));
const porCoordTFS = LINES.filter(l => sirve(l, TFS_IDS, TFS));
const porCoordTFN = LINES.filter(l => sirve(l, TFN_IDS, TFN));
const cercaTFS = LINES.filter(l => (l.paradas || []).some(p => p.lat && metros([p.lat, p.lng], TFS) < 400));
const cercaTFN = LINES.filter(l => (l.paradas || []).some(p => p.lat && metros([p.lat, p.lng], TFN) < 400));
// El contraste con la proximidad es la senal de la seccion 4: si al reanclar
// al GTFS la igualdad exacta cae a 0 pero sigue habiendo lineas cerca, el
// filtro se ha quedado obsoleto y hay que pasarlo a stopId.
// Ojo: cerca de TFN hay un «Cruce de Los Rodeos» a 227 m que es OTRA parada,
// asi que el conteo por proximidad es normalmente mayor. No es un fallo.
ok('5 · aeropuertos, filtro vigente', porCoordTFS.length > 0 && porCoordTFN.length > 0,
   'por coordenada exacta TFS ' + porCoordTFS.length + ', TFN ' + porCoordTFN.length +
   '   (referencia por proximidad <400 m: ' + cercaTFS.length + ' y ' + cercaTFN.length + ')');

// 6 · prueba visual: 347 y 054
const orden = num => {
  const l = LINES.find(x => String(x.numero) === num);
  if (!l || !Array.isArray(l.paradas)) return '(no existe)';
  return l.paradas.map(p => (typeof p === 'string' ? p : p.nombre)).join(' -> ');
};
const o347 = orden('347'), o054 = orden('054');
// El GTFS puede dar el recorrido en cualquier sentido: vale en los dos.
const rev = t => t.split(' -> ').reverse().join(' -> ');
const cumple = (t, re) => re.test(t) || re.test(rev(t));
const bien347 = cumple(o347, /Orotava[\s\S]*Benijos[\s\S]*Palo Blanco[\s\S]*Realejo/);
const bien054 = cumple(o054, /Ravelo[\s\S]*Altos del Sauzal/);
ok('6 · la 347 sube por Benijos y Palo Blanco', bien347, o347);
ok('6 · la 054 llega a Altos del Sauzal por Ravelo', bien054, o054);

// 7 · el buscador da UN resultado para «Anaza»
const busca = q => {
  const qq = norm(q), claves = new Set();
  for (const l of LINES) for (const p of (l.paradas || [])) {
    if (!p || typeof p !== 'object') continue;
    if (norm(p.nombre).includes(qq) || norm(p.municipio).includes(qq))
      claves.add(p.lat.toFixed(4) + ',' + p.lng.toFixed(4));
  }
  return claves;
};
// El GTFS tiene paradas distintas cuyo nombre contiene el mismo toponimo
// (tres con «Anaza», siete «El Calvario» por toda la isla): pedir UN resultado
// es inalcanzable y no es lo que importa. Lo que no puede haber son dos
// resultados en el mismo sitio, que era el sintoma original.
const juntos = q => {
  const v = [...busca(q)].map(k => k.split(',').map(Number));
  const out = [];
  for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) {
    const d = metros(v[i], v[j]);
    if (d < 80) out.push(d.toFixed(0) + ' m');
  }
  return out;
};
['Anaza', 'Bailadero', 'Calvario'].forEach(q => {
  const n = busca(q).size, j = juntos(q);
  ok('7 · «' + q + '» sin dos resultados en el mismo sitio', j.length === 0,
     n + ' resultado(s)' + (j.length ? ', pares a ' + j.join(', ') : ''));
});

ok('8 · ids de parada unicos', dupId.length === 0,
   dupId.length ? dupId.slice(0, 4).join(' | ') : todas.length + ' paradas, 0 repetidos');

/* 9 · restricciones (nota 124, 9 de diciembre de 2026): donde la guagua no recoge o no deja, de la web de TITSA (el
   GTFS no lo trae). Cada tramo: sentido 1 o -1, «subir» o «bajar», desde y hasta dentro del recorrido y en su
   sentido, y que sean las paradas de sus claves (si el recorrido cambia, los indices ya no valen); y su cita, de la
   web de esa linea. Lo usa el planificador (busNoPara, en index.html). */
const malR = [];
let tramosR = 0;
const conR = LINES.filter(l => l.restricciones !== undefined);
for (const l of conR) {
  if (!Array.isArray(l.restricciones) || !l.restricciones.length) { malR.push(l.id + ': restricciones vacias o no es una lista'); continue; }
  const claves = (l.paradas || []).map(p => (typeof p === 'string' ? p : p.stopId));
  for (const x of l.restricciones) {
    tramosR++;
    const n = claves.length;
    const bien = (x.sentido === 1 || x.sentido === -1) && (x.no === 'subir' || x.no === 'bajar')
      && Number.isInteger(x.desde) && Number.isInteger(x.hasta) && x.desde >= 0 && x.hasta >= 0 && x.desde < n && x.hasta < n
      && (x.hasta - x.desde) * x.sentido >= 0;
    if (!bien) { malR.push(l.id + ': ' + JSON.stringify(x).slice(0, 120)); continue; }
    if (!Array.isArray(x.claves) || claves[x.desde] !== x.claves[0] || claves[x.hasta] !== x.claves[1])
      malR.push(l.id + ': ' + x.desde + '-' + x.hasta + ' son ' + claves[x.desde] + '-' + claves[x.hasta] + ', y dice ' + JSON.stringify(x.claves));
    if (typeof x.fuente !== 'string' || x.fuente.indexOf('titsa.com, línea ' + l.numero + ' (') !== 0 || !/«[^»]{20,}»/.test(x.fuente))
      malR.push(l.id + ': sin su cita de la web de TITSA');
    /* Nota 127: una nota que en la web es solo de los laborables lleva dias:"laborables" (y la app la aplica solo esos
       dias); no hay otro valor, y su cita tiene que ser de las notas de los laborables y de ninguna otra tabla (la de
       «notas de laborables y de sábados, domingos y festivos» vale todos los dias). */
    const seccion = typeof x.fuente === 'string' ? (x.fuente.match(/\), ([^:«]*):/) || [, ''])[1] : '';
    if (x.dias !== undefined && (x.dias !== 'laborables' || !/ de laborables$/.test(seccion) || /sábados|domingos|festivos/.test(seccion)))
      malR.push(l.id + ': dias ' + JSON.stringify(x.dias) + ' sin su cita de las notas de los laborables (' + seccion + ')');
  }
}
ok('9 · donde no recoge o no deja', malR.length === 0,
   malR.length ? malR.slice(0, 4).join(' | ') : conR.length + ' lineas, ' + tramosR + ' tramos: en su recorrido, en su sentido y con su cita'
   + ' (' + LINES.reduce((n, l) => n + (l.restricciones || []).filter(x => x.dias === 'laborables').length, 0) + ' solo los laborables)');

/* 10 · las paradas por las que no pasa (nota 127, 11 de diciembre de 2026): de las lineas de frecuencia, por sentido,
   los tramos de su recorrido por los que no pasa ni la mitad de sus guaguas, del GTFS de TITSA (tools/gtfs_horarios.py,
   --rehacer-no-pasa). Cada tramo: sentido 1 o -1 (en una circular, solo 1), desde y hasta dentro del recorrido y en
   su sentido, las paradas de sus claves, y sin pisarse con otro del mismo sentido. Solo en las de frecuencia: las de
   pocas salidas llevan su horario. Y con la forma que lee el robot (un tramo por linea, como lo escribe). */
const esFrecuencia = f => /(\d+(?:[.,]\d+)?)\s*h\b/i.test(f || '') || /\d+\s*min/i.test(f || '');
const malNP = [];
let tramosNP = 0, lineasNP = 0;
for (const l of LINES) {
  if (l.noPasa === undefined) continue;
  lineasNP++;
  if (!Array.isArray(l.noPasa) || !l.noPasa.length) { malNP.push(l.id + ': noPasa vacio o no es una lista'); continue; }
  if (!esFrecuencia(l.frecuencia)) malNP.push(l.id + ': noPasa en una linea que no es de frecuencia («' + l.frecuencia + '»)');
  const claves = (l.paradas || []).map(p => (typeof p === 'string' ? p : p.stopId));
  const n = claves.length, circular = n >= 4 && claves[0] === claves[n - 1];
  const usados = { '1': new Set(), '-1': new Set() };
  for (const x of l.noPasa) {
    tramosNP++;
    const bien = (x.sentido === 1 || (x.sentido === -1 && !circular)) && Number.isInteger(x.desde) && Number.isInteger(x.hasta)
      && x.desde >= 0 && x.hasta >= 0 && x.desde < n && x.hasta < n && (x.hasta - x.desde) * x.sentido >= 0
      && Object.keys(x).sort().join(',') === 'claves,desde,hasta,sentido';
    if (!bien) { malNP.push(l.id + ': ' + JSON.stringify(x).slice(0, 120)); continue; }
    if (!Array.isArray(x.claves) || claves[x.desde] !== x.claves[0] || claves[x.hasta] !== x.claves[1])
      malNP.push(l.id + ': ' + x.desde + '-' + x.hasta + ' son ' + claves[x.desde] + '-' + claves[x.hasta] + ', y dice ' + JSON.stringify(x.claves));
    for (let i = Math.min(x.desde, x.hasta); i <= Math.max(x.desde, x.hasta); i++) {
      if (usados[String(x.sentido)].has(i)) malNP.push(l.id + ': la parada ' + i + ' esta en dos tramos del sentido ' + x.sentido);
      usados[String(x.sentido)].add(i);
    }
  }
}
// la forma que lee el robot: «noPasa:[», un tramo por linea con sus cuatro campos en este orden, y «],»
const formaNP = (src.match(/\bnoPasa:\[\n(?: {6}\{ sentido:-?1, desde:\d+, hasta:\d+, claves:\["[^"]+","[^"]+"\] \},\n)+ {4}\],/g) || []).length;
if (formaNP !== lineasNP) malNP.push('con la forma que lee el robot, ' + formaNP + ' de ' + lineasNP + ' noPasa');
ok('10 · donde no pasa', malNP.length === 0,
   malNP.length ? malNP.slice(0, 4).join(' | ') : lineasNP + ' lineas de frecuencia, ' + tramosNP + ' tramos: en su recorrido, en su sentido y sin pisarse');

/* 11 · los dos sentidos (nota 128, 12 de diciembre de 2026): las lineas de frecuencia que rehace tools/gtfs_recorridos.py
   con el GTFS de TITSA llevan el trazado de la vuelta donde va por otro sitio que la ida (viaVuelta: una lista de
   tramos, cada uno de dos puntos o mas, [lat, lng] dentro de la isla), lo que tarda la vuelta (minutosVuelta: minutos
   enteros, como «minutos») y lo que tarda hasta cada parada (tiempos, el sentido 1, y tiemposVuelta, el -1: una lista
   como «paradas», con minutos desde la primera parada del sentido, que va subiendo en su orden, y null donde no para:
   nada donde el noPasa dice que no pasa; y su ultima, «minutos» o «minutosVuelta», redondeados). Solo en las que no
   son circulares (tiemposVuelta y lo de la vuelta), y con su «via» y sus «minutos». */
const enIsla = q => Array.isArray(q) && q.length === 2 && q.every(Number.isFinite) && q[0] > 27.9 && q[0] < 28.7 && q[1] > -17 && q[1] < -16;
const malV = [];
let conVV = 0, tramosVV = 0, conMV = 0, conTiempos = 0;
for (const l of LINES) {
  const claves = (l.paradas || []).map(p => (typeof p === 'string' ? p : p.stopId));
  const circular = claves.length >= 4 && claves[0] === claves[claves.length - 1];
  if (l.viaVuelta !== undefined) {
    conVV++;
    if (circular || !Array.isArray(l.via) || !l.via.length) malV.push(l.id + ': viaVuelta en una circular o sin via');
    if (!Array.isArray(l.viaVuelta) || !l.viaVuelta.length) { malV.push(l.id + ': viaVuelta vacio o no es una lista'); continue; }
    for (const t of l.viaVuelta) {
      tramosVV++;
      if (!Array.isArray(t) || t.length < 2 || !t.every(enIsla)) malV.push(l.id + ': un tramo de viaVuelta mal formado: ' + JSON.stringify(t).slice(0, 80));
    }
  }
  const marcado = (i, s) => (l.noPasa || []).some(t => t.sentido === s && i >= Math.min(t.desde, t.hasta) && i <= Math.max(t.desde, t.hasta));
  for (const [campo, s, min] of [['tiempos', 1, l.minutos], ['tiemposVuelta', -1, l.minutosVuelta]]) {
    const T = l[campo];
    if (T === undefined) continue;
    conTiempos++;
    if (!Array.isArray(T) || T.length !== claves.length || (s === -1 && circular)) { malV.push(l.id + ': ' + campo + ' no es una lista como «paradas»' + (circular ? ' (circular)' : '')); continue; }
    const orden = T.map((x, i) => i).filter(i => T[i] !== null);
    if (s === -1) orden.reverse();
    if (T.some(x => x !== null && !(typeof x === 'number' && Number.isFinite(x) && x >= 0))) malV.push(l.id + ': ' + campo + ' con un valor que no es un número o null');
    else if (orden.some(i => marcado(i, s))) malV.push(l.id + ': ' + campo + ' en una parada por la que no pasa (' + orden.filter(i => marcado(i, s)).join(', ') + ')');
    else if (!orden.length || T[orden[0]] !== 0 || orden.some((i, k) => k && T[i] < T[orden[k - 1]])) malV.push(l.id + ': ' + campo + ' no empieza en 0 o baja en su orden');
    else if (!Number.isInteger(min) || Math.abs(min - T[orden[orden.length - 1]]) > 0.5) malV.push(l.id + ': ' + campo + ' acaba en ' + T[orden[orden.length - 1]] + ' y sus minutos son ' + min);
  }
  if (l.minutosVuelta !== undefined) {
    conMV++;
    if (circular || !Number.isInteger(l.minutosVuelta) || l.minutosVuelta < 1 || !Number.isInteger(l.minutos) || l.minutos < 1)
      malV.push(l.id + ': minutosVuelta ' + JSON.stringify(l.minutosVuelta) + ' (minutos ' + JSON.stringify(l.minutos) + (circular ? ', circular' : '') + ')');
  }
}
ok('11 · los dos sentidos', malV.length === 0,
   malV.length ? malV.slice(0, 4).join(' | ') : conVV + ' lineas con viaVuelta (' + tramosVV + ' tramos), ' + conMV + ' con minutosVuelta y ' + conTiempos + ' listas de tiempos, bien formados');

/* 12 · los nombres de las lineas (nota 131, 12 de diciembre de 2026; Jerome, a la pregunta 1 de la nota 128: «si», y a
   la de las cinco mas: «Sí, las 5»): las quince cuyo nombre decia sitios por los que no pasan llevan el del GTFS de TITSA
   (route_long_name), con las tildes del castellano, los sitios separados por « — » y lo que no es un sitio entre
   parentesis, como lo escribe la web de TITSA; las circulares del Intercambiador, «Circular Intercambiador — …», como la
   228 y la 920. Y ninguna linea sin nombre ni dos con el mismo: la 110 y la 111 tienen el mismo en el GTFS. */
const NOMBRES_131 = {
  '032': 'Güímar — Las Eras — La Sombrera',
  '103': 'La Laguna — Puerto de la Cruz (directa por El Botánico)',
  '111': 'Santa Cruz — Costa Adeje',
  '114': 'Santa Cruz — Enlace Güímar — San Isidro',
  '121': 'Güímar — Arafo — Polígono de Güímar — Candelaria',
  '127': 'Güímar — Candelaria (por TF-28)',
  '233': 'Intercambiador Santa Cruz — El Cardonal — Finca España',
  '903': 'Muelle Norte — Ramblas — García Escámez — Moraditas (parte baja)',
  '911': 'Muelle Norte — Ramblas — Barrio de La Salud — Juan XXIII',
  '914': 'Circular Intercambiador — Plaza Weyler — Calle El Pilar — Plaza de España',
  '916': 'Intercambiador — María Jiménez — Los Valles',
  '921': 'Circular Intercambiador — Avenida Reyes Católicos',
  '923': 'Muelle Norte — Ramblas — Moraditas (parte baja)',
  '933': 'Taco — Barranco Grande — Cruce Santa María — El Tablero',
  '939': 'Taco — El Sobradillo — Llano del Moro',
};
const malN = [];
for (const [num, nombre] of Object.entries(NOMBRES_131)) {
  const ls = LINES.filter(l => l.numero === num);
  if (ls.length !== 1) malN.push('la ' + num + ' sale ' + ls.length + ' veces');
  else if (ls[0].nombre !== nombre) malN.push('la ' + num + ' se llama «' + ls[0].nombre + '»');
}
const sinNombre = LINES.filter(l => typeof l.nombre !== 'string' || !l.nombre.trim());
if (sinNombre.length) malN.push('sin nombre: ' + sinNombre.map(l => l.id).join(', '));
const porNombre = {};
for (const l of LINES) (porNombre[l.nombre] = porNombre[l.nombre] || []).push(l.numero);
for (const [n, nums] of Object.entries(porNombre)) if (nums.length > 1) malN.push('«' + n + '» es el nombre de ' + nums.join(' y '));
ok('12 · los nombres de las lineas', malN.length === 0,
   malN.length ? malN.slice(0, 4).join(' | ') : Object.keys(NOMBRES_131).length + ' con el nombre del GTFS de TITSA; las ' + LINES.length + ', con nombre y sin repetirlo');

/* 13 · las guaguas de la ficha del Parque Maritimo César Manrique (nota 131): en los once idiomas, las lineas que dice
   son las de la 102, la 103 y la 110 que pasan, en la app, a menos de 600 m de la ficha (la parada mas cercana de las
   tres que pasan por aqui es Meridiano, a 503 m). La 103 va de La Laguna al Puerto de la Cruz en el horario completo
   del GTFS del 8-12-2026 (del 8 al 21) y la plantilla de despues la lleva a Santa Cruz: si un horario completo la
   vuelve a traer, al rehacer su recorrido este control pide que la ficha la diga otra vez. */
const malF = [];
let detF = '';
{
  const ID = 'parque-cesar-manrique', CERCA_M = 600, CANDIDATAS = ['102', '103', '110'];
  const FRASE = { es: ['Bus líneas ', '.'], en: ['Bus lines ', '.'], fr: ['Bus ', '.'], de: ['Bus ', '.'], it: ['Autobus linee ', '.'],
                  nl: ['Buslijnen ', '.'], pl: ['Autobusy ', '.'], ro: ['Autobuzele ', '.'], bg: ['Автобуси ', '.'],
                  zh: ['巴士', '路。'], zht: ['巴士', '路。'] };
  const m = html.match(new RegExp('\\{ id:"' + ID + '"[^\\n]*?lat:(-?[\\d.]+), lng:(-?[\\d.]+)[^\\n]*\\n\\s*desc:\\{ es:"((?:[^"\\\\]|\\\\.)*)"'));
  if (!m) malF.push('index.html: la ficha ' + ID + ' no esta como se espera');
  else {
    const punto = [+m[1], +m[2]];
    const cerca = {};
    for (const num of CANDIDATAS) {
      const l = LINES.find(x => x.numero === num);
      let d = Infinity;
      for (const p of (l && l.paradas) || []) {
        const c = typeof p === 'string' ? CAT && CAT[p] : p;
        const q = c && (c.la != null ? [c.la, c.lo] : [c.lat, c.lng]);
        if (q && Number.isFinite(q[0])) d = Math.min(d, metros(punto, q));
      }
      cerca[num] = d;
    }
    const deben = CANDIDATAS.filter(n => cerca[n] <= CERCA_M);
    detF = deben.map(n => 'la ' + n + ' a ' + Math.round(cerca[n]) + ' m').join(', ') + '; '
      + CANDIDATAS.filter(n => cerca[n] > CERCA_M).map(n => 'la ' + n + ' a ' + (Number.isFinite(cerca[n]) ? Math.round(cerca[n]) + ' m' : 'ninguna parada')).join(', ');
    const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    for (const [L, [pre, fin]] of Object.entries(FRASE)) {
      let texto = null;
      if (L === 'es') { try { texto = JSON.parse('"' + m[3] + '"'); } catch (e) { texto = m[3]; } }
      else {
        try { texto = (JSON.parse(fs.readFileSync(path.join(RAIZ, 'idiomas', L + '.json'), 'utf8'))[ID] || {}).desc; } catch (e) { texto = null; }
      }
      if (typeof texto !== 'string') { malF.push(L + ': sin la ficha'); continue; }
      const re = new RegExp(esc(pre) + '(\\d+(?:(?:, |、| [^\\s\\d.,]+ )\\d+)*)' + esc(fin), 'g');
      const hay = [...texto.matchAll(re)];
      if (hay.length !== 1) { malF.push(L + ': la frase de las guaguas sale ' + hay.length + ' veces'); continue; }
      const dice = hay[0][1].match(/\d+/g);
      const igual = dice.length === deben.length && deben.every(n => dice.includes(n)) && new Set(dice).size === dice.length;
      if (!igual) malF.push(L + ': dice ' + dice.join(', ') + ' y pasan cerca ' + (deben.join(', ') || 'ninguna'));
    }
  }
}
ok('13 · las guaguas de la ficha del Parque Maritimo', malF.length === 0,
   malF.length ? malF.slice(0, 4).join(' | ') : 'en los once idiomas: ' + detF);

/* 14 · las guaguas de las fichas de Playa del Duque, Playa Amarilla y el Parque Natural El Montillo (nota 133): en los
   once idiomas, cada ficha dice su frase de las guaguas una vez (FRASES_133), y cada parada que nombra esta en la app,
   con ese nombre, a esa distancia de la ficha como mucho, y cada linea que dice para alli en los dos sentidos (en una
   de las paradas con ese nombre: la de un lado y la de enfrente), con la regla de la app (busParaAlli: el noPasa de
   datos/titsa.js y, si se hizo con este recorrido, el no_pasa de datos/titsa-horarios.json; con los dos). La 471 y la
   473 no pasaban por El Duque; Minerva no es la 7306; la 102 y la 30 paran a 1,7 km de El Montillo, en la autopista.
   Nota 140 (Jerome, el 14-12-2026, a la segunda pregunta de la nota 133: «Sí, con “de lunes a viernes”»): Playa
   Amarilla nombra tambien la 468, en José Antonio Tavío (8248), a 371 m, que sale los laborables de lunes a viernes.
   Si TITSA cambia un recorrido y la linea deja de parar ahi, este control se pone en rojo hasta que la ficha diga la
   de ahora. */
const FICHAS_133 = {
  'el-duque': [{ parada: 'Bahia del Duque', lineas: ['467', '452'], m: 350 }, { parada: 'Plaza el Duque', lineas: ['424'], m: 550 }],
  'playa-amarilla': [{ parada: 'Minerva', ref: '8182', lineas: ['467'], m: 400 }, { parada: 'Jose Antonio Tavio', ref: '8248', lineas: ['468'], m: 400 },
                     { parada: 'Ten Bel', lineas: ['470', '415'], m: 1600 }],
  'park-montillo': [{ parada: 'La Matanza', lineas: ['101'], m: 500 }],
};
const FRASES_133 = {
    "el-duque": {
      "es": "Guaguas 467 y 452, parada Bahía del Duque, a unos 300 m; la 424, en la Plaza El Duque, a unos 500 m.",
      "en": "Buses 467 and 452, Bahía del Duque stop, about 300 m away; the 424 at Plaza El Duque, about 500 m away.",
      "fr": "Bus 467 et 452, arrêt Bahía del Duque, à environ 300 m ; le 424, à la Plaza El Duque, à environ 500 m.",
      "de": "Busse 467 und 452, Haltestelle Bahía del Duque, rund 300 m entfernt; die 424 an der Plaza El Duque, rund 500 m entfernt.",
      "it": "Autobus 467 e 452, fermata Bahía del Duque, a circa 300 m; il 424 alla Plaza El Duque, a circa 500 m.",
      "nl": "Bussen 467 en 452, halte Bahía del Duque, op ongeveer 300 m; de 424 bij de Plaza El Duque, op ongeveer 500 m.",
      "pl": "Autobusy 467 i 452, przystanek Bahía del Duque, około 300 m dalej; 424 zatrzymuje się na Plaza El Duque, około 500 m dalej.",
      "ro": "Autobuzele 467 și 452, stația Bahía del Duque, la circa 300 m; linia 424, la Plaza El Duque, la circa 500 m.",
      "bg": "Автобуси 467 и 452, спирка Баия дел Дуке, на около 300 м; 424 спира на Пласа Ел Дуке, на около 500 м.",
      "zh": "可搭467、452路公交，在 Bahía del Duque 站下车，约300米；424路在 Plaza El Duque 站，约500米。",
      "zht": "可搭467、452路公車，在 Bahía del Duque 站下車，約300公尺；424路在 Plaza El Duque 站，約500公尺。"
    },
    "playa-amarilla": {
      "es": "Parada de guagua Minerva (8182) a unos 350 m: línea 467 (Costa del Silencio — Los Cristianos — La Caleta). La 468 (Guaza — Costa del Silencio — Palm-Mar) para en José Antonio Tavío (8248), a unos 350 m, de lunes a viernes laborables. La 470 (Los Cristianos — El Médano) y la 415 (Aeropuerto Sur) paran en Ten-Bel, a 1,5 km.",
      "en": "Bus stop Minerva (8182) about 350 m away: line 467 (Costa del Silencio — Los Cristianos — La Caleta). The 468 (Guaza — Costa del Silencio — Palm-Mar) stops at José Antonio Tavío (8248), about 350 m away, Monday to Friday except holidays. The 470 (Los Cristianos — El Médano) and the 415 (South Airport) stop at Ten-Bel, 1.5 km away.",
      "fr": "Arrêt de bus Minerva (8182) à environ 350 m : ligne 467 (Costa del Silencio — Los Cristianos — La Caleta). Le 468 (Guaza — Costa del Silencio — Palm-Mar) s’arrête à José Antonio Tavío (8248), à environ 350 m, du lundi au vendredi, sauf jours fériés. Le 470 (Los Cristianos — El Médano) et le 415 (Aéroport Sud) s’arrêtent à Ten-Bel, à 1,5 km.",
      "de": "Bushaltestelle Minerva (8182) rund 350 m entfernt: Linie 467 (Costa del Silencio — Los Cristianos — La Caleta). Die 468 (Guaza — Costa del Silencio — Palm-Mar) hält in José Antonio Tavío (8248), rund 350 m entfernt, montags bis freitags außer an Feiertagen. Die 470 (Los Cristianos — El Médano) und die 415 (Südflughafen) halten in Ten-Bel, 1,5 km entfernt.",
      "it": "Fermata dell'autobus Minerva (8182) a circa 350 m: linea 467 (Costa del Silencio — Los Cristianos — La Caleta). Il 468 (Guaza — Costa del Silencio — Palm-Mar) ferma a José Antonio Tavío (8248), a circa 350 m, dal lunedì al venerdì, festivi esclusi. Il 470 (Los Cristianos — El Médano) e il 415 (Aeroporto Sud) fermano a Ten-Bel, a 1,5 km.",
      "nl": "Bushalte Minerva (8182) op ongeveer 350 m: lijn 467 (Costa del Silencio — Los Cristianos — La Caleta). De 468 (Guaza — Costa del Silencio — Palm-Mar) stopt in José Antonio Tavío (8248), op ongeveer 350 m, van maandag tot en met vrijdag, behalve op feestdagen. De 470 (Los Cristianos — El Médano) en de 415 (Zuid-luchthaven) stoppen in Ten-Bel, op 1,5 km.",
      "pl": "Przystanek autobusowy Minerva (8182) około 350 m dalej: linia 467 (Costa del Silencio — Los Cristianos — La Caleta). Linia 468 (Guaza — Costa del Silencio — Palm-Mar) zatrzymuje się na przystanku José Antonio Tavío (8248), około 350 m dalej, od poniedziałku do piątku, z wyjątkiem świąt. Linie 470 (Los Cristianos — El Médano) i 415 (lotnisko południowe) zatrzymują się w Ten-Bel, 1,5 km dalej.",
      "ro": "Stația de autobuz Minerva (8182) e la circa 350 m: linia 467 (Costa del Silencio — Los Cristianos — La Caleta). Linia 468 (Guaza — Costa del Silencio — Palm-Mar) oprește la José Antonio Tavío (8248), la circa 350 m, de luni până vineri, cu excepția sărbătorilor legale. Liniile 470 (Los Cristianos — El Médano) și 415 (Aeroportul Sud) opresc la Ten-Bel, la 1,5 km.",
      "bg": "Автобусна спирка Минерва (8182) на около 350 м: линия 467 (Коста дел Силенсио — Лос Кристианос — Ла Калета). 468 (Гуаса — Коста дел Силенсио — Палм-Мар) спира на спирка Хосе Антонио Тавио (8248), на около 350 м, от понеделник до петък, без празниците. 470 (Лос Кристианос — Ел Медано) и 415 (Южно летище) спират в Тен-Бел, на 1,5 км.",
      "zh": "米内尔瓦公交站（编号8182）距此约350米：467路（寂静海岸—洛斯克里斯蒂亚诺斯—拉卡莱塔）。468路（Guaza—寂静海岸—帕尔马尔）停在 José Antonio Tavío 站（编号8248），距此约350米，周一至周五（节假日除外）。470路（洛斯克里斯蒂亚诺斯—埃尔梅达诺）和415路（南部机场）停在Ten-Bel站，距此1.5公里。",
      "zht": "米內爾瓦公車站（編號8182）距此約350公尺：467路（寂靜海岸—洛斯克里斯蒂亞諾斯—拉卡萊塔）。468路（Guaza—寂靜海岸—帕爾馬爾）停在 José Antonio Tavío 站（編號8248），距此約350公尺，週一至週五（節假日除外）。470路（洛斯克里斯蒂亞諾斯—埃爾梅達諾）和415路（南部機場）停在Ten-Bel站，距此1.5公里。"
    },
    "park-montillo": {
      "es": "Guagua 101 (La Laguna — La Orotava), parada La Matanza, a unos 450 m.",
      "en": "Bus 101 (La Laguna — La Orotava), La Matanza stop, about 450 m away.",
      "fr": "Bus 101 (La Laguna — La Orotava), arrêt La Matanza, à environ 450 m.",
      "de": "Bus 101 (La Laguna — La Orotava), Haltestelle La Matanza, rund 450 m entfernt.",
      "it": "Autobus 101 (La Laguna — La Orotava), fermata La Matanza, a circa 450 m.",
      "nl": "Bus 101 (La Laguna — La Orotava), halte La Matanza, op ongeveer 450 m.",
      "pl": "Autobus 101 (La Laguna — La Orotava), przystanek La Matanza, około 450 m dalej.",
      "ro": "Autobuzul 101 (La Laguna — La Orotava), stația La Matanza, la circa 450 m.",
      "bg": "Автобус 101 (Ла Лагуна — Ла Оротава), спирка Ла Матанса, на около 450 м.",
      "zh": "可搭101路公交（拉拉古纳—拉奥罗塔瓦），在La Matanza站下车，约450米。",
      "zht": "可搭101路公車（拉拉古納—拉奧羅塔瓦），在La Matanza站下車，約450公尺。"
    }
  };
const mal14 = [];
const det14 = [];
/* La regla de la app para saber si una linea para en la parada i de su recorrido, en un sentido (busNoPasa y
   busParaAlli de index.html): el no_pasa del fichero de los horarios si se hizo con este recorrido (su huella,
   busHuella), y si no, el noPasa de datos/titsa.js. Aqui se miran los dos: la app usa uno u otro segun el dia. */
const HOR_133 = (() => { try { return JSON.parse(fs.readFileSync(path.join(RAIZ, 'datos', 'titsa-horarios.json'), 'utf8')); } catch (e) { return null; } })();
const huella133 = l => {
  const t = (l.paradas || []).map(p => typeof p === 'string' ? p : (p && p.stopId) || '').join(',');
  let h = 0x811c9dc5;
  for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return ('0000000' + h.toString(16)).slice(-8);
};
const regimenes133 = l => {
  const r = [(i, s) => (l.noPasa || []).some(t => t.sentido === s && i >= Math.min(t.desde, t.hasta) && i <= Math.max(t.desde, t.hasta))];
  if (HOR_133 && HOR_133.red && HOR_133.no_pasa && typeof HOR_133.red[l.id] === 'string' && HOR_133.red[l.id] === huella133(l)) {
    const m = HOR_133.no_pasa[l.id] || {};
    r.push((i, s) => { const ts = m[String(s)]; return Array.isArray(ts) && ts.some(x => Array.isArray(x) && i >= x[0] && i <= x[1]); });
  }
  return r;
};
const circular133 = l => { const ps = l.paradas || []; return ps.length >= 4 && ps[0] === ps[ps.length - 1]; };
{
  const sinTilde = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const textos = {};
  for (const L of Object.keys(FRASES_133['el-duque'])) {
    if (L === 'es') continue;
    const f = path.join(RAIZ, 'idiomas', L + '.json');
    try { textos[L] = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { textos[L] = null; }
  }
  for (const [id, frases] of Object.entries(FRASES_133)) {
    const m = html.match(new RegExp('\\{ id:"' + esc(id) + '"[^\\n]*?lat:(-?[\\d.]+), lng:(-?[\\d.]+)[^\\n]*\\n(?:[^\\n]*\\n){0,3}?\\s*desc:\\{ es:"((?:[^"\\\\]|\\\\.)*)"'));
    if (!m) { mal14.push('index.html: la ficha ' + id + ' no esta como se espera'); continue; }
    const punto = [+m[1], +m[2]];
    for (const [L, frase] of Object.entries(frases)) {
      let texto = null;
      if (L === 'es') { try { texto = JSON.parse('"' + m[3] + '"'); } catch (e) { texto = m[3]; } }
      else texto = textos[L] && textos[L][id] && textos[L][id].desc;
      if (typeof texto !== 'string') { mal14.push(id + ', ' + L + ': sin la ficha'); continue; }
      const n = texto.split(frase).length - 1;
      if (n !== 1) mal14.push(id + ', ' + L + ': su frase de las guaguas sale ' + n + ' veces');
    }
    for (const q of FICHAS_133[id]) {
      const paradas = Object.entries(CAT || {}).filter(([ref, p]) => sinTilde(p.n) === sinTilde(q.parada) && (!q.ref || ref === q.ref)
        && metros(punto, [p.la, p.lo]) <= q.m);
      if (!paradas.length) { mal14.push(id + ': ninguna parada «' + q.parada + '»' + (q.ref ? ' (' + q.ref + ')' : '') + ' a menos de ' + q.m + ' m'); continue; }
      const refs = new Set(paradas.map(([ref]) => ref));
      for (const num of q.lineas) {
        const l = LINES.find(x => x.numero === num);
        const idx = l ? (l.paradas || []).map((p, i) => [typeof p === 'string' ? p : p && p.stopId, i]).filter(([ref]) => refs.has(ref)).map(([, i]) => i) : [];
        if (!idx.length) { mal14.push(id + ': la ' + num + ' no tiene «' + q.parada + '» en su recorrido de la app'); continue; }
        const sentidos = circular133(l) ? [1] : [1, -1];
        const falta = [];
        regimenes133(l).forEach((noPasa, k) => sentidos.forEach(s => {
          if (!idx.some(i => !noPasa(i, s))) falta.push('sentido ' + s + (k ? ', con el fichero de los horarios' : ''));
        }));
        if (falta.length) mal14.push(id + ': la ' + num + ' no para en «' + q.parada + '» en la app (' + falta.join('; ') + ')');
        else det14.push(id + ' ' + num + ' en ' + q.parada + ' a ' + Math.round(Math.min(...paradas.filter(([ref]) => idx.some(i => (l.paradas[i] === ref || (l.paradas[i] && l.paradas[i].stopId === ref)))).map(([, p]) => metros(punto, [p.la, p.lo])))) + ' m');
      }
    }
  }
}
ok('14 · las guaguas de las fichas de El Duque, Playa Amarilla y El Montillo', mal14.length === 0,
   mal14.length ? mal14.slice(0, 4).join(' | ') : 'en los once idiomas: ' + det14.join(', '));

/* 15 · la 111 en el asistente (nota 133): «¿Cómo salgo del aeropuerto Sur?» (mov-01) solo nombra lineas que en la app
   paran en la terminal del Aeropuerto Sur (a menos de 300 m de la 7571; del 8 al 21 de diciembre la 111 para en el
   enlace de la autopista, a 1,2 km), y «¿Por dónde va la guagua 111?» (pla-12) dice que parar en Los Cristianos y en
   el aeropuerto depende del horario de TITSA (del 8 al 21, 42 de sus 906 viajes-dia pasan por Los Cristianos; en la
   plantilla del 22 en adelante, todos), en los once idiomas de faq/. Que una linea para en la terminal, con la regla
   de la app (busParaAlli, en algun sentido), con el noPasa de datos/titsa.js y con el del fichero de los horarios. */
const P12_133 = {
    "es": "🚌 La 111 une el Intercambiador de Santa Cruz con la Estación de Costa Adeje por la autopista del sur. Si para en Los Cristianos y en el Aeropuerto Sur depende del horario de TITSA: con unos lo hacen todos sus viajes, y con otros, casi ninguno.",
    "en": "🚌 The 111 links the Santa Cruz Intercambiador with the Costa Adeje bus station along the southern motorway. Whether it stops in Los Cristianos and at the South airport depends on TITSA’s timetable: with some, all its trips do; with others, almost none.",
    "fr": "🚌 La 111 relie l’Intercambiador de Santa Cruz à la gare routière de Costa Adeje par l’autoroute du sud. Qu’elle s’arrête à Los Cristianos et à l’aéroport Sud dépend de l’horaire de TITSA : avec certains, tous ses trajets le font ; avec d’autres, presque aucun.",
    "de": "🚌 Die 111 verbindet den Intercambiador von Santa Cruz über die Südautobahn mit dem Busbahnhof Costa Adeje. Ob sie in Los Cristianos und am Südflughafen hält, hängt vom Fahrplan von TITSA ab: bei manchen tun es alle ihre Fahrten, bei anderen fast keine.",
    "it": "🚌 La 111 collega l’Intercambiador di Santa Cruz con la stazione di Costa Adeje lungo l’autostrada del sud. Se ferma a Los Cristianos e all’aeroporto Sud dipende dall’orario di TITSA: con alcuni lo fanno tutte le sue corse, con altri quasi nessuna.",
    "nl": "🚌 De 111 verbindt het Intercambiador van Santa Cruz via de zuidelijke snelweg met het busstation van Costa Adeje. Of hij in Los Cristianos en op de zuidelijke luchthaven stopt, hangt af van de dienstregeling van TITSA: bij sommige doen al zijn ritten dat, bij andere bijna geen.",
    "pl": "🚌 Linia 111 łączy Intercambiador w Santa Cruz z dworcem autobusowym Costa Adeje autostradą południową. To, czy zatrzymuje się w Los Cristianos i na lotnisku Teneryfa Południe, zależy od rozkładu TITSA: w jednych robią to wszystkie jej kursy, w innych prawie żaden.",
    "ro": "🚌 Linia 111 leagă autogara din Santa Cruz (Intercambiador) de autogara din Costa Adeje pe autostrada de sud. Faptul că oprește sau nu în Los Cristianos și la Aeroportul Sud depinde de orarul TITSA: în unele orare o fac toate cursele ei, în altele aproape niciuna.",
    "bg": "🚌 Линия 111 свързва Intercambiador в Санта Крус с автогарата на Коста Адехе по южната магистрала. Дали спира в Лос Кристианос и на летище Юг, зависи от разписанието на TITSA: при някои го правят всичките ѝ курсове, при други почти никой.",
    "zh": "🚌 111 路经南部高速公路连接圣克鲁斯的 Intercambiador 换乘站和 Costa Adeje 汽车站。它是否停靠 Los Cristianos 和南部机场，取决于 TITSA 的时刻表：有的时刻表下所有班次都停，有的几乎都不停。",
    "zht": "🚌 111 路經南部高速公路連接聖克魯斯的 Intercambiador 轉乘站和 Costa Adeje 客運站。它是否停靠 Los Cristianos 和南部機場，取決於 TITSA 的時刻表：有的時刻表下所有班次都停，有的幾乎都不停。"
  };
const mal15 = [];
let det15 = '';
{
  const TFS_P = [28.0486, -16.5767];
  const enTFS = new Set(LINES.filter(l => {
    const idx = (l.paradas || []).map((p, i) => [p, i]).filter(([p]) => {
      const c = typeof p === 'string' ? CAT && CAT[p] : p;
      const q = c && (c.la != null ? [c.la, c.lo] : [c.lat, c.lng]);
      return q && Number.isFinite(q[0]) && metros(TFS_P, q) <= 300;
    }).map(([, i]) => i);
    return idx.length > 0 && regimenes133(l).every(noPasa => idx.some(i => !noPasa(i, 1) || (!circular133(l) && !noPasa(i, -1))));
  }).map(l => parseInt(l.numero, 10)));
  for (const L of Object.keys(P12_133)) {
    let faq = null;
    try { faq = JSON.parse(fs.readFileSync(path.join(RAIZ, 'faq', L + '.json'), 'utf8')); } catch (e) { faq = null; }
    const e = id => faq && (faq.e || []).find(x => x.id === id);
    const m01 = e('mov-01'), p12 = e('pla-12');
    if (!m01 || !p12) { mal15.push(L + ': sin mov-01 o pla-12'); continue; }
    const nums = (m01.a.match(/(?<!\d)(?<!\d[.,])\d{2,3}(?!\d)(?![.,]\d)/g) || []).map(n => parseInt(n, 10));
    const fuera = nums.filter(n => !enTFS.has(n));
    if (fuera.length) mal15.push(L + ': mov-01 nombra ' + fuera.join(', ') + ', que en la app no para en la terminal');
    if (p12.a.split(P12_133[L]).length - 1 !== 1) mal15.push(L + ': pla-12 no dice lo de la nota 133');
    if (L === 'es') det15 = 'mov-01 nombra ' + nums.join(', ');
  }
}
ok('15 · la 111 en el asistente', mal15.length === 0,
   mal15.length ? mal15.slice(0, 4).join(' | ') : 'en los once idiomas: ' + det15 + ' (todas paran en la terminal); pla-12, lo de la nota 133');

/* 16 · lo que TITSA pide para subir (condicion; nota 164, 26 de diciembre de 2026): de la pagina de esa linea en titsa.com, con
   el dia en que se leyo, y su nota en los once idiomas. En las de prioridad, las dos paradas entre las que van esos viajes
   estan en su recorrido, y cada hora de las listas (con y sin) esta una sola vez por dia y parada, en orden. Que las horas
   sean las de la web lo mira cada mes tools/vigia_titsa.py; que la app lo diga, tools/probar_llegar.js. */
const mal16 = [], DICE16 = {}, IDIOMAS16 = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
let horas16 = 0;
for (const l of LINES.filter(l => l.condicion !== undefined)) {
  const c = l.condicion || {}, falla = q => mal16.push(l.id + ': ' + q), claves = (l.paradas || []).map(p => (typeof p === 'string' ? p : p.stopId));
  (DICE16[c.que] = DICE16[c.que] || []).push(l.numero);
  if (!['prioridad', 'reserva', 'unaVuelta'].includes(c.que)) falla('que ' + JSON.stringify(c.que));
  if (c.fuente !== 'https://www.titsa.com/index.php/tus-guaguas/lineas-y-horarios/linea-' + l.numero) falla('su fuente no es la pagina de la linea');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(c.visto || '')) falla('sin el dia en que se leyo');
  if (IDIOMAS16.some(L => !l.nota || typeof l.nota[L] !== 'string' || !l.nota[L].trim())) falla('sin su nota en los once idiomas');
  if (c.que !== 'prioridad') { if (c.extremos || c.con || c.sin) falla('con listas de horas, y no es de prioridad'); continue; }
  if (!Array.isArray(c.extremos) || c.extremos.length !== 2 || c.extremos[0] === c.extremos[1] || !c.extremos.every(e => claves.includes(e))) { falla('extremos ' + JSON.stringify(c.extremos)); continue; }
  if (!Array.isArray(c.con) || !c.con.length) { falla('sin ningun viaje con prioridad'); continue; }
  const vistas = new Set();
  for (const x of [...c.con, ...(c.sin || [])]) {
    const hs = String(x.horas || '').split(' ');
    if (!c.extremos.includes(x.en)) falla('salidas desde ' + JSON.stringify(x.en) + ', que no es un extremo');
    if (!Array.isArray(x.dias) || !x.dias.length || new Set(x.dias).size !== x.dias.length || !x.dias.every(d => Number.isInteger(d) && d >= 0 && d <= 6)) { falla('dias ' + JSON.stringify(x.dias)); continue; }
    if (!hs.every((h, i) => /^([01]\d|2[0-3]):[0-5]\d$/.test(h) && (!i || h > hs[i - 1]))) falla('horas ' + JSON.stringify(x.horas));
    for (const d of x.dias) for (const h of hs) { const k = x.en + ' ' + d + ' ' + h; if (vistas.has(k)) falla('dos veces ' + k); vistas.add(k); horas16++; }
  }
}
ok('16 · lo que pide para subir', mal16.length === 0 && horas16 > 0,
   mal16.length ? mal16.slice(0, 4).join(' | ') : Object.entries(DICE16).map(([q, ns]) => q + ' ' + ns.join(', ')).join(' · ') + '; ' + horas16 + ' salidas de la semana, de la web de TITSA');

// resumen
console.log('\n  lineas %d · paradas %d%s',
  LINES.length, todas.length, CAT ? ' · catalogo ' + Object.keys(CAT).length : '');
console.log(fallos ? '\n' + fallos + ' CONTROL(ES) FALLIDO(S)' : '\nlos controles pasan');
process.exit(fallos ? 1 : 0);
