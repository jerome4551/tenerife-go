#!/usr/bin/env node
/* tools/cifras_red.js — las cifras de la red de guaguas que dice la documentación, al día con datos/titsa.js (17 de
 * diciembre de 2026; Jerome: «A pero verifica que el robot sea correcto»).
 *
 *     node tools/cifras_red.js               lo mismo que --comprobar
 *     node tools/cifras_red.js --comprobar   las cuenta en datos/titsa.js y las coteja con README.md y AUDITORIA-FINAL.md;
 *                                            sale con 1 si alguna no cuadra
 *     node tools/cifras_red.js --escribir    las pone al día en los dos ficheros (solo esas cifras)
 *     node tools/cifras_red.js --probar      sus controles, con copias de los dos ficheros en una carpeta aparte
 *
 * POR QUE. Desde la nota 136 el robot de los horarios rehace él solo los recorridos de las líneas de frecuencia cuando
 * TITSA los cambia (tools/robot_recorridos.py). La primera vez que lo hizo (el 16 de diciembre de 2026, a las 20:24
 * UTC: la 012, la 121, la 275, la 354, la 385, la 416, la 904 y la 914) cambiaron cifras de la red que estaban escritas
 * a mano en la documentación y en tools/auditar_datos.js: las marquesinas del catálogo (2.516 → 2.517, con la 5278
 * «Rector Benito» de la 385), las referencias de parada de los recorridos (6.506 → 6.512), los puntos del trazado
 * (27.940 → 27.931) y las líneas que marcan más de 2 paradas como terminal (4 → 5). Y con el GTFS del 17 de diciembre,
 * que ya no trae la 7400 y la 7433 «Mirador de la Centinela» ni la 7401 «Roque de Jama» (el 16, de la 416), las
 * marquesinas sin ninguna línea, de 8 a 11 (tools/auditar_datos.js dejaba 8). La auditoría salió en rojo y la
 * documentación decía lo que ya no era. Ahora el robot, cuando rehace los recorridos, pone al día estas cifras en el
 * mismo commit (--escribir), y tools/auditar_datos.js las coteja con la documentación en lugar de con números fijos.
 *
 * LAS CIFRAS (todas de datos/titsa.js, leído con tools/cargar.js, como la auditoría):
 *   · las líneas, y las que llevan trazado: el robot no quita ni pone líneas, así que estas dos solo se cotejan; si no
 *     cuadran, --escribir no escribe nada (eso se mira en una nota);
 *   · las marquesinas: las claves del catálogo (TITSA_PARADAS);
 *   · las referencias de parada: las paradas de todas las líneas, en sus recorridos (una que sale dos veces cuenta dos);
 *   · los puntos de «via»; las líneas con «viaVuelta», sus tramos y sus puntos; y los del trazado entero («via» y cada
 *     tramo de «viaVuelta», los de más de un punto, como tools/auditar_datos.js);
 *   · las líneas con más de dos paradas con «esTerminal»;
 *   · las marquesinas sin ninguna línea: las del catálogo sin su índice de líneas («l»), las que ya no salen en el
 *     buscador (ninguna puede estar en un recorrido: eso lo mira tools/auditar_datos.js).
 *
 * DONDE VAN. Cada sitio tiene que estar UNA sola vez; si no, --escribir no escribe nada y sale con 2. Las frases del
 * README pueden ir partidas en dos renglones. Solo cambian los dígitos de esas cifras (y, en la de las terminales,
 * «línea marca» o «líneas marcan»): el resto del texto, los saltos de renglón, los ceros de los controles y lo que
 * cuenta la historia («Y el 12 de diciembre…») se quedan como están. Con cuatro o más dígitos, con punto (6.505), como
 * los escribe la documentación. */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const RAIZ = path.dirname(__dirname);

