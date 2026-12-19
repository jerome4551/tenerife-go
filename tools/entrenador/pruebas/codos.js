#!/usr/bin/env node
/* Los codos contra la ficha (nota 144, 19 de diciembre de 2026): ¿hay brazos doblados donde la ficha los pide estirados?

     node tools/entrenador/pruebas/codos.js            las dos listas
     node tools/entrenador/pruebas/codos.js --todas    en la lista B, todas las fichas que piden brazos estirados (no solo las que fallan)
     node tools/entrenador/pruebas/codos.js --amplia   en la lista A, también las posturas con la mano fuera de alcance sin mover los hombros

   De dónde sale. Jerome, 19-12-2026: «esta sentadilla lleva los codos doblados 36° y su ficha dice "brazos estirados". Arréglalo».
   La sentadilla con los brazos en Y ponía la mano a un brazo de largo del hombro SIN MOVER, y después subía los hombros 2 cm y los
   llevaba 2 atrás (`hom`): al brazo le sobraban 2,4 cm, y cerca del tope 2,4 cm son 36° de codo (el codo se aparta de la línea
   hombro–muñeca como la raíz de lo que le falta al brazo para estar recto).

   Mide con el motor real (pruebas/contactos.js → resolver), postura a postura. El codo: el ángulo entre brazo y antebrazo (0 = recto).

   A) EL MISMO FALLO. Posturas en las que el brazo estaría estirado con los hombros en su sitio (codo entre 3° y 20°: llega y casi
      recto) y queda doblado al moverlos (20° o más, y al menos 8° más). Con el codo a menos de 3° sin mover los hombros la mano
      estaba fuera de alcance, y no se sabe qué quiso quien la escribió: esas no salen aquí (salen con --amplia, y en B si su ficha
      pide estirar y el codo no baja de 20° en toda la coreografía).
   B) LA FICHA. Las fichas cuyos pasos piden los brazos o los codos estirados, rectos o extendidos («casi estirar», «sin estirar» y «sin bloquear»
      no cuentan), con el codo menos doblado de toda la coreografía. Si nunca baja de 20°, hay que mirarla: la frase puede hablar de
      un solo momento, de un solo brazo o de otra cosa (la lista se lee, no se cree).

   No es un control: no sale con error. Lo que no puede ser es un brazo libre que la ficha pide estirado y pasa de unos 21° (lo
   que llevan «los brazos arriba del todo» de 7g y 7h; un brazo estirado suelto lleva 13,5°: L_BRAZO). Con las manos en un aparato
   (anillas, cintas, poleas) el arreglo no es mover la mano sino el cuerpo: van aparte. Con todas tarda unos segundos. */
'use strict';
const fs = require('fs'), path = require('path');
const RAIZ = path.resolve(__dirname, '../../..'), TODAS = process.argv.includes('--todas'), AMPLIA = process.argv.includes('--amplia');
const C = require('./contactos.js'), T = C.carga();
const FICHAS = JSON.parse(fs.readFileSync(path.join(RAIZ, 'datos/cuerpo/ejercicios-es.json'), 'utf8'));
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len = a => Math.hypot(a[0], a[1], a[2]);
const ang = (u, v) => Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (len(u) * len(v) || 1)))) * 180 / Math.PI;
const codo = (E, k) => ang(sub(E[k].cod, E[k].hom), sub(E[k].mun, E[k].cod)), r1 = x => (Math.round(x * 10) / 10).toFixed(1);
const PIDE = /\b(brazos?|codos?)\b[^.;:,]{0,25}?\b(estirad[oa]s?|rect[oa]s?|extendid[oa]s?)\b|\b(estir[ae]\w*|extiend[ae]\w*)\s+(del todo\s+|bien\s+)?(los|ambos|el)\s+(dos\s+)?(brazos?|codos?)\b/gi;
const NO = /casi|sin bloquear|sin estirar|doble un poco|ángulo recto|en ángulo|línea recta/i;
function pide(texto) { let m; PIDE.lastIndex = 0; while ((m = PIDE.exec(texto))) { const trozo = texto.slice(Math.max(0, m.index - 40), m.index + m[0].length + 40); if (!NO.test(trozo)) return trozo.replace(/\s+/g, ' ').trim(); } return null; }
const A = [], B = []; let nC = 0, nP = 0;
for (const id of Object.keys(T.COREO)) {
  const co = T.COREO[id]; if (!co || !co.posturas) continue; nC++;
  let minC = 999, donde = '', maxC = -1; const filas = [];
  for (const n of Object.keys(co.posturas)) {
    const P = co.posturas[n]; let E; try { E = T.resolver(P); } catch (e) { continue; } nP++;
    for (const k of ['i', 'd']) { const c = codo(E, k); if (c < minC) { minC = c; donde = n + ' ' + k; } if (c > maxC) maxC = c; }
    const h = P.hom; if (!h || !JSON.stringify(h).match(/[1-9]/)) continue;
    const Q = JSON.parse(JSON.stringify(P)); Q.hom = Array.isArray(h) ? [0, 0] : { i: [0, 0], d: [0, 0] };
    let E0; try { E0 = T.resolver(Q); } catch (e) { continue; }
    for (const k of ['i', 'd']) { const c = codo(E, k), c0 = codo(E0, k); if ((c0 > 3 || AMPLIA) && c0 < 20 && c >= 20 && c - c0 >= 8) filas.push({ n, k, c, c0, hom: JSON.stringify(h) }); }
  }
  if (filas.length) A.push({ id, filas });
  const f = FICHAS[id], frase = f ? pide(f[1].join(' ')) : null;
  if (frase) B.push({ id, minC, donde, maxC, frase });
}
console.log(nC + ' coreografías · ' + nP + ' posturas');
console.log('\nA) EL MISMO FALLO (estirado con los hombros en su sitio; doblado al moverlos): ' + A.length + ' coreografías');
for (const a of A) { const g = {}; a.filas.forEach(f => { const c = r1(f.c0) + '° → ' + r1(f.c) + '° · hom ' + f.hom; (g[c] = g[c] || []).push(f.n + ' ' + f.k); });
  console.log('  ' + a.id + (FICHAS[a.id] ? '  «' + FICHAS[a.id][0] + '»' : '')); for (const c of Object.keys(g)) console.log('      codo ' + c + ' · ' + g[c].slice(0, 6).join(', ') + (g[c].length > 6 ? '… (' + g[c].length + ')' : '')); }
const Bm = B.filter(b => b.minC >= 20).sort((x, y) => y.minC - x.minC);
console.log('\nB) FICHAS QUE PIDEN BRAZOS O CODOS ESTIRADOS: ' + B.length + ' · el codo nunca baja de 20° en ' + Bm.length);
for (const b of (TODAS ? B.sort((x, y) => y.minC - x.minC) : Bm)) console.log('  ' + b.id.padEnd(48) + ' mínimo ' + r1(b.minC).padStart(5) + '° (' + b.donde + ') · máximo ' + r1(b.maxC).padStart(5) + '° · «…' + b.frase + '…»');
