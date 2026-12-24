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
 * Y lo que decidió Jerome de esa lectura (nota 122, 8 de diciembre de 2026):
 *   · al tocar una línea, el panel de guaguas se cerraba (sección 10);
 *   · un tramo en guagua de «Organice su día» no decía dónde subir, cambiar ni bajar (sección 11);
 *   · las 45 líneas de pocas salidas esperaban «la media» (hasta 60 min) y no la salida de verdad, y no decían a qué
 *     hora pasaban (sección 12, con datos/titsa-horarios.json, del GTFS de TITSA; las demás secciones, sin él).
 * Y lo que decidió Jerome de la 122 (nota 124, 9 de diciembre de 2026):
 *   · 30 líneas más con salidas de verdad: las de frecuencia que salen pocas veces (sección 12, ahora 75);
 *   · A→B ofrecía subir en Aguamansa a la 348 que baja al Puerto, y no para: donde no recoge o no deja (sección 13);
 *   · la tarjeta sin guagua decía «Sin conexión», que se lee como sin internet: «Sin guagua» (sección 13).
 * Y lo que decidió Jerome de la 124 (nota 125, 11 de diciembre de 2026):
 *   · las frecuencias del panel, del horario de TITSA que rehace el robot (sección 14);
 *   · las otras 106 líneas, leídas en la web de TITSA: donde no recogen o no dejan, 17 líneas (sección 13);
 *   · la directa que se queda fuera solo por la espera y llega poco después: «Alternativa directa» (sección 14).
 * Y lo que decidió Jerome de la 125 (nota 127, 11 de diciembre de 2026: «Si a las 3 arréglalo»):
 *   · las notas de TITSA que son solo de los laborables, solo los laborables (secciones 13 y 15);
 *   · las paradas por las que una línea de frecuencia no pasa en un sentido (noPasa, del GTFS): ni subir ni bajar
 *     allí, y la parada de al lado que sí (secciones 13 y 15);
 *   · la directa que se queda fuera por la espera y llega antes que el transbordo, como plan (sección 15).
 * Y lo que decidió Jerome de la 127 (nota 128, 12 de diciembre de 2026: «Si a las dos preguntas»):
 *   · los recorridos de las líneas de frecuencia, del GTFS de TITSA y con sus dos sentidos: la vuelta por sus calles
 *     (la 102 hacia el Puerto, por Chamberí), lo que tarda la guagua tramo a tramo y lo que se dibuja (sección 16);
 *   · los botones del aeropuerto, con las líneas que paran allí, como A→B (sección 16);
 *   · y el fichero de los horarios, con la huella del recorrido con el que se hizo (secciones 15 y 16).
 * Y lo que decidió Jerome de la 128 (nota 132, 12 de diciembre de 2026: «3 preguntas (recomiendo sí a las tres, cada
 * una en otra nota) si»):
 *   · una línea de frecuencia no se ofrece el día que, en el horario de TITSA, no sale ninguna de sus guaguas, y la
 *     tarjeta dice el primer día que sale (sección 17).
 * Y lo que decidió Jerome de la 132 (nota 134, 12 de diciembre de 2026: «Si a las 3 pregunta !»):
 *   · fuera de A→B, «Hoy no sale» de esa línea en el panel de las guaguas, en el globo de cada parada y en
 *     «Paradas cerca» (sección 18).
 * Y lo que decidió Jerome de la 134 (nota 137, 13 de diciembre de 2026: «Si pero tiene que verificar cuando empieza a
 * salir y tener un bot que actualiza las informaciones!»):
 *   · «Hoy no sale» también de las líneas de pocas salidas, y de todas, cuándo vuelve a salir: el día y la hora de su
 *     primera salida, del fichero del robot de los horarios (sección 19).
 * Y lo que decidió Jerome el 17 de diciembre de 2026 («Si hazlo»): en el globo de una parada y en «Paradas cerca», la
 *   hora es la de ESA parada (la de las de pocas salidas, de sus viajes del fichero; esta prueba la saca aparte, del
 *   fichero guardado), no la de la salida de la línea; sin hora si su recorrido no lleva esa parada, y en las de
 *   frecuencia, que solo traen la de su cabecera, solo el día. El panel de las guaguas sigue con la de la salida
 *   (sección 19).
 * Y lo que decidió Jerome de la 137 (nota 139, 14 de diciembre de 2026: «Sí, que lo haga»):
 *   · en A→B, una línea de frecuencia solo en sus horas de TITSA: las ventanas de servicio que escribe el robot de los
 *     horarios, en el sentido del viaje y a la hora de subir; la tarjeta sin guagua dice las que le quedan (sección 20;
 *     la 17, sin ellas).
 * Y desde el 24 de diciembre de 2026 (nota 151): un día que el fichero de TITSA no trae. El del 22 acababa el 24, y la
 *   madrugada de Navidad A→B ofrecía la 711 y la 104, suspendidas, y por la mañana guaguas antes de las 08:10: los
 *   festivos, los días de las de frecuencia y los avisos de TITSA y del tranvía (sección 23).
 * Y desde el 16 de diciembre de 2026 (Jerome: «Solución correcta no un parche temporal»): las secciones con el horario
 * de TITSA (12 y 14 a 20) usan el horario y los recorridos guardados en tools/pruebas/guaguas/, los de main del 15 de
 * diciembre de 2026 (014230c: el GTFS de TITSA de ese día, con el que esta prueba daba 83 de 83). El fichero de cada
 * día no siempre trae los días que esas secciones necesitan: el 16 de diciembre, TITSA solo daba completo del
 * miércoles 16 al lunes 21, sin un miércoles que no fuera el primer día, y tres secciones no podían mirar nada. El
 * fichero del día lo miran sus propias herramientas en cada vuelta del robot, y aquí, la sección 21 (que la app lo
 * carga y que está hecho con los recorridos de datos/titsa.js).
 *
 * QUE MIRA: eso, sección a sección, en los once idiomas donde hay texto, y que no haya errores de página.
 *
 *     node tools/probar_guaguas.js [puerto]
 */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const fs = require('fs'), path = require('path');
/* el horario y los recorridos guardados para las secciones con el horario de TITSA (12 y 14 a 20): los de main del
   15-12-2026 (014230c), idénticos byte a byte a los de entonces */
const GUARDADO = path.join(__dirname, 'pruebas', 'guaguas');
const H_GUARDADO = fs.readFileSync(path.join(GUARDADO, 'titsa-horarios-2026-12-15.json'), 'utf8');
const T_GUARDADO = fs.readFileSync(path.join(GUARDADO, 'titsa-2026-12-15.js'), 'utf8');
/* nota 128: los recorridos (los guardados, con los que se hizo el horario guardado), sin hidratar (las claves de cada línea), y su huella: FNV-1a de 32 bits de
   las claves separadas por comas, en hexadecimal, como la escriben el robot de los horarios (tools/gtfs_horarios.py,
   huella) y la app (busHuella) */
