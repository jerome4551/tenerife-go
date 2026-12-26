#!/usr/bin/env node
/* probar_pase.js — el «Pase de viaje», de verdad, en Chromium (21 de noviembre de 2026).
 *
 *     python3 -m http.server 8766 &      (desde la raiz del repo)
 *     node tools/probar_pase.js 8766
 *
 * Las tablas: los textos de modulos/pase.js y modulos/horizonte.js, en los once idiomas, sin
 * huecos, con las mismas {marcas} que el castellano y sin nada igual al castellano salvo nombres
 * propios y unidades (IGUALES); la declinacion, la de datos/cielo.json; las cimas de las otras
 * islas, las de las reseñas del IGN; las paradas de las rutas, lugares de la app con descripcion;
 * los sitios de la busqueda del tesoro, a mas de 150 m unos de otros; la costa del mapa pequeño,
 * sobre la costa del relieve.
 * En los once idiomas, cada uno elegido en la bienvenida: la tarjeta del pasaporte, el «Pase», las rutas, una
 * ruta, la busqueda y «¿Qué estoy viendo?»; que nada se sale a 360 y 402 px y que no queda
 * castellano fuera del castellano.
 * En castellano, todo lo que se puede tocar:
 *   · la tarjeta es la primera de «Viaje» y abre el «Pase» encima del pasaporte; dos toques
 *     seguidos en «volver» son un solo «atras» (el pasaporte sigue abierto); Escape; los enlaces
 *     #pase, #pase-rutas y #pase-tesoro;
 *   · «¿Qué estoy viendo?»: desde el Mirador de Humboldt se ven el Teide y La Palma; desde el de
 *     Cherfe (elegido en la hoja, buscando), La Gomera y El Hierro; con los sensores la vista
 *     sigue al movil, el Teide se nombra en la mira, arrastrar ajusta y «↺» lo quita; la lista;
 *     la camara; el «atras» cierra primero la hoja y luego la vista; fuera de Tenerife pide un
 *     mirador; un relieve que no llega intacto no pinta nada;
 *   · las rutas: las ocho (las cuatro del principio, en su orden, y desde la nota 90 el vino, el
 *     sur, la costa este y el oeste, con el aviso del vertigo de Archipenque); la de Teno con sus
 *     avisos de la carretera y del vertigo y el enlace a
 *     «Antes de salir» (que se abre encima); a OSRM solo van las paradas, nunca la posicion, y
 *     el dibujo se guarda y no se vuelve a pedir; «▶» lee una parada; «Empezar la ruta»: pantalla
 *     encendida, cada parada al llegar, las que se pasan de largo, «Saltar», el final y, en Teno,
 *     el paso a la busqueda del tesoro; sin permiso de ubicacion lo dice, y «Estoy aquí» y
 *     «Saltar» sirven para ir sin ella (tambien empezando por la otra punta);
 *   · (1 de diciembre de 2026) en los dos sentidos y en cualquier orden: el Teide desde el sur
 *     (Vilaflor primero) no acaba al empezar; el norte empezado en el Puerto de la Cruz no pierde
 *     las cuatro primeras; Teno al reves no dice «Ya está en Garachico» en Santiago del Teide;
 *     un movil sin Wake Lock no promete la pantalla encendida; las dos puntas, con «Cómo llegar»;
 *   · «Cómo funciona», la leyenda de los tres modos: en las tablas, y que cada boton que cita es
 *     el de verdad en los once idiomas; en cada idioma, en la tarjeta de cada modo, arriba de las
 *     rutas y en la busqueda (abiertas, caben y no queda castellano) y el «?» de «¿Qué estoy
 *     viendo?», que la abre en su hoja;
 *   · (1 de diciembre de 2026) la app de iPhone, con la ruta con la pantalla apagada, contra un
 *     plugin PaseRuta de mentira: lo que se le manda (las paradas y las frases, las mismas que dice
 *     la web), que la pagina no vigila el GPS, ni pide la pantalla encendida, ni habla; que pinta lo
 *     que el plugin cuenta y que cada boton se lo pide a el; el otro idioma; al volver a la app; la
 *     ruta que sigue tras cerrarse la pagina; y como en la web si el plugin falla o no tiene voz. En
 *     los once idiomas, sus textos. Y que la logica de la web da lo que dice tools/pase_ruta_casos.json,
 *     los casos con que el Mac del flujo «App Store» prueba la de la app (tools/probar_pase_ruta);
 *   · (26 de diciembre de 2026) la ruta a medias: con «atras», o si la pagina se cierra sola, lo contado se guarda (nunca la
 *     posicion) y «Seguir la ruta» sigue donde iba, tambien con el plugin de la app; «Terminar» la borra, y a los tres dias se
 *     olvida; al abrir la app antes de media hora, se abre en ella. Los km y el tiempo de las ocho, desde el principio, y a
 *     OSRM se le pide que deje dar la vuelta en las paradas;
 *   · la busqueda: lejos, lo dice y ofrece como llegar; con el GPS fino, cada sitio se encuentra
 *     al llegar y con el GPS grueso no; «Estoy aquí» lejos dice cuanto falta; «Me rindo» lo dice
 *     y ofrece el camino a pie; lo encontrado sigue al volver a abrir la app; «Empezar de nuevo»
 *     lo borra; datos rotos en el dispositivo, fuera.
 * Si el modulo no llega: el «Pase» (o «¿Qué estoy viendo?») lo dice y se puede reintentar.
 * Sin red, con el service worker: el «Pase» y «¿Qué estoy viendo?» abren de la cache.
 * Cero errores de pagina. Sale con 1 si algo falla.
 */
'use strict';
let chromium;
try { chromium = require('playwright').chromium; } catch (e) { chromium = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright').chromium; }
const fs = require('fs');
const path = require('path');
const PUERTO = process.argv[2] || '8766';
const BASE = 'http://127.0.0.1:' + PUERTO + '/index.html';
const RAIZ = path.join(__dirname, '..');
const LANGS = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1';
const ANDROID = 'Mozilla/5.0 (Linux; Android 15; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/28.0 Chrome/130.0.0.0 Mobile Safari/537.36';
/* lo que no puede quedar en castellano en otro idioma */
const CASTELLANO = ['Pase de viaje', 'Gratis por ahora', 'Rutas en coche', 'Búsqueda del tesoro', '¿Qué estoy viendo?', 'Empezar la ruta', 'Cómo llegar',
  'Quien conduce', 'Próxima parada', 'Pista 1 de', 'Una ayuda', 'Me rindo', 'Estoy aquí', 'Mi posición', 'Lo que se ve', 'Arrastre para girar',
  'Calculando', 'Esperando', 'paradas', 'En esta ruta', 'Se juega a pie',
  /* «Cómo funciona» (1 de diciembre de 2026), que se lee abierta */
  'Cómo funciona', 'dos sentidos', 'Antes de arrancar', 'giro a giro', 'Lo encontrado se guarda', 'Si los nombres no cuadran',
  /* y lo de la app de iPhone, con la pantalla apagada */
  'pantalla apagada', 'Puede apagar la pantalla', 'ahorrar batería', 'indicador de la ubicación', 'cierra la app del todo',
  'a medias', 'Seguir la ruta'];
/* textos que pueden ser iguales al castellano: nombres propios, unidades y marcas */
const IGUALES = /^(paseRuta_anaga|paseTesoroDonde|paseKm|paseM|paseDur|paseDurMin|hzKm|hzM|hzTeide|hzIsla_(gc|go|lp|hi)|hzRumbo[A-Z]+|hzTipoCima|hzA|paseA)$/;
const PLAZA = { latitude: 28.4682, longitude: -16.2546, accuracy: 20 };          /* Plaza de España, Santa Cruz */
const HUMBOLDT = { latitude: 28.4078, longitude: -16.5072, accuracy: 10 };       /* Mirador de Humboldt (su ficha) */
const MADRID = { latitude: 40.4168, longitude: -3.7038, accuracy: 20 };
const LOS_CRISTIANOS = { latitude: 28.0506, longitude: -16.7166, accuracy: 20 };   /* el sur, donde duerme casi todo el que viene */
const SENSORES = ['accelerometer', 'gyroscope', 'magnetometer'];

let fallos = 0, hechos = 0;
function ok(c, txt, det) { hechos++; if (c) console.log('  OK  ' + txt); else { fallos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + JSON.stringify(det).slice(0, 400) : '')); } }
const espera = ms => new Promise(r => setTimeout(r, ms));

/* lo que se sale por los lados o se corta, dentro de un panel */
const DESBORDE = sel => {
  const w = document.documentElement.clientWidth, malos = [];
  const raiz = document.querySelector(sel); if (!raiz) return ['no esta ' + sel];
  raiz.querySelectorAll('*').forEach(e => {
    if (!e.getClientRects().length || e.closest('svg')) return;
    const r = e.getBoundingClientRect();
    if (r.width && (r.right > w + 1 || r.left < -1)) malos.push((e.id || String(e.className) || e.tagName) + ' ' + Math.round(r.left) + '..' + Math.round(r.right));
    const cs = getComputedStyle(e);
    if ((cs.overflowX === 'hidden' || cs.textOverflow === 'ellipsis') && e.clientWidth > 1 && e.scrollWidth > e.clientWidth + 1 && !/scroll|hz-tit|pase-titulo/.test(String(e.className) + e.id))
      malos.push('cortado ' + (e.id || String(e.className)) + ' ' + e.clientWidth + '<' + e.scrollWidth);
  });
  return malos.slice(0, 4);
};