function cuenta() {
  const { LINES, CAT } = require('./cargar');
  const tramos = l => [l.via].concat(Array.isArray(l.viaVuelta) ? l.viaVuelta : []).filter(v => Array.isArray(v) && v.length > 1);
  const conVV = LINES.filter(l => Array.isArray(l.viaVuelta));
  return {
    lineas: LINES.length,
    lineasConVia: LINES.filter(l => Array.isArray(l.via) && l.via.length).length,
    marquesinas: Object.keys(CAT).length,
    referencias: LINES.reduce((a, l) => a + (Array.isArray(l.paradas) ? l.paradas.length : 0), 0),
    puntosVia: LINES.reduce((a, l) => a + (Array.isArray(l.via) ? l.via.length : 0), 0),
    lineasVuelta: conVV.length,
    tramosVuelta: conVV.reduce((a, l) => a + l.viaVuelta.length, 0),
    puntosVuelta: conVV.reduce((a, l) => a + l.viaVuelta.reduce((b, t) => b + (Array.isArray(t) ? t.length : 0), 0), 0),
    puntos: LINES.reduce((a, l) => a + tramos(l).reduce((b, v) => b + v.length, 0), 0),
    terminales: LINES.filter(l => (l.paradas || []).filter(p => p && p.esTerminal).length > 2).length,
    sinLinea: Object.values(CAT).filter(p => !(Array.isArray(p.l) && p.l.length)).length,
  };
}
const SOLO_MIRAR = ['lineas', 'lineasConVia'];   // estas no las cambia el robot: no se escriben

const punto = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');     // 6505 -> «6.505»; 183 -> «183»
const numero = s => Number(String(s).replace(/\./g, ''));
const N = '(\\d[\\d.]*)';
/* cada sitio: el fichero, la expresión (con «d», para saber dónde está cada grupo) y qué cifra es cada grupo */
const sitio = (f, que, src, grupos, extra) => Object.assign({ f, que, re: new RegExp(src, 'gd'), grupos }, extra || {});
const SITIOS = [
  sitio('README.md', 'la tabla de ficheros (líneas y marquesinas)', 'las ' + N + ' líneas y las ' + N + ' marquesinas', { 1: 'lineas', 2: 'marquesinas' }),
  sitio('README.md', 'TITSA_LINES (líneas y paradas)', '\\*\\*' + N + ' líneas y ' + N + ' paradas\\*\\*', { 1: 'lineas', 2: 'referencias' }),
  sitio('README.md', 'el catálogo (marquesinas)', 'catálogo de\\s+' + N + '\\s+marquesinas\\s+físicas', { 1: 'marquesinas' }),
  sitio('README.md', 'el trazado (puntos de via y líneas)', 'Son\\s+' + N + '\\s+puntos\\s+entre\\s+las\\s+' + N + '\\b', { 1: 'puntosVia', 2: 'lineasConVia' }),
  sitio('README.md', 'la vuelta (viaVuelta: líneas, tramos y puntos)',
        'tramos\\s+de\\s+la\\s+vuelta\\s+que\\s+van\\s+por\\s+otra\\s+calle\\s+que\\s+la\\s+ida:\\s+' + N + '\\s+líneas,\\s+' + N + '\\s+tramos\\s+y\\s+' + N + '\\s+puntos',
        { 1: 'lineasVuelta', 2: 'tramosVuelta', 3: 'puntosVuelta' }),
  sitio('AUDITORIA-FINAL.md', 'el resumen de arriba («Paradas»)',
        '\\| Paradas \\| \\*\\*' + N + '\\*\\* referencias sobre un catálogo de \\*\\*' + N + '\\*\\* marquesinas \\|', { 1: 'referencias', 2: 'marquesinas' }),
  sitio('AUDITORIA-FINAL.md', 'Integridad de datos: ids de parada', '\\| Ids de parada repetidos \\| \\*\\*\\d+\\*\\* de ' + N + ' \\|', { 1: 'referencias' }),
  sitio('AUDITORIA-FINAL.md', 'Integridad de datos: puntos del trazado',
        '\\| `via` y `viaVuelta` con punto mal formado \\| \\*\\*\\d+\\*\\* de ' + N + ' \\|', { 1: 'puntos' }),
  sitio('AUDITORIA-FINAL.md', 'Integridad de datos: marquesinas sin ninguna línea',
        '\\| Marquesinas del catálogo sin ninguna línea \\(no salen en el buscador\\) \\| \\*\\*' + N + '\\*\\* \\|', { 1: 'sinLinea' }),
  sitio('AUDITORIA-FINAL.md', 'Integridad de datos: líneas con más de 2 paradas terminales',
        '\\*\\*' + N + ' (líneas marcan|línea marca) más de 2 paradas como(?=\\s+terminal\\*\\*)', { 1: 'terminales' },
        { verbo: 2 }),
];

