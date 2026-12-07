#!/usr/bin/env node
/* probar_guaguas.js — las guaguas, leídas línea por línea (nota 121, 7 de diciembre de 2026).
 *
 * POR QUE EXISTE. La lectura de las guaguas (L2b de la auditoría del 4-12) encontró, y midió en Chromium:
 *   · el planificador recorría cada línea en los dos sentidos sin mirar: en las circulares proponía ir hacia atrás
 *     (175 de 401 planes con una circular directa), y en las que pasan dos veces por una parada contaba la última;
 *   · los globos de las paradas se hacían al dibujar la línea: uno cerrado se quedaba en el idioma de entonces;
 *   · las líneas, las paradas del buscador y las de «Paradas cerca» eran div con onclick: sin teclado ni lector;
 *   · la tarjeta de la guagua de A→B no decía dónde subir ni dónde bajar (el plan lo sabía);
 *   · al cambiar de idioma, esa tarjeta se quedaba en «Calculando opciones de bus…» y los km del coche con la coma
 *     del idioma de antes;
 *   · sin datos/titsa.js, la tarjeta decía «No hay ninguna parada a menos de 2,6 km» y el panel salía vacío;
 *   · una parada del buscador que su primera línea no lleva en su recorrido (407 de 2.539) no tenía marcador ni globo;
 *   · «Paradas cerca» salía de las secuencias: faltaban paradas y líneas (419 de 1.064 lugares);
 *   · «Cómo moverse» daba un teléfono de «Policía Turística» que no sale en ninguna fuente y nombraba Cabify.
 *
 * QUE MIRA: eso, sección a sección, en los once idiomas donde hay texto, y que no haya errores de página.
 *
 *     node tools/probar_guaguas.js [puerto]
 */
'use strict';
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs'), path = require('path');
const PUERTO = process.argv[2] || '8766';
const ORIGEN = 'http://127.0.0.1:' + PUERTO;
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const IDIOMAS = ((html.match(/SUPPORTED_LANGS\s*=\s*\[([^\]]*)\]/) || [, ''])[1])
  .split(',').map(x => x.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);

let bien = 0, mal = 0;
const erroresPagina = [];
function ok(c, que, det) {
  if (c) { bien++; console.log('  OK  ' + que); }
  else { mal++; console.log('  MAL ' + que + (det !== undefined ? '   -> ' + JSON.stringify(det).slice(0, 600) : '')); }
}
async function seccion(t, fn) {
  console.log('\n' + t);
  try { await fn(); } catch (e) { ok(false, t + ': se ha parado', String(e && e.message || e).split('\n')[0]); }
}

