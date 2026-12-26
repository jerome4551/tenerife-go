#!/usr/bin/env node
/* probar_cielo_pintura.js — lo que la carta del cielo pinta, en su sitio (nota 166).
 *
 * Dos cosas que se veian mal y que ningun control miraba:
 *
 *   · LA VIA LACTEA. Sus contornos (d3-celestial) se rellenaban uno a uno en la pantalla. Los dos bordes de la banda, que
 *     dan la vuelta al cielo, aclaraban media esfera -la de fuera- y dejaban una franja oscura a cada lado de la Via
 *     Lactea; y sus huecos, la Gran Grieta, salian mas claros en vez de mas oscuros. Aqui se calcula aparte, para unos
 *     miles de direcciones, en cuantos niveles esta cada una -con arcos de circulo maximo desde el polo galactico, no con
 *     la rejilla de la app- y se compara con lo que aclara la carta en ese pixel.
 *   · EL SUELO. Iba en la imagen de diez en diez pixeles del color del cielo, y de dia su borde salia en escalones por
 *     encima y por debajo de la raya del horizonte. Aqui se busca, columna a columna, donde acaba el cielo.
 *
 *     node tools/probar_cielo_pintura.js 8766
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const PUERTO = Number(process.argv[2] || 8766), RAIZ = path.join(__dirname, '..');
let bien = 0, mal = 0;
const ok = (si, que, dato) => { if (si) { bien++; console.log('  OK  ' + que); } else { mal++; console.log('  MAL ' + que + (dato ? '   -> ' + dato : '')); } };
const RAD = Math.PI / 180;

/* ── en cuantos niveles de la Via Lactea esta una direccion: cruces del arco que va del polo sur galactico a ella ── */
const uni = (ra, de) => [Math.cos(de * RAD) * Math.cos(ra * RAD), Math.cos(de * RAD) * Math.sin(ra * RAD), Math.sin(de * RAD)];
const pto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cru = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const D = JSON.parse(fs.readFileSync(path.join(RAIZ, 'datos', 'cielo.json'), 'utf8'));
const ANILLOS = D.via.map(x => ({ nivel: x[0], v: x[1].map(p => uni(p[0], p[1])) }));
const NORTE = uni(192.85948, 27.12825), POLO = NORTE.map(x => -x);          // los polos de la galaxia (J2000), fuera de la Via Lactea
/* una direccion a b grados del plano de la galaxia, en cualquier longitud: los puntos de dentro de la banda, que al azar por todo el cielo salen pocos */
const ESTE = cru(NORTE, uni(266.405, -28.936)), CENTRO = cru(ESTE, NORTE);
function galactica(l, b) { const v = [0, 1, 2].map(i => Math.cos(b * RAD) * (Math.cos(l * RAD) * CENTRO[i] + Math.sin(l * RAD) * ESTE[i]) + Math.sin(b * RAD) * NORTE[i]), n = Math.hypot(...v); return [Math.atan2(v[1], v[0]) / RAD, Math.asin(v[2] / n) / RAD]; }
/* dos arcos de menos de 180 grados se cortan si cada uno separa los extremos del otro, y del mismo lado de la esfera */
function cruza(a, b, c, d) {
  const n = cru(a, b), m = cru(c, d), c1 = pto(n, c), d1 = pto(n, d), a1 = pto(m, a), b1 = pto(m, b);
  return c1 * d1 < 0 && a1 * b1 < 0 && pto(cru(n, m), [a[0] + b[0], a[1] + b[1], a[2] + b[2]]) * pto(cru(n, m), [c[0] + d[0], c[1] + d[1], c[2] + d[2]]) > 0;
}
/* cuantos niveles, y a cuantos grados esta el borde mas cercano (al vertice o al medio de un tramo) */
function niveles(v) {
  const c = [0, 0, 0, 0]; let cerca = -1;
  ANILLOS.forEach(A => { for (let i = 0; i < A.v.length; i++) { const p = A.v[i], q = A.v[(i + 1) % A.v.length]; if (cruza(POLO, v, p, q)) c[A.nivel]++;
    for (let t = 0; t <= 1; t += 0.25) { const x = [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1]), p[2] + t * (q[2] - p[2])], l = Math.hypot(...x), k = pto(x, v) / l; if (k > cerca) cerca = k; } } });
  return { n: c.slice(1).filter(x => x % 2).length, borde: Math.acos(Math.min(1, cerca)) / RAD };
}

