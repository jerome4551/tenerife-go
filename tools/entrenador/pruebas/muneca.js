#!/usr/bin/env node
/* muneca.js — con la palma apoyada (en el suelo, en un banco, en un cajón…), cuánto se dobla y se ladea la muñeca y cuánto
   tendría que girar el antebrazo (pronación) para que la mano quede como el motor la pone. SOLO MIDE: no es un control y no
   hace fallar nada. (nota 143)
     node tools/entrenador/pruebas/muneca.js                 todas las coreografías que apoyan la palma, de más giro a menos
     node tools/entrenador/pruebas/muneca.js <id> [id…]      esas
     … --json                                                lo mismo, en JSON
   Por qué existe: el motor apoya la mano plana y rígida y deja que la muñeca se doble lo que haga falta; nadie comprobaba si
   un antebrazo y una muñeca de verdad llegan a eso.

   QUÉ CUENTA. La repetición, con el Director de verdad, a 60 cuadros por segundo (la tercera vuelta). De cada mano, los
   cuadros en que está clavada, la palma mira hacia abajo (a menos de 30° de la vertical) y el codo está doblado 20° o más
   (con el brazo estirado la bisagra del codo no se ve, y sin bisagra no hay giro que medir).

   QUÉ MIDE (lado izquierdo; el derecho, reflejado):
     · extensión: lo que el antebrazo se levanta del plano de la palma, hacia el dorso de la mano. 90° = antebrazo a plomo
       sobre la mano plana;
     · ladeo: lo que el antebrazo se sale, hacia un lado, del plano que pasa por los dedos y es perpendicular a la palma.
       + hacia el meñique (cubital), − hacia el pulgar (radial). Con el antebrazo encima de la línea de los dedos, 0;
     · pronación: lo que gira el antebrazo desde su posición neutra (codo a 90° y el pulgar mirando al hombro: la palma mira a
       la bisagra del codo). 90° = palma hacia abajo con el codo doblado por delante.
   LA PRONACIÓN DEPENDE DE A QUIÉN SE LE APUNTE EL LADEO, y por eso se dan dos:
     · «ISB»: con los ejes que recomienda la Sociedad Internacional de Biomecánica para dar los ángulos de la muñeca (Wu y
       otros, Journal of Biomechanics 38 (2005) 981-992, apartado 4.4.1: la flexión-extensión, sobre un eje fijo al antebrazo;
       la desviación radial o cubital, sobre el eje flotante; el giro propio de la mano, sobre el eje de la mano). Aquí el giro
       propio de la mano se toma como cero y todo el giro va al antebrazo. Con la muñeca cerca de 90° de extensión esta cuenta
       se queda sin sitio (la desviación y la pronación giran sobre el mismo eje): por encima de 75° no se da;
     · «mínima»: el ladeo entero se le apunta a la muñeca, como desviación sobre el eje que va del dorso a la palma del
       antebrazo, y el antebrazo gira lo menos posible. Es la que vale cerca de los 90° de extensión.
   Lo que un antebrazo tiene que girar de verdad está entre las dos. Si hasta la «mínima» pasa de lo que gira un antebrazo,
   la postura no es anatomía exacta se cuente como se cuente.

   CON QUÉ SE COMPARA. La pronación pasiva medida con goniómetro a 674 personas sanas por los CDC de Estados Unidos (Soucie y
   otros, Haemophilia 17 (2011) 500-507; tabla de valores de referencia de los CDC): de media, de 20 a 44 años, 82,0° las
   mujeres y 76,9° los hombres; de 45 a 69, 80,8° y 77,7°. Ese estudio no midió la muñeca: para la extensión y el ladeo aquí
   no se da valor de referencia. */
'use strict';
const path = require('path');
const C = require(path.join(__dirname, 'contactos.js')), T = C.carga();
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => Math.hypot(a[0], a[1], a[2]);
const por = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const uni = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, G = 180 / Math.PI, tope = x => Math.max(-1, Math.min(1, x));
const REF = { mujeres: 82.0, hombres: 76.9 };                    /* CDC, 20 a 44 años, pronación pasiva media (ver arriba) */