(async () => {
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
  async function abrir(op) {
    op = op || {};
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'es-ES',
      serviceWorkers: 'block', reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    p.on('pageerror', e => erroresPagina.push((op.nombre || '') + ': ' + e.message));
    await p.route(u => new URL(u).origin !== ORIGEN, r => r.abort());
    if (op.sinTitsa) await p.route('**/datos/titsa.js', r => r.abort());
    await p.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tenerife.welcome.seen', '1');
      localStorage.setItem('tg_lang', 'es'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); } catch (e) {} });
    await p.goto(ORIGEN + '/index.html', { waitUntil: 'load' });
    await p.waitForFunction(() => typeof findBestBusPlan === 'function' && typeof calculateBusPlan === 'function' && typeof setLang === 'function', null, { timeout: 30000 });
    await p.evaluate(() => { const c = document.getElementById('v19-welcome-start'); if (c && c.offsetParent) c.click(); });
    await p.waitForTimeout(1200);
    await p.evaluate(() => { window.horaCanaria = () => 11 * 60; });
    return { ctx, p };
  }
  const { ctx, p } = await abrir({ nombre: 'guaguas' });

  await seccion('1. Cada línea en su sentido', async () => {
    const r = await p.evaluate(() => {
      const clave = q => q.lat.toFixed(4) + ',' + q.lng.toFixed(4);
      const pos = (l, q) => l.paradas.map((x, i) => clave(x) === clave(q) ? i : -1).filter(i => i >= 0);
      const T = (l, a, c) => busTimeBetween(l, a, c);
      const circ = TITSA_LINES.filter(l => busEsCircular(l));
      const out = { circulares: circ.length, casos: 0, conCircular: 0, malCircular: [], repetidas: 0, malRepetidas: [] };
      // las circulares: el tiempo de guagua del plan es el de ir hacia delante (dando la vuelta si hace falta)
      for (const l of circ) {
        const n = l.paradas.length;
        for (let i = 1; i < n - 1; i += Math.max(1, Math.floor(n / 6))) {
          for (let j = 1; j < n - 1; j += Math.max(1, Math.floor(n / 6))) {
            if (i === j) continue;
            const o = l.paradas[i], d = l.paradas[j];
            if (haversineKm(o.lat, o.lng, d.lat, d.lng) < 1.2) continue;
            out.casos++;
            const plan = findBestBusPlan(paradasPorLinea(o.lat, o.lng), paradasPorLinea(d.lat, d.lng));
            const best = (plan.transfer && (!plan.direct || plan.transfer.totalMin < plan.direct.totalMin - 5)) ? plan.transfer : plan.direct;
            if (!best || best.type !== 'direct' || !busEsCircular(best.line)) continue;
            out.conCircular++;
            const L = best.line, pa = pos(L, best.boardStop), pd = pos(L, best.alightStop), m = L.paradas.length - 1;
            const delante = [];
            for (const a of pa) {
              const j2 = pd.find(x => x > a);
              delante.push(j2 !== undefined ? T(L, a, j2) : (pd.length && pd[0] < a ? T(L, a, m) + T(L, 0, pd[0]) : Infinity));
            }
            if (!delante.some(x => Math.abs(x - best.busMin) < 0.01)) {
              out.malCircular.push({ linea: L.numero, de: best.boardStop.nombre, a: best.alightStop.nombre, min: Math.round(best.busMin), haciaDelante: delante.map(Math.round) });
            }
          }
        }
      }
      // las que pasan dos veces por una parada (sin ser circulares): desde la primera parada de la linea, hasta la
      // primera vez que pasa por la de bajar (hasta la nota 121, la ultima)
      const soloEsta = (arr, l, q) => arr.filter(x => clave(x.stop) === clave(q))
        .map(x => Object.assign({}, x, { lines: x.lines.filter(y => y.line.id === l.id) })).filter(x => x.lines.length);
      for (const l of TITSA_LINES) {
        if (busEsCircular(l)) continue;
        const vistos = {};
        l.paradas.forEach((q, i) => { (vistos[clave(q)] = vistos[clave(q)] || []).push(i); });
        const v = Object.values(vistos).find(x => x.length > 1 && x[0] > 0);
        if (!v) continue;
        const o = l.paradas[0], d = l.paradas[v[0]];
        if (vistos[clave(o)].length > 1 || haversineKm(o.lat, o.lng, d.lat, d.lng) < 1.2) continue;
        const oS = soloEsta(paradasPorLinea(o.lat, o.lng), l, o), dS = soloEsta(paradasPorLinea(d.lat, d.lng), l, d);
        if (!oS.length || !dS.length) continue;
        const plan = findBestBusPlan(oS, dS, { cualquierHora: true });
        if (!plan.direct) continue;
        out.repetidas++;
        const primera = T(l, 0, v[0]), ultima = T(l, 0, v[v.length - 1]);
        if (Math.abs(plan.direct.busMin - primera) > 0.01) {
          out.malRepetidas.push({ linea: l.numero, a: d.nombre, veces: v, min: Math.round(plan.direct.busMin), primera: Math.round(primera), ultima: Math.round(ultima) });
        }
      }
      return out;
    });
    ok(r.circulares >= 20 && r.conCircular >= 200 && r.malCircular.length === 0,
      `las ${r.circulares} circulares: en ${r.conCircular} planes con una circular directa (de ${r.casos} trayectos), siempre hacia delante`, r.malCircular.slice(0, 5));
    ok(r.repetidas >= 5 && r.malRepetidas.length === 0,
      `las que pasan dos veces por una parada: en ${r.repetidas} planes, hasta la primera vez que pasa por la de bajar`, r.malRepetidas.slice(0, 5));
  });

  await seccion('2. Los globos de las paradas, en su idioma', async () => {
    const r = await p.evaluate(async L => {
      const espera = ms => new Promise(r => setTimeout(r, ms));
      clearAllBusLines(); map.closePopup(); setLang('es'); await espera(100);
      toggleBusLine(TITSA_LINES.find(l => l.numero === '111').id); await espera(300);
      let m = null; busLayerGroup.eachLayer(x => { if (!m && x.getLatLng && x._stopRef && x._busLineId) m = x; });
      const mal = [];
      for (const l of L) {
        setLang(l); await espera(120);
        m.openPopup(); await espera(60);
        const visto = document.querySelector('.leaflet-popup-content').innerHTML;
        const lineas = (buildStopLineMap()[m._stopRef.lat.toFixed(4) + ',' + m._stopRef.lng.toFixed(4)]) || [];
        if (visto !== buildBusStopPopup(m._stopRef, lineas)) mal.push(l);
        map.closePopup(); await espera(30);
      }
      // y uno abierto mientras se cambia de idioma
      setLang('es'); m.openPopup(); await espera(60); setLang('de'); await espera(150);
      const abierto = document.querySelector('.leaflet-popup-content').innerHTML;
      const lineas = (buildStopLineMap()[m._stopRef.lat.toFixed(4) + ',' + m._stopRef.lng.toFixed(4)]) || [];
      const enAleman = buildBusStopPopup(m._stopRef, lineas);
      map.closePopup(); setLang('es'); clearAllBusLines();
      return { mal, abiertoEnAleman: abierto === enAleman };
    }, IDIOMAS);
    ok(r.mal.length === 0, 'cerrados: al abrirlos, en el idioma de ese momento (once idiomas)', r.mal);
    ok(r.abiertoEnAleman, 'abierto: cambia con el idioma', r);
  });

  await seccion('3. Con el teclado y con un lector de pantalla', async () => {
    const r = await p.evaluate(async () => {
      const espera = ms => new Promise(r => setTimeout(r, ms));
      clearAllBusLines(); if (!busPanelOpen) toggleBusPanel(); await espera(300);
      const items = [...document.querySelectorAll('#bus-lines-list .bus-line-item')];
      const out = { lineas: items.length, botones: items.filter(x => x.getAttribute('role') === 'button' && x.tabIndex === 0 && x.getAttribute('aria-pressed') === 'false').length };
      /* Intro y Espacio, como un toque: la linea se pone o se quita, y el panel se cierra, como con el dedo (eso es
         asi desde antes de la nota 121, y lo decide Jerome: la nota lo pregunta) */
      const id = TITSA_LINES.find(l => l.numero === '110').id;
      const el = document.getElementById('bus-item-' + id); el.focus();
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); await espera(200);
      let dibujada = false; busLayerGroup.eachLayer(x => { if (x._busLineId === id) dibujada = true; });
      out.intro = busActiveLines.has(id) && dibujada;
      if (!busPanelOpen) toggleBusPanel(); await espera(300);
      const el2 = document.getElementById('bus-item-' + id);
      out.ariaPuesta = el2.getAttribute('aria-pressed') === 'true';
      el2.focus(); el2.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true })); await espera(200);
      let queda = false; busLayerGroup.eachLayer(x => { if (x._busLineId === id) queda = true; });
      out.espacio = !busActiveLines.has(id) && !queda;
      if (!busPanelOpen) toggleBusPanel(); await espera(300);
      out.ariaQuitada = document.getElementById('bus-item-' + id).getAttribute('aria-pressed') === 'false';
      const inp = document.getElementById('bus-search-input'); inp.value = 'radazul'; onBusSearchInput(); await espera(200);
      const res = [...document.querySelectorAll('#bus-lines-list .bus-stop-result')];
      out.resultados = res.length; out.resultadosBoton = res.filter(x => x.getAttribute('role') === 'button' && x.tabIndex === 0).length;
      map.closePopup();
      if (res[0]) { res[0].focus(); res[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); }
      await espera(1700);
      const g = document.querySelector('.leaflet-popup-content');
      out.globoDeLaParada = g ? g.textContent.indexOf('Radazul') >= 0 : false;
      map.closePopup(); clearAllBusLines(); closeBusPanel();
      showNearbyStops(28.4146, -16.5482, 'prueba'); await espera(200);
      const cerca = [...document.querySelectorAll('#nearby-stops-list .nearby-stop')];
      out.cerca = cerca.length; out.cercaBoton = cerca.filter(x => x.getAttribute('role') === 'button' && x.tabIndex === 0).length;
      const nombre = cerca[0] ? cerca[0].querySelector('.nearby-stop-name').textContent.replace('🏁 ', '') : '';
      if (cerca[0]) { cerca[0].focus(); cerca[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); }
      await espera(1700);
      const g2 = document.querySelector('.leaflet-popup-content');
      out.globoCerca = !!(g2 && nombre && g2.textContent.indexOf(nombre) >= 0);
      map.closePopup(); clearAllBusLines(); closeNearbyStops();
      return out;
    });
    ok(r.lineas > 150 && r.botones === r.lineas, `las ${r.lineas} líneas del panel: botones (rol, foco y si están puestas)`, r);
    ok(r.intro && r.ariaPuesta && r.espacio && r.ariaQuitada, 'Intro pone una línea en el mapa y Espacio la quita, como un toque; y el panel dice cuál está puesta', r);
    ok(r.resultados > 0 && r.resultadosBoton === r.resultados && r.globoDeLaParada, 'las paradas del buscador: botones; con Intro, su parada y su globo', r);
    ok(r.cerca > 0 && r.cercaBoton === r.cerca && r.globoCerca, '«Paradas cerca»: botones; con Intro, su parada y su globo', r);
  });

  await seccion('4. A→B en guagua: dónde subir y dónde bajar', async () => {
    const r = await p.evaluate(async L => {
      const mal = [], casos = [];
      const pares = [['ciudad-puerto-cruz', 'ciudad-laguna']];
      const ciudades = places.filter(q => /^ciudad-/.test(q.id));
      fuera: for (const A of ciudades) for (const B of ciudades) {
        if (A === B || haversineKm(A.lat, A.lng, B.lat, B.lng) < 10) continue;
        const plan = findBestBusPlan(paradasPorLinea(A.lat, A.lng), paradasPorLinea(B.lat, B.lng));
        if (plan.transfer && (!plan.direct || plan.transfer.totalMin < plan.direct.totalMin - 5)) { pares.push([A.id, B.id]); break fuera; }
      }
      for (const [a, b2] of pares) {
        const A = places.find(q => q.id === a), B = places.find(q => q.id === b2);
        routeOrigin = A; routeDest = B;
        const plan = findBestBusPlan(paradasPorLinea(A.lat, A.lng), paradasPorLinea(B.lat, B.lng));
        const best = (plan.transfer && (!plan.direct || plan.transfer.totalMin < plan.direct.totalMin - 5)) ? plan.transfer : plan.direct;
        casos.push({ de: a, a: b2, tipo: best && best.type, subir: best && best.boardStop.nombre, bajar: best && best.alightStop.nombre });
        if (!best) { mal.push('sin plan: ' + a); continue; }
        for (const l of L) {
          setLang(l); await calculateBusPlan();
          const d = document.getElementById('route-bus-detail').querySelector('.leg-paradas');
          const esperado = tx('busSubaBaje', { a: best.boardStop.nombre, b: best.alightStop.nombre });
          if (!d || !esperado || d.textContent !== esperado) mal.push(l + ' ' + a + ': ' + (d ? d.textContent : 'sin la linea'));
        }
      }
      setLang('es');
      return { casos, mal };
    }, IDIOMAS);
    ok(r.casos.length === 2 && r.casos[0].tipo === 'direct' && r.casos[1].tipo === 'transfer' && r.mal.length === 0,
      'la tarjeta dice dónde subir y dónde bajar, con los nombres de TITSA, en uno directo y en uno con transbordo, en los once idiomas', r);
  });

  await seccion('5. A→B en otro idioma: lo que hay pintado se vuelve a pintar', async () => {
    const r = await p.evaluate(async () => {
      const espera = ms => new Promise(r => setTimeout(r, ms));
      setLang('es');
      routeOrigin = places.find(q => q.id === 'ciudad-puerto-cruz'); routeDest = places.find(q => q.id === 'ciudad-laguna');
      await calculateRoute(); await espera(400);   // sin red: la ruta estimada (drawFallbackRoute)
      const foto = () => ({ km: document.getElementById('route-car-dist').textContent, guagua: document.getElementById('route-bus-detail').innerHTML,
        resumen: document.getElementById('route-bus-summary').textContent });
      const es = foto();
      setLang('en'); await espera(300);
      const en = foto();
      await calculateBusPlan();
      const enRecalculado = document.getElementById('route-bus-detail').innerHTML;
      setLang('es'); await espera(200);
      const esOtraVez = foto();
      return { es, en, enRecalculado, esOtraVez, calculando: tx('routeBusCalc') };
    });
    ok(r.en.guagua === r.enRecalculado && r.en.guagua.indexOf('leg-paradas') >= 0, 'la tarjeta de la guagua, en inglés: la misma que calculada en inglés (no «Calculando…»)', { en: r.en.guagua.slice(0, 200) });
    ok(/^\d+,\d$/.test(r.es.km) && /^\d+\.\d$/.test(r.en.km) && r.esOtraVez.km === r.es.km, 'los km del coche, con la coma o el punto de cada idioma', { es: r.es.km, en: r.en.km, otraVez: r.esOtraVez.km });
    ok(r.esOtraVez.guagua === r.es.guagua, 'y de vuelta al castellano, lo mismo que al principio');
  });

  await seccion('6. Una parada del buscador que su primera línea no lleva', async () => {
    const r = await p.evaluate(async () => {
      const espera = ms => new Promise(r => setTimeout(r, ms));
      const lleva = (l, s) => l.paradas.some(q => (s.stopId && q.stopId === s.stopId) || (Math.abs(q.lat - s.lat) < 0.0001 && Math.abs(q.lng - s.lng) < 0.0001));
      const todas = busTodasLasParadas().filter(e => e.lines.length);
      const otra = todas.filter(e => !lleva(e.lines[0], e.stop) && e.lines.some(l => lleva(l, e.stop)));
      const ninguna = todas.filter(e => !e.lines.some(l => lleva(l, e.stop)));
      const out = { catalogo: todas.length, primeraNoLaLleva: otra.length + ninguna.length, otraLinea: otra.length, ninguna: ninguna.length, mal: [] };
      /* su marcador y su globo; con otra linea que la lleva, esa linea puesta y ninguna parada suelta; sin ninguna, la
         parada suelta */
      const mira = async (e, conLinea) => {
        clearAllBusLines(); map.closePopup();
        goToBusStop(e.stop, e.lines); await espera(1500);
        let marcador = false, sueltas = 0;
        busLayerGroup.eachLayer(x => {
          if (x.getLatLng && Math.abs(x.getLatLng().lat - e.stop.lat) < 0.0001 && Math.abs(x.getLatLng().lng - e.stop.lng) < 0.0001) marcador = true;
          if (x._busLineId === 'parada-suelta') sueltas++;
        });
        const g = document.querySelector('.leaflet-popup-content');
        const puesta = [...busActiveLines].some(id => { const l = TITSA_LINES.find(q => q.id === id); return l && lleva(l, e.stop); });
        return marcador && !!g && g.textContent.indexOf(e.stop.nombre) >= 0 && (conLinea ? (puesta && sueltas === 0) : (sueltas === 1 && busActiveLines.size === 0));
      };
      for (const e of otra.filter((x, i) => i % Math.max(1, Math.floor(otra.length / 6)) === 0).slice(0, 6)) if (!(await mira(e, true))) out.mal.push('otra: ' + e.stop.nombre);
      for (const e of ninguna.filter((x, i) => i % Math.max(1, Math.floor(ninguna.length / 6)) === 0).slice(0, 6)) if (!(await mira(e, false))) out.mal.push('ninguna: ' + e.stop.nombre);
      // la suelta se va al quitar las lineas
      clearAllBusLines(); map.closePopup();
      let quedan = 0; busLayerGroup.eachLayer(x => { if (x._busLineId === 'parada-suelta') quedan++; });
      out.sueltasTrasQuitar = quedan;
      return out;
    });
    ok(r.otraLinea > 50 && r.ninguna > 50 && r.mal.length === 0,
      `de las ${r.primeraNoLaLleva} paradas del catálogo que su primera línea no lleva: con otra línea que la lleva (${r.otraLinea}), esa línea; con ninguna (${r.ninguna}), la parada sola; y su marcador y su globo (seis de cada)`, r);
    ok(r.sueltasTrasQuitar === 0, '«Quitar todas» quita también la parada que se pintó sola', r);
  });

  await seccion('7. «Paradas cerca», del catálogo', async () => {
    const r = await p.evaluate(() => {
      const cat = busTodasLasParadas();
      const k = s => s.lat.toFixed(4) + ',' + s.lng.toFixed(4);
      let lugares = 0; const mal = [];
      for (const pl of places) {
        const v = findNearbyBusStops(pl.lat, pl.lng);
        const por = {};
        // dos paradas del catalogo en el mismo punto: una fila, la primera, con las lineas de las dos (como el buscador)
        cat.forEach(e => { const d = haversineMeters(pl.lat, pl.lng, e.stop.lat, e.stop.lng); if (d <= 1500) {
          (por[k(e.stop)] = por[k(e.stop)] || { d, lineas: new Set() }); e.lines.forEach(l => por[k(e.stop)].lineas.add(l.id)); } });
        const esperadas = Object.entries(por).sort((a, b2) => a[1].d - b2[1].d).slice(0, 8);
        if (!esperadas.length && !v.length) continue;
        lugares++;
        const bienLista = v.length === esperadas.length && v.every((x, i) => Math.abs(x.dist - esperadas[i][1].d) < 0.01 &&
          x.lines.length === esperadas[i][1].lineas.size && x.lines.every(l => esperadas[i][1].lineas.has(l.id)));
        if (!bienLista) mal.push(pl.id);
      }
      const drago = places.find(q => q.id === 'icod');   // el Drago Milenario, en Icod de los Vinos
      const icod = drago && findNearbyBusStops(drago.lat, drago.lng).find(x => x.stop.nombre === 'Matadero');
      return { lugares, mal: mal.slice(0, 8), malos: mal.length, matadero: icod ? icod.lines.map(l => l.numero) : null };
    });
    ok(r.lugares > 1000 && r.malos === 0 && !!r.matadero && r.matadero.indexOf('360') >= 0,
      `en los ${r.lugares} lugares con parada a menos de 1,5 km: las ocho más cercanas del catálogo, con todas sus líneas (en el Matadero de Icod, también la 360)`, r);
  });

  await seccion('8. Sin datos/titsa.js', async () => {
    const s = await abrir({ nombre: 'sin titsa', sinTitsa: true });
    const r = await s.p.evaluate(async L => {
      const espera = ms => new Promise(r => setTimeout(r, ms));
      const out = { sinDatos: TITSA_SIN_DATOS, lineas: TITSA_LINES.length, mal: [] };
      routeOrigin = places.find(q => q.id === 'ciudad-puerto-cruz'); routeDest = places.find(q => q.id === 'ciudad-laguna');
      for (const l of L) {
        setLang(l); await calculateBusPlan(); await espera(30);
        const tarjeta = document.getElementById('route-bus-detail').textContent;
        if (!busPanelOpen) toggleBusPanel(); await espera(150);
        const panel = document.getElementById('bus-lines-list').textContent.trim();
        closeBusPanel();
        if (tarjeta !== tx('busSinDatos') || panel !== '⚠️ ' + tx('busSinDatos') || !tx('busSinDatos')) out.mal.push(l + ': ' + tarjeta.slice(0, 60) + ' | ' + panel.slice(0, 60));
      }
      setLang('es');
      return out;
    }, IDIOMAS);
    await s.ctx.close();
    ok(r.sinDatos === true && r.lineas === 0 && r.mal.length === 0, 'la tarjeta de A→B y el panel de guaguas dicen que no se han podido cargar, en los once idiomas', r);
  });

  await seccion('9. «Cómo moverse»', async () => {
    const r = await p.evaluate(async L => {
      const espera = ms => new Promise(r => setTimeout(r, ms));
      const btn = document.getElementById('hm-toggle-btn');
      const card = document.getElementById('hm-card');
      if (card.style.display === 'none') btn.click();
      await espera(100);
      const out = { mal: [], textos: {} };
      for (const l of L) {
        setLang(l); await espera(80);
        const t = card.textContent;
        out.textos[l] = [...card.querySelectorAll('.hm-text')].map(x => x.textContent);
        if (/922 239 942|Cabify/.test(t) || !/112/.test(t) || !/091/.test(t) || !/062/.test(t)) out.mal.push(l);
      }
      setLang('es'); btn.click();
      return out;
    }, IDIOMAS);
    ok(r.mal.length === 0, 'en los once idiomas: 112, 091 y 062; ni el teléfono de «Policía Turística» ni Cabify', r.mal);
    const es = (r.textos.es || []).join(' | ');
    ok(/tarjeta bancaria o móvil sin contacto/.test(es) && /Uber tiene disponibilidad muy limitada/.test(es) && /Policía Nacional: 091 · Guardia Civil: 062/.test(es),
      'en castellano: el pago sin contacto, Uber y los teléfonos de la lista de emergencias del Cabildo', es.slice(0, 300));
    const distintos = IDIOMAS.filter(l => l !== 'es').filter(l => (r.textos[l] || []).some((x, i) => x === (r.textos.es || [])[i]));
    ok(distintos.length === 0, 'y en los otros diez, cada texto en su idioma (ninguno igual al castellano)', distintos);
  });

  ok(erroresPagina.length === 0, 'ningún error de página', erroresPagina);
  await ctx.close();
  await b.close();
  console.log('\n' + bien + ' bien, ' + mal + ' mal');
  process.exit(mal ? 1 : 0);
})().catch(e => { console.error('ERROR', e); process.exit(2); });
