#!/usr/bin/env node
/* pase_ruta_casos.js — los casos de la logica de una ruta del «Pase de viaje», para que la app de iPhone
 * cuente las paradas igual que la web (1 de diciembre de 2026).
 *
 * La ruta con la pantalla apagada la lleva en la app un plugin nativo (app/ios/plantillas/nativo/
 * PaseRuta.swift) con su propia copia de la logica de modulos/pase.js (PaseRutaLogica.swift). Para
 * que las dos digan lo mismo, este fichero hace pasar a la de la web una lista de casos -posiciones,
 * «Estoy aquí», «Saltar», sin permiso de ubicacion- y apunta, paso a paso, lo que queda (la de la
 * pantalla, el sentido, la ultima contada, el final, cada parada) y lo que se diria. Eso es
 * tools/pase_ruta_casos.json, y con el:
 *   · tools/probar_pase.js comprueba que la web sigue dando exactamente eso (si alguien cambia la
 *     logica de la web, se pone en rojo: hay que cambiar tambien la de la app y volver a escribirlo);
 *   · tools/probar_pase_ruta/main.swift, en la maquina macOS del flujo «App Store», que la app da lo
 *     mismo, antes de compilarla.
 *
 *     python3 -m http.server 8766 &      (desde la raiz del repo)
 *     node tools/pase_ruta_casos.js 8766              lo coteja con tools/pase_ruta_casos.json
 *     node tools/pase_ruta_casos.js 8766 --escribir   lo vuelve a escribir
 *
 * Los casos: los de las rutas de verdad que ya prueba probar_pase.js (en los dos sentidos, empezando
 * por cualquier punta o por en medio, sin permiso de ubicacion), con las coordenadas de sus paradas en
 * la app, y unos «de laboratorio», con paradas inventadas en linea, para los bordes: el radio mas el
 * margen del GPS, el GPS grueso, la mas cercana de dos, «Saltar» hasta el final, lo que no hace nada.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const FICHERO = path.join(__dirname, 'pase_ruta_casos.json');
const M_POR_GRADO = 6371008.8 * Math.PI / 180;     /* un grado de latitud, con el radio de distGC() */

/* paso: {parada: k, acc} (la parada k de la ruta), {pos: [lat, lng, acc]}, {norte: [k, metros], acc}
   (a tantos metros al norte de la parada k), {aqui: 1}, {saltar: 1}, {sinPermiso: 1} */
const LABORATORIO = n => Array.from({ length: n }, (_, k) => [+(28.3 + k * 0.018).toFixed(6), -16.5]);   /* en linea, a unos 2 km */
const DEFINICIONES = [
  { nombre: 'Teno, de Santiago del Teide a Garachico: dos de largo, «Saltar» y la ultima', ruta: 'teno',
    pasos: [{ parada: 0 }, { parada: 3 }, { saltar: 1 }, { parada: 7 }] },
  { nombre: 'El Teide desde el sur: la primera posicion en Los Cristianos, Vilaflor primero y al reves', ruta: 'teide',
    pasos: [{ pos: [28.0506, -16.7166, 20] }, { parada: 5 }, { parada: 3 }, { parada: 1 }, { parada: 0 }] },
  { nombre: 'El norte empezado en el Puerto de la Cruz (la 5.ª), hacia el este', ruta: 'norte',
    pasos: [{ pos: [28.416, -16.5506, 15] }, { parada: 3 }, { parada: 0 }] },
  { nombre: 'Teno desde Icod: Garachico primero y al reves', ruta: 'teno',
    pasos: [{ pos: [28.3665, -16.7222, 15] }, { parada: 7 }, { parada: 0 }] },
  { nombre: 'El Teide sin permiso de ubicacion: «Saltar» hasta la otra punta, «Estoy aquí» y otra vez «Saltar»', ruta: 'teide',
    pasos: [{ sinPermiso: 1 }, { saltar: 1 }, { saltar: 1 }, { saltar: 1 }, { saltar: 1 }, { saltar: 1 }, { aqui: 1 }, { saltar: 1 }] },
  { nombre: 'Anaga con el GPS grueso: con mas de 200 m de margen no se cuenta nada, con 200 si', ruta: 'anaga',
    pasos: [{ parada: 0, acc: 250 }, { parada: 0, acc: 201 }, { parada: 0, acc: 200 }] },
  { nombre: 'Laboratorio: el radio mas el margen del GPS, que llega como mucho a 100 m', paradas: LABORATORIO(3),
    pasos: [{ norte: [0, -455], acc: 100 }, { norte: [0, -445], acc: 150 }, { norte: [1, 360], acc: 5 }, { norte: [1, 354], acc: 5 }] },
  { nombre: 'Laboratorio: de dos paradas dentro del radio, la mas cercana', paradas: [[28.3, -16.5], [28.3045, -16.5], [28.36, -16.5]],
    pasos: [{ norte: [0, 222], acc: 10 }, { norte: [1, 0], acc: 10 }] },
  /* (sin empates: una posicion a la misma distancia de las dos puntas la decidiria el ultimo decimal del
     seno de cada maquina, y la web y el iPhone podrian no coincidir) */
  { nombre: 'Laboratorio: empezada en medio, el sentido supuesto y luego el de verdad', paradas: [[28.3, -16.5], [28.318, -16.5], [28.33, -16.5], [28.354, -16.5], [28.372, -16.5]],
    pasos: [{ parada: 2 }, { parada: 1 }, { parada: 0 }] },
  { nombre: 'Laboratorio: empezada en medio, «Saltar» da la vuelta si por ahi no queda ninguna', paradas: LABORATORIO(4),
    pasos: [{ norte: [3, 3000], acc: 10 }, { parada: 1 }, { saltar: 1 }, { saltar: 1 }, { saltar: 1 }] },
  { nombre: 'Laboratorio: «Saltar» sin contar ninguna hasta pasar la ultima acaba la ruta; despues, nada', paradas: LABORATORIO(3),
    pasos: [{ sinPermiso: 1 }, { saltar: 1 }, { saltar: 1 }, { saltar: 1 }, { aqui: 1 }, { saltar: 1 }, { parada: 1 }] },
  { nombre: 'Laboratorio: «Estoy aquí» antes de la primera posicion no hace nada', paradas: LABORATORIO(3),
    pasos: [{ aqui: 1 }, { saltar: 1 }, { norte: [0, -5000], acc: 10 }, { aqui: 1 }, { parada: 2 }] }
];

