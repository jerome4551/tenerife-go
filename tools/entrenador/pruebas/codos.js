#!/usr/bin/env node
/* Los codos contra la ficha (nota 144, 19 de diciembre de 2026; nota 145, 20 de diciembre): ¿hay brazos doblados donde la ficha
   los pide estirados?

     node tools/entrenador/pruebas/codos.js            las dos listas
     node tools/entrenador/pruebas/codos.js --todas    en la lista B, todas las fichas que piden brazos estirados (no solo las que fallan)
     node tools/entrenador/pruebas/codos.js --amplia   en la lista A, también las posturas con la mano fuera de alcance sin mover los hombros
     node tools/entrenador/pruebas/codos.js id [id…]   de esas coreografías, el codo de cada postura escrita y el que se ve en marcha

   De dónde sale. Jerome, 19-12-2026: «esta sentadilla lleva los codos doblados 36° y su ficha dice "brazos estirados". Arréglalo».
   La sentadilla con los brazos en Y ponía la mano a un brazo de largo del hombro SIN MOVER, y después subía los hombros 2 cm y los
   llevaba 2 atrás (`hom`): al brazo le sobraban 2,4 cm, y cerca del tope 2,4 cm son 36° de codo (el codo se aparta de la línea
   hombro–muñeca como la raíz de lo que le falta al brazo para estar recto).

   El codo: el ángulo entre brazo y antebrazo (0 = recto). Se mide de dos maneras, con el motor real (pruebas/contactos.js):
     · ESCRITO: en cada postura de la coreografía, tal como está escrita (resolver);
     · EN MARCHA (nota 145): con el Director moviéndola, a 60 cuadros por segundo, el codo menos doblado de la segunda vuelta de la
       repetición. Es lo que se ve. Con las manos libres da lo mismo que lo escrito. Con las manos clavadas a algo (unas asas, una
       barra) el brazo no queda como en la postura escrita: casi siempre, algo más recto (en las cintas y en el press declinado,
       de 2° a 4,5° menos de codo; en el press de pecho en cinta, 0,6° más).

   A) EL MISMO FALLO. Posturas en las que el brazo estaría estirado con los hombros en su sitio (codo entre 3° y 20°: llega y casi
      recto) y queda doblado al moverlos (20° o más, y al menos 8° más). Con el codo a menos de 3° sin mover los hombros la mano
      estaba fuera de alcance, y no se sabe qué quiso quien la escribió: esas no salen aquí (salen con --amplia).
   B) LA FICHA. Las fichas cuyos pasos piden los brazos o los codos estirados, rectos o extendidos. No cuentan «casi estirar», «sin
      estirar», «sin llegar a estirar» ni el codo «un poco» o «algo» doblado o flexionado; «estirar sin bloquear» sí cuenta: pide
      estirar. (nota 145) Se mira DONDE SE HACE EL EJERCICIO: en la repetición, el codo en marcha (y, al lado, el de las posturas
      escritas de la repetición); sin repetición, la postura que se aguanta, o aquellas en las que acaba cada paso. Las posturas
      de preparación (de pie con los brazos colgando, antes de empezar) ya no cuentan: tapaban un press que arriba no estiraba.
      Si no baja de 20°, hay que mirarla: la frase puede hablar de un solo momento, de un solo brazo o de otra cosa (la lista se
      lee, no se cree).

   No es un control: no sale con error. Lo que se ha visto (notas 144 y 145):
     · un brazo libre que la ficha pide estirado lleva 13,5° (L_BRAZO); «los brazos arriba del todo» de 7g y 7h, 21°;
     · con las manos en algo que no se mueve (anillas, cintas) el arreglo no es mover la mano sino el cuerpo;
     · con las manos clavadas, cuanto más recto queda el brazo, más de golpe sale el codo de recto al empezar a moverse (lo mide
       tirones.js, de la nota 143): las cintas de suspensión quedan a 21° escritos (17°-19° en marcha) por eso.
   Con todas tarda unos segundos. */