/* OSRM de mentira: una ruta recta entre los puntos pedidos, con la forma de la API de verdad */
function respuestaOsrm(url) {
  const co = decodeURIComponent(url.split('/driving/')[1].split('?')[0]).split(';').map(s => s.split(',').map(Number));
  const d = (a, b) => { const R = 6371008.8, r = Math.PI / 180, x = Math.sin((b[1] - a[1]) * r / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin((b[0] - a[0]) * r / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
  const legs = []; let tot = 0;
  for (let i = 1; i < co.length; i++) { const m = d(co[i - 1], co[i]) * 1.4; legs.push({ distance: m, duration: m / 13.9 }); tot += m; }
  return JSON.stringify({ code: 'Ok', routes: [{ distance: tot, duration: tot / 13.9, legs, geometry: { type: 'LineString', coordinates: co } }] });
}

async function abrirApp(b, L, opc) {
  opc = opc || {};
  const ancho = opc.ancho || 402;
  const ctx = await b.newContext({ viewport: { width: ancho, height: ancho > 380 ? 874 : 780 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2,
    userAgent: opc.ios ? IPHONE : ANDROID, serviceWorkers: opc.sw ? 'allow' : 'block', timezoneId: 'Atlantic/Canary', locale: 'es-ES',
    geolocation: opc.geo || PLAZA, permissions: opc.sinPermiso ? SENSORES : ['geolocation'].concat(SENSORES) });
  const p = await ctx.newPage();
  const errores = []; p.on('pageerror', e => errores.push(e.message));
  p.osrm = [];
  await p.addInitScript(([tesoro, sinLock, nativa, voces, medias]) => {
    if (medias) try { localStorage.setItem('tenerife.pase.marcha', medias); } catch (e) {}
    try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); } catch (e) {}
    if (tesoro) try { localStorage.setItem('tenerife.pase.tesoro', tesoro); } catch (e) {}
    try { if (!sessionStorage.getItem('v1')) { sessionStorage.setItem('v1', '1'); localStorage.setItem('tenerife.pase.trazado.v1.anaga', '{"v":1}'); } } catch (e) {}
    /* la pantalla encendida: se cuenta cuantas veces se pide */
    window.__despierto = 0;
    /* el GPS de la pagina: se cuenta cuantas veces se vigila (con el plugin de la app, ninguna) */
    window.__vigilar = 0;
    try {
      const g = navigator.geolocation, w = g.watchPosition.bind(g);
      Object.defineProperty(g, 'watchPosition', { configurable: true, value: function () { window.__vigilar++; return w.apply(null, arguments); } });
    } catch (e) {}
    /* nativa: la app de iPhone con el plugin PaseRuta (app/ios/plantillas/nativo/PaseRuta.swift), de
       mentira: apunta lo que se le pide y contesta con su estado, que la prueba cambia y avisa con
       «cambio» (__nativa.emitir). nativa.rechazar: no puede empezar; nativa.vozLengua === false: no
       tiene voz para el idioma; nativa.estado: una ruta que ya va (la pagina se cerro y se abre) */
    if (nativa) {
      window.TGO_NATIVO = true;
      const copia = o => JSON.parse(JSON.stringify(o));
      const N = window.__nativa = { llamadas: [], datos: null, escuchas: [], estado: nativa.estado || null };
      const contesta = () => Promise.resolve(copia(N.estado || { activa: false }));
      N.emitir = e => { N.estado = e; N.escuchas.filter(h => !h.quitada && h.ev === 'cambio').forEach(h => h.cb(copia(e))); };
      const plugin = {
        addListener(ev, cb) { N.llamadas.push(['addListener', ev]); const h = { ev, cb, quitada: false }; N.escuchas.push(h); return { remove() { h.quitada = true; N.llamadas.push(['remove', ev]); } }; },
        empezar(d) {
          N.llamadas.push(['empezar']); N.datos = copia(d);
          if (nativa.rechazar) return Promise.reject(new Error('Faltan datos de la ruta'));
          N.estado = { activa: true, ruta: d.ruta, i: -1, dir: 0, seguro: false, ult: -1, fin: false, est: d.paradas.map(() => null), voz: d.voz !== false,
                       gpsNo: false, esperaPermiso: false, vozLengua: nativa.vozLengua !== false, pos: null };
          return contesta();
        },
        frases(d) { N.llamadas.push(['frases']); N.datos = copia(d); return contesta(); },
        estado() { N.llamadas.push(['estado']); return contesta(); },
        aqui() { N.llamadas.push(['aqui']); return contesta(); },
        saltar() { N.llamadas.push(['saltar']); return contesta(); },
        repetir() { N.llamadas.push(['repetir']); return contesta(); },
        voz(o) { N.llamadas.push(['voz', !!(o && o.si)]); if (N.estado) N.estado.voz = !!(o && o.si); return contesta(); },
        terminar() { N.llamadas.push(['terminar']); N.estado = null; return contesta(); }
      };
      window.Capacitor = { isPluginAvailable: n => n === 'PaseRuta', Plugins: { PaseRuta: plugin }, isNativePlatform: () => true, getPlatform: () => 'ios' };
    }
    /* la voz: una de mentira que «habla» un segundo y medio por frase y apunta lo que dice (la de
       Chromium sin voces falla al instante y no deja ver nada). voces: las que tiene instaladas (sin
       ellas, ninguna lista: la app da por hecho que hay) */
    window.__dicho = [];
    try {
      const lista = (voces || []).map(l => ({ lang: l, name: 'Voz ' + l, localService: true, default: false, voiceURI: 'voz-' + l }));
      const falsa = { speaking: false, pending: false, paused: false, onvoiceschanged: null, getVoices: () => lista,
        speak(u) { window.__dicho.push({ t: u.text, l: u.lang }); this.speaking = true; const yo = this; u.__reloj = setTimeout(() => { yo.speaking = false; if (u.onend) u.onend({}); }, 1500); },
        cancel() { this.speaking = false; }, pause() {}, resume() {}, addEventListener() {}, removeEventListener() {} };
      Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: falsa });
    } catch (e) {}
    /* sinLock: un movil que no deja tener la pantalla encendida (sin Wake Lock) */
    try { Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: sinLock ? undefined : { request: () => { window.__despierto++; return Promise.resolve({ release: () => Promise.resolve(), addEventListener() {} }); } } }); } catch (e) {}
  }, [opc.tesoro || null, !!opc.sinLock, opc.nativa || null, opc.voces || null, opc.medias || null]);
  await p.route('**/*', r => {
    const u = r.request().url();
    if (u.startsWith('http://127.0.0.1:' + PUERTO + '/')) {
      if (opc.cortar && opc.cortar.test(u)) return r.abort('internetdisconnected');
      if (opc.cambiar && opc.cambiar[0].test(u)) return r.fulfill({ status: 200, contentType: 'image/png', body: fs.readFileSync(path.join(RAIZ, opc.cambiar[1])) });
      return r.continue();
    }
    if (/^(data|blob):/.test(u)) return r.continue();
    if (/^https:\/\/router\.project-osrm\.org\/route\/v1\/driving\//.test(u) && opc.osrm !== false) {
      p.osrm.push(u);
      return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: respuestaOsrm(u) });
    }
    return r.abort('internetdisconnected');
  });
  await p.goto(BASE + (opc.hash || ''), { waitUntil: 'load' });
  await p.waitForTimeout(700);
  if (!opc.hash && !opc.medias && !(opc.nativa && opc.nativa.estado)) await bienvenida(p, L);   // con una ruta en marcha, la app se abre en ella y sin la bienvenida
  return { ctx, p, errores };
}
/* la bienvenida sale en cada arranque (tambien al recargar) y tapa lo de debajo: se elige el idioma y «Empezar» */
async function bienvenida(p, L) {
  await p.waitForSelector('#v19-welcome-start', { state: 'visible', timeout: 4000 }).catch(() => {});
  if (!await p.evaluate(() => { const w = document.getElementById('v19-welcome'); return !!(w && !w.classList.contains('hidden') && w.getClientRects().length); })) return;
  await p.tap('.v19-w-lang[data-lang="' + L + '"]'); await p.waitForTimeout(200);
  await p.tap('#v19-welcome-start'); await p.waitForTimeout(1800);
}
/* el pasaporte, en «Viaje», y su tarjeta «Pase de viaje» */
const abrirPasaporte = async p => {
  await p.evaluate(() => TG_PERFIL_CARGAR().then(() => { TG_PERFIL.abrir(); if (TG_PERFIL.pestana) TG_PERFIL.pestana('viaje'); }));
  await p.waitForSelector('#tgp-pase-abrir', { state: 'visible', timeout: 8000 });
  await p.waitForTimeout(300);
};
const abrirPase = async p => {
  await abrirPasaporte(p);
  await p.tap('#tgp-pase-abrir');
  await p.waitForFunction(() => window.TG_PASE && TG_PASE.abierto(), null, { timeout: 8000 });
  await p.waitForTimeout(400);
};
const botonPase = (p, re) => p.evaluate(src => { const r = new RegExp(src); const b = [...document.querySelectorAll('#pase-cuerpo button, #pase-cuerpo a')].find(x => r.test(x.textContent) || r.test(x.getAttribute('aria-label') || '')); if (!b) return false; b.setAttribute('data-prueba', '1'); return true; }, re.source)
  .then(async hay => { if (hay) { await p.tap('[data-prueba="1"]'); await p.evaluate(() => { const b = document.querySelector('[data-prueba="1"]'); if (b) b.removeAttribute('data-prueba'); }); } return hay; });
const vista = p => p.evaluate(() => { const v = TG_HORIZONTE._prueba.vista(); if (!v) return null;
  return { lect: v.lectN.textContent, sub: v.lectS.textContent, vistos: v.R ? v.R.vistos.map(x => x.t) : null, estado: v.estado.hidden ? '' : v.estT.textContent,
           desde: v.desdeN.textContent, sens: v.V.sensores, ajuste: v.ajuste, rumbo: v.cRumbo.textContent, hoja: !v.hoja.hidden, cam: v.V.camara }; });
/* hasta que hay calculo, o un aviso sin barra (fuera de Tenerife, relieve mal leido…). «Buscando su posicion…» tampoco lleva
   barra, y no es el final: hasta el 25-12-2026 la espera acababa ahi, y con la maquina cargada se miraba a medio calcular */
const esperarCalculo = p => p.waitForFunction(() => { const v = window.TG_HORIZONTE && TG_HORIZONTE._prueba.vista(); return !!(v && (v.R || (!v.estado.hidden && v.barra.hidden && v.estT.textContent !== TG_HORIZONTE.t('hzBuscandoPos')))); }, null, { timeout: 15000 }).catch(() => {});
const girar = (p, alpha) => p.evaluate(a => { for (let i = 0; i < 8; i++) window.dispatchEvent(new DeviceOrientationEvent('deviceorientationabsolute', { alpha: a, beta: 90, gamma: 0, absolute: true })); }, alpha);