const RED = (() => {
  const t = T_GUARDADO, o = {};
  for (const m of t.matchAll(/id:"(bus-[^"]+)",[\s\S]*?\bparadas:\[([^\]]*)\]/g)) o[m[1]] = [...m[2].matchAll(/"([^"]+)"/g)].map(x => x[1]);
  return o;
})();
const huella = claves => {
  let h = 0x811c9dc5;
  for (const c of claves.join(',')) { h ^= c.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return ('0000000' + h.toString(16)).slice(-8);
};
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
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium' });
  async function abrir(op) {
    op = op || {};
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'es-ES',
      serviceWorkers: 'block', reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    p.on('pageerror', e => erroresPagina.push((op.nombre || '') + ': ' + e.message));
    await p.route(u => new URL(u).origin !== ORIGEN, r => r.abort());
    if (op.sinTitsa) await p.route('**/datos/titsa.js', r => r.abort());
    // con el horario guardado, sus recorridos (16-12-2026): el par con el que se hizo
    else if (op.conHorarios && !op.delDia) await p.route('**/datos/titsa.js', r => r.fulfill({ status: 200, contentType: 'application/javascript; charset=utf-8', body: T_GUARDADO }));
    // el horario de TITSA (nota 122): solo en las secciones del horario; las demás, sin él, como sin conexión (lo de antes)
    if (!op.conHorarios) await p.route('**/datos/titsa-horarios.json', r => r.abort());
    // el fichero del día con algo más (sección 22: unos «festivos» de prueba)
    else if (op.delDia && (op.horariosMas || op.horariosSin)) await p.route('**/datos/titsa-horarios.json', async r => {
      const h = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'titsa-horarios.json'), 'utf8'));
      Object.assign(h, op.horariosMas || {});
      for (const k of op.horariosSin || []) delete h[k];
      await r.fulfill({ status: 200, contentType: 'application/json; charset=utf-8', body: JSON.stringify(h) });
    });
    else if (!op.delDia) await p.route('**/datos/titsa-horarios.json', async r => {
      if (op.horariosTarde) await new Promise(x => setTimeout(x, op.horariosTarde));
      let body = H_GUARDADO;
      if (op.horariosMas || op.horariosSin) {
        // nota 125: el fichero de verdad con algo mas («frecuencias»); nota 127: o con algo menos («no_pasa»)
        const h = JSON.parse(H_GUARDADO);
        Object.assign(h, op.horariosMas || {});
        for (const k of op.horariosSin || []) delete h[k];
        body = JSON.stringify(h);
      }
      await r.fulfill({ status: 200, contentType: 'application/json; charset=utf-8', body });
    });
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
      // nota 128: el tiempo, por las paradas del sentido 1 (el de las circulares, y el de ir de la primera hacia delante)
      const T = (l, a, c) => busTimeBetween(l, a, c, 1);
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
      // primera vez que pasa por la de bajar (hasta la nota 121, la ultima). Nota 128: las veces que pasa en el sentido 1
      // (el recorrido de una de frecuencia lleva los dos sentidos, y una parada puede estar una vez por sentido: esa no
      // es pasar dos veces), desde la primera parada por la que pasa en ese sentido
      const soloEsta = (arr, l, q) => arr.filter(x => clave(x.stop) === clave(q))
        .map(x => Object.assign({}, x, { lines: x.lines.filter(y => y.line.id === l.id) })).filter(x => x.lines.length);
      for (const l of TITSA_LINES) {
        if (busEsCircular(l)) continue;
        const i0 = l.paradas.findIndex((q, i) => !busNoPasa(l, i, 1));
        if (i0 < 0) continue;
        const vistos = {};
        l.paradas.forEach((q, i) => { if (!busNoPasa(l, i, 1)) (vistos[clave(q)] = vistos[clave(q)] || []).push(i); });
        const v = Object.values(vistos).find(x => x.length > 1 && x[0] > i0);
        if (!v) continue;
        const o = l.paradas[i0], d = l.paradas[v[0]];
        if (vistos[clave(o)].length > 1 || haversineKm(o.lat, o.lng, d.lat, d.lng) < 1.2) continue;
        const oS = soloEsta(paradasPorLinea(o.lat, o.lng), l, o), dS = soloEsta(paradasPorLinea(d.lat, d.lng), l, d);
        if (!oS.length || !dS.length) continue;
        const plan = findBestBusPlan(oS, dS, { cualquierHora: true });
        if (!plan.direct) continue;
        out.repetidas++;
        const primera = T(l, i0, v[0]), ultima = T(l, i0, v[v.length - 1]);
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
      /* el directo: del Puerto de la Cruz a La Orotava (la 363). Hasta la nota 127 era del Puerto a La Laguna, con la
         100, que en el GTFS de TITSA no para en La Laguna en 9 de cada 10 viajes: ahora no se ofrece alli (noPasa) */
      const pares = [['ciudad-puerto-cruz', 'ciudad-orotava']];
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
    // nota 128: desde que los recorridos de las de frecuencia llevan sus paradas de verdad (y el globo solo dice una de
    // frecuencia si para alli), quedan menos sin ninguna linea que la lleve: 43 con el GTFS del 8 de diciembre de 2026
    ok(r.otraLinea > 50 && r.ninguna > 20 && r.mal.length === 0,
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

  /* Nota 122 (lo que decidió Jerome de la 121), 1: al tocar una línea, el panel de guaguas se queda abierto. Con
     toques de verdad (tap de Playwright, móvil de 390 px), con el teclado, y lo que lo cierra: su ✕, el mapa y una
     parada del buscador. */
  await seccion('10. El panel de guaguas se queda abierto al tocar una línea', async () => {
    const estado = () => p.evaluate(() => ({
      abierto: !!busPanelOpen && document.getElementById('bus-panel').classList.contains('open'),
      lineas: [...busActiveLines], foco: document.activeElement ? document.activeElement.id : null }));
    const abre = async () => { if (!(await estado()).abierto) { await p.evaluate(() => toggleBusPanel()); await p.waitForTimeout(300); } };
    await p.evaluate(() => { map.closePopup(); clearAllBusLines(); closeNearbyStops(); closeBusPanel(); });
    await abre();
    const items = p.locator('#bus-lines-list .bus-line-item');
    const ids = await items.evaluateAll(xs => xs.map(x => x.id));
    const a = ids[0], z = ids[150];
    // en su número: en medio de la línea puede caer su enlace a la tarifa, que no la pone (a propósito)
    await items.nth(0).locator('.bus-line-badge').tap(); await p.waitForTimeout(400);
    const tras1 = await estado();
    await items.nth(150).scrollIntoViewIfNeeded();
    await items.nth(150).locator('.bus-line-badge').tap(); await p.waitForTimeout(400);
    const tras2 = await estado();
    const vista = await p.evaluate(id => {
      const it = document.getElementById(id), c = document.getElementById('bus-lines-list');
      const r = it.getBoundingClientRect(), rc = c.getBoundingClientRect();
      return r.top >= rc.top - 1 && r.bottom <= rc.bottom + 1;
    }, z);
    const dibujadas = await p.evaluate(() => { const s = new Set(); busLayerGroup.eachLayer(x => { if (x._busLineId) s.add(x._busLineId); }); return [...s]; });
    ok(tras1.abierto && tras2.abierto && tras2.lineas.length === 2 && dibujadas.length === 2 && vista,
      'con el dedo: dos líneas seguidas, el panel abierto, las dos en el mapa, y la segunda sigue a la vista en la lista', { tras1, tras2, dibujadas, vista });
    // con el teclado: Intro pone, Espacio quita; el panel abierto y el foco en la línea
    await p.evaluate(() => clearAllBusLines()); await p.waitForTimeout(200);
    await p.locator('#' + a).focus();
    await p.keyboard.press('Enter'); await p.waitForTimeout(300);
    const conIntro = await estado();
    const ariaIntro = await p.locator('#' + a).getAttribute('aria-pressed');
    await p.keyboard.press(' '); await p.waitForTimeout(300);
    const conEspacio = await estado();
    const ariaEspacio = await p.locator('#' + a).getAttribute('aria-pressed');
    ok(conIntro.abierto && conIntro.foco === a && ariaIntro === 'true' && conIntro.lineas.length === 1 &&
       conEspacio.abierto && conEspacio.foco === a && ariaEspacio === 'false' && conEspacio.lineas.length === 0,
      'con el teclado: Intro la pone y Espacio la quita, con el panel abierto y el foco en la línea', { conIntro, ariaIntro, conEspacio, ariaEspacio });
    // lo que lo cierra: su ✕, tocar el mapa y una parada del buscador (para verla en el mapa)
    await p.locator('#bus-panel .bus-panel-close').tap(); await p.waitForTimeout(300);
    const conX = (await estado()).abierto;
    await abre();
    const caja = await p.evaluate(() => { const r = document.getElementById('bus-panel').getBoundingClientRect(); return { top: r.top, bottom: r.bottom }; });
    await p.touchscreen.tap(195, Math.round((caja.bottom + 844) / 2)); await p.waitForTimeout(300);
    const conMapa = (await estado()).abierto;
    await abre();
    await p.fill('#bus-search-input', 'radazul'); await p.evaluate(() => onBusSearchInput()); await p.waitForTimeout(200);
    await p.locator('#bus-lines-list .bus-stop-result').first().tap(); await p.waitForTimeout(1500);
    const conParada = await estado();
    const globo = await p.evaluate(() => { const g = document.querySelector('.leaflet-popup-content'); return g ? g.textContent.indexOf('Radazul') >= 0 : false; });
    ok(!conX && !conMapa && !conParada.abierto && globo, 'lo cierran su ✕, tocar el mapa y una parada del buscador (con su globo)', { conX, conMapa, conParada, globo });
    await p.evaluate(() => { map.closePopup(); clearAllBusLines(); clearBusSearch(); closeBusPanel(); });
  });

  /* Nota 122, 3: en «Organice su día», cada tramo en guagua dice dónde subir y bajar (y con transbordo, dónde cambiar),
     con los nombres del plan de findBestBusPlan, como la tarjeta de A→B. Con el azar fijado: cada tarjeta, medio día
     y día completo, dos veces. */
  await seccion('11. «Organice su día» en guagua: dónde subir y bajar', async () => {
    const r = await p.evaluate(async L => {
      const espera = ms => new Promise(r => setTimeout(r, ms));
      let v = 7; const azar = Math.random; Math.random = () => { v = (v * 16807) % 2147483647; return (v - 1) / 2147483646; };
      const out = { itinerarios: 0, conLinea: 0, transbordos: 0, aPie: 0, mal: [], idiomas: {} };
      const elegir = plan => { let best = plan.direct; if (plan.transfer && (!plan.direct || plan.transfer.totalMin < plan.direct.totalMin - 5)) best = plan.transfer; return best; };
      let muestra = null;
      for (const c of DP_CARDS) for (const tiempo of ['halfday', 'fullday']) for (let k = 1; k <= 2; k++) {
        dpiReset(); dpiTime = tiempo; dpiSelectedZones = [c.id]; dpiZone = c.id; dpiZona = 'igual'; dpiTransport = 'guagua';
        dpiGenerate(); out.itinerarios++;
        const st = dpCurrentStops.slice();
        [...document.querySelectorAll('#dpi-itinerary .dp-separator')].forEach((s, i) => {
          const n = s.querySelectorAll('.line-badge').length, pz = s.querySelector('.dp-sep-paradas');
          if (!n) { out.aPie++; if (pz) out.mal.push('sin línea y con paradas: ' + st[i].id); return; }
          out.conLinea++;
          const best = elegir(findBestBusPlan(dpParadas(st[i]), dpParadas(st[i + 1]), { cualquierHora: true }));
          const debe = best.type === 'transfer'
            ? tx('busSubaCambieBaje', { a: best.boardStop.nombre, c: best.transferStop.nombre, b: best.alightStop.nombre })
            : tx('busSubaBaje', { a: best.boardStop.nombre, b: best.alightStop.nombre });
          if (best.type === 'transfer') out.transbordos++;
          if (!pz || pz.textContent !== debe) out.mal.push(st[i].id + ' > ' + st[i + 1].id + ': ' + (pz ? pz.textContent : '(nada)') + ' ≠ ' + debe);
          if (best.type === 'transfer' && !muestra) muestra = { c: c.id, tiempo, k, i };
        });
        if (muestra && !muestra.st) muestra.st = st.slice();
      }
      /* en los once idiomas: el itinerario con transbordo de la muestra, otra vez a la vista (dpiRenderResult), y cada
         tramo con línea con el texto de su idioma */
      if (muestra) {
        dpiTime = muestra.tiempo; dpiTransport = 'guagua';
        for (const l of L) {
          setLang(l); await espera(60); dpiRenderResult(muestra.st);
          const st = dpCurrentStops, vistos = [], debe = [];
          [...document.querySelectorAll('#dpi-itinerary .dp-separator')].forEach((s, i) => {
            if (!s.querySelectorAll('.line-badge').length) return;
            const best = elegir(findBestBusPlan(dpParadas(st[i]), dpParadas(st[i + 1]), { cualquierHora: true }));
            vistos.push((s.querySelector('.dp-sep-paradas') || {}).textContent || '');
            debe.push(best.type === 'transfer'
              ? tx('busSubaCambieBaje', { a: best.boardStop.nombre, c: best.transferStop.nombre, b: best.alightStop.nombre })
              : tx('busSubaBaje', { a: best.boardStop.nombre, b: best.alightStop.nombre }));
          });
          out.idiomas[l] = { vistos, debe };
        }
      }
      setLang('es'); Math.random = azar;
      return out;
    }, IDIOMAS);
    ok(r.itinerarios === 56 && r.conLinea > 100 && r.transbordos > 10 && r.mal.length === 0,
      `en ${r.itinerarios} itinerarios, los ${r.conLinea} tramos con línea dicen dónde subir y bajar (${r.transbordos} con transbordo, también dónde cambiar), como el plan; los ${r.aPie} a pie o sin guagua, nada`, r.mal.slice(0, 4));
    const es = (r.idiomas.es || {}).vistos || [];
    const malIdioma = IDIOMAS.filter(l => { const x = r.idiomas[l]; return !x || !x.vistos.length || JSON.stringify(x.vistos) !== JSON.stringify(x.debe) ||
      (l !== 'es' && x.vistos.some((t, i) => t === es[i])); });
    ok(Object.keys(r.idiomas).length === IDIOMAS.length && malIdioma.length === 0, 'un itinerario con transbordo, en los once idiomas: cada tramo, con el texto de su idioma', malIdioma);
  });


  /* Nota 122 (lo que decidió Jerome de la 121), 2: «verifica los horarios exacto para estar preciso». Las 45 líneas de
     pocas salidas (75 desde la nota 124), con las salidas de verdad de datos/titsa-horarios.json (del GTFS de TITSA). En su propia página, con
     el fichero; las otras secciones van sin él, como sin conexión, que es lo de antes. El día, un miércoles de dentro de
     las fechas del fichero (lo rehace un robot: las cuentas salen del fichero, no van escritas aquí), y la hora, la de
     cada caso. */
  await seccion('12. Las salidas de verdad: el horario de TITSA', async () => {
    // un miércoles de dentro de las fechas del fichero, con su martes y su jueves dentro también
    const H = JSON.parse(H_GUARDADO);
    const nDias = Math.round((Date.parse(H.hasta) - Date.parse(H.desde)) / 864e5);
    let DIA = null;
    for (let k = 1; k + 1 <= nDias && !DIA; k++) {
      const d = new Date(Date.parse(H.desde + 'T12:00:00Z') + k * 864e5);
      if (d.getUTCDay() === 3) DIA = d.toISOString().slice(0, 10);
    }
    ok(!!DIA, 'un miércoles con su martes y su jueves en las fechas del horario guardado: ' + DIA, [H.desde, H.hasta]);
    if (!DIA) return;
    // las horas de los casos salen del fichero (lo rehace el robot): la primera salida de la 348 del Puerto de la Cruz ese
    // día (los viajes al revés de su recorrido empiezan en la última parada, la estación del Puerto)
    const kDia = Math.round((Date.parse(DIA) - Date.parse(H.desde)) / 864e5);
    const T348 = Math.min(...H.lineas['bus-348'].filter(v => v[0] === -1 && H.servicios[v[1]][kDia] === '1').map(v => Number(v[3].split(',')[0])));
    ok(Number.isFinite(T348) && T348 >= 300 && T348 < 1200, 'la 348 sale ese día del Puerto de la Cruz (a los ' + T348 + ' min): las horas de los casos salen de ahí', T348);
    if (!Number.isFinite(T348)) return;
    // a) la primera tarjeta espera al fichero (sin él, salía la estimación) y una que llega tarde se repinta sola
    const { ctx: c3, p: lenta } = await abrir({ nombre: 'horarios-lento', conHorarios: true, horariosTarde: 3500 });
    const tarde = await lenta.evaluate(async ([DIA, HORA]) => {
      const espera = ms => new Promise(r => setTimeout(r, ms));
      window.fechaCanaria = () => ({ iso: DIA, dia: 3 });
      const P = TITSA_LINES.find(l => l.id === 'bus-348').paradas;
      window.horaCanaria = () => HORA;
      routeOrigin = { lat: P[P.length - 1].lat, lng: P[P.length - 1].lng }; routeDest = { lat: P[0].lat, lng: P[0].lng };
      const t0 = Date.now();
      await calculateBusPlan();
      const sinFichero = { ms: Date.now() - t0, filas: document.querySelectorAll('#route-bus-detail .leg-horario').length };
      await espera(2500);
      return { sinFichero, despues: document.querySelectorAll('#route-bus-detail .leg-horario').length, cargado: !!TITSA_HORARIOS };
    }, [DIA, T348 - 90]);
    await c3.close();
    ok(tarde.sinFichero.filas === 0 && tarde.sinFichero.ms >= 2400 && tarde.sinFichero.ms < 3400 && tarde.cargado && tarde.despues === 1,
      'el fichero tarda 3,5 s: la tarjeta lo espera 2,5 s, sale como antes, y cuando llega se repinta con la hora', tarde);

    const { ctx: c2, p: q } = await abrir({ nombre: 'horarios', conHorarios: true });
    const primera = await q.evaluate(async ([DIA, HORA]) => {
      window.fechaCanaria = () => ({ iso: DIA, dia: 3 });
      const P = TITSA_LINES.find(l => l.id === 'bus-348').paradas;
      window.horaCanaria = () => HORA;
      routeOrigin = { lat: P[P.length - 1].lat, lng: P[P.length - 1].lng }; routeDest = { lat: P[0].lat, lng: P[0].lng };
      await calculateBusPlan();
      return { filas: document.querySelectorAll('#route-bus-detail .leg-horario').length, cargado: !!TITSA_HORARIOS };
    }, [DIA, T348 - 90]);
    ok(primera.cargado && primera.filas === 1, 'la primera tarjeta, con el fichero a tiempo: espera a que llegue y dice la hora', primera);

    const r = await q.evaluate(async ([L, dia, T348]) => {
      const out = { mal: [], casos: {} };
      const mal = (clave, que, det) => out.mal.push(clave + ': ' + que + (det !== undefined ? ' — ' + JSON.stringify(det).slice(0, 400) : ''));
      const h = await horariosCargar();
      // b) las líneas con horario son las de pocas salidas (las que no dicen «N min» ni «N h»), todas y solo ellas
      const esFrec = f => /(\d+(?:[.,]\d+)?)\s*h\b/.test(f.toLowerCase()) || /\d+\s*min/.test(f.toLowerCase());
      const fijas = TITSA_LINES.filter(l => /^bus-/.test(l.id) && !esFrec(String(l.frecuencia || ''))).map(l => l.id).sort();
      const conHorario = Object.keys(h.lineas).sort();
      out.casos.lineas = { fijas: fijas.length, conHorario: conHorario.length, sinHorario: Object.keys(h.sin_horario || {}) };
      if (JSON.stringify(fijas) !== JSON.stringify(conHorario)) mal('lineas', 'las líneas con horario no son las de pocas salidas', { fijas, conHorario });
      out.casos.dia = dia;
      window.fechaCanaria = () => ({ iso: dia, dia: 3 });
      const k0 = socDiasEntre(h.desde, dia), n = socDiasEntre(h.desde, h.hasta);

      // b2) las horas que dicen las frecuencias del panel («09:25 · vuelta 15:15», «23:30 · 01:05 · 03:05») son salidas de
      //     cabecera de esa línea en el fichero (hasta el 8-12-2026, la 975 decía 01:30 y la 342, vuelta 15:40)
      const hhmm = m => { const x = ((m % 1440) + 1440) % 1440; return String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0'); };
      const cabeceras = {};
      for (const id of conHorario) cabeceras[id] = new Set(h.lineas[id].map(v => hhmm(Number(v[3].split(',')[0]))));
      const horasMal = [];
      out.casos.frecuenciasConHora = [];
      for (const l of TITSA_LINES) {
        const hs = String(l.frecuencia || '').match(/\b\d{1,2}:\d{2}\b/g);
        if (!hs || !cabeceras[l.id]) continue;
        out.casos.frecuenciasConHora.push(l.id + ': ' + l.frecuencia);
        for (const x of hs) if (!cabeceras[l.id].has(x.padStart(5, '0'))) horasMal.push(l.id + ' ' + x);
      }
      if (horasMal.length || out.casos.frecuenciasConHora.length < 3) mal('frecuencias', 'las horas de las frecuencias del panel', { horasMal, con: out.casos.frecuenciasConHora });
      // c) la referencia, sacada a mano del fichero: la primera salida desde t de un viaje que pasa por iA y después por iB
      const dec = cad => { const t = []; let p = null; for (const x of cad.split(',')) { if (x === '') { t.push(null); continue; } p = p === null ? +x : p + (+x); t.push(p); } return t; };
      const ref = (lineId, iA, iB, t) => {
        let best = null;
        for (const [s, sid, i0, cad] of h.lineas[lineId]) {
          if (s !== (iB > iA ? 1 : -1)) continue;
          const tt = dec(cad), en = i => { const k = (i - i0) * s; return k >= 0 && k < tt.length ? tt[k] : null; };
          if (en(iA) === null || en(iB) === null) continue;
          for (let d = -1; d <= 1; d++) {
            if (k0 + d < 0 || k0 + d > n || h.servicios[sid][k0 + d] !== '1') continue;
            const sale = en(iA) + 1440 * d;
            if (sale >= t && (!best || sale < best.sale)) best = { sale, llega: en(iB) + 1440 * d };
          }
        }
        return best;
      };
      // d) las 75, en tramos de verdad (de la primera a la última parada de un viaje de cada sentido, y uno de en medio),
      //    a nueve horas del día, contra la referencia
      let comparados = 0;
      const malos = [];
      for (const lineId of conHorario) {
        const line = TITSA_LINES.find(l => l.id === lineId);
        const circ = busEsCircular(line);
        const tramos = [];
        for (const s of [1, -1]) {
          const v = h.lineas[lineId].find(x => x[0] === s);
          if (!v || (circ && s === -1)) continue;   // una circular no se hace hacia atrás (busTramoHasta)
          const tt = dec(v[3]), idx = tt.map((m, k) => m === null ? null : v[2] + k * s).filter(x => x !== null);
          if (idx.length >= 2) tramos.push([idx[0], idx[idx.length - 1]]);
          if (idx.length >= 4) tramos.push([idx[1], idx[idx.length - 2]]);
        }
        for (const [iA, iB] of tramos) for (const t of [0, 30, 300, 480, 600, 900, 1080, 1320, 1410]) {
          window.horaCanaria = () => t;
          const hoy = horariosHoy();
          const e = busSalida(line, iA, iB, circ, t, hoy), w = ref(lineId, iA, iB, t);
          comparados++;
          const bien = e && e.cubre && (w ? (e.sale === w.sale && e.llega === w.llega) : e.sale === null);
          if (!bien) malos.push({ lineId, iA, iB, t, app: e, ref: w });
        }
      }
      out.casos.comparados = comparados;
      if (malos.length) mal('lineas', 'la primera salida no es la del fichero', malos.slice(0, 5));
      // y un tramo que ningún viaje hace no une esas paradas: una línea que solo va en un sentido, al revés
      window.horaCanaria = () => 600;
      const L348 = TITSA_LINES.find(l => l.id === 'bus-348'), P = L348.paradas, ultimo = P.length - 1;
      const unSentido = conHorario.map(id => TITSA_LINES.find(l => l.id === id)).find(l => !busEsCircular(l) && !h.lineas[l.id].some(v => v[0] === -1));
      const nada = unSentido ? busSalida(unSentido, unSentido.paradas.length - 1, 0, false, 600, horariosHoy()) : null;
      out.casos.unSentido = unSentido && unSentido.id;
      if (!nada || nada.cubre !== false) mal('lineas', 'una línea que solo va en un sentido, al revés: ningún viaje (cubre false)', { linea: unSentido && unSentido.id, nada });
      // d2) las vueltas de las circulares con horario (nota 124): no se sube en la última parada, que es la primera (era
      //     subir a la guagua que acaba allí su recorrido), y la vuelta sigue como mucho BUS_PLAN.ESPERA_MAX_MIN después de
      //     llegar a la cabecera. Con la 122, el miércoles 9 a las 18:00, la 021 subía en Tacoronte a la que llega a las
      //     20:38, para seguir al día siguiente.
      const vueltasMal = [];
      let vueltas = 0;
      for (const lineId of conHorario) {
        const line = TITSA_LINES.find(l => l.id === lineId);
        if (!busEsCircular(line)) continue;
        const ult = line.paradas.length - 1;
        if (busTramoHasta(line, ult, [1], true) !== null || busTramoDesde(line, [ult], 1, true) !== null) vueltasMal.push(lineId + ': sube en la última parada');
        for (let iA = 2; iA < ult; iA++) for (const iB of new Set([1, Math.floor(iA / 2)])) {
          if (iB >= iA) continue;
          for (const t of [360, 600, 900, 1080, 1290]) {
            window.horaCanaria = () => t;
            const hoy = horariosHoy(), e = busSalida(line, iA, iB, true, t, hoy);
            if (!e || !e.cubre || e.sale === null) continue;
            vueltas++;
            const tr = busTramoHorario(line, iA, iB, true, hoy);
            let fin = null;
            for (let d = -1; d <= 1; d++) for (const v of tr.desdeA) {
              if (horariosVa(v, hoy.k0 + d) && horaDelViaje(v, iA) + 1440 * d === e.sale) { const f = horaDelViaje(v, ult) + 1440 * d; if (fin === null || f < fin) fin = f; }
            }
            if (fin === null || e.llega - fin > BUS_PLAN.ESPERA_MAX_MIN) vueltasMal.push({ lineId, iA, iB, t, sale: e.sale, fin, llega: e.llega });
          }
        }
      }
      out.casos.vueltas = vueltas;
      if (vueltasMal.length || vueltas < 100) mal('vueltas', 'las vueltas de las circulares', vueltasMal.slice(0, 5));

      // e) el planificador, en los casos de la nota (los del Teide y uno de madrugada), a horas sacadas del fichero
      const punto = st => ({ lat: st.lat, lng: st.lng });
      const plan = (a, b, t) => { window.horaCanaria = () => t; return findBestBusPlan(paradasPorLinea(a.lat, a.lng), paradasPorLinea(b.lat, b.lng)); };
      const mejor = pl => (pl.transfer && (!pl.direct || pl.transfer.totalMin < pl.direct.totalMin - 5)) ? pl.transfer : pl.direct;
      const T = ref('bus-348', ultimo, 0, 0) || { sale: NaN };   // la primera del Puerto al Parador ese día (el 9-12-2026, 09:30)
      const HA = T.sale - 90, HB = T.sale + 30, HC = T.sale - 270;
      out.casos.horas = { T348: T.sale, enNode: T348, HA, HB, HC };
      // la misma que la de Node, con la que se pusieron la hora de las dos primeras tarjetas
      if (T.sale !== T348) mal('planificador', 'la primera 348 del Puerto al Parador, la de la página y la de Node', out.casos.horas);
      // del Puerto al Parador hora y media antes: esa 348, 90 min de espera
      const a = mejor(plan(P[ultimo], P[0], HA)), wa = ref('bus-348', ultimo, 0, HA);
      out.casos.puertoParadorAntes = a && { linea: a.line && a.line.id, sale: a.salida && a.salida.sale, espera: a.waitMin, bus: a.busMin, total: a.totalMin, ref: wa };
      if (!wa || !a || a.type !== 'direct' || a.line.id !== 'bus-348' || !a.salida || a.salida.sale !== wa.sale || a.waitMin !== wa.sale - HA || a.busMin !== wa.llega - wa.sale)
        mal('planificador', 'del Puerto al Parador hora y media antes, la 348 de su hora', out.casos.puertoParadorAntes);
      // media hora después: si la siguiente sale dentro de BUS_PLAN.ESPERA_MAX_MIN, esa; si no, fuera de horario
      const b = plan(P[ultimo], P[0], HB), wb = ref('bus-348', ultimo, 0, HB);
      const bFuera = !wb || wb.sale - HB > BUS_PLAN.ESPERA_MAX_MIN;
      out.casos.puertoParadorDespues = { fueraEsperado: bFuera, direct: b.direct && b.direct.salida && b.direct.salida.sale, fuera: b.fueraDirectas.map(l => l.id), tramo: b.fueraTramos['bus-348'], ref: wb };
      if (bFuera ? (b.direct || b.transfer || b.fueraDirectas[0] !== L348 || !b.fueraTramos['bus-348'])
                 : (!b.direct || b.direct.line !== L348 || !b.direct.salida || b.direct.salida.sale !== wb.sale))
        mal('planificador', 'del Puerto al Parador media hora después de la 348', out.casos.puertoParadorDespues);
      // cuatro horas y media antes: sale dentro de 270 min, más de BUS_PLAN.ESPERA_MAX_MIN: fuera, con la de hoy
      const c = plan(P[ultimo], P[0], HC), wc = ref('bus-348', ultimo, 0, HC);
      if (!wc || wc.sale - HC <= BUS_PLAN.ESPERA_MAX_MIN || c.direct || c.fueraDirectas[0] !== L348)
        mal('planificador', 'cuatro horas y media antes, la 348 fuera de horario', { direct: !!c.direct, fuera: c.fueraDirectas.map(l => l.id), ref: wc });
      // … y si hay otro viaje (desde la nota 124, con la 343 con horario: por el sur y la 342), llega antes que la 348
      const otroC = mejor(c);
      out.casos.cuatroHorasAntes = { otro: otroC && { tipo: otroC.type, lineas: otroC.type === 'transfer' ? [otroC.line1.numero, otroC.line2.numero] : [otroC.line.numero],
        llega: Math.round(HC + otroC.totalMin) }, la348: wc && { sale: wc.sale, llega: wc.llega } };
      if (otroC && (!wc || HC + otroC.totalMin > wc.llega + 1e-9)) mal('planificador', 'cuatro horas y media antes, otro viaje que llega después que la 348', out.casos.cuatroHorasAntes);
      // del Parador al Puerto una hora antes de su vuelta (antes, con la ventana de 06:00 a 09:25, «fuera de horario»)
      const TD = ref('bus-348', 0, ultimo, 0), HD = TD ? TD.sale - 60 : 0;
      const d = TD && mejor(plan(P[0], P[ultimo], HD)), wd = TD && ref('bus-348', 0, ultimo, HD);
      out.casos.paradorPuerto = d && { hora: HD, linea: d.line && d.line.id, sale: d.salida && d.salida.sale, ref: wd };
      if (!wd || !d || d.type !== 'direct' || d.line.id !== 'bus-348' || !d.salida || d.salida.sale !== wd.sale) mal('planificador', 'del Parador al Puerto, la vuelta de la 348', out.casos.paradorPuerto);
      // la 342, del Parador a Los Cristianos, poco antes de que pase: a la hora del GTFS
      const L342 = TITSA_LINES.find(l => l.id === 'bus-342'), Q = L342.paradas;
      const iPar = Q.findIndex(x => /Parador/.test(x.nombre)), iCri = Q.findIndex(x => /^Los Cristianos$/.test(x.nombre));
      const T342 = iPar >= 0 && iCri >= 0 ? ref('bus-342', iPar, iCri, 0) : null, H342 = T342 ? T342.sale - 13 : 0;
      window.horaCanaria = () => H342;
      const e342 = T342 && busSalida(L342, iPar, iCri, false, H342, horariosHoy()), w342 = T342 && ref('bus-342', iPar, iCri, H342);
      out.casos.paradorCristianos = { iPar, iCri, hora: H342, app: e342, ref: w342 };
      if (!T342 || !e342 || !w342 || e342.sale !== w342.sale) mal('planificador', 'la 342 del Parador a Los Cristianos', out.casos.paradorCristianos);
      // de madrugada: la primera 975 del Intercambiador pasada la medianoche es del día de servicio de ayer («25:05»)
      const L975 = TITSA_LINES.find(l => l.id === 'bus-975'), R = L975.paradas;
      let T975 = null;
      for (const [s, sid, i0, cad] of h.lineas['bus-975']) {
        if (s !== 1 || h.servicios[sid][k0 - 1] !== '1') continue;
        const tt = dec(cad), en = i => { const k = i - i0; return k >= 0 && k < tt.length ? tt[k] : null; };
        if (en(0) !== null && en(R.length - 1) !== null && en(0) >= 1440 && (T975 === null || en(0) - 1440 < T975)) T975 = en(0) - 1440;
      }
      const H975 = T975 === null ? 0 : Math.max(0, T975 - 35);
      window.horaCanaria = () => H975;
      const e975 = T975 === null ? null : busSalida(L975, 0, R.length - 1, false, H975, horariosHoy());
      const w975 = T975 === null ? null : ref('bus-975', 0, R.length - 1, H975);
      out.casos.n975 = { T975, hora: H975, app: e975, ref: w975 };
      if (T975 === null || !e975 || !w975 || e975.sale !== w975.sale || w975.sale !== T975)
        mal('planificador', 'la 975 pasada la medianoche: la del día de servicio de ayer', out.casos.n975);
      // un transbordo con un tramo con horario: de Santa Cruz al Parador dos horas y media antes de la 348 (07:00 el 9-12)
      const HT = T.sale - 150;
      const t = mejor(plan(R[0], P[0], HT));
      out.casos.santaCruzParador0700 = t && { tipo: t.type, l1: t.line1 && t.line1.id, l2: t.line2 && t.line2.id, w1: t.waitMin1, b1: t.busMin1, w2: t.waitMin2, s1: t.salida1 && t.salida1.sale, s2: t.salida2 && t.salida2.sale, walkA: t.walkAMin };
      if (!t || t.type !== 'transfer' || !t.salida2) mal('planificador', 'de Santa Cruz al Parador, un transbordo con una línea con horario en el segundo tramo', out.casos.santaCruzParador0700);
      else {
        const llega = HT + t.walkAMin + t.waitMin1 + t.busMin1;
        if (t.salida2.sale < llega + BUS_PLAN.CAMBIO_MIN - 1e-9 || Math.abs(t.waitMin2 - (t.salida2.sale - llega)) > 1e-9) mal('planificador', 'el segundo tramo sale después de llegar al cambio, y su espera es hasta esa salida', out.casos.santaCruzParador0700);
        const clave = x => x.lat.toFixed(4) + ',' + x.lng.toFixed(4);
        const idxs = (line, st) => line.paradas.map((x, i) => clave(x) === clave(st) ? i : -1).filter(i => i >= 0);
        const casa = idxs(t.line2, t.transferStop).some(i2 => idxs(t.line2, t.alightStop).some(iB => {
          const w2 = ref(t.line2.id, i2, iB, llega + BUS_PLAN.CAMBIO_MIN); return w2 && w2.sale === t.salida2.sale; }));
        if (!casa) mal('planificador', 'y es la del fichero', out.casos.santaCruzParador0700);
      }

      // f) la tarjeta, en los once idiomas: la fila de la hora, y fuera de horario las salidas con el nombre del día
      const espera = ms => new Promise(r => setTimeout(r, ms));
      const tarjeta = async (o, dd, hora) => { window.horaCanaria = () => hora; routeOrigin = punto(o); routeDest = punto(dd); await calculateBusPlan();
        return document.getElementById('route-bus-detail'); };
      const loc = { es:'es-ES', en:'en-GB', fr:'fr-FR', de:'de-DE', it:'it-IT', nl:'nl-NL', zh:'zh-CN', zht:'zh-TW', bg:'bg-BG', pl:'pl-PL', ro:'ro-RO' };
      const nombreDia = (l, dd) => new Intl.DateTimeFormat(loc[l], { weekday: 'long', timeZone: 'UTC' }).format(new Date(Date.parse(dia + 'T12:00:00Z') + dd * 86400000));
      // las salidas de iA (con iB después) del día de servicio k0 + dd, sacadas a mano del fichero, y el texto que tienen que dar
      const salidasDe = (lineId, iA, iB, dd) => {
        const kk = k0 + dd, o = [];
        if (kk < 0 || kk > n) return o;
        for (const [s2, sid, i0, cad] of h.lineas[lineId]) {
          if (s2 !== (iB > iA ? 1 : -1) || h.servicios[sid][kk] !== '1') continue;
          const tt = dec(cad), en = i => { const k = (i - i0) * s2; return k >= 0 && k < tt.length ? tt[k] : null; };
          if (en(iA) !== null && en(iB) !== null) o.push(en(iA));
        }
        return [...new Set(o)].sort((x, y) => x - y);
      };
      const listado = (lineId, numero, iA, iB, t, l) => {
        const fmt = xs => xs.slice(0, 4).map(hhmm).join(', ') + (xs.length > 4 ? ', …' : '');
        const hoyM = [...new Set(salidasDe(lineId, iA, iB, -1).map(x => x - 1440).filter(x => x >= t).concat(salidasDe(lineId, iA, iB, 0).filter(x => x >= t)))].sort((x, y) => x - y);
        if (hoyM.length) return numero + ' (' + fmt(hoyM) + ')';
        for (let dd = 1; dd <= 7 && k0 + dd <= n; dd++) { const xs = salidasDe(lineId, iA, iB, dd); if (xs.length) return numero + ' (' + nombreDia(l, dd) + ' ' + fmt(xs) + ')'; }
        return null;
      };
      const malIdioma = [];
      for (const l of L) {
        setLang(l); await espera(30);
        let det = await tarjeta(P[ultimo], P[0], HA);
        const filas = [...det.querySelectorAll('.leg-horario')].map(x => x.textContent);
        const esperado = tx('busHorarioTitsa', { l: '348', a: (a && a.salida && a.salida.parada.nombre) || P[ultimo].nombre, h: hhmm(T.sale) });
        if (filas.length !== 1 || filas[0] !== esperado || /\{[lah]\}/.test(esperado)) malIdioma.push({ l, filas, esperado });
        if (bFuera) {
          det = await tarjeta(P[ultimo], P[0], HB);
          const msg = det.textContent, lin = listado('bus-348', '348', ultimo, 0, HB, l);
          if (!lin || msg.indexOf(lin) < 0 || msg.indexOf(tx('busFueraHorario', { lineas: '' }).slice(0, 8)) !== 0) malIdioma.push({ l, msg, lin });
        }
        det = await tarjeta(P[ultimo], P[0], HC);
        const linC = listado('bus-348', '348', ultimo, 0, HC, l);
        // con otro viaje que llega antes (nota 124), ese viaje; si no, la 348 fuera de horario con su salida de hoy
        if (otroC ? (!det.querySelector('.leg') || (linC && det.textContent.indexOf(linC) >= 0)) : (!linC || det.textContent.indexOf(linC) < 0))
          malIdioma.push({ l, antes: det.textContent, lin: linC, otro: out.casos.cuatroHorasAntes });
      }
      setLang('es');
      if (malIdioma.length) mal('tarjeta', 'la tarjeta en algún idioma', malIdioma.slice(0, 3));
      // un transbordo que coge el mismo viaje más adelante llega a la vez: no es «alternativa»
      window.horaCanaria = () => HA;
      const empate = plan(P[ultimo], P[0], HA);
      await tarjeta(P[ultimo], P[0], HA);
      const aviso = document.getElementById('route-bus-warn');
      out.casos.avisoEmpate = { transbordo: empate.transfer && Math.round(empate.transfer.totalMin), directa: empate.direct && Math.round(empate.direct.totalMin),
        aviso: aviso.style.display === 'none' ? '' : aviso.textContent };
      if (empate.transfer && empate.direct && Math.round(empate.transfer.totalMin) === Math.round(empate.direct.totalMin) && out.casos.avisoEmpate.aviso.indexOf(tx('busAltTransbordo', { l1: '', l2: '', min: '' }).slice(0, 10)) >= 0)
        mal('tarjeta', 'una alternativa con transbordo que llega a la vez', out.casos.avisoEmpate);
      out.casos.tarjetaEs = { hora: (await tarjeta(P[ultimo], P[0], HA)).textContent, despues: (await tarjeta(P[ultimo], P[0], HB)).textContent };

      // g) fuera de las fechas del fichero, como antes: la estimación y la ventana de servicio
      const despues = new Date(Date.parse(h.hasta + 'T12:00:00Z') + 86400000).toISOString().slice(0, 10);
      window.fechaCanaria = () => ({ iso: despues, dia: new Date(despues + 'T12:00:00Z').getUTCDay() });
      const g1 = mejor(plan(P[ultimo], P[0], 480)), g2 = plan(P[0], P[ultimo], 900);   // la ventana de antes de la 348: de 06:00 a 09:25
      out.casos.fueraDeFechas = { hoy: horariosHoy(), espera: g1 && g1.waitMin, salida: g1 && g1.salida, vuelta: { direct: !!g2.direct, fuera: g2.fueraDeHorario.map(l => l.id) } };
      if (horariosHoy() !== null || !g1 || g1.salida || g1.waitMin !== parseFrequencyMinutes(L348.frecuencia) || g2.direct || g2.fueraDeHorario.indexOf(L348) < 0)
        mal('fechas', 'fuera de las fechas del fichero, lo de antes', out.casos.fueraDeFechas);
      window.fechaCanaria = () => ({ iso: dia, dia: 3 });

      // h) de una línea con horario, también otras paradas suyas a pie: un lugar cuya parada más cercana de la línea lleva
      //    menos de la cuarta parte de sus viajes del día; con las demás, la línea se coge en otra, antes
      window.horaCanaria = () => 600;
      const viajesEn = {};
      for (const id of conHorario) {
        const c = {};
        for (const v of horariosViajes(id).viajes) if (horariosVa(v, k0)) v.t.forEach((m, j) => { if (m !== null) { const i = v.i0 + j * v.s; c[i] = (c[i] || 0) + 1; } });
        viajesEn[id] = c;
      }
      let pobre = null;
      buscar: for (const pl of places) for (const e of paradasPorLinea(pl.lat, pl.lng)) for (const ol of e.lines) {
        const c = viajesEn[ol.line.id];
        if (!c) continue;
        const mx = Math.max(0, ...Object.values(c));
        if (mx >= 20 && (c[ol.stopIndex] || 0) < 0.25 * mx) { pobre = { pl, line: ol.line, idx: ol.stopIndex, mx }; break buscar; }
      }
      if (!pobre) out.casos.otrasParadas = 'ningún lugar con la parada más cercana de una línea con horario poco servida (nada que mirar)';
      else {
        const solo = es => es.map(x => ({ ...x, lines: x.lines.filter(y => y.line.id === pobre.line.id) })).filter(x => x.lines.length);
        const antes = solo(paradasPorLinea(pobre.pl.lat, pobre.pl.lng));
        const ahora = solo(paradasConHorario(pobre.pl.lat, pobre.pl.lng, paradasPorLinea(pobre.pl.lat, pobre.pl.lng), horariosHoy()));
        const c = viajesEn[pobre.line.id];
        // a la parada de la línea con más viajes que esté a más de 3 km
        const P2 = pobre.line.paradas;
        const destino = P2.map((x, i) => i).filter(i => haversineKm(P2[i].lat, P2[i].lng, pobre.pl.lat, pobre.pl.lng) > 3).sort((x, y) => (c[y] || 0) - (c[x] || 0))[0];
        const B = solo(paradasPorLinea(P2[destino].lat, P2[destino].lng));
        const pa = findBestBusPlan(antes, B).direct, pn = findBestBusPlan(ahora, B).direct;
        out.casos.otrasParadas = { lugar: pobre.pl.id, linea: pobre.line.id, parada: P2[pobre.idx].nombre, suyos: c[pobre.idx] || 0, max: pobre.mx,
          entradas: [antes.length, ahora.length], destino: P2[destino].nombre,
          antes: pa ? { sube: pa.boardStop.nombre, espera: Math.round(pa.waitMin), total: Math.round(pa.totalMin) } : null,
          ahora: pn ? { sube: pn.boardStop.nombre, espera: Math.round(pn.waitMin), total: Math.round(pn.totalMin) } : null };
        if (!(ahora.length > antes.length) || !pn || (pa && pn.totalMin > pa.totalMin))
          mal('otras', 'otras paradas de la línea a pie', out.casos.otrasParadas);
        if (pn && pa && pn.boardStop === pa.boardStop) mal('otras', 'con las otras paradas, sube en otra (la cercana lleva pocos viajes)', out.casos.otrasParadas);
      }

      // i) «Organice su día» no mira la hora: sus tramos, iguales con el fichero y sin él
      const lugares = places.filter(x => /^ciudad-/.test(x.id)).slice(0, 12);
      const tramos = () => { _dpTramos.clear(); const o = []; for (const x of lugares) for (const y of lugares) if (x !== y) o.push(JSON.stringify(dpTramo(x, y, 'guagua'), (k, v) => (v && v.paradas ? v.id : v))); return o; };
      window.horaCanaria = () => 600;
      const con = tramos();
      const guardado = TITSA_HORARIOS; TITSA_HORARIOS = null;
      const sin = tramos();
      TITSA_HORARIOS = guardado; _dpTramos.clear();
      out.casos.organiza = { tramos: con.length, distintos: con.filter((x, i) => x !== sin[i]).length };
      if (con.length < 100 || out.casos.organiza.distintos) mal('organiza', '«Organice su día», distinto con el fichero', out.casos.organiza);
      return out;
    }, [IDIOMAS, DIA, T348]);
    await c2.close();
    const de = (...k) => r.mal.filter(x => k.some(c => x.startsWith(c + ': ')));
    ok(de('frecuencias').length === 0 && (r.casos.frecuenciasConHora || []).length >= 3,
      'las horas de las frecuencias del panel (' + (r.casos.frecuenciasConHora || []).join(' · ') + ') son salidas de cabecera del fichero', de('frecuencias'));
    ok(de('lineas').length === 0 && r.casos.lineas && r.casos.lineas.fijas === 75 && r.casos.comparados > 400,
      'las 75 líneas de pocas salidas, con sus salidas de verdad: la primera salida de cada tramo es la del fichero (' + (r.casos.comparados || 0) + ' casos), de madrugada también', de('lineas').length ? de('lineas') : r.casos.lineas);
    ok(de('vueltas').length === 0 && r.casos.vueltas >= 100,
      'las vueltas de las circulares con horario (' + (r.casos.vueltas || 0) + '): no se sube en la última parada, y la vuelta sigue como mucho 4 horas después de llegar a la cabecera', de('vueltas'));
    ok(de('planificador').length === 0 && !!r.casos.puertoParadorAntes && !!r.casos.santaCruzParador0700,
      'el planificador, a horas sacadas del fichero: la 348 del Puerto (espera hasta su salida), fuera de horario después y, cuatro horas y media antes, fuera de horario o un viaje que llega antes que ella, su vuelta, la 342 por el Parador, la 975 pasada la medianoche y un transbordo con una línea con horario', de('planificador').length ? de('planificador') : r.casos);
    ok(de('tarjeta').length === 0 && !!r.casos.tarjetaEs,
      'la tarjeta, en los once idiomas: «Según el horario de TITSA…» y, fuera de horario, las salidas con el nombre del día; sin «alternativa» que llega a la vez', de('tarjeta').length ? de('tarjeta') : r.casos.tarjetaEs);
    ok(de('otras').length === 0 && !!r.casos.otrasParadas,
      'de una línea con horario, también otras paradas suyas a pie: donde la más cercana lleva pocos viajes, se sube en otra, antes', de('otras').length ? de('otras') : r.casos.otrasParadas);
    ok(de('fechas', 'organiza').length === 0 && !!r.casos.organiza,
      'fuera de las fechas del fichero, lo de antes; y «Organice su día», igual con el fichero y sin él', de('fechas', 'organiza').length ? de('fechas', 'organiza') : { fuera: r.casos.fueraDeFechas, organiza: r.casos.organiza });
  });

  /* Nota 124 (lo que decidió Jerome de la 122, el 9 de diciembre de 2026: «Si a los 3 y cambia la frase sin conexión
     recuerda en los 11 idiomas»). a) Donde la guagua no recoge o no deja, de la web de TITSA (el GTFS no lo trae):
     line.restricciones, bien puestas, y el planificador no ofrece subir ni bajar ahí, en A→B ni en «Organice su día»
     (todos los pares de paradas de esas líneas, contra una cuenta hecha aquí con sus datos). Sin ellas, A→B ofrecía
     subir en Aguamansa a la 348 que baja al Puerto, que no para. b) La tarjeta sin guagua dice «Sin guagua», en los
     once idiomas: decía «Sin conexión» (en inglés, «No connection»), que se lee como «sin internet». */
  await seccion('13. Donde la guagua no recoge o no deja, y la tarjeta «Sin guagua»', async () => {
    const r = await p.evaluate(async L => {
      const out = { mal: [], casos: {} };
      const mal = (clave, que, det) => out.mal.push(clave + ': ' + que + (det !== undefined ? ' — ' + JSON.stringify(det).slice(0, 400) : ''));
      // las siete de la nota 124 y las diez de la 125 (de las 106 que faltaban por leer)
      const LINEAS = ['bus-106', 'bus-325', 'bus-343', 'bus-348', 'bus-364', 'bus-611', 'bus-947',
        'bus-010', 'bus-020', 'bus-030', 'bus-040', 'bus-100', 'bus-102', 'bus-103', 'bus-108', 'bus-111', 'bus-460'].sort();
      const conR = TITSA_LINES.filter(l => Array.isArray(l.restricciones));
      out.casos.lineas = conR.map(l => l.numero + ' (' + l.restricciones.length + ')').sort();
      if (JSON.stringify(conR.map(l => l.id).sort()) !== JSON.stringify(LINEAS)) mal('datos', 'las diecisiete líneas con notas de TITSA', out.casos.lineas);
      // a1) cada tramo: su sentido, «subir» o «bajar», índices del recorrido con sus claves, en su sentido, y su cita
      for (const l of conR) for (const x of l.restricciones) {
        const P = l.paradas, n = P.length;
        const bien = (x.sentido === 1 || x.sentido === -1) && (x.no === 'subir' || x.no === 'bajar')
          && Number.isInteger(x.desde) && Number.isInteger(x.hasta) && x.desde >= 0 && x.hasta >= 0 && x.desde < n && x.hasta < n
          && (x.hasta - x.desde) * x.sentido >= 0 && Array.isArray(x.claves) && x.claves.length === 2
          && P[x.desde].stopId === x.claves[0] && P[x.hasta].stopId === x.claves[1]
          && typeof x.fuente === 'string' && x.fuente.indexOf('titsa.com, línea ' + l.numero + ' (') === 0 && /«[^»]{20,}»/.test(x.fuente);
        if (!bien) mal('datos', l.id + ': un tramo mal puesto', x);
      }
      // a2) todos los pares de paradas de esas líneas: el tramo se puede hacer si y solo si ninguna restricción lo impide
      //     (la cuenta de aquí, con los datos; la de la app, busTramoHasta y busTramoDesde). Nota 127: ni las paradas
      //     por las que no pasa (noPasa, del GTFS: esta página va sin el fichero), y las notas de los laborables, solo
      //     los laborables: un miércoles y un sábado, con el día puesto a mano
      const dentro = (x, k) => k >= Math.min(x.desde, x.hasta) && k <= Math.max(x.desde, x.hasta);
      const noPasa = (l, k, s) => (l.noPasa || []).some(x => x.sentido === s && dentro(x, k));
      const impide = (l, i, j, lab) => {
        const s = j > i ? 1 : -1;
        return noPasa(l, i, s) || noPasa(l, j, s)
          || l.restricciones.some(x => x.sentido === s && (lab || x.dias !== 'laborables') && ((x.no === 'subir' && dentro(x, i)) || (x.no === 'bajar' && dentro(x, j))));
      };
      const fc = window.fechaCanaria;
      out.casos.pares = {};
      const malos = [];
      for (const [nombre, dia, lab] of [['miércoles', { iso: '2026-12-16', dia: 3 }, true], ['sábado', { iso: '2026-12-19', dia: 6 }, false]]) {
        window.fechaCanaria = () => dia;
        _busSinDia = false;
        let pares = 0, quitados = 0;
        for (const l of conR) {
          if (busEsCircular(l)) { mal('datos', l.id + ' es circular: esta cuenta no vale para ella', l.id); continue; }
          const n = l.paradas.length;
          for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
            if (i === j) continue;
            pares++;
            const no = impide(l, i, j, lab);
            if (no) quitados++;
            const h = busTramoHasta(l, i, [j], false), d = busTramoDesde(l, [i], j, false);
            if (!!h === no || !!d === no || (h && h.idx !== j) || (d && d.idx !== i)) malos.push({ dia: nombre, l: l.id, i, j, no, h, d });
          }
        }
        out.casos.pares[nombre] = { pares, quitados };
      }
      window.fechaCanaria = fc;
      const pm = out.casos.pares;
      if (malos.length || !pm['miércoles'].quitados || !(pm['sábado'].quitados < pm['miércoles'].quitados)) mal('tramos', 'los tramos que se pueden hacer', malos.slice(0, 5));
      // a3) de Aguamansa al Puerto de la Cruz, en A→B y en «Organice su día» (lo de la pregunta 2 de la nota 122: «Hoy la
      //     tarjeta ofrecería subir en Aguamansa a la 348 de las 16:52 hacia el Puerto, y no paran»): sin sus
      //     restricciones, el tramo de la 348 de Aguamansa para abajo se puede hacer; con ellas, no, y ni A→B ni
      //     «Organice su día» suben a ella allí. Nota 128: desde que la 345 tiene sus dos sentidos y sus minutos del GTFS
      //     (Aguamansa está en los dos), los planes van en la 345 aun sin las restricciones: se mira el tramo, y que con
      //     ellas hay plan en guagua
      const L348 = TITSA_LINES.find(l => l.id === 'bus-348'), P = L348.paradas;
      const iAgu = P.findIndex(x => x.stopId === '4252'), iPto = P.length - 1;
      const enP = st => P.findIndex(x => x.lat === st.lat && x.lng === st.lng);
      const sube348 = pl => {   // los índices donde el plan sube a la 348, si la coge
        const o = [];
        for (const b of [pl.direct, pl.transfer]) {
          if (!b) continue;
          const tramos = b.type === 'transfer' ? [[b.line1, b.boardStop], [b.line2, b.transferStop]] : [[b.line, b.boardStop]];
          for (const [ln, st] of tramos) if (ln === L348) o.push(enP(st));
        }
        return o;
      };
      const plan = () => findBestBusPlan(paradasPorLinea(P[iAgu].lat, P[iAgu].lng), paradasPorLinea(P[iPto].lat, P[iPto].lng), { cualquierHora: true });
      const A = { id: 'p124-aguamansa', lat: P[iAgu].lat, lng: P[iAgu].lng }, B = { id: 'p124-puerto', lat: P[iPto].lat, lng: P[iPto].lng };
      const bajada = new Set(P.slice(iAgu, iPto).map(x => x.nombre)), subida = new Set(P.slice(0, iAgu).map(x => x.nombre));
      const dpSube = t => !!(t && t.lineas && t.lineas[0] === L348 && bajada.has(t.subir) && !subida.has(t.subir));
      const guardadas = L348.restricciones;
      L348.restricciones = undefined;
      _dpTramos.clear();
      const tramoSin = !!busTramoHasta(L348, iAgu, [iPto], false), sinR = sube348(plan()), dpSin = dpTramo(A, B, 'guagua');
      L348.restricciones = guardadas;
      _dpTramos.clear();
      const tramoCon = !!busTramoHasta(L348, iAgu, [iPto], false), plCon = plan(), conRes = sube348(plCon), dpCon = dpTramo(A, B, 'guagua');
      _dpTramos.clear();
      const ver = t => t && { lineas: (t.lineas || []).map(x => x.numero), subir: t.subir, bajar: t.bajar, aPie: !!t.aPie, sinGuagua: !!t.sinGuagua };
      out.casos.aguamansa = { iAgu, tramoSin, tramoCon, sinR, conR: conRes, dpSin: ver(dpSin), dpCon: ver(dpCon),
                              conPlan: plCon.direct ? plCon.direct.line.numero : (plCon.transfer ? plCon.transfer.line1.numero + '+' + plCon.transfer.line2.numero : null) };
      if (iAgu < 0 || !tramoSin) mal('aguamansa', 'sin sus restricciones, el tramo de la 348 de Aguamansa al Puerto se podía hacer', out.casos.aguamansa);
      if (tramoCon) mal('aguamansa', 'con ellas, el tramo de la 348 de Aguamansa al Puerto no se puede hacer', out.casos.aguamansa);
      if (conRes.some(i => i >= iAgu && i < iPto)) mal('aguamansa', 'con ellas, A→B no sube a la 348 de Aguamansa para abajo', out.casos.aguamansa);
      if (dpSube(dpCon)) mal('aguamansa', 'con ellas, «Organice su día» no sube a la 348 de Aguamansa para abajo', out.casos.aguamansa);
      if (!out.casos.aguamansa.conPlan || !dpCon || dpCon.aPie || dpCon.sinGuagua) mal('aguamansa', 'con ellas, hay plan en guagua de Aguamansa al Puerto', out.casos.aguamansa);
      // b) la tarjeta sin guagua: «Sin guagua», en los once idiomas, con el origen en el mar (ninguna parada cerca)
      const TITULO = { es: 'Sin guagua', en: 'No bus', fr: 'Pas de bus', de: 'Kein Bus', it: 'Nessun autobus', nl: 'Geen bus',
        zh: '没有公交', zht: '沒有公車', bg: 'Няма автобус', pl: 'Brak autobusu', ro: 'Fără autobuz' };
      out.casos.titulos = {};
      for (const l of L) {
        setLang(l);
        routeOrigin = { lat: 28.05, lng: -16.95 }; routeDest = { lat: P[iPto].lat, lng: P[iPto].lng };   // a 22 km de Los Cristianos, en el mar
        await calculateBusPlan();
        const s = document.getElementById('route-bus-summary').textContent;
        out.casos.titulos[l] = s;
        if (s !== TITULO[l] || tx('busNoDisponible') !== TITULO[l]) mal('titulo', l, { pinta: s, tx: tx('busNoDisponible'), esperado: TITULO[l] });
      }
      setLang('es');
      if (L.length !== 11 || Object.keys(TITULO).some(l => L.indexOf(l) < 0)) mal('titulo', 'los once idiomas de la app', L);
      return out;
    }, IDIOMAS);
    const de = (...k) => r.mal.filter(x => k.some(c => x.startsWith(c + ': ')));
    ok(de('datos').length === 0, 'las líneas con notas de TITSA (' + (r.casos.lineas || []).join(', ') + '): cada tramo, con su sentido, sus paradas y su cita', de('datos'));
    const pm = r.casos.pares || {}, cuenta = d => pm[d] ? pm[d].pares + ', ' + pm[d].quitados + ' quitados el ' + d : '-';
    ok(de('tramos').length === 0 && !!pm['miércoles'] && pm['miércoles'].quitados > 0,
      'todos los pares de paradas de esas líneas (' + cuenta('miércoles') + '; ' + cuenta('sábado') + '): no se sube ni se baja donde TITSA dice que no, '
      + 'las notas de los laborables solo los laborables, ni donde la línea no pasa (noPasa); y lo demás se puede', de('tramos'));
    ok(de('aguamansa').length === 0, 'de Aguamansa al Puerto de la Cruz: el tramo de la 348, sin las restricciones sí y con ellas no; y con ellas, ni A→B ni «Organice su día» suben a la 348 allí, y van en guagua ('
      + ((r.casos.aguamansa || {}).conPlan || '-') + ')', de('aguamansa').length ? de('aguamansa') : r.casos.aguamansa);
    ok(de('titulo').length === 0, 'la tarjeta sin guagua dice «Sin guagua» en los once idiomas (' + Object.values(r.casos.titulos || {}).join(' · ') + ')', de('titulo'));
  });

  /* Nota 125 (lo que decidió Jerome de la 124, el 11 de diciembre de 2026: «sí a las tres»). a) Las frecuencias del
     panel, del horario de TITSA: el robot escribe la frase de cada línea de salidas al día en «frecuencias» de
     datos/titsa-horarios.json, y el panel enseña esa en las fechas del fichero, en los once idiomas (una frase sin fila
     en FREQ_I18N, con la forma de cada idioma, la que mira tools/auditar_datos.js en las filas); fuera de ellas, o sin
     el fichero, la de datos/titsa.js; y si el fichero llega con el panel abierto, se repinta. b) «Alternativa
     directa»: la directa con horario que se queda fuera solo por la espera y llega menos de BUS_PLAN.DIRECTA_TARDE_MIN
     después del plan, debajo de él y con su hora; a las 05:00, del Puerto de la Cruz al Parador, la 348. */
  await seccion('14. Las frecuencias del horario de TITSA en el panel, y la «Alternativa directa»', async () => {
    const H = JSON.parse(H_GUARDADO);
    const nDias = Math.round((Date.parse(H.hasta) - Date.parse(H.desde)) / 864e5);
    let DIA = null;
    for (let k = 1; k + 1 <= nDias && !DIA; k++) {
      const d = new Date(Date.parse(H.desde + 'T12:00:00Z') + k * 864e5);
      if (d.getUTCDay() === 3) DIA = d.toISOString().slice(0, 10);
    }
    const ANTES = new Date(Date.parse(H.desde + 'T12:00:00Z') - 864e5).toISOString().slice(0, 10);
    ok(!!DIA, 'un miércoles en las fechas del horario guardado: ' + DIA, [H.desde, H.hasta]);
    if (!DIA) return;
    /* a) lo que trae el fichero en esta prueba: dos frases sin fila en FREQ_I18N (la forma de cada idioma, escrita aquí
       a mano), una con fila, una que no es una frase y una para una línea que no es de salidas al día (la 348) */
    const INY = { 'bus-343': 'L-S, 2-14 salidas/día', 'bus-052': '22 salidas/día', 'bus-941': 'L-V, 1 salida/día', 'bus-947': 'cada rato',
      'bus-348': '7 salidas/día' };
    const ESP = {
      'bus-343': { es: 'L-S, 2-14 salidas/día', en: 'Mon-Sat, 2-14 departures/day', fr: 'Lun-Sam, 2-14 départs/jour', de: 'Mo-Sa, 2-14 Fahrten/Tag',
        it: 'Lun-Sab, 2-14 corse/giorno', nl: 'Ma-Za, 2-14 ritten/dag', zh: '周一至周六，2-14班/天', zht: '週一至週六，2-14班/天',
        bg: 'Пон-Съб, 2-14 курса/ден', pl: 'Pn-Sb, 2-14 kursów/dzień', ro: 'L-S, 2-14 plecări/zi' },
      'bus-052': { es: '22 salidas/día', en: '22 departures/day', fr: '22 départs/jour', de: '22 Fahrten/Tag', it: '22 corse/giorno',
        nl: '22 ritten/dag', zh: '22班/天', zht: '22班/天', bg: '22 курса/ден', pl: '22 kursy/dzień', ro: '22 de plecări/zi' } };
    const { ctx: c5, p: q } = await abrir({ nombre: 'frecuencias', conHorarios: true, horariosMas: { frecuencias: INY } });
    const r = await q.evaluate(async ([DIA, ANTES, L, INY, ESP]) => {
      const out = { mal: [], casos: {} };
      const mal = (clave, que, det) => out.mal.push(clave + ': ' + que + (det !== undefined ? ' — ' + JSON.stringify(det).slice(0, 400) : ''));
      const espera = ms => new Promise(r => setTimeout(r, ms));
      const frec = id => { const e = document.querySelector('#bus-item-' + CSS.escape(id) + ' .bus-line-meta span'); return e ? e.textContent : null; };
      const lin = id => TITSA_LINES.find(l => l.id === id);
      const filaDe = f => Object.prototype.hasOwnProperty.call(FREQ_I18N, f);
      // a0) la forma de cada idioma rehace las filas de salidas al día de FREQ_I18N, en los diez idiomas que no son el castellano
      const formas = [];
      let filas = 0;
      for (const [es, fila] of Object.entries(FREQ_I18N)) {
        if (!BUS_FRASE_SALIDAS.test(es)) continue;
        filas++;
        for (const l of L) if (l !== 'es' && busFrecuenciaGenerada(es, l) !== fila[l]) formas.push({ es, l, app: busFrecuenciaGenerada(es, l), fila: fila[l] });
      }
      out.casos.filas = filas;
      if (formas.length || filas < 40) mal('forma', 'la forma de cada idioma, contra las filas de FREQ_I18N', formas.slice(0, 4));
      if (filaDe(INY['bus-343']) || filaDe(INY['bus-052']) || !filaDe(INY['bus-941'])) mal('forma', 'las frases de la prueba: dos sin fila y una con ella', INY);
      if (busFrecuenciaGenerada('09:30 · vuelta 16:00', 'en') !== null || busFrecuenciaGenerada('Madrugada', 'de') !== null) mal('forma', 'lo que no es de salidas al día no se genera');
      // a1) en las fechas del fichero: el panel, en los once idiomas, y el buscador del panel
      window.fechaCanaria = () => ({ iso: DIA, dia: 3 });
      const h = await horariosCargar();
      out.casos.fichero = h && { desde: h.desde, hasta: h.hasta, frecuencias: h.frecuencias && Object.keys(h.frecuencias).length };
      if (!h || !h.frecuencias || h.frecuencias['bus-343'] !== INY['bus-343']) mal('fichero', 'el fichero de la prueba, con sus frecuencias', out.casos.fichero);
      closeBusPanel(); clearBusSearch();
      toggleBusPanel(); await espera(150);
      const ver = {};
      for (const l of L) {
        setLang(l); await espera(40);
        ver[l] = {};
        for (const id of Object.keys(INY)) ver[l][id] = frec(id);
        for (const id of ['bus-343', 'bus-052']) if (ver[l][id] !== '🕐 ' + ESP[id][l]) mal('panel', id + ' en ' + l, { pinta: ver[l][id], esperado: ESP[id][l] });
        const conFila = l === 'es' ? INY['bus-941'] : FREQ_I18N[INY['bus-941']][l];
        if (ver[l]['bus-941'] !== '🕐 ' + conFila) mal('panel', 'bus-941 en ' + l + ' (frase con fila)', { pinta: ver[l]['bus-941'], esperado: conFila });
        for (const id of ['bus-947', 'bus-348']) if (ver[l][id] !== '🕐 ' + busFrecuenciaTexto(lin(id).frecuencia)) mal('panel', id + ' en ' + l + ': la de datos/titsa.js', { pinta: ver[l][id], suya: lin(id).frecuencia });
      }
      setLang('es'); await espera(40);
      out.casos.panel = ver.es;
      document.getElementById('bus-search-input').value = '343'; onBusSearchInput(); await espera(80);
      const enBusqueda = frec('bus-343');
      if (enBusqueda !== '🕐 ' + INY['bus-343']) mal('panel', 'en el buscador del panel', enBusqueda);
      clearBusSearch(); await espera(50);
      // a2) fuera de las fechas del fichero, la de datos/titsa.js
      window.fechaCanaria = () => ({ iso: ANTES, dia: 2 });
      buildBusPanel(); await espera(50);
      out.casos.fuera = frec('bus-343');
      if (out.casos.fuera !== '🕐 ' + lin('bus-343').frecuencia) mal('fuera', 'fuera de las fechas del fichero, la de datos/titsa.js', out.casos.fuera);
      window.fechaCanaria = () => ({ iso: DIA, dia: 3 });
      closeBusPanel();
      // b) «Alternativa directa»: del Puerto de la Cruz al Parador cuatro horas y media antes de la primera 348 del día
      const L348 = lin('bus-348'), P = L348.paradas, ultimo = P.length - 1;
      const k0 = socDiasEntre(h.desde, DIA), n = socDiasEntre(h.desde, h.hasta);
      const dec = cad => { const t = []; let p = null; for (const x of cad.split(',')) { if (x === '') { t.push(null); continue; } p = p === null ? +x : p + (+x); t.push(p); } return t; };
      const ref = (lineId, iA, iB, t) => {
        let best = null;
        for (const [s, sid, i0, cad] of h.lineas[lineId]) {
          if (s !== (iB > iA ? 1 : -1)) continue;
          const tt = dec(cad), en = i => { const k = (i - i0) * s; return k >= 0 && k < tt.length ? tt[k] : null; };
          if (en(iA) === null || en(iB) === null) continue;
          for (let d = -1; d <= 1; d++) {
            if (k0 + d < 0 || k0 + d > n || h.servicios[sid][k0 + d] !== '1') continue;
            const sale = en(iA) + 1440 * d;
            if (sale >= t && (!best || sale < best.sale)) best = { sale, llega: en(iB) + 1440 * d };
          }
        }
        return best;
      };
      const T = ref('bus-348', ultimo, 0, 0);
      if (!T) { mal('alternativa', 'la 348 no sale ese día del Puerto de la Cruz'); return out; }
      const HC = T.sale - 270;
      const punto = st => ({ lat: st.lat, lng: st.lng });
      window.horaCanaria = () => HC;
      // como calculateBusPlan: de las líneas con horario, también otras paradas suyas a pie
      const paradas = st => paradasConHorario(st.lat, st.lng, paradasPorLinea(st.lat, st.lng), horariosHoy());
      const pl = findBestBusPlan(paradas(P[ultimo]), paradas(P[0]));
      const dt = pl.directaTarde, wc = ref('bus-348', ultimo, 0, HC);
      out.casos.cincoDeLaManana = { hora: HC, direct: !!pl.direct, transfer: pl.transfer && [pl.transfer.line1.numero, pl.transfer.line2.numero, Math.round(HC + pl.transfer.totalMin)],
        directaTarde: dt && { l: dt.line.numero, sale: dt.sale, llega: dt.llega, total: Math.round(dt.totalMin) }, ref: wc };
      if (pl.direct || !pl.transfer || !dt || dt.line !== L348 || !wc || dt.sale !== wc.sale || dt.llega !== wc.llega || !(dt.totalMin - pl.transfer.totalMin < BUS_PLAN.DIRECTA_TARDE_MIN))
        mal('alternativa', 'a esa hora: un transbordo, y la 348 fuera solo por la espera, con su salida y su llegada del fichero, menos de una hora después', out.casos.cincoDeLaManana);
      if (!dt || !pl.transfer) return out;   // sin las dos, lo de abajo no se puede mirar
      // la tarjeta, en los once idiomas: debajo del transbordo, la 348 con su hora
      const malTarjeta = [];
      for (const l of L) {
        setLang(l); await espera(30);
        routeOrigin = punto(P[ultimo]); routeDest = punto(P[0]);
        await calculateBusPlan();
        const w = document.getElementById('route-bus-warn'), txt = w && w.style.display !== 'none' ? w.textContent : '';
        const esperado = dt ? tx('busAltDirecta', { l: '348 (' + busHora(dt.sale) + ')', min: Math.round(dt.totalMin) }) : '?';
        if (txt.indexOf(esperado) < 0 || /\{[lm]/.test(esperado)) malTarjeta.push({ l, txt, esperado });
      }
      setLang('es');
      out.casos.tarjeta = document.getElementById('route-bus-warn').textContent;
      if (malTarjeta.length) mal('alternativa', 'la tarjeta, con la 348 debajo del transbordo', malTarjeta.slice(0, 3));
      // el límite: con la directa a 59,5 minutos del plan se dice; a 60,5, no; y con una directa en el plan, la de siempre
      // lo que se ve: sin avisos, la tarjeta esconde la fila y no la vacía
      const aviso = () => { const w = document.getElementById('route-bus-warn'); return w.style.display === 'none' ? '' : w.textContent; };
      const alt = extra => { renderBusPlan(Object.assign({}, pl, { directaTarde: Object.assign({}, dt, { totalMin: pl.transfer.totalMin + extra }) }));
        return aviso(); };
      const a595 = alt(59.5), a605 = alt(60.5);
      const conDirecta = Object.assign({}, pl, { direct: Object.assign({}, pl.transfer, { type: 'direct', line: lin('bus-343'), totalMin: pl.transfer.totalMin + 30 }) });
      renderBusPlan(conDirecta);
      const aDir = aviso();
      out.casos.limite = { a595, a605, aDir };
      if (a595.indexOf('348 (') < 0 || a605.indexOf('Alternativa directa') >= 0 || aDir.indexOf('Alternativa directa: 343,') < 0 || aDir.indexOf('348 (') >= 0)
        mal('alternativa', 'el límite de BUS_PLAN.DIRECTA_TARDE_MIN, y la directa del plan antes que la de fuera', out.casos.limite);
      // «Organice su día» (sin hora) no la mira
      const sinHora = findBestBusPlan(paradasPorLinea(P[ultimo].lat, P[ultimo].lng), paradasPorLinea(P[0].lat, P[0].lng), { cualquierHora: true });
      if (sinHora.directaTarde !== null) mal('alternativa', '«Organice su día», sin hora: ninguna', sinHora.directaTarde);
      return out;
    }, [DIA, ANTES, IDIOMAS, INY, ESP]);
    await c5.close();
    const de = (...k) => r.mal.filter(x => k.some(c => x.startsWith(c + ': ')));
    ok(de('forma').length === 0, 'la forma de cada idioma rehace las ' + r.casos.filas + ' filas de salidas al día de FREQ_I18N, en los diez idiomas', de('forma'));
    ok(de('fichero', 'panel').length === 0, 'en las fechas del fichero, el panel dice la frecuencia del horario en los once idiomas (sin fila: con la forma de cada idioma), también en su buscador; no una que no es una frase, ni la de una línea que no es de salidas al día', de('fichero', 'panel').length ? de('fichero', 'panel') : r.casos.panel);
    ok(de('fuera').length === 0, 'fuera de las fechas del fichero, la de datos/titsa.js (' + r.casos.fuera + ')', de('fuera'));
    ok(de('alternativa').length === 0, 'a las 05:00, del Puerto de la Cruz al Parador: el transbordo y, debajo, «' + (r.casos.tarjeta || '').replace(/^⚠️ /, '') + '» en los once idiomas; el límite de una hora; y nada sin hora', de('alternativa').length ? de('alternativa') : r.casos.cincoDeLaManana);

    // c) el fichero llega con el panel abierto: se pinta con la de datos/titsa.js y, cuando llega, con la del horario, donde estaba la lista
    const { ctx: c6, p: q6 } = await abrir({ nombre: 'frecuencias-tarde', conHorarios: true, horariosTarde: 1500, horariosMas: { frecuencias: INY } });
    const tarde = await q6.evaluate(async DIA => {
      const espera = ms => new Promise(r => setTimeout(r, ms));
      const frec = id => { const e = document.querySelector('#bus-item-' + CSS.escape(id) + ' .bus-line-meta span'); return e ? e.textContent : null; };
      window.fechaCanaria = () => ({ iso: DIA, dia: 3 });
      const antes = { cargado: !!TITSA_HORARIOS };
      toggleBusPanel(); await espera(100);
      antes.f = frec('bus-343');
      const list = document.getElementById('bus-lines-list');
      list.scrollTop = 400;
      antes.y = list.scrollTop;
      await espera(2600);
      return { suya: TITSA_LINES.find(l => l.id === 'bus-343').frecuencia, antes, despues: { cargado: !!TITSA_HORARIOS, f: frec('bus-343'), y: list.scrollTop } };
    }, DIA);
    await c6.close();
    ok(!tarde.antes.cargado && tarde.antes.f === '🕐 ' + tarde.suya && tarde.despues.cargado && tarde.despues.f === '🕐 ' + INY['bus-343'] && tarde.antes.y > 0 && Math.abs(tarde.despues.y - tarde.antes.y) <= 1,
      'el fichero llega con el panel abierto: primero la de datos/titsa.js y, cuando llega, la del horario, sin mover la lista', tarde);
    // d) sin el fichero (sin conexión): la de datos/titsa.js, como antes, y sin errores
    const sinF = await p.evaluate(async () => {
      const espera = ms => new Promise(r => setTimeout(r, ms));
      closeBusPanel(); toggleBusPanel(); await espera(400);
      const e = document.querySelector('#bus-item-bus-343 .bus-line-meta span');
      const o = { cargado: !!TITSA_HORARIOS, f: e ? e.textContent : null, suya: TITSA_LINES.find(l => l.id === 'bus-343').frecuencia };
      closeBusPanel();
      return o;
    });
    ok(!sinF.cargado && sinF.f === '🕐 ' + sinF.suya, 'sin el fichero, la de datos/titsa.js', sinF);
  });

  /* Nota 127 (lo que decidió Jerome de la 125, el 11 de diciembre de 2026: «Si a las 3 arréglalo»). a) Las notas de
     TITSA de los laborables, solo los laborables (busDiaLaborable; los festivos, del fichero, en sus fechas): la 108,
     que los laborables no recoge del Intercambiador de La Laguna al de Santa Cruz, un miércoles no, un sábado sí, un
     festivo del fichero sí, y en «Organice su día» (sin día) no. b) Las paradas por las que una línea de frecuencia no
     pasa (noPasa, del GTFS de TITSA): la 102 y la 108 hacia el Puerto y hacia Icod no pasan por Meridiano, y la 103 no
     llega a Santa Cruz; en las fechas del fichero, su «no_pasa»; y paradasPorLinea da también la parada de al lado
     que sí. c) La directa que se queda fuera por la espera y llega antes que el transbordo: el plan es ella, y el
     transbordo va debajo, en los once idiomas. */
  await seccion('15. Los laborables, las paradas por las que no pasa y la directa que llega antes', async () => {
    const H = JSON.parse(H_GUARDADO);
    const enFechas = dow => {   // el primer dia de la semana dow (0, domingo) dentro de las fechas del fichero, sin el primero
      const n = Math.round((Date.parse(H.hasta) - Date.parse(H.desde)) / 864e5);
      for (let k = 1; k <= n; k++) {
        const d = new Date(Date.parse(H.desde + 'T12:00:00Z') + k * 864e5);
        if (d.getUTCDay() === dow) return d.toISOString().slice(0, 10);
      }
      return null;
    };
    const MIE = enFechas(3), SAB = enFechas(6), LUN = enFechas(1);
    const ANTES = new Date(Date.parse(H.desde + 'T12:00:00Z') - 864e5);
    const ANT = { iso: ANTES.toISOString().slice(0, 10), dia: ANTES.getUTCDay() };
    ok(!!(MIE && SAB && LUN), 'un miércoles, un sábado y un lunes en las fechas del horario guardado: ' + [MIE, SAB, LUN].join(', '), [H.desde, H.hasta]);
    if (!(MIE && SAB && LUN)) return;
    // a) y b) en la página sin el fichero (las notas de datos/titsa.js y el noPasa de datos/titsa.js)
    const r = await p.evaluate(async ([MIE, SAB]) => {
      const out = { mal: [], casos: {} };
      const mal = (clave, que, det) => out.mal.push(clave + ': ' + que + (det !== undefined ? ' — ' + JSON.stringify(det).slice(0, 400) : ''));
      const lin = id => TITSA_LINES.find(l => l.id === id);
      const fc = window.fechaCanaria;
      // a0) las seis notas de los laborables (eran siete: desde la nota 128 la 100 ya no pasa por la avenida Tres de Mayo, y
      //     la suya se queda fuera)
      const lab = [];
      for (const l of TITSA_LINES) for (const x of (l.restricciones || [])) if (x.dias !== undefined) lab.push({ l: l.numero, s: x.sentido, no: x.no, t: x.desde + '-' + x.hasta, cita: / de laborables[ :]/.test(x.fuente), dias: x.dias });
      out.casos.laborables = lab.map(x => x.l + ' ' + x.s + ' ' + x.no + ' ' + x.t).sort();
      if (lab.length !== 6 || lab.some(x => x.dias !== 'laborables' || !x.cita)
          || JSON.stringify(lab.map(x => x.l).sort()) !== JSON.stringify(['100', '100', '102', '102', '103', '108']))
        mal('laborables', 'las seis notas de los laborables (la 100 y la 102, dos; la 103 y la 108, una)', lab);
      // a1) busDiaLaborable, sin el fichero: de lunes a viernes, si
      const dias = { mie: { iso: MIE, dia: 3 }, sab: { iso: SAB, dia: 6 }, dom: { iso: '2026-12-20', dia: 0 }, lun: { iso: '2026-12-14', dia: 1 } };
      const vale = {};
      for (const [k, d] of Object.entries(dias)) { window.fechaCanaria = () => d; vale[k] = busDiaLaborable(); }
      out.casos.vale = vale;
      if (!vale.mie || vale.sab || vale.dom || !vale.lun) mal('laborables', 'busDiaLaborable: de lunes a viernes, sí; sábado y domingo, no', vale);
      // a2) la 108, del Intercambiador de La Laguna al de Santa Cruz (las puntas de su nota de los laborables, que no la
      //     deja subir)
      const L108 = lin('bus-108'), P = L108.paradas;
      const r108 = (L108.restricciones || []).find(x => x.dias === 'laborables' && x.sentido === 1 && x.no === 'subir') || {};
      const iA = r108.desde, iB = r108.hasta;
      const sola = i => [{ stop: P[i], lines: [{ line: L108, stopIndex: i }], walkKm: 0, rectaKm: 0 }];
      const plan108 = (d, op) => { window.fechaCanaria = () => d; const pl = findBestBusPlan(sola(iA), sola(iB), op); return !!(pl.direct && pl.direct.line === L108); };
      const c108 = { iA, iB, mie: plan108(dias.mie), sab: plan108(dias.sab), dom: plan108(dias.dom), sabSinDia: plan108(dias.sab, { cualquierHora: true }) };
      window.fechaCanaria = () => dias.sab; _busSinDia = false;
      c108.tramoSab = !!busTramoHasta(L108, iA, [iB], false);
      window.fechaCanaria = () => dias.mie;
      c108.tramoMie = !!busTramoHasta(L108, iA, [iB], false);
      out.casos.l108 = c108;
      if (!P[iA] || !P[iB] || P[iA].stopId !== '2625' || P[iB].stopId !== '9181' || c108.mie || !c108.sab || !c108.dom || c108.sabSinDia || !c108.tramoSab || c108.tramoMie)
        mal('laborables', 'la 108 de La Laguna a Santa Cruz: el miércoles no; el sábado y el domingo, sí; en «Organice su día», no', c108);
      window.fechaCanaria = () => dias.mie;
      // b1) noPasa, de datos/titsa.js (sin el fichero). Nota 128: el recorrido lleva los dos sentidos, cada uno con sus
      //     paradas. La 102 y la 108: hacia Santa Cruz (1) por Meridiano (9413), y al Puerto o a Icod (-1) por Chamberí
      //     (1279). La 103 ya no lleva Santa Cruz en su recorrido (del 8 al 21 de diciembre va de La Laguna al Puerto), y
      //     sus paradas del Puerto, en los dos sentidos
      const L102 = lin('bus-102'), L103 = lin('bus-103');
      const en = (l, k) => l.paradas.findIndex(q => q.stopId === k);
      const iM102 = en(L102, '9413'), iC102 = en(L102, '1279'), iM108 = en(L108, '9413'), iC108 = en(L108, '1279');
      const b1 = { iM102, iC102, iM108, iC108,
        m102vuelta: busNoPasa(L102, iM102, -1), m102ida: busNoPasa(L102, iM102, 1), c102vuelta: busNoPasa(L102, iC102, -1), c102ida: busNoPasa(L102, iC102, 1),
        m108vuelta: busNoPasa(L108, iM108, -1), m108ida: busNoPasa(L108, iM108, 1), c108vuelta: busNoPasa(L108, iC108, -1), c108ida: busNoPasa(L108, iC108, 1),
        sc103: ['2521', '9413', '9181'].map(k => en(L103, k)),
        puerto103: ['5090', '4042', '4043', '4044'].map(k => { const i = en(L103, k); return i < 0 || busNoPasa(L103, i, 1) || busNoPasa(L103, i, -1); }) };
      out.casos.noPasa = b1;
      if ([iM102, iC102, iM108, iC108].some(i => i < 0) || !b1.m102vuelta || b1.m102ida || b1.c102vuelta || !b1.c102ida
          || !b1.m108vuelta || b1.m108ida || b1.c108vuelta || !b1.c108ida || b1.sc103.some(i => i >= 0) || b1.puerto103.some(x => x))
        mal('noPasa', 'la 102 y la 108, hacia Santa Cruz por Meridiano y al Puerto o a Icod por Chamberí; la 103, sin Santa Cruz y con el Puerto en los dos sentidos', b1);
      // b2) paradasPorLinea en Meridiano: la 102, con su parada mas cercana (Meridiano) y la de al lado por la que si pasa hacia el Puerto
      const M = L102.paradas[iM102];
      const enM = paradasPorLinea(M.lat, M.lng);
      const de102 = enM.flatMap(e => e.lines.filter(x => x.line === L102).map(x => ({ i: x.stopIndex, km: Math.round(e.walkKm * 1000) })));
      // una línea sale más de una vez solo si su parada más cercana es de las que no pasa en algún sentido
      const vistasL = new Map();
      enM.forEach((e, k) => new Set(e.lines.map(x => x.line)).forEach(l => { if (!vistasL.has(l)) vistasL.set(l, []); vistasL.get(l).push(k); }));
      const repetidas = [...vistasL.entries()].filter(([l, ks]) => ks.length > 1 && !(busEsCircular(l) ? [1] : [1, -1])
        .some(s => enM[ks[0]].lines.filter(x => x.line === l).every(x => busNoPasa(l, x.stopIndex, s)))).map(([l]) => l.numero);
      out.casos.meridiano = { de102, repetidas, masDeUna: [...vistasL.values()].filter(ks => ks.length > 1).length };
      if (de102.length !== 2 || de102[0].i !== iM102 || busNoPasa(L102, de102[1].i, -1) || repetidas.length)
        mal('noPasa', 'paradasPorLinea en Meridiano: la 102 en Meridiano y en la más cercana por la que sí pasa hacia el Puerto; las líneas sin paradas que no pasan, una vez', out.casos.meridiano);
      // b3) de Meridiano al Puerto de la Cruz, y del Puerto a Chamberí: con el noPasa, ningún plan de «Organice su día» sube
      //     en Meridiano a la 102 o a la 108 hacia el Puerto, ni baja de la 102 en Chamberí viniendo del Puerto; y el tramo
      //     de la 102 de Meridiano al Puerto, y del Puerto a Chamberí, no se puede hacer; sin el noPasa, sí
      const Pto = L102.paradas[0], Cha = L102.paradas[iC102];
      const tramos = pl => [pl.direct, pl.transfer].filter(Boolean).flatMap(b => b.type === 'transfer'
        ? [[b.line1, b.boardStop, b.transferStop], [b.line2, b.transferStop, b.alightStop]] : [[b.line, b.boardStop, b.alightStop]]);
      const subeEn = (pl, ids) => tramos(pl).filter(([l]) => ids.includes(l.id)).map(([l, a]) => l.numero + '@' + a.stopId);
      const bajaEn = (pl, ids) => tramos(pl).filter(([l]) => ids.includes(l.id)).map(([l, a, b]) => l.numero + '@' + b.stopId);
      const iP102 = en(L102, '5090');
      const planes = () => ({
        meridiano: subeEn(findBestBusPlan(paradasPorLinea(M.lat, M.lng), paradasPorLinea(Pto.lat, Pto.lng), { cualquierHora: true }), ['bus-102', 'bus-108', 'bus-103']),
        chamberi: bajaEn(findBestBusPlan(paradasPorLinea(Pto.lat, Pto.lng), paradasPorLinea(Cha.lat, Cha.lng), { cualquierHora: true }), ['bus-102']),
        tramoM: !!busTramoHasta(L102, iM102, [iP102], false), tramoC: !!busTramoHasta(L102, iP102, [iC102], false) });
      const con = planes();
      const guardadas = ['bus-102', 'bus-108', 'bus-103'].map(id => [lin(id), lin(id).noPasa]);
      guardadas.forEach(([l]) => { l.noPasa = undefined; });
      const sin = planes();
      guardadas.forEach(([l, np]) => { l.noPasa = np; });
      out.casos.planes = { con, sin };
      if (con.meridiano.some(x => x.endsWith('@9413')) || con.chamberi.includes('102@1279') || con.tramoM || con.tramoC || !sin.tramoM || !sin.tramoC)
        mal('noPasa', 'de Meridiano al Puerto, y del Puerto a Chamberí: con el noPasa, ni los planes ni el tramo de la 102; sin él, el tramo sí', out.casos.planes);
      window.fechaCanaria = fc;
      return out;
    }, [MIE, SAB]);
    const de = (...k) => r.mal.filter(x => k.some(c => x.startsWith(c + ': ')));
    ok(de('laborables').length === 0, 'las seis notas de los laborables (' + (r.casos.laborables || []).join(', ') + '), solo los laborables: la 108 de La Laguna a Santa Cruz, el miércoles no y el sábado y el domingo sí; sin día («Organice su día»), no',
      de('laborables').length ? de('laborables') : r.casos.l108);
    ok(de('noPasa').length === 0, 'donde no pasa (noPasa de datos/titsa.js, sin el fichero): Meridiano y Chamberí, en su sentido; la 103 sin Santa Cruz; la parada de al lado; y los planes, con y sin él',
      de('noPasa').length ? de('noPasa') : r.casos.planes);

    // a) y b) con el fichero: sus festivos y su «no_pasa», en sus fechas; fuera de ellas, lo de datos/titsa.js. Nota 128:
    //    su «no_pasa» solo vale con la huella del recorrido de cada línea («red»); sin ella (un fichero de antes de la nota
    //    128) o con otra, el de datos/titsa.js
    const idx = (id, k) => RED[id].indexOf(k);
    const i102M = idx('bus-102', '9413'), i102C = idx('bus-102', '1279');
    const i103B = RED['bus-103'].findIndex((k, i) => k === '4045');   // Puente del Botánico, solo hacia La Laguna
    const conRed = { 'bus-102': huella(RED['bus-102']), 'bus-103': huella(RED['bus-103']) };
    const ver = async (q, MIE, LUN, ANT) => q.evaluate(async ([MIE, LUN, ANT, i102M, i102C, i103B]) => {
      const out = {};
      const lin = id => TITSA_LINES.find(l => l.id === id);
      await horariosCargar();
      const L102 = lin('bus-102'), L103 = lin('bus-103');
      const ver = () => ({ lab: busDiaLaborable(), mM: busNoPasa(L102, i102M, -1), mC: busNoPasa(L102, i102C, -1), b103: busNoPasa(L103, i103B, -1),
                           vale102: busRedVale('bus-102') });
      window.fechaCanaria = () => ({ iso: MIE, dia: 3 }); out.mie = ver();
      window.fechaCanaria = () => ({ iso: LUN, dia: 1 }); out.lun = ver();
      window.fechaCanaria = () => ANT; out.antes = ver();
      out.festivos = TITSA_HORARIOS.festivos;
      return out;
    }, [MIE, LUN, ANT, i102M, i102C, i103B]);
    const { ctx: c7, p: q } = await abrir({ nombre: 'laborables-y-no-pasa', conHorarios: true,
      horariosMas: { festivos: [LUN], no_pasa: { 'bus-102': { '-1': [[i102C, i102C]] } }, red: conRed } });
    const f = await ver(q, MIE, LUN, ANT);
    await c7.close();
    const laborableAntes = f.antes && ANT.dia >= 1 && ANT.dia <= 5;
    ok(f.mie && f.mie.lab === true && f.lun.lab === false && f.antes.lab === laborableAntes,
      'con el fichero: el lunes ' + LUN + ', en sus «festivos», no es laborable; el miércoles, sí; antes de sus fechas, su «festivos» no cuenta', f);
    ok(f.mie && f.mie.vale102 === true && f.mie.mM === false && f.mie.mC === true && f.mie.b103 === false
       && f.antes.mM === true && f.antes.mC === false && f.antes.b103 === true,
      'con el fichero y la huella de cada recorrido, en sus fechas, su «no_pasa» (la 102, solo en Chamberí; la 103, en ninguna); fuera de ellas, el noPasa de datos/titsa.js', f);
    const { ctx: c7b, p: qb } = await abrir({ nombre: 'no-pasa-sin-huella', conHorarios: true,
      horariosMas: { no_pasa: { 'bus-102': { '-1': [[i102C, i102C]] } } }, horariosSin: ['red'] });
    const fb = await ver(qb, MIE, LUN, ANT);
    await c7b.close();
    const { ctx: c7c, p: qc } = await abrir({ nombre: 'no-pasa-otra-huella', conHorarios: true,
      horariosMas: { no_pasa: { 'bus-102': { '-1': [[i102C, i102C]] } }, red: { 'bus-102': '00000000', 'bus-103': conRed['bus-103'] } } });
    const fc2 = await ver(qc, MIE, LUN, ANT);
    await c7c.close();
    ok(fb.mie && fb.mie.vale102 === null && fb.mie.mM === true && fb.mie.mC === false
       && fc2.mie && fc2.mie.vale102 === false && fc2.mie.mM === true && fc2.mie.mC === false,
      'nota 128: un «no_pasa» sin la huella del recorrido (un fichero de antes de la nota 128), o con la de otro recorrido, no cuenta: el noPasa de datos/titsa.js', { sinHuella: fb.mie, otraHuella: fc2.mie });
    const { ctx: c8, p: q8 } = await abrir({ nombre: 'sin-no-pasa', conHorarios: true, horariosSin: ['no_pasa'] });
    const g = await q8.evaluate(async ([MIE, i102M]) => {
      await horariosCargar();
      window.fechaCanaria = () => ({ iso: MIE, dia: 3 });
      return { tiene: 'no_pasa' in TITSA_HORARIOS, mM: busNoPasa(TITSA_LINES.find(l => l.id === 'bus-102'), i102M, -1) };
    }, [MIE, i102M]);
    await c8.close();
    ok(g.tiene === false && g.mM === true, 'con un fichero sin «no_pasa» (como el de antes del robot), en sus fechas: el noPasa de datos/titsa.js', g);

    // c) la directa que llega antes que el transbordo, con el horario de TITSA (como la medida de la nota 125)
    const { ctx: c9, p: q9 } = await abrir({ nombre: 'directa-antes', conHorarios: true });
    const d = await q9.evaluate(async ([MIE, L]) => {
      const out = { mal: [], casos: [] };
      const mal = (clave, que, det) => out.mal.push(clave + ': ' + que + (det !== undefined ? ' — ' + JSON.stringify(det).slice(0, 500) : ''));
      const espera = ms => new Promise(r => setTimeout(r, ms));
      await horariosCargar();
      window.fechaCanaria = () => ({ iso: MIE, dia: 3 });
      const lin = id => TITSA_LINES.find(l => l.id === id);
      const paradas = st => paradasConHorario(st.lat, st.lng, paradasPorLinea(st.lat, st.lng), horariosHoy());
      /* los casos de la nota 125 en que la directa de fuera llegaba antes que el transbordo (9 de sus 21, con el fichero de
         entonces); y si con el de hoy ninguno, se buscan como en su medida (medir_alternativa.js): de la primera parada a
         la ultima de un viaje de cada sentido de cada linea con horario, 245 y 300 minutos antes de cada salida que sale
         mas de 250 minutos despues de la anterior, hasta el primero (y como mucho 800) */
      const CASOS = [['bus-364', 0, 33, 115], ['bus-364', 1, 32, 116], ['bus-608', 10, 0, 110], ['bus-608', 9, 6, 111], ['bus-274', 0, 25, 60],
        ['bus-274', 0, 25, 40], ['bus-341', 1, 5, 420], ['bus-348', 55, 1, 240], ['bus-348', 55, 1, 272]];
      const h = TITSA_HORARIOS, k0 = socDiasEntre(h.desde, MIE), nd = socDiasEntre(h.desde, h.hasta);
      const dec = cad => { const t = []; let q = null; for (const x of cad.split(',')) { if (x === '') { t.push(null); continue; } q = q === null ? +x : q + (+x); t.push(q); } return t; };
      const salidas = (lineId, iA, iB) => {
        const o = [];
        for (const [s, sid, i0, cad] of h.lineas[lineId]) {
          if (s !== (iB > iA ? 1 : -1)) continue;
          const tt = dec(cad), en = i => { const k = (i - i0) * s; return k >= 0 && k < tt.length ? tt[k] : null; };
          if (en(iA) === null || en(iB) === null) continue;
          for (let d = -1; d <= 1; d++) if (k0 + d >= 0 && k0 + d <= nd && h.servicios[sid][k0 + d] === '1') o.push(en(iA) + 1440 * d);
        }
        return o.sort((a, c) => a - c);
      };
      function* todos() {
        yield* CASOS;
        for (const lineId of Object.keys(h.lineas).sort()) {
          const line = lin(lineId);
          if (!line || busEsCircular(line)) continue;
          for (const s of [1, -1]) {
            const v = h.lineas[lineId].find(x => x[0] === s);
            if (!v) continue;
            const idx = dec(v[3]).map((m, k) => m === null ? null : v[2] + k * s).filter(x => x !== null);
            if (idx.length < 2) continue;
            const iA = idx[0], iB = idx[idx.length - 1];
            const S = salidas(lineId, iA, iB).filter(x => x >= 0 && x < 1440);
            for (let k = 0; k < S.length; k++) {
              const antes = k > 0 ? S[k - 1] : -Infinity;
              if (S[k] - antes <= 250) continue;
              for (const m of [245, 300]) if (S[k] - m > antes) yield [lineId, iA, iB, S[k] - m];
            }
          }
        }
      }
      let tarde = null, mirados = 0;
      for (const [id, iA, iB, t] of todos()) {
        if (tarde && mirados >= CASOS.length) break;
        if (++mirados > 800) break;
        const P = lin(id).paradas;
        window.horaCanaria = () => t;
        const pl = findBestBusPlan(paradas(P[iA]), paradas(P[iB]));
        const c = { id, iA, iB, t, direct: pl.direct && { l: pl.direct.line.numero, tarde: !!pl.direct.tarde, total: Math.round(pl.direct.totalMin) },
          transfer: pl.transfer && { l: pl.transfer.line1.numero + '+' + pl.transfer.line2.numero, total: Math.round(pl.transfer.totalMin) },
          dt: pl.directaTarde && { l: pl.directaTarde.line.numero, sale: pl.directaTarde.sale, total: Math.round(pl.directaTarde.totalMin) } };
        out.casos.push(c);
        // lo que tiene que pasar siempre: la directa de fuera es el plan si y solo si llega antes que el transbordo
        if (pl.direct && pl.direct.tarde) {
          const dt = pl.directaTarde;
          if (!dt || !pl.transfer || pl.direct.totalMin !== dt.totalMin || !(dt.totalMin < pl.transfer.totalMin) || pl.direct.line !== dt.line
              || !pl.direct.salida || pl.direct.salida.sale !== dt.sale || pl.direct.boardStop !== dt.boardStop || pl.direct.alightStop !== dt.alightStop)
            mal('plan', 'la directa de fuera como plan, con su salida', c);
          if (!tarde) tarde = { id, iA, iB, t, pl };
        } else if (!pl.direct && pl.transfer && pl.directaTarde && pl.directaTarde.totalMin < pl.transfer.totalMin) {
          mal('plan', 'una directa de fuera que llega antes y no es el plan', c);
        }
      }
      out.mirados = mirados;
      if (!tarde) { mal('plan', 'ningún caso (' + mirados + ' mirados) da una directa de fuera que llegue antes', out.casos.slice(0, 12)); return out; }
      // la tarjeta: la directa, con su salida, y debajo el transbordo con el texto de siempre, en los once idiomas
      const P = lin(tarde.id).paradas;
      window.horaCanaria = () => tarde.t;
      const malTarjeta = [];
      for (const l of L) {
        setLang(l); await espera(30);
        routeOrigin = { lat: P[tarde.iA].lat, lng: P[tarde.iA].lng }; routeDest = { lat: P[tarde.iB].lat, lng: P[tarde.iB].lng };
        await calculateBusPlan();
        const det = document.getElementById('route-bus-detail').textContent, w = document.getElementById('route-bus-warn');
        const aviso = w.style.display === 'none' ? '' : w.textContent;
        const pl = tarde.pl, dl = pl.direct.line.numero;
        const alt = tx('busAltTransbordo', { l1: pl.transfer.line1.numero, l2: pl.transfer.line2.numero, min: Math.round(pl.transfer.totalMin) });
        const hora = tx('busHorarioTitsa', { l: dl, a: pl.direct.salida.parada.nombre, h: busHora(pl.direct.salida.sale) });
        if (aviso.indexOf(alt) < 0 || det.indexOf(hora) < 0 || /\{[a-z0-9]+\}/.test(alt + hora)) malTarjeta.push({ l, aviso, alt, det: det.slice(0, 200), hora });
      }
      setLang('es');
      out.tarjeta = document.getElementById('route-bus-warn').textContent;
      out.caso = { id: tarde.id, iA: tarde.iA, iB: tarde.iB, t: tarde.t };
      if (malTarjeta.length) mal('tarjeta', 'la directa con su salida y, debajo, «Alternativa con transbordo»', malTarjeta.slice(0, 3));
      // y con la directa de fuera que llega despues (o a la vez), como en la nota 125: el plan es el transbordo
      const pl = tarde.pl;
      const despues = Object.assign({}, pl, { direct: null, directaTarde: Object.assign({}, pl.directaTarde, { totalMin: pl.transfer.totalMin + 10 }) });
      renderBusPlan(despues);
      const w2 = document.getElementById('route-bus-warn');
      out.despues = w2.style.display === 'none' ? '' : w2.textContent;
      if (out.despues.indexOf('Alternativa directa') < 0) mal('tarjeta', 'con la de fuera llegando 10 minutos después, el transbordo y debajo la directa (nota 125)', out.despues);
      return out;
    }, [MIE, IDIOMAS]);
    await c9.close();
    const dd = (...k) => d.mal.filter(x => k.some(c => x.startsWith(c + ': ')));
    ok(dd('plan').length === 0, 'la directa que se queda fuera por la espera es el plan si y solo si llega antes que el transbordo (en ' + (d.casos || []).length + ' casos)',
      dd('plan').length ? dd('plan') : d.casos);
    ok(dd('tarjeta').length === 0, 'la tarjeta (' + (d.caso ? d.caso.id + ' ' + d.caso.iA + '→' + d.caso.iB : '-') + '): la directa con su hora y, debajo, «' + (d.tarjeta || '').replace(/^⚠️ /, '') + '», en los once idiomas; y si llega después, como en la nota 125',
      dd('tarjeta'));
  });

  await seccion('16. Los recorridos de los dos sentidos, los botones del aeropuerto y la huella del recorrido', async () => {
    // nota 128 (Jerome, a las dos preguntas de la nota 127: «Si a las dos preguntas»), en la página sin el fichero de
    // horarios: el noPasa de datos/titsa.js
    const r = await p.evaluate(() => {
      const out = { mal: [], casos: {} };
      const mal = (clave, que, det) => out.mal.push(clave + ': ' + que + (det !== undefined ? ' — ' + JSON.stringify(det).slice(0, 500) : ''));
      const lin = id => TITSA_LINES.find(l => l.id === id);
      const en = (l, k) => l.paradas.findIndex(q => q.stopId === k);
      const pasa = (l, k, s) => l.paradas.some((q, i) => q.stopId === k && !busNoPasa(l, i, s));
      const hacia = (l, s) => { const i = s === 1 ? [...l.paradas.keys()].reverse().find(i => !busNoPasa(l, i, 1)) : l.paradas.findIndex((q, i) => !busNoPasa(l, i, -1)); return i >= 0 ? l.paradas[i].stopId : null; };
      // a) los recorridos: la 111 hacia Costa Adeje para en Radazul y en Candelaria, y no entra en el aeropuerto del sur;
      //    la 127 ya no va a Santa Cruz; la 934, solo en el sentido de casi todos sus viajes
      const L111 = lin('bus-111'), L127 = lin('bus-127'), L934 = lin('bus-934');
      const sur = [1, -1].find(s => hacia(L111, s) === '7142');
      const a = { sur, radazul: sur && pasa(L111, '1115', sur), candelaria: sur && pasa(L111, '7119', sur), tfs111: en(L111, '7571'),
                  sc127: en(L127, '9181'), l934: [1, -1].map(s => L934.paradas.every((q, i) => busNoPasa(L934, i, s))) };
      out.casos.recorridos = a;
      if (!a.sur || !a.radazul || !a.candelaria || a.tfs111 !== -1 || a.sc127 !== -1 || a.l934.filter(Boolean).length !== 1)
        mal('recorridos', 'la 111 hacia Costa Adeje por Radazul y Candelaria, sin el aeropuerto; la 127 sin Santa Cruz; la 934, en un solo sentido', a);
      // b) A→B con la vuelta: de Chamberí (la 102 hacia el Puerto pasa por ella) al Puerto de la Cruz
      const L102 = lin('bus-102'), iC = en(L102, '1279'), iP = en(L102, '5090');
      const t102 = busTramoHasta(L102, iC, [iP], false);
      const C = L102.paradas[iC], Pto = L102.paradas[iP];
      const pl = findBestBusPlan(paradasPorLinea(C.lat, C.lng), paradasPorLinea(Pto.lat, Pto.lng), { cualquierHora: true });
      const alPuerto = ['bus-100', 'bus-102', 'bus-108'].map(lin);
      const usa102 = [pl.direct, pl.transfer].filter(Boolean).some(b => alPuerto.includes(b.line || b.line1) && b.boardStop.stopId === '1279');
      out.casos.chamberi = { iC, iP, tramo: t102 && { idx: t102.idx, min: Math.round(t102.min) }, usa102, plan: pl.direct ? pl.direct.line.numero + '@' + pl.direct.boardStop.stopId : (pl.transfer ? pl.transfer.line1.numero + '+' + pl.transfer.line2.numero : '-') };
      if (iC < 0 || !t102 || t102.idx !== iP || !usa102) mal('vuelta', 'de Chamberí al Puerto de la Cruz: el tramo de la 102, que pasa por Chamberí hacia el Puerto, y el plan, subiendo en Chamberí (la 100, la 102 o la 108)', out.casos.chamberi);
      // c) el tiempo en guagua (nota 128). Con lo que tarda hasta cada parada («tiempos» el 1, «tiemposVuelta» el -1, del
      //    GTFS): la diferencia entre las dos; la 100 hacia Santa Cruz, del Puerto a El Canario, 32 minutos (por los km
      //    salían 7). Sin ellos (una línea que no los trae), sus minutos por los km de las paradas de su sentido: del
      //    Intercambiador de La Laguna al de Santa Cruz, hacia el Puerto (-1), por Chamberí, y no por la lista entera
      //    (con las de la ida en medio); y cada sentido entero, sus minutos («minutos» el 1, «minutosVuelta» el -1)
      const L100 = lin('bus-100'), iP100 = en(L100, '5090'), iC100 = en(L100, '4048');
      const t100 = { gtfs: Math.abs(L100.tiemposVuelta[iC100] - L100.tiemposVuelta[iP100]), app: busTimeBetween(L100, iC100, iP100, -1) };
      const iL = en(L102, '2625'), iS = en(L102, '9181');
      const sinT = Object.assign({}, L102, { tiempos: undefined, tiemposVuelta: undefined });
      const km = s => { let k = 0, prev = iL; for (let i = iL + 1; i <= iS; i++) { if (i < iS && busNoPasa(L102, i, s)) continue; const a = L102.paradas[prev], b = L102.paradas[i]; k += haversineKm(a.lat, a.lng, b.lat, b.lng); prev = i; } return k; };
      const total = s => { let k = 0, prev = -1; L102.paradas.forEach((q, i) => { if (busNoPasa(L102, i, s)) return; if (prev >= 0) { const a = L102.paradas[prev]; k += haversineKm(a.lat, a.lng, q.lat, q.lng); } prev = i; }); return k; };
      let kmTodas = 0;
      for (let i = iL; i < iS; i++) { const a = L102.paradas[i], b = L102.paradas[i + 1]; kmTodas += haversineKm(a.lat, a.lng, b.lat, b.lng); }
      const c = { conTiempos: busTimeBetween(L102, iL, iS, -1), deTiempos: Math.abs(L102.tiemposVuelta[iS] - L102.tiemposVuelta[iL]),
                  sinTiempos: busTimeBetween(sinT, iL, iS, -1), aMano: L102.minutosVuelta * km(-1) / total(-1), kmSentido: km(-1), kmTodas };
      const punta = (l, s) => { const sv = l.paradas.map((q, i) => i).filter(i => !busNoPasa(l, i, s)); return busTimeBetween(l, sv[0], sv[sv.length - 1], s); };
      const enteros = ['bus-102', 'bus-127', 'bus-100'].map(id => { const l = lin(id); return [id, l.minutos, l.minutosVuelta, punta(l, 1), punta(l, -1)]; });
      out.casos.tiempo = Object.fromEntries(Object.entries(c).map(([k, v]) => [k, Math.round(v * 10) / 10]));
      out.casos.tiempo.la100 = t100;
      out.casos.tiempo.enteros = enteros.map(x => x.map(v => typeof v === 'number' ? Math.round(v * 10) / 10 : v));
      if (!(Math.abs(t100.app - 32) < 0.01) || !(Math.abs(t100.app - t100.gtfs) < 1e-9) || !(Math.abs(c.conTiempos - c.deTiempos) < 1e-9)
          || !(Math.abs(c.sinTiempos - c.aMano) < 0.01) || !(c.kmSentido < c.kmTodas)
          || !enteros.every(([id, m1, m2, t1, t2]) => Number.isInteger(m1) && Number.isInteger(m2) && Math.abs(t1 - m1) <= 0.5 && Math.abs(t2 - m2) <= 0.5)
          || lin('bus-127').minutos > 30)
        mal('tiempo', 'el tiempo: con «tiempos», la diferencia (la 100, del Puerto a El Canario, 32 minutos); sin ellos, sus minutos por las paradas de su sentido; cada sentido entero, sus minutos', out.casos.tiempo);
      // d) los botones del aeropuerto: las líneas que paran (busParaAlli); hoy, sin la 111, la 114 ni la 012
      const num = w => airportLines(w).map(l => l.numero).sort();
      const d = { sur: num('south'), norte: num('north') };
      const regla = ['south', 'north'].every(w => TITSA_LINES.every(l => {
        const a = AEROPUERTO_STOPS[w];
        const idx = l.paradas.map((q, i) => (q.stopId && a.ids.includes(q.stopId)) ? i : -1).filter(i => i >= 0);
        return lineServesAirport(l, w) === idx.some(i => busParaAlli(l, i));
      }));
      // y una línea con su parada del aeropuerto en la lista pero sin ningún sentido que pare allí (la 040 con un noPasa de
      // más en las dos, como lo dejaría el «no_pasa» del robot): no la enciende. Con los recorridos de hoy no hay ninguna
      // así (las que no paran ya no llevan la parada), y sin esto la regla no se probaba
      const L040 = lin('bus-040'), i040 = L040.paradas.map((q, i) => AEROPUERTO_STOPS.south.ids.includes(q.stopId) ? i : -1).filter(i => i >= 0);
      const sin040 = Object.assign({}, L040, { noPasa: (L040.noPasa || []).concat(...i040.map(i => [{ sentido: 1, desde: i, hasta: i }, { sentido: -1, desde: i, hasta: i }])) });
      const enmascarada = { i040, con: lineServesAirport(L040, 'south'), sin: lineServesAirport(sin040, 'south') };
      out.casos.aeropuerto = Object.assign({ regla, enmascarada }, d);
      if (!regla || JSON.stringify(d.sur) !== JSON.stringify(['010', '040', '343', '415', '711']) || JSON.stringify(d.norte) !== JSON.stringify(['020', '030', '104', '343'])
          || !i040.length || enmascarada.con !== true || enmascarada.sin !== false)
        mal('aeropuerto', 'los botones: el sur, la 010, la 040, la 343, la 415 y la 711; el norte, la 020, la 030, la 104 de madrugada y la 343; y la 040 sin ningún sentido que pare en el aeropuerto, no', out.casos.aeropuerto);
      // e) los globos, el buscador y «Paradas cerca»: de las de frecuencia, solo las que paran allí
      const todas = busTodasLasParadas();
      const malas = [];
      for (const e of todas) for (const l of e.lines) if (e.stop.stopId && busEsDeFrecuencia(l) && !busParaEnClave(l, e.stop.stopId)) malas.push(l.numero + '@' + e.stop.stopId);
      const tfs = todas.find(e => e.stop.stopId === '7571');
      const e = { malas: malas.slice(0, 5), nMalas: malas.length, tfs: tfs ? tfs.lines.map(l => l.numero).sort() : null };
      out.casos.globos = e;
      if (malas.length || !tfs || tfs.lines.some(l => ['111', '114'].includes(l.numero)) || !tfs.lines.some(l => l.numero === '010'))
        mal('globos', 'en las líneas de cada parada, ninguna de frecuencia que no pare allí (el aeropuerto del sur, sin la 111 ni la 114)', e);
      // f) en el mapa: los marcadores de la 127, solo donde para; y la 102, con los tramos de su vuelta en su polilínea
      clearAllBusLines();
      drawBusLine('bus-127');
      let marc = 0, enSC = 0;
      busLayerGroup.eachLayer(x => { if (x._busLineId === 'bus-127' && x._stopRef) { marc++; if (x._stopRef.stopId === '9181') enSC++; } });
      const quiere127 = L127.paradas.filter((q, i) => busParaAlli(L127, i)).length;
      clearAllBusLines();
      drawBusLine('bus-948');
      let marc948 = 0;
      busLayerGroup.eachLayer(x => { if (x._busLineId === 'bus-948' && x._stopRef) marc948++; });
      clearAllBusLines();
      drawBusLine('bus-102');
      let anillos = null;
      busLayerGroup.eachLayer(x => { if (x._busLineId === 'bus-102' && x.getLatLngs && !x._stopRef) { const ll = x.getLatLngs(); anillos = Array.isArray(ll[0]) ? ll.length : 1; } });
      clearAllBusLines();
      const f = { marc, quiere127, enSC, marc948, paradas948: lin('bus-948').paradas.length, anillos, vuelta102: (L102.viaVuelta || []).length };
      out.casos.mapa = f;
      if (marc !== quiere127 || enSC || marc948 !== 0 || !f.paradas948 || !f.vuelta102 || anillos !== 1 + f.vuelta102)
        mal('mapa', 'la 127, un marcador en cada parada en la que para; la 948, sin viajes, ninguno; la 102, su ida y los tramos de su vuelta en una polilínea', f);
      return out;
    });
    const de = (...k) => r.mal.filter(x => k.some(c => x.startsWith(c + ': ')));
    ok(de('recorridos', 'vuelta', 'tiempo').length === 0, 'los dos sentidos: la 111 hacia Costa Adeje por Radazul y Candelaria; la 102 al Puerto desde Chamberí; el tiempo, el del GTFS (la 100, del Puerto a El Canario, 32 minutos) y, sin él, por las paradas del sentido',
      de('recorridos', 'vuelta', 'tiempo').length ? de('recorridos', 'vuelta', 'tiempo') : [r.casos.recorridos, r.casos.chamberi, r.casos.tiempo]);
    ok(de('aeropuerto').length === 0, 'los botones del aeropuerto, con la regla de A→B: sur ' + ((r.casos.aeropuerto || {}).sur || []).join(' ') + '; norte ' + ((r.casos.aeropuerto || {}).norte || []).join(' ')
       + '; y la 040, si ningún sentido para en el aeropuerto, no',
      de('aeropuerto').length ? de('aeropuerto') : r.casos.aeropuerto);
    ok(de('globos', 'mapa').length === 0, 'los globos, el buscador y el mapa: de las líneas de frecuencia, solo donde paran; la vuelta de la 102, dibujada',
      de('globos', 'mapa').length ? de('globos', 'mapa') : [r.casos.globos, r.casos.mapa]);
    // g) la huella: la de la app es la del robot, y los viajes de una línea con la huella de otro recorrido no se usan
    const h348 = huella(RED['bus-348']);
    const mira = async red => {
      const { ctx: cx, p: qx } = await abrir({ nombre: 'huella', conHorarios: true, horariosMas: { red } });
      const v = await qx.evaluate(async () => { await horariosCargar(); const L = TITSA_LINES.find(l => l.id === 'bus-348');
        return { app: busHuella(L), viajes: !!horariosViajes('bus-348'), vale: busRedVale('bus-348') }; });
      await cx.close();
      return v;
    };
    const buena = await mira({ 'bus-348': h348 }), otra = await mira({ 'bus-348': 'ffffffff' });
    const kat = huella(['a']) === 'e40c292c' && huella(['foobar']) === 'bf9cf968' && huella([]) === '811c9dc5';
    ok(kat && buena.app === h348 && buena.viajes === true && buena.vale === true && otra.viajes === false && otra.vale === false,
      'la huella del recorrido: FNV-1a de 32 bits (los valores de «a» y «foobar», como el robot); la de la app es la de sus claves (' + h348
      + '); los viajes de la 348 con la de otro recorrido no se usan', { kat, buena, otra });
  });

  /* Nota 132 (lo que decidió Jerome de la 128, la pregunta 2: «si»): el día, en las líneas de frecuencia. El robot de los
     horarios escribe en «sin_viajes» los días de su horario completo en que una línea de frecuencia no sale; ese día no
     se ofrece en A→B, y la tarjeta dice el primer día que sale. Con el fichero de verdad y un «sin_viajes» de la prueba
     (el de main aún no lo trae: lo escribe el robot en su próxima vuelta), en días de dentro de sus fechas. */
  await seccion('17. El día, en las líneas de frecuencia', async () => {
    const H = JSON.parse(H_GUARDADO);
    const nDias = Math.round((Date.parse(H.hasta) - Date.parse(H.desde)) / 864e5);
    const fecha = k => new Date(Date.parse(H.desde + 'T12:00:00Z') + k * 864e5).toISOString().slice(0, 10);
    ok(nDias >= 3, 'el horario guardado cubre al menos cuatro días (del ' + H.desde + ' al ' + H.hasta + ')', nDias);
    if (nDias < 3) return;
    const D0 = fecha(1), D1 = fecha(2), FUERA = fecha(nDias + 1);
    // las líneas de frecuencia, con la regla de la app (busEsDeFrecuencia) y del robot (es_frecuencia)
    const titsa = T_GUARDADO;
    const deFrecuencia = [...titsa.matchAll(/id:"(bus-[^"]+)"[\s\S]*?\bfrecuencia:"([^"]*)"/g)]
      .filter(m => /(\d+(?:[.,]\d+)?)\s*h\b/i.test(m[2]) || /\d+\s*min/i.test(m[2])).map(m => m[1]);
    // a) la 448 no sale D0 (ni FUERA, que cae fuera de las fechas del fichero: ahí no cuenta); la 473 (pasa de la medianoche:
    //    hasta la 01:25) tampoco D0; la 105, ningún día de D0 al final
    const desdeD0 = []; for (let k = 1; k <= nDias; k++) desdeD0.push(fecha(k));
    const SIN = { 'bus-448': [D0, FUERA], 'bus-473': [D0], 'bus-105': desdeD0 };
    // nota 139: sin «ventanas», lo de la 132 (con ellas, A→B y la tarjeta van con las suyas: la sección 20)
    const { ctx: cd, p: pd } = await abrir({ nombre: 'dia', conHorarios: true, horariosMas: { sin_viajes: SIN }, horariosSin: ['ventanas'] });
    const r = await pd.evaluate(async ([D0, D1, FUERA, H0]) => {
      await horariosCargar();
      const L = id => TITSA_LINES.find(l => l.id === id);
      const en = (iso, min) => { window.fechaCanaria = () => ({ iso, dia: new Date(iso + 'T12:00:00Z').getUTCDay() }); window.horaCanaria = () => min; };
      // sin la nota no hay busNoSaleHoy ni busProximoDiaQueSale: lo que se mira es lo que hace la app (lineaDisponibleAhora, la tarjeta)
      const no = l => typeof busNoSaleHoy === 'function' ? busNoSaleHoy(l) : false;
      const ver = (id, iso, min) => { en(iso, min); const l = L(id); return { no: no(l), disp: lineaDisponibleAhora(l), txt: horarioDeLinea(l) }; };
      return {
        l448d0: ver('bus-448', D0, 660), l448d1: ver('bus-448', D1, 660), l448fuera: ver('bus-448', FUERA, 660), l448primero: ver('bus-448', H0, 660),
        dia1: (en(D0, 660), busDiaSemana(1)),
        l473d1madrugada: ver('bus-473', D1, 30), l473d1tarde: ver('bus-473', D1, 120), l473d1manana: ver('bus-473', D1, 660),
        l473d0madrugada: ver('bus-473', D0, 30), l473d0manana: ver('bus-473', D0, 660),
        l105d0: ver('bus-105', D0, 660), l105prox: (en(D0, 660), typeof busProximoDiaQueSale === 'function' ? busProximoDiaQueSale(L('bus-105')) : undefined),
        l102d0: ver('bus-102', D0, 660),
      };
    }, [D0, D1, FUERA, H.desde]);
    const m = [];
    if (!(r.l448d0.no && !r.l448d0.disp)) m.push('la 448, D0: no sale y no está disponible');
    if (r.l448d0.txt !== '448 (' + r.dia1 + ' 06:40–21:30)') m.push('la 448, D0: la tarjeta dice «448 (' + r.dia1 + ' 06:40–21:30)» y dice «' + r.l448d0.txt + '»');
    if (r.l448d1.no || !r.l448d1.disp || r.l448d1.txt !== '448 (06:40–21:30)') m.push('la 448, D1: sale, disponible, con su servicio');
    if (r.l448fuera.no || !r.l448fuera.disp) m.push('la 448, fuera de las fechas del fichero: como antes');
    if (r.l448primero.no || !r.l448primero.disp) m.push('la 448, el primer día del fichero (no está en sin_viajes): disponible');
    if (!(r.l473d1madrugada.no && !r.l473d1madrugada.disp)) m.push('la 473, D1 a las 00:30: su día de servicio es D0, y ese no sale');
    if (r.l473d1tarde.no || r.l473d1manana.no || !r.l473d1manana.disp) m.push('la 473, D1 a las 02:00 y a las 11:00: su día es D1, y sale');
    if (r.l473d0madrugada.no || !r.l473d0madrugada.disp) m.push('la 473, D0 a las 00:30: su día de servicio es el de antes, y sale');
    if (!(r.l473d0manana.no && !r.l473d0manana.disp)) m.push('la 473, D0 a las 11:00: no sale');
    if (!(r.l105d0.no && r.l105prox === null && r.l105d0.txt === '105')) m.push('la 105, sin ningún día después en las fechas: solo el número');
    if (r.l102d0.no || !r.l102d0.disp) m.push('la 102, que no está en sin_viajes: como antes');
    ok(m.length === 0, 'una línea de frecuencia no sale el día de «sin_viajes»: la 448 el ' + D0 + ' («' + r.l448d0.txt + '»), y al día siguiente sí; '
       + 'la 473 de madrugada, con el día de su servicio; fuera de las fechas del fichero, como antes', m.length ? m : r);
    // b) A→B, con todas las de frecuencia sin salir el D0: de una punta a otra de la 448, ninguna de frecuencia; la
    //    tarjeta dice la 448 con el primer día que sale, en los once idiomas; el D1, se ofrecen; «Organice su día», siempre
    const TODAS = {}; for (const id of deFrecuencia) TODAS[id] = [D0];
    const { ctx: ct, p: pt } = await abrir({ nombre: 'dia-todas', conHorarios: true, horariosMas: { sin_viajes: TODAS }, horariosSin: ['ventanas'] });
    const t = await pt.evaluate(async ([D0, D1, IDIOMAS]) => {
      const espera = ms => new Promise(x => setTimeout(x, ms));
      await horariosCargar();
      const en = iso => { window.fechaCanaria = () => ({ iso, dia: new Date(iso + 'T12:00:00Z').getUTCDay() }); window.horaCanaria = () => 660; };
      const frec = l => busEsDeFrecuencia(l);
      const P = TITSA_LINES.find(l => l.id === 'bus-448').paradas, A = P[0], B = P[P.length - 1];
      const usa = pl => [pl.direct && pl.direct.line, pl.transfer && pl.transfer.line1, pl.transfer && pl.transfer.line2].filter(Boolean);
      en(D0);
      const p0 = findBestBusPlan(paradasPorLinea(A.lat, A.lng), paradasPorLinea(B.lat, B.lng));
      const o0 = findBestBusPlan(paradasPorLinea(A.lat, A.lng), paradasPorLinea(B.lat, B.lng), { cualquierHora: true });
      const out = { d0: usa(p0).map(l => l.numero), fuera: (p0.fueraDeHorario || []).map(l => l.numero), organice: usa(o0).map(l => l.numero),
                    organiceFrec: usa(o0).some(frec), d0Frec: usa(p0).some(frec), tarjetas: [] };
      const dia1 = {};
      for (const lg of IDIOMAS) {
        setLang(lg); await espera(30);
        routeOrigin = { lat: A.lat, lng: A.lng }; routeDest = { lat: B.lat, lng: B.lng };
        await calculateBusPlan();
        const txt = document.getElementById('route-bus-detail').textContent;
        dia1[lg] = busDiaSemana(1);
        out.tarjetas.push({ lg, txt, esperado: '448 (' + dia1[lg] + ' 06:40–21:30)', base: tx('busFueraHorario', { lineas: '' }).slice(0, 12) });
      }
      setLang('es');
      en(D1);
      const p1 = findBestBusPlan(paradasPorLinea(A.lat, A.lng), paradasPorLinea(B.lat, B.lng));
      out.d1 = usa(p1).map(l => l.numero); out.d1Frec = usa(p1).some(frec);
      return out;
    }, [D0, D1, IDIOMAS]);
    const malT = t.tarjetas.filter(x => x.txt.indexOf(x.esperado) < 0 || x.txt.indexOf(x.base) !== 0 || /\{[a-z]+\}/.test(x.txt));
    ok(!t.d0Frec && t.d0.length === 0 && t.fuera.indexOf('448') >= 0 && malT.length === 0,
      'A→B, con todas las de frecuencia sin salir el ' + D0 + ': de una punta a otra de la 448, ninguna; la tarjeta dice «'
      + (t.tarjetas[0] || {}).esperado + '» en los once idiomas', malT.length ? malT.slice(0, 3) : t);
    ok(t.d1Frec && t.organiceFrec, 'el día siguiente se ofrecen (' + t.d1.join('+') + '); y «Organice su día», que no tiene día, siempre (' + t.organice.join('+') + ')', t);
    await ct.close();
    await cd.close();
    // c) sin «sin_viajes» (el fichero de main de hoy) o mal escrito: como antes, sin errores
    const mira = async mas => {
      const { ctx: cx, p: qx } = await abrir({ nombre: 'dia-sin', conHorarios: true, horariosMas: mas, horariosSin: (mas ? [] : ['sin_viajes']).concat('ventanas') });
      const v = await qx.evaluate(async D0 => {
        await horariosCargar();
        window.fechaCanaria = () => ({ iso: D0, dia: new Date(D0 + 'T12:00:00Z').getUTCDay() });
        return TITSA_LINES.filter(l => typeof busNoSaleHoy === 'function' && busNoSaleHoy(l)).map(l => l.id);
      }, D0);
      await cx.close();
      return v;
    };
    const sinCampo = await mira(null), lista = await mira({ sin_viajes: [['bus-448', D0]] }), malValor = await mira({ sin_viajes: { 'bus-448': D0 } });
    ok(sinCampo.length === 0 && lista.length === 0 && malValor.length === 0,
      'sin «sin_viajes», o mal escrito (una lista, o un texto en lugar de la lista de días): ninguna línea deja de ofrecerse', { sinCampo, lista, malValor });
  });

  /* Nota 134 (lo que decidió Jerome de la 132, su pregunta: «si»): «Hoy no sale» fuera de A→B. Una línea de frecuencia
     que hoy no sale (busNoSaleHoy, de la 132) lo dice en el panel de las guaguas (la lista y lo que sale al buscar), en
     el globo de cada parada y en «Paradas cerca», en los once idiomas; el día siguiente, fuera de las fechas del fichero
     y sin «sin_viajes», no; y si el fichero llega con el panel abierto, al llegar. Con el fichero de verdad y un
     «sin_viajes» de la prueba, como la sección 17. */
  await seccion('18. «Hoy no sale», fuera de A→B', async () => {
    const H = JSON.parse(H_GUARDADO);
    const nDias = Math.round((Date.parse(H.hasta) - Date.parse(H.desde)) / 864e5);
    const fecha = k => new Date(Date.parse(H.desde + 'T12:00:00Z') + k * 864e5).toISOString().slice(0, 10);
    ok(nDias >= 3, 'el horario guardado cubre al menos cuatro días (del ' + H.desde + ' al ' + H.hasta + ')', nDias);
    if (nDias < 3) return;
    const D0 = fecha(1), D1 = fecha(2), FUERA = fecha(nDias + 1);
    const HOY_NO = 'Hoy no sale', HOY_NO_448 = 'Hoy no sale: 448';
    // nota 137: solo las de frecuencia y sin horas, como en la 134: sin los viajes de las de pocas salidas ni «primeras»
    // (que también dicen «Hoy no sale», con el día y la hora en que vuelven: la sección 19)
    const mira = async (mas, sin) => {
      mas = Object.assign({ lineas: {}, primeras: {} }, mas || {});
      const { ctx: cx, p: px } = await abrir({ nombre: 'hoy-no', conHorarios: true, horariosMas: mas, horariosSin: sin });
      const r = await px.evaluate(async ([D0, D1, FUERA, IDIOMAS]) => {
        const espera = ms => new Promise(x => setTimeout(x, ms));
        await horariosCargar();
        const en = iso => { window.fechaCanaria = () => ({ iso, dia: new Date(iso + 'T12:00:00Z').getUTCDay() }); window.horaCanaria = () => 660; };
        const txt = el => el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
        const panel = () => {
          if (!busPanelOpen) toggleBusPanel(); else buildBusPanel();
          return { l448: txt(document.getElementById('bus-item-bus-448')), l102: txt(document.getElementById('bus-item-bus-102')) };
        };
        const busca = q => {
          const i = document.getElementById('bus-search-input'); i.value = q; onBusSearchInput();
          const r = txt(document.getElementById('bus-item-bus-448')); i.value = ''; onBusSearchInput(); return r;
        };
        // una parada en la que la app pone la 448 y alguna otra (las líneas de busTodasLasParadas, las del globo)
        const parada = () => {
          const todas = busTodasLasParadas();
          return todas.find(x => x.lines.some(l => l.id === 'bus-448') && x.lines.length > 1) || todas.find(x => x.lines.some(l => l.id === 'bus-448'));
        };
        const globo = () => {
          const e = parada(); if (!e) return { txt: '', lineas: [] };
          const div = document.createElement('div'); div.innerHTML = buildBusStopPopup(e.stop, e.lines);
          return { txt: txt(div), lineas: e.lines.map(l => l.numero), parada: e.stop.stopId || e.stop.nombre };
        };
        const cerca = () => {
          const e = parada(); if (!e) return '';
          showNearbyStops(e.stop.lat, e.stop.lng, 'prueba');
          const filas = [...document.querySelectorAll('#nearby-stops-list .nearby-stop')];
          return filas.length ? txt(filas[0]) : '';
        };
        const out = { dias: {} };
        for (const [n, iso] of [['D0', D0], ['D1', D1], ['FUERA', FUERA]]) {
          en(iso);
          out.dias[n] = { panel: panel(), busca: busca('448'), globo: globo(), cerca: cerca(),
                          no448: typeof busNoSaleHoy === 'function' && busNoSaleHoy(TITSA_LINES.find(l => l.id === 'bus-448')) };
        }
        en(D0); out.idiomas = [];
        for (const lg of IDIOMAS) {
          setLang(lg); await espera(30);
          out.idiomas.push({ lg, uno: tx('busHoyNoSale'), lineas: tx('busHoyNoSaleLineas', { n: 1, l: '448' }), dos: tx('busHoyNoSaleLineas', { n: 2, l: '448, 915' }),
                             panel: panel().l448, globo: globo().txt, cerca: cerca(),
                             juntas: typeof busHoyNoSaleTexto === 'function' ? busHoyNoSaleTexto(['bus-448', 'bus-915'].map(id => TITSA_LINES.find(l => l.id === id))) : '' });
        }
        setLang('es');
        document.getElementById('nearby-stops-panel').classList.remove('open');
        if (busPanelOpen) toggleBusPanel();
        return out;
      }, [D0, D1, FUERA, IDIOMAS]);
      await cx.close();
      return r;
    };
    // a) la 448 y la 915 no salen el D0 (ni FUERA, fuera de las fechas del fichero: ahí no cuenta)
    const r = await mira({ sin_viajes: { 'bus-448': [D0, FUERA], 'bus-915': [D0] } });
    const d = r.dias, m = [];
    if (!(d.D0.no448 && d.D0.panel.l448.includes(HOY_NO) && !d.D0.panel.l102.includes(HOY_NO))) m.push('el panel, D0: la 448 dice «Hoy no sale» y la 102 no');
    if (!d.D0.busca.includes(HOY_NO)) m.push('buscando «448», D0: «Hoy no sale»');
    if (!d.D0.globo.txt.includes(HOY_NO_448)) m.push('el globo de la parada ' + d.D0.globo.parada + ' (' + d.D0.globo.lineas.join(', ') + '), D0: «' + HOY_NO_448 + '»');
    if (!d.D0.cerca.includes(HOY_NO_448)) m.push('«Paradas cerca», D0: «' + HOY_NO_448 + '»');
    for (const n of ['D1', 'FUERA']) {
      const x = d[n];
      if (x.no448 || [x.panel.l448, x.busca, x.globo.txt, x.cerca].some(s => s.includes(HOY_NO))) m.push(n + ': nada dice «Hoy no sale»');
      if (!x.panel.l448 || !x.globo.txt || !x.cerca) m.push(n + ': la 448 sigue en el panel, el globo y «Paradas cerca»');
    }
    ok(m.length === 0, 'el ' + D0 + ', que la 448 no sale: «Hoy no sale» en el panel y al buscarla, y «' + HOY_NO_448 + '» en el globo de la parada '
       + d.D0.globo.parada + ' (con la ' + d.D0.globo.lineas.filter(x => x !== '448').join(', la ') + ') y en «Paradas cerca»; el día siguiente y fuera de las fechas del fichero, nada', m.length ? m : d);
    // b) en los once idiomas: los dos textos, cada uno el suyo, sin {l} ni {n}, y donde tienen que salir; con dos líneas, la forma de varias
    const vistos = new Set(), malI = [];
    for (const x of r.idiomas) {
      if (!x.uno || !x.lineas || vistos.has(x.uno)) malI.push(x.lg + ': sin texto, o el de otro idioma');
      vistos.add(x.uno);
      if (/[{}]/.test(x.uno + x.lineas + x.dos) || x.lineas.indexOf('448') < 0) malI.push(x.lg + ': {l} o {n} sin cambiar');
      if (!x.panel.includes(x.uno) || !x.globo.includes(x.lineas) || !x.cerca.includes(x.lineas)) malI.push(x.lg + ': no sale en el panel, el globo o «Paradas cerca»');
    }
    const es = r.idiomas.find(x => x.lg === 'es') || {}, pl = r.idiomas.find(x => x.lg === 'pl') || {}, zh = r.idiomas.find(x => x.lg === 'zh') || {};
    // nota 137: cada una con cuándo vuelve a salir (las dos, el día siguiente; sin «primeras», sin la hora)
    if (es.uno !== HOY_NO || es.lineas !== HOY_NO_448 || es.dos !== 'Hoy no salen: 448, 915' || es.juntas !== 'Hoy no salen: 448 (mañana), 915 (mañana)') malI.push('es: «Hoy no sale: 448» y «Hoy no salen: 448 (mañana), 915 (mañana)»');
    if (!/kursują/.test(pl.dos || '') || !/kursuje/.test(pl.lineas || '')) malI.push('pl: «kursuje» con una y «kursują» con dos');
    if (!/448（明天）、915（明天）/.test(zh.juntas || '')) malI.push('zh: las líneas con «、» y cuándo vuelven entre «（）»');
    ok(malI.length === 0 && r.idiomas.length === IDIOMAS.length, 'en los ' + IDIOMAS.length + ' idiomas: «' + r.idiomas.map(x => x.uno).join('» · «') + '»; con dos líneas, «'
       + es.dos + '» (en polaco, «' + (pl.dos || '') + '»); de las dos, «' + (es.juntas || '') + '» (en chino, «' + (zh.juntas || '') + '»)', malI);
    // c) sin «sin_viajes» (el fichero de main de hoy): nada dice «Hoy no sale»
    const s = await mira(null, ['sin_viajes']);
    const ds = s.dias.D0;
    ok(!ds.no448 && ![ds.panel.l448, ds.busca, ds.globo.txt, ds.cerca].some(x => x.includes(HOY_NO)), 'sin «sin_viajes»: nada dice «Hoy no sale»', ds);
    // d) el fichero llega con el panel abierto, sin frecuencias que cambien (si no, ya se volvía a pintar por ellas): cuando
    //    llega, se vuelve a pintar y la 448 lo dice
    const { ctx: c7, p: q7 } = await abrir({ nombre: 'hoy-no-tarde', conHorarios: true, horariosTarde: 1500, horariosMas: { sin_viajes: { 'bus-448': [D0] }, frecuencias: {}, lineas: {}, primeras: {} } });
    const tarde = await q7.evaluate(async D0 => {
      const espera = ms => new Promise(x => setTimeout(x, ms));
      const t448 = () => { const e = document.getElementById('bus-item-bus-448'); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
      window.fechaCanaria = () => ({ iso: D0, dia: new Date(D0 + 'T12:00:00Z').getUTCDay() });
      const antes = { cargado: !!TITSA_HORARIOS };
      toggleBusPanel(); await espera(100);
      antes.t = t448();
      await espera(2600);
      const r = { antes, despues: { cargado: !!TITSA_HORARIOS, t: t448(), cambia: TITSA_LINES.some(l => busFrecuenciaDe(l) !== l.frecuencia) } };
      if (busPanelOpen) toggleBusPanel();
      return r;
    }, D0);
    await c7.close();
    ok(!tarde.antes.cargado && tarde.antes.t && !tarde.antes.t.includes(HOY_NO) && tarde.despues.cargado && !tarde.despues.cambia && tarde.despues.t.includes(HOY_NO),
      'el fichero llega con el panel abierto: la 448, primero sin nada y, cuando llega, «Hoy no sale» (ninguna frecuencia cambia: se vuelve a pintar por eso)', tarde);
  });

  await seccion('19. «Hoy no sale» de todas las líneas, y cuándo vuelve a salir', async () => {
    /* nota 137: con el fichero de verdad (lo que se espera sale de él: lo rehace el robot) y, para las de frecuencia, un
       «sin_viajes» y unas «primeras» de la prueba. Solo las líneas de pocas salidas cuyo recorrido es el del fichero
       (su huella en «red»): de las demás la app no sabe nada. */
    const H = JSON.parse(H_GUARDADO);
    const n = Math.round((Date.parse(H.hasta) - Date.parse(H.desde)) / 864e5);
    const fecha = k => new Date(Date.parse(H.desde + 'T12:00:00Z') + k * 864e5).toISOString().slice(0, 10);
    const LOC = Object.fromEntries([...((html.match(/PRECIOS_GAS_LOCALE\s*=\s*\{([^}]*)\}/) || [, ''])[1]).matchAll(/(\w+)\s*:\s*'([^']+)'/g)].map(m => [m[1], m[2]]));
    const dia = (lg, iso) => new Intl.DateTimeFormat(LOC[lg] || 'es-ES', { weekday: 'long', timeZone: 'UTC' }).format(new Date(iso + 'T12:00:00Z'));
    const hhmm = m => String(Math.floor((m % 1440) / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
    const TJS = T_GUARDADO;
    const servicio = id => { const i = TJS.indexOf('id:"' + id + '"'); if (i < 0) return null; const j = TJS.indexOf('id:"bus-', i + 5);
      const m = /servicio:\s*\{\s*desde:"(\d\d:\d\d)",\s*hasta:"(\d\d:\d\d)"/.exec(TJS.slice(i, j < 0 ? undefined : j)); return m ? [m[1], m[2]] : null; };
    const fijas = Object.keys(H.lineas || {}).filter(id => RED[id] && H.red && H.red[id] === huella(RED[id])).sort();
    const primera = (id, k) => {
      let m = null;
      for (const v of H.lineas[id]) {
        const s = H.servicios[String(v[1])];
        if (typeof s !== 'string' || s.charAt(k) !== '1') continue;
        const x = Number(String(v[3]).split(',')[0]);
        if (Number.isFinite(x) && (m === null || x < m)) m = x;
      }
      return m;
    };
    const busca = cond => { for (const id of fijas) for (let k = 0; k <= n; k++) { const r = cond(id, k); if (r) return Object.assign({ id, k }, r); } return null; };
    // (i) una que hoy no sale y mañana sí; (ii) una que hoy y mañana no, y otro día de las fechas del fichero sí; (iii) una
    // que no sale ningún día más del fichero; (iv) una que hoy sale; el día de (i)
    const C1 = busca((id, k) => k < n && primera(id, k) === null && primera(id, k + 1) !== null && { m: primera(id, k + 1) });
    const C2 = busca((id, k) => { if (k >= n - 1 || primera(id, k) !== null || primera(id, k + 1) !== null) return null;
      for (let j = k + 2; j <= n; j++) if (primera(id, j) !== null) return { kv: j, m: primera(id, j) }; return null; });
    const C3 = busca((id, k) => { for (let j = k; j <= n; j++) if (primera(id, j) !== null) return null; return primera(id, k - 1 < 0 ? 0 : k - 1) !== null || k === 0 ? {} : null; });
    const sale = C1 ? fijas.find(id => primera(id, C1.k) !== null) : null;
    ok(!!(C1 && C2 && sale), 'en el fichero (del ' + H.desde + ' al ' + H.hasta + '), de las de pocas salidas: una que un día no sale y al día siguiente sí (la '
       + (C1 ? C1.id.slice(4) + ', el ' + fecha(C1.k) : '?') + '), una que no sale ese día ni el siguiente y otro sí (la ' + (C2 ? C2.id.slice(4) + ', el ' + fecha(C2.k) + '; vuelve el ' + fecha(C2.kv) : '?')
       + ') y otra que ese día sale (la ' + (sale ? sale.slice(4) : '?') + ')' + (C3 ? '; y una que desde un día no sale ninguno más (la ' + C3.id.slice(4) + ', desde el ' + fecha(C3.k) + ')' : ''), { C1, C2, C3, sale });
    if (!C1 || !C2 || !sale) return;
    const linea = id => id.slice(4);
    const mira = async (op, casos) => {
      const { ctx: cx, p: px } = await abrir(Object.assign({ nombre: 'hoy-no-137', conHorarios: true }, op));
      const r = await px.evaluate(async ([casos, IDIOMAS]) => {
        const espera = ms => new Promise(x => setTimeout(x, ms));
        await horariosCargar();
        // el texto de cada aviso, sin su «⛔»
        const txt = el => el ? el.textContent.replace(/\s+/g, ' ').trim().replace(/^⛔\s*/, '') : '';
        const out = [];
        for (const c of casos) {
          window.fechaCanaria = () => ({ iso: c.iso, dia: new Date(c.iso + 'T12:00:00Z').getUTCDay() });
          window.horaCanaria = () => (c.hora === undefined ? 660 : c.hora);
          const r = { iso: c.iso, lineas: {}, idiomas: {} };
          for (const lg of (c.idiomas ? IDIOMAS : ['es'])) {
            if (lg !== currentLang) { setLang(lg); await espera(30); }
            if (!busPanelOpen) toggleBusPanel(); else buildBusPanel();
            const panel = {};
            for (const id of c.ids) panel[id] = txt(document.querySelector('#bus-item-' + id + ' .bus-line-hoy-no'));
            const todas = document.querySelectorAll('#bus-lines-list .bus-line-hoy-no').length;
            let globo = '', cerca = '', calle = null, idxs = null;
            if (c.parada) {
              /* con «idx»: la parada de ese índice del recorrido de la línea (la de su globo en el mapa), con las líneas
                 que paran en ese punto; y una del catálogo con esa línea que su recorrido no lleva (otra calle) */
              const ln = TITSA_LINES.find(l => l.id === c.parada), st = (c.idx !== undefined && ln) ? ln.paradas[c.idx] : null;
              const junto = st ? busTodasLasParadas().find(x => Math.abs(x.stop.lat - st.lat) < 0.0001 && Math.abs(x.stop.lng - st.lng) < 0.0001
                                   && x.lines.some(l => l.id === c.parada)) : null;
              const e = st ? { stop: st, lines: junto ? junto.lines : [ln] } : busTodasLasParadas().find(x => x.lines.some(l => l.id === c.parada));
              if (st) {
                // la misma parada puede salir más de una vez en el recorrido: todas sus posiciones
                idxs = [];
                ln.paradas.forEach((q, j) => { if (q && Math.abs(q.lat - st.lat) < 0.0001 && Math.abs(q.lng - st.lng) < 0.0001) idxs.push(j); });
              }
              if (c.idx !== undefined && ln) {
                const o = busTodasLasParadas().find(x => x.lines.some(l => l.id === c.parada) && !busLaLleva(ln, x.stop));
                if (o) { const d2 = document.createElement('div'); d2.innerHTML = buildBusStopPopup(o.stop, o.lines); calle = txt(d2.querySelector('.bus-popup-hoy-no')); }
              }
              if (e) {
                const div = document.createElement('div'); div.innerHTML = buildBusStopPopup(e.stop, e.lines);
                globo = txt(div.querySelector('.bus-popup-hoy-no'));
                showNearbyStops(e.stop.lat, e.stop.lng, 'prueba');
                const fila = document.querySelector('#nearby-stops-list .nearby-stop');
                cerca = fila ? txt(fila.querySelector('.nearby-stop-hoy-no')) : '';
                document.getElementById('nearby-stops-panel').classList.remove('open');
              }
            }
            r.idiomas[lg] = { panel, todas, globo, cerca, calle, idxs, uno: tx('busHoyNoSale') };
          }
          if (currentLang !== 'es') { setLang('es'); await espera(30); }
          out.push(r);
        }
        if (busPanelOpen) toggleBusPanel();
        return out;
      }, [casos, IDIOMAS]);
      await cx.close();
      return r;
    };
    /* la parada de la prueba: la del recorrido de la línea (i) por la que, el día que vuelve, su primera guagua pasa más
       tarde que su primera salida; su hora, de los viajes del fichero guardado (cada viaje: sentido, servicio, índice de
       su primera parada en el recorrido, y sus horas: la primera y lo que pasa de una parada a la siguiente) */
    const enParadas = (id, k) => {
      const out = new Map();
      for (const v of H.lineas[id]) {
        const s = H.servicios[String(v[1])];
        if (typeof s !== 'string' || s.charAt(k) !== '1') continue;
        let prev = null;
        String(v[3]).split(',').forEach((x, j) => {
          if (x === '') return;
          prev = prev === null ? Number(x) : prev + Number(x);
          const i = v[2] + j * v[0];
          if (!out.has(i) || prev < out.get(i)) out.set(i, prev);
        });
      }
      return out;
    };
    const EP1 = enParadas(C1.id, C1.k + 1);
    const P1 = [...EP1].sort((a, b) => (b[1] - a[1]) || (a[0] - b[0]))[0] || [undefined, C1.m];
    const esp1 = 'Hoy no sale · vuelve a salir: mañana, ' + hhmm(C1.m);
    const esp2 = 'Hoy no sale · vuelve a salir: ' + dia('es', fecha(C2.kv)) + ' ' + Number(fecha(C2.kv).slice(8)) + ', ' + hhmm(C2.m);
    // a) las de pocas salidas, el día de (i), en los once idiomas; y el de (ii) y el de (iii)
    const casos = [{ iso: fecha(C1.k), ids: [C1.id, sale], parada: C1.id, idx: P1[0], idiomas: true }, { iso: fecha(C2.k), ids: [C2.id], idiomas: true }];
    if (C3) casos.push({ iso: fecha(C3.k), ids: [C3.id] });
    casos.push({ iso: fecha(n + 1), ids: [C1.id, C2.id] });
    const r = await mira({}, casos);
    const [a1, a2] = r, a3 = C3 ? r[2] : null, fuera = r[r.length - 1];
    // la hora de esa parada: la primera de sus posiciones en el recorrido (P1 y, si sale más veces, las otras)
    const ix = (a1.idiomas.es.idxs || [P1[0]]).filter(i => EP1.has(i));
    const mp = ix.length ? Math.min(...ix.map(i => EP1.get(i))) : P1[1];
    ok(mp > C1.m && ix.includes(P1[0]), 'la parada de la prueba: la del índice ' + P1[0] + ' del recorrido de la ' + linea(C1.id)
       + (ix.length > 1 ? ' (sale también en ' + ix.filter(i => i !== P1[0]).join(', ') + ')' : '') + ', por la que, el ' + fecha(C1.k + 1)
       + ', su primera guagua pasa a las ' + hhmm(mp) + ' (la primera salida de la línea, a las ' + hhmm(C1.m) + ')', { P1, ix, mp, m: C1.m });
    const m = [];
    if (a1.idiomas.es.panel[C1.id] !== esp1) m.push('la ' + linea(C1.id) + ' el ' + fecha(C1.k) + ': «' + esp1 + '» (dice «' + a1.idiomas.es.panel[C1.id] + '»)');
    if (a1.idiomas.es.panel[sale]) m.push('la ' + linea(sale) + ', que ese día sale: nada (dice «' + a1.idiomas.es.panel[sale] + '»)');
    if (a2.idiomas.es.panel[C2.id] !== esp2) m.push('la ' + linea(C2.id) + ' el ' + fecha(C2.k) + ': «' + esp2 + '» (dice «' + a2.idiomas.es.panel[C2.id] + '»)');
    if (a3 && a3.idiomas.es.panel[C3.id] !== 'Hoy no sale') m.push('la ' + linea(C3.id) + ', que no vuelve en las fechas del fichero: «Hoy no sale», sin más (dice «' + a3.idiomas.es.panel[C3.id] + '»)');
    if (fuera.idiomas.es.todas !== 0) m.push('fuera de las fechas del fichero (' + fecha(n + 1) + '): ninguna (hay ' + fuera.idiomas.es.todas + ')');
    const item1 = linea(C1.id) + ' (mañana, ' + hhmm(mp) + ')', cab1 = linea(C1.id) + ' (mañana, ' + hhmm(C1.m) + ')', calle1 = linea(C1.id) + ' (mañana)';
    if (!a1.idiomas.es.globo.includes(item1) || !a1.idiomas.es.cerca.includes(item1)) m.push('el globo y «Paradas cerca» de esa parada de la ' + linea(C1.id) + ': «' + item1 + '», la hora de la parada (dicen «' + a1.idiomas.es.globo + '» y «' + a1.idiomas.es.cerca + '»)');
    if (a1.idiomas.es.globo.includes(cab1) || a1.idiomas.es.cerca.includes(cab1)) m.push('el globo o «Paradas cerca» con la hora de la salida de la línea, «' + cab1 + '»');
    if (a1.idiomas.es.calle !== null && !a1.idiomas.es.calle.includes(calle1 + ',') && !a1.idiomas.es.calle.endsWith(calle1)) m.push('una parada del catálogo con la ' + linea(C1.id) + ' que su recorrido no lleva: «' + calle1 + '», sin hora (dice «' + a1.idiomas.es.calle + '»)');
    ok(m.length === 0, 'las de pocas salidas: el ' + fecha(C1.k) + ', «' + esp1 + '» en el panel (la ' + linea(C1.id) + ', la hora de su salida) y, en el globo de su parada del índice ' + P1[0] + ' y en «Paradas cerca», «… ' + item1 + '» (la de esa parada, no «' + cab1 + '»)'
       + (a1.idiomas.es.calle !== null ? '; en una parada del catálogo que su recorrido no lleva, «… ' + calle1 + '», sin hora' : '') + '; el '
       + fecha(C2.k) + ', «' + esp2 + '» (la ' + linea(C2.id) + ')' + (a3 ? '; sin vuelta en las fechas del fichero, «Hoy no sale» (la ' + linea(C3.id) + ')' : '') + '; la que sale, nada; y fuera de las fechas, ninguna', m);
    // b) en los once idiomas: el día de la semana de Intl (el de busDiaSemana), el del mes y la hora, sin {…}; en cinco, el texto entero
    const malI = [], vistos = new Set();
    const ESP = { en: ['Not running today · runs again: tomorrow, ', 'Not running today · runs again: ' + dia('en', fecha(C2.kv)) + ' ' + Number(fecha(C2.kv).slice(8)) + ', '],
                  de: ['Fährt heute nicht · fährt wieder: morgen, ', 'Fährt heute nicht · fährt wieder: ' + dia('de', fecha(C2.kv)) + ', ' + Number(fecha(C2.kv).slice(8)) + '., '],
                  zh: ['今天不发车 · 恢复发车：明天 ', '今天不发车 · 恢复发车：' + Number(fecha(C2.kv).slice(8)) + '日' + dia('zh', fecha(C2.kv)) + ' '],
                  pl: ['Dziś nie kursuje · ponownie: jutro, ', 'Dziś nie kursuje · ponownie: ' + dia('pl', fecha(C2.kv)) + ', ' + Number(fecha(C2.kv).slice(8)) + ', '] };
    for (const lg of IDIOMAS) {
      const x1 = a1.idiomas[lg], x2 = a2.idiomas[lg];
      if (!x1 || !x2) { malI.push(lg + ': sin medir'); continue; }
      const p1 = x1.panel[C1.id], p2 = x2.panel[C2.id];
      if (/[{}]/.test(p1 + p2 + x1.globo + x1.cerca)) malI.push(lg + ': con {…} sin cambiar');
      if (!p1.startsWith(x1.uno + ' · ') || !p1.endsWith(hhmm(C1.m)) || vistos.has(p1)) malI.push(lg + ': (i) «' + p1 + '»');
      vistos.add(p1);
      if (!p2.startsWith(x2.uno + ' · ') || !p2.includes(dia(lg, fecha(C2.kv))) || !p2.includes(String(Number(fecha(C2.kv).slice(8)))) || !p2.endsWith(hhmm(C2.m))) malI.push(lg + ': (ii) «' + p2 + '»');
      if (ESP[lg] && (p1 !== ESP[lg][0] + hhmm(C1.m) || p2 !== ESP[lg][1] + hhmm(C2.m))) malI.push(lg + ': «' + p1 + '» y «' + p2 + '»');
      const it = /^zh/.test(lg) ? linea(C1.id) + '（' : linea(C1.id) + ' (';
      if (!x1.globo.includes(it) || !x1.globo.includes(hhmm(mp)) || !x1.cerca.includes(it) || !x1.cerca.includes(hhmm(mp))) malI.push(lg + ': el globo o «Paradas cerca» sin «' + it + '…' + hhmm(mp) + '»');
    }
    ok(malI.length === 0 && Object.keys(a1.idiomas).length === IDIOMAS.length, 'en los ' + IDIOMAS.length + ' idiomas, cada uno con lo suyo: «' + IDIOMAS.map(lg => a2.idiomas[lg] ? a2.idiomas[lg].panel[C2.id] : '?').join('» · «') + '»', malI);
    // c) las de frecuencia: con «primeras», el día y la hora; sin ellas, solo el día; y una línea con otro recorrido que el del fichero, nada
    const D = fecha(C1.k), pr = Array.from({ length: n + 1 }, (_, k) => (k === C1.k + 1 ? 440 : null)), pr2 = Array.from({ length: n + 1 }, (_, k) => (k === C1.k + 3 ? 1300 : null));
    const sv = { 'bus-448': [D], 'bus-915': [D, fecha(C1.k + 1), fecha(C1.k + 2)] };
    const red = Object.assign({}, H.red, { [C1.id]: 'ffffffff' });
    const f1 = await mira({ horariosMas: { sin_viajes: sv, primeras: { 'bus-448': pr, 'bus-915': pr2 } } }, [{ iso: D, ids: ['bus-448', 'bus-915'], parada: 'bus-448' }]);
    const f2 = await mira({ horariosMas: { sin_viajes: sv, primeras: {}, red } }, [{ iso: D, ids: ['bus-448', 'bus-915', C1.id] }]);
    const x1 = f1[0].idiomas.es, x2 = f2[0].idiomas.es, mf = [];
    const k3 = C1.k + 3 <= n ? dia('es', fecha(C1.k + 3)) + ' ' + Number(fecha(C1.k + 3).slice(8)) : null;
    if (x1.panel['bus-448'] !== 'Hoy no sale · vuelve a salir: mañana, 07:20') mf.push('la 448 con «primeras»: «Hoy no sale · vuelve a salir: mañana, 07:20» (dice «' + x1.panel['bus-448'] + '»)');
    if (k3 && x1.panel['bus-915'] !== 'Hoy no sale · vuelve a salir: ' + k3 + ', 21:40') mf.push('la 915 con «primeras»: «… ' + k3 + ', 21:40» (dice «' + x1.panel['bus-915'] + '»)');
    if (!x1.globo.includes('448 (mañana)') || x1.globo.includes('07:20')) mf.push('el globo de una parada de la 448: «448 (mañana)», sin la hora de su cabecera (dice «' + x1.globo + '»)');
    if (x2.panel['bus-448'] !== 'Hoy no sale · vuelve a salir: mañana') mf.push('la 448 sin «primeras»: «Hoy no sale · vuelve a salir: mañana» (dice «' + x2.panel['bus-448'] + '»)');
    if (x2.panel[C1.id]) mf.push('la ' + linea(C1.id) + ' con otra huella en «red»: nada (dice «' + x2.panel[C1.id] + '»)');
    ok(mf.length === 0, 'las de frecuencia: con «primeras», «Hoy no sale · vuelve a salir: mañana, 07:20» (la 448)' + (k3 ? ' y «… ' + k3 + ', 21:40» (la 915)' : '')
       + ', y en el globo «448 (mañana)», sin esa hora, que es la de su cabecera; sin ellas, «… mañana», sin la hora; y una de pocas salidas cuyo recorrido no es el del fichero, nada', mf);
    // d) el día de servicio: una de pocas salidas que pasa de la medianoche (su servicio acaba antes de empezar), con sus viajes
    //    solo el día K-1 y el K+1 (un servicio de la prueba): el día K a las 00:30 es aún el K-1, que sale, y nada; a las
    //    11:00, «Hoy no sale» y que vuelve mañana, a la hora de su primera salida
    const noct = fijas.filter(id => { const s = servicio(id); return s && s[0] > s[1]; });
    const NL = noct[0], K = Math.min(2, n - 1);
    if (NL && K >= 1) {
      const masc = Array.from({ length: n + 1 }, (_, k) => (k === K - 1 || k === K + 1 ? '1' : '0')).join('');
      const lin = Object.assign({}, H.lineas, { [NL]: H.lineas[NL].map(v => [v[0], 'p137', v[2], v[3]]) });
      const m0 = Math.min(...H.lineas[NL].map(v => Number(String(v[3]).split(',')[0])).filter(Number.isFinite));
      const d = await mira({ horariosMas: { servicios: Object.assign({}, H.servicios, { p137: masc }), lineas: lin } },
                           [{ iso: fecha(K), hora: 30, ids: [NL] }, { iso: fecha(K), hora: 660, ids: [NL] }]);
      const esp = 'Hoy no sale · vuelve a salir: mañana, ' + hhmm(m0);
      ok(!d[0].idiomas.es.panel[NL] && d[1].idiomas.es.panel[NL] === esp,
        'el día de servicio: la ' + linea(NL) + ' (' + servicio(NL).join('–') + '), con viajes solo el ' + fecha(K - 1) + ' y el ' + fecha(K + 1) + ': el ' + fecha(K)
        + ' a las 00:30, nada (es aún el día de ayer, que sale); a las 11:00, «' + esp + '»', d.map(x => x.idiomas.es.panel[NL]));
    } else ok(false, 'el día de servicio: una de pocas salidas que pasa de la medianoche', { noct, n });
    // e) el fichero llega con el panel abierto, solo con las de pocas salidas (sin frecuencias que cambien ni «sin_viajes»): se vuelve a pintar
    const { ctx: c8, p: q8 } = await abrir({ nombre: 'hoy-no-137-tarde', conHorarios: true, horariosTarde: 1500, horariosMas: { sin_viajes: {}, frecuencias: {} } });
    const tarde = await q8.evaluate(async ([D, id]) => {
      const espera = ms => new Promise(x => setTimeout(x, ms));
      const t = () => { const e = document.querySelector('#bus-item-' + id + ' .bus-line-hoy-no'); return e ? e.textContent.replace(/\s+/g, ' ').trim().replace(/^⛔\s*/, '') : ''; };
      window.fechaCanaria = () => ({ iso: D, dia: new Date(D + 'T12:00:00Z').getUTCDay() });
      const antes = { cargado: !!TITSA_HORARIOS };
      toggleBusPanel(); await espera(100);
      antes.t = t();
      await espera(2600);
      const r = { antes, despues: { cargado: !!TITSA_HORARIOS, t: t() } };
      if (busPanelOpen) toggleBusPanel();
      return r;
    }, [D, C1.id]);
    await c8.close();
    ok(!tarde.antes.cargado && !tarde.antes.t && tarde.despues.cargado && tarde.despues.t === esp1,
      'el fichero llega con el panel abierto: la ' + linea(C1.id) + ', primero sin nada y, cuando llega, «' + esp1 + '» (sin frecuencias que cambien ni «sin_viajes»)', tarde);
  });

  /* Nota 139 (lo que decidió Jerome de la 137, su pregunta: «Sí, que lo haga»): las horas de A→B, las de TITSA. Con las
     «ventanas» del robot de los horarios, una línea de frecuencia se ofrece si está en servicio en el sentido del viaje
     a la hora de subir (al llegar a la parada; en un transbordo, la segunda al llegar al cambio), la tarjeta sin guagua
     dice las que le quedan hoy o las del primer día que tenga, y de madrugada cuenta la de ayer mientras siga. Con el
     fichero de verdad y unas «ventanas» de la prueba (lo que se espera sale de ellas); sin ellas, fuera de sus fechas,
     con otro recorrido o mal escritas, como antes. */
  await seccion('20. Las horas de A→B, las de TITSA', async () => {
    const H = JSON.parse(H_GUARDADO);
    const n = Math.round((Date.parse(H.hasta) - Date.parse(H.desde)) / 864e5);
    const fecha = k => new Date(Date.parse(H.desde + 'T12:00:00Z') + k * 864e5).toISOString().slice(0, 10);
    ok(n >= 3, 'el horario guardado cubre al menos cuatro días (del ' + H.desde + ' al ' + H.hasta + ')', n);
    if (n < 3) return;
    const D = fecha(1), D1 = fecha(2), FUERA = fecha(n + 1);
    const LOC = Object.fromEntries([...((html.match(/PRECIOS_GAS_LOCALE\s*=\s*\{([^}]*)\}/) || [, ''])[1]).matchAll(/(\w+)\s*:\s*'([^']+)'/g)].map(m => [m[1], m[2]]));
    const dia = (lg, iso) => new Intl.DateTimeFormat(LOC[lg] || 'es-ES', { weekday: 'long', timeZone: 'UTC' }).format(new Date(iso + 'T12:00:00Z'));
    const titsa = T_GUARDADO;
    const deFrecuencia = [...titsa.matchAll(/id:"(bus-[^"]+)"[\s\S]*?\bfrecuencia:"([^"]*)"/g)]
      .filter(m => /(\d+(?:[.,]\d+)?)\s*h\b/i.test(m[2]) || /\d+\s*min/i.test(m[2])).map(m => m[1]);
    // las ventanas de la prueba: ninguna de ninguna línea de frecuencia ningún día; la 127, hacia un lado de las 10:00 a
    // las 13:00 y de las 16:00 a las 22:25, y hacia el otro de las 09:00 a las 20:00; la 015, hacia los dos, de las 05:20
    // a la 01:40 del día siguiente (la 01:10, hacia el otro); y la 448, solo el día D1, de las 07:20 a las 21:45. Cada
    // lista, con dos días de más al final, fuera de las fechas del fichero: la app no los tiene que mirar (el día
    // FUERA, el siguiente al último, como antes)
    const vacio = () => Array.from({ length: n + 3 }, () => []);
    const cada = w => Array.from({ length: n + 3 }, () => w.map(x => x.slice()));
    const V = {};
    for (const id of deFrecuencia) V[id] = { '1': vacio(), '-1': vacio() };
    V['bus-127'] = { '1': cada([[600, 780], [960, 1345]]), '-1': cada([[540, 1200]]) };
    V['bus-015'] = { '1': cada([[320, 1540]]), '-1': cada([[320, 1510]]) };
    V['bus-448'] = { '1': vacio(), '-1': vacio() };
    V['bus-448']['1'][2] = [[440, 1305]]; V['bus-448']['-1'][2] = [[440, 1305]];
    // y la 102, hacia un lado, cuatro: de las 09:00 a las 10:00, de las 11:40 a las 12:40, una sola salida a las 16:40 y
    // de las 18:20 a las 19:20 (la tarjeta dice tres, y «…»)
    V['bus-102'] = { '1': cada([[540, 600], [700, 760], [1000, 1000], [1100, 1160]]), '-1': vacio() };
    // la 711N (su servicio, de 22:00 a 05:00), hacia un lado, de las 22:00 a las 02:00 del día siguiente: a las 03:00 ya
    // no es la de ayer (con su servicio sí lo sería); y la 110, hacia un lado, de las 00:05 a la 01:00: subiendo a las
    // 00:10 de mañana, la de mañana
    V['bus-711N'] = { '1': cada([[1320, 1560]]), '-1': vacio() };
    V['bus-110'] = { '1': cada([[5, 60]]), '-1': vacio() };
    const ver = async (op, casos) => {
      const { ctx: cx, p: px } = await abrir(Object.assign({ nombre: 'ventanas-139', conHorarios: true }, op));
      const r = await px.evaluate(async casos => {
        await horariosCargar();
        const L = id => TITSA_LINES.find(l => l.id === id);
        const en = (iso, min) => { window.fechaCanaria = () => ({ iso, dia: new Date(iso + 'T12:00:00Z').getUTCDay() }); window.horaCanaria = () => min; };
        const out = {};
        for (const c of casos) {
          try {
            en(c.iso, c.min);
            const l = L(c.id), ult = l.paradas.length - 1, circ = busEsCircular(l);
            const tramo = c.s === -1 ? { iA: ult, iB: 0, circular: circ } : { iA: 0, iB: ult, circular: circ };
            const s = typeof busSentidoTramo === 'function' ? busSentidoTramo(tramo.iA, tramo.iB, tramo.circular) : c.s;
            out[c.k] = { disp: c.sinSentido ? lineaDisponibleAhora(l) : lineaDisponibleAhora(l, s, c.t), txt: horarioDeLinea(l, tramo),
                         dia: busDiaDeServicio(l), no: busNoSaleHoy(l) };
          } catch (e) { out[c.k] = { error: String(e && e.message || e) }; }   // que un caso que se cae lo diga, sin parar los demás
        }
        return out;
      }, casos);
      await cx.close();
      return r;
    };
    // a) la 127 y la 015 con sus ventanas: dentro, sí; fuera, no, y la tarjeta dice las que quedan; de madrugada, la de
    //    ayer; la hora de subir (t); y sin el sentido, su servicio, como antes
    const casos = [
      { k: 'a0700', id: 'bus-127', iso: D, min: 420 }, { k: 'a1100', id: 'bus-127', iso: D, min: 660 },
      { k: 'a1400', id: 'bus-127', iso: D, min: 840 }, { k: 'v1400', id: 'bus-127', iso: D, min: 840, s: -1 },
      { k: 'a2300', id: 'bus-127', iso: D, min: 1380 }, { k: 'a1255', id: 'bus-127', iso: D, min: 750, t: 775 },
      { k: 'a1310', id: 'bus-127', iso: D, min: 750, t: 790 }, { k: 'sin', id: 'bus-127', iso: D, min: 420, sinSentido: true },
      { k: 'b0100', id: 'bus-015', iso: D1, min: 60 }, { k: 'b0300', id: 'bus-015', iso: D1, min: 180 },
      { k: 'c1100', id: 'bus-105', iso: D, min: 660 }, { k: 'fuera', id: 'bus-127', iso: FUERA, min: 420 },
      { k: 'cuatro', id: 'bus-102', iso: D, min: 420 }, { k: 'n0300', id: 'bus-711N', iso: D1, min: 180 },
      { k: 'm2350', id: 'bus-110', iso: D, min: 1430, t: 1450 },
    ];
    // sin «sin_viajes» (los días que no sale ninguna guagua cambian con cada fichero: lo que se mira aquí son las ventanas)
    const r = await ver({ horariosMas: { ventanas: V, sin_viajes: {} } }, casos);
    const m = [], d1 = dia('es', D1);
    const esp = { a0700: [false, '127 (10:00–13:00, 16:00–22:25)'], a1100: [true], a1400: [false, '127 (16:00–22:25)'], v1400: [true],
                  a2300: [false, '127 (' + d1 + ' 10:00–13:00, 16:00–22:25)'], a1255: [true], a1310: [false],
                  b0100: [true, null, -1], b0300: [false, '015 (05:20–01:40)', 0], c1100: [false, '105'], sin: [true], fuera: [true, '127 (06:25–21:10)'],
                  cuatro: [false, '102 (09:00–10:00, 11:40–12:40, 16:40, …)'], n0300: [false, '711 (22:00–02:00)', 0], m2350: [true] };
    for (const [k, [disp, txt, d]] of Object.entries(esp)) {
      const x = r[k];
      if (!x || x.disp !== disp || (txt && x.txt !== txt) || (d !== undefined && x.dia !== d))
        m.push(k + ': ' + JSON.stringify(x) + ' (se espera ' + JSON.stringify({ disp, txt, dia: d }) + ')');
    }
    ok(m.length === 0, 'con sus ventanas: la 127 a las 07:00, no («' + (r.a0700 || {}).txt + '»); a las 11:00, sí; a las 14:00, no («'
       + (r.a1400 || {}).txt + '»), y al revés, sí; a las 23:00, «' + (r.a2300 || {}).txt + '»; al llegar a la parada a las 12:55, sí, y a las 13:10, no; '
       + 'la 015 a la 01:00, con la de ayer (su día de servicio, el de ayer), y a las 03:00, no («' + (r.b0300 || {}).txt + '»); la 105, sin ninguna, '
       + 'no («105»); la 102, con cuatro, «' + (r.cuatro || {}).txt + '»; la 711N a las 03:00, ya no la de ayer («' + (r.n0300 || {}).txt + '», su día de servicio, hoy); '
       + 'la 110 al subir a las 00:10 de mañana, sí; sin el sentido, o fuera de las fechas del fichero, su servicio («' + (r.fuera || {}).txt + '»)', m);
    // b) sin «ventanas», con otro recorrido de la 127 que el del fichero, o mal escritas: su servicio, como antes, sin errores
    const antes = [{ k: 'a0700', id: 'bus-127', iso: D, min: 420 }, { k: 'b0300', id: 'bus-015', iso: D1, min: 180 }];
    const sinV = await ver({ horariosMas: { sin_viajes: {} }, horariosSin: ['ventanas'] }, antes);
    const otraRed = await ver({ horariosMas: { ventanas: V, sin_viajes: {}, red: Object.assign({}, H.red, { 'bus-127': 'ffffffff', 'bus-015': 'ffffffff' }) } }, antes);
    const malas = [];
    for (const vv of [[V['bus-127']], { 'bus-127': 'x', 'bus-015': { '1': 'x' } }, { 'bus-127': { '1': cada([['a', 900]]), '-1': cada([[1300, 1200]]) } }])
      malas.push(await ver({ horariosMas: { ventanas: vv, sin_viajes: {} } }, antes));
    const comoAntes = x => x.a0700.disp === true && x.a0700.txt === '127 (06:25–21:10)' && x.b0300.disp === false;
    ok([sinV, otraRed].concat(malas).every(comoAntes), 'sin «ventanas», con otro recorrido que el del fichero, o mal escritas (una lista, un texto, '
       + 'una ventana con una hora que no es un número o al revés): su servicio, como antes (la 127 a las 07:00, disponible: «127 (06:25–21:10)»)',
       [sinV, otraRed].concat(malas).map(x => [x.a0700, x.b0300]));
    // c) con «sin_viajes» la 015 los días E1 y E2 (el segundo y el tercero del fichero): el E1 a la 01:00 aún es el día
    //    E0, el primero (con la de ayer abierta), y sale; a las 03:00, no sale, y la tarjeta dice el día E3, el primero
    //    en que sale, con sus ventanas (no las del E2, el de mañana, que tampoco sale)
    const E0 = fecha(0), E1 = fecha(1), E2 = fecha(2), E3 = fecha(3);
    const sv = await ver({ horariosMas: { ventanas: V, sin_viajes: { 'bus-015': [E1, E2] } } }, [{ k: 'b0100', id: 'bus-015', iso: E1, min: 60 },
                                                                                 { k: 'b0300', id: 'bus-015', iso: E1, min: 180 }]);
    const e3 = '015 (' + dia('es', E3) + ' 05:20–01:40)';
    ok(sv.b0100.disp && !sv.b0100.no && sv.b0100.dia === -1 && !sv.b0300.disp && sv.b0300.no && sv.b0300.txt === e3,
      'con «sin_viajes» de la 015 el ' + E1 + ' y el ' + E2 + ': el ' + E1 + ' a la 01:00, su día es el ' + E0 + ' y sale; a las 03:00, «Hoy no sale», '
      + 'y la tarjeta dice «' + e3 + '», el primer día en que sale', sv);
    // d) A→B: de una punta a otra de la 448 el día D a las 11:00, ninguna de frecuencia, y la tarjeta dice las ventanas
    //    de la 448 del día D1, con el nombre del día, en los once idiomas; el día D1, se ofrece. Y al llegar a la parada:
    //    con 1,5 km a pie (20 minutos), la 127 que deja de estar en servicio a las 13:00 ya no se ofrece a las 12:50
    const { ctx: ct, p: pt } = await abrir({ nombre: 'ventanas-139-ab', conHorarios: true, horariosMas: { ventanas: V, sin_viajes: {} } });
    const t = await pt.evaluate(async ([D, D1, IDIOMAS]) => {
      const espera = ms => new Promise(x => setTimeout(x, ms));
      await horariosCargar();
      const en = (iso, min) => { window.fechaCanaria = () => ({ iso, dia: new Date(iso + 'T12:00:00Z').getUTCDay() }); window.horaCanaria = () => min; };
      const L = id => TITSA_LINES.find(l => l.id === id);
      const P = L('bus-448').paradas, A = P[0], B = P[P.length - 1];
      const usa = pl => [pl.direct && pl.direct.line, pl.transfer && pl.transfer.line1, pl.transfer && pl.transfer.line2].filter(Boolean);
      en(D, 660);
      const p0 = findBestBusPlan(paradasPorLinea(A.lat, A.lng), paradasPorLinea(B.lat, B.lng));
      const out = { d0: usa(p0).map(l => l.numero), d0Frec: usa(p0).some(busEsDeFrecuencia), fuera: (p0.fueraDeHorario || []).map(l => l.numero), tarjetas: [] };
      for (const lg of IDIOMAS) {
        setLang(lg); await espera(30);
        routeOrigin = { lat: A.lat, lng: A.lng }; routeDest = { lat: B.lat, lng: B.lng };
        await calculateBusPlan();
        out.tarjetas.push({ lg, txt: document.getElementById('route-bus-detail').textContent, dia1: busDiaSemana(1), base: tx('busFueraHorario', { lineas: '' }).slice(0, 12) });
      }
      setLang('es'); await espera(30);
      en(D1, 660);
      const p1 = findBestBusPlan(paradasPorLinea(A.lat, A.lng), paradasPorLinea(B.lat, B.lng));
      out.d1 = usa(p1).map(l => l.numero); out.d1Frec = usa(p1).some(busEsDeFrecuencia);
      // la 127 de punta a punta, sola, con la parada de subir a 1,5 km a pie (20 minutos) y la de bajar al lado
      const l127 = L('bus-127'), u = l127.paradas.length - 1;
      const sola = (i, km) => [{ stop: l127.paradas[i], lines: [{ line: l127, stopIndex: i }], walkKm: km, rectaKm: km / 1.3 }];
      en(D, 770);
      const lejos = findBestBusPlan(sola(0, 1.5), sola(u, 0)), cerca = findBestBusPlan(sola(0, 0), sola(u, 0));
      out.lejos = { directa: lejos.direct ? lejos.direct.line.numero : null, fuera: (lejos.fueraDeHorario || []).map(l => l.numero), txt: lejos.fueraTramos && lejos.fueraTramos['bus-127'] ? horarioDeLinea(l127, lejos.fueraTramos['bus-127']) : null };
      out.cerca = { directa: cerca.direct ? cerca.direct.line.numero : null };
      return out;
    }, [D, D1, IDIOMAS]);
    await ct.close();
    const malT = t.tarjetas.filter(x => x.txt.indexOf('448 (' + x.dia1 + ' 07:20–21:45)') < 0 || x.txt.indexOf(x.base) !== 0 || /\{[a-z]+\}/.test(x.txt));
    ok(!t.d0Frec && t.d0.length === 0 && t.fuera.indexOf('448') >= 0 && malT.length === 0 && t.d1Frec,
      'A→B, con ninguna de frecuencia en servicio el ' + D + ': de una punta a otra de la 448, ninguna, y la tarjeta dice «448 ('
      + dia('es', D1) + ' 07:20–21:45)» en los ' + IDIOMAS.length + ' idiomas; el ' + D1 + ' se ofrece (' + t.d1.join('+') + ')', malT.length ? malT.slice(0, 3) : t);
    ok(t.cerca.directa === '127' && t.lejos.directa === null && t.lejos.fuera.indexOf('127') >= 0 && t.lejos.txt === '127 (16:00–22:25)',
      'al llegar a la parada: a las 12:50, la 127 que sale hasta las 13:00, al lado, sí; con 20 minutos a pie, no, y la tarjeta dice «'
      + t.lejos.txt + '»', { cerca: t.cerca, lejos: t.lejos });
    // e) un transbordo: la segunda línea, al llegar al cambio. La 127 de su primera parada a una que comparte con otra de
    //    frecuencia, y esa otra tres paradas más allá: con las dos en servicio todo el día, el transbordo; si la segunda
    //    deja de estar en servicio 5 minutos después de ahora (antes de llegar al cambio), no, y es «fuera de horario»
    const todoElDia = cada([[0, 1439]]);
    const tr = async () => {
      const { ctx: cx, p: px } = await abrir({ nombre: 'ventanas-139-tr', conHorarios: true, horariosMas: { ventanas: V, sin_viajes: {} } });
      const x = await px.evaluate(async ([D, todoElDia]) => {
        await horariosCargar();
        window.fechaCanaria = () => ({ iso: D, dia: new Date(D + 'T12:00:00Z').getUTCDay() }); window.horaCanaria = () => 600;
        const clave = p => p.lat.toFixed(4) + ',' + p.lng.toFixed(4);
        const l1 = TITSA_LINES.find(l => l.id === 'bus-127');
        TITSA_HORARIOS.ventanas['bus-127'] = { '1': todoElDia, '-1': todoElDia };
        for (const l2 of TITSA_LINES.filter(l => l.id !== l1.id && busEsDeFrecuencia(l) && !busEsCircular(l))) {
          for (let i1 = 1; i1 < l1.paradas.length; i1++) {
            const i2 = l2.paradas.findIndex(p => clave(p) === clave(l1.paradas[i1]));
            if (i2 < 0 || i2 + 3 >= l2.paradas.length || l1.paradas.some(p => clave(p) === clave(l2.paradas[i2 + 3]))) continue;
            const O = [{ stop: l1.paradas[0], lines: [{ line: l1, stopIndex: 0 }], walkKm: 0, rectaKm: 0 }];
            const Z = [{ stop: l2.paradas[i2 + 3], lines: [{ line: l2, stopIndex: i2 + 3 }], walkKm: 0, rectaKm: 0 }];
            TITSA_HORARIOS.ventanas[l2.id] = { '1': todoElDia, '-1': todoElDia };
            const p = findBestBusPlan(O, Z);
            if (!(p.transfer && p.transfer.line1 === l1 && p.transfer.line2 === l2)) continue;
            const hasta = todoElDia.map(() => [[0, 605]]);
            TITSA_HORARIOS.ventanas[l2.id] = { '1': hasta, '-1': hasta };
            const q = findBestBusPlan(O, Z);
            return { l2: l2.numero, i1, i2, ida: p.transfer.line1.numero + '+' + p.transfer.line2.numero,
                     corta: q.transfer ? q.transfer.line1.numero + '+' + q.transfer.line2.numero : null, fuera: (q.fueraDeHorario || []).map(l => l.numero),
                     llega: Math.round(600 + p.transfer.waitMin1 + p.transfer.busMin1) };
          }
        }
        return null;
      }, [D, todoElDia]);
      await cx.close();
      return x;
    };
    const x = await tr();
    ok(!!x && x.ida === '127+' + x.l2 && x.corta === null && x.fuera.indexOf(x.l2) >= 0 && x.llega > 605,
      'un transbordo: la 127 y la ' + (x ? x.l2 : '?') + ' (en la parada ' + (x ? x.i1 : '?') + ' de la 127), las dos en servicio todo el día: «'
      + (x ? x.ida : '?') + '»; si la ' + (x ? x.l2 : '?') + ' deja de estar en servicio a las 10:05 y al cambio se llega a las ' + (x ? Math.floor(x.llega / 60) + ':' + String(x.llega % 60).padStart(2, '0') : '?')
      + ', ninguno, y está «fuera de horario»', x);
  });

  /* 21. El fichero del día (16-12-2026): el datos/titsa-horarios.json de main, el que rehace el robot. Las secciones 12
     y 14 a 20 usan el guardado; aquí, que está hecho con los recorridos de datos/titsa.js de main (su «red», la huella de
     cada recorrido, como la escriben el robot y la app) y que la app lo carga, con sus fechas y sus líneas. */
  await seccion('21. El fichero del día, el del robot', async () => {
    const H = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'titsa-horarios.json'), 'utf8'));
    const T = fs.readFileSync(path.join(__dirname, '..', 'datos', 'titsa.js'), 'utf8'), R = {};
    for (const m of T.matchAll(/id:"(bus-[^"]+)",[\s\S]*?\bparadas:\[([^\]]*)\]/g)) R[m[1]] = [...m[2].matchAll(/"([^"]+)"/g)].map(x => x[1]);
    const red = H.red || {}, ids = Object.keys(red), malRed = ids.filter(id => !R[id] || red[id] !== huella(R[id]));
    ok(ids.length > 100 && malRed.length === 0, 'el fichero del día está hecho con los recorridos de datos/titsa.js: la huella de sus '
      + ids.length + ' líneas', malRed.slice(0, 10));
    const { ctx: cx, p: px } = await abrir({ nombre: 'fichero-del-dia', conHorarios: true, delDia: true });
    const r = await px.evaluate(async () => {
      await horariosCargar();
      const h = typeof TITSA_HORARIOS !== 'undefined' ? TITSA_HORARIOS : null;
      return { desde: h && h.desde, hasta: h && h.hasta, lineas: h ? Object.keys(h.lineas || {}).length : 0 };
    });
    await cx.close();
    const n = Object.keys(H.lineas || {}).length;
    ok(r.desde === H.desde && r.hasta === H.hasta && r.lineas === n && n > 0,
      'la app lo carga, con sus fechas (del ' + H.desde + ' al ' + H.hasta + ') y sus ' + n + ' líneas de pocas salidas', r);
  });

  await seccion('22. Los días de las de pocas salidas sin su horario de hoy', async () => {
    /* 19-12-2026: la 402 (de lunes a viernes; TITSA no da sus horas de paso en su GTFS y va sin horario) se ofrecía en
       A→B el sábado. Con el fichero del día: el sábado 19, no, y la tarjeta dice cuándo vuelve; el lunes 21, sí; un
       martes que el fichero da por festivo (de prueba), no. La 464, con su horario, como siempre. Y sin el fichero (sin
       conexión), una de lunes a viernes y una de «S-D y festivos», cada una sus días.
       24-12-2026: las fechas del fichero, puestas aquí (del 18 al 24 de diciembre) y la 402 sin horario: hasta ahora eran
       las del fichero del día, y al cambiarlo el robot la prueba salía mal sola. Y los festivos oficiales, fuera de esas
       fechas: el viernes 25, no; en ellas mandan los de TITSA; y con un fichero de antes, sin ellos, los sabe la app
       (nota 151). Y una
       lanzadera de la universidad que TITSA no da esos días («sin_viajes»): no se ofrece y dice «Hoy no sale». Y las que
       el GTFS no trae en ninguna fecha («sin_ruta»; la 475): pasado el fichero, tampoco. */
    const H = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos', 'titsa-horarios.json'), 'utf8'));
    const lineas = Object.assign({}, H.lineas); delete lineas['bus-402']; delete lineas['bus-605'];
    const FECHAS = { desde: '2026-12-18', hasta: '2026-12-24', festivos: ['2026-12-22'], lineas };
    const { ctx: cx, p: px } = await abrir({ nombre: 'dias', conHorarios: true, delDia: true, horariosMas: Object.assign({}, FECHAS,
      { sin_viajes: {}, festivos_oficiales: ['2026-12-21', '2026-12-25', '2026-12-29', '2027-01-06'] }) });
    const r = await px.evaluate(async () => {
      await horariosCargar();
      const L = id => TITSA_LINES.find(l => l.id === id);
      const en = (iso, min) => { window.fechaCanaria = () => ({ iso, dia: new Date(iso + 'T12:00:00Z').getUTCDay() }); window.horaCanaria = () => min; };
      const l = L('bus-402');
      const A = l.paradas.find(p => p.nombre.startsWith('La Tosquita')), B = l.paradas.find(p => p.nombre.startsWith('El Delgadillo'));
      const ver = iso => {
        en(iso, 600);
        const plan = findBestBusPlan(paradasPorLinea(A.lat, A.lng), paradasPorLinea(B.lat, B.lng));
        const ids = [plan.direct && plan.direct.line.id, plan.transfer && plan.transfer.line1.id, plan.transfer && plan.transfer.line2.id];
        return { disp: lineaDisponibleAhora(l), txt: horarioDeLinea(l), directa: plan.direct ? plan.direct.line.numero : null,
                 conLa402: ids.includes('bus-402') };
      };
      const lab = iso => { en(iso, 600); return busDiaLaborable(); };
      return { sab: ver('2026-12-19'), lun: ver('2026-12-21'), mar: ver('2026-12-22'),
               navidad: ver('2026-12-25'), lun28: ver('2026-12-28'), reyes: ver('2027-01-06'),
               lab: { nav: lab('2026-12-25'), l28: lab('2026-12-28'), lun: lab('2026-12-21'), mar: lab('2026-12-22'), solo: lab('2026-12-29'), mie30: lab('2026-12-30') },
               l464sab: (en('2026-12-19', 600), lineaDisponibleAhora(L('bus-464'))) };
    });
    await cx.close();
    ok(r.sab.disp === false && r.sab.conLa402 === false && r.sab.txt === '402 (lunes 05:10–22:20)',
      'el sábado 19, A→B no ofrece la 402 (de lunes a viernes), y la tarjeta dice cuándo vuelve', r.sab);
    ok(r.lun.disp === true && r.lun.directa === '402', 'el lunes 21, sí', r.lun);
    ok(r.mar.disp === false && r.mar.conLa402 === false, 'un martes que el fichero da por festivo (el 22, de prueba), no: cuenta como domingo', r.mar);
    ok(r.navidad.disp === false && r.navidad.conLa402 === false && r.navidad.txt === '402 (lunes 05:10–22:20)' && r.reyes.disp === false
       && r.lun28.disp === true && r.lun28.directa === '402',
      'fuera de las fechas del fichero, los festivos oficiales: el viernes 25 de diciembre y el miércoles 6 de enero, no (vuelve el lunes); el lunes 28, sí', { nav: r.navidad, reyes: r.reyes, l28: r.lun28 });
    ok(r.lab.nav === false && r.lab.l28 === true && r.lab.lun === true && r.lab.mar === false && r.lab.solo === false && r.lab.mie30 === true,
      'y las notas de los laborables, igual: el 25 no es laborable; en las fechas del fichero mandan los festivos de TITSA (el 21, oficial de prueba, sí es laborable; el 22, no); y uno que solo trae la lista del robot (el 29, de prueba) también cuenta', r.lab);
    const mira = async mas => {
      const { ctx: cz, p: pz } = await abrir({ nombre: 'pausa', conHorarios: true, delDia: true, horariosMas: Object.assign({}, FECHAS, mas) });
      const x = await pz.evaluate(async () => {
        await horariosCargar();
        const L = id => TITSA_LINES.find(l => l.id === id);
        const en = (iso, min) => { window.fechaCanaria = () => ({ iso, dia: new Date(iso + 'T12:00:00Z').getUTCDay() }); window.horaCanaria = () => min; };
        const de = iso => { en(iso, 600); return { disp: lineaDisponibleAhora(L('bus-605')), info: busHoyNoSaleInfo(L('bus-605')), l402: lineaDisponibleAhora(L('bus-402')) }; };
        const nosale = iso => { en(iso, 600); const l = L('bus-475');
          return [lineaDisponibleAhora(l), busHoyNoSalePanel(l), horarioDeLinea(l), lineaDisponibleAhora(L('bus-402'))]; };
        const idiomas = []; en('2026-12-28', 600);
        for (const lg of SUPPORTED_LANGS) { setLang(lg); await new Promise(z => setTimeout(z, 60)); idiomas.push(busHoyNoSalePanel(L('bus-475')) === tx('busHoyNoSale') && tx('busHoyNoSale') ? tx('busHoyNoSale') : 'MAL ' + lg); }
        setLang('es');
        return { mie: de('2026-12-23'), vie25: de('2026-12-25'), l475: { mie23: nosale('2026-12-23'), lun28: nosale('2026-12-28'), mar12: nosale('2027-01-12'), vie18: nosale('2026-12-18') }, idiomas };
      });
      await cz.close();
      return x;
    };
    const dias = [18, 19, 20, 21, 22, 23, 24].map(d => '2026-12-' + d);
    const pausa = await mira({ sin_viajes: { 'bus-605': dias }, festivos_oficiales: [] });
    ok(pausa.mie.disp === false && pausa.mie.info && pausa.mie.info.k === null, 'la 605, la lanzadera de la universidad, que TITSA no da en esas fechas: no se ofrece el miércoles 23, y «Hoy no sale» sin día de vuelta', pausa.mie);
    const viejo = await mira({ sin_viajes: {}, festivos_oficiales: undefined });
    ok(viejo.mie.disp === true && viejo.vie25.l402 === false, 'con un fichero de antes del 24-12-2026 (sin eso), la 605 se ofrecía (el fallo que se arregla); la 402, el 25, no: el festivo lo sabe la app (nota 151)', viejo);
    /* 24-12-2026: la 475, que el GTFS no trae en ninguna fecha (Jerome: «Déjala con «Hoy no sale» hasta que TITSA lo confirme») */
    const s475 = { 'bus-475': dias }, no = [false, 'Hoy no sale', '475', true], J = x => JSON.stringify(x);
    const sinRuta = await mira({ sin_viajes: s475, sin_ruta: ['bus-475'], festivos_oficiales: [] });
    ok(J(sinRuta.l475.mie23) === J(no) && J(sinRuta.l475.lun28) === J(no) && J(sinRuta.l475.mar12) === J(no),
      'la 475, en «sin_ruta»: «Hoy no sale» y no se ofrece, ni en las fechas del fichero ni después (el lunes 28 y el 12 de enero); la 402, que no va ahí, sí', sinRuta.l475);
    ok(sinRuta.idiomas.length === 11 && new Set(sinRuta.idiomas).size >= 10 && !sinRuta.idiomas.some(x => /^MAL/.test(x)), 'y lo dice en los once idiomas: ' + sinRuta.idiomas.join(' · '), sinRuta.idiomas);
    const repuesta = await mira({ sin_viajes: {}, sin_ruta: [], festivos_oficiales: [] }), rara = await mira({ sin_viajes: s475, sin_ruta: 'bus-475', festivos_oficiales: [] });
    ok(repuesta.l475.lun28[0] === true && repuesta.l475.lun28[1] === '' && rara.l475.lun28[0] === true,
      'si TITSA la repone, vuelve sola; y con un «sin_ruta» mal escrito, como antes', { repuesta: repuesta.l475, rara: rara.l475 });
    ok(r.l464sab === true, 'la 464, con su horario, el sábado: lo dice su horario, no esta regla', r.l464sab);
    const { ctx: cy, p: py } = await abrir({ nombre: 'dias-sin' });
    const r2 = await py.evaluate(() => {
      const en = (iso, min) => { window.fechaCanaria = () => ({ iso, dia: new Date(iso + 'T12:00:00Z').getUTCDay() }); window.horaCanaria = () => min; };
      const a10 = l => l.servicio && l.servicio.desde <= '10:00' && l.servicio.hasta >= '10:00';
      const fija = TITSA_LINES.find(l => /^L-V, /.test(l.frecuencia || '') && !/^bus-40[1-5]$/.test(l.id) && a10(l));
      const finde = TITSA_LINES.find(l => /^S-D y festivos, /.test(l.frecuencia || '') && a10(l));
      const d = (l, iso) => (en(iso, 600), l ? lineaDisponibleAhora(l) : null);
      return { fija: fija && fija.id, finde: finde && finde.id, fijaSab: d(fija, '2027-01-09'), fijaLun: d(fija, '2027-01-11'),
               findeSab: d(finde, '2027-01-09'), findeDom: d(finde, '2027-01-10'), findeLun: d(finde, '2027-01-11') };
    });
    await cy.close();
    ok(r2.fija && r2.fijaSab === false && r2.fijaLun === true,
      'sin el fichero de horarios, la ' + r2.fija + ' (de lunes a viernes): el sábado no, el lunes sí', r2);
    ok(r2.finde && r2.findeSab === true && r2.findeDom === true && r2.findeLun === false,
      'y la ' + r2.finde + ' («S-D y festivos»): el sábado y el domingo sí, el lunes no', r2);
  });

  await seccion('23. Un día que el fichero no trae: los festivos y los avisos de TITSA y del tranvía', async () => {
    /* 24-12-2026 (nota 151). Con el horario guardado (del 15 al 21 de diciembre), las fiestas quedan fuera de sus fechas,
       como el 25 quedó fuera del fichero del 22. Lo esperado va escrito aquí aparte, no sale de la app. */
    const SIETE = { 'bus-105': 'L-V, ', 'bus-127': 'L-V, ', 'bus-128': 'L-V, ', 'bus-385': 'L-V, ', 'bus-923': 'L-V, ', 'bus-940': 'L-V, ', 'bus-253': 'L-S, ' };
    // Decreto 115/2026, BOC 133 de 3 de julio de 2026: las once de 2027 y la insular; y las dos que ese año caen en domingo
    const BOC2027 = ['2027-01-01', '2027-01-06', '2027-02-02', '2027-03-25', '2027-03-26', '2027-05-01', '2027-05-30', '2027-08-15', '2027-08-16',
      '2027-10-12', '2027-11-01', '2027-12-06', '2027-12-08', '2027-12-25'];
    // y los del fichero del robot (tools/datos/festivos-tenerife.json, del BOE): los mismos, los que caen de lunes a sábado
    const ROBOT = Object.keys(JSON.parse(fs.readFileSync(path.join(__dirname, 'datos', 'festivos-tenerife.json'), 'utf8')).dias).filter(d => d.startsWith('2027'));
    const VIERNES_SANTO = ['2026-04-03', '2027-03-26', '2028-04-14', '2029-03-30', '2030-04-19', '2035-03-23', '2038-04-23'];
    const { ctx: cx, p: px } = await abrir({ nombre: 'sin-dia', conHorarios: true });
    const r = await px.evaluate(async ([SIETE, VIERNES_SANTO]) => {
      await horariosCargar();
      const en = (iso, min) => { window.fechaCanaria = () => ({ iso, dia: new Date(iso + 'T12:00:00Z').getUTCDay() }); window.horaCanaria = () => min; };
      const min = t => +t.slice(0, 2) * 60 + +t.slice(3);
      const o = { h: [TITSA_HORARIOS.desde, TITSA_HORARIOS.hasta], de2027: [], santos: {}, dias: {}, antes: {}, lab: {} };
      for (let t = Date.UTC(2027, 0, 1); t < Date.UTC(2028, 0, 1); t += 864e5) { const iso = new Date(t).toISOString().slice(0, 10); if (busEsFestivo(iso)) o.de2027.push(iso); }
      for (const v of VIERNES_SANTO) { const m = k => new Date(Date.parse(v + 'T12:00:00Z') + k * 864e5).toISOString().slice(0, 10); o.santos[v] = [busEsFestivo(m(-2)), busEsFestivo(m(-1)), busEsFestivo(v), busEsFestivo(m(1))]; }
      // las líneas que no salen todos los días, a las 10:00 de cuatro días: las que se ofrecen aunque ese día no salgan, y al revés
      const dias = l => SIETE[l.id] || (/^(L-V, |L-S, |S-D y festivos, )/.exec(l.frecuencia || '') || [])[1];
      const con = TITSA_LINES.filter(l => dias(l) && !l.fueraDeServicio);
      const sale = { '2026-12-25': { 'S-D y festivos, ': 1 }, '2026-12-26': { 'L-S, ': 1, 'S-D y festivos, ': 1 }, '2026-12-27': { 'S-D y festivos, ': 1 }, '2026-12-28': { 'L-V, ': 1, 'L-S, ': 1 } };
      for (const iso in sale) { en(iso, 600); o.dias[iso] = { n: con.length, mal: con.filter(l => busNoSalePorSusDias(l) === !!sale[iso][dias(l)]).map(l => l.numero) }; o.lab[iso] = busDiaLaborable(); }
      // minuto a minuto, de cinco en cinco, qué se ofrece antes de que empiece el servicio
      const g = TITSA_LINES.filter(l => l.tipo !== 'tranvia' && !l.fueraDeServicio), tr = TITSA_LINES.filter(l => l.tipo === 'tranvia');
      const cruza = l => min(l.servicio.desde) > min(l.servicio.hasta);
      for (const iso of ['2026-12-25', '2027-01-01', '2027-01-06']) {
        const de = {}, falta = new Set();
        for (let m = 0; m < 490; m += 5) { en(iso, m); for (const l of g) {
          const suya = cruza(l) ? m <= min(l.servicio.hasta) : (min(l.servicio.hasta) <= 490 && m >= min(l.servicio.desde) && m <= min(l.servicio.hasta));
          const debe = iso !== '2026-12-25' && suya && busDiasSale(l, 0) !== false;
          if (lineaDisponibleAhora(l) !== debe) (debe ? falta.add(l.numero) : (de[l.numero] = de[l.numero] || []).push(m)); } }
        en(iso, 490); const alas = g.filter(l => lineaDisponibleAhora(l)).length; en(iso, 489); const antes = g.filter(l => lineaDisponibleAhora(l)).length;
        o.antes[iso] = { deMas: Object.keys(de), deMenos: [...falta], alas0810: alas, alas0809: antes };
      }
      const T = (iso, m) => (en(iso, m), tr.map(l => lineaDisponibleAhora(l)));
      o.tranvia = { n: tr.length, h2030: T('2026-12-24', 1230), h2031: T('2026-12-24', 1231), h0759: T('2026-12-25', 479), h0800: T('2026-12-25', 480), otro: T('2026-12-28', 1300) };
      // se sube pasada la medianoche: a las 23:50 del 24, andando 20 minutos
      const L = id => TITSA_LINES.find(l => l.id === id); en('2026-12-24', 1430); o.cruce = [lineaDisponibleAhora(L('bus-711N')), lineaDisponibleAhora(L('bus-711N'), 1, 1450)];
      return o;
    }, [SIETE, VIERNES_SANTO]);
    await cx.close();
    ok(r.h[1] < '2026-12-24', 'el horario guardado no llega a las fiestas (del ' + r.h.join(' al ') + ')', r.h);
    ok(JSON.stringify(r.de2027) === JSON.stringify(BOC2027), 'los festivos de 2027 en Tenerife, los del BOC: ' + r.de2027.length, r.de2027);
    const sinDomingo = l => l.filter(d => new Date(d + 'T12:00:00Z').getUTCDay() !== 0);
    ok(ROBOT.length >= 12 && JSON.stringify(sinDomingo(r.de2027)) === JSON.stringify(sinDomingo(ROBOT)), 'y son los mismos ' + ROBOT.length + ' que lleva el robot, del BOE (sin los que caen en domingo)', [r.de2027, ROBOT]);
    ok(Object.values(r.santos).every(x => JSON.stringify(x) === '[false,true,true,false]'), 'el Jueves y el Viernes Santo de ' + VIERNES_SANTO.length + ' años, y ni el miércoles ni el sábado', r.santos);
    ok(Object.values(r.dias).every(x => x.n >= 35 && x.mal.length === 0), 'las ' + r.dias['2026-12-25'].n + ' líneas que no salen todos los días, cada una los suyos: el 25 (festivo), el sábado 26, el domingo 27 y el lunes 28', r.dias);
    ok(r.lab['2026-12-25'] === false && r.lab['2026-12-28'] === true, 'el 25 no es laborable para las notas de TITSA; el lunes 28, sí', r.lab);
    ok(r.antes['2026-12-25'].deMas.length === 0 && r.antes['2026-12-25'].alas0809 === 0 && r.antes['2026-12-25'].alas0810 > 80,
      'el 25, ninguna guagua hasta las 08:10 (a las 08:10, ' + r.antes['2026-12-25'].alas0810 + ' líneas)', r.antes['2026-12-25']);
    ok(['2027-01-01', '2027-01-06'].every(k => r.antes[k].deMas.length === 0 && r.antes[k].deMenos.length === 0 && r.antes[k].alas0810 > 80),
      'el 1 y el 6 de enero, hasta las 08:10 solo las nocturnas y las que acaban pasada la medianoche', r.antes);
    ok(r.tranvia.n === 2 && r.tranvia.h2030.every(Boolean) && !r.tranvia.h2031.some(Boolean) && !r.tranvia.h0759.some(Boolean) && r.tranvia.h0800.every(Boolean) && r.tranvia.otro.every(Boolean),
      'el tranvía, el 24 hasta las 20:30 y el 25 desde las 08:00; otro día, como siempre', r.tranvia);
    ok(r.cruce[0] === true && r.cruce[1] === false, 'a las 23:50 del 24, con 20 minutos a pie, la 711 ya sería la del 25: no', r.cruce);

    // con el fichero que sí trae el 25, manda el fichero; el aviso del tranvía vale igual
    const { ctx: cy, p: py } = await abrir({ nombre: 'con-dia', conHorarios: true, horariosMas: { hasta: '2026-12-26' } });
    const f = await py.evaluate(async () => {
      await horariosCargar();
      const en = (iso, min) => { window.fechaCanaria = () => ({ iso, dia: new Date(iso + 'T12:00:00Z').getUTCDay() }); window.horaCanaria = () => min; };
      const L = id => TITSA_LINES.find(l => l.id === id); en('2026-12-25', 420);
      return { festivo: busEsFestivo('2026-12-25'), aviso: busAvisoDe(L('bus-111'), 0), tranvia: lineaDisponibleAhora(L('tram-L1')), sinDias: busDiasSale(L('bus-127'), 0) };
    });
    await cy.close();
    ok(f.festivo === false && f.aviso === null && f.sinDias === null && f.tranvia === false, 'en un día que el fichero sí trae manda el fichero, también sobre el festivo; el aviso del tranvía, igual', f);

    // la tarjeta de A→B, de verdad, en los once idiomas
    const { ctx: cz, p: pz } = await abrir({ nombre: 'tarjeta-151', conHorarios: true });
    const ver = (iso, m, de, a) => pz.evaluate(async ([iso, m, de, a]) => {
      window.fechaCanaria = () => ({ iso, dia: new Date(iso + 'T12:00:00Z').getUTCDay() }); window.horaCanaria = () => m;
      const S = TITSA_PARADAS, q = n => S[n] || S[Object.keys(S).find(k => S[k].n === n)], tr = TITSA_LINES.find(l => l.id === 'tram-L1').paradas;
      const P = n => n === 'La Trinidad' ? { lat: tr[tr.length - 1].lat, lng: tr[tr.length - 1].lng } : { lat: q(n).la, lng: q(n).lo };
      routeOrigin = Object.assign({ id: 'a', name: de, emoji: '🚏' }, P(de)); routeDest = Object.assign({ id: 'b', name: a, emoji: '🚏' }, P(a));
      await calculateBusPlan();
      return { t: document.getElementById('route-bus-summary').textContent.trim(), d: document.getElementById('route-bus-detail').textContent.trim() };
    }, [iso, m, de, a]);
    const SC = 'Intercambiador Santa Cruz', t2 = await ver('2026-12-25', 120, SC, '7571'), t6 = await ver('2026-12-25', 390, SC, '7571'), t9 = await ver('2026-12-25', 540, SC, '7571');
    ok(t2.t === 'Sin guagua' && /\b711 \(22:00\)/.test(t2.d) && /\b111 \(08:10–/.test(t2.d), 'el 25 a las 02:00, al Aeropuerto Sur: «Sin guagua», la 711 a las 22:00 y la 111 desde las 08:10', t2);
    ok(t6.t === 'Sin guagua' && /\b111 \(08:10–/.test(t6.d) && !/05:30/.test(t6.d), 'a las 06:30, la 111 desde las 08:10, no desde las 05:30', t6);
    ok(/^~\d+/.test(t9.t), 'y a las 09:00 ya hay guagua', t9);
    // lo que dice la tarjeta de una línea: el tranvía el 24 a las 21:30; la 971 (solo de madrugada) el 25; la 111 el 31 por la noche; y
    // una con su horario que ya no sale en lo que queda de fichero, solo su número (la 970, en Nochebuena, decía «970 (23:50–05:15)»);
    // y las que dicen sus horas en la frecuencia, las suyas
    const dice = await pz.evaluate(() => {
      const en = (iso, min) => { window.fechaCanaria = () => ({ iso, dia: new Date(iso + 'T12:00:00Z').getUTCDay() }); window.horaCanaria = () => min; };
      const L = id => TITSA_LINES.find(l => l.id === id), tramo = l => ({ iA: 0, iB: l.paradas.length - 1, circular: busEsCircular(l) });
      const x = (iso, m, id) => (en(iso, m), horarioDeLinea(L(id), tramo(L(id))));
      return [x('2026-12-24', 1290, 'tram-L1'), x('2026-12-25', 120, 'bus-971'), x('2026-12-31', 1380, 'bus-111'), x('2026-12-28', 1380, 'bus-111'), x('2027-01-01', 390, 'bus-971'), x('2026-12-21', 1380, 'bus-348'),
        x('2026-12-24', 1290, 'bus-348'), x('2026-12-25', 390, 'bus-342'), x('2026-12-25', 120, 'bus-975')];
    });
    ok(JSON.stringify(dice) === JSON.stringify(['L1 (viernes 08:00–00:00)', '971 (sábado 00:00–05:00)', '111 (viernes 08:10–20:55)', '111 (05:30–20:55)', '971 (00:00–05:00)', '348',
      '348 (09:30, vuelta 16:00)', '342 (09:25, vuelta 15:15)', '975 (23:30)']),
      'y las horas de cada una: ' + dice.join(' · '), dice);
    const malIdioma = [];
    for (const lg of IDIOMAS) {
      await pz.evaluate(l => setLang(l), lg); await pz.waitForTimeout(150);
      const x = await ver('2026-12-25', 390, SC, '7571');
      if (!/\b111 \(08:10–/.test(x.d) || (lg !== 'es' && /A esta hora|Sin guagua/.test(x.t + x.d))) malIdioma.push([lg, x]);
    }
    await cz.close();
    ok(malIdioma.length === 0, 'la tarjeta del 25 a las 06:30, en los ' + IDIOMAS.length + ' idiomas', malIdioma);
  });

  ok(erroresPagina.length === 0, 'ningún error de página', erroresPagina);
  await ctx.close();
  await b.close();
  console.log('\n' + bien + ' bien, ' + mal + ' mal');
  process.exit(mal ? 1 : 0);
})().catch(e => { console.error('ERROR', e); process.exit(2); });