/* Lee los dos ficheros de «docs» y, de cada sitio, lo que dice. Devuelve { textos, filas, roto }: roto, los sitios
   que no están una sola vez. */
function lee(docs) {
  const textos = {};
  for (const f of new Set(SITIOS.map(s => s.f))) textos[f] = fs.readFileSync(path.join(docs, f), 'utf8');
  const filas = [], roto = [];
  for (const s of SITIOS) {
    const ms = [...textos[s.f].matchAll(s.re)];
    if (ms.length !== 1) { roto.push(s.f + ': ' + s.que + ' (está ' + ms.length + ' veces)'); continue; }
    const dice = {};
    for (const [g, k] of Object.entries(s.grupos)) dice[k] = numero(ms[0][g]);
    filas.push({ s, m: ms[0], dice });
  }
  return { textos, filas, roto };
}

function comprobar(docs, c, salida = console.log) {
  const { filas, roto } = lee(docs);
  let mal = roto.length;
  roto.forEach(r => salida('  NO ESTA UNA VEZ  ' + r));
  for (const { s, dice } of filas) {
    for (const [k, v] of Object.entries(dice)) {
      const ok = v === c[k];
      if (!ok) mal++;
      salida('  ' + (ok ? 'bien ' : 'MAL  ') + (s.f + ' · ' + s.que + ' · ' + k).padEnd(100, '.') + ' dice ' + punto(v) + (ok ? '' : ', y son ' + punto(c[k])));
    }
  }
  return mal;
}

/* Pone las cifras de «c». Sale con 0 (escrito, o ya al día), 2 (un sitio no está una sola vez) o 3 (las líneas no
   cuadran: eso no lo cambia el robot). Si no sale con 0, no ha escrito nada. */
function escribir(docs, c, salida = console.log) {
  const { textos, filas, roto } = lee(docs);
  if (roto.length) { roto.forEach(r => salida('  NO ESTA UNA VEZ  ' + r)); salida('no se escribe nada'); return 2; }
  const otras = [];
  for (const { s, dice } of filas) for (const k of SOLO_MIRAR) if (dice[k] !== undefined && dice[k] !== c[k]) otras.push(s.f + ' · ' + s.que + ': ' + punto(dice[k]) + ' y son ' + punto(c[k]));
  if (otras.length) {
    otras.forEach(x => salida('  ' + x));
    salida('las líneas no cuadran: el robot no quita ni pone líneas, eso se mira en una nota; no se escribe nada');
    return 3;
  }
  const nuevos = Object.assign({}, textos);
  /* de atrás adelante en cada fichero, para que lo cambiado no mueva lo que queda por cambiar */
  const cambios = filas.flatMap(({ s, m }) => {
    const out = Object.entries(s.grupos).map(([g, k]) => ({ f: s.f, a: m.indices[g][0], b: m.indices[g][1], por: punto(c[k]) }));
    if (s.verbo) out.push({ f: s.f, a: m.indices[s.verbo][0], b: m.indices[s.verbo][1], por: c.terminales === 1 ? 'línea marca' : 'líneas marcan' });
    return out;
  }).sort((x, y) => (x.f === y.f ? y.a - x.a : (x.f < y.f ? -1 : 1)));
  for (const x of cambios) nuevos[x.f] = nuevos[x.f].slice(0, x.a) + x.por + nuevos[x.f].slice(x.b);
  for (const f of Object.keys(nuevos)) {
    if (nuevos[f] !== textos[f]) { fs.writeFileSync(path.join(docs, f), nuevos[f]); salida('  ' + f + ': cifras puestas al día'); }
    else salida('  ' + f + ': ya estaban al día');
  }
  return comprobar(docs, c, () => {}) === 0 ? 0 : 2;
}

