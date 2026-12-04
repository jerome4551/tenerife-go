#!/usr/bin/env node
/* probar_juegos.js — los Juegos («Antes y ahora», etapa J1), de verdad (4 de diciembre de 2026).
 *
 *     python3 -m http.server 8766 &      (desde la raiz del repo)
 *     node tools/probar_juegos.js 8766 [--capturas <carpeta>] [--rapido]
 *
 * Sin navegador:
 *   · los datos del puzzle son los de las entregas (tools/juegos_construir.py --comprobar) y cada foto de
 *     juegos/fotos/ es la que dicen: su sha256, sus bytes, la huella en el nombre y sin metadatos (ni EXIF
 *     ni XMP ni comentarios); en la carpeta no sobra nada;
 *   · cada historia con su clase, sus partes y sus fuentes (https); cada texto en los once idiomas, sin
 *     comillas dobles ASCII y, en chino, sin espacio detrás de un signo; los sitios de «su foto» dentro de
 *     Tenerife, y su «Para pensar», si lo hay, sin hablar de otra foto;
 *   · sw.js, en un ambito de mentira (como tools/auditar_sw.js): los dos modulos en el precache y «red
 *     primero»; las fotos no, se guardan al usarlas en su cache (tgo-juegos-fotos), salen de el sin red y
 *     una version nueva de la app no lo borra;
 *   · los enganches: el CARGA-PEREZOSA de index.html y el de modulos/juegos.js, los textos de la tarjeta
 *     (UI_TX), la tarjeta en la pestaña «Viaje» del pasaporte detras del «Pase» y su fichaEncima(), la
 *     politica de privacidad (la camara y lo que se guarda) en los once idiomas, las fotos en la app de las
 *     tiendas (tools/app_preparar.js) y este control en tools/auditar.sh;
 *   · el codigo: sin innerHTML ni nada que ejecute texto, sin direcciones de fuera, y lo guardado solo en
 *     tenerife.juegos.
 * En Chromium, en un movil emulado:
 *   · en castellano, todo lo que se toca: la tarjeta abre el salon encima del pasaporte; «Jugar»; una foto;
 *     una pieza tocada y puesta en su sitio, otra en un sitio que no es, otra arrastrada; la cinta de la
 *     historia por partes; «¡Hecho!»; la historia con su clase, «Para pensar», sus fuentes y el credito;
 *     «Siguiente»; el «atras» nivel a nivel, dos toques seguidos que son uno solo, Escape; lo conseguido; el
 *     sonido, los colores y las piezas, guardados; «Borrar lo jugado» con dos toques; lo guardado roto o de
 *     otra version; una pareja (antigua y de hoy) con la cortina; «su foto» con el GPS de Los Cristianos, del
 *     Teide y de Madrid, sin GPS eligiendo el municipio, y un fichero que no es una foto; el modulo que no
 *     llega, y #juegos;
 *   · sin red, con el service worker: «Jugar sin conexión» baja las fotos de una zona, y sin red se juega;
 *     lo que ya no esta en los datos se va del cache;
 *   · en los once idiomas, a 320, 360, 375 y 402 px: la tarjeta, el salon, el inicio, el puzzle, la
 *     historia (arriba y «Para pensar») y «su foto»: nada se sale ni se corta, no queda castellano fuera del
 *     castellano, y las capturas, si se piden.
 * Cero errores de pagina y nada pedido fuera de la app. Sale con 1 si algo falla.
 */
'use strict';
let chromium;
try { chromium = require('playwright').chromium; } catch (e) { chromium = require('/opt/node22/lib/node_modules/playwright').chromium; }
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

const ARGS = process.argv.slice(2);
const PUERTO = ARGS.find(a => /^\d+$/.test(a)) || '8766';
const CAPTURAS = (i => i >= 0 ? path.resolve(ARGS[i + 1]) : null)(ARGS.indexOf('--capturas'));
const RAPIDO = ARGS.includes('--rapido');
const BASE = 'http://127.0.0.1:' + PUERTO + '/index.html';
const RAIZ = path.join(__dirname, '..');
const LANGS = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
const ANCHOS = { 320: 568, 360: 800, 375: 667, 402: 874 };
const ANDROID = 'Mozilla/5.0 (Linux; Android 15; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/28.0 Chrome/130.0.0.0 Mobile Safari/537.36';
/* textos que pueden ser iguales al castellano: unidades, y «Historia» en polaco */
const IGUALES = (k, l) => k === 'seg' || k === 'minSeg' || (k === 'tarjetaAria' && l === 'pl');
/* el juego de los otros idiomas, en el nombre de la politica y en lo que se guarda */
const JUEGO_PRIV = { es: 'Juegos', en: 'Games', fr: 'Jeux', de: 'Spiele', it: 'Giochi', nl: 'Spellen', zh: '游戏', zht: '遊戲', bg: 'игрите', pl: 'gier', ro: 'Jocuri' };

let fallos = 0, hechos = 0;
function ok(c, txt, det) { hechos++; if (c) console.log('  OK  ' + txt); else { fallos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + JSON.stringify(det).slice(0, 400) : '')); } }
const espera = ms => new Promise(r => setTimeout(r, ms));
const lee = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const ONCE = o => !!o && typeof o === 'object' && LANGS.every(l => typeof o[l] === 'string' && o[l].trim());

/* ── los datos, como los lee el juego ──────────────────────────────────── */
const MOD = lee('modulos/juego-puzzle.js');
const DATOS = JSON.parse(MOD.slice(MOD.indexOf('/*@@DATOS*/') + 11, MOD.indexOf('/*DATOS@@*/')));
/* el codigo del modulo, sin los datos, el mapa ni el CSS (que son datos) */
const CODIGO_PUZZLE = MOD.slice(MOD.indexOf('const PUZZLE_TX = '));
const CODIGO_SALON = lee('modulos/juegos.js');

/* ── una foto con el lugar en su cabecera EXIF (GPS), hecha aqui: un JPEG de juegos/fotos/ y delante un APP1 ── */
function jpegConGps(base, lat, lng) {
  const u16 = n => { const b = Buffer.alloc(2); b.writeUInt16BE(n); return b; };
  const u32 = n => { const b = Buffer.alloc(4); b.writeUInt32BE(n); return b; };
  const grados = v => { v = Math.abs(v); const g = Math.floor(v), mf = (v - g) * 60, m = Math.floor(mf), s = Math.round((mf - m) * 60 * 1000); return [[g, 1], [m, 1], [s, 1000]]; };
  const racionales = r => Buffer.concat(r.map(([a, b]) => Buffer.concat([u32(a), u32(b)])));
  const entrada = (tag, tipo, n, valor) => Buffer.concat([u16(tag), u16(tipo), u32(n), valor]);
  const ascii = c => Buffer.from([c.charCodeAt(0), 0, 0, 0]);
  /* TIFF en big endian: cabecera (8), IFD0 con el puntero al GPS (2+12+4), el IFD del GPS (2+4*12+4) y los numeros */
  const gpsIfd = 8 + 18, datos = gpsIfd + 54;
  const tiff = Buffer.concat([
    Buffer.from('MM'), u16(42), u32(8),
    u16(1), entrada(0x8825, 4, 1, u32(gpsIfd)), u32(0),
    u16(4),
    entrada(1, 2, 2, ascii(lat < 0 ? 'S' : 'N')), entrada(2, 5, 3, u32(datos)),
    entrada(3, 2, 2, ascii(lng < 0 ? 'W' : 'E')), entrada(4, 5, 3, u32(datos + 24)), u32(0),
    racionales(grados(lat)), racionales(grados(lng))
  ]);
  const app1 = Buffer.concat([Buffer.from([0xFF, 0xE1]), u16(2 + 6 + tiff.length), Buffer.from('Exif\0\0', 'binary'), tiff]);
  return Buffer.concat([base.slice(0, 2), app1, base.slice(2)]);
}
const FOTO_BASE = fs.readFileSync(path.join(RAIZ, DATOS.puzzles[0].foto.min));
const FOTO = {
  losCristianos: jpegConGps(FOTO_BASE, 28.0506, -16.7166),
  teide: jpegConGps(FOTO_BASE, 28.2724, -16.6425),
  madrid: jpegConGps(FOTO_BASE, 40.4168, -3.7038),
  sinGps: FOTO_BASE
};

/* ── sw.js en un ambito de mentira (como tools/auditar_sw.js) ──────────── */
class CacheFalso {
  constructor() { this.m = new Map(); }
  clave(req) { return typeof req === 'string' ? req : req.url; }
  async put(req, res) { this.m.set(this.clave(req), res); }
  async match(req) { return this.m.get(this.clave(req)); }
  async delete(req) { return this.m.delete(this.clave(req)); }
  async keys() { return [...this.m.keys()].map(u => new Request(u)); }
  async add(req) { this.m.set(this.clave(req), new Response('x')); }
}
class CachesFalso {
  constructor() { this.c = new Map(); }
  async open(n) { if (!this.c.has(n)) this.c.set(n, new CacheFalso()); return this.c.get(n); }
  async keys() { return [...this.c.keys()]; }
  async delete(n) { return this.c.delete(n); }
  async match(req) { for (const c of this.c.values()) { const r = await c.match(req); if (r) return r; } return undefined; }
}
function cargarSW(fetchFalso, fuente) {
  const cachesFalso = new CachesFalso(), manejadores = {};
  const self_ = { addEventListener: (t, f) => { (manejadores[t] = manejadores[t] || []).push(f); }, skipWaiting: () => {},
    clients: { claim: async () => {}, matchAll: async () => [] }, registration: { showNotification: async () => {} },
    location: new URL('http://127.0.0.1:' + PUERTO + '/sw.js') };
  new Function('self', 'caches', 'fetch', 'Request', 'Response', 'URL', fuente || lee('sw.js'))(self_, cachesFalso, fetchFalso, Request, Response, URL);
  return { manejadores, cachesFalso };
}
async function pedirSW(sw, url) {
  const req = new Request(url); let respuesta = null; const esperas = [];
  const e = { request: req, respondWith: p => { respuesta = p; }, waitUntil: p => esperas.push(p) };
  for (const f of sw.manejadores.fetch) f(e);
  const r = respuesta === null ? null : await respuesta;
  await Promise.all(esperas.map(p => Promise.resolve(p).catch(() => {})));
  return r;
}

