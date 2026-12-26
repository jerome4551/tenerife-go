#!/usr/bin/env node
/* probar_ab.js — A→B con una carretera cortada, con líneas fuera de servicio, al cambiar A o B y al buscar una
 * estación de guaguas (19 de diciembre de 2026).
 *
 * POR QUE EXISTE. Un informe sobre la web publicada, el 19-12-2026, con tres fallos de A→B:
 *   1. De Buenavista del Norte al Faro de Teno daba 28 min en coche por la TF-445 y la guagua 355 y la 369 hasta Punta
 *      de Teno, sin decir nada. La TF-445 está cortada por un desprendimiento desde el 29 de octubre de 2026, sin fecha
 *      de reapertura, y la 369 está «fuera de servicio» hasta que la vía quede habilitada (su página de titsa.com).
 *   2. Con la ruta calculada de Siam Park, al cambiar el destino a la Estación Costa Adeje sin volver a calcular, la
 *      tarjeta seguía con los 26 min y la guagua de Siam Park.
 *   3. «Estación de Costa Adeje» daba dos estaciones de bombeo; «Estación de Guaguas de Costa Adeje», nada; solo
 *      «Estación Costa Adeje» daba la estación de guaguas.
 * Y la 948, de verano, que TITSA ya no da, se seguía ofreciendo.
 *
 * QUE MIRA, con un OSRM (el coche) y un Nominatim (las direcciones) de mentira, que apuntan cada petición:
 *   · los datos: las líneas con fueraDeServicio (su fuente https, su fecha y su nota en los once idiomas) y los textos
 *     nuevos, en los once idiomas y distintos del castellano;
 *   · Teno: de Buenavista al Faro de Teno, al revés y al kayak de Punta de Teno, ni una petición al OSRM, el coche sin
 *     tiempo ni trazado, el corte con la fuente del lugar, y la guagua sin la 369 y diciéndolo, con su nota; en los once
 *     idiomas, y al cambiar de idioma con el resultado a la vista;
 *   · los controles: una ruta sin corte (Buenavista — Garachico) va al OSRM y da su tiempo; un sendero cerrado lejos de
 *     Teno (el PR-TF 51) no da corte (no se infiere el cierre de todos los senderos), y dice el aviso de su ficha con su
 *     fuente (nota 164); y con el Faro y el kayak «abierto», el corte deja de contar solo, y el coche llega hasta donde se
 *     deja (COCHE_HASTA: lo suyo, en tools/probar_llegar.js);
 *   · las líneas fuera de servicio: A→B no las coge a ninguna hora, y su tarjeta del panel no da su frecuencia y dice
 *     «Fuera de servicio» y su nota, en los once idiomas;
 *   · el resultado viejo: al cambiar B (y A), en los dos órdenes, desaparece el resultado de antes y el botón se puede
 *     pulsar; al volver a calcular, el nuevo; con el OSRM tardando, cambiar B antes de que conteste no deja pintar la
 *     respuesta vieja; y volver a poner el mismo punto no borra nada;
 *   · las estaciones: las tres búsquedas del informe (y sin tildes, y en los otros idiomas con letras latinas) dan
 *     primero la estación de guaguas de Costa Adeje, con «Estación de guaguas · Adeje» en el idioma de la app, sin
 *     preguntar a nadie al escribir; elegirla pone su punto; «Estación de bombeo» no la da; y lo que llega de
 *     OpenStreetMap al pedirlo sigue debajo.
 *
 *     node tools/probar_ab.js [puerto]
 */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const fs = require('fs'), path = require('path');
const PUERTO = process.argv[2] || '8766';
const ORIGEN = 'http://127.0.0.1:' + PUERTO;
const BASE = ORIGEN + '/index.html';
const RAIZ = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
const IDIOMAS = ((html.match(/SUPPORTED_LANGS\s*=\s*\[([^\]]*)\]/) || [, ''])[1])
  .split(',').map(x => x.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);

