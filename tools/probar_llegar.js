#!/usr/bin/env node
/* probar_llegar.js — lo que hace falta saber antes de ir a un sitio, en coche y en guagua (nota 164, 26-12-2026).
 *
 * POR QUE EXISTE. Dos avisos de Jerome sobre la web publicada, el 26 de diciembre de 2026:
 *   · «Las fichas del Faro de Teno y del kayak advierten correctamente que la carretera está cerrada, pero mantienen activo
 *     «Cómo llegar en coche», con destino directo a Punta de Teno en Google Maps. […] La solución es desactivar ese enlace
 *     mientras dure el cierre y, cuando reabra, respetar las restricciones de acceso.» Eran las diez fichas cerradas, y la de
 *     la ruta del barranco de Masca, abierta, donde a quien llega en coche no le dejan entrar;
 *   · «la 355 de las 10:50 da prioridad a quienes llevan entrada al barranco de Masca. La tarjeta no lo advierte […]. Es una
 *     condición de embarque, no un fallo del trazado.» Y al leer las demas lineas salio la 673, que solo lleva a quien reservo
 *     y que A→B daba sin decirlo.
 *
 * QUE MIRA, en Chromium y con un OSRM (el coche) de mentira:
 *   1. las reglas de COCHE_HASTA: sus lugares y su punto existen, y sus textos estan en los once idiomas;
 *   2. TODAS las fichas, una a una: la cerrada, sin ningun enlace a un mapa ni boton para llegar, con el aviso y su fuente; la
 *      que tiene regla, con el enlace hasta donde se deja el coche y su frase; y las demas, como siempre, a su punto. Las de
 *      las dos primeras, en los once idiomas. Y la ficha del movil, igual. La que solo avisa (soloAviso, nota 172), como la cerrada;
 *   3. al reabrir: los botones vuelven solos, y a Punta de Teno el coche llega hasta Buenavista, con la guagua 369 si circula;
 *   4. los otros tres estilos: la misma ficha; «Mi día», que se salta lo cerrado en los tramos, el mapa, el GPX y lo que se
 *      comparte; A→B en coche y a pie, con la misma regla; y el pase de viaje. Lo que hoy esta cerrado se cierra aqui a mano:
 *      asi este control no cambia el dia que reabran;
 *   5. A→B en coche: el viaje es hasta donde se deja, con su frase, sus enlaces y la «P» en el mapa; a la ida, a la vuelta, sin
 *      servidor de rutas, en los once idiomas, y en un iPhone;
 *   6. «Organice su día», que no manda a donde el coche no llega;
 *   7. A→B en guagua: la prioridad de la 355 y la 462 en cada salida de cada dia del fichero de TITSA, leido aqui aparte; la
 *      673, que no es el plan si hay otra forma de ir; y la unica vuelta de la 342 y la 348.
 *
 *     node tools/probar_llegar.js PUERTO      (con la app servida en ese puerto, como en tools/auditar.sh) */