(async () => {
  const b = await chromium.launch({ args: ['--no-proxy-server', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });

  /* ── las tablas ── */
  {
    console.log('— las tablas');
    const { ctx, p, errores } = await abrirApp(b, 'es', { geo: HUMBOLDT });
    await p.evaluate(() => Promise.all([TG_PASE_CARGAR(), TG_HORIZONTE_CARGAR()]));
    const t = await p.evaluate(() => ({ pase: TG_PASE.filas, hz: TG_HORIZONTE.filas, cargador: ['paseTitulo', 'paseGratis', 'paseNoAbre', 'paseTarjeta'].map(k => [k, UI_TX[k]]) }));
    const filas = Object.assign({}, t.pase, t.hz); t.cargador.forEach(([k, v]) => { filas[k] = v; });
    const huecos = [], marcas = [], iguales = [];
    for (const [k, v] of Object.entries(filas)) {
      const m0 = (v.es.match(/\{[a-z]+\}/g) || []).sort().join();
      for (const L of LANGS) {
        if (!v[L] || !String(v[L]).trim()) { huecos.push(k + '.' + L); continue; }
        if ((v[L].match(/\{[a-z]+\}/g) || []).sort().join() !== m0) marcas.push(k + '.' + L);
        if (L !== 'es' && v[L] === v.es && !IGUALES.test(k)) iguales.push(k + '.' + L);
      }
    }
    ok(Object.keys(filas).length > 140, 'los textos del «Pase» y de «¿Qué estoy viendo?»: ' + Object.keys(filas).length + ' filas');
    ok(!huecos.length, 'ningun texto vacio en los once idiomas', huecos.slice(0, 8));
    ok(!marcas.length, 'las mismas {marcas} que el castellano', marcas.slice(0, 8));
    ok(!iguales.length, 'nada igual al castellano salvo nombres propios y unidades', iguales.slice(0, 8));
    /* «Cómo funciona» (1 de diciembre de 2026): la leyenda de los tres modos, y los botones que cita, por
       su rotulo de verdad en cada idioma (si un boton cambia de nombre, esto avisa: su fila de la leyenda
       tambien tiene que cambiar). En los rotulos con {x}, cada trozo de fuera */
    const como = await p.evaluate(() => TG_PASE._prueba.como);
    ok(como.hz.pasos.length === 4 && como.hz.nota && como.rutas.pasos.length === 6 && como.tesoro.pasos.length === 5 &&
       [].concat(como.hz.pasos, [como.hz.nota], como.rutas.pasos, como.tesoro.pasos, ['paseComo']).every(k => t.pase[k]),
       'la leyenda de los tres modos: 4 pasos y una nota, 6 y 5, todos con su fila', como);
    const CITA = [['paseComoRutas1', 'pase', 'paseLlegarA'], ['paseComoRutas2', 'pase', 'paseEmpezar'], ['paseComoRutas5', 'pase', 'paseEstoyAqui'],
      ['paseComoRutas5', 'pase', 'paseSaltar'], ['paseComoRutas5', 'pase', 'paseRepetir'], ['paseComoTesoro3', 'pase', 'paseAyuda'],
      ['paseComoTesoro3', 'pase', 'paseRendirse'], ['paseComoTesoro4', 'pase', 'paseEstoyAqui'], ['paseComoTesoro5', 'pase', 'paseTesoroOtraVez'],
      ['paseComoRutas6', 'pase', 'paseSeguir'], ['paseComoRutas6', 'pase', 'paseTerminar'],
      ['paseGpsNo', 'pase', 'paseEstoyAqui'], ['paseGpsNo', 'pase', 'paseSaltar'], ['paseComoHz1', 'hz', 'hzDesde'],
      /* los de la app de iPhone, con la pantalla apagada */
      ['paseComoRutas3App', 'pase', 'paseTerminar'], ['pasePantallaApp', 'pase', 'paseTerminar']];
    const citas = [];
    for (const [k, tabla, rot] of CITA) for (const L of LANGS) {
      const trozos = String(t[tabla][rot][L]).split(/\{[a-z]+\}/).map(s => s.trim()).filter(Boolean);
      if (!trozos.length || !trozos.every(s => t.pase[k][L].includes(s))) citas.push(k + '.' + L + ' sin «' + t[tabla][rot][L] + '»');
    }
    ok(!citas.length, 'la leyenda cita cada boton por su rotulo de verdad, en los once idiomas (' + CITA.length * LANGS.length + ' citas)', citas.slice(0, 6));
    /* la app de iPhone: cada fila «…App» es otra version de una de la web, con las mismas {marcas} */
    const app = Object.keys(t.pase).filter(k => /App$/.test(k) && k !== 'paseGpsTesoroApp');
    ok(JSON.stringify(app.sort()) === JSON.stringify(['paseComoRutas3App', 'pasePantallaApp', 'paseVozIntroApp', 'paseVozNotaApp']) && ['paseComoRutas3', 'paseVozIntro', 'paseVozNota'].every(k => t.pase[k]),
       'los textos de la app de iPhone (la ruta con la pantalla apagada): cuatro, en los once idiomas', app);
    /* la logica de la ruta: la de la web da lo que dice tools/pase_ruta_casos.json, con lo que el Mac del flujo
       «App Store» prueba la de la app (tools/probar_pase_ruta/main.swift) */
    const casos = await require('./pase_ruta_casos').cotejar(p);
    ok(casos.ok, 'la logica de la ruta de la web da lo que dice tools/pase_ruta_casos.json (' + casos.casos + ' casos, ' + casos.pasos + ' pasos), lo mismo que tiene que dar la app de iPhone', casos.malos ? casos.malos.slice(0, 3) : casos);
    const cielo = JSON.parse(fs.readFileSync(path.join(RAIZ, 'datos', 'cielo.json'), 'utf8')).declinacion.anios;
    const decl = await p.evaluate(() => TG_HORIZONTE._prueba.decl);
    ok(JSON.stringify(decl) === JSON.stringify(cielo), 'la declinacion, la de datos/cielo.json (WMM2025)', decl);
    const islas = await p.evaluate(() => TG_HORIZONTE._prueba.islas);
    const dms = (g, m, s) => g + m / 60 + s / 3600;
    const RESEÑAS = { gc: [dms(27, 57, 42.93989), -dms(15, 34, 18.38392)], go: [dms(28, 6, 35.04), -dms(17, 14, 54.06)], lp: [dms(28, 45, 16), -dms(17, 53, 6)], hi: [dms(27, 43, 45.48353), -dms(18, 2, 25.69146)] };
    ok(islas.length === 4 && islas.every(x => RESEÑAS[x.id] && Math.abs(x.lat - RESEÑAS[x.id][0]) < 1e-9 && Math.abs(x.lng - RESEÑAS[x.id][1]) < 1e-9), 'las cimas de las otras islas, en las coordenadas de las reseñas del IGN', islas.map(x => x.id));
    const rutas = await p.evaluate(() => TG_PASE._prueba.rutas.map(r => ({ id: r.id, n: r.paradas.length, P: TG_PASE._prueba.paradasDe(r).map(x => { const d = TG_PASE._prueba.textoLugar(x); return [x.id, !!(d && d.txt.length > 40 && d.lg === 'es')]; }) })));
    ok(rutas.map(r => r.id).join() === 'teide,anaga,teno,norte,vino,sur,este,oeste' && rutas.every(r => r.P.length === r.n && r.P.every(x => x[1])), 'las ocho rutas: cada parada es un lugar de la app, con su descripcion para leer', rutas.map(r => r.id + ':' + r.P.filter(x => x[1]).length + '/' + r.n));
    const avOeste = await p.evaluate(() => TG_PASE._prueba.paradasDe(TG_PASE._prueba.rutas.find(r => r.id === 'oeste')).filter(x => x.warn).map(x => x.id + ':' + x.warn));
    ok(avOeste.join() === 'mir-archipenque:vertigo', 'el oeste lleva el aviso del vertigo, el del Mirador de Archipenque', avOeste);
    const tes = await p.evaluate(() => TG_PASE._prueba.tesoro.paradas);
    let cerca = [];
    for (let i = 0; i < tes.length; i++) for (let j = i + 1; j < tes.length; j++) { const d = await p.evaluate(([a, c]) => TG_PASE._prueba.distGC(a, c), [tes[i], tes[j]]); if (d < 150) cerca.push(tes[i].id + '-' + tes[j].id + ' ' + Math.round(d)); }
    ok(tes.length === 3 && !cerca.length, 'los tres sitios de la busqueda, a mas de 150 m unos de otros', cerca);
    /* la costa del mapa pequeño, sobre la costa del relieve (canal «costa» entre 96 y 160: unos 130 m) */
    const costa = await p.evaluate(async () => {
      const P = TG_HORIZONTE._prueba; await P.cargarRelieve(); const D = P.relieve(), R = 6378137, malos = [];
      TG_PASE._prueba.contorno.forEach(([lng, lat]) => {
        const i = Math.round((R * lng * Math.PI / 180 - D.x0) / D.paso - 0.5), j = Math.round((D.y0 - R * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360))) / D.paso - 0.5);
        let mejor = 999; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const c = D.costa[(j + dj) * D.w + i + di]; mejor = Math.min(mejor, Math.abs(c - 128)); }
        if (mejor > 32) malos.push([lng, lat, mejor]);
      });
      return { n: TG_PASE._prueba.contorno.length, malos: malos.slice(0, 5) };
    });
    ok(costa.n > 200 && !costa.malos.length, 'la costa del mapa pequeño: ' + costa.n + ' vertices, todos sobre la costa del relieve', costa.malos);
    ok(!errores.length, 'las tablas: sin errores de pagina', errores.slice(0, 3));
    await ctx.close();
  }

  /* ── los idiomas ── */
  for (const L of LANGS) {
    console.log('— ' + L);
    const { ctx, p, errores } = await abrirApp(b, L, { geo: HUMBOLDT });
    await abrirPasaporte(p);
    const tarjeta = await p.innerText('#tgp-pase');
    ok(tarjeta.includes(await p.evaluate(() => tx('paseTitulo'))) && tarjeta.includes(await p.evaluate(() => tx('paseGratis'))), L + ': la tarjeta del pasaporte, en su idioma', tarjeta.slice(0, 120));
    await p.tap('#tgp-pase-abrir');
    await p.waitForFunction(() => window.TG_PASE && TG_PASE.abierto(), null, { timeout: 8000 }).catch(() => {});
    await p.waitForTimeout(400);
    for (const nombre of ['el «Pase»', 'las rutas', 'una ruta', 'la busqueda']) {
      if (nombre === 'las rutas') { await p.evaluate(() => document.querySelectorAll('#pase-cuerpo .pase-tarjeta .pase-btn')[1].click()); await p.waitForTimeout(400); }
      if (nombre === 'una ruta') { await p.evaluate(() => document.querySelectorAll('.pase-ruta-item')[2].click()); await p.waitForTimeout(700); }
      if (nombre === 'la busqueda') { await p.goBack(); await p.waitForTimeout(300); await p.goBack(); await p.waitForTimeout(300); await p.evaluate(() => document.querySelectorAll('#pase-cuerpo .pase-tarjeta .pase-btn')[2].click()); await p.waitForTimeout(800); }
      /* «Cómo funciona»: la de cada modo en el inicio, la de las rutas arriba de la lista y la de la busqueda en ella;
         se abren todas para medir lo que ocupan y leer lo que dicen */
      const ESPERA = { 'el «Pase»': [['hz', 4, 1], ['rutas', 6, 0], ['tesoro', 5, 0]], 'las rutas': [['rutas', 6, 0]], 'una ruta': [], 'la busqueda': [['tesoro', 5, 0]] }[nombre];
      const hay = await p.evaluate(() => [...document.querySelectorAll('#pase-cuerpo details.pase-como')].map(d => { d.open = true;
        return [d.getAttribute('data-como'), d.querySelectorAll('li').length, d.querySelectorAll('.pase-como-nota').length, d.querySelector('summary').textContent]; }));
      const titCom = await p.evaluate(() => TG_PASE.filas.paseComo[currentLang]);
      ok(JSON.stringify(hay.map(x => x.slice(0, 3))) === JSON.stringify(ESPERA) && hay.every(x => x[3] === titCom), L + ': «' + titCom + '» en ' + nombre, hay);
      await p.waitForTimeout(150);
      for (const ancho of [360, 402]) {
        await p.setViewportSize({ width: ancho, height: 800 });
        const d = await p.evaluate(DESBORDE, '#pase-panel');
        ok(!d.length, L + ': ' + nombre + ' cabe a ' + ancho + ' px', d);
      }
      if (L !== 'es') { const tt = await p.innerText('#pase-panel'); const quedan = CASTELLANO.filter(f => tt.includes(f)); ok(!quedan.length, L + ': ningun texto castellano en ' + nombre, quedan); }
    }
    await p.goBack(); await p.waitForTimeout(400);
    await p.setViewportSize({ width: 402, height: 874 });
    await p.tap('#pase-cuerpo .pase-tarjeta .pase-btn');
    await esperarCalculo(p);
    await p.waitForTimeout(400);
    const v = await vista(p);
    ok(v && v.vistos && v.vistos.length > 5, L + ': «¿Qué estoy viendo?» calcula lo que se ve', v && v.estado);
    for (const ancho of [360, 402]) {
      await p.setViewportSize({ width: ancho, height: 800 }); await p.waitForTimeout(150);
      const d = await p.evaluate(DESBORDE, '#hz-vista');
      ok(!d.length, L + ': «¿Qué estoy viendo?» cabe a ' + ancho + ' px', d);
    }
    /* su «?»: la leyenda, en la hoja de abajo, en su idioma; cabe; el «atras» la cierra */
    await p.tap('#hz-vista .hz-como'); await p.waitForTimeout(300);
    const hojaComo = await p.evaluate(() => { const h = document.querySelector('#hz-vista .hz-hoja'); return { abierta: !h.hidden, tit: h.querySelector('.hz-hoja-t').textContent, li: [...h.querySelectorAll('.pase-como-lista li')].map(x => x.textContent), nota: (h.querySelector('.pase-como-nota') || {}).textContent, aria: document.querySelector('#hz-vista .hz-como').getAttribute('aria-label') }; });
    const filasHz = await p.evaluate(() => ['paseComo', 'paseComoHz1', 'paseComoHz2', 'paseComoHz3', 'paseComoHz4', 'paseComoHzNota'].map(k => TG_PASE.filas[k][currentLang]));
    ok(hojaComo.abierta && hojaComo.tit === filasHz[0] && hojaComo.aria === filasHz[0] && JSON.stringify(hojaComo.li) === JSON.stringify(filasHz.slice(1, 5)) && hojaComo.nota === filasHz[5], L + ': el «?» de «¿Qué estoy viendo?» abre «' + filasHz[0] + '»', hojaComo);
    await p.setViewportSize({ width: 360, height: 800 }); await p.waitForTimeout(150);
    const dHoja = await p.evaluate(DESBORDE, '#hz-vista');
    ok(!dHoja.length, L + ': y cabe a 360 px', dHoja);
    await p.goBack(); await p.waitForTimeout(400);
    ok(await p.evaluate(() => { const v = TG_HORIZONTE._prueba.vista(); return !!(v && v.hoja.hidden); }), L + ': el «atras» cierra la leyenda y deja la vista');
    await p.setViewportSize({ width: 402, height: 874 }); await p.waitForTimeout(150);
    await p.tap('#hz-vista .hz-arriba .hz-btn:last-child'); await p.waitForTimeout(300);
    const th = await p.innerText('#hz-vista');
    if (L !== 'es') { const quedan = CASTELLANO.filter(f => th.includes(f)); ok(!quedan.length, L + ': ningun texto castellano en «¿Qué estoy viendo?»', quedan); }
    ok(th.includes(await p.evaluate(() => TG_HORIZONTE.t('hzListaTit'))), L + ': la lista de lo que se ve, en su idioma');
    ok(!errores.length, L + ': sin errores de pagina', errores.slice(0, 3));
    await ctx.close();
  }

  /* ── la tarjeta, el «atras», Escape y los enlaces ── */
  {
    console.log('— la tarjeta, el «atras», Escape y los enlaces');
    const { ctx, p, errores } = await abrirApp(b, 'es', { geo: HUMBOLDT, ios: true });
    await abrirPasaporte(p);
    ok(await p.evaluate(() => document.getElementById('tgp-p-viaje').firstElementChild.id === 'tgp-pase'), 'la tarjeta «Pase de viaje» es la primera de «Viaje»');
    await p.tap('#tgp-pase-abrir');
    await p.waitForFunction(() => window.TG_PASE && TG_PASE.abierto(), null, { timeout: 8000 });
    await p.waitForTimeout(300);
    ok(await p.evaluate(() => { const r = document.getElementById('pase-panel').getBoundingClientRect(); const e = document.elementFromPoint(r.width / 2, r.height / 2); return !!(e && e.closest('#pase-panel')); }), 'el «Pase» se abre encima del pasaporte');
    ok(await p.evaluate(() => document.activeElement && document.activeElement.id === 'pase-titulo'), 'el foco, al titulo');
    ok(await p.evaluate(() => document.querySelectorAll('#pase-cuerpo .pase-tarjeta').length === 3 && [...document.querySelectorAll('#pase-cuerpo .pase-gratis')].every(x => x.textContent === 'Gratis por ahora')), 'las tres cosas, y las tres «Gratis por ahora»');
    await p.evaluate(() => document.querySelectorAll('#pase-cuerpo .pase-tarjeta .pase-btn')[1].click()); await p.waitForTimeout(300);
    await p.keyboard.press('Escape'); await p.waitForTimeout(400);
    ok(await p.evaluate(() => TG_PASE.abierto() && document.getElementById('pase-titulo').textContent === 'Pase de viaje' && !!document.querySelector('#perfil-panel:not([hidden])')), 'Escape vuelve a la pantalla de antes (y el pasaporte de debajo sigue abierto)');
    await p.evaluate(() => { const b = document.getElementById('pase-atras'); b.click(); b.click(); }); await p.waitForTimeout(900);
    ok(await p.evaluate(() => !TG_PASE.abierto() && !!document.querySelector('#perfil-panel:not([hidden])')), 'dos toques seguidos en «volver»: un solo «atras» (el pasaporte sigue)');
    ok(!errores.length, 'sin errores de pagina', errores.slice(0, 3));
    await ctx.close();
    for (const [hash, que, comprobar] of [['#pase', 'el «Pase»', () => document.getElementById('pase-titulo').textContent === 'Pase de viaje'],
                                         ['#pase-rutas', 'las rutas', () => document.querySelectorAll('.pase-ruta-item').length === 8],
                                         ['#pase-tesoro', 'la busqueda', () => !!document.querySelector('.pase-pista')]]) {
      const a = await abrirApp(b, 'es', { hash, geo: PLAZA });
      await a.p.waitForFunction(() => window.TG_PASE && TG_PASE.abierto(), null, { timeout: 8000 }).catch(() => {});
      await a.p.waitForTimeout(500);
      ok(await a.p.evaluate(comprobar), 'el enlace ' + hash + ' abre ' + que);
      await a.ctx.close();
    }
  }

  /* ── «¿Qué estoy viendo?», en castellano ── */
  {
    console.log('— «¿Qué estoy viendo?»');
    const { ctx, p, errores } = await abrirApp(b, 'es', { geo: HUMBOLDT });
    await abrirPase(p);
    await p.tap('#pase-cuerpo .pase-tarjeta .pase-btn');
    await esperarCalculo(p);
    await p.waitForTimeout(300);
    let v = await vista(p);
    ok(v && v.vistos && v.vistos.includes('Teide') && v.vistos.includes('La Palma'), 'desde el Mirador de Humboldt se ven el Teide y La Palma', v && v.vistos && v.vistos.slice(0, 8));
    ok(v && v.desde === 'Mi posición', 'desde «Mi posición»', v && v.desde);
    /* los sensores: la vista mira al Teide */
    const teide = await p.evaluate(() => { const x = TG_HORIZONTE._prueba.rotulos().find(r => r.t === 'Teide'); const y = new Date(); const a = TG_HORIZONTE._prueba.decl; return { az: x.az, d: a[1][1] + (a[2][1] - a[1][1]) * ((y - new Date(Date.UTC(2026, 0, 1))) / 31557600000) }; });
    await girar(p, (360 - (teide.az - teide.d)) % 360);
    await p.waitForTimeout(500);
    await girar(p, (360 - (teide.az - teide.d)) % 360);
    await p.waitForTimeout(700);
    v = await vista(p);
    ok(v.sens, 'con los sensores, la vista sigue al movil');
    ok(v.lect === 'Teide' && /Cima · 3\.715 m · a 20 km/.test(v.sub), 'apuntando al Teide, se nombra en la mira (con la altitud de su ficha)', [v.lect, v.sub, v.rumbo]);
    /* arrastrar ajusta; «↺» lo quita */
    await p.evaluate(() => { const c = document.querySelector('#hz-vista .hz-lienzo'), r = c.getBoundingClientRect(); const ev = (t, x) => c.dispatchEvent(new PointerEvent(t, { pointerId: 7, clientX: x, clientY: r.height / 2, bubbles: true, pointerType: 'touch' })); ev('pointerdown', 150); ev('pointermove', 190); ev('pointermove', 230); ev('pointerup', 230); });
    await p.waitForTimeout(300);
    v = await vista(p);
    ok(Math.abs(v.ajuste) > 3 && await p.isVisible('#hz-vista .hz-chips button.hz-chip:not(.hz-como)'), 'arrastrar ajusta la brujula y sale «↺»', v.ajuste);
    await p.tap('#hz-vista .hz-chips button.hz-chip:not(.hz-como)'); await p.waitForTimeout(300);
    v = await vista(p);
    ok(v.ajuste === 0, '«↺» quita el ajuste');
    /* la lista */
    await p.tap('#hz-vista .hz-arriba .hz-btn:last-child'); await p.waitForTimeout(300);
    const filas = await p.evaluate(() => [...document.querySelectorAll('#hz-vista .hz-hoja .hz-fila b')].map(x => x.textContent));
    ok(filas.includes('Teide') && filas.includes('La Palma'), 'la lista de lo que se ve', filas.slice(0, 6));
    ok(await p.evaluate(() => /Obra derivada de MDT05-cob1 2008-2015 CC-BY 4\.0 scne\.es/.test(document.querySelector('#hz-vista .hz-hoja').innerText) && /OpenStreetMap/.test(document.querySelector('#hz-vista .hz-hoja').innerText)), 'la lista cita el relieve del IGN y OpenStreetMap');
    /* el «atras»: primero la hoja, luego la vista */
    await p.goBack(); await p.waitForTimeout(400);
    v = await vista(p);
    ok(v && !v.hoja, 'el «atras» cierra la hoja y deja la vista');
    /* la camara (la de mentira de Chromium) */
    await p.tap('#hz-vista .hz-arriba .hz-btn:nth-child(3)'); await p.waitForTimeout(1500);
    v = await vista(p);
    ok(v.cam && await p.isVisible('#hz-vista .hz-video'), 'la camara se enciende');
    await p.tap('#hz-vista .hz-arriba .hz-btn:nth-child(3)'); await p.waitForTimeout(400);
    ok(!(await vista(p)).cam && await p.evaluate(() => !document.querySelector('#hz-vista .hz-video').srcObject), 'y se apaga');
    /* desde otro sitio: la hoja, buscando */
    await p.tap('#hz-vista .hz-desde'); await p.waitForTimeout(300);
    await p.fill('#hz-vista .hz-hoja input', 'cherfe'); await p.waitForTimeout(200);
    const opciones = await p.evaluate(() => [...document.querySelectorAll('#hz-vista .hz-hoja .hz-fila b')].map(x => x.textContent));
    ok(opciones.length === 1 && /Cherfe/.test(opciones[0]), 'buscar «cherfe» deja un mirador', opciones);
    await p.tap('#hz-vista .hz-hoja .hz-fila'); await esperarCalculo(p); await p.waitForTimeout(1200);
    v = await vista(p);
    ok(/Cherfe/.test(v.desde) && v.vistos && ['La Gomera', 'El Hierro', 'La Palma'].every(x => v.vistos.includes(x)), 'desde el Mirador de Cherfe se ven La Gomera, El Hierro y La Palma', v && [v.desde, v.vistos && v.vistos.filter(x => /La |El /.test(x))]);
    await p.goBack(); await p.waitForTimeout(600);
    ok(await p.evaluate(() => !document.getElementById('hz-vista') && TG_PASE.abierto()), 'el «atras» cierra la vista y deja el «Pase»');
    ok(await p.evaluate(() => !document.documentElement.classList.contains('hz-abierto')), 'y no queda nada de la vista');
    ok(!errores.length, 'sin errores de pagina', errores.slice(0, 3));
    await ctx.close();
    /* fuera de Tenerife */
    const f = await abrirApp(b, 'es', { geo: MADRID });
    await abrirPase(f.p);
    await f.p.tap('#pase-cuerpo .pase-tarjeta .pase-btn'); await f.p.waitForTimeout(2500);
    v = await vista(f.p);
    ok(v && /fuera de Tenerife/.test(v.estado) && await f.p.isVisible('#hz-vista .hz-estado button'), 'fuera de Tenerife, pide un mirador', v && v.estado);
    await f.ctx.close();
    /* un relieve que no llega intacto (el PNG de sombras en su lugar): no pinta nada */
    const m = await abrirApp(b, 'es', { geo: HUMBOLDT, cambiar: [/mapa\/tenerife-relieve\.png/, 'mapa/tenerife-relieve-ao.png'] });
    await abrirPase(m.p);
    await m.p.tap('#pase-cuerpo .pase-tarjeta .pase-btn'); await m.p.waitForTimeout(3000);
    v = await vista(m.p);
    ok(v && /no se ha leído bien/.test(v.estado) && !v.vistos, 'un relieve que no cuadra con sus sumas no pinta nada', v && v.estado);
    await m.ctx.close();
  }

  /* ── las rutas en coche, en castellano ── */
  {
    console.log('— las rutas en coche');
    const { ctx, p, errores } = await abrirApp(b, 'es', { geo: PLAZA });
    await abrirPase(p);
    await p.evaluate(() => document.querySelectorAll('#pase-cuerpo .pase-tarjeta .pase-btn')[1].click()); await p.waitForTimeout(400);
    ok(await p.evaluate(() => document.querySelectorAll('.pase-ruta-item').length === 8), 'las ocho rutas');
    const ds = await p.evaluate(() => [...document.querySelectorAll('.pase-ruta-d')].map(x => x.textContent));
    ok(ds.every(x => /^\d paradas · \d+ km · unos /.test(x)) && !p.osrm.length, 'con sus km y su tiempo desde el principio, sin pedir nada', ds);
    const med = await p.evaluate(() => TG_PASE._prueba.rutas.map(r => [r.id, r.t.length === r.paradas.length - 1, Math.abs(r.t.reduce((a, b) => a + b, 0) - r.m), r.s / 3600, r.m / r.s * 3.6]));
    ok(med.every(x => x[1] && x[2] <= 8 && x[3] > .5 && x[3] < 2.5 && x[4] > 25 && x[4] < 45), 'y cuadran: un tramo menos que paradas, los tramos suman la ruta, y a la velocidad de esas carreteras', med);
    /* el camino que va con cada ruta: se descifra bien, pasa por sus paradas y no es mas largo que la ruta */
    const cam = await p.evaluate(() => TG_PASE.motor.rutas.map(r => {
      const m = TG_PASE.motor, P = m.paradas(r), t = m.trazado(r, P), KY = 111195, KX = KY * Math.cos(28.3 * Math.PI / 180);
      const seg = (p, a, b) => { const x = p[1] * KX, y = p[0] * KY, ax = a[1] * KX, ay = a[0] * KY, bx = b[1] * KX, by = b[0] * KY, L = (bx - ax) ** 2 + (by - ay) ** 2, k = L ? Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / L)) : 0; return Math.hypot(x - ax - k * (bx - ax), y - ay - k * (by - ay)); };
      let largo = 0; for (let i = 1; i < t.c.length; i++) largo += Math.hypot((t.c[i][0] - t.c[i - 1][0]) * KY, (t.c[i][1] - t.c[i - 1][1]) * KX);
      return [r.id, t.puesto === true, t.c.length, Math.round(Math.max(...P.map(p => Math.min(...t.c.slice(1).map((b, i) => seg([+p.lat, +p.lng], t.c[i], b)))))), +(largo / r.m).toFixed(3)];
    }));
    ok(cam.length === 8 && cam.every(x => x[1] && x[2] > 40 && x[3] < 250 && x[4] > .8 && x[4] <= 1.001), 'y el camino que va con cada una pasa por sus paradas (a menos de 250 m) y mide lo que la ruta', cam);
    /* lo que falta hasta la proxima: en cada parada, el tramo entero por la carretera; lejos del camino, en linea recta */
    const fal = await p.evaluate(() => { const m = TG_PASE.motor, o = []; m.rutas.forEach(r => { const P = m.paradas(r); const S = TG_PASE._prueba.estado(), M = S.marcha = TG_PASE._prueba.nuevaMarcha(r, P);   // sin arrancarla: no cambia de pantalla
      for (let k = 0; k + 1 < P.length; k++) for (const [ult, i] of [[k, k + 1], [k + 1, k]]) { M.ult = ult; M.i = i; M.pos = { lat: P[ult].lat, lng: P[ult].lng, acc: 10 }; const f = m.falta(); o.push([r.id + ' ' + ult + '>' + i, !f.recta && Math.abs(f.d / r.t[k] - 1) < .08, +(f.d / r.t[k]).toFixed(3)]); }
      M.pos = { lat: 27.95, lng: -16.95, acc: 10 }; const l = m.falta(); o.push([r.id + ' lejos', l.recta === true && Math.abs(l.d - m.dist(M.pos, P[M.i])) < 1, l.d]); S.marcha = null; }); return o; });
    ok(fal.length > 90 && fal.every(x => x[1]), 'lo que falta hasta la proxima parada, por la carretera y en los dos sentidos (' + fal.length + ' casos)', fal.filter(x => !x[1]));
    await p.evaluate(() => document.querySelectorAll('.pase-ruta-item')[2].click()); await p.waitForTimeout(1200);
    const avisos = await p.evaluate(() => [...document.querySelectorAll('#pase-cuerpo .pase-caja li')].map(x => x.textContent));
    ok(avisos.length === 2 && /Carretera de montaña/.test(avisos.join()) && /acantilados/.test(avisos.join()), 'Teno: los avisos de la carretera y del vertigo, los de sus fichas', avisos);
    ok(await p.evaluate(() => /Quien conduce no toca el móvil/.test(document.getElementById('pase-cuerpo').innerText)), 'quien conduce no toca el movil');
    ok(p.osrm.length === 1, 'el dibujo de la carretera se pide a OSRM una vez', p.osrm.length);
    const pedidas = p.osrm[0] ? decodeURIComponent(p.osrm[0].split('/driving/')[1].split('?')[0]).split(';') : [];
    const paradas = await p.evaluate(() => TG_PASE._prueba.paradasDe(TG_PASE._prueba.rutas[2]).map(x => (+x.lng).toFixed(5) + ',' + (+x.lat).toFixed(5)));
    ok(JSON.stringify(pedidas) === JSON.stringify(paradas), 'a OSRM van solo las ocho paradas, nunca la posicion', pedidas.length);
    ok(/[?&]continue_straight=false(&|$)/.test(p.osrm[0] || ''), 'y se le pide que deje dar la vuelta en una parada: sin eso, la de Anaga daba un rodeo de 9 km', p.osrm[0] && p.osrm[0].split('?')[1]);
    ok(await p.evaluate(() => !localStorage.getItem('tenerife.pase.trazado.v1.anaga')), 'los dibujos con el rodeo, los de antes, se borran');
    ok(await p.evaluate(() => { const o = JSON.parse(localStorage.getItem('tenerife.pase.trazado.v2.teno') || 'null'); return !!(o && o.c.length > 1 && o.tramos.length === 7); }), 'el dibujo se guarda en el dispositivo');
    ok(await p.evaluate(() => /km · unos/.test(document.querySelector('#pase-cuerpo .pase-dato').textContent) && /OSRM/.test(document.querySelector('.pase-creditos').textContent)), 'con el dibujo, los km y el tiempo, y OSRM citado');
    /* las dos puntas: la ruta se hace en los dos sentidos */
    const llegarA = await p.evaluate(() => [...document.querySelectorAll('#pase-cuerpo .pase-acciones a.pase-btn')].map(a => [a.textContent, a.href]));
    ok(llegarA.length === 2 && llegarA[0][0] === 'Cómo llegar a Santiago del Teide' && llegarA[1][0] === 'Cómo llegar a Garachico' &&
       /destination=28\.2974\d*,-16\.8155/.test(llegarA[0][1]) && /destination=28\.3755\d*,-16\.7627/.test(llegarA[1][1]), 'cómo llegar a sus dos puntas (Santiago del Teide y Garachico)', llegarA);
    await p.goBack(); await p.waitForTimeout(300);
    await p.evaluate(() => document.querySelectorAll('.pase-ruta-item')[2].click()); await p.waitForTimeout(800);
    ok(p.osrm.length === 1, 'al volver a la ruta no se vuelve a pedir');
    /* «Antes de salir», encima */
    await botonPase(p, /Antes de salir/); await p.waitForTimeout(1200);
    ok(await p.evaluate(() => { const a = document.getElementById('antes-panel'); if (!a || a.hidden) return false; const e = document.elementFromPoint(200, 300); return !!(e && e.closest('#antes-panel')); }), '«Antes de salir» se abre encima del «Pase»');
    await p.evaluate(() => cerrarAntes()); await p.waitForTimeout(600);
    ok(await p.evaluate(() => TG_PASE.abierto() && !!document.querySelector('.pase-paradas')), 'y al cerrarlo, la ruta sigue');
    /* «▶» */
    await p.tap('.pase-paradas li:nth-child(3) .pase-escuchar'); await p.waitForTimeout(200);
    const sonando = await p.evaluate(() => document.querySelector('.pase-paradas li:nth-child(3) .pase-escuchar').textContent === '■');
    await p.waitForFunction(() => __dicho.length >= 2, null, { timeout: 5000 }).catch(() => {});
    ok(sonando && await p.evaluate(() => { const m = TG_PASE._prueba.paradasDe(TG_PASE._prueba.rutas.find(r => r.id === 'teno')).find(x => x.id === 'masca'), d = TG_PASE._prueba.textoLugar(m);
      return __dicho[0].t === 'Masca.' && __dicho[0].l === 'es-ES' && __dicho[1].t === d.txt; }), '«▶» lee la parada: su nombre y, despues, su descripcion', await p.evaluate(() => __dicho.slice(0, 2).map(x => x.t.slice(0, 60))));
    await p.tap('.pase-paradas li:nth-child(3) .pase-escuchar'); await p.waitForTimeout(200);
    ok(await p.evaluate(() => document.querySelector('.pase-paradas li:nth-child(3) .pase-escuchar').textContent === '▶'), 'y «■» la para');
    /* «Empezar la ruta» */
    await botonPase(p, /Empezar la ruta/); await p.waitForTimeout(600);
    ok(await p.evaluate(() => window.__despierto >= 1), 'la pantalla se queda encendida');
    ok(await p.evaluate(() => /La pantalla se queda encendida/.test(document.getElementById('pase-cuerpo').innerText)), 'y lo dice');
    const est = () => p.evaluate(() => { const M = TG_PASE._prueba.estado().marcha; return M ? { i: M.i, est: M.est.slice(), fin: M.fin, prox: document.querySelector('.pase-prox-n').textContent, texto: M.texto } : null; });
    const P = await p.evaluate(() => TG_PASE._prueba.paradasDe(TG_PASE._prueba.rutas[2]).map(x => ({ latitude: +x.lat, longitude: +x.lng })));
    await ctx.setGeolocation(Object.assign({ accuracy: 15 }, P[0])); await p.waitForTimeout(1500);
    let e = await est();
    ok(e && e.est[0] === 'hecha' && e.i === 1 && /Cherfe/.test(e.prox) && /Santiago del Teide/.test(e.texto), 'al llegar a la primera parada se lee, y la siguiente es Cherfe', e);
    await p.waitForFunction(() => __dicho.some(x => /^Próxima parada/.test(x.t)), null, { timeout: 12000 }).catch(() => {});
    const dicho = await p.evaluate(() => __dicho.map(x => x.t));
    ok(dicho.some(x => /^Teno: Masca y Garachico\. 8 paradas\. Cada una se contará al llegar\.$/.test(x)) && dicho.includes('Santiago del Teide.') && dicho.some(x => /^Próxima parada: Mirador de Cherfe, a \d/.test(x)),
       'la voz: al empezar, la ruta; al llegar, la parada, su descripcion y la siguiente (con los km de la carretera)', dicho.slice(-4).map(x => x.slice(0, 70)));
    await ctx.setGeolocation(Object.assign({ accuracy: 15 }, P[3])); await p.waitForTimeout(1500);
    e = await est();
    ok(e.est[1] === null && e.est[2] === null && e.est[3] === 'hecha' && e.i === 4 && !e.fin, 'las que se pasan de largo no se pierden: siguen sin contar (se cuentan si se pasa por ellas)', e.est);
    await botonPase(p, /^Saltar$/); await p.waitForTimeout(300);
    e = await est();
    ok(e.est[4] === 'saltada' && e.i === 5, '«Saltar» pasa a la siguiente');
    await ctx.setGeolocation(Object.assign({ accuracy: 15 }, P[7])); await p.waitForTimeout(1500);
    e = await est();
    ok(e.fin && e.est[7] === 'hecha', 'en la ultima parada, la ruta termina', e);
    ok(JSON.stringify(e.est) === JSON.stringify(['hecha', 'saltada', 'saltada', 'hecha', 'saltada', 'saltada', 'saltada', 'hecha']), 'y las que quedaron sin contar salen saltadas', e.est);
    ok(await p.evaluate(() => /Garachico: hay una búsqueda del tesoro/.test(document.querySelector('.pase-fin').innerText)), 'al acabar Teno, la busqueda del tesoro de Garachico');
    await botonPase(p, /Búsqueda del tesoro/); await p.waitForTimeout(800);
    ok(await p.evaluate(() => !!document.querySelector('.pase-pista') && !TG_PASE._prueba.estado().marcha), 'que se abre (y la ruta ya no vigila el GPS)');
    await p.goBack(); await p.waitForTimeout(500);
    ok(await p.evaluate(() => TG_PASE.abierto() && document.getElementById('pase-titulo').textContent === 'Pase de viaje'), 'el «atras» desde la busqueda vuelve al «Pase»');
    ok(!errores.length, 'sin errores de pagina', errores.slice(0, 3));
    await ctx.close();
    /* sin permiso de ubicacion: lo dice y dice qué hacer; «Estoy aquí» cuenta la de la pantalla y «Saltar» pasa.
       Antes de contar ninguna, «Saltar» solo mueve la de la pantalla: asi se puede empezar por la otra punta */
    const s = await abrirApp(b, 'es', { sinPermiso: true });
    await abrirPase(s.p);
    await s.p.evaluate(() => document.querySelectorAll('#pase-cuerpo .pase-tarjeta .pase-btn')[1].click()); await s.p.waitForTimeout(300);
    await s.p.evaluate(() => document.querySelectorAll('.pase-ruta-item')[0].click()); await s.p.waitForTimeout(600);
    await botonPase(s.p, /Empezar la ruta/); await s.p.waitForTimeout(1500);
    ok(await s.p.evaluate(() => /Sin permiso para la ubicación.*«Estoy aquí»/.test(document.querySelector('.pase-gps').textContent)), 'sin permiso de ubicacion, lo dice y dice qué hacer («Estoy aquí»)');
    const sEst = () => s.p.evaluate(() => { const M = TG_PASE._prueba.estado().marcha; return { i: M.i, est: M.est.slice(), fin: M.fin, prox: document.querySelector('.pase-prox-n').textContent, aqui: !document.querySelector('.pase-botones .ancho').hidden }; });
    let se = await sEst();
    ok(se.i === 0 && /La Orotava/.test(se.prox) && se.aqui, 'sin ubicacion, en el orden de la lista: La Orotava, con «Estoy aquí»', se);
    for (let k = 0; k < 5; k++) { await botonPase(s.p, /^Saltar$/); await s.p.waitForTimeout(150); }
    se = await sEst();
    ok(se.i === 5 && se.est.every(x => x === null) && !se.fin, 'antes de contar ninguna, «Saltar» solo mueve la de la pantalla (hasta la otra punta, Vilaflor)', se);
    await s.p.evaluate(() => { window.__dicho = []; });
    await botonPase(s.p, /^Estoy aquí$/); await s.p.waitForTimeout(400);
    se = await sEst();
    ok(se.est[5] === 'hecha' && se.i === 4 && !se.fin, '«Estoy aquí» en Vilaflor la cuenta y la ruta sigue al revés', se);
    ok(await s.p.evaluate(() => __dicho.length >= 1 && __dicho[0].t === 'Vilaflor de Chasna.'), 'y la lee', await s.p.evaluate(() => __dicho.slice(0, 2).map(x => x.t.slice(0, 50))));
    await botonPase(s.p, /^Saltar$/); await s.p.waitForTimeout(200);
    se = await sEst();
    ok(se.est[4] === 'saltada' && se.i === 3, 'contada una, «Saltar» la deja saltada y pasa a la siguiente', se);
    await s.ctx.close();

    /* en los dos sentidos y en cualquier orden (1 de diciembre de 2026): antes, quien subia al Teide desde el
       sur pasaba primero por Vilaflor (la ultima) y la ruta acababa nada mas empezar, con las otras cinco
       saltadas; y quien empezaba el norte en el Puerto de la Cruz perdia las cuatro primeras */
    const marcha = async (geo, ruta, opc) => {
      const a = await abrirApp(b, 'es', Object.assign({ geo }, opc || {}));
      await abrirPase(a.p);
      await a.p.evaluate(() => document.querySelectorAll('#pase-cuerpo .pase-tarjeta .pase-btn')[1].click()); await a.p.waitForTimeout(300);
      await a.p.evaluate(n => document.querySelectorAll('.pase-ruta-item')[n].click(), ruta); await a.p.waitForTimeout(700);
      await botonPase(a.p, /Empezar la ruta/); await a.p.waitForTimeout(1500);
      a.P = await a.p.evaluate(n => TG_PASE._prueba.paradasDe(TG_PASE._prueba.rutas[n]).map(x => ({ latitude: +x.lat, longitude: +x.lng })), ruta);
      a.est = () => a.p.evaluate(() => { const M = TG_PASE._prueba.estado().marcha; return M ? { i: M.i, dir: M.dir, est: M.est.slice(), fin: M.fin, prox: document.querySelector('.pase-prox-n').textContent, finTxt: document.querySelector('.pase-fin').innerText } : null; });
      a.ir = async q => { await a.ctx.setGeolocation(Object.assign({ accuracy: 15 }, q)); await a.p.waitForTimeout(1300); return a.est(); };
      return a;
    };
    {
      const a = await marcha(LOS_CRISTIANOS, 0);
      let e = await a.est();
      ok(e && e.i === 5 && e.dir === -1 && /Vilaflor/.test(e.prox) && !e.fin, 'el Teide desde el sur: antes de llegar, la proxima es la punta mas cercana (Vilaflor)', e);
      e = await a.ir(a.P[5]);
      ok(e.est[5] === 'hecha' && !e.fin && e.i === 4 && e.dir === -1, 'en Vilaflor (la ultima) se cuenta y la ruta sigue, al reves: la proxima, las Narices del Teide', e);
      await a.p.waitForFunction(() => __dicho.some(x => /^Próxima parada: Mirador de las Narices del Teide/.test(x.t)), null, { timeout: 9000 }).catch(() => {});
      ok(await a.p.evaluate(() => __dicho.some(x => /^Próxima parada: Mirador de las Narices del Teide, a \d/.test(x.t)) && !__dicho.some(x => /Fin de la ruta/.test(x.t))), 'y lo dice (con los km), sin «Fin de la ruta»', await a.p.evaluate(() => __dicho.map(x => x.t.slice(0, 60)).slice(-3)));
      e = await a.ir(a.P[3]);
      ok(e.est[3] === 'hecha' && e.est[4] === null && e.i === 2 && !e.fin, 'por la TF-21, el Llano de Ucanca se cuenta y la proxima son los Roques de García', e);
      await a.ir(a.P[1]); e = await a.ir(a.P[0]);
      ok(e.fin && JSON.stringify(e.est) === JSON.stringify(['hecha', 'hecha', 'saltada', 'hecha', 'saltada', 'hecha']), 'y en La Orotava acaba, con las que no piso saltadas', e.est);
      ok(!a.errores.length, 'sin errores de pagina', a.errores.slice(0, 3));
      await a.ctx.close();
    }
    {
      const a = await marcha({ latitude: 28.416, longitude: -16.5506, accuracy: 15 }, 3);
      let e = await a.est();
      ok(e && e.est[4] === 'hecha' && e.est.filter(x => x).length === 1 && !e.fin && e.i === 5, 'El norte empezado en el Puerto de la Cruz (la 5.ª): se cuenta y no se pierde ninguna', e);
      e = await a.ir(a.P[3]);
      ok(e.est[3] === 'hecha' && e.dir === -1 && e.i === 2 && !e.fin, 'hacia el este, La Orotava: el sentido cambia y la proxima es el Mirador de Humboldt', e);
      e = await a.ir(a.P[0]);
      ok(e.fin && e.est[0] === 'hecha' && e.est[7] === 'saltada', 'y en Tacoronte acaba', e.est);
      await a.ctx.close();
    }
    {
      const a = await marcha({ latitude: 28.3665, longitude: -16.7222, accuracy: 15 }, 2);
      let e = await a.est();
      ok(e && e.i === 7 && e.dir === -1, 'Teno desde Icod: la proxima es Garachico, la punta mas cercana', e);
      e = await a.ir(a.P[7]);
      ok(e.est[7] === 'hecha' && !e.fin && e.i === 6, 'Garachico se cuenta y la ruta sigue al reves (Buenavista del Norte)', e);
      e = await a.ir(a.P[0]);
      ok(e.fin && !/Garachico: hay una búsqueda del tesoro/.test(e.finTxt), 'Teno al reves acaba en Santiago del Teide, y no dice «Ya está en Garachico»', e.finTxt);
      await a.ctx.close();
    }
    {
      const a = await marcha(PLAZA, 0, { sinLock: true });
      ok(await a.p.evaluate(() => /no deja que la app mantenga la pantalla encendida/.test(document.getElementById('pase-cuerpo').innerText) && !/La pantalla se queda encendida/.test(document.getElementById('pase-cuerpo').innerText)),
         'un movil que no deja tener la pantalla encendida: no lo promete, lo dice y dice qué hacer');
      await a.ctx.close();
    }
  }

  /* ── la ruta a medias (26 de diciembre de 2026, nota 163) ── */
  {
    console.log('— la ruta a medias');
    const { ctx, p, errores } = await abrirApp(b, 'es', { geo: PLAZA });
    const a = { P: null };
    const guardado = () => p.evaluate(() => localStorage.getItem('tenerife.pase.marcha'));
    const caja = () => p.evaluate(() => { const c = document.querySelector('#pase-cuerpo .pase-medias'); return c && c.getClientRects().length ? c.innerText : ''; });
    const est = () => p.evaluate(() => { const M = TG_PASE._prueba.estado().marcha; return M ? { i: M.i, dir: M.dir, ult: M.ult, voz: M.voz, est: M.est.slice(), prox: document.querySelector('.pase-prox-n').textContent } : null; });
    const abrirRuta = async n => {
      await abrirPase(p); await p.evaluate(() => document.querySelectorAll('#pase-cuerpo .pase-tarjeta .pase-btn')[1].click()); await p.waitForTimeout(300);
      await p.evaluate(k => document.querySelectorAll('.pase-ruta-item')[k].click(), n); await p.waitForTimeout(600);
    };
    await abrirRuta(0);
    a.P = await p.evaluate(() => TG_PASE._prueba.paradasDe(TG_PASE._prueba.rutas[0]).map(x => ({ latitude: +x.lat, longitude: +x.lng, accuracy: 15 })));
    await botonPase(p, /Empezar la ruta/); await p.waitForTimeout(900);
    await p.goBack(); await p.waitForTimeout(500);
    ok(!(await guardado()) && !(await caja()), 'sin haber contado ninguna parada no queda nada a medias');
    await botonPase(p, /Empezar la ruta/); await p.waitForTimeout(700);
    await ctx.setGeolocation(a.P[0]); await p.waitForTimeout(1300);
    await ctx.setGeolocation(a.P[1]); await p.waitForTimeout(1300);
    let e = await est(), g = JSON.parse(await guardado() || 'null');
    ok(e && e.est[1] === 'hecha' && g && g.id === 'teide' && g.viva === true && g.est.join() === 'hecha,hecha,,,,', 'a cada parada, lo contado se guarda', g);
    ok(g && Object.keys(g).sort().join() === 'dir,est,f,i,id,nat,p,seguro,ult,v,viva,voz' && !/28\.|16\./.test(JSON.stringify(g)), 'y solo eso: ni la posicion ni la de las paradas', g && Object.keys(g).join());
    await p.goBack(); await p.waitForTimeout(500);
    ok(/Tiene una ruta a medias/.test(await caja()) && /van 2 de 6 paradas/.test(await caja()) && !(await est()), 'con «atras» la ruta se para y queda a medias: van 2 de 6', await caja());
    ok(JSON.parse(await guardado()).viva === false, 'y no se da por en marcha');
    await p.goBack(); await p.waitForTimeout(400); const enRutas = await caja(); await p.goBack(); await p.waitForTimeout(400);
    ok(/a medias/.test(enRutas) && /a medias/.test(await caja()), 'tambien sale arriba de las rutas y en el inicio del «Pase»');
    await p.evaluate(() => { window.__dicho = []; });
    await botonPase(p, /^Seguir la ruta$/); await p.waitForTimeout(900);
    e = await est();
    ok(e && e.est.slice(0, 2).join() === 'hecha,hecha' && e.i === 2 && e.dir === 1 && /Roques de García/.test(e.prox), '«Seguir la ruta»: las dos contadas siguen contadas y la proxima es la que tocaba', e);
    await p.waitForFunction(() => __dicho.length >= 2, null, { timeout: 5000 }).catch(() => {});
    ok(await p.evaluate(() => __dicho[0] && __dicho[0].t === 'Seguimos con la ruta: El Teide por Las Cañadas.' && __dicho[1] && /^Próxima parada: Roques de García/.test(__dicho[1].t)), 'y lo dice', await p.evaluate(() => __dicho.map(x => x.t.slice(0, 60))));
    ok(!(await caja()), 'mientras va, no hay ninguna a medias');
    /* la pagina se cierra sola: al abrir la app, la ruta */
    await p.reload(); await p.waitForFunction(() => window.TG_PASE && TG_PASE.abierto(), null, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(700);
    ok(await p.evaluate(() => !!window.TG_PASE && TG_PASE.abierto() && document.getElementById('pase-titulo').textContent === 'El Teide por Las Cañadas') && /van 2 de 6/.test(await caja()), 'si el movil cierra la pagina en plena ruta, al volver se abre en ella, con «Seguir la ruta»');
    ok(await p.evaluate(() => { const c = document.querySelector('.pase-medias button'), r = c && c.getBoundingClientRect(); return !!r && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === c; }), 'y a la vista, sin nada encima');
    await botonPase(p, /^Seguir la ruta$/); await p.waitForTimeout(700); await botonPase(p, /^Pausar la voz$/); await p.waitForTimeout(200);
    await botonPase(p, /^Terminar$/); await p.waitForTimeout(700);
    ok(!(await guardado()) && !(await caja()) && !(await est()), '«Terminar» la borra: ya no queda a medias');
    /* desde la caja; caducada; rota; y vieja de mas de media hora, que no se abre sola */
    const poner = (o, quita) => p.evaluate(([o, quita]) => { const r = TG_PASE._prueba.rutas[0], g = Object.assign({ v: 1, id: 'teide', p: r.paradas.join(','), est: ['hecha', '', '', '', '', ''], i: 1, dir: 1, seguro: true, ult: 0, voz: true, nat: null, viva: true, f: Date.now() }, o); if (quita) delete g[quita]; localStorage.setItem('tenerife.pase.marcha', JSON.stringify(g)); return !!TG_PASE._prueba.leerMarcha(); }, [o, quita]);
    ok(await poner({}) && await poner({ f: Date.now() - 2 * 864e5 }) && !(await poner({ f: Date.now() - 3 * 864e5 - 1000 })) && !(await guardado()), 'a los tres dias se olvida');
    const malas = [];
    for (const [o, q] of [[{ est: ['hecha'] }], [{ est: ['hecha', 'x', '', '', '', ''] }], [{ est: ['hecha', 'hecha', 'hecha', 'hecha', 'hecha', 'hecha'] }], [{ id: 'nada' }], [{ p: 'otra' }], [{ i: 9 }], [{ dir: 4 }], [{ v: 2 }], [{}, 'est'], [{}, 'f']]) if (await poner(o, q)) malas.push([o, q]);
    ok(!malas.length, 'lo que no cuadra no se ofrece', malas);
    await poner({ f: Date.now() - 31 * 60000 }); await p.reload({ waitUntil: 'load' }); await p.waitForTimeout(2600);
    ok(await p.evaluate(() => (!window.TG_PASE || !TG_PASE.abierto()) && !document.getElementById('v19-welcome').classList.contains('hidden')), 'pasada media hora, la app se abre como siempre, con su bienvenida');
    await bienvenida(p, 'es');
    await abrirPase(p);
    ok(/van 1 de 6/.test(await caja()), 'y la ruta sigue ahi, en el «Pase»');
    await botonPase(p, /^Terminar$/); await p.waitForTimeout(300);
    ok(!(await guardado()) && !(await caja()), '«Terminar», desde la caja, tambien la borra');
    ok(!errores.length, 'sin errores de pagina', errores.slice(0, 3));
    await ctx.close();
    /* con el plugin de la app de iPhone: se le mandan solo las que faltan, y lo que cuenta se pinta en su sitio */
    const n = await abrirApp(b, 'es', { geo: PLAZA, ios: true, nativa: {} }), q = n.p;
    await abrirPase(q); await q.evaluate(() => document.querySelectorAll('#pase-cuerpo .pase-tarjeta .pase-btn')[1].click()); await q.waitForTimeout(300);
    await q.evaluate(() => document.querySelectorAll('.pase-ruta-item')[0].click()); await q.waitForTimeout(600);
    await botonPase(q, /Empezar la ruta/); await q.waitForTimeout(700);
    const base = { activa: true, ruta: 'teide', dir: 1, seguro: true, fin: false, voz: true, gpsNo: false, esperaPermiso: false, vozLengua: true, pos: null };
    await q.evaluate(e => __nativa.emitir(e), Object.assign({}, base, { i: 2, ult: 1, est: ['hecha', 'hecha', null, null, null, null] })); await q.waitForTimeout(300);
    await q.goBack(); await q.waitForTimeout(500);
    ok(await q.evaluate(() => __nativa.llamadas.some(x => x[0] === 'terminar') && /van 2 de 6/.test(document.querySelector('.pase-medias').innerText)), 'en la app de iPhone, «atras» para el plugin y la ruta queda a medias');
    await botonPase(q, /^Seguir la ruta$/); await q.waitForTimeout(700);
    const d = await q.evaluate(() => __nativa.datos);
    ok(d && d.paradas.length === 4 && d.llegadas.length === 4 && d.siguientes.length === 4 && /^Roques de García/.test(d.llegadas[0][0].t) && d.intro[0].t === 'Seguimos con la ruta: El Teide por Las Cañadas.', 'al seguirla se le mandan las cuatro que faltan', d && [d.paradas.length, d.llegadas[0][0].t, d.intro]);
    ok(d && /^Próxima parada: Mirador de las Narices del Teide, a 1\d km\.$/.test(d.siguientes[0][2]) || /a \d+(,\d)? km/.test(d && d.siguientes[0][2]), 'con los km de la carretera entre ellas', d && d.siguientes[0]);
    await q.evaluate(e => __nativa.emitir(e), Object.assign({}, base, { i: 1, ult: 0, est: ['hecha', null, null, null] })); await q.waitForTimeout(300);
    let m = await q.evaluate(() => { const M = TG_PASE._prueba.estado().marcha; return { est: M.est.slice(), i: M.i, ult: M.ult, prox: document.querySelector('.pase-prox-n').textContent }; });
    ok(m.est.join() === 'hecha,hecha,hecha,,,' && m.i === 3 && m.ult === 2 && /Ucanca/.test(m.prox), 'y lo que cuenta el plugin se pinta en la parada que es', m);
    /* y si iOS cierra la pagina con esa ruta en marcha */
    const g2 = await q.evaluate(() => localStorage.getItem('tenerife.pase.marcha')); await n.ctx.close();
    const c = await abrirApp(b, 'es', { geo: PLAZA, ios: true, nativa: { estado: Object.assign({}, base, { i: 2, ult: 1, est: ['hecha', 'hecha', null, null] }) }, medias: g2 });
    await c.p.waitForFunction(() => window.TG_PASE && TG_PASE._prueba.estado().marcha, null, { timeout: 9000 }).catch(() => {}); await c.p.waitForTimeout(400);
    m = await c.p.evaluate(() => { const M = window.TG_PASE && TG_PASE._prueba.estado().marcha; return M && { est: M.est.slice(), i: M.i, ult: M.ult }; });
    ok(m && m.est.join() === 'hecha,hecha,hecha,hecha,,' && m.i === 4 && m.ult === 3, 'si iOS cierra la pagina con una ruta que se seguia, al abrirla casa lo guardado con lo que cuenta el plugin', m);
    ok(!n.errores.length && !c.errores.length, 'sin errores de pagina', n.errores.concat(c.errores).slice(0, 3));
    await c.ctx.close();
  }

  /* ── la app de iPhone: la ruta con la pantalla apagada (1 de diciembre de 2026), contra un plugin de mentira ── */
  {
    console.log('— la app de iPhone: la ruta con la pantalla apagada');
    const a = await abrirApp(b, 'es', { geo: PLAZA, ios: true, nativa: {} });
    const p = a.p;
    await abrirPase(p);
    const F = await p.evaluate(() => { const o = {}; for (const [k, v] of Object.entries(TG_PASE.filas)) o[k] = v.es; return o; });
    ok(await p.evaluate(() => TG_PASE._prueba.nativa() && TG_PASE._prueba.apagada()), 'con el plugin PaseRuta y voz para el idioma, la ruta va con la pantalla apagada');
    await p.evaluate(() => document.querySelectorAll('#pase-cuerpo .pase-tarjeta .pase-btn')[1].click()); await p.waitForTimeout(400);
    const como = await p.evaluate(() => [...document.querySelectorAll('#pase-cuerpo details.pase-como li')].map(x => x.textContent));
    ok(como.length === 6 && como[2] === F.paseComoRutas3App && !como.includes(F.paseComoRutas3), '«Cómo funciona» dice que se puede apagar la pantalla (y no que la ruta se para)', como[2]);
    await p.evaluate(() => document.querySelectorAll('.pase-ruta-item')[2].click()); await p.waitForTimeout(1200);
    const textoRuta = await p.innerText('#pase-cuerpo');
    ok(textoRuta.includes(F.paseVozNotaApp) && !textoRuta.includes(F.paseVozNota), 'la ruta: se lee al llegar, tambien con la pantalla apagada', textoRuta.slice(0, 160));
    await botonPase(p, /Empezar la ruta/); await p.waitForTimeout(800);
    const N = () => p.evaluate(() => ({ llamadas: __nativa.llamadas.map(x => x.join(':')), datos: __nativa.datos }));
    let n = await N();
    ok(n.llamadas.filter(x => x === 'empezar').length === 1 && n.llamadas.includes('addListener:cambio'), '«Empezar la ruta» la empieza en el plugin, y la pagina escucha lo que cuenta', n.llamadas);
    const esperado = await p.evaluate(() => {
      const T = TG_PASE._prueba, r = T.rutas.find(x => x.id === 'teno'), P = T.paradasDe(r);
      return { P: P.map(x => ({ lat: +x.lat, lng: +x.lng })), n0: (typeof nombreLugar === 'function' ? nombreLugar(P[0]) : P[0].name).replace(/\s*\([^)]*\)\s*$/, ''), d0: T.textoLugar(P[0]),
               sin: P.map(x => 'Próxima parada: ' + (typeof nombreLugar === 'function' ? nombreLugar(x) : x.name).replace(/\s*\([^)]*\)\s*$/, '') + '.') };
    });
    const d = n.datos || {};
    ok(d.ruta === 'teno' && JSON.stringify(d.paradas) === JSON.stringify(esperado.P) && d.radio === 350 && d.voz === true && d.lengua === 'es-ES',
       'le manda la ruta: sus ocho paradas (las de la app), el radio de la web y la voz en castellano', [d.ruta, d.paradas && d.paradas.length, d.radio, d.lengua]);
    ok(d.llegadas && d.llegadas.length === 8 && d.llegadas[0][0].t === esperado.n0 + '.' && d.llegadas[0][0].l === 'es-ES' && d.llegadas[0][1].t === esperado.d0.txt && d.llegadas[0][1].l === 'es-ES',
       'y lo que se dice al llegar a cada una: su nombre y su descripcion, como en la web', d.llegadas && d.llegadas[0].map(x => x.t.slice(0, 40)));
    ok(d.siguientes && d.siguientes.length === 8 && d.siguientes.every((f, k) => f.length === 8 && f[k] === '') && /^Próxima parada: Mirador de Cherfe, a \d/.test(d.siguientes[0][1]) && /^Próxima parada: Garachico, a \d/.test(d.siguientes[0][7]),
       'la siguiente desde cada una hacia cada otra, con los km de la carretera', d.siguientes && [d.siguientes[0][1], d.siguientes[0][7]]);
    ok(JSON.stringify(d.siguientesSin) === JSON.stringify(esperado.sin) && d.fin === 'Última parada. Fin de la ruta.' &&
       d.intro && d.intro.length === 1 && d.intro[0].t === 'Teno: Masca y Garachico. 8 paradas. Cada una se contará al llegar, también con la pantalla apagada.',
       'al saltar, al acabar y al empezar (que avisa de que sigue con la pantalla apagada)', d.intro && d.intro[0].t);
    ok(await p.evaluate(() => window.__vigilar === 0 && window.__despierto === 0 && window.__dicho.length === 0), 'la pagina ni vigila el GPS, ni pide la pantalla encendida, ni habla: lo hace el plugin',
       await p.evaluate(() => [window.__vigilar, window.__despierto, window.__dicho.length]));
    const marchaUI = () => p.evaluate(() => { const M = TG_PASE._prueba.estado().marcha, pant = document.querySelector('#pase-cuerpo .pase-botones + p');
      return M ? { prox: document.querySelector('.pase-prox-n').textContent, eye: document.querySelector('.pase-eyebrow').textContent, dist: document.querySelector('.pase-prox-d').textContent,
                   texto: M.texto, est: M.est.slice(), fin: M.fin, pant: pant && !pant.hidden ? pant.textContent : '', voz: document.querySelectorAll('.pase-botones button')[1].textContent,
                   saltar: !document.querySelectorAll('.pase-botones button')[3].hidden, finTxt: document.querySelector('.pase-fin').innerText } : null; });
    let u = await marchaUI();
    ok(u && u.pant === F.pasePantallaApp, 'dice que se puede apagar la pantalla, y que se ve el indicador de la ubicacion mientras dura', u && u.pant);
    const P = esperado.P;
    const base = { activa: true, ruta: 'teno', dir: 1, seguro: true, voz: true, gpsNo: false, esperaPermiso: false, vozLengua: true };
    /* con la ubicacion «aproximada» de iOS (kilometros de margen) no se cuenta ninguna parada: no invita a apagar la
       pantalla, y dice el margen; sin permiso, tampoco */
    await p.evaluate(e => __nativa.emitir(e), Object.assign({}, base, { i: 0, dir: 1, seguro: false, ult: -1, fin: false, est: [null, null, null, null, null, null, null, null], pos: { lat: P[0].lat + 0.01, lng: P[0].lng, acc: 1800 } }));
    await p.waitForTimeout(250);
    u = await marchaUI();
    const gpsTxt = await p.evaluate(() => document.querySelector('#pase-cuerpo .pase-gps').textContent);
    ok(!u.pant && /margen de 1,8 km/.test(gpsTxt), 'con la ubicacion aproximada (1,8 km de margen) no invita a apagar la pantalla, y dice el margen', [u.pant, gpsTxt]);
    await p.evaluate(e => __nativa.emitir(e), Object.assign({}, base, { i: 0, dir: 1, seguro: false, ult: -1, fin: false, gpsNo: true, est: [null, null, null, null, null, null, null, null], pos: null }));
    await p.waitForTimeout(250);
    u = await marchaUI();
    ok(!u.pant && /Sin permiso para la ubicación/.test(await p.evaluate(() => document.querySelector('#pase-cuerpo .pase-gps').textContent)), 'sin permiso de ubicacion, tampoco: dice que toque «Estoy aquí»');
    /* lo que cuenta el plugin: ha llegado a la primera y la siguiente es Cherfe */
    await p.evaluate(e => __nativa.emitir(e), Object.assign({}, base, { i: 1, ult: 0, fin: false, est: ['hecha', null, null, null, null, null, null, null], pos: { lat: P[0].lat, lng: P[0].lng, acc: 12 } }));
    await p.waitForTimeout(300);
    u = await marchaUI();
    ok(u.prox === 'Mirador de Cherfe' && /2 de 8/.test(u.eye) && /Santiago del Teide/.test(u.texto) && u.est[0] === 'hecha' && /^a /.test(u.dist), 'pinta lo que cuenta el plugin: la primera contada, la proxima (Cherfe) y a cuanto esta', u);
    /* cada boton, al plugin */
    await botonPase(p, /^Saltar$/); await p.waitForTimeout(200);
    await botonPase(p, /^Estoy aquí$/); await p.waitForTimeout(200);
    await botonPase(p, /^Repetir$/); await p.waitForTimeout(200);
    await botonPase(p, /^Pausar la voz$/); await p.waitForTimeout(300);
    n = await N(); u = await marchaUI();
    ok(['saltar', 'aqui', 'repetir', 'voz:false'].every(x => n.llamadas.includes(x)) && u.voz === 'Activar la voz', '«Saltar», «Estoy aquí», «Repetir» y «Pausar la voz» se los pide al plugin', n.llamadas.slice(-6));
    await botonPase(p, /^Activar la voz$/); await p.waitForTimeout(300);
    ok((await N()).llamadas.includes('voz:true') && (await marchaUI()).voz === 'Pausar la voz', 'y «Activar la voz»');
    ok(await p.evaluate(() => window.__dicho.length === 0 && window.__vigilar === 0), 'y la pagina sigue sin hablar');
    /* al volver a la app (la pagina estaba parada): pregunta al plugin lo que ha pasado */
    const antes = (await N()).llamadas.filter(x => x === 'estado').length;
    await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await p.waitForTimeout(300);
    ok((await N()).llamadas.filter(x => x === 'estado').length === antes + 1, 'al volver a la app, pregunta al plugin lo que ha contado mientras tanto');
    /* otro idioma: las frases, otra vez, en ese idioma */
    await p.evaluate(() => setLang('en')); await p.waitForTimeout(500);
    n = await N();
    ok(n.llamadas[n.llamadas.length - 1] === 'frases' && n.datos.lengua === 'en-GB' && /^Teno: Masca and Garachico\. 8 stops\. Each one will be described as you arrive, even with the screen off\.$/.test(n.datos.intro[0].t) && /^Next stop: /.test(n.datos.siguientesSin[1]),
       'al cambiar de idioma, el plugin recibe las frases en ese idioma (y su voz)', n.datos && [n.datos.lengua, n.datos.intro[0].t]);
    ok((await marchaUI()).pant === (await p.evaluate(() => TG_PASE.filas.pasePantallaApp.en)), 'y la pantalla se repinta en ese idioma');
    await p.evaluate(() => setLang('es')); await p.waitForTimeout(500);
    /* el final en Garachico: «Fin de la ruta», la busqueda del tesoro, y ya no dice que se puede apagar */
    await p.evaluate(e => __nativa.emitir(e), Object.assign({}, base, { i: -1, ult: 7, fin: true, est: ['hecha', 'saltada', 'saltada', 'hecha', 'saltada', 'saltada', 'saltada', 'hecha'], pos: { lat: P[7].lat, lng: P[7].lng, acc: 10 } }));
    await p.waitForTimeout(300);
    u = await marchaUI();
    ok(u.fin && u.prox === await p.evaluate(() => TG_PASE.filas.paseFin.es) && !u.saltar && !u.pant && /Garachico: hay una búsqueda del tesoro/.test(u.finTxt), 'el final que cuenta el plugin: «Fin de la ruta», sin «Saltar», y en Garachico la busqueda', u);
    /* «Terminar»: el plugin suelta la ubicacion y la voz, y la pagina deja de escuchar */
    await botonPase(p, /^Terminar$/); await p.waitForTimeout(700);
    n = await N();
    ok(n.llamadas.includes('terminar') && n.llamadas.includes('remove:cambio') && !(await p.evaluate(() => TG_PASE._prueba.estado().marcha)), '«Terminar»: el plugin para y la pagina deja de escucharle', n.llamadas.slice(-3));
    ok(!a.errores.length, 'sin errores de pagina', a.errores.slice(0, 3));
    await a.ctx.close();

    /* si el plugin no puede empezar, o no tiene voz para el idioma: como en la web (pantalla encendida, el GPS
       de la pagina y su voz) */
    for (const [nativa, que] of [[{ rechazar: true }, 'si el plugin no puede empezar'], [{ vozLengua: false }, 'si el plugin no tiene voz para el idioma de la app']]) {
      const c = await abrirApp(b, 'es', { geo: PLAZA, ios: true, nativa });
      await abrirPase(c.p);
      await c.p.evaluate(() => document.querySelectorAll('#pase-cuerpo .pase-tarjeta .pase-btn')[1].click()); await c.p.waitForTimeout(300);
      await c.p.evaluate(() => document.querySelectorAll('.pase-ruta-item')[0].click()); await c.p.waitForTimeout(700);
      await botonPase(c.p, /Empezar la ruta/); await c.p.waitForTimeout(1500);
      const r = await c.p.evaluate(() => ({ M: !!TG_PASE._prueba.estado().marcha && !TG_PASE._prueba.estado().marcha.nativa, vig: window.__vigilar, desp: window.__despierto, dicho: window.__dicho.map(x => x.t),
                                           pant: document.querySelector('#pase-cuerpo .pase-botones + p').textContent, llamadas: __nativa.llamadas.map(x => x.join(':')) }));
      ok(r.M && r.vig >= 1 && r.desp >= 1 && /^El Teide por Las Cañadas\. 6 paradas\. Cada una se contará al llegar\.$/.test(r.dicho[0] || '') && /La pantalla se queda encendida/.test(r.pant)
         && (nativa.rechazar || r.llamadas.includes('terminar')), que + ', la ruta va como en la web: el GPS de la pagina, la pantalla encendida y su voz', r);
      ok(!c.errores.length, 'sin errores de pagina', c.errores.slice(0, 3));
      await c.ctx.close();
    }
    /* sin voz en el movil para el idioma de la app (aqui, el ingles; solo hay voz castellana): como en la web,
       que lo dice, y el plugin no se toca */
    {
      const c = await abrirApp(b, 'en', { geo: PLAZA, ios: true, nativa: {}, voces: ['es-ES'] });
      await abrirPase(c.p);
      await c.p.evaluate(() => document.querySelectorAll('#pase-cuerpo .pase-tarjeta .pase-btn')[1].click()); await c.p.waitForTimeout(300);
      await c.p.evaluate(() => document.querySelectorAll('.pase-ruta-item')[0].click()); await c.p.waitForTimeout(700);
      const fl = await c.p.evaluate(() => ({ nota: TG_PASE.filas.paseVozNota.en, sin: TG_PASE.filas.paseSinVoz.en, texto: document.getElementById('pase-cuerpo').innerText, apagada: TG_PASE._prueba.apagada() }));
      ok(!fl.apagada && fl.texto.includes(fl.nota) && fl.texto.includes(fl.sin), 'sin voz para el idioma de la app, la ruta lo dice y va como en la web', fl.texto.slice(0, 200));
      await botonPase(c.p, /Start the route/); await c.p.waitForTimeout(800);
      ok(await c.p.evaluate(() => !__nativa.llamadas.some(x => x[0] === 'empezar') && window.__vigilar >= 1), 'y no le pide nada al plugin');
      await c.ctx.close();
    }
    /* la pagina se cerro con la ruta en marcha (iOS, en segundo plano): al abrir, la ruta otra vez, donde iba */
    {
      const estado = { activa: true, ruta: 'teide', i: 2, dir: -1, seguro: true, ult: 3, fin: false, est: [null, null, null, 'hecha', null, 'hecha'], voz: true, gpsNo: false, esperaPermiso: false, vozLengua: true, pos: null };
      const c = await abrirApp(b, 'es', { geo: PLAZA, ios: true, nativa: { estado } });
      await c.p.waitForFunction(() => window.TG_PASE && TG_PASE.abierto() && TG_PASE._prueba.estado().marcha, null, { timeout: 8000 }).catch(() => {});
      await c.p.waitForTimeout(600);
      const r = await c.p.evaluate(() => { const M = TG_PASE._prueba.estado().marcha; return M && { nativa: M.nativa, i: M.i, est: M.est, prox: document.querySelector('.pase-prox-n').textContent, texto: M.texto, tit: document.getElementById('pase-titulo').textContent, llamadas: __nativa.llamadas.map(x => x.join(':')) }; });
      ok(r && r.nativa && r.i === 2 && JSON.stringify(r.est) === JSON.stringify(estado.est) && /^Roques de García/.test(r.prox) && /Mirador del Llano de Ucanca|Llano de Ucanca/.test(r.texto) && r.tit === 'El Teide por Las Cañadas' && r.llamadas.includes('addListener:cambio'),
         'si la pagina se cerro con la ruta en marcha, al volver se abre la ruta donde iba (lo que cuenta el plugin)', r);
      await c.p.goBack(); await c.p.waitForTimeout(600);
      ok(await c.p.evaluate(() => !TG_PASE._prueba.estado().marcha && !!document.querySelector('.pase-paradas') && __nativa.llamadas.some(x => x[0] === 'terminar')), 'y el «atras» la termina (en el plugin tambien) y vuelve a la ruta');
      ok(!c.errores.length, 'sin errores de pagina', c.errores.slice(0, 3));
      await c.ctx.close();
    }
    /* en los once idiomas: sus textos de la app de iPhone, sin castellano, y caben */
    for (const L of LANGS) {
      const c = await abrirApp(b, L, { geo: PLAZA, ios: true, nativa: {} });
      await abrirPase(c.p);
      await c.p.evaluate(() => document.querySelectorAll('#pase-cuerpo .pase-tarjeta .pase-btn')[1].click()); await c.p.waitForTimeout(300);
      const fl = await c.p.evaluate(Lg => { const o = {}; for (const k of ['paseComoRutas3App', 'paseVozNotaApp', 'pasePantallaApp', 'paseVozIntroApp', 'paseRuta_teno']) o[k] = TG_PASE.filas[k][Lg]; return o; }, L);
      const como3 = await c.p.evaluate(() => { const li = document.querySelectorAll('#pase-cuerpo details.pase-como li'); return li[2] ? li[2].textContent : ''; });
      await c.p.evaluate(() => document.querySelectorAll('.pase-ruta-item')[2].click()); await c.p.waitForTimeout(800);
      const nota = await c.p.innerText('#pase-cuerpo');
      await c.p.evaluate(() => { const b = document.querySelector('#pase-cuerpo .pase-acciones .pase-btn.oro'); if (b) b.click(); }); await c.p.waitForTimeout(800);
      const r = await c.p.evaluate(() => ({ pant: (document.querySelector('#pase-cuerpo .pase-botones + p') || {}).textContent, datos: __nativa.datos }));
      const intro = fl.paseVozIntroApp.replace('{r}', fl.paseRuta_teno).replace('{n}', '8');
      ok(como3 === fl.paseComoRutas3App && nota.includes(fl.paseVozNotaApp) && r.pant === fl.pasePantallaApp && r.datos && r.datos.intro[0].t === intro,
         L + ': la ruta con la pantalla apagada, en su idioma (la leyenda, la nota, la pantalla de la ruta y lo que dice al empezar)', [como3.slice(0, 40), r.pant && r.pant.slice(0, 40), r.datos && r.datos.intro[0].t.slice(0, 50)]);
      if (L !== 'es') { const tt = await c.p.innerText('#pase-panel'); const quedan = CASTELLANO.filter(f => tt.includes(f) || nota.includes(f)); ok(!quedan.length, L + ': ningun texto castellano', quedan); }
      for (const ancho of [360, 402]) {
        await c.p.setViewportSize({ width: ancho, height: 800 }); await c.p.waitForTimeout(150);
        const dd = await c.p.evaluate(DESBORDE, '#pase-panel');
        ok(!dd.length, L + ': la ruta en marcha cabe a ' + ancho + ' px', dd);
      }
      ok(!c.errores.length, L + ': sin errores de pagina', c.errores.slice(0, 3));
      await c.ctx.close();
    }
  }

  /* ── la busqueda del tesoro, en castellano ── */
  {
    console.log('— la busqueda del tesoro');
    const { ctx, p, errores } = await abrirApp(b, 'es', { geo: PLAZA, ios: true });
    await abrirPase(p);
    await p.evaluate(() => document.querySelectorAll('#pase-cuerpo .pase-tarjeta .pase-btn')[2].click()); await p.waitForTimeout(1500);
    let t = await p.innerText('#pase-cuerpo');
    ok(/Está a \d+ km de Garachico/.test(t) && await p.evaluate(() => /maps\.apple\.com\/\?daddr=28\.37317\d*,-16\.76464\d*&dirflg=d/.test(document.querySelector('.pase-lejos a').href)), 'lejos, lo dice y ofrece como llegar (Mapas de Apple en iPhone)', t.slice(0, 200));
    const T = await p.evaluate(() => TG_PASE._prueba.tesoro.paradas.map(x => ({ latitude: x.lat, longitude: x.lng })));
    await ctx.setGeolocation(Object.assign({ accuracy: 80 }, T[0])); await p.waitForTimeout(1500);
    t = await p.innerText('#pase-cuerpo');
    ok(!/Encontrada/.test(t) && /margen de 80 m/.test(t), 'con el GPS grueso (80 m), no se da por encontrada y lo dice');
    await ctx.setGeolocation({ latitude: T[0].latitude + 0.0009, longitude: T[0].longitude, accuracy: 6 }); await p.waitForTimeout(1200);
    await botonPase(p, /Estoy aquí/); await p.waitForTimeout(1500);
    t = await p.innerText('#pase-cuerpo');
    ok(/Aún no: le quedan 100 m/.test(t), '«Estoy aquí» lejos dice cuanto falta', t.slice(0, 300));
    await botonPase(p, /Me rindo/); await p.waitForTimeout(300);
    ok(await p.evaluate(() => /Es: Convento de San Francisco/.test(document.getElementById('pase-cuerpo').innerText) && /dirflg=w/.test([...document.querySelectorAll('#pase-cuerpo a')].map(a => a.href).join())), '«Me rindo» lo dice y ofrece el camino a pie');
    for (let i = 0; i < 3; i++) {
      await ctx.setGeolocation(Object.assign({ accuracy: 6 }, T[i])); await p.waitForTimeout(1500);
      t = await p.innerText('#pase-cuerpo');
      ok(/¡Encontrada!/.test(t), 'el sitio ' + (i + 1) + ' se encuentra al llegar', t.slice(0, 160));
      if (i < 2) { await botonPase(p, /Siguiente pista/); await p.waitForTimeout(400); }
    }
    ok(/¡Tesoro encontrado! Ha resuelto las 3 pistas de Garachico\./.test(t), 'las tres: el tesoro');
    ok(await p.evaluate(() => JSON.parse(localStorage.getItem('tenerife.pase.tesoro')).hechas.length === 3), 'se guarda solo que pistas estan encontradas');
    await p.reload({ waitUntil: 'load' }); await p.waitForTimeout(700); await bienvenida(p, 'es');
    await abrirPase(p);
    await p.evaluate(() => document.querySelectorAll('#pase-cuerpo .pase-tarjeta .pase-btn')[2].click()); await p.waitForTimeout(800);
    ok(/¡Tesoro encontrado!/.test(await p.innerText('#pase-cuerpo')), 'al volver a abrir la app, sigue encontrado');
    await botonPase(p, /Empezar de nuevo/); await p.waitForTimeout(500);
    ok(await p.evaluate(() => !localStorage.getItem('tenerife.pase.tesoro') && /Pista 1 de 3/.test(document.getElementById('pase-cuerpo').innerText)), '«Empezar de nuevo» lo borra');
    ok(!errores.length, 'sin errores de pagina', errores.slice(0, 3));
    await ctx.close();
    const r = await abrirApp(b, 'es', { geo: PLAZA, tesoro: '{"v":1,"id":"garachico","hechas":["<img src=x onerror=alert(1)>","castillo","castillo"]}' });
    await abrirPase(r.p);
    await r.p.evaluate(() => document.querySelectorAll('#pase-cuerpo .pase-tarjeta .pase-btn')[2].click()); await r.p.waitForTimeout(800);
    ok(await r.p.evaluate(() => JSON.stringify(TG_PASE._prueba.leerTesoro()) === '["castillo"]' && !document.querySelector('#pase-cuerpo img')), 'datos rotos en el dispositivo: fuera lo que no es una pista, sin repetir');
    ok(!r.errores.length, 'sin errores de pagina', r.errores.slice(0, 3));
    await r.ctx.close();
  }

  /* ── si el modulo no llega ── */
  {
    console.log('— si el modulo no llega');
    const a = await abrirApp(b, 'es', { geo: HUMBOLDT, cortar: /modulos\/pase\.js/ });
    await abrirPasaporte(a.p);
    await a.p.tap('#tgp-pase-abrir'); await a.p.waitForTimeout(1500);
    ok(await a.p.evaluate(() => !document.getElementById('pase-panel').hidden && /No se pudo abrir\. Compruebe la conexión/.test(document.getElementById('pase-cuerpo').innerText) && [...document.querySelectorAll('#pase-cuerpo button')].some(x => /Reintentar/.test(x.textContent))),
       'si modulos/pase.js no llega, el «Pase» lo dice y ofrece reintentar', await a.p.evaluate(() => document.getElementById('pase-cuerpo').innerText.slice(0, 160)));
    await a.p.tap('#pase-atras'); await a.p.waitForTimeout(500);
    ok(await a.p.evaluate(() => document.getElementById('pase-panel').hidden && !!document.querySelector('#perfil-panel:not([hidden])')), '…y la flecha lo cierra (el pasaporte sigue)');
    ok(!a.errores.length, 'sin errores de pagina', a.errores.slice(0, 3));
    await a.ctx.close();
    const h = await abrirApp(b, 'es', { geo: HUMBOLDT, cortar: /modulos\/horizonte\.js/ });
    await abrirPase(h.p);
    await h.p.tap('#pase-cuerpo .pase-tarjeta .pase-btn'); await h.p.waitForTimeout(1500);
    ok(await h.p.evaluate(() => !window.TG_HORIZONTE && TG_PASE.abierto() && /No se pudo abrir/.test(document.getElementById('pase-cuerpo').innerText)), 'si modulos/horizonte.js no llega, el «Pase» lo dice y sigue abierto');
    ok(!h.errores.length, 'sin errores de pagina', h.errores.slice(0, 3));
    await h.ctx.close();
  }

  /* ── sin red, con el service worker ── */
  {
    console.log('— sin red');
    const { ctx, p, errores } = await abrirApp(b, 'es', { geo: HUMBOLDT, sw: true, osrm: false });
    await p.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready);
    await p.waitForFunction(() => caches.keys().then(ks => Promise.all(ks.map(k => caches.open(k).then(c => c.keys())))).then(ls => ls.flat().some(r => /modulos\/horizonte\.js$/.test(r.url))), null, { timeout: 30000 }).catch(() => {});
    await p.waitForTimeout(3000);
    await ctx.setOffline(true);
    await p.reload({ waitUntil: 'load' }); await p.waitForTimeout(700); await bienvenida(p, 'es');
    await p.evaluate(() => abrirPase());
    await p.waitForFunction(() => window.TG_PASE && TG_PASE.abierto(), null, { timeout: 8000 }).catch(() => {});
    ok(await p.evaluate(() => !!(window.TG_PASE && TG_PASE.abierto())), 'sin red, el «Pase» abre de la cache');
    await p.evaluate(() => TG_PASE.abrir({ vista: 'ruta:teno' })); await p.waitForTimeout(500);
    ok(await p.evaluate(() => { const x = document.getElementById('pase-cuerpo').textContent, m = TG_PASE.motor, r = m.ruta('teno'); return !/línea recta/.test(x) && /38 km/.test(x) && m.trazado(r, m.paradas(r)).c.length > 60; }), 'y el camino de cada ruta es el de la carretera, no una linea recta', await p.evaluate(() => document.getElementById('pase-cuerpo').textContent.slice(0, 200)));
    await p.evaluate(() => TG_PASE.cerrar()); await p.waitForTimeout(400); await p.evaluate(() => abrirPase()); await p.waitForTimeout(400);
    await p.tap('#pase-cuerpo .pase-tarjeta .pase-btn');
    await esperarCalculo(p); await p.waitForTimeout(500);
    const v = await vista(p);
    ok(v && v.vistos && v.vistos.includes('Teide'), 'y «¿Qué estoy viendo?», con el relieve de la cache', v && v.estado);
    ok(!errores.length, 'sin errores de pagina', errores.slice(0, 3));
    await ctx.close();
  }

  await b.close();
  console.log('\n' + (hechos - fallos) + '/' + hechos + ' controles bien' + (fallos ? '; ' + fallos + ' MAL' : ''));
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
