#!/usr/bin/env node
/* Los 7 controles de la seccion 6 del documento de reconstruccion (y el 8; el 9, de la nota 124; el 10, de la 127; el 11, de la 128;
 * y el 12 y el 13, de la 131).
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

// resumen
console.log('\n  lineas %d · paradas %d%s',
  LINES.length, todas.length, CAT ? ' · catalogo ' + Object.keys(CAT).length : '');
console.log(fallos ? '\n' + fallos + ' CONTROL(ES) FALLIDO(S)' : '\nlos controles pasan');
process.exit(fallos ? 1 : 0);
