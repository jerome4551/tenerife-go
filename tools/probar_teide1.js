#!/usr/bin/env node
/* La historia de Teide 1, en el panel del cielo de hoy (nota 161, 25-12-2026).
 *
 * La primera enana marron confirmada se descubrio con imagenes tomadas desde Izaña, y esta en las Pleyades. Lo que no puede
 * fallar es lo que se afirma: que las Pleyades se ven y Teide 1 no; donde esta; las cifras; y que acertar una pregunta no apunta
 * que alguien haya mirado al cielo.
 *
 *   1. las cifras: el sitio y el brillo del articulo, y lo que se deduce de ellos (la constelacion, cuantas veces mas debil, la
 *      temperatura comparada con la del Sol); en los once idiomas el texto lleva las mismas;
 *   2. plegada no pide nada a la red; abierta, solo la foto, del mismo sitio que las de los lugares, con su autor y su licencia; si
 *      no llega o no hay conexion, no queda hueco, y se intenta de nuevo al volver a abrir;
 *   3. la carta: cada estrella y la cruz, donde salen de una proyeccion hecha aqui aparte; las seis con nombre, y dentro del dibujo;
 *   4. la pregunta: al fallar no se apunta nada y se puede repetir; al acertar, la historia, y no la observacion;
 *   5. lo que se apunta: una vez, con el dia de Canarias y nada mas; sigue al recargar; se quita, preguntando antes; lo guardado que
 *      no vale no se cree; y si el movil no deja guardar, se dice;
 *   6. desde el catalogo, la ficha de las Pleyades y «Apunte al cielo»;
 *   7. en los once idiomas, a 320 px: nada se sale, ninguna letra baja de 11 px y ningun texto queda sin rellenar;
 *   8. nada dice que el IAC colabore con la app, y la politica de privacidad cuenta lo que se guarda.
 *
 *     node tools/probar_teide1.js PUERTO            (con la app servida en ese puerto, como en tools/auditar.sh) */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const fs = require('fs'), path = require('path');
const RAIZ = path.dirname(__dirname), PUERTO = process.argv[2] || '8766', APP = 'http://127.0.0.1:' + PUERTO + '/index.html';
const D = JSON.parse(fs.readFileSync(path.join(RAIZ, 'datos/cielo.json'), 'utf8')), CODIGO = fs.readFileSync(path.join(RAIZ, 'modulos/cielo.js'), 'utf8');
const NOCHE = '2026-12-25', CLAVE = 'tgo_cielo_mio_v1';
/* un PNG de un punto: aqui no hay red, y lo que se mira es como se porta la app cuando la foto llega */
const PUNTO = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
let bien = 0, malos = 0;
const ok = (c, txt, det) => {
  if (c) { bien++; console.log('  OK  ' + txt); }
  else { malos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + (typeof det === 'string' ? det : JSON.stringify(det)).slice(0, 700) : '')); }
};

async function abrir(b, opc) {
  opc = opc || {};
  const ctx = await b.newContext({ viewport: { width: opc.ancho || 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const red = { fotos: [], foto: opc.foto === undefined ? true : opc.foto };
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => {
    const u = r.request().url();
    if (!/Teide_1/.test(u)) return r.abort();
    red.fotos.push(u);
    return red.foto ? r.fulfill({ status: 200, contentType: 'image/png', body: PUNTO }) : r.abort();
  });
  const p = await ctx.newPage(); p.red = red; p.errores = [];
  p.on('pageerror', e => p.errores.push(String(e && e.message || e).slice(0, 200)));
  await p.addInitScript(o => {
    try {
      if (o.guardado !== undefined && !sessionStorage.getItem('ya')) { sessionStorage.setItem('ya', '1'); localStorage.setItem('tgo_cielo_mio_v1', o.guardado); }
      localStorage.setItem('tenerife.tour.seen', '99'); if (!localStorage.getItem('tg_lang')) localStorage.setItem('tg_lang', 'es'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() }));
      localStorage.setItem('tgo_cielo_rojo_pista', '1'); localStorage.setItem('tgo_cielo_guia', '1');
    } catch (e) {}
    if (o.sinGuardar) { const s = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (k === 'tgo_cielo_mio_v1') throw new DOMException('lleno', 'QuotaExceededError'); return s.call(this, k, v); }; }
  }, { guardado: opc.guardado, sinGuardar: !!opc.sinGuardar });
  await entrar(p);
  return p;
}
async function entrar(p) {
  await p.goto(APP, { waitUntil: 'load', timeout: 60000 });
  await p.waitForTimeout(800);
  await p.evaluate(() => { const x = document.getElementById('v19-welcome-start'); if (x) x.click(); });
  await p.waitForTimeout(800);
  await p.evaluate(async f => {
    await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar(); await TG_CIELO.ver('noche', f);
    window.__t = () => document.getElementById('cielo-teide1');
    window.__abre = si => { const b = __t().querySelector('.cielo-t1-abre'); if ((b.getAttribute('aria-expanded') === 'true') !== si) b.click(); };
    window.__b = (caja, re) => [...caja.querySelectorAll('button')].find(x => re.test(x.textContent));
    window.__mio = () => localStorage.getItem('tgo_cielo_mio_v1');
  }, NOCHE);
}
const estado = p => p.evaluate(() => ({ txt: __t().innerText, mio: __mio(), foco: document.activeElement && (document.activeElement.getAttribute('data-foco') || document.activeElement.className),
  dice: (__t().querySelector('[role="status"]') || {}).textContent, quitar: __t().querySelectorAll('[data-foco^="quitar "]').length, visto: !!__t().querySelector('[data-foco="visto"]') }));