/* ── el navegador ──────────────────────────────────────────────────────── */
/* lo que se sale por los lados o se corta, dentro de un panel (sin mirar dentro de lo que se desplaza de lado
   -la bandeja de las piezas- ni los lienzos del puzzle, que tienen su margen transparente) */
const DESBORDE = sel => {
  const w = document.documentElement.clientWidth, malos = [];
  const raiz = document.querySelector(sel); if (!raiz) return ['no esta ' + sel];
  const desplaza = e => { for (let x = e.parentElement; x && x !== raiz.parentElement; x = x.parentElement) { const o = getComputedStyle(x).overflowX; if (o === 'auto' || o === 'scroll') return true; } return false; };
  raiz.querySelectorAll('*').forEach(e => {
    if (!e.getClientRects().length || e.closest('svg') || e.tagName === 'CANVAS' || e.closest('#tgj-capa') || desplaza(e)) return;
    const r = e.getBoundingClientRect();
    if (r.width && (r.right > w + 1 || r.left < -1)) malos.push((e.id || String(e.className) || e.tagName) + ' ' + Math.round(r.left) + '..' + Math.round(r.right));
    const cs = getComputedStyle(e);
    if ((cs.overflowX === 'hidden' || cs.textOverflow === 'ellipsis') && e.clientWidth > 1 && e.scrollWidth > e.clientWidth + 1 && !/pantalla|portada|tarjeta|img|marco|mesa|juego|scroll|cab|hoja/.test(String(e.className) + ' ' + e.id))
      malos.push('cortado ' + (e.id || String(e.className)) + ' ' + e.clientWidth + '<' + e.scrollWidth);
  });
  return malos.slice(0, 4);
};

async function abrirApp(b, L, opc) {
  opc = opc || {};
  const ancho = opc.ancho || 402;
  const ctx = await b.newContext({ viewport: { width: ancho, height: ANCHOS[ancho] || 874 }, isMobile: true, hasTouch: true, deviceScaleFactor: opc.dpr || 2,
    userAgent: ANDROID, serviceWorkers: opc.sw ? 'allow' : 'block', timezoneId: 'Atlantic/Canary', locale: 'es-ES',
    reducedMotion: opc.reducido ? 'reduce' : 'no-preference', colorScheme: opc.esquema || 'light' });
  const p = await ctx.newPage();
  const errores = []; p.on('pageerror', e => errores.push(e.message));
  p.fuera = [];
  await p.addInitScript(guardado => {
    try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); } catch (e) {}
    if (guardado !== null) try { localStorage.setItem('tenerife.juegos', guardado); } catch (e) {}
  }, opc.guardado === undefined ? null : opc.guardado);
  await p.route('**/*', r => {
    const u = r.request().url();
    if (u.startsWith('http://127.0.0.1:' + PUERTO + '/')) {
      if (opc.cortar && opc.cortar.test(u)) return r.abort('internetdisconnected');
      return r.continue();
    }
    if (/^(data|blob):/.test(u)) return r.continue();
    p.fuera.push(u);
    return r.abort('internetdisconnected');
  });
  await p.goto(BASE + (opc.hash || ''), { waitUntil: 'load' });
  await p.waitForTimeout(700);
  if (!opc.hash) await bienvenida(p, L);
  return { ctx, p, errores };
}
async function bienvenida(p, L) {
  await p.waitForSelector('#v19-welcome-start', { state: 'visible', timeout: 4000 }).catch(() => {});
  if (!await p.evaluate(() => { const w = document.getElementById('v19-welcome'); return !!(w && !w.classList.contains('hidden') && w.getClientRects().length); })) return;
  await p.tap('.v19-w-lang[data-lang="' + L + '"]'); await p.waitForTimeout(200);
  await p.tap('#v19-welcome-start'); await p.waitForTimeout(1500);
}
const abrirPasaporte = async p => {
  await p.evaluate(() => TG_PERFIL_CARGAR().then(() => { TG_PERFIL.abrir(); if (TG_PERFIL.pestana) TG_PERFIL.pestana('viaje'); }));
  await p.waitForSelector('#tgp-juegos-abrir', { state: 'visible', timeout: 8000 });
  await p.waitForTimeout(250);
};
const abrirSalon = async p => {
  await p.tap('#tgp-juegos-abrir');
  await p.waitForFunction(() => window.TG_JUEGOS && TG_JUEGOS.abierto() && document.getElementById('juegos-jugar'), null, { timeout: 10000 });
  await p.waitForTimeout(250);
};
const jugar = async p => {
  await p.tap('#juegos-jugar');
  await p.waitForSelector('#tgj-p-inicio:not([hidden])', { timeout: 10000 });
  await p.waitForTimeout(300);
};
const tocarFoto = async (p, id) => {
  await p.tap('.tgj .tarjeta[data-id="' + id + '"]');
  await p.waitForFunction(() => { const P = window.TG_PUZZLE && TG_PUZZLE._prueba.PZ; return P && P.s > 0 && !document.getElementById('tgj-p-puzzle').hidden; }, null, { timeout: 10000 });
  await p.waitForTimeout(300);
};
const resolver = (p, hasta) => p.evaluate(h => TG_PUZZLE._prueba.resolver(h), hasta === undefined ? null : hasta);
const leerHistoria = async p => {
  await p.waitForSelector('#tgj-hecho:not([hidden])', { timeout: 6000 });
  await p.waitForTimeout(250);
  await p.tap('#tgj-b-tras-hecho');
  await p.waitForSelector('#tgj-p-final:not([hidden])', { timeout: 8000 });
  await p.waitForTimeout(400);
};
const estado = p => p.evaluate(() => ({ st: history.state, len: history.length, abierto: !!(window.TG_JUEGOS && TG_JUEGOS.abierto()),
  perfil: !!(document.getElementById('perfil-panel') && !document.getElementById('perfil-panel').hidden),
  salon: !document.getElementById('juegos-scroll').hidden && !document.getElementById('juegos-panel').hidden,
  vista: ['inicio', 'donde', 'puzzle', 'final'].find(v => { const x = document.getElementById('tgj-p-' + v); return x && !x.hidden && !document.getElementById('juegos-juego').hidden; }) || null }));
const guardado = p => p.evaluate(() => { try { return JSON.parse(localStorage.getItem('tenerife.juegos')); } catch (e) { return 'roto'; } });
const texto = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); return e ? e.textContent.trim() : null; }, sel);
const visible = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); return !!(e && e.getClientRects().length && !e.closest('[hidden]')); }, sel);
const atras = async (p, ms) => { await p.evaluate(() => history.back()); await p.waitForTimeout(ms || 600); };
const suFoto = async (p, buf, nombre) => {
  await p.setInputFiles('#tgj-f-fotos', { name: nombre || 'foto.jpg', mimeType: 'image/jpeg', buffer: buf });
  await p.waitForSelector('#tgj-p-donde:not([hidden])', { timeout: 8000 }).catch(() => {});
  await p.waitForTimeout(400);
};
/* lo que no puede quedar en castellano en otro idioma: los textos de las dos tablas, a trozos (sin las {marcas}) */
function trozosCastellano(tablas, L) {
  const out = new Set();
  for (const T of tablas) for (const k in T) {
    if (IGUALES(k, L)) continue;
    for (const t of T[k].es.split(/\{[a-z]+\}/)) { const x = t.trim().replace(/^[·:,.\s]+|[·:,.\s]+$/g, ''); if (x.length >= 10 && !T[k][L].includes(x)) out.add(x); }
  }
  return [...out];
}