let malos = 0, total = 0;
const caso = (nombre, ok, detalle) => {
  total++;
  if (!ok) malos++;
  console.log((ok ? '  ok   ' : ' FALLA ') + nombre + (ok || detalle === undefined ? '' : '\n        ' + String(typeof detalle === 'string' ? detalle : JSON.stringify(detalle)).slice(0, 700)));
};
const espera = ms => new Promise(r => setTimeout(r, ms));

/* el OSRM de mentira: una recta entre los dos puntos, 1,3 veces su distancia, a 40 km/h */
const km = (a, b) => {
  const R = 6371, r = x => x * Math.PI / 180, dLa = r(b[1] - a[1]), dLo = r(b[0] - a[0]);
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a[1])) * Math.cos(r(b[1])) * Math.sin(dLo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};
const rutaDeMentira = u => {
  const m = u.pathname.match(/driving\/([-\d.]+),([-\d.]+);([-\d.]+),([-\d.]+)/);
  const a = [+m[1], +m[2]], b = [+m[3], +m[4]], d = km(a, b) * 1.3 * 1000;
  return { code: 'Ok', routes: [{ distance: d, duration: d / 1000 / 40 * 3600, geometry: { type: 'LineString', coordinates: [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b] } }] };
};
/* lo que contesta el Nominatim de mentira: dos estaciones de bombeo, como OpenStreetMap con «Estación de Costa Adeje» */
const BOMBEO = [
  { display_name: 'Estación de bombeo de Prueba Uno, Costa Adeje, Adeje, Santa Cruz de Tenerife, Canarias, España', lat: '28.0850', lon: '-16.7350' },
  { display_name: 'Estación de bombeo de Prueba Dos, Costa Adeje, Adeje, Santa Cruz de Tenerife, Canarias, España', lat: '28.0900', lon: '-16.7300' }
];