function probar() {
  let ok = 0, mal = 0;
  const si = (cond, txt) => { if (cond) { ok++; console.log('  OK  ' + txt); } else { mal++; console.log('  MAL ' + txt); } };
  const c = cuenta();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cifras-red-'));
  const pon = (f, t) => fs.writeFileSync(path.join(tmp, f), t);
  const lee1 = f => fs.readFileSync(path.join(tmp, f), 'utf8');
  const R0 = fs.readFileSync(path.join(RAIZ, 'README.md'), 'utf8'), A0 = fs.readFileSync(path.join(RAIZ, 'AUDITORIA-FINAL.md'), 'utf8');
  const nada = () => {};
  /* los renglones que cambian, con lo que había en cada uno */
  const distintos = (a, b) => { const x = a.split('\n'), y = b.split('\n'); return x.length !== y.length ? null : x.map((r, i) => [r, y[i]]).filter(([r, s]) => r !== s); };
  try {
    pon('README.md', R0); pon('AUDITORIA-FINAL.md', A0);
    si(comprobar(tmp, c, nada) === 0, 'los del repositorio: las cifras de la documentación son las de datos/titsa.js');
    si(escribir(tmp, c, nada) === 0 && lee1('README.md') === R0 && lee1('AUDITORIA-FINAL.md') === A0, 'escribir otra vez no cambia nada');
    // otras cifras: se ponen las de los datos, solo sus dígitos
    const c2 = Object.assign({}, c, { marquesinas: c.marquesinas + 1, referencias: c.referencias + 1234, puntosVia: c.puntosVia + 7,
      lineasVuelta: c.lineasVuelta + 1, tramosVuelta: c.tramosVuelta - 1, puntosVuelta: c.puntosVuelta + 1000, puntos: c.puntos + 1,
      terminales: 1, sinLinea: c.sinLinea + 2 });
    si(escribir(tmp, c2, nada) === 0, 'con otras cifras (todas las que pone, y una sola línea con terminales): se escriben');
    const R2 = lee1('README.md'), A2 = lee1('AUDITORIA-FINAL.md');
    si(R2.includes('las ' + punto(c.lineas) + ' líneas y las ' + punto(c2.marquesinas) + ' marquesinas') && R2.includes('**' + punto(c.lineas) + ' líneas y ' + punto(c2.referencias) + ' paradas**')
       && R2.replace(/\s+/g, ' ').includes('Son ' + punto(c2.puntosVia) + ' puntos entre las ' + punto(c.lineasConVia))
       && R2.replace(/\s+/g, ' ').includes(': ' + punto(c2.lineasVuelta) + ' líneas, ' + punto(c2.tramosVuelta) + ' tramos y ' + punto(c2.puntosVuelta) + ' puntos')
       && A2.includes('| Ids de parada repetidos | **0** de ' + punto(c2.referencias) + ' |') && A2.includes('punto mal formado | **0** de ' + punto(c2.puntos) + ' |')
       && A2.includes('(no salen en el buscador) | **' + punto(c2.sinLinea) + '** |'),
       'en su sitio y con punto de miles (' + punto(c2.referencias) + ', ' + punto(c2.puntosVuelta) + ')');
    si(A2.includes('**1 línea marca más de 2 paradas como') && !A2.includes('líneas marcan más de 2 paradas como'), 'una sola línea: «1 línea marca»');
    const dR = distintos(R0, R2), dA = distintos(A0, A2);
    const soloCifras = d => d && d.every(([a, b]) => a.replace(/\d[\d.]*/g, '#').replace(/línea marca/, 'líneas marcan') === b.replace(/\d[\d.]*/g, '#').replace(/línea marca/, 'líneas marcan'));
    si(dR && dA && dR.length >= 5 && dR.length <= 7 && dA.length === 5 && soloCifras(dR) && soloCifras(dA),
       'solo cambian los dígitos de sus renglones (' + (dR ? dR.length : '?') + ' del README y ' + (dA ? dA.length : '?') + ' de AUDITORIA-FINAL.md), con el mismo número de renglones');
    si(!dA.some(([a]) => /Y el 12 de diciembre|de 6\.263 a/.test(a)), 'la historia («Y el 12 de diciembre…»), igual');
    si(comprobar(tmp, c2, nada) === 0 && comprobar(tmp, c, nada) > 0, 'y lo que dicen ahora es lo de esas cifras, no lo de antes');
    si(escribir(tmp, c, nada) === 0 && lee1('README.md') === R0 && lee1('AUDITORIA-FINAL.md') === A0, 'y con las de los datos, vuelve a ser el del repositorio, carácter a carácter');
    // un sitio que no está, o que está dos veces: no se escribe nada
    const sinFila = A0.replace(/\| Paradas \| \*\*[\d.]+\*\* referencias[^\n]*\n/, '');
    pon('AUDITORIA-FINAL.md', sinFila); pon('README.md', R0);
    si(sinFila !== A0 && escribir(tmp, c2, nada) === 2 && lee1('AUDITORIA-FINAL.md') === sinFila && lee1('README.md') === R0, 'sin la fila «Paradas» del resumen: no escribe nada (sale con 2)');
    const dos = A0.replace(/(\| Ids de parada repetidos \|[^\n]*\n)/, '$1$1');
    pon('AUDITORIA-FINAL.md', dos);
    si(dos !== A0 && escribir(tmp, c2, nada) === 2 && lee1('AUDITORIA-FINAL.md') === dos && lee1('README.md') === R0, 'con la fila de los ids de parada dos veces: no escribe nada');
    // otras líneas: no lo cambia el robot
    pon('AUDITORIA-FINAL.md', A0);
    const r182 = R0.replace('las ' + punto(c.lineas) + ' líneas y las', 'las ' + punto(c.lineas - 1) + ' líneas y las');
    pon('README.md', r182);
    si(r182 !== R0 && escribir(tmp, c2, nada) === 3 && lee1('README.md') === r182 && lee1('AUDITORIA-FINAL.md') === A0, 'si la documentación dice otras líneas: no escribe nada (sale con 3)');
    si(escribir(tmp, Object.assign({}, c2, { lineasConVia: c.lineasConVia - 1 }), nada) === 3, 'y si son otras las líneas con trazado, tampoco');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  console.log(ok + ' bien, ' + mal + ' mal');
  return mal ? 1 : 0;
}

if (require.main === module) {
  const a = process.argv.slice(2);
  if (a.includes('--probar')) process.exit(probar());
  const c = cuenta();
  console.log('datos/titsa.js: ' + punto(c.lineas) + ' líneas, ' + punto(c.marquesinas) + ' marquesinas, ' + punto(c.referencias) + ' referencias de parada, '
    + punto(c.puntos) + ' puntos del trazado (' + punto(c.puntosVia) + ' de via y ' + punto(c.puntosVuelta) + ' de los ' + punto(c.tramosVuelta)
    + ' tramos de viaVuelta de ' + c.lineasVuelta + ' líneas), ' + c.terminales + ' con más de 2 paradas terminales, ' + c.sinLinea + ' marquesinas sin línea');
  if (a.includes('--escribir')) {
    const r = escribir(RAIZ, c);
    console.log(r === 0 ? 'la documentación, al día' : 'NO ESCRITO (' + r + ')');
    process.exit(r);
  }
  const mal = comprobar(RAIZ, c);
  console.log(mal ? '*** ' + mal + ' cifra(s) de la documentación que no cuadran: node tools/cifras_red.js --escribir ***' : 'la documentación dice las cifras de datos/titsa.js');
  process.exit(mal ? 1 : 0);
}
module.exports = { cuenta, comprobar, escribir, punto };
