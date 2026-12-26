#!/usr/bin/env node
/* probar_filtros_mapa.js — los filtros del mapa, con una sola regla.
 *
 *     node tools/probar_filtros_mapa.js            sin navegador
 *     node tools/probar_filtros_mapa.js PUERTO     y, con la app servida en 127.0.0.1:PUERTO, en un navegador
 *
 * POR QUE. Jerome, el 21 de diciembre de 2026: con «Accesible en bus (500 m)» el mapa pasaba de 157 marcas a 46 y el
 * contador del panel de categorías seguía diciendo 1.147 lugares. Cada parte de la app llevaba su propia lista de
 * filtros: el contador contaba solo las categorías y los favoritos (y estos, solo con alguna categoría elegida); el
 * interruptor del panel miraba una variable que nadie ponía y no se encendía nunca; el ℹ️ de «Ruta del día», el
 * enlace #lugar= y las sugerencias del buscador quitaban unos filtros y otros no, y el lugar no se abría; y al cambiar
 * las líneas de guagua desde los aeropuertos, una parada buscada o un enlace, el mapa no se rehacía. Desde la nota
 * 149 hay una regla (lugarVisible) para las marcas y el contador, y una función (pintarFiltros) que pone todo lo que
 * enseña qué filtros hay, al final de cada repintado.
 *
 * QUE MIRA.
 *   Sin navegador (index.html):
 *   1. la regla, una vez, y la usan las marcas (_updateMarkersImpl) y el contador del panel; lo escrito en el buscador
 *      se compara con los lugares en un solo sitio (buscaEnLugar); nadie mira window._busAccessFilterActive; y toda
 *      función que cambia las líneas encendidas, menos la que las carga al arrancar, pasa por saveBusActiveLines(),
 *      que rehace el mapa con el filtro del bus puesto.
 *   Con PUERTO, en la app servida:
 *   2. el contador del panel, las marcas del mapa y la cuenta hecha aquí a mano dicen lo mismo con cada filtro y con
 *      sus mezclas, con el panel abierto y al abrirlo después; y los botones (el interruptor del bus, con su
 *      aria-checked y su aviso sin líneas, «Mostrar todos», el número de 🗂️, favoritos, «la gasolinera más barata»),
 *      como el estado;
 *   3. con «Accesible en bus» puesto, las líneas cambiadas por cada camino (la lista, «Quitar todas», los aeropuertos,
 *      una parada buscada, un enlace #bus=): el mapa, como la cuenta a mano;
 *   4. lugaresEnBus() frente a la cuenta de antes, parada por parada, con 25 juegos de líneas, con todas y con
 *      ninguna; y que se rehace al cambiar las líneas, también si son otras tantas;
 *   5. ir a un lugar que los filtros esconden (el ℹ️ de la ruta, #lugar=, una sugerencia, Intro con un resultado,
 *      «Gasolineras cerca de usted», «Sorpréndeme»): se abre su globo, y solo se quitan los filtros que lo esconden; y
 *      el dado elige entre los que se ven; cada globo se abre con el mapa quieto (abrirGlobo), y uno que esperaba con el
 *      mapa rehecho entretanto no deja errores que impidan abrir el siguiente;
 *   6. Intro con varios resultados: el mapa va a los que se ven, y si no se ve ninguno no se mueve;
 *   7. «Limpiar» de la píldora y «Mostrar todos» del panel;
 *   8. el panel con el teclado: al abrirlo el foco entra, el Tab llega a las categorías y al interruptor y no se sale,
 *      Intro y Espacio, el aro del foco, y Escape lo cierra y devuelve el foco a 🗂️;
 *   9. «Solo este» (mantener pulsada una categoría) con el ratón y con el dedo;
 *  10. en los 11 idiomas, el contador con «de» y el aviso sin líneas, en su idioma;
 *  11. lo que cuesta contar con «Accesible en bus», con la CPU 4 veces más lenta (antes, 270 ms con 30 líneas).
 * Sale con 1 si algo falla.
 */
'use strict';
const fs = require('fs'), path = require('path');
const RAIZ = path.join(__dirname, '..');
const PUERTO = process.argv[2];
let malos = 0, bien = 0;
const ok = (c, txt, det) => {
  if (c) { bien++; console.log('  OK  ' + txt); }
  else { malos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + (typeof det === 'string' ? det : JSON.stringify(det)).slice(0, 600) : '')); }
};