'use strict';
const path = require('path'), fs = require('fs');
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const PUERTO = process.argv[2] || '8766', ORIGEN = 'http://127.0.0.1:' + PUERTO, APP = ORIGEN + '/index.html', RAIZ = path.join(__dirname, '..');
const HTML = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8'), HOR = JSON.parse(fs.readFileSync(path.join(RAIZ, 'datos/titsa-horarios.json'), 'utf8'));
const IDIOMAS = HTML.match(/SUPPORTED_LANGS\s*=\s*\[([^\]]*)\]/)[1].split(',').map(x => x.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
let bien = 0, malos = 0; const errores = [];
const ok = (c, txt, det) => {
  if (c) { bien++; console.log('  OK  ' + txt); }
  else { malos++; console.log('  MAL ' + txt + (det !== undefined ? '\n        ' + (typeof det === 'string' ? det : JSON.stringify(det)).slice(0, 1200) : '')); }
};
const hhmm = m => { m = ((m % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };

/* los viajes del fichero de TITSA, leidos desde cero (como en probar_dos_transbordos.js): de cada linea, sus minutos por parada */
const viajes = id => (HOR.lineas[id] || []).map(([s, sv, i0, t]) => {
  let m = null; const en = {}, orden = [];
  t.split(',').forEach((x, j) => { if (x === '') return; m = m === null ? +x : m + +x; en[i0 + j * s] = m; orden.push(i0 + j * s); });
  return { sv, en, de: orden[0], a: orden[orden.length - 1], sale: en[orden[0]] };
});
const N = Math.round((Date.parse(HOR.hasta) - Date.parse(HOR.desde)) / 864e5) + 1;
const DIAS = [...Array(N).keys()].map(k => ({ k, iso: new Date(Date.parse(HOR.desde + 'T12:00:00Z') + k * 864e5).toISOString().slice(0, 10) })).map(d => Object.assign(d, { dia: new Date(d.iso + 'T12:00:00Z').getUTCDay() }));
/* El reloj de los apartados 1 a 6: las 8:00 de un dia del fichero, de miercoles a sabado y sin ser festivo. Con la hora de verdad,
   al anochecer la tarjeta a Masca dice, y bien, que a esa hora ya no pasa ninguna guagua, sin lo del billete, y la prueba salia en rojo
   sin haber fallo (visto el 26-12-2026, a las 18:50). El 7 pone la suya. */
const RELOJ = DIAS.find(d => d.dia >= 3 && !HOR.festivos.includes(d.iso)) || DIAS[0];
const deEseDia = (id, k) => viajes(id).filter(v => (HOR.servicios[v.sv] || '')[k] === '1');

let osrm = [], osrmVa = true;
async function abrir(nav, { modo = '', idioma = 'es', iphone = false } = {}) {
  const ctx = await nav.newContext(Object.assign({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block', timezoneId: 'Atlantic/Canary', locale: 'es-ES' },
    iphone ? { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1' } : {}));
  await ctx.route('**/*', r => {
    const u = r.request().url(), m = u.match(/router\.project-osrm\.org\/route\/v1\/driving\/([-\d.]+),([-\d.]+);([-\d.]+),([-\d.]+)/);
    if (u.startsWith(ORIGEN + '/')) return r.continue();
    if (!m || !osrmVa) return r.abort();
    osrm.push(m[1] + ',' + m[2] + ';' + m[3] + ',' + m[4]);
    const a = [+m[1], +m[2]], b = [+m[3], +m[4]], km = Math.hypot((a[0] - b[0]) * 98, (a[1] - b[1]) * 111) * 1.3;
    return r.fulfill({ json: { code: 'Ok', routes: [{ distance: km * 1000, duration: km / 40 * 3600, geometry: { type: 'LineString', coordinates: [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b] } }] }, headers: { 'access-control-allow-origin': '*' } });
  });
  await ctx.addInitScript(([m, l]) => { try {
    localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tenerife.welcome.seen', '1'); localStorage.setItem('tgo_cielo_guia', '1'); localStorage.setItem('tg_lang', l);
    localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() }));
    if (m) { localStorage.setItem('tenerife.modos', '1'); localStorage.setItem('tenerife.modo', JSON.stringify({ v: 1, m })); }
  } catch (e) {} }, [modo, idioma]);
  const p = await ctx.newPage(); p.on('pageerror', e => errores.push((modo || 'clásico') + ': ' + String(e && e.stack || e).slice(0, 260))); p.on('dialog', d => d.dismiss().catch(() => {}));
  await p.goto(APP, { waitUntil: 'load' }); await p.waitForTimeout(1200);
  await p.evaluate(() => { const x = document.getElementById('v19-welcome-start'); if (x && x.offsetParent) x.click(); });
  await p.waitForFunction(() => typeof horariosCargar === 'function' && typeof TITSA_LINES !== 'undefined' && TITSA_LINES.length > 100, null, { timeout: 60000 });
  await p.evaluate(iso => {
    window.__L = id => places.find(x => x.id === id);
    window.__P = id => { const q = __L(id); return { id: q.id, name: nombreLugar(q), lat: q.lat, lng: q.lng, emoji: q.emoji }; };
    window.__reloj = (iso, min) => { const d = new Date(iso + 'T12:00:00Z').getUTCDay(); window.fechaCanaria = () => ({ iso, dia: d }); window.horaCanaria = () => min; };
    __reloj(iso, 480);
    /* lo que ofrece un trozo de ficha para llegar */
    window.__ve = d => { const c = d.querySelector('.popup-car-btn'), n = d.querySelector('.popup-llegar'), a = n && n.querySelector('a'), limpio = s => String(s || '').replace(/\s+/g, ' ').trim();
      return { guagua: !!d.querySelector('[data-action="howto"]'), coche: c ? c.getAttribute('href') : '', rotulo: c ? limpio(c.textContent) : '', clase: n ? n.className : '', texto: n ? limpio(n.textContent) : '', fuente: a ? a.getAttribute('href') : '',
        mapas: [...d.querySelectorAll('a')].filter(x => /google\.[a-z.]+\/maps|maps\.(apple|google)|goo\.gl|waze/.test(x.href)).length }; };
    window.__ficha = id => { const d = document.createElement('div'); d.innerHTML = htmlGlobo(__L(id)); return __ve(d); };
    /* A→B entero (coche y guagua), y lo que se ve */
    window.__ab = async (a, b) => {
      clearRoute(); routeOrigin = typeof a === 'string' ? __P(a) : a; routeDest = typeof b === 'string' ? __P(b) : b; checkRouteReady(); await calculateRoute();
      return __verAB();
    };
    window.__verAB = () => {
      const t = id => { const e = document.getElementById(id); return e && e.style.display !== 'none' ? e.textContent.replace(/\s+/g, ' ').trim() : ''; }; let P = [];
      map.eachLayer(l => { if (l._routeLayer && l.getLatLng && /border-radius:6px/.test((l.options.icon && l.options.icon.options.html) || '')) { const q = l.getLatLng(); P.push(q.lat + ',' + q.lng); } });
      return { min: t('route-car-time'), km: t('route-car-dist'), coche: t('route-car-detail'), enlaces: [...document.querySelectorAll('#route-car-detail a')].map(x => x.getAttribute('href')), P,
        guagua: t('route-bus-summary'), detalle: t('route-bus-detail'), aviso: t('route-bus-warn'), lineas: [...new Set([...document.querySelectorAll('#route-bus-card .line-badge')].map(e => e.textContent.trim()))] };
    };
  }, RELOJ.iso);
  return { ctx, p };
}

/* «Mi día», A→B y la parada, en uno de los tres estilos: a lo cerrado no lleva nada, y en coche se va hasta donde se deja */
async function losEstilos(q, m) {
  const ios = m === 'jerome', un = u => decodeURIComponent(u || '');
  await q.evaluate(() => { window.__gpx = []; const g = window.TGO_GPX; if (g) g.dia = l => __gpx.push(l.map(x => x.id)); navigator.share = d => { window.__dice = d.text; return Promise.resolve(); }; return horariosCargar(); });
  const dia = async (ids, medio, abre) => {
    await q.evaluate(([ids, medio]) => { TG_MODOS.dia.ponerRuta(ids); TG_MODOS.dia.estado.medio = medio; TG_MODOS.dia.estado.abierto = null; if (!routePanelOpen) openRoutePanel(); TG_MODOS.dia.casa(); }, [ids, medio]); await q.waitForTimeout(700);
    if (abre) { await q.evaluate(k => document.querySelector('#mo-h-dia [data-k="r' + k + '"]').click(), abre); await q.waitForTimeout(500); }
    return q.evaluate(async () => { const c = document.getElementById('mo-h-dia'), t = e => e ? e.textContent.replace(/\s+/g, ' ').trim() : '', ab = c.querySelector('.mo-tl .mas'), n = ab && ab.querySelector('.mo-llega');
      __gpx.length = 0; const g = c.querySelector('[data-op=gpx]'); if (g) { g.click(); await new Promise(r => setTimeout(r, 300)); }
      return { paradas: [...c.querySelectorAll('.mo-tl > li:not(.mo-tl-s)')].map(t), tramos: [...c.querySelectorAll('.mo-tl > .mo-tl-s')].map(t), mapas: [...document.querySelectorAll('#mo-h-dia .mo-pie a')].map(a => a.href), pie: !!c.querySelector('.mo-pie'),
        llegar: !!(ab && ab.querySelector('[data-op=llegar]')), aviso: t(n), fuente: n && n.querySelector('a') ? n.querySelector('a').href : '', gpx: g ? __gpx.slice() : null }; });
  };
  const T = await q.evaluate(() => { const f = id => { const x = __L(id), r = reglaCoche(x), l = comoLlegar(x); return { n: nombreLugar(x), co: x.lat.toFixed(6) + ',' + x.lng.toFixed(6), no: l.no || '', fu: l.fuente || '', hasta: r && r.hasta ? r.hasta.lat.toFixed(6) + ',' + r.hasta.lng.toFixed(6) : '', regla: r ? tx(r.tx) : '', aPie: r && r.regulado ? tx(r.txGuagua || r.tx) : '', fr: r && r.fuente || '' }; };
    const o = {}; ['teresitas', 'benijo', 'nucleo-taganana', 'faro-teno', 'ruta-masca-playa', 'faro-anaga', 'ciudad-laguna', 'ciudad-adeje', 'siam-park'].forEach(i => { o[i] = f(i); }); return o; });
  const pel = s => s.replace(/^[^\p{L}«¡¿]+/u, ''), B = T.benijo, M = T['ruta-masca-playa'], F = T['faro-anaga'];

  const a = await dia(['teresitas', 'benijo', 'nucleo-taganana'], 'coche', 'benijo'), mapa = a.mapas.map(un).join(' ');
  ok(a.paradas.length === 3 && a.paradas[1].includes(B.n) && a.aviso.includes(pel(B.no)) && a.fuente === B.fu && !a.llegar && a.tramos.length === 1 && a.tramos[0].includes(T.teresitas.n), m + ': «Mi día», con Benijo cerrada en medio: se queda en la lista con su aviso y su fuente, sin «Cómo llegar», y el camino va de la de antes a la de después, y lo dice', a);
  if (ios) { await q.evaluate(() => { const b = document.querySelector('#mo-h-dia .mo-pie button'); if (b) b.click(); }); await q.waitForTimeout(500); }
  const enl = (ios ? await q.evaluate(() => { const l = [...document.querySelectorAll('.mo-enls a')].map(x => x.href); const x = document.querySelector('.mo-hoj .mo-ib'); if (x) x.click(); return l; }) : a.mapas).map(un);
  ok(enl.length === (ios ? 2 : 1) && enl.every(u => u.includes(T.teresitas.co) && u.includes(T['nucleo-taganana'].co) && !u.includes(B.co)) && a.gpx && a.gpx.length === 1 && a.gpx[0].join() === 'teresitas,nucleo-taganana', m + ': el mapa' + (ios ? ' (Apple Maps y Google Maps)' : '') + ' y el GPX, solo con las dos a las que se puede ir', { enl, gpx: a.gpx, mapa });
  if (ios) await q.evaluate(() => { TG_MODOS.dia.casa(); }).then(() => q.waitForTimeout(300));
  const manda = quita => q.evaluate(async quita => { const esp = n => new Promise(r => setTimeout(r, n)); window.__dice = ''; document.querySelector('#mo-h-dia [data-op=enviar]').click(); await esp(400); const s = document.querySelector('[data-op=mandar]'), v = document.querySelector('[data-op=avisos]'); if (quita && v) v.click(); if (s) s.click(); await esp(400); return window.__dice; }, quita), dice = await manda(false), sin = await manda(true);
  ok(dice.includes(B.n + '\n    ⚠️ ') && sin && !/⚠️/.test(sin) && [dice, sin].every(t => un(t).includes(T['nucleo-taganana'].co) && !un(t).includes(B.co)), m + ': lo que se comparte dice que Benijo está cerrada, salvo que se quiten los avisos; y su enlace no pasa por ella en ningún caso', { dice, sin });
  const solo = await dia(['benijo', 'faro-teno'], 'coche', 'faro-teno'), pri = await dia(['benijo', 'teresitas'], 'guagua');
  ok(solo.paradas.length === 2 && !solo.tramos.length && !solo.mapas.length && !solo.pie && solo.gpx === null && !solo.llegar && solo.aviso, m + ': con todas cerradas, ni mapa, ni GPX, ni camino', solo);
  await q.evaluate(() => { const b = document.querySelector('#mo-h-dia .mo-pie button'); if (b) b.click(); }); await q.waitForTimeout(700);
  ok(pri.pie && await q.evaluate(() => !!routeDest && routeDest.id === 'teresitas'), m + ': «Ir a la primera parada» va a la primera que está abierta', pri);
  const reg = await dia(['ruta-masca-playa', 'faro-anaga', 'ciudad-laguna'], 'coche', 'ruta-masca-playa');
  if (!ios) ok(un(reg.mapas[0]).includes(M.hasta) && un(reg.mapas[0]).includes(F.hasta) && !un(reg.mapas[0]).includes(M.co) && !un(reg.mapas[0]).includes(F.co) && reg.llegar && reg.aviso.includes(M.regla), m + ': en coche, el mapa del día va a donde se deja: el cementerio de Santiago del Teide y Chamorga', reg);

  /* A→B */
  const ab = async (de, a, v) => { osrm = []; await q.evaluate(([de, a, v]) => { TG_MODOS.dia.estado.res = v; TG_MODOS.dia.estado.resTocada = true; TG_MODOS.dia.trayecto(__P(de), __P(a), true); }, [de, a, v]);
    await q.waitForFunction(() => { const c = document.getElementById('mo-ab-res'); return c && c.querySelector('.mo-seg') && !/…/.test(c.querySelector('.mo-seg').textContent); }, null, { timeout: 20000 }).catch(() => {}); await q.waitForTimeout(350);
    return q.evaluate(() => { const c = document.getElementById('mo-ab-res'); return { dice: c.textContent.replace(/\s+/g, ' '), mapas: [...c.querySelectorAll('a')].map(x => x.href).filter(u => /maps/.test(u)), fuentes: [...c.querySelectorAll('.mo-llega a')].map(x => x.href), gpx: !!c.querySelector('[data-op=gpx]') }; }); };
  const nMapas = ios ? 2 : 1;
  const bc = await ab('nucleo-taganana', 'benijo', 'coche'), bp = await ab('nucleo-taganana', 'benijo', 'pie'), bg = await ab('nucleo-taganana', 'benijo', 'guagua'), warnB = pel(await q.evaluate(() => primeraFraseAviso(__L('benijo'))));
  ok([bc, bp].every(x => !x.mapas.length && !x.gpx && x.dice.includes(warnB) && x.fuentes.includes(B.fu)) && !bg.mapas.length && bg.dice.includes(warnB), m + ': A→B a Benijo, en coche, a pie y en guagua: el aviso y ningún mapa', { bc, bp, bg, warnB });
  const mc = await ab('ciudad-adeje', 'ruta-masca-playa', 'coche'), rm = osrm.slice(), mp = await ab('ciudad-adeje', 'ruta-masca-playa', 'pie'), H = M.hasta.split(',').map(Number);
  ok(mc.mapas.length === nMapas && mc.mapas.every(u => un(u).includes(M.hasta)) && mc.dice.includes(M.regla) && mc.fuentes.includes(M.fr) && mc.gpx && rm.length === 1 && rm[0].endsWith(';' + H[1] + ',' + H[0]) && !mp.mapas.length && mp.dice.includes(M.aPie), m + ': A→B al barranco de Masca: en coche, hasta el cementerio, con su frase; a pie, lo del billete de la 355', { mc, mp, rm });
  const ida = await ab('ciudad-laguna', 'faro-anaga', 'coche'), vta = await ab('faro-anaga', 'ciudad-laguna', 'coche'), normal = await ab('ciudad-adeje', 'siam-park', 'coche'), andando = await ab('ciudad-adeje', 'siam-park', 'pie');
  ok(ida.mapas.length === nMapas && ida.mapas.every(u => un(u).includes(F.hasta)) && vta.mapas.every(u => un(u).includes(F.hasta) && un(u).includes(T['ciudad-laguna'].co)) && [ida, vta].every(x => x.dice.includes(F.regla)), m + ': A→B al Faro de Anaga y de vuelta: el coche, en Chamorga', { ida, vta });
  ok([normal, andando].every(x => x.mapas.length === nMapas && x.mapas.every(u => un(u).includes(T['siam-park'].co)) && !x.fuentes.length) && normal.gpx, m + ': A→B a Siam Park, como siempre', { normal, andando });
  const corte = await q.evaluate(() => !!corteDeCarretera(__P('faro-teno')));
  if (corte) { const tc = await ab('ciudad-buenavista', 'faro-teno', 'coche'), tp = await ab('ciudad-buenavista', 'faro-teno', 'pie'); ok([tc, tp].every(x => !x.mapas.length && !x.gpx && /TF-445/.test(x.dice)), m + ': A→B al Faro de Teno, con la carretera cortada: en coche y a pie, el corte y ningún mapa', { tc, tp }); }

  /* la parada de la 673, y «Añadir a mi día» en la ficha */
  const par = await q.evaluate(async () => { closeRoutePanel(); const l = TITSA_LINES.find(x => x.id === 'bus-673'); TG_MODOS.dia.verParada(l.paradas[l.paradas.length - 1]); await new Promise(r => setTimeout(r, 800)); const o = { dice: [...document.querySelectorAll('.mo-nota')].filter(x => x.offsetParent).map(x => x.textContent.trim()), pide: busReservaTexto([l]) }; try { closeBusPanel(); } catch (e) {} return o; });
  ok(par.pide.includes('673') && par.dice.some(x => x.includes(par.pide)), m + ': la parada de la 673 dice que hace falta reserva', par);
  const fi = await q.evaluate(async () => { const esp = n => new Promise(r => setTimeout(r, n)), b = () => { const x = document.querySelector('.mo-ficha .mo-dia'); return x ? x.textContent.trim() : null; };
    const abre = async id => { map.closePopup(); await esp(500); TG_MODOS.abrirLugar(id); for (let i = 0; i < 30; i++) { await esp(150); if (document.querySelector('.mo-ficha .popup-inner [data-place-id="' + id + '"]')) break; } await esp(300); };
    const o = {}; TG_MODOS.dia.ponerRuta([]); await abre('siam-park'); o.siam = b(); await abre('benijo'); o.benijo = b(); TG_MODOS.dia.ponerRuta(['benijo']); await abre('benijo'); o.puesta = b(); const x = document.querySelector('.mo-ficha .mo-dia'); if (x) x.click(); await esp(300); o.quitada = b(); o.dia = dayTripStops.slice(); map.closePopup(); return o; });
  ok(fi.siam && fi.benijo === null && fi.puesta && fi.quitada === null && !fi.dia.length, m + ': «Añadir a mi día», en Siam Park sí y en lo cerrado no; si ya estaba, se puede quitar', fi);
}

(async () => {
  const nav = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-proxy-server'] });
  const { p } = await abrir(nav);

  console.log('\n1. Las reglas: hasta dónde llega el coche');
  const D = await p.evaluate(ls => {
    const cla = [...new Set(COCHE_HASTA.flatMap(r => [r.tx, r.txGuagua, r.sinLinea && r.sinLinea.tx]).filter(Boolean).concat(['llegarCerrado', 'llegarCorte', 'llegarConPerro', 'cocheHasta', 'busPrioridad', 'busPrioridadSig', 'busPrioridadGeneral', 'busReserva', 'busAltReserva', 'busSoloReserva', 'busUnaVuelta']))];
    return { reglas: COCHE_HASTA.map(r => { const x = reglaCoche(__L(r.lugares[0])); return { id: r.id, lugares: r.lugares, faltan: r.lugares.filter(i => !__L(i)), hasta: x && x.hasta, pedia: !!r.hasta, fuente: r.fuente || '', linea: r.sinLinea ? TITSA_LINES.some(l => l.id === r.sinLinea.linea) : true, regulado: !!r.regulado, aPie: !!r.aPie }; }),
      textos: cla.map(k => ({ k, faltan: ls.filter(l => !UI_TX[k] || typeof UI_TX[k][l] !== 'string' || !UI_TX[k][l].trim() || (l !== 'es' && UI_TX[k][l] === UI_TX[k].es)), huecos: ls.filter(l => UI_TX[k] && (String(UI_TX[k][l]).match(/\{\w+\}/g) || []).sort().join() !== (UI_TX[k].es.match(/\{\w+\}/g) || []).sort().join()) })),
      cerrados: places.filter(x => x.estado === 'cerrado').map(x => ({ id: x.id, fuente: x.fuente })), total: places.length };
  }, IDIOMAS);
  const enIsla = h => h && h.lat > 27.98 && h.lat < 28.61 && h.lng > -16.93 && h.lng < -16.1;
  ok(D.reglas.length > 0 && D.reglas.every(r => !r.faltan.length && r.linea && (r.pedia ? enIsla(r.hasta) : !r.hasta) && (!r.fuente || /^https:\/\//.test(r.fuente))), D.reglas.length + ' reglas: sus lugares, su línea y su punto existen, y sus fuentes son https', D.reglas);
  ok(D.reglas.filter(r => r.regulado || !r.pedia).every(r => r.fuente), 'las que dicen que no dejan pasar, y la que solo avisa, con su fuente', D.reglas.filter(r => !r.fuente).map(r => r.id));
  const repes = D.reglas.flatMap(r => r.lugares); ok(new Set(repes).size === repes.length, 'ningún lugar en dos reglas', repes);
  ok(D.textos.every(t => !t.faltan.length && !t.huecos.length), D.textos.length + ' textos nuevos en los ' + IDIOMAS.length + ' idiomas, con los mismos huecos y distintos del castellano', D.textos.filter(t => t.faltan.length || t.huecos.length));
  const frases = await p.evaluate(ls => ls.map(l => ({ l, cruz: UI_TX.llegarCruzCarmen[l], res: UI_TX.busReserva[l] })), IDIOMAS), num = t => (t.replace(/922 633 576/, '').match(/\d+/g) || []).map(Number).sort((a, b) => a - b).join();
  ok(frases.every(f => /922 633 576/.test(f.cruz) && f.cruz.split('Tenerife ON').length === 2 && num(f.cruz) === num(frases[0].cruz.replace('diciembre', /^zh/.test(f.l) ? '12' : '').replace('diciembre', /^zh/.test(f.l) ? '12' : '')) && /48/.test(f.res) && /Tenerife ON/.test(f.res)), 'Cruz del Carmen y la 673, en los ' + IDIOMAS.length + ' idiomas: las mismas fechas, el mismo teléfono y las 48 horas', frases);
  ok(D.cerrados.length > 0 && D.cerrados.every(x => /^https:\/\//.test(x.fuente || '')), D.cerrados.length + ' fichas cerradas, cada una con su fuente', D.cerrados);
  const rutas = (HTML.match(/google\.com\/maps\/dir|maps\.apple\.com/g) || []).length;
  ok(rutas === 2, 'en index.html, un solo sitio que hace enlaces de ruta (urlCoche, uno para cada mapa)', rutas);

  console.log('\n2. Las fichas, una a una');
  const fichas = async ids => p.evaluate(ids => {
    const xs = ids ? places.filter(x => ids.includes(x.id)) : places;
    return { L: currentLang, dir: t().directionsBtn, hasta: tx('cocheHasta'), fu: tx('routeCorteFuente'), xs: xs.map(x => {
      const r = reglaCoche(x), c = x.estado === 'cerrado' || !!x.soloAviso;
      return { id: x.id, cerrado: c, lat: x.lat, lng: x.lng, propia: x.fuente || x.soloAviso || '', v: __ficha(x.id), dice: x.soloAviso ? tx('llegarConPerro') : c ? tx(corteDeCarretera(x) ? 'llegarCorte' : 'llegarCerrado') : r ? '⚠️ ' + tx(r.tx) : '', r: r && { hasta: r.hasta, fuente: r.fuente } }; }) };
  }, ids || null);
  const juzga = F => { const mal = [];
    for (const x of F.xs) {
      const v = x.v, url = q => 'https://www.google.com/maps/dir/?api=1&destination=' + q.lat + ',' + q.lng + '&travelmode=driving'; let bueno;
      if (x.cerrado) bueno = !v.guagua && !v.coche && v.mapas === 0 && v.clase === 'popup-llegar no' && v.texto === x.dice + ' ' + F.fu && v.fuente === x.propia;
      else if (x.r) bueno = v.guagua && v.mapas === 1 && v.coche === url(x.r.hasta || x) && v.rotulo === (x.r.hasta ? F.hasta : F.dir) && v.clase === 'popup-llegar ojo' && v.texto === x.dice + (x.r.fuente ? ' ' + F.fu : '') && v.fuente === x.r.fuente;
      else bueno = v.guagua && v.mapas === 1 && v.coche === url(x) && v.rotulo === F.dir && !v.clase;
      if (!bueno) mal.push(F.L + ' ' + x.id + ': ' + JSON.stringify(v));
    }
    return mal; };
  const todas = await fichas(), conR = todas.xs.filter(x => x.r).map(x => x.id).sort(), malT = juzga(todas), nCerr = todas.xs.filter(x => x.cerrado).length, nRegla = todas.xs.filter(x => !x.cerrado && x.r).length;
  ok(todas.xs.length === D.total && malT.length === 0, 'las ' + todas.xs.length + ' en castellano: ' + nCerr + ' cerradas, sin botones, con el aviso y su fuente; ' + nRegla + ' con su regla; y ' + (todas.xs.length - nCerr - nRegla) + ' como siempre', malT);
  ok(conR.join() === repes.slice().sort().join(), 'las reglas valen para los ' + repes.length + ' lugares de sus listas, y para ninguno más', conR);
  ok(['faro-teno', 'kayak-punta-teno'].every(i => { const x = todas.xs.find(q => q.id === i); return x.cerrado ? !x.v.coche : /28\.36\d+,-16\.8/.test(x.v.coche); }), 'el Faro de Teno y el kayak: ningún enlace a Punta de Teno', todas.xs.filter(x => /teno/.test(x.id) && x.v.clase));
  const especiales = todas.xs.filter(x => x.cerrado || x.r).map(x => x.id), malI = [];
  for (const L of IDIOMAS.filter(l => l !== 'es')) { await p.evaluate(l => setLang(l), L); await p.waitForTimeout(180); malI.push(...juzga(await fichas(especiales))); }
  await p.evaluate(() => setLang('es')); await p.waitForTimeout(200);
  ok(malI.length === 0, 'esas ' + especiales.length + ', en los otros ' + (IDIOMAS.length - 1) + ' idiomas', malI);
  const hoja = await p.evaluate(async ids => { const o = [];
    for (const id of ids) {
      openDetailSheet(id); await new Promise(r => setTimeout(r, 260)); const b = document.getElementById('detail-sheet-howto'), d = document.getElementById('detail-llegar'), n = d.querySelector('.popup-llegar'), c = n && n.getBoundingClientRect();
      const x = __L(id), r = reglaCoche(x);
      o.push({ id, cerrado: x.estado === 'cerrado' || !!x.soloAviso, regla: !!r, boton: !!b.offsetParent, clase: n ? n.className : '', ancho: c ? Math.round(c.width) : 0, izq: c ? Math.round(c.left) : 0, texto: n ? n.textContent : '', mapas: document.querySelectorAll('#detail-sheet a[href*="maps"]').length }); closeDetailSheet(); await new Promise(r => setTimeout(r, 120));
    }
    return o; }, [...especiales, 'siam-park', 'montana-blanca']);
  const malH = hoja.filter(x => x.cerrado ? x.boton || x.clase !== 'popup-llegar no' : x.regla ? !x.boton || x.clase !== 'popup-llegar ojo' : !x.boton || x.clase);
  const letra = await p.evaluate(async () => { const esp = n => new Promise(r => setTimeout(r, n)), px = e => parseFloat(getComputedStyle(e).fontSize), o = {}; openDetailSheet('benijo'); await esp(300);
    const h = document.querySelector('#detail-llegar .popup-llegar'), b = document.getElementById('detail-sheet-howto'), f = document.getElementById('detail-sheet-fav'); o.hoja = px(h); closeDetailSheet(); openDetailSheet('ruta-masca-playa'); await esp(300); o.izq = [b, f, document.querySelector('#detail-llegar .popup-llegar')].map(e => Math.round(e.getBoundingClientRect().left)); closeDetailSheet();
    const d = document.createElement('div'); d.innerHTML = htmlGlobo(__L('benijo')); document.body.appendChild(d); o.globo = px(d.querySelector('.popup-llegar')); d.remove(); return o; });
  ok(letra.hoja >= 13 && letra.globo >= 12 && new Set(letra.izq).size === 1, 'el aviso, con letra de 13 px en la ficha y de 12 en el globo; y el botón de la guagua, en línea con los demás', letra);
  ok(malH.length === 0 && hoja.every(x => !x.clase || (x.izq >= 8 && x.izq + x.ancho <= 382)), 'la ficha del móvil, las mismas y dos sin nada: el botón de la guagua solo si no está cerrado, y el aviso dentro de la pantalla', malH.length ? malH : hoja);

  console.log('\n3. Al reabrir');
  const re = await p.evaluate(() => {
    const cerr = places.filter(x => x.estado === 'cerrado'), l369 = TITSA_LINES.find(l => l.id === 'bus-369'), fs369 = l369.fueraDeServicio, o = {};
    cerr.forEach(x => { x.__e = x.estado; x.estado = 'abierto'; });
    l369.fueraDeServicio = { desde: '2026-10-29' }; o.sin = cerr.map(x => ({ id: x.id, v: __ficha(x.id) }));
    delete l369.fueraDeServicio; o.con = ['faro-teno', 'kayak-punta-teno'].map(__ficha);
    o.tx = { taxi: tx('cocheTenoTaxi'), guagua: tx('cocheTeno'), hasta: tx('cocheHasta'), dir: t().directionsBtn, fu: tx('routeCorteFuente') }; const b = __L('pk-buenavista-casco'); o.b = b.lat + ',' + b.lng;
    if (fs369) l369.fueraDeServicio = fs369; cerr.forEach(x => { x.estado = x.__e; delete x.__e; });
    o.vuelve = cerr.map(x => __ficha(x.id)).every(v => !v.guagua && !v.coche); return o;
  });
  const teno = re.sin.filter(x => ['faro-teno', 'kayak-punta-teno'].includes(x.id)), resto = re.sin.filter(x => !teno.includes(x));
  ok(resto.every(x => x.v.guagua && x.v.rotulo === re.tx.dir && !x.v.clase), 'los otros ' + resto.length + ' cerrados recuperan solos sus dos botones', resto.filter(x => !x.v.guagua));
  ok(teno.length === 2 && teno.every(x => x.v.guagua && x.v.coche.includes('destination=' + re.b + '&') && x.v.rotulo === re.tx.hasta && x.v.texto === '⚠️ ' + re.tx.taxi + ' ' + re.tx.fu), 'a Punta de Teno, el coche hasta Buenavista; con la 369 fuera de servicio, en taxi', teno);
  ok(re.con.every(v => v.coche.includes('destination=' + re.b + '&') && v.texto === '⚠️ ' + re.tx.guagua + ' ' + re.tx.fu) && /369/.test(re.tx.guagua), 'y con la 369 en servicio, en guagua', re.con);
  ok(re.vuelve, 'cerrados otra vez, sin botones');

  console.log('\n4. Los otros tres estilos');
  /* cerrados, lo esten o no ese dia */
  const CIERRA = () => ['faro-teno', 'kayak-punta-teno', 'benijo'].forEach(i => { const x = __L(i); x.estado = 'cerrado'; x.fuente = x.fuente || 'https://www.buenavistadelnorte.es/'; });
  for (const m of ['aventura', 'oro', 'jerome']) {
    const { ctx: c2, p: q } = await abrir(nav, { modo: m, iphone: m === 'jerome' }); const r = [];
    await q.waitForFunction(() => window.TG_MODOS && TG_MODOS.modo(), null, { timeout: 30000 });
    await q.evaluate(CIERRA);
    for (const id of ['faro-teno', 'kayak-punta-teno', 'benijo', 'ruta-masca-playa', 'siam-park']) {
      await q.evaluate(id => TG_MODOS.abrirLugar(id), id);
      await q.waitForFunction(id => TG_MODOS.estado().ficha === id && document.querySelector('.mo-ficha .popup-inner [data-place-id="' + id + '"]'), id, { timeout: 12000 }).catch(() => {}); await q.waitForTimeout(500);
      r.push(await q.evaluate(id => { const f = document.querySelector('.mo-ficha .popup-inner'); if (!f) return { id, falta: true }; const n = f.querySelector('.popup-llegar'), R = n && n.getBoundingClientRect(), o = __ve(f), w = f.querySelector('.popup-warn'), b = [...f.querySelectorAll('.popup-llegar, .popup-howto-btn')].map(e => e.getBoundingClientRect().top); return Object.assign(o, { id, hueco: w ? Math.min(...b) - w.getBoundingClientRect().bottom : null, ve: !!(n && n.offsetParent && R.width > 200 && R.left >= 0 && R.right <= innerWidth) }); }, id));
      await q.evaluate(() => map.closePopup()); await q.waitForFunction(() => !document.documentElement.classList.contains('mo-hay-ficha'), null, { timeout: 5000 }).catch(() => {});
    }
    ok(r.every(x => !x.falta) && r.slice(0, 3).every(x => !x.guagua && !x.coche && !x.mapas && x.ve && /no$/.test(x.clase)) && /28\.294976,-16\.810826/.test(r[3].coche) && r[3].ve && r[4].guagua && r[4].coche && !r[4].clase && r[2].hueco !== null && r.every(x => x.hueco === null || x.hueco >= 8), m + ': lo cerrado, sin enlaces y con el aviso a la vista, sin pegarse al del mar; Masca, hasta el cementerio; Siam Park, como siempre', r);
    await losEstilos(q, m); await c2.close();
  }

  const pase = await p.evaluate(async () => { const esp = n => new Promise(r => setTimeout(r, n)), x = __L('ciudad-garachico'), e = x.estado, o = {};
    const mira = async () => { await abrirPase(); for (let i = 0; i < 40 && !(window.TG_PASE && TG_PASE.abierto()); i++) await esp(100); await esp(400); document.querySelectorAll('#pase-cuerpo .pase-tarjeta .pase-btn')[1].click(); for (let i = 0; i < 30 && document.querySelectorAll('.pase-ruta-item').length < 8; i++) await esp(100); document.querySelectorAll('.pase-ruta-item')[2].click(); await esp(600); const l = [...document.querySelectorAll('.pase-acciones a')].map(a => a.href).filter(u => /maps/.test(u)); cerrarPase(); await esp(400); return l; };
    o.antes = await mira(); x.estado = 'cerrado'; o.cerrado = await mira(); if (e) x.estado = e; else delete x.estado; o.co = x.lat.toFixed(6) + ',' + x.lng.toFixed(6); return o; });
  ok(pase.antes.length === 2 && pase.antes[1].includes(pase.co) && pase.cerrado.join() === pase.antes[0], 'el pase de viaje: «Cómo llegar» a las dos puntas de la ruta, y a la que esté cerrada, no', pase);

  console.log('\n5. A→B en coche');
  const dest = await p.evaluate(() => COCHE_HASTA.filter(r => r.hasta).map(r => { const id = r.lugares.find(i => __L(i).estado !== 'cerrado') || r.lugares[0], x = reglaCoche(__L(id)); return { id, h: x.hasta, tx: tx(x.tx), fuente: x.fuente, mapa: urlCoche(x.hasta), cerrado: __L(id).estado === 'cerrado' }; }));
  const O = await p.evaluate(() => { if (!routePanelOpen) toggleRoutePanel(); switchRouteTab('ab'); const q = __P('ciudad-adeje'); return q.lng + ',' + q.lat; });
  await p.evaluate(() => { ['faro-teno', 'kayak-punta-teno'].forEach(i => { __L(i).__e = __L(i).estado; __L(i).estado = 'abierto'; }); });
  const malA = [], malB = [], malF = [];
  for (const d of dest) {
    osrm = []; const v = await p.evaluate(id => __ab('ciudad-adeje', id), d.id), B = d.h.lng + ',' + d.h.lat;
    if (!(osrm.length === 1 && osrm[0] === O + ';' + B && /^\d+$/.test(v.min) && v.coche.startsWith('🅿️ ' + d.tx) && v.enlaces[0] === d.mapa && (!d.fuente || v.enlaces[1] === d.fuente) && v.P.join() === d.h.lat + ',' + d.h.lng)) malA.push([d.id, osrm, v]);
    osrm = []; const w = await p.evaluate(id => __ab(id, 'ciudad-adeje'), d.id);
    if (!(osrm.length === 1 && osrm[0] === B + ';' + O && w.coche.startsWith('🅿️ ' + d.tx) && w.enlaces[0] === d.mapa && w.P.join() === d.h.lat + ',' + d.h.lng)) malB.push([d.id, osrm, w]);
    osrmVa = false; const f = await p.evaluate(id => __ab('ciudad-adeje', id), d.id); osrmVa = true;
    await p.waitForTimeout(700);   // que el mapa acabe de moverse
    const recta = await p.evaluate(h => { let r = null; map.eachLayer(l => { if (l._routeLayer && l.getLatLngs && !l.getRadius) { const xs = l.getLatLngs(); r = xs[xs.length - 1]; } }); return r && Math.abs(r.lat - h.lat) < 1e-6 && Math.abs(r.lng - h.lng) < 1e-6 && map.getBounds().contains([routeDest.lat, routeDest.lng]); }, d.h);
    if (!(recta && f.coche.includes(d.tx) && f.enlaces[0] === d.mapa)) malF.push([d.id, recta, f]);
  }
  ok(malA.length === 0, 'a los ' + dest.length + ' sitios con regla: el viaje, hasta donde se deja el coche, con su frase, su enlace, su fuente y la «P» en el mapa', malA);
  ok(malB.length === 0, 'y al volver, desde ahí', malB); ok(malF.length === 0, 'y sin servidor de rutas, la recta también hasta ahí, con el destino a la vista', malF);
  const malL = []; await p.evaluate(() => __ab('ciudad-adeje', 'ruta-masca-playa'));
  for (const L of IDIOMAS) { const x = await p.evaluate(async l => { setLang(l); await new Promise(r => setTimeout(r, 260)); return { v: __verAB(), tx: tx('cocheMasca'), g: tx('guaguaMasca'), h: tx('cocheHasta'), f: tx('routeCorteFuente') }; }, L); if (x.v.coche !== '🅿️ ' + x.tx + ' ' + x.h + ' ' + x.f || !x.v.aviso.includes(x.g)) malL.push([L, x]); }
  await p.evaluate(() => setLang('es')); await p.waitForTimeout(200);
  ok(malL.length === 0, 'la ruta de Masca, al cambiar de idioma con el resultado a la vista, en los ' + IDIOMAS.length + '; y la guagua dice que se guarde su billete', malL);
  const an = await p.evaluate(() => { const r = __L('ruta-masca-playa'), s = TITSA_LINES.find(l => l.id === 'bus-355').paradas.find(x => x.nombre === 'Masca'); return { m: Math.round(haversineKm(r.lat, r.lng, s.lat, s.lng) * 1000), v: __verAB().detalle }; });
  ok(an.m < 300, 'y su marcador, en la entrada del camino: a ' + an.m + ' m de la parada de Masca (estaba a mitad del barranco, a 1,6 km)', an);
  osrm = []; const ya = await p.evaluate(() => { const h = reglaCoche(__L('ruta-masca-playa')).hasta; return __ab({ id: 'gps', name: 'x', lat: h.lat, lng: h.lng, emoji: '📍' }, 'ruta-masca-playa'); });
  ok(osrm.length === 0 && ya.min === '—' && /^🅿️ /.test(ya.coche) && !(await p.evaluate(() => document.getElementById('route-btn-go').disabled)), 'desde donde se deja el coche: sin viaje, y con lo que hay que saber', { osrm, ya });
  osrm = []; const n2 = await p.evaluate(() => { const f = __L('faro-teno'); return __ab('ciudad-adeje', { id: 'addr', name: 'Un punto junto al faro', lat: f.lat + 0.004, lng: f.lng + 0.002, emoji: '📍' }); });
  ok(osrm.length === 1 && osrm[0].endsWith(re.b.split(',').reverse().join(',')) && /^🅿️ /.test(n2.coche), 'y a una dirección a menos de kilómetro y medio del Faro de Teno, igual', { osrm, n2 });
  await p.evaluate(() => { ['faro-teno', 'kayak-punta-teno'].forEach(i => { __L(i).estado = __L(i).__e; delete __L(i).__e; }); });
  osrm = []; const cerr = await p.evaluate(() => __ab('ciudad-adeje', 'faro-teno')), siHoy = await p.evaluate(() => !!corteDeCarretera(__L('faro-teno')));
  ok(!siHoy || (osrm.length === 0 && /^⛔ /.test(cerr.coche) && !cerr.enlaces.some(u => /maps/.test(u)) && !cerr.P.length), 'con la carretera cortada, ni viaje ni enlace a un mapa', { osrm, cerr });
  osrm = []; const ben = await p.evaluate(async () => { const v = await __ab('ciudad-santa-cruz', 'benijo'), b = __L('benijo'); return { v, a: primeraFraseAviso(b), f: b.fuente, e: b.estado }; });
  ok(ben.e !== 'cerrado' || (osrm.length === 1 && ben.a.length > 20 && ben.v.coche.includes('⚠️ ' + ben.a) && ben.v.enlaces.join() === ben.f && ben.v.aviso.includes(ben.a)), 'a una playa cerrada (Benijo): su aviso en las dos tarjetas, con su fuente', { osrm, ben });
  osrm = []; const nada = await p.evaluate(async () => ({ v: await __ab('ciudad-adeje', 'siam-park'), t: tx('routeCarDetail') }));
  ok(osrm.length === 1 && nada.v.coche === nada.t && !nada.v.enlaces.length && !nada.v.P.length, 'a un sitio sin regla (Siam Park), como siempre', { osrm, nada });
  const { ctx: ci, p: pi } = await abrir(nav, { iphone: true }), ip = await pi.evaluate(() => ({ s: __ficha('siam-park').coche, m: __ficha('ruta-masca-playa').coche, c: __L('siam-park').lat + ',' + __L('siam-park').lng, u: urlCoche({ lat: 1, lng: 2 }) })); await ci.close();
  ok(ip.s === 'https://maps.apple.com/?daddr=' + ip.c + '&dirflg=d' && ip.m === 'https://maps.apple.com/?daddr=28.294976,-16.810826&dirflg=d', 'en un iPhone, con Apple Maps y al mismo sitio', ip);

  console.log('\n6. «Organice su día»');
  const plan = await p.evaluate(() => {
    const cards = [...new Set([...document.querySelectorAll('#dpi-step-2 .dp-zone-card')].map(x => x.dataset.zone).filter(Boolean))], o = { n: 0, mal: {}, otro: 0, cards: cards.length, regla: 0 };
    const no = (x, tr) => { const r = COCHE_HASTA.find(q => q.lugares.includes(x.id)); return !!r && !!r.hasta && (r.regulado ? tr !== 'guagua' : !!r.aPie && x.category !== 'senderismo'); };
    /* abiertos todos, para que lo que los quite sea la regla y no el estado */
    const cerr = places.filter(x => x.estado === 'cerrado'); cerr.forEach(x => { x.__e = x.estado; x.estado = 'abierto'; });
    for (const tr of ['coche', 'guagua']) for (const zo of ['norte', 'sur', 'igual']) for (const ti of ['morning', 'fullday']) for (const c of cards) {
      dpiTime = ti; dpiZone = c; dpiSelectedZones = [c]; dpiZona = zo; dpiTransport = tr; dpCurrentStops = []; dpUsedIds = new Set(); dpiGenerate(); o.n++;
      dpCurrentStops.forEach(x => { if (no(x, tr)) o.mal[x.id] = (o.mal[x.id] || 0) + 1; });
      if (dpCurrentStops.length) { const antes = dpCurrentStops.map(x => x.id).join(); dpiSwapOne(0); if (dpCurrentStops.map(x => x.id).join() !== antes) o.otro++; dpCurrentStops.forEach(x => { if (no(x, tr)) o.mal['otro ' + x.id] = 1; }); }
    }
    o.regla = places.filter(x => no(x, 'coche')).length; o.rutas = places.filter(x => reglaCoche(x) && reglaCoche(x).aPie && x.category === 'senderismo').every(x => dpSeLlega(x, 'coche')); o.teno = [dpSeLlega(__L('faro-teno'), 'coche'), dpSeLlega(__L('faro-teno'), 'guagua')];
    cerr.forEach(x => { x.estado = x.__e; delete x.__e; }); return o; });
  ok(plan.cards > 5 && plan.n === plan.cards * 12 && plan.otro > plan.n / 2 && Object.keys(plan.mal).length === 0, plan.n + ' itinerarios y su «Otro», con todo abierto: ninguno manda en coche a los ' + plan.regla + ' sitios a los que no llega', plan);
  ok(plan.rutas && plan.teno[0] === false && plan.teno[1] === true, 'los senderos van por su duración, y Punta de Teno, solo en guagua', plan);

  console.log('\n7. A→B en guagua: lo que TITSA pide para subir');
  ok(await p.evaluate(() => horariosCargar().then(h => !!h)), 'el horario de TITSA (' + HOR.desde + ' a ' + HOR.hasta + '), cargado');
  const C = await p.evaluate(() => TITSA_LINES.filter(l => l.condicion).map(l => ({ id: l.id, n: l.numero, c: l.condicion, ps: l.paradas.map(s => s.stopId) })));
  const que = q => C.filter(l => l.c.que === q);
  ok(['355', '462'].every(n => que('prioridad').some(l => l.n === n)) && que('reserva').some(l => l.n === '673') && ['342', '348'].every(n => que('unaVuelta').some(l => l.n === n)), 'las que piden algo: ' + C.map(l => l.n + ' (' + l.c.que + ')').join(', '), C.map(l => l.id));
  /* lo que hay que decir de cada viaje, por separado de la app */
  const toca = (l, v, dia) => { const en = l.ps[v.de], fin = l.ps[v.a], E = l.c.extremos; if (en === fin || !E.includes(en) || !E.includes(fin)) return ''; const esta = xs => (xs || []).some(x => x.en === en && x.dias.includes(dia) && x.horas.split(' ').includes(hhmm(v.sale))); return esta(l.c.con) ? 'si' : esta(l.c.sin) ? '' : 'quiza'; };
  const ESPERA = await p.evaluate(() => BUS_PLAN.ESPERA_MAX_MIN);
  for (const l of que('prioridad')) {
    const mal = [], cuenta = { si: 0, quiza: 0, '': 0 }; let tarjetas = 0;
    for (const d of DIAS) {
      const vs = deEseDia(l.id, d.k).sort((a, b) => a.sale - b.sale);
      const app = await p.evaluate(([id, iso, xs]) => { __reloj(iso, 600); const l = TITSA_LINES.find(q => q.id === id); return xs.map(v => busPrioridad(l, { d: 0, i0: v.de, iFin: v.a, inicio: v.sale })); }, [l.id, d.iso, vs]);
      vs.forEach((v, i) => { const t = toca(l, v, d.dia); cuenta[t]++; if (app[i] !== t) mal.push([d.iso, hhmm(v.sale), t, app[i]]); });
      /* y la tarjeta, en cada punta cinco minutos antes de cada guagua: la primera que pasa (o una de las que pasan a la vez) y la siguiente sin
         prioridad, si no hay que esperarla mas de lo que A→B espera */
      for (const de of l.c.extremos) {
        const a = l.c.extremos.find(x => x !== de), hace = vs.filter(v => { const i = Object.keys(v.en).map(Number).find(k => l.ps[k] === de), j = Object.keys(v.en).map(Number).find(k => l.ps[k] === a); return i !== undefined && j !== undefined && v.en[i] < v.en[j]; }).map(v => ({ v, sale: v.en[Object.keys(v.en).map(Number).find(k => l.ps[k] === de)] })).sort((x, y) => x.sale - y.sale);
        for (const x of d.k % 3 ? hace.slice(0, 2) : hace) {
          const m = x.sale - 5, coge = hace.find(y => y.sale >= m).sale, ts = hace.filter(y => y.sale === coge).map(y => toca(l, y.v, d.dia)), sig = hace.find(y => y.sale > coge && y.sale - coge <= ESPERA && toca(l, y.v, d.dia) === '');
          const r = await p.evaluate(([id, iso, m, de, a]) => { __reloj(iso, m); const l = TITSA_LINES.find(q => q.id === id), s = k => l.paradas.find(q => q.stopId === k), A = s(de), B = s(a), S = q => paradasConHorario(q.lat, q.lng, paradasPorLinea(q.lat, q.lng), horariosHoy()); const pl = findBestBusPlan(S(A), S(B)); renderBusPlan(pl); const v = __verAB(); return { v, si: tx('busPrioridad', { l: l.numero, h: '@@' }).split('@@')[0], sig: tx('busPrioridadSig', { h: '@@' }).split('@@')[0], gen: tx('busPrioridadGeneral', { l: l.numero }) }; }, [l.id, d.iso, m, de, a]);
          if (r.v.lineas.join() !== l.n) continue; tarjetas++;
          const av = r.v.aviso, h = hhmm(coge), va = t => t === 'si' ? av.includes(r.si + h) && av.includes(r.sig) === !!sig && (!sig || av.includes(r.sig + hhmm(sig.sale))) : t === 'quiza' ? av.includes(r.gen) : !av.includes(r.si) && !av.includes(r.gen);
          if (!ts.some(va)) mal.push([d.iso, de, h, ts, sig && hhmm(sig.sale), av]);
        }
      }
    }
    ok(mal.length === 0 && cuenta.si > 0 && cuenta[''] > 0 && tarjetas > 20, 'la ' + l.n + ', cada viaje de los ' + N + ' días: ' + cuenta.si + ' con prioridad, ' + cuenta[''] + ' sin ella y ' + cuenta.quiza + ' que la web de TITSA no trae (se avisa sin asegurarlo); y ' + tarjetas + ' tarjetas', mal.slice(0, 6));
  }
  /* el viaje del aviso: Los Cristianos → Masca, a las 08:00 del primer sabado del fichero */
  const sab = DIAS.find(d => d.dia === 6) || DIAS[0];
  const masca = await p.evaluate(async iso => { __reloj(iso, 480); return __ab('nucleo-los-cristianos', 'masca'); }, sab.iso);
  const conL = que('prioridad').find(l => l.n === '355'), sale355 = (masca.detalle.match(/355[^«]*«Santiago del Teide» a las (\d\d:\d\d)/) || [])[1], v355 = deEseDia('bus-355', sab.k).find(v => hhmm(v.sale) === sale355 && conL.ps[v.de] === conL.c.extremos[0]);
  ok(masca.lineas.includes('355') && sale355 && v355 && (toca(conL, v355, sab.dia) === 'si' ? masca.aviso.includes('En la 355 de las ' + sale355) : true), 'Los Cristianos → Masca, el sábado ' + sab.iso + ' a las 08:00: ' + masca.lineas.join(' + ') + ', la 355 a las ' + sale355 + ', con su aviso', masca);
  const malP = [];
  for (const L of IDIOMAS) { const x = await p.evaluate(async ([l, iso]) => { setLang(l); await new Promise(r => setTimeout(r, 200)); __reloj(iso, 480); await calculateBusPlan(); return { a: __verAB().aviso, es: UI_TX.busPrioridad.es.split('{l}')[0] }; }, [L, sab.iso]); if (!x.a.includes(sale355) || !x.a.includes('355') || (L !== 'es' && x.a.includes(x.es))) malP.push([L, x.a]); }
  await p.evaluate(() => setLang('es')); await p.waitForTimeout(200);
  ok(malP.length === 0, 'y en los ' + IDIOMAS.length + ' idiomas', malP);

  /* la 673: a cada hora, de La Laguna a Cruz del Carmen y al reves */
  const res = await p.evaluate(isos => { const o = { n: 0, plan: [], dicha: 0, calla: [], dos: 0 };
    const S = id => { const q = __L(id); return paradasConHorario(q.lat, q.lng, paradasPorLinea(q.lat, q.lng), horariosHoy()); };
    for (const iso of isos) for (let m = 420; m <= 1140; m += 60) for (const [a, b] of [['ciudad-laguna', 'turismo-cv-cruz-carmen'], ['turismo-cv-cruz-carmen', 'ciudad-laguna']]) {
      __reloj(iso, m); const pl = busConDos(findBestBusPlan(S(a), S(b)), S(a), S(b)); o.n++; const best = pl.dos || (pl.transfer && (!pl.direct || pl.transfer.totalMin < pl.direct.totalMin - 5) ? pl.transfer : pl.direct);
      const otras = pl.direct && !busPlanConReserva(pl.direct) || pl.transfer && !busPlanConReserva(pl.transfer) || pl.dos; if (best && busPlanConReserva(best) && otras) o.plan.push([iso, m, a]); if (pl.dos && busPlanConReserva(pl.dos)) o.dos++;
      renderBusPlan(pl); const v = __verAB(), dice = tx('busAltReserva', { l: '673', min: '@@' }).split('@@')[0];
      if (pl.reserva && best && Math.round(pl.reserva.totalMin) < Math.round(best.totalMin)) { if (v.aviso.includes(dice)) o.dicha++; else o.calla.push([iso, m, a, v.aviso]); }
      if (best && busPlanConReserva(best) && !v.aviso.includes(tx('busReserva', { l: '673' }))) o.calla.push(['sola', iso, m, a, v.aviso]);
    }
    /* y sin ninguna otra linea: es el plan, con lo que pide */
    const quitadas = TITSA_LINES.filter(l => l.id !== 'bus-673' && !l.fueraDeServicio); quitadas.forEach(l => { l.fueraDeServicio = { prueba: 1 }; });
    o.sola = []; for (const iso of isos) for (let m = 420; m <= 1140; m += 30) { __reloj(iso, m); const pl = findBestBusPlan(S('ciudad-laguna'), S('turismo-cv-cruz-carmen')); if (!pl.direct) continue; renderBusPlan(pl); const v = __verAB(); o.sola.push(v.lineas.join() === '673' && v.aviso.includes(tx('busReserva', { l: '673' }))); }
    quitadas.forEach(l => { delete l.fueraDeServicio; }); return o; }, DIAS.filter(d => d.k < N - 1).slice(0, 5).map(d => d.iso));
  ok(res.n > 100 && res.plan.length === 0 && res.dos === 0 && res.calla.length === 0 && res.dicha > 0, 'la 673, de La Laguna a Cruz del Carmen y al revés, ' + res.n + ' veces: nunca es el plan si hay otra; y si llega antes, se dice para quien ya reservó (' + res.dicha + ')', res);
  ok(res.sola.length > 0 && res.sola.every(Boolean), 'y si fuera la única, el plan es ella, con la reserva que pide (' + res.sola.length + ' veces)', res.sola);
  const par = await p.evaluate(ls => { const l = TITSA_LINES.find(x => x.numero === '673'), s = l.paradas[0], o = [];
    for (const L of ls) { setLang(L); const T = tx('busSoloReserva', { l: '673' }), d = document.createElement('div'); d.innerHTML = buildBusStopPopup(s, busTodasLasParadas().find(x => x.stop.stopId === s.stopId).lines); showNearbyStops(s.lat, s.lng, 'x'); o.push([L, d.textContent.includes(T), document.getElementById('nearby-stops-list').textContent.includes(T)]); }
    setLang('es'); const q = TITSA_LINES.find(x => x.numero === '110').paradas.find(z => !busTodasLasParadas().find(x => x.stop.stopId === z.stopId).lines.some(x => x.numero === '673')), d = document.createElement('div'); d.innerHTML = buildBusStopPopup(q, busTodasLasParadas().find(x => x.stop.stopId === q.stopId).lines); return { o, sin: d.textContent.includes('673') }; }, IDIOMAS);
  ok(par.o.every(x => x[1] && x[2]) && !par.sin, 'en el globo de sus paradas y en «Paradas cerca», «Solo con reserva previa: 673», en los ' + IDIOMAS.length + ' idiomas', par);

  /* la 342 y la 348: la hora a la que vuelve, si es la unica del dia */
  for (const l of que('unaVuelta')) {
    const mal = []; let n = 0;
    for (const d of DIAS.filter(d => d.k < N - 1)) {
      const vs = deEseDia(l.id, d.k), ida = vs.sort((a, b) => a.sale - b.sale)[0]; if (!ida) continue;
      const r = await p.evaluate(([id, iso, m, iA]) => { __reloj(iso, m); const l = TITSA_LINES.find(q => q.id === id), A = l.paradas[iA], q = __L('teide-teleforico'), S = x => paradasConHorario(x.lat, x.lng, paradasPorLinea(x.lat, x.lng), horariosHoy()); const pl = findBestBusPlan(S(A), S(q)); renderBusPlan(pl); const b = pl.direct; return { v: __verAB(), baja: b && b.line.id === id ? b.alightStop.stopId : '', llega: b && b.salida && b.salida.llega, dice: b && b.line.id === id ? tx('busUnaVuelta', { l: l.numero, p: b.alightStop.nombre, h: '@@' }).split('@@')[0] : '' }; }, [l.id, d.iso, ida.sale - 10, ida.de]);
      if (!r.baja) continue; n++;
      const A = l.ps[ida.de], vuelve = vs.map(v => { const ks = Object.keys(v.en).map(Number), i = ks.filter(k => l.ps[k] === r.baja).map(k => v.en[k]), j = ks.filter(k => l.ps[k] === A).map(k => v.en[k]); return i.find(x => x >= r.llega && j.some(y => y > x)); }).filter(x => x !== undefined).sort((a, b) => a - b);
      const espera = vuelve.length === 1 ? r.v.aviso.includes(r.dice + hhmm(vuelve[0])) : !r.v.aviso.includes(r.dice);
      if (!espera) mal.push([d.iso, vuelve.map(hhmm), r]);
    }
    ok(n > 3 && mal.length === 0, 'la ' + l.n + ', ' + n + ' días: a qué hora vuelve, si no hay otra', mal.slice(0, 3));
  }
  const tr = await p.evaluate(() => { __reloj(window.fechaCanaria().iso, 540); const h = (a, b) => { const d = document.createElement('div'); d.innerHTML = dpTramoHtml(__L(a), __L(b), 'guagua'); return d.textContent; }; return { st: h('ciudad-santiago-teide', 'masca'), g: tx('busPrioridadGeneral', { l: '355' }), lg: h('ciudad-santa-cruz', 'ciudad-laguna') }; });
  ok(tr.st.includes('355') && tr.st.includes(tr.g) && !/⚠️/.test(tr.lg), 'en un tramo de «Organice su día», que no tiene hora, la 355 avisa sin asegurarlo; y uno sin nada que decir, nada', tr);

  ok(errores.length === 0, 'ningún error de página', errores);
  await nav.close();
  console.log('\n' + bien + ' bien, ' + malos + ' mal');
  process.exit(malos ? 1 : 0);
})().catch(e => { console.error('ERROR', e); process.exit(2); });
