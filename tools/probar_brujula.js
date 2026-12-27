#!/usr/bin/env node
/* La brújula: que el cielo y el horizonte salgan donde están, y que si no se sabe el norte se diga (nota 166, 26-12-2026).
 *
 * Hasta esta nota los controles de los sensores mandaban un móvil perfecto: el rumbo bueno desde el primer dato, derecho y
 * quieto. Un iPhone no es así. Con uno simulado como lo hace WebKit, tocar «Apunte al cielo» y levantar el móvil en medio
 * segundo dejaba el cielo girado 124 grados, sin un aviso; y cada toque en la pantalla lo corría un poco más, para siempre.
 *
 *   1. el trozo BRUJULA-COMUN es el mismo, letra a letra, en modulos/cielo.js y en modulos/horizonte.js;
 *   2. la geometría: 4.000 posturas al azar y las cuatro maneras de girar la pantalla, contra una cuenta hecha aquí, y el iPad;
 *   3. el iPhone, tal como manda los datos WebKit (WebCoreMotionManager.mm: alfa con un cero cualquiera que deriva, rumbo 0 y
 *      precisión −1 hasta que llega el primero, el rumbo con retraso y de grado en grado), con una mano que tiembla: 1.200
 *      ratos al azar. Apple no dice qué rumbo da un iPhone levantado: se prueban las tres posibilidades. Lo que no puede pasar
 *      es que el cielo esté mal y la app calle;
 *   4. en la pantalla, de punta a punta: se apunta el móvil a una estrella (dónde está, calculado aquí aparte) y el círculo la
 *      nombra; los avisos; irse a otra app y volver; el dedo; el ajuste, que dura una hora; el móvil sin brújula; y comprobarla con un astro;
 *   5. lo mismo en «¿Qué estoy viendo?».
 *
 *     node tools/probar_brujula.js PUERTO        (con la app servida en ese puerto, como en tools/auditar.sh) */
'use strict';
const fs = require('fs'), path = require('path');
const RAIZ = path.dirname(__dirname), PUERTO = process.argv[2] || '8766', APP = 'http://127.0.0.1:' + PUERTO + '/index.html';
let bien = 0, malos = 0;
const ok = (c, txt, det) => {
  if (c) { bien++; console.log('  OK  ' + txt); }
  else { malos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + (typeof det === 'string' ? det : JSON.stringify(det)).slice(0, 900) : '')); }
};
const G = Math.PI / 180, dif = a => ((a + 540) % 360 + 360) % 360 - 180;

/* ── el móvil de mentira. Se escribe como texto para usarlo igual aquí y en la página ─────────────────────────── */
const MOVIL = `(function () {
  var G = Math.PI / 180;
  function eje(A, h) { return [Math.cos(h * G) * Math.sin(A * G), Math.cos(h * G) * Math.cos(A * G), Math.sin(h * G)]; }
  function cruz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function az(v) { return (Math.atan2(v[0], v[1]) / G + 360) % 360; }
  /* la cámara a rumbo A y altura h, y el móvil ladeado r: sus ejes en este-norte-arriba (x derecha, y arriba, z hacia quien mira) */
  function ejes(A, h, r) {
    var f = eje(A, h), u = eje(A, h + 90), d = cruz(f, u), c = Math.cos(r * G), s = Math.sin(r * G);
    return { y: u.map(function (k, i) { return k * c + d[i] * s; }), x: d.map(function (k, i) { return k * c - u[i] * s; }), z: f.map(function (k) { return -k; }), f: f };
  }
  function girar(v, d) { var c = Math.cos(d * G), s = Math.sin(d * G); return [v[0] * c + v[1] * s, -v[0] * s + v[1] * c, v[2]]; }
  /* alfa, beta y gamma con las mismas ramas que WebKit; en Chrome salen iguales (las da la especificación del W3C) */
  function angulos(E, giro) {
    var X = girar(E.x, giro), Y = girar(E.y, giro), Z = girar(E.z, giro), P = Math.PI, a, b, g;
    if (Z[2] > 0) { a = Math.atan2(-Y[0], Y[1]); b = Math.asin(Y[2]); g = Math.atan2(-X[2], Z[2]); }
    else if (Z[2] < 0) { a = Math.atan2(Y[0], -Y[1]); b = -Math.asin(Y[2]); b += b >= 0 ? -P : P; g = Math.atan2(X[2], -Z[2]); }
    else { a = Math.atan2(X[1], X[0]); b = Y[2] > 0 ? P / 2 : -P / 2; g = 0; }
    return { alpha: (a > 0 ? a : 2 * P + a) / G, beta: b / G, gamma: g / G };
  }
  /* el rumbo que daría CoreLocation, respecto al norte magnético, según qué haga con el móvil levantado */
  function rumbo(E, modo, decl) {
    if (modo === 'camara') return ((Math.hypot(E.y[0], E.y[1]) >= 0.5 ? az(E.y) : az(E.f)) - decl + 720) % 360;       // pasados 60 grados de inclinación, el de la cámara
    if (modo === 'giro') return (360 - angulos(E, -decl).alpha) % 360;
    return (az(E.y) - decl + 720) % 360;
  }
  return { ejes: ejes, girar: girar, angulos: angulos, rumbo: rumbo, az: az, eje: eje };
})()`;
const M = eval(MOVIL);
const MODOS = ['arriba', 'camara', 'giro'];            // «arriba»: lo que dice Apple, el de la parte de arriba; las otras dos, lo que cuentan que hacen
const DECL = -3.558;                                   // WMM2025 en Izaña a finales de 2026