'use strict';
const fs = require('fs'), path = require('path');
const RAIZ = path.resolve(__dirname, '../../..'), ARGS = process.argv.slice(2);
const TODAS = ARGS.includes('--todas'), AMPLIA = ARGS.includes('--amplia'), IDS = ARGS.filter(a => !a.startsWith('--'));
const C = require('./contactos.js'), T = C.carga(), FPS = 60, UMBRAL = 20;
const FICHAS = JSON.parse(fs.readFileSync(path.join(RAIZ, 'datos/cuerpo/ejercicios-es.json'), 'utf8'));
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len = a => Math.hypot(a[0], a[1], a[2]);
const ang = (u, v) => Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (len(u) * len(v) || 1)))) * 180 / Math.PI;
const codo = (E, k) => ang(sub(E[k].cod, E[k].hom), sub(E[k].mun, E[k].cod)), r1 = x => (Math.round(x * 10) / 10).toFixed(1);
const PIDE = /\b(brazos?|codos?)\b[^.;:,]{0,25}?\b(estirad[oa]s?|rect[oa]s?|extendid[oa]s?)\b|\b(estir[ae]\w*|extiend[ae]\w*)\s+(del todo\s+|bien\s+)?(los|ambos|el)\s+(dos\s+)?(brazos?|codos?)\b/gi;
const NO = /casi|sin estirar|sin llegar|doble un poco|ángulo recto|en ángulo|línea recta|(un poco|algo|ligeramente) (doblad|flexionad)/i;
function pide(texto) { let m; PIDE.lastIndex = 0; while ((m = PIDE.exec(texto))) { const trozo = texto.slice(Math.max(0, m.index - 40), m.index + m[0].length + 40); if (!NO.test(trozo)) return trozo.replace(/\s+/g, ' ').trim(); } return null; }
/* las posturas en las que se hace el ejercicio: las de la repetición; si no hay, la que se aguanta; si tampoco, aquellas en las
   que acaba cada paso (menos la de partida, si hay más); y si no, todas */
function deLaRep(co) {
  const s = new Set();
  if (Array.isArray(co.rep)) co.rep.forEach(t => { if (Array.isArray(t) && typeof t[0] === 'string') s.add(t[0]); });
  if (!s.size && co.isometrico) s.add(co.isometrico);
  if (!s.size) { (co.pasos || []).forEach(p => { if (typeof p === 'string') s.add(p); else if (p && Array.isArray(p.sec) && p.sec.length) s.add(p.sec[p.sec.length - 1][0]); });
    if (s.size > 1 && co.inicio) s.delete(co.inicio); }
  if (!s.size) Object.keys(co.posturas).forEach(n => s.add(n));
  return [...s].filter(n => co.posturas[n]);
}
/* en marcha: el codo menos doblado de cada brazo en la segunda vuelta de la repetición (null si no hay repetición o no se puede) */
function enMarcha(co) {
  if (!Array.isArray(co.rep) || !co.rep.length || !C.director) return null;
  try {
    const d = C.director(T, co), N = Math.max(2, Math.round(co.rep.reduce((x, q) => x + q[1], 0) * FPS)); let mi = 999, md = 999;
    d.aPostura(d.inicio, 0); d.cuadro(0.001, true); d.aRep(0); d.salto = true; d.cuadro(0.0001, true);
    for (let q = 0; q < 2 * N; q++) { d.cuadro(1 / FPS, false); if (q >= N) { mi = Math.min(mi, codo(d.E, 'i')); md = Math.min(md, codo(d.E, 'd')); } }
    return [mi, md];
  } catch (e) { return null; }
}