(async () => {
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-proxy-server', '--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, r => r.abort());
  const p = await ctx.newPage(), err = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); } catch (e) {} });
  await p.goto('http://127.0.0.1:' + PUERTO + '/index.html', { waitUntil: 'load' });
  await p.evaluate(async () => { await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar(); });

  console.log('\n1. La Vía Láctea');
  /* tres cielos sin Luna: el de verano, con el centro de la galaxia; el de otoño, con Cisne; y el de invierno, con Orion */
  let azar = 20261226; const R = () => (azar = (azar * 16807) % 2147483647) / 2147483647;
  const CIELOS = [['5 de julio de 2027, 01:00, al sur', '2027-07-05T00:00:00Z', 180, 40], ['6 de octubre de 2026, 23:00, arriba', '2026-10-06T22:00:00Z', 300, 65], ['9 de enero de 2027, 23:00, al sur', '2027-01-09T23:00:00Z', 170, 55]];
  const suma = [0, 1, 2, 3].map(() => []);
  for (const [que, iso, az, alt] of CIELOS) {
    const dirs = []; for (let i = 0; i < 1600; i++) dirs.push([R() * 360, Math.asin(2 * R() - 1) / RAD]); for (let i = 0; i < 4200; i++) dirs.push(galactica(R() * 360, 34 * R() - 17));
    const r = await p.evaluate(([iso, az, alt, dirs]) => {
      const cv = document.createElement('canvas'); cv.width = 780; cv.height = 1100; const vista = { dpr: 2, az, alt, fov: 100, nombres: false, lineas: false, profundo: false }, m = TG_CIELO.estado.datos.viaMapa;
      /* la misma carta con la Via Lactea y sin ella: la diferencia es lo que aclara */
      const L = TG_CIELO.lienzo(cv, new Date(iso), vista), con = cv.getContext('2d').getImageData(0, 0, 780, 1100).data, copia = m.slice(); m.fill(0);
      TG_CIELO.lienzo(cv, new Date(iso), vista); const sin = cv.getContext('2d').getImageData(0, 0, 780, 1100).data; m.set(copia);
      return { fuerza: L.fuerza, v: dirs.map(d => { const a = L.astro(d[0], d[1]); if (!a.p || a.alt < 8) return null; const x = Math.round(a.p[0]), y = Math.round(a.p[1]); if (x < 2 || y < 2 || x > 777 || y > 1097) return null; const k = (y * 780 + x) * 4; return con[k + 2] - sin[k + 2]; }) };
    }, [iso, az, alt, dirs]);
    const N = [0, 1, 2, 3].map(() => []), fuera = [];
    r.v.forEach((x, i) => { if (x === null) return; const n = niveles(uni(dirs[i][0], dirs[i][1])); if (n.borde > 0.8) suma[n.n].push(x / r.fuerza); if (n.borde < 2.5) return; N[n.n].push(x / r.fuerza); if (!n.n && Math.abs(x) > 1) fuera.push(dirs[i].map(z => z.toFixed(1)).join(',') + ': ' + x); });
    ok(r.fuerza > 0.9 && N[0].length > 200 && !fuera.length, que + ': fuera de la Vía Láctea, ni un nivel de más en ' + N[0].length + ' puntos (antes, media esfera aclarada)', fuera.length + ' · ' + fuera.slice(0, 4).join(' · ') + ' fuerza ' + r.fuerza);
    ok(N[1].length > 25 && N[1].every(x => x > 8), '   y dentro, los ' + N[1].concat(N[2], N[3]).length + ' puntos más claros que el cielo (desde ' + Math.min(...N[1]).toFixed(0) + ' niveles de 255)', JSON.stringify([N[1].length, Math.min(...N[1])]));
  }
  const media = a => a.reduce((x, y) => x + y, 0) / a.length, M = suma.map(a => a.length ? media(a) : NaN);
  ok(M[1] > 15 && M[2] > M[1] + 10 && M[3] > M[2] + 10, 'cuantos más niveles, más clara: ' + M.map(x => x.toFixed(0)).join(' < '), JSON.stringify(suma.map(a => a.length)));
  /* los sitios que conoce cualquiera que la haya mirado: las nubes de Sagitario (M24), del Escudo y de Cisne; y lejos de ella, la Corona Boreal */
  const sitios = await p.evaluate(() => {
    const cv = document.createElement('canvas'); cv.width = 1000; cv.height = 1400; const v = { dpr: 2, az: 180, alt: 60, fov: 120, nombres: false, lineas: false, profundo: false }, t = new Date('2027-07-06T01:30:00Z'), m = TG_CIELO.estado.datos.viaMapa;
    const L = TG_CIELO.lienzo(cv, t, v), g = cv.getContext('2d'), con = g.getImageData(0, 0, 1000, 1400).data, copia = m.slice(); m.fill(0); TG_CIELO.lienzo(cv, t, v); const sin = g.getImageData(0, 0, 1000, 1400).data; m.set(copia);
    const de = (ra, dec) => { const a = L.astro(ra, dec), k = (Math.round(a.p[1]) * 1000 + Math.round(a.p[0])) * 4; return con[k + 2] - sin[k + 2]; };
    return { sagitario: de(274.2, -18.5), escudo: de(281.5, -6.5), cisne: de(301, 36), corona: de(238, 28) };
  });
  ok(sitios.sagitario > 45 && sitios.cisne > 45 && sitios.escudo > 45 && sitios.corona === 0, 'las nubes de Sagitario, del Escudo y de Cisne, claras; en la Corona Boreal, nada', JSON.stringify(sitios));

  console.log('\n2. El suelo, hasta la raya del horizonte');
  const VISTAS = [['de frente', { az: 180, alt: 5, fov: 70 }], ['mirando alto', { az: 235, alt: 28, fov: 110 }], ['mirando abajo', { az: 90, alt: -25, fov: 70 }], ['cerca', { az: 300, alt: 2, fov: 25 }],
    ['ladeado treinta grados', { az: 180, alt: 5, fov: 70, giro: 30 }], ['todo el cielo', { az: 180, cenital: true, fov: 200 }]];
  for (const [luz, iso] of [['de día', '2026-12-26T13:00:00Z'], ['al anochecer', '2026-12-26T18:40:00Z']]) for (const [que, vista] of VISTAS) {
    const r = await p.evaluate(([iso, vista]) => {
      const cv = document.createElement('canvas'), W = 780, H = 1100; cv.width = W; cv.height = H; const v = Object.assign({ dpr: 2, nombres: false, lineas: false, profundo: false, suelo: 0.93 }, vista);
      if (v.giro) { const R = Math.PI / 180, al = v.alt * R, a = v.az * R, f = [Math.cos(al) * Math.sin(a), Math.cos(al) * Math.cos(a), Math.sin(al)], r0 = [Math.cos(a), -Math.sin(a), 0], u0 = [r0[1] * f[2] - r0[2] * f[1], r0[2] * f[0] - r0[0] * f[2], r0[0] * f[1] - r0[1] * f[0]], c = Math.cos(v.giro * R), s = Math.sin(v.giro * R);
        v.base = { f, r: r0.map((x, i) => c * x + s * u0[i]), u: u0.map((x, i) => c * x - s * r0[i]) }; }
      const L = TG_CIELO.lienzo(cv, new Date(iso), v), d = cv.getContext('2d').getImageData(0, 0, W, H).data, luz = (x, y) => { const k = (Math.round(y) * W + Math.round(x)) * 4; return d[k] + d[k + 1] + d[k + 2]; };
      const mal = []; let n = 0, peor = 0;
      for (let az = 0; az < 360; az += 0.37) {
        const q = L.direccion(az, 0), a = L.direccion(az, 0.5); if (!q || !a) continue;
        const l = Math.hypot(a[0] - q[0], a[1] - q[1]); if (l < 0.5) continue; const n0 = [(a[0] - q[0]) / l, (a[1] - q[1]) / l];          // hacia el cielo
        const en = s => [q[0] + n0[0] * s, q[1] + n0[1] * s], dentro = z => z[0] > 1 && z[1] > 1 && z[0] < W - 2 && z[1] < H - 2; if (!dentro(en(16)) || !dentro(en(-16))) continue;
        const cielo = luz(...en(14)), suelo = luz(...en(-14)); if (cielo - suelo < 60) continue; n++;
        /* por donde pasa la mitad: desde el cielo hacia abajo */
        let s = 14; while (s > -14 && luz(...en(s)) > (cielo + suelo) / 2) s -= 0.5;
        if (Math.abs(s) > Math.abs(peor)) peor = s; if (Math.abs(s) > 3) mal.push(az.toFixed(0) + '°: ' + s);
      }
      return { n, peor, mal: mal.length, algo: mal.slice(0, 4) };
    }, [iso, vista]);
    if (luz === 'al anochecer' && r.n < 40) continue;       // donde ya no hay contraste no hay borde que medir
    ok(r.n >= 40 && !r.mal, luz + ', ' + que + ': el suelo acaba en la raya (' + r.n + ' sitios, a ' + Math.abs(r.peor) + ' píxeles como mucho)', JSON.stringify(r));
  }
  ok(!err.length, 'sin errores de página', err.slice(0, 3).join(' · '));
  await b.close();
  console.log('\nprobar_cielo_pintura: ' + bien + ' bien, ' + mal + ' mal');
  process.exit(mal ? 1 : 0);
})().catch(e => { console.log('  MAL la prueba se ha parado: ' + String(e && e.message || e).split('\n')[0]); process.exit(1); });