const toca = (p, sel) => p.evaluate(s => { const b = __t().querySelector(s); if (!b) throw new Error('no esta ' + s); b.focus(); b.click(); }, sel);

(async () => {
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-proxy-server', '--no-sandbox'] });
  let p = await abrir(b);
  const IDI = await p.evaluate(() => SUPPORTED_LANGS.slice());
  const HOY = await p.evaluate(() => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Atlantic/Canary', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()));

  console.log('\n1. Las cifras');
  const T1 = JSON.parse(CODIGO.match(/var TEIDE1 = (\{[^}]*\})/)[1].replace(/(\w+):/g, '"$1":'));
  /* Rebolo et al. 1995 y Zapatero Osorio et al. (arXiv astro-ph/9604079): 03 h 47 min 18,0 s, +24° 22′ 31″, I = 18,80 */
  const ra = (3 + 47 / 60 + 18.0 / 3600) * 15, dec = 24 + 22 / 60 + 31 / 3600;
  ok(Math.abs(T1.ra - ra) < 0.0005 && Math.abs(T1.dec - dec) < 0.0005 && T1.i === 18.8, 'el sitio y el brillo son los del artículo: ' + T1.ra + ', ' + T1.dec + ', I = ' + T1.i, T1);
  const con = await p.evaluate(t => Astronomy.Constellation(t.ra / 15, t.dec).symbol, T1);
  const M45 = D.objetos.find(o => o.M === 45), lejos = Math.hypot((T1.ra - M45.ra) * Math.cos(dec * Math.PI / 180), T1.dec - M45.dec);
  ok(con === 'Tau' && lejos < M45.tam[0] / 120, 'cae en Tauro y dentro de las Pléyades: a ' + (lejos * 60).toFixed(0) + '′ de su centro, y el cúmulo mide ' + M45.tam[0] + '′', { con, lejos });
  const veces = Math.pow(10, (T1.i - 6) / 2.5);
  ok(veces > T1.veces && veces < T1.veces * 1.5, 'con el ojo hasta la magnitud 6 es ' + Math.round(veces).toLocaleString('es-ES') + ' veces más débil: «más de ' + T1.veces.toLocaleString('es-ES') + '» se queda corto, como debe', veces);
  ok(Math.abs(2600 - 273.15 - T1.grados) < 50 && T1.grados < 5500 / 2, '2.600 K son unos ' + T1.grados + ' °C, menos de la mitad que los 5.500 del Sol');
  const cifras = await p.evaluate(IDI => IDI.map(l => { const n = x => x.toLocaleString(typeof TG_LOCALES !== 'undefined' && TG_LOCALES[l] || l); const f = k => UI_TX['cieloT1' + k][l]; return [l, f('QueTxt'), f('VerTxt'), f('Intro'), f('H1'), f('H2'), f('H3'), f('H4'), n(1)]; }), IDI);
  const malC = cifras.filter(x => !/\{m\}/.test(x[1]) || !/\{t\}/.test(x[1]) || !/\{n\}/.test(x[2]) || !/1994/.test(x[3]) || !/IAC/.test(x[3]) || !/IAC80/.test(x[4]) || !/Nature/.test(x[6])).map(x => x[0]);
  ok(cifras.length === 11 && !malC.length, 'en los once idiomas: la masa, la temperatura y el brillo salen de las constantes; 1994, el IAC80, el IAC y Nature, en su sitio', malC.join(' '));

  console.log('\n2. Plegada, y la foto');
  let e = await p.evaluate(() => ({ abierto: __t().querySelector('.cielo-t1-abre').getAttribute('aria-expanded'), svg: __t().querySelectorAll('svg, img').length, alto: Math.round(__t().getBoundingClientRect().height) }));
  ok(e.abierto === 'false' && !e.svg && e.alto < 260 && !p.red.fotos.length, 'sale plegada (' + e.alto + ' px de alto) y sin pedir nada a la red', { e, fotos: p.red.fotos });
  /* se espera a que pase, no medio segundo: la foto es perezosa y, con la maquina cargada, tarda mas (nota 166) */
  const hasta = async (pag, f) => { for (let k = 0; k < 80 && !(await f()); k++) await pag.waitForTimeout(100); };
  await p.evaluate(() => { __abre(true); __t().querySelector('.cielo-t1-foto').scrollIntoView(); });
  await hasta(p, () => p.red.fotos.length); await p.waitForTimeout(400);
  const foto = await p.evaluate(() => { const f = __t().querySelector('.cielo-t1-foto'), i = f && f.querySelector('img'); return i && { src: i.currentSrc, alt: i.alt, ref: i.referrerPolicy, pie: f.querySelector('figcaption').innerText, enl: [...f.querySelectorAll('button, a')].map(x => x.textContent), ok: typeof isSafeWikiUrl === 'function' && isSafeWikiUrl(i.src) }; });
  ok(foto && p.red.fotos.length === 1 && p.red.fotos.every(u => u.startsWith('https://upload.wikimedia.org/wikipedia/commons/thumb/')) && foto.ok && foto.ref === 'no-referrer',
     'abierta, una sola petición: la foto, en Wikimedia Commons, el sitio de las fotos de los lugares', { foto, fotos: p.red.fotos });
  ok(foto && /Spitzer/.test(foto.pie) && foto.enl.some(x => /Meli thev, NASA\/Spitzer/.test(x)) && foto.enl.some(x => /CC BY-SA 4\.0/.test(x)), 'con lo que es, su autor y su licencia al pie', foto);
  p.red.foto = false;
  await p.evaluate(() => { __abre(false); });
  const q = await abrir(b, { foto: false });
  await q.evaluate(() => { __abre(true); __t().querySelector('.cielo-t1-foto').scrollIntoView(); }); await hasta(q, () => q.evaluate(() => !__t().querySelector('.cielo-t1-foto')));
  const sin = await q.evaluate(() => ({ img: __t().querySelectorAll('.cielo-t1-foto, img').length, carta: !!__t().querySelector('.cielo-t1-carta svg') }));
  q.red.foto = true; q.red.fotos.length = 0;
  await q.evaluate(() => { __abre(false); __abre(true); const f = __t().querySelector('.cielo-t1-foto'); if (f) f.scrollIntoView(); }); await hasta(q, () => q.red.fotos.length);
  const otra = await q.evaluate(() => __t().querySelectorAll('.cielo-t1-foto img').length);
  await q.context().setOffline(true); q.red.fotos.length = 0;
  const off = await q.evaluate(() => { __abre(false); __abre(true); return { img: __t().querySelectorAll('.cielo-t1-foto, img').length, carta: !!__t().querySelector('.cielo-t1-carta svg'), hitos: __t().querySelectorAll('.cielo-t1-hitos li').length }; });
  ok(!sin.img && sin.carta && otra === 1 && !off.img && off.carta && off.hitos === 4 && !q.red.fotos.length, 'si la foto no llega no queda hueco, y al volver a abrir se intenta otra vez; sin conexión ni se pide, y lo demás sigue ahí', { sin, otra, off });
  await q.context().close();

  console.log('\n3. La carta');
  await p.evaluate(() => __abre(true));
  const carta = await p.evaluate(() => { const c = __t().querySelector('.cielo-t1-carta'), m = c.getBoundingClientRect();
    return { rol: c.getAttribute('role'), dice: c.getAttribute('aria-label'), puntos: [...c.querySelectorAll('circle')].filter(x => !x.getAttribute('opacity')).map(x => [+x.getAttribute('cx'), +x.getAttribute('cy'), +x.getAttribute('r')]),
      cruz: (() => { const l = [...c.querySelectorAll('line')].map(x => ['x1', 'y1', 'x2', 'y2'].map(k => +x.getAttribute(k))); return [l.reduce((s, x) => s + x[0] + x[2], 0) / 8, l.reduce((s, x) => s + x[1] + x[3], 0) / 8]; })(),
      nombres: [...c.querySelectorAll('span')].map(x => { const r = x.getBoundingClientRect(); return { t: x.textContent, x: r.left - m.left + r.width / 2, y: r.top - m.top + r.height / 2, dentro: r.left >= m.left && r.right <= m.right && r.top >= m.top && r.bottom <= m.bottom }; }) }; });
  /* la proyeccion, hecha aqui con el plano tangente en Alcione: x hacia el oeste, y hacia el sur, en grados */
  const G = Math.PI / 180, est = D.est.filter(s => Math.abs(s[0] - 56.75) < 1 && Math.abs(s[1] - 24.18) < 0.6).sort((a, c) => a[2] - c[2]), alc = est[0];
  const plano = (r, d) => { const h = (r - alc[0]) * G, c = Math.sin(alc[1] * G) * Math.sin(d * G) + Math.cos(alc[1] * G) * Math.cos(d * G) * Math.cos(h);
    return [-Math.cos(d * G) * Math.sin(h) / c / G, -(Math.cos(alc[1] * G) * Math.sin(d * G) - Math.sin(alc[1] * G) * Math.cos(d * G) * Math.cos(h)) / c / G]; };
  const esc = 205, malE = [], cerca = (q, r, d) => { const z = plano(r, d); return Math.hypot(q[0] - carta.puntos[0][0] - z[0] * esc, q[1] - carta.puntos[0][1] - z[1] * esc); };
  est.slice(0, 6).forEach((s, i) => { const d = Math.min(...carta.puntos.map(x => cerca(x, s[0], s[1]))); if (d > 1.6) malE.push((s[6] || s[4]) + ' a ' + d.toFixed(1)); });
  const dc = cerca(carta.cruz, ra, dec);
  ok(!malE.length && dc < 1.6 && carta.puntos.length >= 8, 'las estrellas y la cruz de Teide 1, donde caen en una proyección hecha aparte (la cruz, a ' + dc.toFixed(2) + ' unidades de 300)', { malE, dc, n: carta.puntos.length });
  const hay = n => carta.nombres.find(x => x.t.replace(/\u00a0/g, ' ') === n);
  ok(carta.nombres.every(x => x.dentro) && ['Alcíone', 'Atlas', 'Electra', 'Maia', 'Merope', 'Taygeta', 'Teide 1', 'N', 'E', 'O'].every(hay) && hay('Atlas').x < hay('Alcíone').x && hay('Alcíone').x < hay('Electra').x && hay('E').x < hay('O').x && hay('Teide 1').y < hay('Alcíone').y,
     'con nombre, las seis que casi todo el mundo distingue; norte arriba y este a la izquierda, como en el cielo; y todo dentro del dibujo', carta.nombres);
  ok(carta.rol === 'img' && ['Alcíone', 'Atlas', 'Electra', 'Maia', 'Merope', 'Taygeta', 'Teide'].every(x => carta.dice.includes(x)), 'y quien usa un lector de pantalla oye qué estrellas hay y dónde está la cruz', carta.dice);

  console.log('\n4. La pregunta');
  await toca(p, '[data-op="teide1"]'); let s = await estado(p);
  ok(/No exactamente/.test(s.dice) && !s.mio && !/Historia aprendida/.test(s.txt), 'al decir Teide 1, la pista, y no se apunta nada', s);
  await toca(p, '[data-op="teide1"]'); await toca(p, '[data-op="M45"]'); s = await estado(p);
  ok(/^✓ Eso es/.test(s.dice) && s.mio === JSON.stringify({ 'leida:teide1': HOY }) && /Historia aprendida/.test(s.txt) && s.visto, 'se puede repetir; al acertar queda la historia con su día, y NO que haya visto las Pléyades: eso lo dice con otro botón', s);

  console.log('\n5. Lo que se apunta');
  await toca(p, '[data-op="M45"]'); await toca(p, '[data-foco="visto"]'); s = await estado(p);
  ok(s.mio === JSON.stringify({ 'leida:teide1': HOY, 'vista:M45': HOY }) && s.foco === 'quitar vista:M45' && s.quitar === 2 && !s.visto, 'cada cosa una vez, con el día de Canarias y nada más (ni el sitio ni una foto); y el foco va a «Quitar»', s);
  await entrar(p); s = await p.evaluate(() => ({ plegada: __t().innerText, intro: __t().querySelector('.cielo-p').hidden, alto: Math.round(__t().getBoundingClientRect().height) }));
  ok(/★ Historia aprendida/.test(s.plegada) && s.intro && s.alto < 170, 'al recargar sigue ahí, y la tarjeta, ya aprendida, se queda en su título (' + s.alto + ' px)', s);
  await p.evaluate(() => __abre(true));
  await toca(p, '[data-foco="quitar vista:M45"]'); let s1 = await estado(p);
  await toca(p, '[data-foco="no vista:M45"]'); let s2 = await estado(p);
  await toca(p, '[data-foco="quitar vista:M45"]'); await toca(p, '[data-foco="si vista:M45"]'); let s3 = await estado(p);
  await toca(p, '[data-foco="quitar leida:teide1"]'); await toca(p, '[data-foco="si leida:teide1"]'); let s4 = await estado(p);
  ok(/¿Quitar esta anotación\?/.test(s1.txt) && s1.foco === 'no vista:M45' && s1.mio === JSON.stringify({ 'leida:teide1': HOY, 'vista:M45': HOY }), '«Quitar» pregunta antes, con el foco en «Cancelar»', s1);
  ok(s2.foco === 'quitar vista:M45' && s2.quitar === 2 && s3.mio === JSON.stringify({ 'leida:teide1': HOY }) && s3.foco === 'visto' && s4.mio === '{}' && s4.visto && !s4.dice && !/Historia aprendida/.test(s4.txt), 'cancelar no quita nada; al confirmar se va, y se puede volver a empezar', { s2, s3, s4 });
  ok(!p.errores.length, 'sin errores de página', p.errores.join(' · '));
  await p.context().close();
  for (const [que, g] of [['roto', '{no es json'], ['de otro sitio', JSON.stringify({ 'leida:teide1': '2999-01-01', 'vista:M45': 'ayer', 'vista:<img src=x onerror=alert(1)>': '2026-01-01', otra: '2026-01-01' })], ['nulo', 'null']]) {
    const r = await abrir(b, { guardado: g }); const t = await r.evaluate(() => { __abre(true); return __t().innerText; });
    ok(!/Historia aprendida|Vio las Pléyades/.test(t) && !r.errores.length, 'lo guardado que no vale (' + que + ') no se cree ni rompe nada', r.errores.concat(t.slice(-300)).join(' · '));
    await r.context().close();
  }
  const sg = await abrir(b, { sinGuardar: true });
  await sg.evaluate(() => __abre(true)); await toca(sg, '[data-foco="visto"]'); s = await estado(sg);
  ok(!s.mio && /Vio las Pléyades/.test(s.txt) && /no deja guardarlo/.test(s.txt) && !sg.errores.length, 'si el móvil no deja guardar, vale mientras la app esté abierta, y lo dice', s);
  await sg.context().close();

  console.log('\n6. Desde los otros sitios');
  p = await abrir(b, { ancho: 320 });
  const cat = await p.evaluate(async () => {
    const S = TG_CIELO.estado; S.cat.tipo = 'todo'; S.cat.nivel = 0; S.cat.estaNoche = false; S.cat.busca = 'M45'; await TG_CIELO.ver('catalogo');
    const f = document.querySelector('#cielo-cuerpo .cielo-item'); f.querySelector('.cielo-item-nom').click();
    __b(f, /^📖/).click(); await new Promise(r => setTimeout(r, 120)); S.cat.busca = '';
    /* debajo de la fila de los apartados, que se queda arriba; y si luego llegan las nubes, que ponen su tarjeta antes, tambien (nota 166) */
    const mira = () => ({ pes: S.pestana, abierta: __t().querySelector('.cielo-t1-abre').getAttribute('aria-expanded'), foco: document.activeElement === __t().querySelector('.cielo-t1-abre'), arriba: Math.round(__t().getBoundingClientRect().top - document.querySelector('#cielo-cuerpo .cielo-ir').getBoundingClientRect().bottom), nubes: !!document.querySelector('#cielo-cuerpo [data-ir="nubes"]') });
    const antes = mira(), t0 = Date.parse(S.fecha + 'T12:00:00Z'); S.nubes = [...Array(36)].map((_, i) => ({ t: t0 + i * 36e5, b: 40, m: 10, a: 20 })); window.dispatchEvent(new Event('online')); await new Promise(r => setTimeout(r, 200));
    return { antes, luego: mira() };
  });
  ok([cat.antes, cat.luego].every(x => x.pes === 'noche' && x.abierta === 'true' && x.foco && x.arriba >= 0 && x.arriba < 40) && !cat.antes.nubes && cat.luego.nubes, 'la fila de las Pléyades, en el catálogo, lleva a la historia abierta, con el foco en ella, y ahí se queda aunque lleguen las nubes', cat);
  const otros = await p.evaluate(() => TG_CIELO.catalogo().filter(x => x.k === 'obj' && x.o.M !== 45).slice(0, 40).filter(x => TG_CIELO.ficha({ k: 'obj', rec: x.o, v: x.o.v }).querySelector('.cielo-t1')).length);
  const mapa = await p.evaluate(async () => {
    __b(__t(), /^🗺️/).click(); await new Promise(r => setTimeout(r, 200));
    const f = document.querySelector('#cielo-cuerpo .cielo-ficha'), t = f && f.querySelector('.cielo-t1'); if (!t) return null;
    t.querySelector('.cielo-t1-abre').click(); t.querySelector('[data-op="M45"]').click();
    return { nom: f.querySelector('.cielo-ficha-nom').textContent, pes: TG_CIELO.estado.pestana, txt: t.innerText, mio: __mio() };
  });
  ok(mapa && mapa.nom === 'PléyadesM45' && mapa.pes === 'mapa' && /Historia aprendida/.test(mapa.txt) && !otros, 'su «Ver en el mapa del cielo» abre la ficha de las Pléyades, con la misma historia (y ninguna otra ficha la lleva)', { mapa, otros });
  const vista = await p.evaluate(async () => {
    const o = TG_CIELO.catalogo().find(x => x.id === 'M45').o, V = TG_CIELO.vista({ sinGuia: true, objetivo: { k: 'obj', rec: o, v: o.v, nombre: 'Pléyades', des: 'M45' } }); await new Promise(r => setTimeout(r, 400));
    V.centro = { obj: o }; document.querySelector('.cv-nombre').click(); await new Promise(r => setTimeout(r, 200));        // lo que hay en el circulo, sea la hora que sea
    const h = document.querySelector('.cv-hoja'), t = h && h.querySelector('.cielo-t1'); if (!t) return { html: h && h.innerText.slice(0, 200) };
    const bt = t.querySelector('.cielo-t1-abre'); if (bt.getAttribute('aria-expanded') !== 'true') bt.click();
    let m = 99, q = ''; const w = document.createTreeWalker(t, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { const e = n.parentElement, r = e.getBoundingClientRect(); if (!n.textContent.trim() || !r.width || !r.height) continue; const px = parseFloat(getComputedStyle(e).fontSize); if (px < m) { m = px; q = e.className + ' «' + n.textContent.trim().slice(0, 24) + '»'; } }
    const out = { m, q, ancho: h.scrollWidth <= h.clientWidth + 1, carta: Math.round(t.querySelector('.cielo-t1-carta').getBoundingClientRect().width) }; TG_CIELO.cerrarVista(); return out;
  }).catch(x => ({ error: String(x.message || x).slice(0, 300) }));
  ok(vista.m >= 10.99 && vista.ancho, 'y en «Apunte al cielo», al tocar su nombre: cabe, y ninguna letra baja de 11 px', vista);

  console.log('\n7. Los once idiomas, a 320 px');
  const malI = [];
  for (const l of IDI) for (const donde of ['noche', 'mapa']) {
    const r = await p.evaluate(async ({ l, donde, f }) => {
      setLang(l); await new Promise(x => setTimeout(x, 80));
      const S = TG_CIELO.estado; S.t1.abierta = { noche: true, ficha: true }; S.t1.resp = 'M45'; S.t1.quita = 'vista:M45'; localStorage.setItem('tgo_cielo_mio_v1', '{}');
      if (donde === 'mapa') { const o = S.datos.porId.M45; S.mapa.sel = { k: 'obj', rec: o, v: o.v, nombre: 'x', des: 'M45' }; }
      await TG_CIELO.ver(donde, f); await new Promise(x => setTimeout(x, 80));
      const t = document.querySelector('#cielo-cuerpo .cielo-t1'), panel = document.getElementById('cielo-cuerpo'); if (!t) return { falta: true };
      let m = 99, q = ''; const w = document.createTreeWalker(t, NodeFilter.SHOW_TEXT), sale = []; let n; const caja = t.getBoundingClientRect();
      while ((n = w.nextNode())) { const e = n.parentElement, r = e.getBoundingClientRect(); if (!n.textContent.trim() || !r.width || !r.height) continue; const px = parseFloat(getComputedStyle(e).fontSize); if (px < m) { m = px; q = e.className + ' «' + n.textContent.trim().slice(0, 24) + '»'; } if (r.right > caja.right + 1 || r.left < caja.left - 1) sale.push(n.textContent.trim().slice(0, 30)); }
      const carta = t.querySelector('.cielo-t1-carta').getBoundingClientRect(), cajas = [...t.querySelectorAll('.cielo-t1-carta span')].map(x => [x.textContent, x.getBoundingClientRect()]), choca = [];
      cajas.forEach(([a, r], i) => { if (r.left < carta.left || r.right > carta.right || r.top < carta.top || r.bottom > carta.bottom) choca.push(a); cajas.slice(i + 1).forEach(([c, z]) => { if (r.left < z.right && z.left < r.right && r.top < z.bottom && z.top < r.bottom) choca.push(a + '×' + c); }); });
      return { m, q, sale, choca, ancho: panel.scrollWidth <= panel.clientWidth + 1, roto: (t.innerText.match(/\{\w+\}|undefined|NaN|Invalid/) || [''])[0], botones: [...t.querySelectorAll('.cielo-t1-op button')].map(x => Math.round(x.getBoundingClientRect().height)), hitos: t.querySelectorAll('.cielo-t1-hitos li').length };
    }, { l, donde, f: NOCHE });
    if (r.falta || r.m < 10.99 || r.sale.length || r.choca.length || !r.ancho || r.roto || r.hitos !== 4 || r.botones.some(h => h < 44)) malI.push(l + ' ' + donde + ': ' + JSON.stringify(r));
  }
  ok(!malI.length, 'en la tarjeta y en la ficha: nada se sale ni se pisa, ninguna letra baja de 11 px, ningún hueco sin rellenar, y las dos respuestas miden 44 px o más', malI.slice(0, 3).join(' · '));
  ok(!p.errores.length, 'sin errores de página', p.errores.join(' · '));

  console.log('\n8. Lo que no puede decir, y la privacidad');
  const filas = await p.evaluate(() => Object.keys(UI_TX).filter(k => /^cieloT1/.test(k)).map(k => [k, UI_TX[k].es, UI_TX[k].en]));
  const apoyo = filas.filter(f => /colabor|respald|oficial|patrocin|avalad/i.test(f[1]) || /collabor|endors|official|sponsor|partner/i.test(f[2]));
  ok(filas.length === 24 && !apoyo.length, 'ninguna de las ' + filas.length + ' frases da a entender que el IAC colabora con la app o la respalda', apoyo);
  const priv = IDI.filter(l => !/Teide\u00a0?\s?1/.test(fs.readFileSync(path.join(RAIZ, 'idiomas/privacidad', l + '.json'), 'utf8')));
  ok(!priv.length && /Teide 1/.test(fs.readFileSync(path.join(RAIZ, 'privacidad.html'), 'utf8')), 'la política de privacidad cuenta en los once idiomas qué se guarda, y solo en el móvil', priv);

  await b.close();
  console.log('\nprobar_teide1: ' + bien + ' bien, ' + malos + ' mal');
  process.exit(malos ? 1 : 0);
})().catch(e => { console.error('ROTO:', e && e.stack || e); process.exit(2); });