(async () => {
  console.log('\n════════ los Juegos · «Antes y ahora» (J1) ════════\n');

  /* ── 1. los datos y las fotos ── */
  console.log('— los datos y las fotos');
  {
    const r = spawnSync('python3', [path.join(RAIZ, 'tools', 'juegos_construir.py'), '--comprobar'], { encoding: 'utf8' });
    ok(r.status === 0, 'los datos del juego son los de las entregas (tools/juegos_construir.py --comprobar)', (r.stdout + r.stderr).trim().split('\n').slice(-3));
    ok(DATOS.v === 1 && Array.isArray(DATOS.puzzles) && DATOS.puzzles.length > 0, 'hay puzzles con sus fotos (' + DATOS.puzzles.length + ')');
    const ficheros = new Set(), malos = [], sinMeta = [];
    const tieneMeta = b => { let i = 2; while (i + 4 <= b.length && b[i] === 0xFF) { const m = b[i + 1]; if (m === 0xDA) return false; if ((m >= 0xE1 && m <= 0xEF) || m === 0xFE) return true; i += 2 + b.readUInt16BE(i + 2); } return false; };
    for (const pz of DATOS.puzzles) for (const f of [pz.foto, pz.par].filter(Boolean)) {
      for (const [ruta, s, n] of [[f.src, f.sha256, f.bytes], [f.min, f.min_sha256, f.min_bytes]]) {
        ficheros.add(path.basename(ruta));
        const abs = path.join(RAIZ, ruta);
        if (!fs.existsSync(abs)) { malos.push('falta ' + ruta); continue; }
        const b = fs.readFileSync(abs);
        if (sha(b) !== s || b.length !== n) malos.push('no casa ' + ruta);
        if (!new RegExp('\\.' + s.slice(0, 8) + '\\.jpg$').test(ruta)) malos.push('sin la huella en el nombre ' + ruta);
        if (tieneMeta(b)) sinMeta.push(ruta);
      }
      if (!ONCE(f.credito)) malos.push('credito sin los once idiomas ' + pz.id);
    }
    ok(!malos.length, 'cada foto y su miniatura: el fichero, su sha256, sus bytes y la huella en el nombre', malos);
    ok(!sinMeta.length, 'ninguna foto lleva metadatos (EXIF, XMP, ICC, comentarios)', sinMeta);
    const sobran = fs.readdirSync(path.join(RAIZ, 'juegos', 'fotos')).filter(f => !ficheros.has(f));
    ok(!sobran.length, 'en juegos/fotos/ no sobra nada', sobran);
    const zonas = new Map(DATOS.zonas.map(z => [z.id, z]));
    const mal2 = [];
    for (const pz of DATOS.puzzles) {
      if (!/^aa-[a-z0-9-]+$/.test(pz.id)) mal2.push('id ' + pz.id);
      if (!['hoy', 'aire', 'antigua'].includes(pz.tipo)) mal2.push('tipo ' + pz.id);
      if (pz.tipo !== 'hoy' && !pz.par) mal2.push('pareja sin la foto de hoy ' + pz.id);
      if (!DATOS.nombres[pz.ine]) mal2.push('municipio ' + pz.id);
      if (!zonas.has(pz.zona) || !zonas.get(pz.zona).puzzles.includes(pz.id)) mal2.push('zona ' + pz.id);
      if (!DATOS.historias[pz.h]) mal2.push('historia ' + pz.id);
      if (!ONCE(pz.pensar)) mal2.push('«Para pensar» ' + pz.id);
    }
    for (const z of DATOS.zonas) { if (!ONCE(z.n)) mal2.push('nombre de la zona ' + z.id); const b = z.puzzles.reduce((a, id) => { const q = DATOS.puzzles.find(x => x.id === id); return a + (q ? [q.foto, q.par].filter(Boolean).reduce((s, f) => s + f.bytes + f.min_bytes, 0) : 0); }, 0); if (b !== z.bytes) mal2.push('bytes de la zona ' + z.id); }
    ok(!mal2.length, 'cada puzzle con su tipo, su municipio, su zona (con lo que pesa), su historia y su «Para pensar»', mal2);
    const mal3 = [];
    for (const [id, h] of Object.entries(DATOS.historias)) {
      if (!['dato', 'hecho', 'leyenda'].includes(h.clase)) mal3.push('clase ' + id);
      if (!ONCE(h.t) || !h.p.length) mal3.push('titulo o partes ' + id);
      for (const q of h.p) { if (!ONCE(q.t)) mal3.push('parte ' + id); if (!q.f.length || q.f.some(i => !DATOS.fuentes[i])) mal3.push('fuentes ' + id); }
    }
    ok(!mal3.length, Object.keys(DATOS.historias).length + ' historias, cada una con su clase (dato, hecho o leyenda), sus partes y sus fuentes', mal3);
    ok(DATOS.fuentes.every(f => /^https:\/\/[^\s"'<>]+$/.test(f.u) && f.n.trim()), DATOS.fuentes.length + ' fuentes, todas con nombre y en https');
    const textos = [];
    (function recorrer(o, donde) {
      if (!o || typeof o !== 'object') return;
      if (LANGS.every(l => typeof o[l] === 'string')) { textos.push([donde, o]); return; }
      for (const k in o) recorrer(o[k], donde + '.' + k);
    })(DATOS, 'DATOS');
    const comillas = textos.filter(([, o]) => LANGS.some(l => o[l].includes('"'))).map(x => x[0]);
    ok(!comillas.length, textos.length + ' textos en los once idiomas, ninguno con comillas dobles ASCII', comillas.slice(0, 4));
    const espacio = textos.filter(([, o]) => ['zh', 'zht'].some(l => /[，。：；！？、）」』》（「『《]\s/.test(o[l]))).map(x => x[0]);
    ok(!espacio.length, 'en chino, ningun espacio detras de un signo', espacio.slice(0, 4));
    const mal4 = [];
    for (const s of DATOS.sitios) {
      if (!ONCE(s.n) || !(s.r > 0) || !s.pts.every(([la, lo]) => la > 27.9 && la < 28.7 && lo > -17 && lo < -16.1)) mal4.push('sitio ' + s.id);
      if (!DATOS.historias[s.h] || !DATOS.nombres[s.ine]) mal4.push('historia o municipio ' + s.id);
      if (s.pensar && (!ONCE(s.pensar) || /\b(foto|fotos|postal|postales)\b/i.test(s.pensar.es))) mal4.push('«Para pensar» ' + s.id);
    }
    for (const [ine, m] of Object.entries(DATOS.municipios)) {
      if (!DATOS.nombres[ine] || !DATOS.historias[m.h]) mal4.push('municipio ' + ine);
      if (m.pensar && (!ONCE(m.pensar) || /\b(foto|fotos|postal|postales)\b/i.test(m.pensar.es))) mal4.push('«Para pensar» ' + ine);
    }
    ok(!mal4.length, '«su foto»: ' + DATOS.sitios.length + ' sitios dentro de Tenerife y ' + Object.keys(DATOS.municipios).length + ' municipios con historia; su «Para pensar», si lo hay, no habla de otra foto', mal4);
    ok(Object.keys(DATOS.nombres).length === 31 && Object.values(DATOS.nombres).every(ONCE), 'los 31 municipios con su nombre en los once idiomas');
  }

  /* ── 2. el service worker ── */
  console.log('— el service worker');
  {
    const src = lee('sw.js');
    const core = (src.match(/const CORE = \[([\s\S]*?)\];/) || [, ''])[1].replace(/\/\*[\s\S]*?\*\//g, '');
    ok(core.includes("'./modulos/juegos.js'") && core.includes("'./modulos/juego-puzzle.js'"), 'los dos modulos de los Juegos, en el precache (CORE)');
    ok(!/juegos\/fotos/.test(core), 'las fotos no van en el precache: se guardan al usarlas');
    ok(/endsWith\('\/modulos\/juegos\.js'\)/.test(src) && /endsWith\('\/modulos\/juego-puzzle\.js'\)/.test(src), 'los dos modulos, «red primero», como los demas');
    const F = 'http://127.0.0.1:' + PUERTO + '/' + DATOS.puzzles[0].foto.src;
    let red = true, pedidas = 0;
    /* como la de verdad: del propio origen (type 'basic'), que es lo que el service worker guarda */
    const sw = cargarSW(async () => { if (!red) throw new Error('sin red'); pedidas++; const r = new Response('foto', { status: 200, headers: { 'content-type': 'image/jpeg' } }); Object.defineProperty(r, 'type', { value: 'basic' }); return r; });
    const r1 = await pedirSW(sw, F);
    ok(r1 && r1.status === 200, 'con red, una foto del juego se sirve de la red');
    const fotos = await sw.cachesFalso.open('tgo-juegos-fotos');
    ok(!!(await fotos.match(F)), 'y se guarda en su propio cache (tgo-juegos-fotos)');
    let enApp = false; for (const [n, c] of sw.cachesFalso.c) if (n !== 'tgo-juegos-fotos' && await c.match(F)) enApp = true;
    ok(!enApp, 'y no en el de la app');
    red = false;
    const r2 = await pedirSW(sw, F);
    ok(r2 && r2.status === 200 && pedidas === 1, 'sin red, sale de su cache (y con red tampoco se vuelve a pedir: el nombre lleva la huella)');
    const r3 = await pedirSW(sw, 'http://127.0.0.1:' + PUERTO + '/juegos/fotos/otra.0000beef.jpg');
    ok(r3 && r3.type === 'error', 'sin red, una foto nunca vista falla limpia');
    await sw.cachesFalso.open('tgo-v5-viejo');
    const esperas = [];
    for (const f of sw.manejadores.activate) f({ waitUntil: q => esperas.push(q) });
    await Promise.all(esperas);
    const ks = await sw.cachesFalso.keys();
    ok(ks.includes('tgo-juegos-fotos') && !ks.includes('tgo-v5-viejo'), 'una version nueva de la app no borra las fotos de los juegos', ks);
  }

  /* ── 3. los enganches ── */
  console.log('— los enganches');
  {
    const idx = lee('index.html');
    ok((idx.match(/CARGA-PEREZOSA:\s*modulos\/juegos\.js/g) || []).length === 1, 'index.html declara CARGA-PEREZOSA: modulos/juegos.js, una vez');
    ok(/CARGA-PEREZOSA:\s*modulos\/juego-puzzle\.js/.test(CODIGO_SALON), 'y modulos/juegos.js, el puzzle (tools/fuente.js los pega al fuente)');
    const fila = k => { const m = idx.match(new RegExp('"' + k + '": (\\{[^\\n]*?\\})(,|\\n)')); try { return m && JSON.parse(m[1]); } catch (e) { return null; } };
    ok(ONCE(fila('juegosTitulo')) && ONCE(fila('juegosTarjeta')), 'los textos de la tarjeta (UI_TX juegosTitulo y juegosTarjeta), en los once idiomas');
    ok(/id="juegos-panel"[^>]*hidden/.test(idx) && /z-index: 8970/.test(idx), 'el panel, escondido, entre el «Pase» (8960) y «Antes de salir» (9650)');
    const per = lee('modulos/perfil.js');
    const iP = per.indexOf('id="tgp-pase"'), iJ = per.indexOf('id="tgp-juegos"'), iA = per.indexOf('id="tgp-avatares"');
    ok(iP > 0 && iJ > iP && iA > iJ, 'la tarjeta «Juegos», en «Viaje», detras del «Pase» y delante de los avatares');
    ok(/fichaEncima[\s\S]{0,700}juegos-panel/.test(per), 'el pasaporte sabe que los Juegos van encima (fichaEncima: su Escape y su «atras» no lo cierran)');
    ok(/\['#tgp-juegos-lema', 'tx', 'juegosTarjeta'\]/.test(per), 'la tarjeta se traduce con la app');
    const app = lee('tools/app_preparar.js');
    const m = app.match(/\['juegos\/fotos', f => (\/.+?\/)\.test\(f\)\]/);
    const re = m ? new Function('return ' + m[1])() : null;
    ok(re && fs.readdirSync(path.join(RAIZ, 'juegos', 'fotos')).every(f => re.test(f)), 'la app de las tiendas lleva todas las fotos (tools/app_preparar.js: dentro no hay service worker)');
    const aud = lee('tools/auditar.sh');
    ok(/probar_juegos\.js/.test(aud) && /modulos\/juegos\.js modulos\/juego-puzzle\.js/.test(aud) && /juegos_construir\.py --comprobar/.test(aud), 'tools/auditar.sh pasa este control, el de los datos y la sintaxis de los dos modulos');
    /* la politica de privacidad: la camara y lo que se guarda */
    const T = new Function(CODIGO_PUZZLE.split('\n/* ---------- lo de fuera')[0].replace('const PUZZLE_TX = ', 'return ').replace(/;\s*$/, ''))();
    const malPriv = [];
    for (const l of LANGS) {
      const d = JSON.parse(lee('idiomas/privacidad/' + l + '.json'));
      if (!d.ppDatosCamaraTxt.includes(T.titulo[l]) || !d.ppDatosCamaraTxt.includes('📸') || !/GPS/i.test(d.ppDatosCamaraTxt)) malPriv.push(l + ' camara');
      if (!d.ppDatosPrefTxt.includes(JUEGO_PRIV[l]) || !d.ppDatosPrefTxt.includes('.ics')) malPriv.push(l + ' preferencias');
    }
    ok(!malPriv.length, 'la politica, en los once idiomas: la camara (y el GPS de la foto) de «Antes y ahora», y lo que guardan los Juegos', malPriv);
    /* el codigo */
    const sinComentarios = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/[^\n]*/g, '$1');
    const peligro = [CODIGO_PUZZLE, CODIGO_SALON].map(sinComentarios).join('\n').match(/\.(innerHTML|outerHTML)\s*=|insertAdjacentHTML|document\.write|\beval\(|new Function/g);
    ok(!peligro, 'sin innerHTML, insertAdjacentHTML, document.write, eval ni new Function', peligro);
    const urls = ([CODIGO_PUZZLE, CODIGO_SALON].map(sinComentarios).join('\n').match(/https?:\/\/[^\s'"`)]+/g) || []).filter(u => u !== 'http://www.w3.org/2000/svg');
    ok(!urls.length, 'sin direcciones de fuera en el codigo (las fuentes van en los datos y se abren al tocarlas; el espacio de nombres del SVG no es una peticion)', urls);
    const claves = [...new Set(([CODIGO_PUZZLE, CODIGO_SALON].join('\n').match(/localStorage\.(?:getItem|setItem|removeItem)\(([^,)]+)/g) || []))];
    ok(claves.length && claves.every(c => /\(CLAVE$/.test(c)) && /var CLAVE = 'tenerife\.juegos'/.test(CODIGO_SALON), 'lo guardado, solo en tenerife.juegos', claves);
  }

  /* ── 4. en Chromium ── */
  const b = await chromium.launch();
  const errAll = [];
  /* lo de fuera que pediria el juego (la app pide sus teselas, el tiempo y la nube, y aqui se cortan; eso no es del juego) */
  const juegoFuera = u => /juegos|bvpb|cnig|ign\.es|bne\.es|fototeca|europeana|wikimedia|fotosantiguascanarias/i.test(u);

  console.log('— en castellano, todo lo que se toca');
  {
    const { ctx, p, errores } = await abrirApp(b, 'es');
    await abrirPasaporte(p);
    const orden = await p.evaluate(() => [...document.querySelectorAll('#tgp-p-viaje > section')].map(s => s.id));
    ok(orden[0] === 'tgp-pase' && orden[1] === 'tgp-juegos', 'la tarjeta «Juegos», la segunda de «Viaje», detras del «Pase»', orden);
    ok(await texto(p, '#tgp-juegos-h') === 'Juegos' && /^«Antes y ahora»/.test(await texto(p, '#tgp-juegos-lema')), 'con su titulo y su lema');
    const len0 = (await estado(p)).len;
    const fuera0 = p.fuera.length;
    await abrirSalon(p);
    let e = await estado(p);
    ok(e.abierto && e.salon && e.perfil && e.st && e.st.tgJuegos === 1 && e.st.tgPerfil === 1, 'abre el salon encima del pasaporte, con su entrada en el historial', e.st);
    const salon = await p.evaluate(() => ({ lead: document.querySelector('.juegos-lead').textContent, h: document.querySelector('.juegos-juego-txt h3').textContent,
      prog: document.querySelector('.juegos-prog').textContent, logros: [...document.querySelectorAll('.juegos-logro')].map(x => [x.classList.contains('si'), x.querySelector('b').textContent]),
      son: document.getElementById('juegos-sonido').getAttribute('aria-checked'), modos: [...document.querySelectorAll('.juegos-seg button')].map(x => x.getAttribute('aria-pressed')),
      descargas: [...document.querySelectorAll('button[data-zona]')].map(x => x.textContent), nota: [...document.querySelectorAll('.juegos-nota')].map(x => x.textContent) }));
    ok(salon.h === 'Antes y ahora' && /^0 de 3 fotos con historia · 0 de 31 municipios hechos$/.test(salon.prog), 'el juego, con lo hecho: ' + salon.prog);
    ok(salon.logros.length === 4 && salon.logros.every(x => !x[0]) && salon.logros[1][1] === 'Los Cristianos, completo', 'lo conseguido: cuatro, ninguno todavia (el primer puzzle, Los Cristianos entero, 48 piezas, su foto)', salon.logros);
    ok(salon.son === 'true' && salon.modos.join() === 'false,false,true', 'de entrada, con sonido y los colores del movil');
    ok(salon.descargas.length === 1 && /^Descargar Los Cristianos \(1,6\s?MB\)$/.test(salon.descargas[0]), '«Jugar sin conexión»: cada zona con lo que pesa', salon.descargas);
    ok(salon.nota.some(t => /solo en este móvil/.test(t)), 'y que lo jugado se queda en el movil');
    await jugar(p);
    e = await estado(p);
    ok(e.vista === 'inicio' && e.st.tgJuegos === 2, '«Jugar»: el inicio del juego, otra entrada en el historial', e.st);
    const ini = await p.evaluate(() => ({ cifra: document.getElementById('tgj-cifra').textContent, fotos: [...document.querySelectorAll('.tgj .tarjeta[data-id]')].map(x => x.dataset.id),
      pronto: !!document.querySelector('.tgj .tarjeta.pronto'), piezas: document.getElementById('tgj-pi12').checked, h1: document.activeElement && document.activeElement.id }));
    ok(ini.cifra === '0 de 3 fotos con historia' && ini.fotos.join() === 'aa-los-cristianos-playa-hoy,aa-los-cristianos-bahia-hoy,aa-los-cristianos-cardones-hoy', 'las tres fotos de Los Cristianos, en su orden (la playa, la bahia, los cardones)', ini);
    ok(ini.pronto, 'y, mientras no haya parejas aereas, «Los 31 municipios, desde el aire», pronto');
    ok(ini.piezas && ini.h1 === 'tgj-t-inicio', '12 piezas de entrada; el foco, en el titulo');
    await tocarFoto(p, 'aa-los-cristianos-playa-hoy');
    e = await estado(p);
    ok(e.vista === 'puzzle' && e.st.tgJuegos === 3 && e.st.v === 'puzzle', 'una foto: el puzzle, otra entrada', e.st);
    let pz = await p.evaluate(() => { const P = TG_PUZZLE._prueba.PZ; return { N: P.N, huecos: document.querySelectorAll('#tgj-bandeja .hueco').length, cuenta: document.getElementById('tgj-pz-cuenta').textContent, lugar: document.getElementById('tgj-pz-lugar').textContent, cinta: document.getElementById('tgj-cinta-t').textContent }; });
    ok(pz.N === 12 && pz.huecos === 12 && pz.cuenta === '0 de 12 · Arona' && pz.lugar === 'Los Cristianos', 'doce piezas en la bandeja; «Los Cristianos», «0 de 12 · Arona»', pz);
    ok(pz.cinta.startsWith('Hecho histórico' + 'Por qué se llama Los Cristianos'), 'la cinta, con la clase y el titulo de la historia antes de empezar', pz.cinta);
    const clases = await p.evaluate(() => [...document.querySelectorAll('.tgj .tarjeta[data-id]')].map(x => [x.dataset.id, (x.querySelector('.clase') || {}).textContent]));
    ok(clases.every(([id, c]) => c === { dato: 'Dato curioso', hecho: 'Hecho histórico', leyenda: 'Leyenda' }[DATOS.historias[DATOS.puzzles.find(q => q.id === id).h].clase]), 'cada tarjeta, con la clase de su historia (una leyenda no se lee como un hecho)', clases);
    /* una pieza: tocarla en la bandeja y tocar su sitio */
    const pieza = await p.evaluate(() => { const P = TG_PUZZLE._prueba.PZ; const z = P.piezas.find(x => x.estado === 'bandeja'); z.slot.scrollIntoView({ inline: 'center' }); const r = z.slot.getBoundingClientRect(), t = document.getElementById('tgj-tablero').getBoundingClientRect();
      return { i: z.i, x: r.left + r.width / 2, y: r.top + r.height / 2, tx: t.left + (z.c + 0.5) * P.s, ty: t.top + (z.r + 0.5) * P.s, mx: t.left + (((z.c + 1) % P.C) + 0.5) * P.s, my: t.top + (z.r + 0.5) * P.s }; });
    await p.waitForTimeout(300);
    const pieza2 = await p.evaluate(i => { const z = TG_PUZZLE._prueba.PZ.piezas[i], r = z.slot.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, pieza.i);
    await p.touchscreen.tap(pieza2.x, pieza2.y); await p.waitForTimeout(250);
    ok(await p.evaluate(i => TG_PUZZLE._prueba.PZ.sel === TG_PUZZLE._prueba.PZ.piezas[i], pieza.i) && /toque su sitio/i.test(await texto(p, '#tgj-ayuda')), 'tocar una pieza la elige, y la ayuda dice que se toque su sitio');
    await p.touchscreen.tap(pieza.mx, pieza.my); await p.waitForTimeout(300);
    ok(await p.evaluate(i => TG_PUZZLE._prueba.PZ.piezas[i].estado, pieza.i) === 'bandeja' && /no es su sitio|ese no/i.test(await texto(p, '#tgj-ayuda')), 'en un sitio que no es el suyo, no se pone y lo dice', await texto(p, '#tgj-ayuda'));
    await p.touchscreen.tap(pieza.tx, pieza.ty); await p.waitForTimeout(400);
    ok(await p.evaluate(i => TG_PUZZLE._prueba.PZ.piezas[i].estado, pieza.i) === 'puesta' && await texto(p, '#tgj-pz-cuenta') === '1 de 12 · Arona', 'en su sitio, se pone: «1 de 12»');
    /* otra, arrastrada desde la bandeja hasta su sitio */
    const arr = await p.evaluate(() => { const P = TG_PUZZLE._prueba.PZ; const z = P.piezas.find(x => x.estado === 'bandeja'); z.slot.scrollIntoView({ inline: 'center' }); return z.i; });
    await p.waitForTimeout(300);
    const g = await p.evaluate(i => { const P = TG_PUZZLE._prueba.PZ, z = P.piezas[i], r = z.slot.getBoundingClientRect(), sr = document.getElementById('tgj-p-puzzle').getBoundingClientRect();
      const tx = P.ox + P.bx + z.c * P.s - P.m, ty = P.oy + P.by + z.r * P.s - P.m; return { x: r.left + r.width / 2, y: r.top + r.height / 2, cx: tx + sr.left + P.P / 2, cy: ty + sr.top + P.P / 2 + 34 }; }, arr);
    await p.mouse.move(g.x, g.y); await p.mouse.down(); await p.mouse.move(g.x, g.y - 40, { steps: 4 }); await p.mouse.move(g.cx, g.cy, { steps: 12 }); await p.mouse.up();
    await p.waitForTimeout(400);
    ok(await p.evaluate(i => TG_PUZZLE._prueba.PZ.piezas[i].estado, arr) === 'puesta', 'una pieza arrastrada desde la bandeja hasta su sitio, se pone');
    await resolver(p, 6); await p.waitForTimeout(300);
    pz = await p.evaluate(() => ({ n: document.getElementById('tgj-cinta-n').textContent, t: document.getElementById('tgj-cinta-t').textContent, h: TG_PUZZLE._prueba.DATOS.historias['h-nombre-los-cristianos'].p[1].t.es }));
    ok(pz.n === '2/4' && pz.t === pz.h, 'con la mitad puesta, la cinta va por la segunda parte de cuatro', pz);
    await p.tap('#tgj-cinta'); await p.waitForTimeout(300);
    ok(await visible(p, '#tgj-velo-cinta') && (await p.evaluate(() => document.querySelectorAll('#tgj-vc-partes p:not(.clase)').length)) === 3 && await texto(p, '#tgj-vc-partes .clase') === 'Hecho histórico', 'tocar la cinta abre lo que va de historia, con su clase (dos partes y «quedan dos»)');
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    e = await estado(p);
    ok(!await visible(p, '#tgj-velo-cinta') && e.vista === 'puzzle' && e.abierto, 'Escape cierra solo la hoja de la historia');
    await resolver(p); await p.waitForSelector('#tgj-hecho:not([hidden])', { timeout: 6000 }); await p.waitForTimeout(300);
    ok(/^12 piezas, en \d+ s\.$/.test(await texto(p, '#tgj-hecho-t')) && await texto(p, '#tgj-b-tras-hecho') === 'Leer la historia', '«¡Hecho!», con las piezas y el tiempo, y «Leer la historia»', await texto(p, '#tgj-hecho-t'));
    let gd = await guardado(p);
    ok(gd && gd.v === 1 && gd.aa.hechos.length === 1 && gd.aa.hechos[0].p === 'aa-los-cristianos-playa-hoy' && gd.aa.hechos[0].ine === '38006' && gd.aa.hechos[0].nucleo === 'los-cristianos' && gd.aa.hechos[0].piezas === 12 && /^\d{4}-\d\d-\d\d$/.test(gd.aa.hechos[0].fecha), 'se guarda en el movil: cual, el municipio, el sitio, las piezas, el tiempo y el dia', gd && gd.aa);
    await leerHistoria(p);
    const H = await p.evaluate(() => TG_PUZZLE._prueba.DATOS.historias['h-nombre-los-cristianos']);
    const P0 = DATOS.puzzles.find(x => x.id === 'aa-los-cristianos-playa-hoy');
    const fin = await p.evaluate(() => ({ sitio: document.getElementById('tgj-fin-sitio').textContent, clase: document.getElementById('tgj-fin-clase').textContent, titulo: document.getElementById('tgj-fin-titulo').textContent,
      partes: [...document.querySelectorAll('#tgj-fin-historia p')].map(x => x.textContent), pensar: document.getElementById('tgj-fin-pensar').hidden ? null : document.getElementById('tgj-fin-pensar-t').textContent,
      enlaces: [...document.querySelectorAll('#tgj-fin-fuentes a')].map(a => [a.href, a.target, a.rel]), credito: document.getElementById('tgj-fin-credito').textContent,
      cont: document.getElementById('tgj-fin-contador').textContent, sig: document.getElementById('tgj-b-siguiente').hidden ? null : document.getElementById('tgj-b-siguiente').textContent, asa: !document.getElementById('tgj-asa').hidden }));
    ok(fin.sitio === 'Los Cristianos · Arona' && fin.titulo === H.t.es && fin.partes.join('|') === H.p.map(x => x.t.es).join('|'), 'la historia entera, con su sitio y su titulo');
    ok(fin.clase === { dato: 'Dato curioso', hecho: 'Hecho histórico', leyenda: 'Leyenda' }[H.clase], 'con su clase: «' + fin.clase + '»');
    ok(fin.pensar === P0.pensar.es, '«Para pensar», el de esta foto', fin.pensar);
    ok(fin.enlaces.length > 0 && fin.enlaces.every(([h, t, r]) => /^https:\/\//.test(h) && t === '_blank' && /noopener/.test(r) && /noreferrer/.test(r)), 'sus fuentes, enlaces https que se abren aparte (noopener)', fin.enlaces);
    ok(fin.credito === P0.foto.credito.es && !fin.asa, 'el credito de la foto; sin cortina (es una foto de hoy, sin pareja)', fin.credito);
    ok(/1 de 3 fotos con historia/.test(fin.cont) && fin.sig === 'Siguiente: ' + DATOS.historias[DATOS.puzzles[1].h].t.es, 'lo hecho y «Siguiente», la foto que queda de la misma zona', fin);
    const len1 = (await estado(p)).len;
    await p.tap('#tgj-b-siguiente');
    await p.waitForFunction(() => { const P = TG_PUZZLE._prueba.PZ; return P && P.foto && P.foto.id === 'aa-los-cristianos-bahia-hoy' && P.s > 0; }, null, { timeout: 8000 });
    e = await estado(p);
    ok(e.vista === 'puzzle' && e.len === len1 && e.st.tgJuegos === 3, '«Siguiente»: el puzzle de la bahia, sin apilar otra entrada en el historial', e);
    await atras(p);
    e = await estado(p);
    ok(e.vista === 'inicio' && e.st.tgJuegos === 2 && await texto(p, '#tgj-cifra') === '1 de 3 fotos con historia', '«atras»: al inicio del juego, con la foto hecha', e);
    ok(await p.evaluate(() => !!document.querySelector('.tgj .tarjeta[data-id="aa-los-cristianos-playa-hoy"] .hecha')), 'y su tarjeta, marcada');
    await atras(p);
    e = await estado(p);
    ok(e.salon && e.st.tgJuegos === 1, '«atras»: al salon', e);
    const lg = await p.evaluate(() => [...document.querySelectorAll('.juegos-logro')].map(x => x.classList.contains('si')));
    ok(lg[0] && !lg[1] && !lg[2] && !lg[3], 'lo conseguido: el primer puzzle', lg);
    ok(/1 de 3 fotos con historia · 1 de 31 municipios hechos/.test(await texto(p, '.juegos-prog')), 'y lo hecho, en la tarjeta del juego');
    await atras(p);
    e = await estado(p);
    ok(!e.abierto && e.perfil && e.st && e.st.tgPerfil === 1 && !e.st.tgJuegos, '«atras»: se cierran los Juegos y el pasaporte sigue abierto', e);
    /* dos toques seguidos en «volver»: un solo «atras» */
    await abrirSalon(p); await jugar(p);
    await p.evaluate(() => { const b = document.getElementById('tgj-b-volver-salon'); b.click(); b.click(); });
    await p.waitForTimeout(700);
    e = await estado(p);
    ok(e.abierto && e.salon && e.perfil, 'dos toques seguidos en «volver»: un solo «atras» (el salon, con el pasaporte debajo)', e);
    await p.keyboard.press('Escape'); await p.waitForTimeout(700);
    e = await estado(p);
    ok(!e.abierto && e.perfil, 'Escape en el salon: se cierran los Juegos, el pasaporte se queda', e);
    /* los ajustes */
    await abrirSalon(p);
    await p.tap('#juegos-sonido'); await p.waitForTimeout(150);
    await p.tap('.juegos-seg button[data-modo="noche"]'); await p.waitForTimeout(150);
    gd = await guardado(p);
    ok(gd.sonido === false && gd.modo === 'noche' && await p.evaluate(() => document.getElementById('juegos-sonido').getAttribute('aria-checked')) === 'false', 'el sonido y los colores, guardados al tocarlos');
    await jugar(p);
    ok(await p.evaluate(() => document.querySelector('.tgj').getAttribute('data-modo')) === 'noche', 'el juego, de noche');
    await p.tap('#tgj-pi24 + label'); await p.waitForTimeout(150);
    ok((await guardado(p)).piezas === 24, 'las piezas (24), guardadas');
    await tocarFoto(p, 'aa-los-cristianos-cardones-hoy');
    ok(await p.evaluate(() => TG_PUZZLE._prueba.PZ.N) === 24 && await p.evaluate(() => document.querySelectorAll('#tgj-bandeja .hueco').length) === 24, 'y el puzzle sale de 24');
    ok(await p.evaluate(() => document.getElementById('tgj-b-sonido').getAttribute('aria-pressed')) === 'false', 'sin sonido, tambien dentro del juego');
    await atras(p); await atras(p);
    await p.tap('.juegos-seg button[data-modo="auto"]'); await p.waitForTimeout(150);
    await p.emulateMedia({ colorScheme: 'dark' });
    await jugar(p);
    ok(await p.evaluate(() => document.querySelector('.tgj').getAttribute('data-modo')) === 'noche', '«Como el móvil», con el movil de noche: de noche');
    await p.emulateMedia({ colorScheme: 'light' }); await p.waitForTimeout(200);
    ok(await p.evaluate(() => document.querySelector('.tgj').getAttribute('data-modo')) === 'dia', 'y cambia con el movil, de dia');
    await atras(p);
    await p.tap('.juegos-seg button[data-modo="dia"]'); await p.tap('#juegos-sonido'); await p.waitForTimeout(150);
    /* «Borrar lo jugado»: con dos toques */
    await p.tap('#juegos-borrar'); await p.waitForTimeout(150);
    ok(await texto(p, '#juegos-borrar') === 'Toque otra vez para borrar' && (await guardado(p)).aa.hechos.length === 1, '«Borrar lo jugado»: el primer toque solo avisa');
    await p.tap('#juegos-borrar'); await p.waitForTimeout(300);
    gd = await guardado(p);
    ok(gd.aa.hechos.length === 0 && gd.piezas === 24 && await texto(p, '#juegos-borrar') === 'Borrado.' && /^0 de 3/.test(await texto(p, '.juegos-prog')), 'el segundo borra lo jugado (los ajustes se quedan)');
    /* una pareja, antigua y de hoy, con la cortina (los datos de una de mentira, con dos fotos de Jerome) */
    await p.evaluate(() => {
      const D = JSON.parse(JSON.stringify(TG_PUZZLE._prueba.DATOS));
      const a = D.puzzles[0], h = D.puzzles[1];
      const par = Object.assign({}, a, { id: 'aa-prueba-aire', tipo: 'aire', anio: 1964, par: h.foto, pie: undefined });
      D.puzzles.push(par); D.zonas[0].puzzles.push('aa-prueba-aire');
      TG_PUZZLE._prueba.datos(D);
    });
    await jugar(p);
    ok(!await p.evaluate(() => !!document.querySelector('.tgj .tarjeta.pronto')), 'con una pareja aerea, «pronto» ya no sale');
    ok(/Desde el aire, 1964 y hoy/.test(await texto(p, '.tgj .tarjeta[data-id="aa-prueba-aire"] .txt span')), 'su tarjeta: «Desde el aire, 1964 y hoy»');
    await p.tap('#tgj-pi12 + label'); await p.waitForTimeout(100);
    await tocarFoto(p, 'aa-prueba-aire'); await resolver(p); await leerHistoria(p); await p.waitForTimeout(3600);
    const cort = await p.evaluate(() => ({ asa: !document.getElementById('tgj-asa').hidden, antes: document.getElementById('tgj-pill-antes').textContent, x: +document.getElementById('tgj-asa').getAttribute('aria-valuenow'),
      cred: document.getElementById('tgj-fin-credito').textContent, desliza: document.getElementById('tgj-desliza').textContent }));
    ok(cort.asa && cort.antes === 'Antes' && cort.x > 30 && cort.x < 70 && cort.desliza, 'la pareja: la cortina entre la antigua y la de hoy, que se abre sola hasta la mitad', cort);
    ok(/^Antes: .+ · Hoy: .+$/.test(cort.cred), 'y el credito de las dos fotos', cort.cred);
    await p.focus('#tgj-asa'); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft');
    ok(+await p.evaluate(() => document.getElementById('tgj-asa').getAttribute('aria-valuenow')) === cort.x - 10, 'la cortina, tambien con el teclado');
    await p.evaluate(() => TG_JUEGOS.cerrar()); await p.waitForTimeout(700);
    ok(!errores.length, 'sin errores de pagina', errores.slice(0, 3));
    ok(!p.fuera.slice(fuera0).some(juegoFuera), 'nada de los Juegos se pide fuera de la app', p.fuera.slice(fuera0).filter(juegoFuera).slice(0, 3));
    errAll.push(...errores);
    await ctx.close();
  }

  console.log('— «su foto»');
  {
    const { ctx, p, errores } = await abrirApp(b, 'es');
    await abrirPasaporte(p); await abrirSalon(p); await jugar(p);
    await suFoto(p, FOTO.losCristianos);
    let e = await estado(p);
    let d = await p.evaluate(() => ({ sub: document.getElementById('tgj-donde-sub').textContent, nota: document.getElementById('tgj-donde-nota').textContent, sel: document.getElementById('tgj-sel-muni').value,
      chip: [...document.querySelectorAll('#tgj-nucleos .chip[aria-pressed="true"]')].map(x => x.textContent), op: document.querySelectorAll('#tgj-sel-muni option').length }));
    ok(e.vista === 'donde' && e.st.tgJuegos === 3 && e.st.v === 'donde', 'una foto: «¿Dónde se hizo?», otra entrada en el historial', e.st);
    ok(d.sub === 'Según el GPS de la foto: Los Cristianos (Arona).' && d.sel === '38006' && d.chip.join() === 'Los Cristianos', 'con el GPS de Los Cristianos: Los Cristianos (Arona), elegido', d);
    ok(d.op === 31 && /tiene historia/.test(d.nota), 'los 31 municipios en la lista; «este sitio tiene historia»');
    await p.tap('#tgj-b-empezar');
    await p.waitForFunction(() => { const P = TG_PUZZLE._prueba.PZ; return P && P.s > 0 && P.modo === 'propia'; }, null, { timeout: 8000 });
    e = await estado(p);
    ok(e.vista === 'puzzle' && e.st.v === 'puzzle', '«Empezar»: el puzzle con su foto, sin apilar otra entrada', e.st);
    ok((await texto(p, '#tgj-cinta-t')).includes('Por qué se llama Los Cristianos'), 'y la historia de Los Cristianos en la cinta');
    await resolver(p); await leerHistoria(p);
    const S = DATOS.sitios.find(s => s.id === 'los-cristianos');
    d = await p.evaluate(() => ({ pensar: document.getElementById('tgj-fin-pensar').hidden ? null : document.getElementById('tgj-fin-pensar-t').textContent, cred: document.getElementById('tgj-fin-credito').hidden, cont: document.getElementById('tgj-fin-contador').textContent }));
    ok(d.pensar === S.pensar.es && d.cred, 'al acabar, su «Para pensar» (el de «su foto») y ningun credito: la foto es suya', d);
    let gd = await guardado(p);
    ok(gd.aa.hechos.length === 1 && gd.aa.hechos[0].p === 'propia' && gd.aa.hechos[0].ine === '38006', 'se guarda como «propia», con el municipio; ni la foto ni el lugar exacto', gd.aa.hechos);
    ok(!JSON.stringify(gd).match(/28\.0|16\.7|data:|blob:/), 'en lo guardado no hay coordenadas ni imagenes');
    await atras(p);
    await suFoto(p, FOTO.teide);
    d = await p.evaluate(() => ({ sub: document.getElementById('tgj-donde-sub').textContent, h: TG_PUZZLE._prueba.historiaDeLugar(TG_PUZZLE._prueba.lugar) }));
    ok(d.sub === 'Según el GPS de la foto: El Teide (La Orotava).' && d.h && d.h.h === 'h-guayota', 'con el GPS del Teide: El Teide (La Orotava), con su leyenda (Guayota)', d);
    await atras(p);
    await suFoto(p, FOTO.madrid);
    d = await p.evaluate(() => ({ sub: document.getElementById('tgj-donde-sub').textContent, sel: document.getElementById('tgj-sel-muni').value }));
    ok(d.sub === 'Según su GPS, la foto no se hizo en Tenerife. Elija el sitio en el mapa o en la lista.' && d.sel === '38006', 'con el GPS de Madrid: dice que no es de Tenerife y propone Los Cristianos (Arona)', d);
    await atras(p);
    await suFoto(p, FOTO.sinGps);
    d = await p.evaluate(() => document.getElementById('tgj-donde-sub').textContent);
    ok(d === 'La foto no trae el sitio. Elíjalo en el mapa o en la lista.', 'sin GPS: lo dice y pide el sitio', d);
    await p.selectOption('#tgj-sel-muni', '38015'); await p.waitForTimeout(200);
    ok(await texto(p, '#tgj-elegido') === 'Elegido: Garachico', 'eligiendo Garachico en la lista', await texto(p, '#tgj-elegido'));
    await p.tap('#tgj-b-empezar');
    await p.waitForFunction(() => { const P = TG_PUZZLE._prueba.PZ; return P && P.s > 0 && P.modo === 'propia'; }, null, { timeout: 8000 });
    await resolver(p); await leerHistoria(p);
    d = await p.evaluate(() => ({ t: document.getElementById('tgj-fin-titulo').textContent, pensar: !document.getElementById('tgj-fin-pensar').hidden }));
    ok(d.t === DATOS.historias['h-garachico'].t.es && !d.pensar, 'Garachico: su historia, y sin «Para pensar» (el suyo habla de la foto aerea)', d);
    await atras(p);
    await suFoto(p, FOTO.sinGps);
    await p.selectOption('#tgj-sel-muni', '38038'); await p.waitForTimeout(200);
    await p.tap('#tgj-b-empezar');
    await p.waitForFunction(() => { const P = TG_PUZZLE._prueba.PZ; return P && P.s > 0 && P.modo === 'propia'; }, null, { timeout: 8000 });
    await resolver(p); await leerHistoria(p);
    ok(/plaza de España/.test(await texto(p, '#tgj-fin-pensar-t') || ''), 'Santa Cruz: el «Para pensar» de la foto antigua del castillo, que no habla de fotos');
    await atras(p);
    await p.setInputFiles('#tgj-f-fotos', { name: 'nota.txt', mimeType: 'text/plain', buffer: Buffer.from('no soy una foto') });
    await p.waitForTimeout(800);
    e = await estado(p);
    ok(e.vista === 'inicio' && /No se ha podido abrir esta foto/.test(await texto(p, '#tgj-aviso') || ''), 'un fichero que no es una foto: lo dice y no pasa nada mas', await texto(p, '#tgj-aviso'));
    ok(!errores.length, 'sin errores de pagina', errores.slice(0, 3));
    errAll.push(...errores);
    await ctx.close();
  }

  console.log('— lo guardado roto, el modulo que no llega y #juegos');
  {
    for (const [que, g] of [['no es JSON', '{roto'], ['de otra version', JSON.stringify({ v: 2, sonido: false, aa: { hechos: [{ p: 'aa-los-cristianos-playa-hoy', ine: '38006' }] } })],
      ['con campos malos', JSON.stringify({ v: 1, sonido: 'si', modo: 'fiesta', piezas: 13, pista: 1, aa: { hechos: [{ p: '<img src=x onerror=alert(1)>', ine: '38006' }, { p: 'aa-los-cristianos-playa-hoy', ine: '38006', nucleo: 'Los Cristianos!', piezas: 99, seg: -5, fecha: 'ayer' }, 'x', null] } })]]) {
      const { ctx, p, errores } = await abrirApp(b, 'es', { guardado: g });
      await abrirPasaporte(p); await abrirSalon(p);
      const E = await p.evaluate(() => TG_JUEGOS._prueba.E);
      const bien = E.v === 1 && E.sonido === true && E.modo === 'auto' && E.piezas === 12 && E.pista === true;
      const hechosB = que === 'con campos malos' ? (E.aa.hechos.length === 1 && E.aa.hechos[0].p === 'aa-los-cristianos-playa-hoy' && E.aa.hechos[0].nucleo === null && E.aa.hechos[0].piezas === 12 && E.aa.hechos[0].seg === 0 && E.aa.hechos[0].fecha === '') : E.aa.hechos.length === 0;
      ok(bien && hechosB && !errores.length, 'lo guardado ' + que + ': se lee campo a campo y lo malo se queda fuera', E);
      await ctx.close();
    }
    {
      const { ctx, p, errores } = await abrirApp(b, 'es', { cortar: /modulos\/juegos\.js/ });
      await abrirPasaporte(p);
      await p.tap('#tgp-juegos-abrir'); await p.waitForTimeout(1200);
      const t = await p.evaluate(() => ({ txt: document.getElementById('juegos-salon').textContent, panel: !document.getElementById('juegos-panel').hidden }));
      ok(t.panel && /No se pudo abrir/.test(t.txt) && /Reintentar/.test(t.txt), 'si el modulo no llega: lo dice y se puede reintentar', t);
      await p.unroute('**/*'); await p.route('**/*', r => /^http:\/\/127\.0\.0\.1/.test(r.request().url()) || /^(data|blob):/.test(r.request().url()) ? r.continue() : r.abort('internetdisconnected'));
      await p.tap('.juegos-estado button');
      await p.waitForFunction(() => window.TG_JUEGOS && TG_JUEGOS.abierto() && document.getElementById('juegos-jugar'), null, { timeout: 8000 }).catch(() => {});
      ok(await p.evaluate(() => !!(window.TG_JUEGOS && TG_JUEGOS.abierto() && document.getElementById('juegos-jugar'))), '«Reintentar», con red: el salon');
      ok(!errores.length, 'sin errores de pagina', errores.slice(0, 3));
      await ctx.close();
    }
    {
      const { ctx, p, errores } = await abrirApp(b, 'es', { cortar: /modulos\/juego-puzzle\.js/ });
      await abrirPasaporte(p);
      await p.tap('#tgp-juegos-abrir'); await p.waitForTimeout(1500);
      const t = await p.evaluate(() => document.getElementById('juegos-salon').textContent);
      ok(/No se pudo abrir/.test(t) && /Reintentar/.test(t), 'si el puzzle no llega: el salon lo dice y se puede reintentar', t);
      ok(!errores.length, 'sin errores de pagina', errores.slice(0, 3));
      await ctx.close();
    }
    {
      const { ctx, p, errores } = await abrirApp(b, 'es', { hash: '#juegos' });
      await p.waitForFunction(() => window.TG_JUEGOS && TG_JUEGOS.abierto() && document.getElementById('juegos-jugar'), null, { timeout: 10000 }).catch(() => {});
      let e = await estado(p);
      ok(e.abierto && e.salon && e.st && e.st.tgJuegos === 1 && !e.st.tgPerfil, '#juegos abre el salon (sin el pasaporte)', e);
      /* la bienvenida sale en cada arranque, encima (9000), como con #pase: se elige el idioma y debajo esta el salon */
      await bienvenida(p, 'es');
      e = await estado(p);
      ok(e.abierto && e.salon, 'y despues de la bienvenida, alli sigue', e);
      await p.tap('#juegos-atras'); await p.waitForTimeout(700);
      e = await estado(p);
      ok(!e.abierto, 'y su flecha lo cierra', e);
      ok(!errores.length, 'sin errores de pagina', errores.slice(0, 3));
      await ctx.close();
    }
  }

  console.log('— sin red, con el service worker');
  {
    const { ctx, p, errores } = await abrirApp(b, 'es', { sw: true });
    await p.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready);
    await p.waitForFunction(() => caches.keys().then(ks => Promise.all(ks.map(k => caches.open(k).then(c => c.keys())))).then(ls => ls.flat().some(r => /modulos\/juego-puzzle\.js$/.test(r.url))), null, { timeout: 30000 }).catch(() => {});
    ok(await p.evaluate(() => caches.keys().then(ks => Promise.all(ks.map(k => caches.open(k).then(c => c.keys())))).then(ls => { const u = ls.flat().map(r => r.url); return u.some(x => /modulos\/juegos\.js$/.test(x)) && u.some(x => /modulos\/juego-puzzle\.js$/.test(x)) && !u.some(x => /juegos\/fotos\//.test(x)); })),
      'al instalar la app, los dos modulos entran en el cache, y ninguna foto');
    await p.evaluate(() => caches.open('tgo-juegos-fotos').then(c => c.put('juegos/fotos/vieja.00000000.jpg', new Response('vieja'))));
    await abrirPasaporte(p); await abrirSalon(p); await p.waitForTimeout(600);
    ok(!await p.evaluate(() => caches.open('tgo-juegos-fotos').then(c => c.match('juegos/fotos/vieja.00000000.jpg')).then(Boolean)), 'una foto que ya no esta en los datos se va del cache');
    await p.tap('button[data-zona="los-cristianos"]');
    await p.waitForFunction(() => { const b = document.querySelector('button[data-zona="los-cristianos"]'); return b && b.classList.contains('listo'); }, null, { timeout: 15000 }).catch(() => {});
    ok(/ya se puede jugar sin conexión/.test(await texto(p, 'button[data-zona="los-cristianos"]')), '«Descargar Los Cristianos»: las fotos de la zona, listas para jugar sin conexion', await texto(p, 'button[data-zona="los-cristianos"]'));
    const n = await p.evaluate(() => caches.open('tgo-juegos-fotos').then(c => c.keys()).then(k => k.length));
    ok(n === 6, 'las seis (tres fotos y sus miniaturas), en su cache', n);
    await p.evaluate(() => TG_JUEGOS.cerrar()); await p.waitForTimeout(600);
    await ctx.setOffline(true);
    await p.reload({ waitUntil: 'load' }); await p.waitForTimeout(700); await bienvenida(p, 'es');
    await p.evaluate(() => abrirJuegos());
    await p.waitForFunction(() => window.TG_JUEGOS && TG_JUEGOS.abierto() && document.getElementById('juegos-jugar'), null, { timeout: 10000 }).catch(() => {});
    ok(await p.evaluate(() => !!(window.TG_JUEGOS && TG_JUEGOS.abierto() && document.getElementById('juegos-jugar'))), 'sin red, el salon abre de la cache');
    // El salón mira la caché después de pintarse (es asíncrono): con la máquina cargada, el texto llega un poco después.
    await p.waitForFunction(() => { const b = document.querySelector('button[data-zona="los-cristianos"]'); return b && b.classList.contains('listo'); }, null, { timeout: 15000 }).catch(() => {});
    ok(/ya se puede jugar sin conexión/.test(await texto(p, 'button[data-zona="los-cristianos"]') || ''), 'y sabe que la zona ya esta descargada', await texto(p, 'button[data-zona="los-cristianos"]'));
    await jugar(p); await tocarFoto(p, 'aa-los-cristianos-cardones-hoy');
    ok(await p.evaluate(() => TG_PUZZLE._prueba.PZ.fuente.width > 100), 'y se juega con la foto de la cache');
    await resolver(p); await leerHistoria(p);
    ok(await visible(p, '#tgj-fin-historia p'), 'hasta la historia');
    ok(!errores.length, 'sin errores de pagina', errores.slice(0, 3));
    await ctx.close();
  }

  console.log('— en los once idiomas, a cuatro anchos' + (CAPTURAS ? ' (capturas en ' + path.relative(process.cwd(), CAPTURAS) + ')' : ''));
  for (const L of (RAPIDO ? ['es', 'bg', 'zh'] : LANGS)) {
    const { ctx, p, errores } = await abrirApp(b, L, { ancho: 402, reducido: true, dpr: 1 });
    const tablas = await p.evaluate(() => TG_JUEGOS_CARGAR().then(() => new Promise(r => { const s = document.createElement('script'); s.src = './modulos/juego-puzzle.js'; s.onload = () => r(); document.head.appendChild(s); }))
      .then(() => [TG_JUEGOS.textos, TG_PUZZLE.textos]));
    if (L === 'es') {
      const malT = [];
      for (const T of tablas) for (const k in T) {
        const marcas = s => (s.match(/\{[a-z]+\}/g) || []).sort().join();
        for (const l of LANGS) { const v = T[k][l]; if (typeof v !== 'string' || !v.trim()) malT.push(k + '/' + l + ' vacio'); else if (marcas(v) !== marcas(T[k].es)) malT.push(k + '/' + l + ' marcas'); else if (l !== 'es' && v === T[k].es && !IGUALES(k, l)) malT.push(k + '/' + l + ' igual'); else if (v.includes('"')) malT.push(k + '/' + l + ' comillas'); else if ((l === 'zh' || l === 'zht') && /[，。：；！？、）」』》（「『《]\s/.test(v)) malT.push(k + '/' + l + ' espacio tras un signo'); }
      }
      ok(!malT.length, 'los textos del salon y del juego (' + (Object.keys(tablas[0]).length + Object.keys(tablas[1]).length) + '), en los once idiomas, con las mismas {marcas}, ninguno igual al castellano salvo las unidades y, en chino, sin espacio tras un signo', malT.slice(0, 6));
    }
    const trozos = L === 'es' ? [] : trozosCastellano(tablas, L);
    const castellano = async sel => trozos.length ? p.evaluate(([s, tz]) => { const e = document.querySelector(s); const t = e ? e.innerText : ''; return tz.filter(x => t.includes(x)); }, [sel, trozos]) : [];
    const mal = [];
    for (const w of Object.keys(ANCHOS).map(Number)) {
      await p.setViewportSize({ width: w, height: ANCHOS[w] }); await p.waitForTimeout(250);
      const cap = async nombre => { if (!CAPTURAS) return; const dir = path.join(CAPTURAS, L); fs.mkdirSync(dir, { recursive: true }); await p.screenshot({ path: path.join(dir, w + '-' + nombre + '.jpg'), type: 'jpeg', quality: 62 }); };
      const mira = async (sel, que) => {
        const d = await p.evaluate(DESBORDE, sel); if (d.length) mal.push(w + ' ' + que + ': ' + d.join('; '));
        const c = await castellano(sel); if (c.length) mal.push(w + ' ' + que + ' en castellano: ' + c.slice(0, 2).join(' | '));
        if ((L === 'zh' || L === 'zht') && await p.evaluate(s => /[，。：；！？、）」』》（「『《] /.test((document.querySelector(s) || {}).innerText || ''), sel)) mal.push(w + ' ' + que + ': un espacio detras de un signo chino');
      };
      await abrirPasaporte(p);
      await p.evaluate(() => document.getElementById('tgp-juegos').scrollIntoView({ block: 'center' })); await p.waitForTimeout(200);
      await mira('#tgp-juegos', 'la tarjeta');
      if (L !== 'es' && /«Antes y ahora»: forme/.test(await texto(p, '#tgp-juegos-lema'))) mal.push(w + ' la tarjeta en castellano');
      await cap('1-tarjeta');
      await abrirSalon(p); await mira('#juegos-panel', 'el salon'); await cap('2-salon');
      await jugar(p); await mira('#tgj-raiz', 'el inicio'); await cap('3-inicio');
      await p.evaluate(() => document.getElementById('tgj-zonas').scrollIntoView()); await p.waitForTimeout(150); await cap('4-inicio-fotos');
      await tocarFoto(p, 'aa-los-cristianos-bahia-hoy'); await resolver(p, 5); await p.waitForTimeout(400);
      await mira('#tgj-raiz', 'el puzzle'); await cap('5-puzzle');
      await resolver(p); await p.waitForSelector('#tgj-hecho:not([hidden])', { timeout: 6000 }); await p.waitForTimeout(250);
      await mira('#tgj-raiz', '«¡Hecho!»'); await cap('6-hecho');
      await p.tap('#tgj-b-tras-hecho'); await p.waitForSelector('#tgj-p-final:not([hidden])', { timeout: 8000 }); await p.waitForTimeout(400);
      await mira('#tgj-raiz', 'la historia'); await cap('7-historia');
      await p.evaluate(() => document.getElementById('tgj-fin-pensar').scrollIntoView({ block: 'center' })); await p.waitForTimeout(150); await cap('8-para-pensar');
      await atras(p);
      await suFoto(p, FOTO.losCristianos);
      if (await visible(p, '#tgj-p-donde')) { await mira('#tgj-raiz', '«¿Dónde?»'); await cap('9-su-foto'); } else mal.push(w + ' «su foto» no abre');
      await p.evaluate(() => TG_JUEGOS.cerrar()); await p.waitForTimeout(600);
    }
    ok(!mal.length, L + ': la tarjeta, el salon, el inicio, el puzzle, «¡Hecho!», la historia y «su foto», a 320, 360, 375 y 402 px: nada se sale ni se corta' + (L === 'es' ? '' : ', y nada en castellano'), mal.slice(0, 5));
    ok(!errores.length, L + ': sin errores de pagina', errores.slice(0, 3));
    ok(!p.fuera.some(juegoFuera), L + ': nada de los Juegos se pide fuera de la app', p.fuera.filter(juegoFuera).slice(0, 3));
    await ctx.close();
  }

  await b.close();
  console.log('\n' + (hechos - fallos) + '/' + hechos + ' controles bien' + (fallos ? '; ' + fallos + ' MAL' : ''));
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