/* la muñeca y el antebrazo de un lado, en un cuadro */
function brazo(E, k) {
  const s = k === 'i' ? 1 : -1, L = E[k], uw = uni(sub(L.cod, L.hom)), lw = uni(sub(L.mun, L.cod));
  const codo = Math.acos(tope(dot(uw, lw))) * G, d = uni(L.mano.dir), p = uni(L.mano.palma), pulgar = por(cruz(p, d), s), e = por(lw, -1);
  const r = { codo, ext: Math.asin(tope(dot(lw, p))) * G, ladeo: -Math.asin(tope(dot(e, pulgar))) * G, palmaAbajo: Math.acos(tope(-p[1])) * G };
  const bis = cruz(uw, lw); if (len(bis) < Math.sin(20 / G)) return r;                    /* brazo casi estirado: sin bisagra */
  const palma0 = por(uni(bis), s), ang = v => Math.atan2(dot(cruz(palma0, v), lw), dot(palma0, v)) * G * s;
  const q = uni(por(cruz(lw, pulgar), s));                                                /* la cara de la palma del antebrazo, con el ladeo en la muñeca */
  r.pronoMin = ang(q);
  const pp = sub(p, por(lw, dot(p, lw)));                                                 /* ISB: la palma, vista a lo largo del antebrazo */
  if (r.ext < 75 && len(pp) > 1e-6) { r.pronoISB = ang(pp); r.desvISB = Math.atan2(-dot(e, pulgar), -dot(e, d)) * G; }
  return r;
}
const nodo = () => ({ style: {}, childNodes: [], classList: { add() {}, remove() {}, toggle() {} }, setAttribute() {}, getAttribute() { return ''; }, appendChild(c) { return c; }, insertBefore(c) { return c; }, removeChild() {}, get firstChild() { return null; } });
function director(c) {
  const esc = { material: [], poner() {}, detras: nodo(), encima: nodo(), cam: new T.Camara(), cab: { emocion() {}, parpadea() {}, cerrar() {}, m: {}, habla: 0, t: 0, paso() {}, hablar() {} }, fig: {}, pintar() {} };
  const d = new T.Director(esc); d.cargar(c); d.pintarRastro = () => {}; d.pintarMarcas = () => {}; return d;
}
function mide(id) {
  const co = T.COREO[id]; if (!co || !co.rep) return null;
  const d = director(co), FPS = 60, Trep = co.rep.reduce((s, x) => s + x[1], 0), N = Math.round(Trep * FPS), F = [];
  d.aPostura(d.inicio, 0); d.cuadro(0.001, true); d.aRep(0); d.salto = true; d.cuadro(0.0001, true);
  for (let q = 0; q < 3 * N; q++) {
    d.cuadro(1 / FPS, false); if (q < 2 * N) continue;
    const cl = {}; (d.metas || []).forEach(m => { cl[m[0]] = true; });
    ['i', 'd'].forEach(k => { if (!cl['m' + k]) return; const b = brazo(d.E, k); if (b.palmaAbajo > 30) return; b.k = k; b.t = (q - 2 * N) / FPS; F.push(b); });
  }
  if (!F.length) return null;
  const con = F.filter(f => f.pronoMin != null), isb = con.filter(f => f.pronoISB != null);
  const pico = (L, fn) => L.reduce((a, b) => (a == null || fn(b) > fn(a) ? b : a), null);
  const r = { id, cuadros: F.length, conCodo: con.length, ext: Math.max(...F.map(f => f.ext)), ladeoMax: Math.max(...F.map(f => f.ladeo)), ladeoMin: Math.min(...F.map(f => f.ladeo)) };
  if (con.length) { const m = pico(con, f => f.pronoMin); r.pronoMin = m.pronoMin; r.cuando = m.t; r.lado = m.k; r.extAhi = m.ext; r.ladeoAhi = m.ladeo; r.codoAhi = m.codo; r.pronoMinBaja = Math.min(...con.map(f => f.pronoMin)); }
  if (isb.length) { const m = pico(isb, f => f.pronoISB); r.pronoISB = m.pronoISB; r.desvISB = m.desvISB; }
  return r;
}
if (require.main === module) {
  const args = process.argv.slice(2), json = args.includes('--json'), ids = args.filter(a => a !== '--json');
  const lista = (ids.length ? ids : Object.keys(T.COREO)).map(mide).filter(Boolean).sort((a, b) => (b.pronoMin == null ? -1e9 : b.pronoMin) - (a.pronoMin == null ? -1e9 : a.pronoMin));
  if (json) { console.log(JSON.stringify(lista)); process.exit(0); }
  const g = (x, n) => (x == null || isNaN(x) ? '—' : (Math.round(x * 10) / 10).toFixed(1) + '°').padStart(n || 8);
  console.log('ejercicio'.padEnd(44) + 'PRONACIÓN mínima    con ISB    extensión máx.   ladeo (de … a …)      donde más gira: extensión, ladeo, codo');
  for (const m of lista) console.log(m.id.padEnd(44) + g(m.pronoMin, 12) + g(m.pronoISB, 14) + g(m.ext, 14) + g(m.ladeoMin, 13) + g(m.ladeoMax, 9) + '      ' + (m.pronoMin == null ? 'brazo estirado todo el rato' : g(m.extAhi, 7) + g(m.ladeoAhi, 9) + g(m.codoAhi, 9) + '  (mano ' + m.lado + ', ' + m.cuando.toFixed(2) + ' s)'));
  const con = lista.filter(m => m.pronoMin != null), sobre = x => con.filter(m => m.pronoMin > x + 0.05).length;
  console.log('\n' + lista.length + ' coreografías apoyan la palma; en ' + con.length + ' lo hacen con el codo doblado. Pronación «mínima» por encima de ' + REF.hombres + '° (media de los hombres): ' + sobre(REF.hombres) +
    ' · de ' + REF.mujeres + '° (media de las mujeres): ' + sobre(REF.mujeres) + ' · de 90°: ' + sobre(90) + ' · de 100°: ' + sobre(100));
}
module.exports = { mide, brazo, REF };