(async () => {
  const nav = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium' });
  const errores = [];
  let osrm = [], nomi = [], osrmTarda = 0;
  const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', locale: 'es-ES', timezoneId: 'Atlantic/Canary' });
  await ctx.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tenerife.welcome.seen', '1'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); } catch (e) {} });
  await ctx.route(u => u.origin !== ORIGEN && !/router\.project-osrm\.org|nominatim\.openstreetmap\.org/.test(u.hostname), r => r.abort());
  await ctx.route('**/router.project-osrm.org/**', async route => {
    const u = new URL(route.request().url());
    osrm.push(u.pathname);
    if (osrmTarda) await espera(osrmTarda);
    return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(rutaDeMentira(u)) }).catch(() => {});
  });
  await ctx.route('**/nominatim.openstreetmap.org/**', route => {
    nomi.push(route.request().url());
    return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(BOMBEO) });
  });
  await ctx.route('**/datos/servicios.json*', route => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ direcciones: { activo: true } }) }));
  const pg = await ctx.newPage();
  pg.on('pageerror', e => errores.push(e.message));
  pg.on('dialog', d => d.dismiss().catch(() => {}));
  await pg.goto(BASE, { waitUntil: 'networkidle' });
  await pg.waitForFunction(() => typeof TG_DIRECCIONES === 'object' && typeof places !== 'undefined' && typeof map !== 'undefined'
    && typeof TITSA_LINES !== 'undefined' && TITSA_LINES.length > 100 && typeof TITSA_PARADAS !== 'undefined', null, { timeout: 30000 });
  await pg.evaluate(() => { const b = document.getElementById('v19-welcome-start'); if (b) b.click(); });
  await pg.waitForTimeout(900);
  await pg.evaluate(() => { setLang('es'); if (!routePanelOpen) toggleRoutePanel(); switchRouteTab('ab'); });
  await pg.waitForTimeout(500);

  /* poner A o B como quien toca un lugar del mapa al elegir; calcular; leer lo que se ve */
  const poner = (tipo, id) => pg.evaluate(([t, id]) => { const p = places.find(x => x.id === id); activatePick(t); return onMarkerClickForRoute(p); }, [tipo, id]);
  const calcular = async () => { await pg.evaluate(() => calculateRoute()); await pg.waitForFunction(() => !document.getElementById('route-btn-go').textContent.includes('⏳'), null, { timeout: 20000 }); await pg.waitForTimeout(300); };
  const ver = () => pg.evaluate(() => {
    const t = id => (document.getElementById(id) || {}).textContent || '';
    const limpio = s => String(s || '').replace(/\s+/g, ' ').trim();
    const det = document.getElementById('route-car-detail'), a = det.querySelector('a');
    let capas = 0, lineas = 0;
    map.eachLayer(l => { if (l._routeLayer) { capas++; if (l instanceof L.Polyline) lineas++; } });
    return {
      visible: document.getElementById('route-modes').classList.contains('visible'),
      tiempo: limpio(t('route-car-time')), dist: limpio(t('route-car-dist')), detalle: limpio(det.textContent),
      enlace: a ? { href: a.href, target: a.target, rel: a.rel, texto: limpio(a.textContent) } : null,
      bus: limpio(t('route-bus-summary')) + ' | ' + limpio(t('route-bus-detail')) + ' | ' + limpio(t('route-bus-warn')),
      capas, lineas, boton: limpio(t('route-btn-go')), parado: document.getElementById('route-btn-go').disabled,
      coge: [...document.querySelectorAll('#route-bus-card .line-badge')].map(e => limpio(e.textContent))   // las líneas del plan
    };
  });
  const TX = await pg.evaluate(() => {
    const k = ['busFueraServicio', 'busFueraServicioLineas', 'routeCorteFuente', 'corteTf445', 'dirEstacion', 'routeCarDetail'];
    const o = {}; k.forEach(x => { o[x] = UI_TX[x]; }); return o;
  });
  const lineasFuera = await pg.evaluate(() => TITSA_LINES.filter(l => l.fueraDeServicio).map(l => ({ id: l.id, numero: l.numero, f: l.fueraDeServicio, nota: l.nota, frecuencia: l.frecuencia })));
  const faro = await pg.evaluate(() => { const p = places.find(x => x.id === 'faro-teno'); return { estado: p.estado, fuente: p.fuente }; });

  console.log('=== los datos ===');
  caso('las líneas con fueraDeServicio: ' + lineasFuera.map(l => l.numero).join(', ') + ' (las de datos/titsa.js, leídas por la app)',
    lineasFuera.length === (fs.readFileSync(path.join(RAIZ, 'datos', 'titsa.js'), 'utf8').match(/\bfueraDeServicio:/g) || []).length && lineasFuera.length > 0);
  const lfMal = lineasFuera.filter(l => !/^https:\/\//.test(l.f.fuente || '') || !/^\d{4}-\d{2}-\d{2}$/.test(l.f.visto || '') || !l.nota
    || IDIOMAS.some(L => typeof l.nota[L] !== 'string' || !l.nota[L].trim() || (L !== 'es' && l.nota[L] === l.nota.es)));
  caso('…cada una con su fuente https, su fecha y su nota en los ' + IDIOMAS.length + ' idiomas (distinta del castellano)', lfMal.length === 0, lfMal.map(l => l.numero));
  const txMal = [];
  Object.keys(TX).forEach(k => IDIOMAS.forEach(L => {
    const v = TX[k] && TX[k][L];
    if (typeof v !== 'string' || !v.trim() || (L !== 'es' && v === TX[k].es)) txMal.push(k + '.' + L);
    if (/\{l\}/.test(TX[k].es || '') && !/\{l\}/.test(v || '')) txMal.push(k + '.' + L + ' sin {l}');
  }));
  caso('los textos nuevos (fuera de servicio, el corte, su fuente, la estación) en los ' + IDIOMAS.length + ' idiomas, distintos del castellano', txMal.length === 0, txMal);
  caso('el Faro de Teno: «' + faro.estado + '», con su fuente (' + faro.fuente + ')', faro.estado === 'cerrado' && /^https:\/\//.test(faro.fuente || ''), faro);

  console.log('=== Teno: la TF-445 cortada y la 369 fuera de servicio ===');
  const teno = async (a, b, nombre) => {
    await pg.evaluate(() => clearRoute());
    await poner('origin', a); await poner('dest', b);
    osrm = [];
    await calcular();
    const v = await ver();
    caso(nombre + ': ni una petición al OSRM; el coche sin tiempo ni distancia, sin trazado, con A y B en el mapa',
      osrm.length === 0 && v.visible && v.tiempo === '—' && v.dist === '—' && v.lineas === 0 && v.capas === 2, { osrm, v });
    caso(nombre + ': «⛔» y el corte, con la fuente del lugar (se abre aparte, sin pasarle nada)',
      v.detalle === '⛔ ' + TX.corteTf445.es + ' ' + TX.routeCorteFuente.es && !!v.enlace && v.enlace.href === faro.fuente
      && v.enlace.target === '_blank' && /noopener/.test(v.enlace.rel) && /noreferrer/.test(v.enlace.rel), v);
    caso(nombre + ': la guagua no coge la 369 (coge: ' + (v.coge.join(', ') || 'ninguna') + '), y lo dice con su nota', !v.coge.includes('369') && v.bus.includes('369')
      && v.bus.includes(lineasFuera.find(l => l.numero === '369').nota.es) && v.bus.includes(TX.busFueraServicioLineas.es.split('{l}')[0].split('|')[0].trim()), v.bus);
    caso(nombre + ': el botón vuelve a «Calcular ruta»', !v.parado && !v.boton.includes('⏳'), v.boton);
    return v;
  };
  await teno('golf-buenavista', 'faro-teno', 'de Buenavista al Faro de Teno');
  await teno('faro-teno', 'golf-buenavista', 'al revés, del Faro de Teno a Buenavista');
  await teno('golf-buenavista', 'kayak-punta-teno', 'de Buenavista al kayak de Punta de Teno');
  /* un viaje directo en la 369: de su parada de Buenavista del Norte (la primera de su recorrido al revés) al Faro. Sin
     saltarla en las directas, la tarjeta la daba «fuera de horario», con sus horas, como si saliera a otra hora */
  {
    const p369 = await pg.evaluate(() => { const l = TITSA_LINES.find(x => x.numero === '369'); const e = l.paradas[l.paradas.length - 1]; return { k: e.stopId, n: e.nombre, la: e.lat, lo: e.lng }; });
    await pg.evaluate(() => clearRoute());
    await pg.evaluate(p => { routeOrigin = { id: 'prueba-369', name: p.n, lat: p.la, lng: p.lo, emoji: '🚏' }; checkRouteReady(); }, p369);
    await poner('dest', 'faro-teno');
    await calcular();
    const v = await ver();
    const fueraHorario = await pg.evaluate(() => tx('busFueraHorario', { lineas: '@@' }).split('@@')[0].trim());
    caso('directo en la 369, de su parada «' + p369.n + '» (' + p369.k + ') al Faro: no la coge, la dice fuera de servicio con su nota y no «fuera de horario»',
      !v.coge.includes('369') && v.bus.includes(lineasFuera.find(l => l.numero === '369').nota.es) && !v.bus.includes(fueraHorario), { coge: v.coge, bus: v.bus, fueraHorario });
  }
  /* el idioma, con el corte a la vista */
  await pg.evaluate(() => clearRoute());
  await poner('origin', 'golf-buenavista'); await poner('dest', 'faro-teno'); await calcular();
  const idiomaMal = [];
  for (const L of IDIOMAS) {
    await pg.evaluate(L => setLang(L), L);
    await pg.waitForTimeout(250);
    const v = await ver();
    const nota = lineasFuera.find(l => l.numero === '369').nota[L];
    if (v.detalle !== '⛔ ' + TX.corteTf445[L] + ' ' + TX.routeCorteFuente[L] || !v.enlace || v.enlace.href !== faro.fuente) idiomaMal.push(L + ' coche: ' + v.detalle);
    if (!v.bus.includes(nota) || !v.bus.includes('369')) idiomaMal.push(L + ' guagua: ' + v.bus);
  }
  await pg.evaluate(() => setLang('es'));
  caso('al cambiar de idioma con el resultado a la vista, el corte, su fuente y la 369 con su nota, en los ' + IDIOMAS.length, idiomaMal.length === 0, idiomaMal);
  /* y si se calcula ya en otro idioma */
  const calcIdioma = [];
  for (const L of IDIOMAS.filter(x => x !== 'es')) {
    await pg.evaluate(L => { setLang(L); clearRoute(); }, L);
    await poner('origin', 'golf-buenavista'); await poner('dest', 'faro-teno'); await calcular();
    const v = await ver();
    if (v.detalle !== '⛔ ' + TX.corteTf445[L] + ' ' + TX.routeCorteFuente[L]) calcIdioma.push(L + ': ' + v.detalle);
    if (!v.bus.includes(lineasFuera.find(l => l.numero === '369').nota[L])) calcIdioma.push(L + ' guagua: ' + v.bus);
  }
  await pg.evaluate(() => setLang('es'));
  caso('…y calculando ya en cada idioma', calcIdioma.length === 0, calcIdioma);

  console.log('=== los controles: sin corte, el coche de siempre ===');
  const sinCorte = async (a, b, nombre, espera = {}) => {
    await pg.evaluate(() => clearRoute());
    await poner('origin', a); await poner('dest', b);
    osrm = [];
    await calcular();
    const v = await ver();
    caso(nombre + ': va al OSRM (una petición) y da su tiempo y su trazado, sin «⛔»',
      osrm.length === 1 && v.visible && /^\d+$/.test(v.tiempo) && v.lineas >= 1 && v.detalle === (espera.detalle || TX.routeCarDetail.es)
      && (v.enlace ? v.enlace.href : '') === (espera.enlace || '') && (!espera.hasta || osrm[0].endsWith(';' + espera.hasta)), { osrm, v, espera });
  };
  await sinCorte('golf-buenavista', 'ciudad-garachico', 'de Buenavista a Garachico');
  /* lo que se dice de un destino cerrado y de uno al que no llega el coche (nota 164), leido de sus datos */
  const lo = await pg.evaluate(() => {
    const p = places.find(x => x.id === 'sendero-prtf-51-punta-teno'), b = places.find(x => x.id === 'pk-buenavista-casco');
    return { aviso: primeraFraseAviso(p), fuente: p.fuente, buenavista: b.lng + ',' + b.lat, teno: tx('cocheTenoTaxi'), hasta: tx('cocheHasta'), mapa: urlCoche(b) };
  });
  await sinCorte('golf-buenavista', 'sendero-prtf-51-punta-teno', 'al PR-TF 51, cerrado pero lejos de Teno (13 km), con el aviso de su ficha y su fuente',
    { detalle: TX.routeCarDetail.es + '⚠️ ' + lo.aviso + ' ' + TX.routeCorteFuente.es, enlace: lo.fuente });
  await pg.evaluate(() => ['faro-teno', 'kayak-punta-teno'].forEach(id => { const p = places.find(x => x.id === id); p._estadoPrueba = p.estado; p.estado = 'abierto'; }));
  await sinCorte('golf-buenavista', 'faro-teno', 'con el Faro y el kayak «abierto», el corte deja de contar, y el coche llega hasta Buenavista',
    { detalle: '🅿️ ' + lo.teno + ' ' + lo.hasta + ' ' + TX.routeCorteFuente.es, enlace: lo.mapa, hasta: lo.buenavista });
  await pg.evaluate(() => ['faro-teno', 'kayak-punta-teno'].forEach(id => { const p = places.find(x => x.id === id); p.estado = p._estadoPrueba; delete p._estadoPrueba; }));
  const vuelve = await pg.evaluate(() => !!corteDeCarretera(places.find(x => x.id === 'faro-teno')));
  caso('…y otra vez «cerrado», vuelve', vuelve);

  console.log('=== las líneas fuera de servicio ===');
  const disp = await pg.evaluate(() => {
    const out = {};
    TITSA_LINES.filter(l => l.fueraDeServicio).forEach(l => {
      out[l.numero] = [1, -1].map(s => [0, 6 * 60, 9 * 60 + 30, 12 * 60, 17 * 60, 23 * 60].map(m => {
        try { return lineaDisponibleAhora(l, s, m); } catch (e) { return 'error: ' + e.message; }
      }));
    });
    return out;
  });
  caso('A→B no las coge a ninguna hora (lineaDisponibleAhora: falso de madrugada a la noche)', Object.values(disp).every(v => v.every(s => s.every(x => x === false))), disp);
  const tarjetas = [];
  for (const L of IDIOMAS) {
    const t = await pg.evaluate(L => {
      setLang(L);
      if (typeof buildBusPanel === 'function') buildBusPanel();
      return TITSA_LINES.filter(l => l.fueraDeServicio).map(l => {
        const it = document.getElementById('bus-item-' + l.id);
        return { n: l.numero, hay: !!it, meta: it ? it.querySelector('.bus-line-meta').textContent : '', nota: it && it.querySelector('.bus-line-nota') ? it.querySelector('.bus-line-nota').textContent : '',
                 hoy: it && it.querySelector('.bus-line-hoy-no') ? it.querySelector('.bus-line-hoy-no').textContent.trim() : '', notaL: localized(l.nota) };
      });
    }, L);
    t.forEach(x => { if (!x.hay || x.meta.includes('🕐') || !x.nota.includes(x.notaL) || x.hoy !== '⛔ ' + TX.busFueraServicio[L]) tarjetas.push(L + ' ' + x.n + ': ' + JSON.stringify(x)); });
  }
  await pg.evaluate(() => setLang('es'));
  caso('su tarjeta del panel: sin su frecuencia, con «⛔ Fuera de servicio» y su nota, en los ' + IDIOMAS.length, tarjetas.length === 0, tarjetas);

  console.log('=== el resultado viejo, al cambiar A o B ===');
  const viejo = async (a, b, c, nombre) => {
    await pg.evaluate(() => clearRoute());
    await poner('origin', a); await poner('dest', b); await calcular();
    const v1 = await ver();
    await poner('dest', c);
    const v2 = await ver();
    caso(nombre + ': al cambiar B, fuera el resultado de antes (sin tarjetas, sin trazado) y el botón se puede pulsar',
      v1.visible && /^\d+$/.test(v1.tiempo) && !v2.visible && v2.capas === 0 && !v2.parado && !v2.boton.includes('⏳'), { v1, v2 });
    osrm = [];
    await calcular();
    const v3 = await ver();
    caso(nombre + ': al volver a calcular, el de los puntos nuevos', v3.visible && osrm.length === 1 && osrm[0] !== '' && v3.tiempo !== '' , { osrm, v3 });
    await poner('dest', c);
    const v4 = await ver();
    caso(nombre + ': volver a poner el mismo B no borra nada', v4.visible && v4.tiempo === v3.tiempo, v4);
    await poner('origin', b);
    const v5 = await ver();
    caso(nombre + ': y al cambiar A, lo mismo', !v5.visible && v5.capas === 0 && !v5.parado, v5);
  };
  await viejo('gas-7626-granadilla-de-abona', 'siam-park', 'castillo-san-miguel-garachico', 'del acceso al Aeropuerto Sur a Siam Park, y luego a Garachico');
  await viejo('castillo-san-miguel-garachico', 'ciudad-garachico', 'siam-park', 'al revés: de Garachico, y luego a Siam Park');
  /* con el OSRM tardando: cambiar B antes de que conteste */
  await pg.evaluate(() => clearRoute());
  await poner('origin', 'gas-7626-granadilla-de-abona'); await poner('dest', 'siam-park');
  osrmTarda = 2500;
  await pg.evaluate(() => { calculateRoute(); });
  await pg.waitForTimeout(400);
  await poner('dest', 'ciudad-garachico');
  await pg.waitForTimeout(3500);
  osrmTarda = 0;
  const vt = await ver();
  caso('con el OSRM tardando, cambiar B antes de que conteste: la respuesta vieja no se pinta y el botón se puede pulsar',
    !vt.visible && vt.capas === 0 && !vt.parado && !vt.boton.includes('⏳'), vt);

  console.log('=== las estaciones de guaguas ===');
  const est = await pg.evaluate(() => TITSA_PARADAS['7142']);
  const escribir = async (texto) => {
    await pg.focus('#addr-dest-input'); await pg.fill('#addr-dest-input', '');
    await pg.type('#addr-dest-input', texto, { delay: 30 }); await pg.waitForTimeout(700);
  };
  const filas = () => pg.evaluate(() => [...document.querySelectorAll('#addr-dest-sug .route-addr-sug-item')].map(b => ({
    nombre: ((b.querySelector('strong') || {}).textContent || '').trim(), sub: ((b.querySelector('.route-addr-sug-sub') || {}).textContent || '').replace(/\s+/g, ' ').trim(), texto: b.textContent.replace(/\s+/g, ' ').trim() })));
  const BUSQUEDAS = { es: ['Estación de Costa Adeje', 'Estación de Guaguas de Costa Adeje', 'Estación Costa Adeje', 'estacion de guaguas costa adeje'],
    en: ['Costa Adeje bus station'], fr: ['Gare routière Costa Adeje'], de: ['Busbahnhof Costa Adeje'], it: ['Stazione degli autobus Costa Adeje'],
    nl: ['Busstation Costa Adeje'], pl: ['Dworzec autobusowy Costa Adeje'], ro: ['Autogară Costa Adeje'] };
  const estMal = [];
  for (const L of Object.keys(BUSQUEDAS)) {
    if (!IDIOMAS.includes(L)) continue;
    await pg.evaluate(L => { setLang(L); clearRoute(); }, L);
    for (const q of BUSQUEDAS[L]) {
      nomi = [];
      await pg.evaluate(() => { if (!routePanelOpen) toggleRoutePanel(); switchRouteTab('ab'); });
      await escribir(q);
      const f = await filas();
      const p = f[0] || {};
      if (p.nombre !== est.n || p.sub !== TX.dirEstacion[L] + ' · ' + est.m || nomi.length) estMal.push(L + ' «' + q + '»: ' + JSON.stringify({ primera: p, nomi: nomi.length }));
    }
  }
  caso('las tres búsquedas del informe (y sin tildes, y en los otros idiomas) dan primero la estación de Costa Adeje, con su rótulo en el idioma, sin preguntar a nadie',
    estMal.length === 0, estMal);
  await pg.evaluate(() => { setLang('es'); clearRoute(); if (!routePanelOpen) toggleRoutePanel(); switchRouteTab('ab'); });
  await escribir('Estación de Guaguas de Costa Adeje');
  await pg.keyboard.press('Enter');
  await pg.waitForTimeout(400);
  const puesto = await pg.evaluate(() => routeDest && { lat: routeDest.lat, lng: routeDest.lng, name: routeDest.name, rotulo: document.getElementById('stop-dest-name').textContent });
  caso('elegirla (Intro) pone B en la estación: ' + JSON.stringify(puesto), !!puesto && puesto.lat === est.la && puesto.lng === est.lo && puesto.name === est.n);
  await escribir('Estación de bombeo');
  const bombeo = await filas();
  caso('«Estación de bombeo» no da la estación de guaguas', !bombeo.some(x => x.nombre === est.n), bombeo);
  nomi = [];
  await escribir('Estación de Costa Adeje');
  await pg.click('#addr-dest-row .route-addr-btn');
  await pg.waitForTimeout(1500);
  const conOsm = await filas();
  caso('al pedir OpenStreetMap («→»): una petición, la estación de guaguas arriba y las de bombeo debajo',
    nomi.length === 1 && conOsm[0] && conOsm[0].nombre === est.n && conOsm.filter(x => /bombeo de Prueba/.test(x.texto)).length === 2, { nomi: nomi.length, conOsm });
  const inter = await (async () => { await escribir('Intercambiador Santa Cruz'); return filas(); })();
  caso('«Intercambiador Santa Cruz» da el intercambiador primero: ' + ((inter[0] || {}).nombre || ''), !!inter[0] && /^Intercambiador/i.test(inter[0].nombre) && /Santa Cruz/i.test(inter[0].sub), inter.slice(0, 2));

  caso('sin errores en la página', errores.length === 0, errores);
  await nav.close();
  console.log('\n' + (total - malos) + ' de ' + total + ' en verde' + (malos ? ' · ' + malos + ' FALLAN' : ''));
  process.exit(malos ? 1 : 0);
})().catch(e => { console.error('ERROR', e); process.exit(2); });