/* en la pagina: los casos, con sus paradas y sus posiciones ya en coordenadas, por la logica de la web
   (S.marcha sin pantalla y sin voz: alPosMarcha, aquiMarcha, saltar, alErrorMarcha) */
function correrEnLaPagina(casos) {
  const T = TG_PASE._prueba, S = T.estado();
  const guardada = S.marcha;
  const salida = casos.map(caso => {
    const P = caso.paradas.map(([lat, lng]) => ({ lat, lng }));
    const M = S.marcha = T.nuevaMarcha({ id: 'caso' }, P);
    M.voz = false; M.tr = null;
    const tras = caso.pasos.map(paso => {
      const ult = M.ult, i = M.i;
      let dice = '';
      if (paso.pos) { T.alPosMarcha({ lat: paso.pos[0], lng: paso.pos[1], acc: paso.pos[2] }); if (M.ult !== ult) dice = 'llega ' + M.ult + ' sigue ' + M.i; }
      else if (paso.aqui) { T.aqui(); if (M.ult !== ult) dice = 'llega ' + M.ult + ' sigue ' + M.i; }
      else if (paso.saltar) { T.saltar(); if (M.i !== i) dice = 'salta sigue ' + M.i; }
      else if (paso.sinPermiso) T.alErrorMarcha({ code: 1 });
      return { i: M.i, dir: M.dir, seguro: M.seguro, ult: M.ult, fin: M.fin, est: M.est.map(x => x || ''), dice };
    });
    return Object.assign({}, caso, { tras });
  });
  S.marcha = guardada;
  return salida;
}

/* los casos escritos (con las paradas de la app) y pasados por la web */
async function trazar(p) {
  const rutas = await p.evaluate(() => {
    const o = {};
    TG_PASE._prueba.rutas.forEach(r => { o[r.id] = TG_PASE._prueba.paradasDe(r).map(x => [+x.lat, +x.lng]); });
    return o;
  });
  const casos = DEFINICIONES.map(d => {
    const paradas = d.paradas || rutas[d.ruta];
    if (!paradas || paradas.length < 2) throw new Error('sin paradas: ' + d.nombre);
    const pasos = d.pasos.map(x => {
      if (x.parada !== undefined) return { pos: [paradas[x.parada][0], paradas[x.parada][1], x.acc !== undefined ? x.acc : 15] };
      if (x.norte) { const q = paradas[x.norte[0]]; return { pos: [+(q[0] + x.norte[1] / M_POR_GRADO).toFixed(7), q[1], x.acc] }; }
      if (x.pos) return { pos: x.pos };
      if (x.aqui) return { aqui: true };
      if (x.saltar) return { saltar: true };
      if (x.sinPermiso) return { sinPermiso: true };
      throw new Error('paso desconocido en ' + d.nombre);
    });
    return { nombre: d.nombre, ruta: d.ruta || 'laboratorio', paradas, pasos };
  });
  const radio = await p.evaluate(() => TG_PASE._prueba.radio);
  const hechos = await p.evaluate(correrEnLaPagina, casos);
  return {
    nota: 'Generado por tools/pase_ruta_casos.js con la logica de la web (modulos/pase.js): no editar a mano. ' +
          'tools/probar_pase.js comprueba que la web da esto, y tools/probar_pase_ruta/main.swift que la app de iPhone ' +
          '(app/ios/plantillas/nativo/PaseRutaLogica.swift) da lo mismo. est: "" sin contar, "hecha", "saltada"; ' +
          'dice: "llega k sigue j" (j = -1: la ultima, fin de la ruta) o "salta sigue j".',
    radio, margenMaximo: 100, precisionMaxima: 200,
    casos: hechos
  };
}