/* 1 — sin navegador */
const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
const funcion = nombre => {
  const i = html.indexOf('\nfunction ' + nombre + '(');
  if (i < 0) return '';
  const j = html.indexOf('\n}\n', i);
  return j < 0 ? '' : html.slice(i, j + 3);
};
const veces = (t, s) => t.split(s).length - 1;
ok(veces(html, '\nfunction lugarVisible(') === 1, 'la regla de los filtros, una vez (lugarVisible)');
/* el código, sin sus comentarios (que cuentan la historia y pueden nombrar lo que ya no se usa) */
const sinComentarios = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:\\])\/\/[^\n]*/g, '$1');
ok(/lugarVisible\(place/.test(funcion('_updateMarkersImpl')) && !/matchesBusAccess|sinTildes\(place\.name\)/.test(funcion('_updateMarkersImpl')),
  'las marcas del mapa la usan, sin lista propia (_updateMarkersImpl)');
ok(/lugarVisible/.test(funcion('pintarContadorHoja')) && /pintarContadorHoja\(/.test(funcion('_buildCatSheet')),
  'el contador del panel de categorías la usa (pintarContadorHoja, desde _buildCatSheet)');
ok(/pintarFiltros\(/.test(funcion('updateFilterStatus')), 'lo que enseña los filtros se pone al final de cada repintado (pintarFiltros, desde updateFilterStatus)');
const comparaNombre = (html.match(/sinTildes\(\w+\.name\)\.includes\(/g) || []).length;
ok(comparaNombre === 1 && /sinTildes\(p\.name\)\.includes\(q\)/.test(funcion('buscaEnLugar')),
  'lo escrito se compara con los lugares en un solo sitio (buscaEnLugar): ' + comparaNombre + ' vez/veces');
ok(!/_busAccessFilterActive/.test(sinComentarios(html)) && /showOnlyBusAccessible/.test(funcion('syncBusRowUI')),
  'el interruptor del panel mira el filtro (showOnlyBusAccessible), no window._busAccessFilterActive, que nadie pone');
ok(/if \(showOnlyBusAccessible\) updateMarkers\(\);/.test(funcion('saveBusActiveLines')), 'saveBusActiveLines() rehace el mapa con el filtro del bus puesto');
{
  const n = (sinComentarios(html).match(/zoomToShowLayer\(/g) || []).length;
  ok(n === 2 && /zoomToShowLayer\(/.test(funcion('abrirGlobo')) && /zoomToShowLayer\(/.test(funcion('toggleFavorite')),
    'el globo de un lugar se abre en un solo sitio, con el mapa quieto (abrirGlobo; y al marcar un favorito, que no mueve el mapa): ' + n + ' llamadas a zoomToShowLayer()');
}
{
  const sin = [];
  const re = /\n(?:async )?function (\w+)\(/g;
  let m;
  while ((m = re.exec(html))) {
    const cuerpo = funcion(m[1]);
    if (m[1] !== 'loadBusActiveLines' && /busActiveLines\.(add|delete|clear)\(/.test(cuerpo) && !/saveBusActiveLines\(\)/.test(cuerpo)) sin.push(m[1]);
  }
  ok(sin.length === 0, 'toda función que cambia las líneas encendidas pasa por saveBusActiveLines() (menos la carga al arrancar)', sin);
}

if (!PUERTO) { console.log('\n' + bien + ' bien, ' + malos + ' mal (sin navegador)'); process.exit(malos ? 1 : 0); }

/* 2 a 11 — en la app servida */
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const BASE = 'http://127.0.0.1:' + PUERTO;
const errores = [];
let navegador;
async function abrir(opc) {
  const ctx = await navegador.newContext(Object.assign({ serviceWorkers: 'block', viewport: { width: 1280, height: 800 }, locale: 'es-ES', timezoneId: 'Atlantic/Canary' }, opc || {}));
  const p = await ctx.newPage();
  p.on('pageerror', e => errores.push(e.message));
  await p.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); } catch (e) {} });
  await p.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  await p.goto(BASE + '/index.html', { waitUntil: 'load', timeout: 60000 });
  await p.waitForFunction(() => typeof places !== 'undefined' && places.length > 900 && typeof updateMarkers === 'function' && typeof TITSA_LINES !== 'undefined', null, { timeout: 60000 });
  await p.waitForTimeout(800);
  if (await p.$('.v19-w-lang[data-lang="es"]')) { await p.click('.v19-w-lang[data-lang="es"]'); await p.waitForTimeout(200); await p.click('#v19-welcome-start').catch(() => {}); }
  await p.waitForTimeout(600);
  await p.evaluate(() => document.querySelectorAll('.v19-tour, .v19-tour-prompt, .v19-tour-overlay').forEach(e => e.remove()));
  /* la cuenta a mano: la de antes de la nota 149, parada por parada, y los cuatro filtros escritos aquí otra vez */
  await p.evaluate(() => {
    /* el nombre del globo abierto. Uno que se cierra se queda 200 ms en la página, con opacidad 0 (Leaflet, con la
       animación de desvanecer): ese no cuenta */
    window.__globo = () => {
      const g = [...document.querySelectorAll('.leaflet-popup')].find(x => x.style.opacity !== '0' && x.querySelector('.popup-name'));
      return g ? g.querySelector('.popup-name').textContent.replace(/\s+/g, ' ').trim() : '';
    };
    window.__aMano = {
      enBus() {
        const r = new Set();
        const lineas = [...busActiveLines].map(id => TITSA_LINES.find(l => l.id === id)).filter(Boolean);
        if (!lineas.length) return r;
        places.forEach(x => { if (lineas.some(l => l.paradas.some(s => haversineMeters(x.lat, x.lng, s.lat, s.lng) <= 500))) r.add(x.id); });
        return r;
      },
      /* lo escrito contra un lugar, sin usar la regla de la app: tal cual, o cada palabra al principio de alguna suya (nota 167;
         los plurales y las palabras de enlace los mira tools/probar_lupa.js) */
      casa(x, q) {
        const e = q.trim(), suyo = [x.name, x.alias || '', localized(x.cat), etiquetasBuscables(x), ...[x.category].concat(x.cats || []).map(k => t().categories[k] || '')].map(sinTildes);
        if (!e || suyo.some(s => s.includes(e))) return true;
        const palabras = suyo.join(' ').split(/[^\p{L}\p{N}]+/u);
        return !places.some(y => sinTildes(y.name) === e) && e.split(/\s+/).every(w => palabras.some(s => s.startsWith(w)));
      },
      visibles() {
        const bus = showOnlyBusAccessible ? this.enBus() : null, q = searchQuery;
        return places.filter(x => placeMatchesCat(x, selectedCategories) && (searchLocked ? searchLockedIds.has(x.id) : (!q || this.casa(x, q))) &&
          (!showOnlyFavorites || favorites.has(x.id)) && (!bus || bus.has(x.id))).map(x => x.id);
      },
      estado() {
        const L = t(), n = activeMarkers.length, cats = [...selectedCategories];
        const hay = cats.length > 0 || !!searchQuery || searchLocked || showOnlyFavorites || showOnlyBusAccessible;
        const formas = (tx('contadorLugares') || '').split('|');
        const g = s => document.getElementById(s);
        const fila = g('cat-sheet-bus-row'), aviso = g('cat-sheet-bus-aviso'), badge = document.querySelector('#category-btn .cat-count-badge');
        const pill = g('filter-status');
        return {
          contador: (g('cat-visible-count').innerText || '').replace(/\s+/g, ' ').trim(),
          esperado: hay ? n + ' ' + L.of + ' ' + places.length + ' ' + L.places : places.length + ' ' + formas[pluralIdx(places.length, formas.length)],
          marcas: n, aMano: this.visibles().length, total: places.length,
          pildora: pill.classList.contains('visible') ? +((g('filter-status-text').innerText.match(/\d+/) || [])[0]) : null,
          cats, bus: showOnlyBusAccessible, fav: showOnlyFavorites, lineas: busActiveLines.size,
          interruptor: fila.classList.contains('active'), ariaChecked: fila.getAttribute('aria-checked'),
          viejo: !!(g('bus-access-toggle') && g('bus-access-toggle').classList.contains('active')),
          aviso: !!aviso && !aviso.hidden,
          limpiarHoja: g('cat-sheet-clear-btn').classList.contains('active'),
          hasFilter: g('category-btn').classList.contains('has-filter'),
          insignia: badge ? (getComputedStyle(badge).display === 'none' ? '' : badge.textContent) : '',
          favBtn: g('fav-toggle-btn').classList.contains('active'), gasFab: g('gas-cerca-fab') ? !g('gas-cerca-fab').hidden : null
        };
      }
    };
  });
  return { ctx, p };
}
/* lo que falla de un estado, o [] */
function fallos(e) {
  const f = [];
  if (e.contador !== e.esperado) f.push('contador «' + e.contador + '», debería «' + e.esperado + '»');
  if (e.marcas !== e.aMano) f.push('marcas ' + e.marcas + ', a mano ' + e.aMano);
  if (e.pildora !== null && e.pildora !== e.marcas) f.push('píldora ' + e.pildora);
  if (e.interruptor !== e.bus || e.ariaChecked !== String(e.bus)) f.push('interruptor ' + e.interruptor + ' / aria-checked ' + e.ariaChecked + ' con el filtro ' + e.bus);
  if (e.viejo !== e.bus) f.push('interruptor viejo ' + e.viejo);
  if (e.aviso !== (e.bus && e.lineas === 0)) f.push('aviso sin líneas ' + e.aviso);
  if (e.limpiarHoja !== (e.cats.length > 0 || e.bus)) f.push('«Mostrar todos» ' + (e.limpiarHoja ? 'encendido' : 'apagado'));
  if (e.hasFilter !== (e.cats.length > 0)) f.push('🗂️ has-filter ' + e.hasFilter);
  if (e.insignia !== (e.cats.length > 1 ? String(e.cats.length) : '')) f.push('número de 🗂️ «' + e.insignia + '»');
  if (e.favBtn !== e.fav) f.push('botón de favoritos ' + e.favBtn);
  if (e.gasFab !== null && e.gasFab !== (e.cats.includes('gasolinera') || e.cats.includes('gasolinera_barata'))) f.push('botón «la gasolinera más barata» ' + e.gasFab);
  return f;
}

(async () => {
  navegador = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-proxy-server', '--no-sandbox'] });
  const { ctx, p } = await abrir();
  const estado = () => p.evaluate(() => __aMano.estado());
  const mira = async (que, extra) => {
    await p.waitForTimeout(350);
    const e = await estado(), f = fallos(e);
    if (extra) extra(e, f);
    ok(f.length === 0, que + ': «' + e.contador + '», ' + e.marcas + ' en el mapa', f);
    return e;
  };
  /* el globo, cuando se abra: los vuelos tardan lo suyo, y más con la máquina cargada */
  const globo = () => p.evaluate(() => __globo());
  const esperaGlobo = async ms => { await p.waitForFunction(() => !!__globo(), null, { timeout: ms || 7000 }).catch(() => {}); await p.waitForTimeout(150); };
  const limpia = () => p.evaluate(() => { map.closePopup(); history.replaceState(null, '', location.pathname); clearAllFilters(); clearAllBusLines(); if (busPanelOpen) closeBusPanel(); favorites.clear(); updateMarkers({ immediate: true }); });
  /* Cada sección, aparte: si una se para con un error (en main, por ejemplo, mover el mapa puede darlo), lo dice en una
     línea y sigue la siguiente */
  const seccion = async (titulo, fn) => {
    console.log('\n' + titulo);
    try { await fn(); } catch (e) { ok(false, 'la sección se paró con un error: ' + String(e && e.message || e).split('\n')[0].slice(0, 200)); }
  };
  /* dos líneas que pasan a 500 m de El Médano */
  const cerca = await p.evaluate(() => {
    const m = places.find(x => x.id === 'el-medano');
    const ids = TITSA_LINES.filter(l => l.paradas.some(s => haversineMeters(m.lat, m.lng, s.lat, s.lng) < 500)).slice(0, 2).map(l => l.id);
    ids.forEach(id => toggleBusLine(id));
    map.setView([m.lat, m.lng], 12, { animate: false });
    return ids;
  });

  await seccion('2 — el contador, las marcas y los botones (líneas ' + cerca.join(', ') + ')', async () => {
    ok(await p.evaluate(() => { const s = document.getElementById('cat-sheet'), c = document.getElementById('cat-visible-count'), f = document.getElementById('cat-sheet-bus-row');
      return s.getAttribute('role') === 'dialog' && s.getAttribute('aria-modal') === 'true' && c.getAttribute('aria-live') === 'polite' && f.getAttribute('role') === 'switch' && f.tabIndex === 0; }),
      'el panel es un diálogo, el contador se lee al cambiar (aria-live) y «Accesible en bus» es un interruptor (role=switch, con el teclado)');
    await p.click('#category-btn'); await p.waitForTimeout(500);
    await mira('con el panel abierto, sin filtros');
    await p.click('#cat-sheet-bus-row'); const e1 = await mira('«Accesible en bus (500 m)», encendido');
    ok(e1.marcas > 0 && e1.marcas < e1.total, '… y el mapa se filtra de verdad (' + e1.marcas + ' de ' + e1.total + ')');
    await p.click('#cat-grid .cat-chip[data-category="playa"]'); await mira('«Playas» y en bus');
    await p.click('#cat-sheet-bus-row'); await mira('solo «Playas» (el bus, apagado)');
    await p.click('#cat-grid .cat-chip[data-category="playa"]'); await mira('sin filtros otra vez');
    await p.evaluate(() => { favorites.add('el-medano'); favorites.add('tejita'); toggleFavoritesView(); }); await mira('solo favoritos (2), con el panel abierto');
    await p.evaluate(() => { toggleFavoritesView(); searchInput.value = 'medano'; searchInput.dispatchEvent(new Event('input', { bubbles: true })); });
    await mira('buscando «medano»');
    await p.evaluate(() => { toggleBusAccessFilter(); searchInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); });
    await p.waitForTimeout(1200); await mira('«medano» fijado con Intro, y en bus');
    await p.evaluate(() => { clearSearch(); clearAllBusLines(); });
    const e2 = await mira('en bus sin ninguna línea encendida');
    ok(e2.aviso && e2.marcas === 0 && await p.evaluate(() => (document.getElementById('cat-sheet-bus-row').getAttribute('aria-describedby') || '').includes('cat-sheet-bus-aviso')),
      '… el mapa vacío y el porqué en la misma fila del panel, también para un lector de pantalla (aria-describedby)');
    await p.evaluate(ids => { ids.forEach(id => toggleBusLine(id)); selectCategory('gasolinera'); }, cerca); await mira('gasolineras y en bus');
    await p.evaluate(() => { selectCategory('playa'); }); await mira('gasolineras, playas y en bus (dos categorías)');
    await p.evaluate(() => { closeCategorySheet(); clearCategoryFilter(); favorites.add('teide'); toggleFavoritesView(); });
    await p.waitForTimeout(300); await p.click('#category-btn'); await mira('favoritos puestos con el panel cerrado, y en bus; el panel abierto después');
    await p.evaluate(() => { closeCategorySheet(); clearAllFilters(); }); await p.waitForTimeout(300);

  });
  await seccion('3 — con «Accesible en bus» puesto, las líneas cambiadas por cada camino', async () => {
    await p.evaluate(() => { clearAllBusLines(); toggleBusAccessFilter(); }); await p.waitForTimeout(300);
    const camino = async (que, fn, arg, espera) => {
      await p.evaluate(fn, arg); await p.waitForTimeout(espera || 450);
      const e = await estado(), f = fallos(e);
      ok(f.length === 0 && (e.lineas === 0 || e.marcas > 0), que + ': ' + e.lineas + ' línea(s), ' + e.marcas + ' en el mapa, ' + e.aMano + ' a mano', f);
    };
    await camino('la lista de líneas', id => toggleBusLine(id), cerca[0]);
    await camino('«Quitar todas»', () => clearAllBusLines());
    await camino('las líneas del aeropuerto del sur', () => activateAirportLines('south'));
    await camino('una parada buscada', () => { clearAllBusLines(); const l = TITSA_LINES.find(x => x.paradas.length > 5); goToBusStop(l.paradas[3], [l]); });
    await camino('un enlace #bus=', ids => { clearAllBusLines(); location.hash = 'bus=' + ids.join(','); }, cerca, 1400);
    await p.evaluate(() => { history.replaceState(null, '', location.pathname); if (busPanelOpen) closeBusPanel(); clearAllBusLines(); clearAllFilters(); });

  });
  await seccion('4 — lugaresEnBus(), frente a la cuenta de antes, parada por parada', async () => {
    const cache = await p.evaluate(() => {
      if (typeof lugaresEnBus !== 'function') return { falta: true };
      const antes = new Set(busActiveLines), malos = [];
      let semilla = 149; const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
      const juegos = [[], TITSA_LINES.map(l => l.id)];
      for (let k = 0; k < 25; k++) { const n = 1 + Math.floor(azar() * 40), s = new Set(); while (s.size < n) s.add(TITSA_LINES[Math.floor(azar() * TITSA_LINES.length)].id); juegos.push([...s]); }
      const igual = (a, b) => a.size === b.size && [...a].every(x => b.has(x));
      const poner = ids => { busActiveLines.clear(); ids.forEach(id => busActiveLines.add(id)); };
      let lugares = 0;
      juegos.forEach((ids, k) => { poner(ids); const a = lugaresEnBus(), b = __aMano.enBus(); lugares += b.size; if (!igual(a, b)) malos.push(k + ': ' + ids.length + ' líneas, ' + a.size + ' frente a ' + b.size); });
      /* las mismas líneas menos una y otra en su lugar: tantas como antes, pero otras, y con otros lugares a 500 m */
      poner(juegos[2]); const antesDelCambio = __aMano.enBus(); lugaresEnBus();
      const fuera = juegos[2][0];
      let otra = null;
      for (const l of TITSA_LINES) {
        if (busActiveLines.has(l.id)) continue;
        busActiveLines.delete(fuera); busActiveLines.add(l.id);
        if (!igual(__aMano.enBus(), antesDelCambio)) { otra = l.id; break; }
        busActiveLines.delete(l.id); busActiveLines.add(fuera);
      }
      const cambio = !!otra && igual(lugaresEnBus(), __aMano.enBus());
      poner([...antes]);
      return { juegos: juegos.length, malos, lugares, cambio };
    });
    ok(!cache.falta && cache.malos.length === 0, 'los mismos lugares que la cuenta de antes, en ' + cache.juegos + ' juegos de líneas (ninguna, todas y 25 al azar; ' + cache.lugares + ' lugares en total)', cache.falta ? 'no hay lugaresEnBus()' : cache.malos);
    ok(!cache.falta && cache.cambio, 'se rehace al cambiar las líneas, también si son otras tantas (una fuera y otra dentro)');

  });
  await seccion('5 — ir a un lugar que los filtros esconden', async () => {
    /* Cada vez que se abre un globo (clusterGroup.zoomToShowLayer): ¿estaba quieto el mapa? Ni moviéndose, ni con zoom
       animado, ni con grupos animándose, y sin un movimiento que empiece justo después, que es el de quien lo llamó (un
       setView animado empieza en el cuadro siguiente) */
    await p.evaluate(() => {
      window.__globos = [];
      let mov = false;
      map.on('movestart', () => { mov = true; const t = performance.now(); __globos.forEach(r => { if (!r.dentro && t - r.fin < 120) r.movioDespues = true; }); });
      map.on('moveend', () => { mov = false; });
      const z = clusterGroup.zoomToShowLayer;
      clusterGroup.zoomToShowLayer = function (m) {
        const r = { id: Object.keys(markerMap).find(k => markerMap[k] === m) || '?', quieto: !mov && !map._animatingZoom && !clusterGroup._inZoomAnimation, dentro: true };
        __globos.push(r);
        try { return z.apply(this, arguments); } finally { r.dentro = false; r.fin = performance.now(); }
      };
    });
    const lejos = await p.evaluate(() => {
      const m = places.find(x => x.id === 'el-medano'), tj = places.find(x => x.id === 'tejita');
      return TITSA_LINES.filter(l => l.paradas.every(s => haversineMeters(m.lat, m.lng, s.lat, s.lng) > 3000 && haversineMeters(tj.lat, tj.lng, s.lat, s.lng) > 3000)).slice(0, 2).map(l => l.id);
    });
    await limpia();
    await p.evaluate(ids => { ids.forEach(id => toggleBusLine(id)); toggleBusAccessFilter(); selectCategory('playa'); dayTripStops = ['el-medano']; updateMarkers({ immediate: true }); }, lejos);
    const a0 = await p.evaluate(() => !!markerMap['el-medano']);
    await p.evaluate(() => openDayTripStop('el-medano')); await esperaGlobo();
    const a1 = await p.evaluate(() => ({ globo: __globo(), bus: showOnlyBusAccessible, cats: [...selectedCategories].join() }));
    ok(!a0 && /Médano/.test(a1.globo) && !a1.bus && a1.cats === 'playa', 'Ruta del día, ℹ️ de El Médano con «Playas» y «Accesible en bus» (líneas lejos): se abre, fuera el bus y «Playas» se queda', a1);
    await limpia();
    await p.evaluate(() => { searchInput.value = 'teide'; searchInput.dispatchEvent(new Event('input', { bubbles: true })); searchInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); dayTripStops = ['el-medano']; });
    await p.waitForTimeout(1500);
    await p.evaluate(() => openDayTripStop('el-medano')); await esperaGlobo();
    const b1 = await p.evaluate(() => ({ globo: __globo(), fijada: searchLocked, escrito: searchInput.value }));
    ok(/Médano/.test(b1.globo) && !b1.fijada && b1.escrito === '', 'Ruta del día, ℹ️ de El Médano con «teide» fijado con Intro: se abre y la búsqueda se vacía', b1);
    await limpia();
    await p.evaluate(ids => { ids.forEach(id => toggleBusLine(id)); toggleBusAccessFilter(); favorites.add('el-medano'); toggleFavoritesView(); updateMarkers({ immediate: true }); location.hash = 'lugar=tejita'; }, lejos);
    await esperaGlobo();
    const c1 = await p.evaluate(() => ({ globo: __globo(), bus: showOnlyBusAccessible, fav: showOnlyFavorites }));
    ok(/Tejita/.test(c1.globo) && !c1.bus && !c1.fav, 'enlace #lugar=tejita con «Accesible en bus» y solo favoritos: se abre, fuera los dos', c1);
    await limpia();
    await p.evaluate(() => { selectCategory('playa'); openSearch(); }); await p.waitForTimeout(300);
    await p.fill('#search-input', 'teide'); await p.waitForTimeout(500);
    const sug = p.locator('#search-suggestions .suggestion', { hasText: 'Volcán El Teide' }).first();
    if (await sug.count()) { await sug.click(); await esperaGlobo(); }
    const d1 = await p.evaluate(() => ({ globo: __globo(), cats: [...selectedCategories].join() }));
    ok(/Teide/.test(d1.globo) && d1.cats === '', 'buscador, «Volcán El Teide» elegido con «Playas»: se abre y fuera «Playas»', d1);
    await limpia();
    const uno = await p.evaluate(() => {
      /* lo que se busca de cada lugar, una vez (nombre, alias, la categoría en su idioma y las etiquetas) */
      const txt = places.map(y => sinTildes(y.name) + '\u0001' + (y.alias ? sinTildes(y.alias) : '') + '\u0001' + sinTildes(localized(y.cat)) + '\u0001' + etiquetasBuscables(y));
      for (const x of places) {
        if (x.category === 'playa' || (x.cats || []).includes('playa')) continue;
        const q = sinTildes(x.name);
        if (q.length > 5 && txt.filter(s => s.includes(q)).length === 1) return { id: x.id, nombre: x.name, q: x.name };
      }
      return null;
    });
    await p.evaluate(() => { selectCategory('playa'); });
    await p.evaluate(q => { searchInput.value = q; searchInput.dispatchEvent(new Event('input', { bubbles: true })); searchInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); }, uno.q);
    await esperaGlobo(8000);
    const e5 = await p.evaluate(() => ({ globo: __globo(), cats: [...selectedCategories].join() }));
    ok(e5.globo.includes(uno.nombre) && e5.cats === '', 'Intro con un solo resultado («' + uno.nombre + '») que «Playas» esconde: se abre y fuera «Playas»', e5);
    await limpia();
    /* «Gasolineras cerca de usted» lleva a una gasolinera por la sugerencia del buscador (irAGasolinera) */
    const gas = await p.evaluate(() => {
      const g = places.find(x => x.category === 'gasolinera');
      return { id: g.id, nombre: g.name, ids: TITSA_LINES.filter(l => l.paradas.every(s => haversineMeters(g.lat, g.lng, s.lat, s.lng) > 3000)).slice(0, 2).map(l => l.id) };
    });
    await p.evaluate(gas => { gas.ids.forEach(id => toggleBusLine(id)); toggleBusAccessFilter(); selectCategory('playa'); updateMarkers({ immediate: true }); }, gas);
    const g0 = await p.evaluate(id => !!markerMap[id], gas.id);
    await p.evaluate(id => irAGasolinera(id), gas.id); await esperaGlobo();
    const g1 = await p.evaluate(() => ({ globo: __globo(), bus: showOnlyBusAccessible, cats: [...selectedCategories].sort().join() }));
    ok(!g0 && g1.globo.includes(gas.nombre) && !g1.bus && g1.cats === 'gasolinera,playa',
      '«Gasolineras cerca de usted», ir a «' + gas.nombre + '» con «Playas» y «Accesible en bus»: se abre, fuera el bus y se suman las gasolineras', g1);
    await limpia();
    /* «Sorpréndeme» (el dado) */
    await p.evaluate(ids => { ids.forEach(id => toggleBusLine(id)); toggleBusAccessFilter(); updateMarkers({ immediate: true }); }, cerca);
    await p.waitForTimeout(300);
    const dado = await p.evaluate(() => { const vis = new Set(__aMano.visibles()), pool = dadoPool(); return { n: pool.length, vis: vis.size, escondidos: pool.filter(x => !vis.has(x.id)).length, ej: pool.filter(x => !vis.has(x.id)).slice(0, 3).map(x => x.id) }; });
    ok(dado.n > 0 && dado.escondidos === 0, '«Sorpréndeme» con «Accesible en bus»: sale uno de los que se ven, nunca uno escondido (' + dado.n + ' posibles; escondidos, ' + dado.escondidos + ')', dado);
    await p.evaluate(() => clearAllBusLines()); await p.waitForTimeout(300);     // el filtro sigue, sin líneas: no se ve ninguno
    await p.evaluate(() => surpriseMe()); await esperaGlobo();
    const d2 = await p.evaluate(() => ({ globo: __globo(), bus: showOnlyBusAccessible }));
    ok(!!d2.globo && !d2.bus, '«Sorpréndeme» sin ninguno a la vista (en bus, sin líneas): sale uno de toda la isla, se abre y fuera el bus', d2);
    await limpia();
    const quietos = await p.evaluate(() => ({ n: __globos.length, movidos: __globos.filter(r => !r.quieto || r.movioDespues).map(r => r.id + (r.quieto ? ' (el mapa empezó a moverse justo después)' : ' (el mapa se movía)')) }));
    ok(quietos.n >= 6 && quietos.movidos.length === 0, 'cada globo se ha abierto con el mapa quieto (' + quietos.n + ' globos; con el mapa en movimiento, ' + quietos.movidos.length + ')', quietos);
    /* Un globo que esperaba (zoomToShowLayer, como el dado, Intro o una sugerencia) y, entretanto, un filtro que rehace el
       mapa: el marcador viejo se queda sin grupo. En main, desde ahí cada movimiento del mapa daba un TypeError dentro de
       Leaflet, y el globo del siguiente lugar ya no se abría. */
    const antesH = errores.length;
    const h1 = await p.evaluate(async () => {
      map.setView([28.29, -16.55], 10, { animate: false }); await new Promise(z => setTimeout(z, 400));
      const id = Object.keys(markerMap).find(k => !markerMap[k]._icon && markerMap[k].__parent);
      clusterGroup.zoomToShowLayer(markerMap[id], function () {});
      selectCategory('playa'); updateMarkers({ immediate: true });
      return id;
    });
    await p.waitForTimeout(1800);
    const h2 = await p.evaluate(() => { try { map.setView([28.3, -16.6], 11, { animate: false }); map.panBy([40, 0], { animate: false }); return ''; } catch (e) { return e.message; } });
    await p.evaluate(() => { clearCategoryFilter(); location.hash = 'lugar=tejita'; });
    await esperaGlobo();
    const h3 = await globo();
    ok(!h2 && /Tejita/.test(h3) && errores.length === antesH,
      'un globo que esperaba («' + h1 + '») y el mapa rehecho entretanto: mover el mapa no da error y el siguiente lugar se abre', { error: h2, globo: h3, erroresNuevos: errores.slice(antesH, antesH + 2) });
    await limpia();

  });
  await seccion('6 — Intro con varios resultados', async () => {
    await p.evaluate(() => { map.setView([28.29, -16.5], 11, { animate: false }); selectCategory('playa'); }); await p.waitForTimeout(300);
    const c0 = await p.evaluate(() => ({ c: map.getCenter(), z: map.getZoom() }));
    await p.evaluate(() => { searchInput.value = 'teide'; searchInput.dispatchEvent(new Event('input', { bubbles: true })); searchInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); });
    await p.waitForTimeout(1800);
    const f0 = await p.evaluate(c0 => { const c = map.getCenter(); return { movido: Math.abs(c.lat - c0.c.lat) > 1e-6 || Math.abs(c.lng - c0.c.lng) > 1e-6 || map.getZoom() !== c0.z, marcas: activeMarkers.length,
      contador: document.getElementById('cat-visible-count').innerText.replace(/\s+/g, ' ').trim() }; }, c0);
    ok(!f0.movido && f0.marcas === 0, '«teide» con «Playas»: ninguno se ve y el mapa no se mueve (antes iba al Teide a enseñar nada)', f0);
    await limpia();
    const varios = await p.evaluate(() => {
      const q = 'playa', todos = places.filter(x => __aMano.casa(x, q));
      const a = todos[0], b = todos.slice(1).sort((x, y) => haversineMeters(a.lat, a.lng, x.lat, x.lng) - haversineMeters(a.lat, a.lng, y.lat, y.lng))[0];
      favorites.add(a.id); favorites.add(b.id); toggleFavoritesView();
      map.setView([28.29, -16.5], 10, { animate: false });
      const caja = pts => L.latLngBounds(pts.map(x => [x.lat, x.lng]));
      return { n: todos.length, a: a.id, b: b.id, zTodos: map.getBoundsZoom(caja(todos).pad(0.05), false, L.point(100, 100)), q };
    });
    await p.waitForTimeout(300);
    await p.evaluate(q => { searchInput.value = q; searchInput.dispatchEvent(new Event('input', { bubbles: true })); searchInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); }, varios.q);
    await p.waitForTimeout(1900);
    const g6 = await p.evaluate(v => { const bd = map.getBounds(); return { z: map.getZoom(), dentro: [v.a, v.b].every(id => { const x = places.find(y => y.id === id); return bd.contains([x.lat, x.lng]); }) }; }, varios);
    ok(g6.dentro && g6.z > varios.zTodos + 1, '«' + varios.q + '» con solo favoritos (2 de los ' + varios.n + ' que casan): el mapa va a los dos que se ven (zoom ' + g6.z + '; el de todos, ' + varios.zTodos + ')', g6);
    await limpia();

  });
  await seccion('7 — «Limpiar» de la píldora y «Mostrar todos» del panel', async () => {
    await p.evaluate(ids => { ids.forEach(id => toggleBusLine(id)); selectCategory('playa'); selectCategory('museo'); toggleBusAccessFilter(); favorites.add('el-medano'); toggleFavoritesView(); }, cerca);
    await p.waitForTimeout(400); await p.click('#filter-clear-label'); await mira('«Limpiar», con dos categorías, el bus y favoritos', (e, f) => { if (e.cats.length || e.bus || e.fav) f.push('quedan filtros'); });
    await p.evaluate(() => { selectCategory('playa'); toggleBusAccessFilter(); toggleFavoritesView(); });
    await p.click('#category-btn'); await p.waitForTimeout(400); await p.click('#cat-sheet-clear-btn');
    await mira('«Mostrar todos» con «Playas», el bus y favoritos: fuera las categorías y el bus, los favoritos se quedan', (e, f) => { if (e.cats.length || e.bus || !e.fav) f.push('categorías ' + e.cats + ', bus ' + e.bus + ', favoritos ' + e.fav); });
    await p.evaluate(() => { closeCategorySheet(); clearAllFilters(); clearAllBusLines(); });

  });
  await seccion('8 — el panel con el teclado', async () => {
    await p.focus('#category-btn'); await p.keyboard.press('Enter'); await p.waitForTimeout(500);
    const foco = () => p.evaluate(() => { const a = document.activeElement, s = document.getElementById('cat-sheet');
      return { id: a.id, cls: a.className || '', cat: a.dataset ? a.dataset.category || '' : '', dentro: s.contains(a), abierta: s.classList.contains('open') }; });
    const f1 = await foco();
    ok(f1.abierta && f1.dentro, 'Intro en 🗂️: el panel se abre y el foco entra (' + (f1.id || f1.cls) + ')', f1);
    const vistos = [];
    for (let k = 0; k < 45; k++) { await p.keyboard.press('Tab'); vistos.push(await foco()); }
    const fueras = vistos.filter(v => !v.dentro);
    const chips = new Set(vistos.filter(v => v.cat).map(v => v.cat));
    ok(fueras.length === 0, 'el Tab no se sale del panel (45 pulsaciones)', fueras.slice(0, 3));
    ok(chips.size >= 6 && vistos.some(v => v.id === 'cat-sheet-bus-row'), 'el Tab llega a las categorías (' + chips.size + ') y a «Accesible en bus»', [...chips]);
    await p.focus('#cat-sheet-clear-btn'); await p.keyboard.down('Shift'); await p.keyboard.press('Tab'); await p.keyboard.up('Shift');
    const atras = await foco();
    ok(atras.id === 'cat-sheet-bus-row', 'y hacia atrás (Mayúsculas y Tab) desde «Mostrar todos», el primero, va al último, «Accesible en bus»', atras);
    await p.focus('#cat-grid .cat-chip[data-category="playa"]');
    const aro = await p.evaluate(() => { const c = document.querySelector('#cat-grid .cat-chip[data-category="playa"]'); const s = getComputedStyle(c); return s.outlineStyle + ' ' + s.outlineWidth; });
    await p.keyboard.press('Enter'); await p.waitForTimeout(400);
    const k1 = await p.evaluate(() => ({ playa: selectedCategories.has('playa'), pulsado: document.querySelector('#cat-grid .cat-chip[data-category="playa"]').getAttribute('aria-pressed') }));
    const f2 = await foco();
    await p.keyboard.press(' '); await p.waitForTimeout(400);
    const k2 = await p.evaluate(() => selectedCategories.has('playa'));
    ok(k1.playa && k1.pulsado === 'true' && f2.cat === 'playa' && !k2, '«Playas» con Intro y otra vez con Espacio: se elige y se quita, y el foco se queda en ella (' + f2.cat + ')', { k1, foco: f2, despues: k2 });
    ok(/^solid/.test(aro), 'una categoría con el foco del teclado lleva aro (' + aro + ')');
    await p.focus('#cat-sheet-bus-row'); await p.keyboard.press(' '); await p.waitForTimeout(400);
    const k3 = await p.evaluate(() => ({ bus: showOnlyBusAccessible, aria: document.getElementById('cat-sheet-bus-row').getAttribute('aria-checked') }));
    await p.keyboard.press('Enter'); await p.waitForTimeout(400);
    const k4 = await p.evaluate(() => showOnlyBusAccessible);
    ok(k3.bus && k3.aria === 'true' && !k4, '«Accesible en bus» con Espacio y con Intro: se enciende y se apaga', { k3, k4 });
    await p.keyboard.press('Escape'); await p.waitForTimeout(400);
    const f3 = await foco();
    ok(!f3.abierta && f3.id === 'category-btn', 'Escape cierra el panel y el foco vuelve a 🗂️', f3);
    await p.evaluate(() => clearAllFilters());

  });
  await seccion('10 — en los 11 idiomas', async () => {
    const idiomas = await p.evaluate(() => SUPPORTED_LANGS.slice());
    const esp = await p.evaluate(() => tx('busAccesoSinLineas'));
    for (const l of idiomas) {
      const r = await p.evaluate(async l => {
        setLang(l); await new Promise(z => setTimeout(z, 250));
        if (!showOnlyBusAccessible) toggleBusAccessFilter();
        if (!document.getElementById('cat-sheet').classList.contains('open')) toggleCategorySheet();
        await new Promise(z => setTimeout(z, 350));
        const L = t(), aviso = document.getElementById('cat-sheet-bus-aviso');
        return { contador: document.getElementById('cat-visible-count').innerText.replace(/\s+/g, ' ').trim(), esperado: activeMarkers.length + ' ' + L.of + ' ' + places.length + ' ' + L.places,
          aviso: aviso && !aviso.hidden ? aviso.textContent.trim() : '(oculto)', dice: tx('busAccesoSinLineas') };
      }, l);
      ok(r.contador === r.esperado && r.aviso === r.dice && !!r.dice && (l === 'es' || r.aviso !== esp), l + ': «' + r.contador + '» · «' + r.aviso + '»', r);
    }
    await p.evaluate(() => { setLang('es'); closeCategorySheet(); clearAllFilters(); });
  });
  await ctx.close();

  await seccion('9 — «Solo este» (mantener pulsada una categoría)', async () => {
    for (const [nombre, opc] of [['el ratón', {}], ['el dedo', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }]]) {
      const v = await abrir(opc);
      await v.p.evaluate(() => { selectCategory('naturaleza'); selectCategory('faros'); });
      await v.p.click('#category-btn'); await v.p.waitForTimeout(500);
      const r = await v.p.locator('#cat-grid .cat-chip[data-category="playa"]').boundingBox(), x = r.x + r.width / 2, y = r.y + r.height / 2;
      if (!opc.hasTouch) { await v.p.mouse.move(x, y); await v.p.mouse.down(); await v.p.waitForTimeout(800); await v.p.mouse.up(); }
      else {
        const cdp = await v.ctx.newCDPSession(v.p);
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await v.p.waitForTimeout(800);
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      }
      await v.p.waitForTimeout(500);
      const s = await v.p.evaluate(() => ({ cats: [...selectedCategories].join() || '(ninguna)', e: __aMano.estado() }));
      const f = fallos(s.e);
      ok(s.cats === 'playa' && f.length === 0, 'con ' + nombre + ', «Naturaleza» y «Faros» elegidas y «Playas» mantenida: queda ' + s.cats + ' · «' + s.e.contador + '»', f);
      await v.ctx.close();
    }

  });
  await seccion('11 — lo que cuesta, con la CPU 4 veces más lenta', async () => {
    {
      const v = await abrir();
      const cdp = await v.ctx.newCDPSession(v.p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      const r = await v.p.evaluate(() => {
        const med = a => a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)];
        const res = {};
        for (const n of [30, TITSA_LINES.length]) {
          const frio = [], tibio = [];
          for (let k = 0; k < 3; k++) {
            busActiveLines.clear();
            const ids = n >= TITSA_LINES.length ? TITSA_LINES.map(l => l.id) : TITSA_LINES.slice(k * n, k * n + n).map(l => l.id);
            ids.forEach(id => busActiveLines.add(id));
            if (n >= TITSA_LINES.length && k > 0) busActiveLines.delete(ids[k]);     // otro juego, para que no valga lo de antes
            let t0 = performance.now(); places.filter(x => placeHasActiveBusStop(x)).length; frio.push(performance.now() - t0);
            t0 = performance.now(); places.filter(x => placeHasActiveBusStop(x)).length; tibio.push(performance.now() - t0);
          }
          res[n] = { frio: +med(frio).toFixed(1), tibio: +med(tibio).toFixed(1) };
        }
        busActiveLines.clear();
        return res;
      });
      for (const n of Object.keys(r)) {
        ok(r[n].frio < 200 && r[n].tibio < 60, 'con ' + n + ' líneas: contar los lugares a 500 m, ' + r[n].frio + ' ms la primera vez y ' + r[n].tibio + ' ms las siguientes (topes: 200 y 60)', r[n]);
      }
      await v.ctx.close();
    }

  });
  ok(errores.length === 0, 'sin errores de página', errores.slice(0, 5));
  await navegador.close();
  console.log('\n' + bien + ' bien, ' + malos + ' mal');
  process.exit(malos ? 1 : 0);
})().catch(async e => { console.error(e); try { await navegador.close(); } catch (x) {} process.exit(2); });