if (IDS.length) {                       /* unas pocas, postura a postura */
  for (const id of IDS) {
    const co = T.COREO[id]; if (!co || !co.posturas) { console.log(id + ': no está'); continue; }
    const m = enMarcha(co), f = FICHAS[id], frase = f ? pide(f[1].join(' ')) : null;
    console.log(id + (f ? '  «' + f[0] + '»' : '') + (frase ? '\n   la ficha: «…' + frase + '…»' : '\n   (su ficha no pide los brazos estirados)'));
    console.log('   en marcha, en la repetición: ' + (m ? r1(m[0]) + '° / ' + r1(m[1]) + '° (izquierdo / derecho)' : 'no tiene repetición'));
    for (const n of Object.keys(co.posturas)) { let E; try { E = T.resolver(co.posturas[n]); } catch (e) { continue; }
      console.log('   ' + n.padEnd(8) + r1(codo(E, 'i')).padStart(6) + '° / ' + r1(codo(E, 'd')).padStart(5) + '°' + (deLaRep(co).includes(n) ? '  ·' : '') + (co.posturas[n].hom ? '  hom ' + JSON.stringify(co.posturas[n].hom) : '')); }
  }
  console.log('(· : postura de la repetición, o la que se aguanta)');
  process.exit(0);
}

const A = [], B = []; let nC = 0, nP = 0;
for (const id of Object.keys(T.COREO)) {
  const co = T.COREO[id]; if (!co || !co.posturas) continue; nC++;
  const filas = [], cod = {};
  for (const n of Object.keys(co.posturas)) {
    const P = co.posturas[n]; let E; try { E = T.resolver(P); } catch (e) { continue; } nP++;
    cod[n] = [codo(E, 'i'), codo(E, 'd')];
    const h = P.hom; if (!h || !JSON.stringify(h).match(/[1-9]/)) continue;
    const Q = JSON.parse(JSON.stringify(P)); Q.hom = Array.isArray(h) ? [0, 0] : { i: [0, 0], d: [0, 0] };
    let E0; try { E0 = T.resolver(Q); } catch (e) { continue; }
    for (const k of ['i', 'd']) { const c = codo(E, k), c0 = codo(E0, k); if ((c0 > 3 || AMPLIA) && c0 < 20 && c >= 20 && c - c0 >= 8) filas.push({ n, k, c, c0, hom: JSON.stringify(h) }); }
  }
  if (filas.length) A.push({ id, filas });
  const f = FICHAS[id], frase = f ? pide(f[1].join(' ')) : null;
  if (!frase) continue;
  let esc = 999, donde = '';
  for (const n of deLaRep(co)) if (cod[n]) ['i', 'd'].forEach((k, j) => { if (cod[n][j] < esc) { esc = cod[n][j]; donde = n + ' ' + k; } });
  const m = enMarcha(co), ve = m ? Math.min(m[0], m[1]) : null;
  B.push({ id, esc, donde, ve, cuenta: ve == null ? esc : ve, frase });
}
console.log(nC + ' coreografías · ' + nP + ' posturas');
console.log('\nA) EL MISMO FALLO (estirado con los hombros en su sitio; doblado al moverlos): ' + A.length + ' coreografías');
for (const a of A) { const g = {}; a.filas.forEach(f => { const c = r1(f.c0) + '° → ' + r1(f.c) + '° · hom ' + f.hom; (g[c] = g[c] || []).push(f.n + ' ' + f.k); });
  console.log('  ' + a.id + (FICHAS[a.id] ? '  «' + FICHAS[a.id][0] + '»' : '')); for (const c of Object.keys(g)) console.log('      codo ' + c + ' · ' + g[c].slice(0, 6).join(', ') + (g[c].length > 6 ? '… (' + g[c].length + ')' : '')); }
const Bm = B.filter(b => b.cuenta >= UMBRAL).sort((x, y) => y.cuenta - x.cuenta);
console.log('\nB) FICHAS QUE PIDEN BRAZOS O CODOS ESTIRADOS: ' + B.length + ' · donde se hace el ejercicio, el codo no baja de ' + UMBRAL + '° en ' + Bm.length);
for (const b of (TODAS ? B.sort((x, y) => y.cuenta - x.cuenta) : Bm))
  console.log('  ' + b.id.padEnd(48) + (b.ve == null ? ' (sin repetición)       ' : ' en marcha ' + r1(b.ve).padStart(5) + '° ·') + ' escrito ' + r1(b.esc).padStart(5) + '° (' + b.donde + ') · «…' + b.frase + '…»');