/* lo de la web otra vez con los casos del fichero (sus paradas y sus pasos), contra lo que el fichero dice */
async function cotejar(p) {
  if (!fs.existsSync(FICHERO)) return { ok: false, detalle: 'no existe tools/pase_ruta_casos.json' };
  const f = JSON.parse(fs.readFileSync(FICHERO, 'utf8'));
  const radio = await p.evaluate(() => TG_PASE._prueba.radio);
  const otra = await p.evaluate(correrEnLaPagina, f.casos.map(c => ({ nombre: c.nombre, paradas: c.paradas, pasos: c.pasos })));
  const malos = [];
  f.casos.forEach((c, n) => c.tras.forEach((t, k) => { if (JSON.stringify(t) !== JSON.stringify(otra[n].tras[k])) malos.push(c.nombre + ', paso ' + (k + 1) + ': dice ' + JSON.stringify(t) + ', la web da ' + JSON.stringify(otra[n].tras[k])); }));
  const pasos = f.casos.reduce((s, c) => s + c.tras.length, 0);
  return { ok: !malos.length && f.radio === radio && f.casos.length >= 10, casos: f.casos.length, pasos, malos, radio: [f.radio, radio] };
}

module.exports = { trazar, cotejar, FICHERO };

if (require.main === module) {
  (async () => {
    let chromium;
    try { chromium = require('playwright').chromium; } catch (e) { chromium = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright').chromium; }
    const PUERTO = process.argv[2] || '8766', ESCRIBIR = process.argv.includes('--escribir');
    const b = await chromium.launch({ args: ['--no-proxy-server'] });
    const ctx = await b.newContext({ serviceWorkers: 'block' });
    const p = await ctx.newPage();
    const errores = []; p.on('pageerror', e => errores.push(e.message));
    await p.route('**/*', r => r.request().url().startsWith('http://127.0.0.1:' + PUERTO + '/') ? r.continue() : r.abort());
    await p.goto('http://127.0.0.1:' + PUERTO + '/index.html', { waitUntil: 'load' });
    await p.evaluate(() => TG_PASE_CARGAR());
    let mal = 0;
    if (ESCRIBIR) {
      const f = await trazar(p);
      fs.writeFileSync(FICHERO, JSON.stringify(f, null, 1) + '\n');
      console.log('escrito ' + path.relative(process.cwd(), FICHERO) + ': ' + f.casos.length + ' casos, ' + f.casos.reduce((s, c) => s + c.pasos.length, 0) + ' pasos');
      /* y lo escrito tiene que ser lo mismo que salga ahora otra vez */
      const otra = await trazar(p);
      if (JSON.stringify(otra) !== JSON.stringify(f)) { console.log('MAL: dos pasadas dan cosas distintas'); mal++; }
    } else {
      const r = await cotejar(p);
      console.log((r.ok ? '  OK  ' : '  MAL ') + 'la web da lo que dice tools/pase_ruta_casos.json (' + r.casos + ' casos, ' + r.pasos + ' pasos)');
      if (!r.ok) { mal++; console.log(JSON.stringify(r.malos ? r.malos.slice(0, 5) : r, null, 1)); }
      /* y los casos escritos son los de ahora (si cambian las definiciones o las paradas, a volver a escribir) */
      const nuevo = await trazar(p), viejo = JSON.parse(fs.readFileSync(FICHERO, 'utf8'));
      const igual = JSON.stringify(nuevo) === JSON.stringify(viejo);
      console.log((igual ? '  OK  ' : '  MAL ') + 'y son los casos de hoy (las definiciones de aqui con las paradas de la app)');
      if (!igual) mal++;
    }
    if (errores.length) { console.log('MAL errores de pagina: ' + errores.slice(0, 3).join(' | ')); mal++; }
    await b.close();
    process.exit(mal ? 1 : 0);
  })().catch(e => { console.error(e); process.exit(1); });
}