/* ── 1. un solo trozo ───────────────────────────────────────────────────────────────────────────────────────── */
console.log('\n1. Un solo trozo');
const trozo = f => { const s = fs.readFileSync(path.join(RAIZ, 'modulos', f), 'utf8'), a = s.indexOf('  /* BRUJULA-COMUN'), b = s.indexOf('  /* fin de BRUJULA-COMUN */'); return a < 0 || b < 0 ? null : s.slice(a, b); };
const T1 = trozo('cielo.js'), T2 = trozo('horizonte.js');
ok(T1 && T1 === T2, 'BRUJULA-COMUN es igual, letra a letra, en modulos/cielo.js y en modulos/horizonte.js (' + (T1 || '').length + ' caracteres)');
const resto = f => fs.readFileSync(path.join(RAIZ, 'modulos', f), 'utf8').replace(trozo(f), '').replace(/\/\*[\s\S]*?\*\//g, '');
ok(['cielo.js', 'horizonte.js'].every(f => !/webkitCompass|screen\.orientation|window\.orientation/.test(resto(f))), 'y fuera de él nadie lee el rumbo ni el giro de la pantalla por su cuenta');

/* el trozo, suelto, con una ventana de mentira */
function sola(orientacion, tipo, angulo, memoria) {
  const cajon = memoria || {}, ventana = { screen: { orientation: tipo ? { type: tipo, angle: angulo } : undefined } };
  if (orientacion !== undefined) ventana.orientation = orientacion;
  const f = new Function('window', 'localStorage', 'performance', T1 + '\nreturn BRUJULA;');
  return f(ventana, { getItem: k => k in cajon ? cajon[k] : null, setItem: (k, v) => { cajon[k] = String(v); }, removeItem: k => { delete cajon[k]; } }, { now: () => 0 });
}
let semilla = 20261226;
const azar = () => { semilla = (semilla * 1103515245 + 12345) & 0x7fffffff; return semilla / 0x7fffffff; }, entre = (a, b) => a + (b - a) * azar();

/* ── 2. la geometría ────────────────────────────────────────────────────────────────────────────────────────── */
console.log('\n2. La geometría, contra una cuenta aparte');
{
  let peor = 0, n = 0, cuando = null;
  /* cómo queda la pantalla girada: su arriba y su derecha, en ejes del móvil (window.orientation 90: la parte de arriba, a la izquierda) */
  const P = { 0: E => [E.y, E.x], 90: E => [E.x, E.y.map(k => -k)], 180: E => [E.y.map(k => -k), E.x.map(k => -k)], '-90': E => [E.x.map(k => -k), E.y] };
  for (const o of ['0', '90', '180', '-90']) {
    const B = sola(+o);
    for (let i = 0; i < 1000; i++) {
      const A = entre(0, 360), h = entre(-88, 88), r = entre(-180, 180), E = M.ejes(A, h, r), K = B.nueva();
      B.dato(K, Object.assign({ type: 'deviceorientationabsolute', absolute: true, timeStamp: 16 * (i + 1) }, M.angulos(E, -DECL)));
      const S = B.base(K, DECL, 0), [u, d] = P[o](E);
      const e = Math.max(...[0, 1, 2].map(k => Math.max(Math.abs(S.f[k] - E.f[k]), Math.abs(S.u[k] - u[k]), Math.abs(S.r[k] - d[k])))); n++;
      if (e > peor) { peor = e; cuando = { o, A, h, r }; }
    }
  }
  ok(peor < 1e-6, n + ' posturas al azar, con la pantalla de pie, apaisada a un lado y a otro y cabeza abajo: adelante, arriba y derecha, exactos (error máximo ' + peor.toExponential(1) + ')', cuando);
  /* el iPad: screen.orientation.angle vale 90 de pie (ScreenOrientationType.h de WebKit); los sensores se cuentan desde de pie */
  const tumbado = (B, dato) => { const K = B.nueva(); B.dato(K, Object.assign({ type: 'deviceorientation', timeStamp: 16 }, M.angulos(M.ejes(120, 20, 0), 50), dato)); const S = B.base(K, 0, 0); return Math.asin(S.u[2]) / G; };
  const ipad = { webkitCompassHeading: 0, webkitCompassAccuracy: -1 };
  const a1 = tumbado(sola(0, 'portrait-primary', 90), ipad), a2 = tumbado(sola(undefined, 'portrait-primary', 90), ipad), a3 = tumbado(sola(undefined, 'portrait-primary', 0), {});
  ok([a1, a2, a3].every(x => Math.abs(x - 70) < 1e-6), 'un iPad de pie, que dice que su pantalla está girada 90 grados: el cielo sale derecho (y si no hubiera window.orientation, también)', { a1, a2, a3 });
  /* y sin window.orientation, lo mismo que con ella en las cuatro posturas de la pantalla, no solo de pie */
  const posturas = [[0, 'portrait-primary'], [90, 'landscape-primary'], [180, 'portrait-secondary'], [-90, 'landscape-secondary']].map(([w, tipo]) => {
    const [x, y] = [w, undefined].map(o => { const B = sola(o, tipo, 0), K = B.nueva(); B.dato(K, Object.assign({ type: 'deviceorientation', timeStamp: 16 }, M.angulos(M.ejes(120, 20, 0), 50), ipad)); return B.base(K, 0, 0); });
    return { tipo, d: Math.max(...['f', 'u', 'r'].flatMap(k => [0, 1, 2].map(i => Math.abs(x[k][i] - y[k][i])))), alto: x.u[2] }; });
  ok(posturas.every(x => x.d < 1e-6) && new Set(posturas.map(x => x.alto.toFixed(3))).size > 2, 'y en las cuatro posturas, con window.orientation y sin ella, el mismo cielo', posturas);
}

/* ── 3. un iPhone de verdad, simulado ───────────────────────────────────────────────────────────────────────── */
/* act(t): {A, h, r}. Devuelve, cuadro a cuadro, lo que se desvía el rumbo de la cámara y lo que dice la app */
function rato(B, act, o) {
  const K = B.nueva(), fps = 60, out = [], cola = [];
  let dado = null;
  for (let n = 0; n < o.seg * fps; n++) {
    const t = n / fps, x = act(t), P = 2 * Math.PI, f = o.fase || 0, T = o.tiembla === undefined ? 1 : o.tiembla;
    const a = { A: x.A + T * (0.6 * Math.sin(P * 1.3 * t + f) + 0.3 * Math.sin(P * 5.1 * t)), h: x.h + T * 0.5 * Math.sin(P * 1.7 * t + 1 + f), r: x.r + T * 0.8 * Math.sin(P * 0.9 * t + 2 + f) };
    const v = o.vuelve && t >= o.vuelve.t ? o.vuelve : null;          // se ha ido a otra app y ha vuelto: los sensores arrancan con otro cero
    if (v && !v.hecho) { v.hecho = true; if (v.avisa) B.parada(K); cola.length = 0; dado = null; }
    const E = M.ejes(a.A, a.h, a.r), giro = (v ? v.cero : o.cero || 200) + (o.deriva || 0) * t / 60;
    cola.push([t, M.rumbo(E, o.modo, DECL)]);
    let h = 0, prec = -1;                                              // lo que manda WebKit hasta que llega el primero
    if (t >= o.primero && !(v && t < v.t + 0.4)) {
      while (cola.length > 1 && cola[1][0] <= t - (o.retraso || 0.15)) cola.shift();
      const malo = o.malo && t >= o.malo[0] && t < o.malo[1], iman = o.iman && t >= o.iman[0] && t < o.iman[1];
      const crudo = (cola[0][1] + 0.4 * Math.sin(P * 3.7 * t) + (iman ? 40 : 0) + 360) % 360;
      if (dado === null || Math.abs(dif(crudo - dado)) >= 1) dado = crudo;                // headingFilter: de grado en grado
      h = malo ? 200 : dado; prec = malo ? -1 : (iman ? 45 : 12);
    } else if (o.viejo !== undefined) { h = o.viejo; prec = 12; }                         // el de la última vez que se usó
    B.dato(K, Object.assign({ type: 'deviceorientation', timeStamp: 1000 + (t + (v ? v.falta : 0)) * 1000, webkitCompassHeading: h, webkitCompassAccuracy: prec }, M.angulos(E, giro)));
    const S = B.base(K, DECL, 180);
    out.push({ t, e: dif(M.az(S.f) - a.A), alto: Math.abs(Math.asin(S.f[2]) / G - a.h), estado: B.estado(K), h: a.h });
  }
  out.K = K;
  return out;
}
const fin = r => { const L = r.slice(-30); return Math.abs(Math.atan2(L.reduce((s, x) => s + Math.sin(x.e * G), 0), L.reduce((s, x) => s + Math.cos(x.e * G), 0)) / G); };
console.log('\n3. Un iPhone como los de WebKit');
{
  const sube = (t, t0, v) => Math.min(40, -40 + Math.max(0, t - t0) * v);
  const casos = {
    'tres segundos leyendo y arriba': [{ seg: 20, primero: 0.5 }, t => ({ A: 120, h: sube(t, 3, 100), r: 0 }), 'lista'],
    'levantado en segundo y medio': [{ seg: 12, primero: 0.6 }, t => ({ A: 120, h: sube(t, 1.1, 130), r: 0 }), 'lista'],
    'el primer rumbo es el de la última vez': [{ seg: 12, primero: 0.5, viejo: 10 }, t => ({ A: 120, h: sube(t, 1.3, 130), r: 0 }), 'lista'],
    'toca y levanta en medio segundo': [{ seg: 12, primero: 0.6 }, t => ({ A: 120, h: sube(t, 0, 160), r: 0 }), 'baje'],
    'tumbado, con el móvil ya arriba': [{ seg: 12, primero: 0.5 }, t => ({ A: 120, h: 60, r: 0 }), 'baje'],
    'iOS dice que su brújula no vale': [{ seg: 12, primero: 0.5, malo: [0, 99] }, t => ({ A: 120, h: sube(t, 3, 100), r: 0 }), 'mala']
  };
  for (const [nom, [o, act, espera]] of Object.entries(casos)) {
    const r = MODOS.map(modo => { const x = rato(sola(0), act, Object.assign({ modo }, o)); return { modo, e: +fin(x).toFixed(1), estado: x[x.length - 1].estado, alto: Math.max(...x.map(y => y.alto)) }; });
    ok(r.every(x => x.estado === espera && x.alto < 1e-6 && (espera !== 'lista' || x.e < 2.5)),
       nom + ': ' + (espera === 'lista' ? 'el norte, a ' + Math.max(...r.map(x => x.e)) + ' grados como mucho' : 'no se sabe el norte, y se dice («' + espera + '»)'), r);
  }
  /* baja el móvil, como se le pide, y ya está */
  const bajar = MODOS.map(modo => { const x = rato(sola(0), t => ({ A: 120, h: t < 5 ? 60 : t < 7 ? -40 : 60, r: 0 }), { seg: 12, primero: 0.5, modo }), i = x.findIndex(y => y.estado === 'lista'); return { modo, desde: i < 0 ? null : +(x[i].t - 5).toFixed(2), e: +fin(x).toFixed(1) }; });
  ok(bajar.every(x => x.desde !== null && x.desde < 0.6 && x.e < 2.5), 'tumbado: al bajar el móvil un momento encuentra el norte (en ' + Math.max(...bajar.map(x => x.desde)) + ' s) y ya no lo suelta', bajar);
  /* la segunda noche: el móvil ya sabe qué da levantado */
  const segunda = MODOS.map(modo => {
    const caja = {}; rato(sola(0, null, 0, caja), t => ({ A: 120, h: t < 3 ? -40 : Math.min(68, -40 + (t - 3) * 9), r: 0 }), { seg: 16, primero: 0.5, modo });
    const x = rato(sola(0, null, 0, caja), t => ({ A: 250, h: Math.min(45, -40 + t * 160), r: 0 }), { seg: 12, primero: 0.6, modo, cero: 77 }), y = rato(sola(0, null, 0, caja), () => ({ A: 250, h: 25, r: 0 }), { seg: 12, primero: 0.5, modo, cero: 310 });
    return { modo, sabe: caja.tgo_brujula_v1, prisa: x[x.length - 1].estado + ' ' + fin(x).toFixed(1), arriba: y[y.length - 1].estado + ' ' + fin(y).toFixed(1), bien: x[x.length - 1].estado === 'lista' && y[y.length - 1].estado === 'lista' && fin(x) < 3 && fin(y) < 3 };
  });
  ok(segunda.every(x => x.bien), 'la segunda vez que se usa ya no hay que bajarlo: el móvil recuerda qué rumbo da levantado', segunda);
  /* quieto apuntando arriba, veinte minutos, con un giroscopio que se va casi un grado por minuto */
  const largo = MODOS.map(modo => { const x = rato(sola(0), t => ({ A: 120, h: t < 3 ? -40 : Math.min(33, -40 + (t - 3) * 60), r: 0 }), { seg: 1200, primero: 0.5, modo, deriva: 0.9 }); return { modo, e: +fin(x).toFixed(1), estado: x[x.length - 1].estado }; });
  ok(largo.every(x => x.estado === 'lista' && x.e < 3), 'veinte minutos apuntando arriba, con el giroscopio yéndose 0,9 grados por minuto (18 en total): el norte, a ' + Math.max(...largo.map(x => x.e)) + ' grados', largo);
  /* irse a otra app y volver, con el móvil arriba todo el rato. Con el reloj parado (el móvil dormido) solo lo dice la página; con el reloj
     andando, basta el hueco. Si ese móvil ya sabe qué da levantado, se mide solo; si no, pide bajarlo. Lo que no puede es callar */
  const irse = [];
  for (const modo of MODOS) for (const sabe of [true, false]) for (const [falta, avisa] of [[0.2, true], [90, false]]) {
    const caja = {}; if (sabe) rato(sola(0, null, 0, caja), t => ({ A: 120, h: t < 3 ? -40 : Math.min(68, -40 + (t - 3) * 9), r: 0 }), { seg: 16, primero: 0.5, modo });
    const x = rato(sola(0, null, 0, caja), t => ({ A: 120 + (t > 6 ? 50 : 0), h: t < 2 ? -40 : 45, r: 0 }), { seg: 11, primero: 0.5, modo, vuelve: { t: 6, falta, avisa, cero: 318 } });
    if (!sabe && caja.tgo_brujula_v1) delete caja.tgo_brujula_v1;
    const mal = x.filter(y => y.t > 6.3 && y.estado === 'lista' && Math.abs(y.e) > 9).length;
    irse.push({ modo, sabe, falta, antes: x.filter(y => y.t < 6).pop().estado, luego: x[x.length - 1].estado, e: +fin(x).toFixed(1), mal });
  }
  ok(irse.every(x => x.antes === 'lista' && !x.mal && (x.luego === 'lista' ? x.e < 3 : x.luego === 'baje')) && irse.filter(x => x.sabe).every(x => x.luego === 'lista'), 'al volver de otra app, con el móvil arriba y otro cero en los sensores, el norte se mide de nuevo o se dice que no se sabe', irse.filter(x => x.mal || x.antes !== 'lista' || (x.luego === 'lista' && x.e >= 3)));
  /* girar deprisa: antes las estrellas se arrastraban 22 grados */
  const vuelta = MODOS.map(modo => { const x = rato(sola(0), t => ({ A: t < 3 ? 120 : 120 + (t - 3) * 90, h: -25, r: 0 }), { seg: 7, primero: 0.5, modo }); return Math.max(...x.filter(y => y.t > 3).map(y => Math.abs(y.e))); });
  ok(vuelta.every(x => x < 5), 'girando a 90 grados por segundo, el cielo no se arrastra: ' + Math.max(...vuelta).toFixed(1) + ' grados de retraso como mucho', vuelta);

  /* y al azar */
  let ratos = 0, cuadros = 0, callados = 0, peor = 0, cual = null, tarde = 0, listos = 0;
  for (let i = 0; i < 400; i++) for (const modo of MODOS) {
    /* una sesión: posturas que se suceden, cada una con su rumbo, altura y ladeo; a veces abajo, a veces arriba */
    const pasos = []; let t = 0, A = entre(0, 360);
    const seg = 24;
    while (t < seg) { const abajo = pasos.length ? azar() < 0.4 : azar() < 0.75, dura = entre(0.4, 6), va = entre(0.3, 1.2); A += entre(-150, 150); pasos.push({ t, va, dura, A, h: abajo ? entre(-65, -25) : entre(-10, 80), r: entre(-1, 1) * (azar() < 0.8 ? 8 : 35) }); t += dura + va; }
    const act = x => { let k = pasos.length - 1; while (k > 0 && pasos[k].t > x) k--; const p = pasos[k], q = pasos[k - 1] || p, f = Math.min(1, (x - p.t) / p.va), s = f * f * (3 - 2 * f); return { A: q.A + (p.A - q.A) * s, h: q.h + (p.h - q.h) * s, r: q.r + (p.r - q.r) * s }; };
    const o = { seg, primero: entre(0.05, 1.4), modo, cero: entre(0, 360), deriva: entre(-1, 1), retraso: entre(0.05, 0.25), fase: entre(0, 6) };
    if (azar() < 0.5) o.viejo = entre(0, 360);
    if (azar() < 0.2) { const a = entre(0, 15); o.malo = [a, a + entre(1, 6)]; }
    const x = rato(sola(0), act, o); ratos++;
    let desde = null;
    x.forEach(y => {
      cuadros++;
      if (y.estado !== 'lista') { desde = null; return; }
      if (desde === null) desde = y.t;
      if (y.t - desde < 0.3 || Math.abs(y.h) > 84) return;           // al llegar; y en el cenit el rumbo no significa nada
      listos++;
      if (Math.abs(y.e) > peor) { peor = Math.abs(y.e); cual = { i, modo, t: +y.t.toFixed(1), h: +y.h.toFixed(0), o }; }
      if (Math.abs(y.e) > 9) callados++;
    });
    /* si ha estado dos segundos bajado, derecho y con la brújula valiendo, tiene que haberlo encontrado */
    pasos.forEach(p => { if (p.h < -35 && Math.abs(p.r) < 3 && p.dura > 2 && p.t + p.va > o.primero + 1.2 && !o.malo && p.t + p.va + 2 < seg) { const y = x[Math.floor((p.t + p.va + 1.9) * 60)]; if (y && y.estado !== 'lista') tarde++; } });
  }
  ok(!callados && peor < 9, ratos + ' ratos al azar (' + cuadros.toLocaleString('es') + ' cuadros): nunca está el cielo mal y la app callada; con el norte encontrado (' + Math.round(100 * listos / cuadros) + ' % de los cuadros), lo más que se desvía girando es ' + peor.toFixed(1) + ' grados', { callados, peor, cual });
  ok(!tarde, 'y en cuanto se baja un par de segundos, lo encuentra', { tarde });
}

/* ── 4 y 5. en la pantalla ──────────────────────────────────────────────────────────────────────────────────── */
const SOLO_NODE = process.env.SOLO_NODE; const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const D = JSON.parse(fs.readFileSync(path.join(RAIZ, 'datos/cielo.json'), 'utf8'));
/* rumbo y altura de un astro sobre Izaña: precesión desde J2000, tiempo sidéreo de Greenwich y el triángulo. No es el motor del panel */
function donde(ra, dec, ms) {
  const d = ms / 86400000 + 2440587.5 - 2451545, a = d / 365.25, L = D.obs.lat * G;
  const ra2 = ra + (46.1244 + 20.0431 * Math.sin(ra * G) * Math.tan(dec * G)) * a / 3600, dec2 = (dec + 20.0431 * Math.cos(ra * G) * a / 3600) * G;
  const H = (280.46061837 + 360.98564736629 * d + D.obs.lon - ra2) * G;
  return { h: Math.asin(Math.sin(L) * Math.sin(dec2) + Math.cos(L) * Math.cos(dec2) * Math.cos(H)) / G,
           A: (Math.atan2(-Math.cos(dec2) * Math.sin(H), Math.sin(dec2) * Math.cos(L) - Math.cos(dec2) * Math.cos(H) * Math.sin(L)) / G + 360) % 360 };
}
const IDI = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
async function abrir(b, o) {
  o = o || {};
  const ctx = await b.newContext({ viewport: { width: o.ancho || 390, height: o.alto || 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  const p = await ctx.newPage(); p.errores = [];
  p.on('pageerror', e => p.errores.push(String(e && e.message || e).slice(0, 200)));
  if (o.fecha) await p.addInitScript(ms => { const R = Date, dt = ms - R.now(); const F = function (...a) { return new.target ? (a.length ? new R(...a) : new R(R.now() + dt)) : new R(R.now() + dt).toString(); }; F.prototype = R.prototype; F.now = () => R.now() + dt; F.parse = R.parse; F.UTC = R.UTC; window.Date = F; }, o.fecha);
  await p.addInitScript('window.__M = ' + MOVIL + ';');
  await p.addInitScript(() => {
    try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tg_lang', 'es'); localStorage.setItem('tgo_cielo_guia', '1'); localStorage.setItem('tgo_cielo_rojo_pista', '1'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); } catch (e) {}
    /* un móvil que manda datos a 60 por segundo: __m dice cómo está y de qué clase es */
    const espera = window.__espera = ms => new Promise(r => setTimeout(r, ms));
    window.__movil = { A: 0, h: -40, r: 0, clase: 'ios', modo: 'arriba', valido: true, encendido: false, cero: 200 };
    setInterval(() => {
      const m = window.__movil, I = window.__M, D = -3.558; if (!m.encendido) return;
      const k = performance.now() / 1000, E = I.ejes(m.A + 0.3 * Math.sin(8 * k), m.h + 0.2 * Math.sin(10 * k), m.r);
      const manda = (tipo, x) => { const e = new Event(tipo); Object.assign(e, x); window.dispatchEvent(e); };
      if (m.clase === 'ios') manda('deviceorientation', Object.assign({ webkitCompassHeading: m.valido ? Math.round(I.rumbo(E, m.modo, D) * 2) / 2 % 360 : 0, webkitCompassAccuracy: m.valido ? 12 : -1 }, I.angulos(E, m.cero)));
      if (m.clase === 'android' || m.clase === 'suelto') manda('deviceorientation', Object.assign({ absolute: false }, I.angulos(E, m.cero)));
      if (m.clase === 'android') manda('deviceorientationabsolute', Object.assign({ absolute: true }, I.angulos(E, -D)));
    }, 16);
    window.__poner = async (x, ms) => { const m = window.__movil, a = { A: m.A, h: m.h, r: m.r }, n = Math.max(1, Math.round((ms || 0) / 16)); for (let i = 1; i <= n; i++) { ['A', 'h', 'r'].forEach(k => { if (x[k] !== undefined) m[k] = a[k] + (x[k] - a[k]) * i / n; }); await espera(16); } };
  });
  await p.goto(APP, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(700);
  await p.evaluate(() => { const x = document.getElementById('v19-welcome-start'); if (x) x.click(); }); await p.waitForTimeout(500);
  return p;
}
const cielo = async p => { await p.evaluate(async () => {
  await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar();
  window.__abrir = async (clase, x) => { try { TG_CIELO.cerrarVista(); } catch (e) {} await window.__espera(80); Object.assign(window.__movil, { clase, encendido: true, valido: true, cero: 200, r: 0 }, x || {}); return TG_CIELO.vista(Object.assign({ sinGuia: true }, clase === 'ios' ? { evento: 'deviceorientation' } : {})); };
  window.__ve = () => { const v = document.getElementById('cielo-vista'), q = s => v.querySelector(s), a = q('.cv-aviso'); return { nombre: (q('.cv-nombre b') || q('.cv-nombre .cv-nombre-des') || {}).textContent || '', aviso: a.classList.contains('visto') ? a.textContent : '', rumbo: q('.cv-rumbo').textContent, chip: [...v.querySelectorAll('.cv-abajo button')].map(b => b.hidden ? '' : b.textContent).join('|'), norte: v.isConnected && TG_CIELO.sensores().clase, luz: +(+getComputedStyle(q('.cv-lienzo')).opacity).toFixed(2) }; };
}); return p; };

(async () => {
  if (SOLO_NODE) { console.log(bien + ' bien, ' + malos + ' mal'); process.exit(malos ? 1 : 0); }
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-proxy-server', '--no-sandbox'] });
  console.log('\n4. «Apunte al cielo»');
  /* una noche con de todo: 26-12-2026, 21:30 en Canarias */
  const NOCHE = Date.parse('2026-12-26T21:30:00Z');
  const p = await cielo(await abrir(b, { fecha: NOCHE }));
  /* las estrellas con nombre propio más brillantes, entre 12 y 68 grados de altura */
  const est = D.estrellas.filter(e => e.n && e.m < 1.7).map(e => Object.assign({ n: e.n, h_: e.h }, donde(e.ra, e.dec, NOCHE + 60000))).filter(e => e.h > 12 && e.h < 68).slice(0, 8);
  const nombres = await p.evaluate(L => L.map(n => TG_CIELO.catalogo().filter(x => x.k === 'est' && x.o.n === n).map(x => x.nombre)[0]), est.map(e => e.n));
  for (const [clase, extra, que] of [['ios', {}, 'un iPhone'], ['ios', { modo: 'camara' }, 'un iPhone que levantado da el rumbo de la cámara'], ['android', {}, 'un Android']]) {
    const r = [];
    await p.evaluate(async ({ clase, extra }) => { localStorage.removeItem('tgo_brujula_v1'); await window.__abrir(clase, Object.assign({ A: 0, h: -40, modo: 'arriba' }, extra)); await window.__espera(1500); }, { clase, extra });
    for (let i = 0; i < est.length; i++) {
      const v = await p.evaluate(async e => { await window.__poner({ A: window.__movil.A + ((e.A - window.__movil.A) % 360 + 540) % 360 - 180, h: e.h }, 500); await window.__espera(650); return window.__ve(); }, est[i]);
      r.push({ busca: nombres[i], dice: v.nombre, rumbo: v.rumbo, A: Math.round(est[i].A), h: Math.round(est[i].h), aviso: v.aviso.slice(0, 40) });
    }
    ok(r.length >= 6 && r.every(x => x.dice === x.busca), que + ': se apunta a ' + r.map(x => x.busca).join(', ') + ' (dónde están, calculado aquí) y el círculo las nombra', r.filter(x => x.dice !== x.busca));
    ok(r.every(x => { const m = x.rumbo.match(/^(\S+) (\d+)° ↑ (\d+)°$/); return m && Math.abs(dif(+m[2] - x.A)) <= 3 && Math.abs(+m[3] - x.h) <= 2; }), '   y arriba pone el rumbo y la altura: ' + r[0].rumbo, r.map(x => [x.rumbo, x.A, x.h]));
  }
  /* con prisa: se dice, y se arregla bajándolo */
  const prisa = await p.evaluate(async () => {
    localStorage.removeItem('tgo_brujula_v1');
    const out = {}; await window.__abrir('ios', { A: 100, h: 50, modo: 'arriba' }); await window.__espera(3600); out.antes = window.__ve();
    await window.__poner({ h: -40 }, 300); await window.__espera(900); out.abajo = window.__ve(); await window.__poner({ h: 50 }, 300); await window.__espera(900); out.despues = window.__ve();
    out.txt = tx('cieloNorteBaje'); return out;
  });
  ok(prisa.antes.aviso === prisa.txt && prisa.antes.luz <= 0.35 && prisa.despues.luz === 1 && prisa.antes.nombre === '' && prisa.despues.nombre !== '' && /⚠️/.test(prisa.antes.chip) && /^↑ \d+°$/.test(prisa.antes.rumbo) && prisa.abajo.aviso !== prisa.txt && prisa.despues.aviso !== prisa.txt && /^E 1?\d\d° ↑ 50°$|^E 9\d° ↑ (49|50|51)°$|^E 10\d° ↑ (49|50|51)°$/.test(prisa.despues.rumbo) && !/⚠️/.test(prisa.despues.chip),
     'abierto con el móvil ya levantado: «' + prisa.txt + '», con el cielo apagado, sin dar un rumbo ni nombrar un astro que no se sabe; se baja, se vuelve a levantar, el cielo se enciende y el aviso se va (' + prisa.despues.rumbo + ')', prisa);
  /* las letras del horizonte (N, NE, E…): solo cuando se sabe donde van */
  const letras = await p.evaluate(async () => {
    localStorage.removeItem('tgo_brujula_v1'); const C = CanvasRenderingContext2D.prototype, f0 = C.fillText, R = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'].map(x => tx('cieloRumbo' + x)); let v = [];
    C.fillText = function (t) { if (R.includes(String(t))) v.push(t); return f0.apply(this, arguments); }; const mira = async () => { v = []; await window.__espera(400); return [...new Set(v)]; }, out = { R };
    await window.__abrir('ios', { A: 100, h: 12, modo: 'arriba' }); await window.__espera(3300); out.antes = await mira(); await window.__poner({ h: -40 }, 300); await window.__espera(900); await window.__poner({ h: 12 }, 300); await window.__espera(700); out.luego = await mira(); C.fillText = f0; return out;
  });
  ok(letras.R.every(x => x && !/^cielo/.test(x)) && !letras.antes.length && letras.luego.includes('E'), 'sin norte, el horizonte va sin letras; con él, las suyas (' + letras.luego.join(', ') + ')', letras);
  const vuelta = await p.evaluate(async () => {
    localStorage.removeItem('tgo_brujula_v1'); const out = {}, oculta = async si => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => si }); document.dispatchEvent(new Event('visibilitychange')); };
    await window.__abrir('ios', { A: 100, h: -40, modo: 'arriba' }); await window.__espera(1700); await window.__poner({ h: 50 }, 200); await window.__espera(500); out.antes = window.__ve();
    await oculta(true); window.__movil.encendido = false; await window.__espera(300); localStorage.removeItem('tgo_brujula_v1'); Object.assign(window.__movil, { cero: 331, encendido: true }); await oculta(false); delete document.hidden;
    await window.__espera(2600); out.luego = window.__ve(); await window.__poner({ h: -40 }, 300); await window.__espera(900); await window.__poner({ h: 50 }, 300); await window.__espera(900); out.fin = window.__ve(); out.txt = tx('cieloNorteBaje');
    /* y si se movía el cielo con el dedo, se sigue con el dedo */
    document.querySelector('#cielo-vista [data-modo="sensores"], #cielo-vista .cv-abajo .cv-chip:nth-child(2)').click(); await window.__espera(200); out.dedo0 = window.__ve().chip; await oculta(true); await window.__espera(200); await oculta(false); delete document.hidden; await window.__espera(500); out.dedo = window.__ve().chip; return out;
  });
  ok(/✋/.test(vuelta.dedo0) && /✋/.test(vuelta.dedo), 'y si se estaba moviendo el cielo con el dedo, al volver sigue así', vuelta);
  { const da = x => { const m = x.rumbo.match(/ (\d+)° ↑/); return m ? dif(+m[1] - 100) : null; }; ok(Math.abs(da(vuelta.antes)) <= 3 && vuelta.luego.aviso === vuelta.txt && da(vuelta.luego) === null && vuelta.luego.nombre === '' && Math.abs(da(vuelta.fin)) <= 3 && vuelta.fin.aviso !== vuelta.txt, 'se va a otra app y vuelve, con el móvil arriba: no da el rumbo de antes, pide bajarlo, y queda en su sitio (' + vuelta.fin.rumbo + ')', vuelta); }
  const mala = await p.evaluate(async () => { const out = {}; await window.__abrir('ios', { A: 100, h: -40, valido: false }); await window.__espera(3600); out.antes = window.__ve(); window.__movil.valido = true; await window.__espera(1700); out.despues = window.__ve(); out.txt = tx('cieloCalibraBrujula'); return out; });
  ok(mala.antes.aviso === mala.txt && mala.antes.luz <= 0.35 && mala.despues.luz === 1 && mala.despues.aviso !== mala.txt && /°.*↓/.test(mala.despues.rumbo), 'si iOS dice que su brújula no vale, se pide el ocho en el aire; cuando vale, el aviso se va', mala);

  /* el dedo */
  const dedo = await p.evaluate(async () => {
    localStorage.setItem('tgo_cielo_ajuste', '43'); localStorage.removeItem('tgo_cielo_giro');
    const out = {}; await window.__abrir('android', { A: 100, h: 40 }); await window.__espera(500);
    const cv = document.querySelector('#cielo-vista .cv-lienzo'), ev = (t, x, y, id) => cv.dispatchEvent(new PointerEvent(t, { pointerId: id || 7, clientX: x, clientY: y, bubbles: true, pointerType: 'touch' }));
    out.viejo = TG_CIELO.ajuste(); out.claveVieja = localStorage.getItem('tgo_cielo_ajuste');
    for (let i = 0; i < 40; i++) { ev('pointerdown', 200, 300); ev('pointermove', 203, 301); ev('pointermove', 207, 302); ev('pointerup', 207, 302); }
    out.toques = TG_CIELO.ajuste(); out.guardadoToques = localStorage.getItem('tgo_cielo_giro');
    const hj = document.querySelector('.cv-hoja'); if (hj && !hj.hidden) hj.querySelector('button').click();
    ev('pointerdown', 120, 300); for (let x = 125; x <= 220; x += 5) ev('pointermove', x, 300); ev('pointerup', 220, 300); await window.__espera(400);
    out.arrastre = TG_CIELO.ajuste(); out.guardado = JSON.parse(localStorage.getItem('tgo_cielo_giro')); out.chip = window.__ve().chip;
    /* dos dedos y se levanta uno: el otro no gira nada */
    ev('pointerdown', 100, 300, 1); ev('pointerdown', 250, 300, 2); ev('pointermove', 90, 300, 1); ev('pointerup', 90, 300, 1); ev('pointermove', 258, 300, 2); ev('pointerup', 258, 300, 2);
    out.pinza = TG_CIELO.ajuste();
    await window.__abrir('android', {}); await window.__espera(400); out.otraVez = TG_CIELO.ajuste();
    localStorage.setItem('tgo_cielo_giro', JSON.stringify({ g: 43, t: Date.now() - 3700000 })); await window.__abrir('android', {}); await window.__espera(400); out.mañana = TG_CIELO.ajuste(); out.queda = localStorage.getItem('tgo_cielo_giro');
    localStorage.setItem('tgo_cielo_giro', JSON.stringify({ g: 20, t: Date.now() - 60000 })); await window.__abrir('android', {}); await window.__espera(400);
    [...document.querySelectorAll('#cielo-vista .cv-abajo button')].find(b => /^↺/.test(b.textContent)).click(); await window.__espera(200); out.quitado = TG_CIELO.ajuste(); out.quitadoG = localStorage.getItem('tgo_cielo_giro');
    return out;
  });
  ok(dedo.viejo === 0 && dedo.claveVieja === null, 'un ajuste guardado antes de esta nota (43 grados, de sabe cuándo) ya no tuerce el cielo, y se borra', dedo);
  ok(dedo.toques === 0 && dedo.guardadoToques === null, 'cuarenta toques que tiemblan 7 píxeles no mueven el norte (antes, cada uno lo corría un grado y se quedaba)', dedo.toques);
  ok(Math.abs(dedo.arrastre) > 8 && Math.abs(dedo.arrastre) < 30 && Math.abs(dedo.guardado.g - dedo.arrastre) < 0.06 && /↺/.test(dedo.chip) && dedo.pinza === dedo.arrastre, 'arrastrar 100 píxeles sí (' + dedo.arrastre.toFixed(1) + ' grados), se guarda con su hora y sale «↺»; y al soltar un dedo de la pinza no se mueve', dedo);
  ok(Math.abs(dedo.otraVez - dedo.arrastre) < 0.06 && dedo.mañana === 0 && dedo.queda === null && dedo.quitado === 0 && dedo.quitadoG === null, 'el ajuste vale al volver a abrir, y a la hora ya no: corrige una brújula aquí y ahora, no mañana en otro sitio. «↺» lo quita', dedo);

  /* un móvil sin brújula */
  const suelto = await p.evaluate(async () => {
    localStorage.removeItem('tgo_cielo_giro');
    const out = {}, V = await window.__abrir('suelto', { A: 10, h: 40, cero: 77 }); await window.__espera(1900); out.antes = window.__ve();
    out.az0 = window.__M.az(V.V.base.f); await window.__poner({ A: 50 }, 400); await window.__espera(400); out.az1 = window.__M.az(V.V.base.f); out.txt = tx('cieloNorteSuelto'); return out;
  });
  ok(suelto.antes.aviso === suelto.txt && suelto.antes.luz === 1 && suelto.antes.norte === 'suelta' && Math.abs(dif(suelto.az1 - suelto.az0) - 40) < 2, 'un Android sin brújula: el cielo se mueve con el móvil (40 grados, 40 grados) y se dice que el norte hay que dárselo', suelto);
  const astro = await p.evaluate(async () => {
    const V = await window.__abrir('suelto', { A: 10, h: -40, cero: 77 }); await window.__espera(1700);
    [...document.querySelectorAll('#cielo-vista .cv-abajo button')].find(b => /🎯/.test(b.textContent)).click(); await window.__espera(200);
    const s = V.comprobando, txt = document.querySelector('.cv-comprobar').textContent; return { planeta: s && s.planeta, est: s && s.est ? [s.est[0], s.est[1]] : null, txt };
  });
  /* dónde está: la estrella, con la cuenta de aquí; un planeta o la Luna, con la del motor (la de aquí no los tiene) */
  const sitio = astro.est ? donde(astro.est[0], astro.est[1], NOCHE + 90000) : await p.evaluate(pl => { const A = Astronomy, o = new A.Observer(28.3009, -16.5098, 2390), t = A.MakeTime(new Date()), q = A.Equator(A.Body[pl], t, o, true, true), h = A.Horizon(t, o, q.ra, q.dec, 'normal'); return { A: h.azimuth, h: h.altitude }; }, astro.planeta);
  const ya = await p.evaluate(async q => { await window.__poner({ A: q.A, h: q.h }, 500); await window.__espera(700); const y = document.querySelector('.cv-comprobar-ya'); y.click(); await window.__espera(700); const v = window.__ve(); await window.__poner({ A: q.A + 60, h: q.h }, 500); await window.__espera(700); v.luego = window.__ve().rumbo; v.guarda = localStorage.getItem('tgo_cielo_giro'); return v; }, sitio);
  { const m = (ya.luego || '').match(/ (\d+)°/); ok(m && Math.abs(dif(+m[1] - sitio.A - 60)) < 4 && !/⚠️/.test(ya.chip) && ya.guarda === null, '   y con 🎯 y un astro (' + (astro.planeta || 'una estrella') + ', a ' + Math.round(sitio.h) + ' grados) queda puesto: ' + ya.luego + ' donde son ' + Math.round((sitio.A + 60) % 360), { astro, sitio, ya }); }
  /* comprobar: un iPhone con la brújula 35 grados desviada */
  const torcida = await p.evaluate(async () => { localStorage.removeItem('tgo_cielo_giro'); const V = await window.__abrir('ios', { A: 10, h: -40, modo: 'camara' }); const f = window.__M.rumbo; window.__M.rumbo = (E, m, d) => (f(E, m, d) + 35) % 360; await window.__espera(1700); [...document.querySelectorAll('#cielo-vista .cv-abajo button')].find(b => /🎯/.test(b.textContent)).click(); await window.__espera(200); const s = V.comprobando; window.__f = f; return { planeta: s && s.planeta, est: s && s.est ? [s.est[0], s.est[1]] : null }; });
  const sitio2 = torcida.est ? donde(torcida.est[0], torcida.est[1], NOCHE + 100000) : await p.evaluate(pl => { const A = Astronomy, o = new A.Observer(28.3009, -16.5098, 2390), t = A.MakeTime(new Date()), q = A.Equator(A.Body[pl], t, o, true, true), h = A.Horizon(t, o, q.ra, q.dec, 'normal'); return { A: h.azimuth, h: h.altitude }; }, torcida.planeta);
  const der = await p.evaluate(async q => { await window.__poner({ A: q.A, h: q.h }, 600); await window.__espera(700); document.querySelector('.cv-comprobar-ya').click(); await window.__espera(500); const v = window.__ve(); await window.__poner({ A: q.A - 70, h: -40 }, 500); await window.__espera(1500); v.luego = window.__ve().rumbo; v.g = TG_CIELO.ajuste(); window.__M.rumbo = window.__f; return v; }, sitio2);
  { const m = (der.luego || '').match(/ (\d+)°/); ok(m && Math.abs(dif(+m[1] - sitio2.A + 70)) < 4 && Math.abs(der.g + 35) < 4 && /35|34|36/.test(der.aviso), 'una brújula 35 grados desviada, comprobada con un astro: «' + der.aviso + '». Y se queda bien aunque se baje el móvil', { torcida, sitio2, der }); }

  /* a mediodía en junio el Sol está casi en el cenit: con eso no se mide un rumbo */
  const j = await cielo(await abrir(b, { fecha: Date.parse('2027-06-21T13:05:00Z') }));
  const alto = await j.evaluate(async () => { await window.__abrir('android', { A: 100, h: 40 }); await window.__espera(500); [...document.querySelectorAll('#cielo-vista .cv-abajo button')].find(b => /🎯/.test(b.textContent)).click(); await window.__espera(300); return { v: window.__ve(), txt: tx('cieloComprobarAlto'), abierto: !document.querySelector('.cv-comprobar').hidden }; });
  ok(alto.v.aviso === alto.txt && !alto.abierto, 'el 21 de junio a mediodía, con el Sol a 85 grados: «' + alto.txt + '»', alto);
  ok(!j.errores.length, 'sin errores de página', j.errores);

  /* en los once idiomas y en un móvil estrecho, los avisos caben y no tapan el círculo */
  const s = await cielo(await abrir(b, { ancho: 320, alto: 568, fecha: NOCHE })), malI = [];
  await s.evaluate(async () => { await window.__abrir('android', { A: 100, h: 40 }); await window.__espera(400); });
  for (const l of IDI) {
    const r = await s.evaluate(async l => {
      setLang(l); await window.__espera(60); const a = document.querySelector('#cielo-vista .cv-aviso'), out = [];
      for (const k of ['NorteBaje', 'NorteSuelto', 'ComprobarAlto', 'CalibraBrujula']) { a.textContent = tx('cielo' + k); a.classList.add('visto'); const q = a.getBoundingClientRect(), m = document.querySelector('.cv-mira').getBoundingClientRect(); out.push([k, a.textContent.length, a.scrollWidth <= a.clientWidth + 1, q.bottom < m.top - 4 && q.left >= 0 && q.right <= innerWidth]); }
      const t = document.querySelector('.cv-titulo'); return { out, tit: t.getBoundingClientRect().height < 44 };
    }, l);
    r.out.forEach(x => { if (!x[1] || !x[2] || !x[3]) malI.push(l + ' ' + x.join(' ')); }); if (!r.tit) malI.push(l + ' título');
  }
  ok(!malI.length, 'en los ' + IDI.length + ' idiomas y a 320 píxeles, los avisos caben enteros por encima del círculo', malI);
  ok(!p.errores.length && !s.errores.length, 'sin errores de página', p.errores.concat(s.errores));

  console.log('\n5. «¿Qué estoy viendo?»');
  const z = await abrir(b, {});
  const hz = await z.evaluate(async () => {
    const out = {}; await window.TG_HORIZONTE_CARGAR(); const H = TG_HORIZONTE, P = H._prueba, ve = () => ({ rumbo: document.querySelector('#hz-vista .hz-chips-fila .hz-chip:last-child').textContent, aviso: document.querySelector('.hz-aviso').classList.contains('visto') ? document.querySelector('.hz-aviso').textContent : '', lee: P.vista().lect.hidden ? '' : P.vista().lectN.textContent, flecha: !P.vista().objEl.hidden, visto: P.vista().objVisto, luz: +(+getComputedStyle(P.vista().cv).opacity).toFixed(2) });
    localStorage.removeItem('tgo_brujula_v1');
    /* desde el Pico del Inglés, con nombres por todos lados (el hueco más grande, de 45 grados, y la vista abarca 60). Sin norte, de pie, la vista
       mira a un lado o al contrario según tiemble la mano, y desde el mirador de Humboldt, el de antes, hacia el norte y el este no hay ninguno: aunque
       se girara a los cuatro lados, a veces no tocaba nada que buscar, y salía en rojo sin haber nada mal (27-12-2026) */
    const abrir = async (clase, x, ev) => { if (H.abierto()) { H.cerrar(); await window.__espera(700); } Object.assign(window.__movil, { clase, encendido: true, valido: true, r: 0, cero: 200, modo: 'arriba' }, x); H.abrir(Object.assign({ desde: 'mirador-pico-ingles' }, ev ? { evento: ev } : {})); };
    const d = places.filter(p => p.category === 'mirador')[0]; out.mirador = d && d.id;
    await abrir('ios', { A: 200, h: 0 }, 'deviceorientation'); await window.__espera(2600); out.antes = ve();
    /* se busca justo lo que cae en la mira y, después, algo que cae detrás: sin norte, ni «¡Ahí está!» ni flecha */
    { const V = P.vista(), medio = V.V.W / 2, q = V.dibujados.slice().sort((a, b) => Math.abs(a.x - medio) - Math.abs(b.x - medio))[0]; out.hay = V.dibujados.length;
      if (q) { V.V.fov = 60; V.obj = q.r; V.objVisto = false; await window.__espera(500); out.enMira = ve(); }
      const az = Math.atan2(V.V.base.f[0], V.V.base.f[1]) * 180 / Math.PI, lejos = V.R.vistos.slice().sort((a, b) => Math.cos((a.az - az) * Math.PI / 180) - Math.cos((b.az - az) * Math.PI / 180))[0];
      V.obj = lejos; V.objVisto = false; await window.__espera(500); out.detras = ve(); out.lejos = lejos.t; }
    await window.__poner({ h: -45, A: 200 }, 300); await window.__espera(900); await window.__poner({ h: 0 }, 300); await window.__espera(900); out.despues = ve();
    out.baje = H.filas.hzNorteBaje.es; out.suelto = H.filas.hzNorteSuelto.es;
    const oculta = si => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => si }); document.dispatchEvent(new Event('visibilitychange')); };
    oculta(true); window.__movil.encendido = false; await window.__espera(300); localStorage.removeItem('tgo_brujula_v1'); Object.assign(window.__movil, { cero: 331, encendido: true }); oculta(false); delete document.hidden; await window.__espera(2600); out.volver = ve();
    await window.__poner({ h: -45 }, 300); await window.__espera(900); await window.__poner({ h: 0 }, 300); await window.__espera(900); out.volverFin = ve();
    await abrir('suelto', { A: 200, h: 0, cero: 33 }); await window.__espera(2300); out.sin = ve();
    const V = P.vista(), cv = V.cv, e = (t, x) => cv.dispatchEvent(new PointerEvent(t, { pointerId: 5, clientX: x, clientY: 300, bubbles: true, pointerType: 'touch' }));
    e('pointerdown', 200); e('pointermove', 206); e('pointerup', 206); out.toque = V.ajuste; e('pointerdown', 100); for (let x = 105; x <= 300; x += 5) e('pointermove', x); e('pointerup', 300); await window.__espera(600); out.arrastre = V.ajuste; out.puesto = ve();
    await abrir('android', { A: 200, h: 0 }); await window.__espera(1500); out.android = ve();
    H.cerrar(); await window.__espera(600); return out;
  });
  const cerca = (t, A) => { const m = String(t).match(/(\d+)°/); return !!m && Math.abs(dif(+m[1] - A)) <= 3; };
  ok(hz.antes.aviso === hz.baje && hz.antes.rumbo === '⚠️' && cerca(hz.despues.rumbo, 200) && hz.despues.aviso !== hz.baje, 'un iPhone abierto ya de pie: avisa y no da un rumbo; al bajarlo y volver a levantarlo, ' + hz.despues.rumbo, hz);
  ok(hz.hay && !hz.antes.lee && hz.antes.luz <= 0.35 && hz.enMira && !hz.enMira.visto && !hz.enMira.flecha && !hz.detras.flecha && !hz.detras.visto && hz.despues.lee && hz.despues.luz === 1 && (hz.despues.flecha || hz.despues.visto),
     '   mientras tanto, apagado, sin decir qué monte se tiene delante, sin flecha y sin «¡Ahí está!»; con norte, «' + hz.despues.lee + '» y la flecha hacia ' + hz.lejos, hz);
  ok(hz.volver.aviso === hz.baje && hz.volver.rumbo === '⚠️' && cerca(hz.volverFin.rumbo, 200), 'y al volver de otra app, lo mismo: avisa, y al bajarlo, ' + hz.volverFin.rumbo, hz);
  ok(hz.sin.aviso === hz.suelto && hz.sin.luz === 1 && !hz.sin.lee && hz.puesto.lee && hz.toque === 0 && Math.abs(hz.arrastre) > 10 && hz.puesto.aviso !== hz.suelto && hz.puesto.rumbo !== '⚠️', 'sin brújula: lo dice, con los nombres a la vista para cuadrarlos; un toque no lo mueve y arrastrando queda puesto', hz);
  ok(cerca(hz.android.rumbo, 200), 'un Android, de primeras: ' + hz.android.rumbo, hz.android);
  ok(!z.errores.length, 'sin errores de página', z.errores);

  await b.close();
  console.log('\nprobar_brujula: ' + bien + ' bien, ' + malos + ' mal');
  process.exit(malos ? 1 : 0);
})().catch(e => { console.error('ROTO:', e && e.stack || e); process.exit(2); });
