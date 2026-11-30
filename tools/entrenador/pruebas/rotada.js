#!/usr/bin/env node
/* rotada(P, g, c), deVuelta(P, z0) y movida(P, d) (60-director.js, nota 81), contra TODAS las posturas de todos los vídeos: el esqueleto de la postura
   girada tiene que ser el esqueleto de la postura, girado; y el de la postura «de vuelta», su reflejo de través (en el plano Z = z0).
     node tools/entrenador/pruebas/rotada.js [todos | id,id…]
   Se mira cada articulación (la pelvis, la columna, la cabeza, los hombros, los codos, las muñecas, las caderas, las rodillas, los tobillos,
   el talón y la punta de cada pie): tienen que casar a menos de 0,05 cm, y si no, sale con 1. Las yemas de los dedos se miran aparte y solo
   se listan: una mano que no dice hacia dónde mira (ni `palma` ni `prono`) toma su orientación de una referencia del mundo, y al girar el
   cuerpo no gira con él (en seis vídeos de bloques anteriores, que no usan rotada ni deVuelta). Quien use rotada o deVuelta con una postura
   de esas tiene que decir la mano. Las posturas dichas con `base` no se pueden girar así (dan error) y no se prueban. */
'use strict';
const C = require('./contactos.js'), T = C.carga(), RAD = Math.PI / 180;
const arg = process.argv[2] || 'todos', ids = arg === 'todos' ? Object.keys(T.COREO) : arg.split(',');
const PT = ['hom', 'cod', 'mun', 'cad', 'rod', 'tob', 'dedosPie', 'talon'], CEN = ['pel', 'lum', 'tor', 'cue', 'cab'];
const gira = (v, g, c) => { const cs = Math.cos(g * RAD), sn = Math.sin(g * RAD), x = v[0] - c[0], z = v[2] - c[1]; return [x * cs + z * sn + c[0], v[1], -x * sn + z * cs + c[1]]; };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const CASOS = [[37, [0, 0]], [180, [0, 0]], [-90, [12, -30]]], Z0 = 7, esp = v => [v[0], v[1], 2 * Z0 - v[2]];
let n = 0, nV = 0, nM = 0, conBase = 0, peor = 0, peorV = 0, peorM = 0; const mal = [], yemas = {};
for (const id of ids) {
  const co = T.COREO[id]; if (!co) { console.log(id + ': SIN COREOGRAFÍA'); process.exitCode = 1; continue; }
  for (const nom of Object.keys(co.posturas)) {
    const P = co.posturas[nom]; let E;
    try { E = T.resolver(P); } catch (e) { continue; }
    {       /* movida: cada articulación, corrida lo mismo (también las posturas con «base») */
      let M, mm = 0; const dd = [23, -41];
      try { M = T.resolver(T.movida(P, dd)); } catch (e) { mal.push(id + '/' + nom + ' movida: ' + e.message); continue; }
      const co2 = v => [v[0] + dd[0], v[1], v[2] + dd[1]];
      for (const k of CEN) mm = Math.max(mm, dist(M[k], co2(E[k])));
      for (const l of ['i', 'd']) for (const k of PT.concat(['dedos'])) mm = Math.max(mm, dist(M[l][k], co2(E[l][k])));
      nM++; if (mm > peorM) peorM = mm; if (mm > 0.05) mal.push(id + '/' + nom + ' movida: ' + mm.toFixed(2) + ' cm');
    }
    if (P.base) { conBase++; continue; }
    for (const [g, c] of CASOS) {
      let R, m = 0, y = 0;
      try { R = T.resolver(T.rotada(P, g, c)); } catch (e) { mal.push(id + '/' + nom + ' girada ' + g + '°: ' + e.message); continue; }
      for (const k of CEN) m = Math.max(m, dist(R[k], gira(E[k], g, c)));
      for (const l of ['i', 'd']) { for (const k of PT) m = Math.max(m, dist(R[l][k], gira(E[l][k], g, c))); y = Math.max(y, dist(R[l].dedos, gira(E[l].dedos, g, c))); }
      n++; if (m > peor) peor = m; if (m > 0.05) mal.push(id + '/' + nom + ' girada ' + g + '°: ' + m.toFixed(2) + ' cm'); else if (y > 0.05) yemas[id] = Math.max(yemas[id] || 0, y);
    }
    let V, m = 0, y = 0;
    try { V = T.resolver(T.deVuelta(P, Z0)); } catch (e) { mal.push(id + '/' + nom + ' de vuelta: ' + e.message); continue; }
    for (const k of CEN) m = Math.max(m, dist(V[k], esp(E[k])));
    for (const k of PT) m = Math.max(m, dist(V.i[k], esp(E.d[k])), dist(V.d[k], esp(E.i[k])));
    y = Math.max(dist(V.i.dedos, esp(E.d.dedos)), dist(V.d.dedos, esp(E.i.dedos)));
    nV++; if (m > peorV) peorV = m; if (m > 0.05) mal.push(id + '/' + nom + ' de vuelta: ' + m.toFixed(2) + ' cm'); else if (y > 0.05) yemas[id] = Math.max(yemas[id] || 0, y);
  }
}
console.log(ids.length + ' vídeos · rotada: ' + n + ' casos (cada postura, a 37°, a 180° y a −90° en torno a otro punto), lo más que se aparta una articulación: ' + peor.toFixed(4) + ' cm · deVuelta: ' + nV + ' posturas, lo más: ' + peorV.toFixed(4) + ' cm · movida: ' + nM + ' posturas (con las yemas), lo más: ' + peorM.toFixed(4) + ' cm · con «base» (no se giran): ' + conBase);
const Y = Object.keys(yemas);
if (Y.length) { console.log('las yemas de una mano que no dice hacia dónde mira no giran con el cuerpo (no es un fallo de rotada; no la usan): ' + Y.length + ' vídeos'); Y.forEach(i => console.log('   ' + i.padEnd(46) + yemas[i].toFixed(1) + ' cm')); }
if (mal.length) { console.log('MAL: ' + mal.length); mal.slice(0, 40).forEach(x => console.log('   ' + x)); process.exitCode = 1; } else console.log('ok: todas las articulaciones casan');
