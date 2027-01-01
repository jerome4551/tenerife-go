#!/usr/bin/env node
/* probar_juego.js — las puertas de «Tenerife Go a través del tiempo» (nota 175, 1 de enero de 2027).
 *
 * El juego (isla/) tuvo su boton en la pestaña «Cuenta» del perfil del 28 de diciembre al 1 de enero. Jerome: «que sea
 * visible y que la gente tenga acceso un poco mejor, porque ahí en la cuenta no pinta nada». Y habia algo peor que nadie
 * miraba: con un modo puesto, en el movil, «Cuenta» ya no se abre (la sustituyen las paginas de los modos) y el boton no
 * salia en ningun sitio. Ahora tiene tres puertas, y aqui se miran las tres:
 *
 *   1. los textos: las nueve filas (UI_TX, index.html), con los once idiomas;
 *   2. la bienvenida, en la app de siempre y con un modo puesto: la tarjeta entre «Comenzar» y la entrada a la cuenta, con
 *      sus textos por clave; once idiomas y ocho pantallas (de 320 × 568 a 1280 × 800): todo dentro de la pantalla (la
 *      tarjeta, «Comenzar», los idiomas, la entrada a la cuenta y el emblema, que en las pantallas bajas se encoge
 *      entero), nada encima de nada ni de la firma, 44 px o mas, ninguna palabra partida ni fuera de la tarjeta; y
 *      «Solo en castellano» en los diez idiomas que no son el castellano;
 *   3. tocarla: sin conexion no se sale de la app y se dice, en su idioma; al volver la conexion el aviso se va; con
 *      conexion abre isla/, que esta, y «atras» vuelve a la app; y sin conexion pero con el juego descargado, si abre;
 *   4. los tres modos: la tarjeta en el Inicio, justo debajo de «Hoy en la isla» (grande en «Modo aventura» y en «Oro
 *      volcánico», pequeña en «Jérôme le guía»), con su portada y sus textos, en los once idiomas y a tres anchos; y el
 *      cuadro de «Más», en «Descubrir». Sin conexion, el aviso; con conexion, isla/; con el juego descargado, tambien;
 *   5. con los modos apagados, la bienvenida no pide ni un fichero (la miniatura va dentro de index.html);
 *   6. en la app de las tiendas (la marca TGO_NATIVO) no hay juego: ni la tarjeta de la bienvenida (y su sitio no queda
 *      reservado), ni la del Inicio, ni el cuadro de «Más», y la portada no se pide;
 *   7. el perfil de siempre: en «Cuenta» ya no esta el boton (lo mira tambien tools/probar_perfil.js, 1f);
 *   8. cero errores de pagina.
 *
 * «Descargado»: desde su version 45 (nota 176) el juego se puede bajar entero y abre sin red, con su propio trabajador
 * de servicio, que solo manda en isla/. Su pagina lo deja dicho en localStorage («tgo-isla-lista», src/sinred.js), y la
 * app lo lee: sin conexion solo para a quien no lo tiene. Aqui se mira lo que decide la app, con navigator.onLine en
 * falso y la misma pagina con la marca y sin ella; que el juego abra de verdad sin red es cosa de sus propias pruebas.
 *
 *     node tools/probar_juego.js PUERTO [rapido]      (con la app servida en ese puerto, como en tools/auditar.sh) */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const PUERTO = process.argv[2] || '8766', RAPIDO = process.argv[3] === 'rapido';
const SITIO = 'http://127.0.0.1:' + PUERTO + '/', APP = SITIO + 'index.html';
const IDIOMAS = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'], MODOS = ['aventura', 'oro', 'jerome'];
const CLAVES = ['juegoTitulo', 'juegoEtiqueta', 'juegoCorto', 'juegoJugar', 'juegoInvita', 'juegoSub', 'juegoTiempo', 'juegoNuevo', 'juegoIdioma'];
let bien = 0, malos = 0; const errores = [];
const ok = (c, txt, det) => {
  if (c) { bien++; console.log('  OK  ' + txt); }
  else { malos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + (typeof det === 'string' ? det : JSON.stringify(det)).slice(0, 600) : '')); }
  return !!c;
};
const espera = (p, ms) => p.waitForTimeout(ms);

/* Dentro de la pagina: las palabras de una raiz, enteras y dentro de su boton (la misma regla que tools/probar_modos.js:
   con overflow-wrap una palabra partida no se sale de ningun sitio, y hay que mirarla letra a letra) */
const enteras = sel => { const o = [], D = document, r = D.createRange();
  D.querySelectorAll(sel).forEach(raiz => { if (!raiz.getClientRects().length) return; const w = D.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); let n, m;
    while ((n = w.nextNode())) { const e = n.parentElement, re = /[\p{L}\p{M}\p{N}'’]{4,}/gu; if (!n.data.trim() || !e.getClientRects().length || getComputedStyle(e).visibility === 'hidden') continue;
      while ((m = re.exec(n.data))) { if (/[\u3400-\u9fff]/.test(m[0]) || n.data[m.index - 1] === '\u00ad') continue; r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
        if (new Set([...r.getClientRects()].filter(q => q.width > .5).map(q => Math.round(q.top / 4))).size > 1) o.push('partida «' + m[0] + '»'); }
      const b = e.closest('button, a'); if (!b) continue; const R = b.getBoundingClientRect(); r.selectNodeContents(n);
      if ([...r.getClientRects()].some(q => q.width > 1 && (q.left < R.left - .6 || q.right > R.right + .6 || q.top < R.top - .6 || q.bottom > R.bottom + .6))) o.push('fuera de su boton «' + n.data.trim().slice(0, 24) + '»'); } });
  return o; };

(async () => {
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-proxy-server'] });
  async function contexto(w, h, opc) {
    opc = opc || {};
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 768, hasTouch: w < 768, serviceWorkers: 'block' });
    /* del juego, aqui solo hace falta su pagina: su programa y sus datos (decenas de megas) no se bajan */
    await ctx.route('**/*', r => { const u = r.request().url(); return u.startsWith(SITIO) && !/\/isla\/(isla\.js|datos\/|letras\/)/.test(u) ? r.continue() : r.abort(); });
    if (opc.nativo) await ctx.addInitScript(() => { window.TGO_NATIVO = true; });
    return ctx;
  }
  async function abrir(ctx, modo, lg) {
    const p = await ctx.newPage(); p.pedidos = [];
    p.on('pageerror', e => errores.push((modo || 'sin modo') + ': ' + String(e).slice(0, 180)));
    p.on('request', r => p.pedidos.push(r.url()));
    await p.addInitScript(([m, l]) => {
      if (location.protocol === 'about:' || sessionStorage.getItem('puesto')) return; sessionStorage.setItem('puesto', '1');
      localStorage.clear(); localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tg_lang', l); localStorage.setItem('tgo_cielo_guia', '1');
      if (m) { localStorage.setItem('tenerife.modos', '1'); localStorage.setItem('tenerife.modo', JSON.stringify({ v: 1, m: m })); }
    }, [modo || null, lg || 'es']);
    await p.goto(APP, { waitUntil: 'load', timeout: 120000 });
    await p.waitForFunction(() => typeof setLang === 'function' && typeof places !== 'undefined' && places.length > 100 && !!window.tgoJuego, null, { timeout: 60000 });
    if (modo) await p.waitForFunction(() => window.TG_MODOS && TG_MODOS.modo() && document.getElementById('mo-inicio'), null, { timeout: 60000 });
    await espera(p, 2400);   // la entrada de la bienvenida: las piezas llegan de una en una hasta los 2,2 s
    return p;
  }
  const entrar = async p => { await p.evaluate(() => document.getElementById('v19-welcome-start').click()); await espera(p, 900); };
  /* «sin conexion» para la pagina (navigator.onLine en falso) con la red en pie: cuando la app deja pasar, isla/ llega y se puede mirar */
  const MARCA = 'tgo-isla-lista';
  const sinRedFingida = p => p.evaluate(() => { Object.defineProperty(Navigator.prototype, 'onLine', { configurable: true, get: () => false }); });

  /* ── 1. los textos ── */
  console.log('\n=== 1. los textos del juego, en los once idiomas ===');
  {
    const ctx = await contexto(390, 844), p = await abrir(ctx);
    const TX = await p.evaluate(ks => { const o = {}; ks.concat(['cocheErrorCarga']).forEach(k => { o[k] = UI_TX[k] || null; }); return o; }, CLAVES);
    const faltan = []; CLAVES.forEach(k => IDIOMAS.forEach(l => { if (!TX[k] || typeof TX[k][l] !== 'string' || !TX[k][l].trim()) faltan.push(k + '/' + l); }));
    ok(!faltan.length, 'las nueve filas traen su texto en los once idiomas', faltan);
    const iguales = CLAVES.filter(k => TX[k] && IDIOMAS.filter(l => l !== 'es' && TX[k][l] === TX[k].es).length);
    ok(!iguales.length, 'ninguna se ha quedado en castellano en otro idioma', iguales);
    ok(TX.juegoTitulo && IDIOMAS.every(l => /^Tenerife Go /.test(TX.juegoTitulo[l])), 'el nombre del juego empieza por «Tenerife Go» en todos', TX.juegoTitulo);
    global.TX = TX;
    await ctx.close();
  }
  const TX = global.TX;

  /* ── 2. la bienvenida ── */
  console.log('\n=== 2. la bienvenida: la tarjeta, en once idiomas y ocho pantallas; en la app de siempre y con un modo puesto ===');
  const PANTALLAS = RAPIDO ? [[320, 568], [375, 553], [390, 844], [1280, 800]] : [[320, 568], [360, 640], [375, 553], [375, 667], [390, 844], [430, 932], [768, 1024], [1280, 800]];
  const medir = () => {
    const q = s => document.querySelector(s), r = e => { if (!e || !e.getClientRects().length) return null; const x = e.getBoundingClientRect(); return { l: x.left, t: x.top, r: x.right, b: x.bottom, w: x.width, h: x.height }; };
    const j = q('#v19-welcome-juego'), img = j && j.querySelector('img'), chico = j && j.querySelector('small');
    return { alto: innerHeight, ancho: innerWidth, lang: document.documentElement.lang,
      j: r(j), comenzar: r(q('#v19-welcome-start')), cuenta: r(q('#v19-welcome-cuenta')), cuentaSeVe: getComputedStyle(q('#v19-welcome-cuenta')).visibility === 'visible', firma: r(q('.v19-signature')), emblema: r(q('.v19-emblem')), idiomas: r(q('.v19-w-langs')), estilos: r(q('#mo-bienv')), error: r(q('#v19-welcome-juego-error')),
      antes: j && j.previousElementSibling && j.previousElementSibling.id, tipo: j && j.tagName + '/' + j.type,
      nuevo: j && j.querySelector('em').textContent, claveNuevo: j && j.querySelector('em').dataset.tx, tiempo: j && j.querySelector('b').textContent, claveTiempo: j && j.querySelector('b').dataset.tx,
      idioma: chico && chico.getClientRects().length ? chico.textContent : '', img: img ? [img.naturalWidth, img.naturalHeight, /^data:image\/webp;base64,/.test(img.getAttribute('src')), img.getClientRects().length] : null,
      cortado: j ? [...j.querySelectorAll('em, b, small')].filter(e => e.getClientRects().length && e.scrollWidth > e.clientWidth + 1).map(e => e.textContent) : [] };
  };
  const toca = (a, c) => !!a && !!c && !(a.r <= c.l + .5 || c.r <= a.l + .5 || a.b <= c.t + .5 || c.b <= a.t + .5);
  for (const modo of [null, 'oro']) {
    const mal = { fuera: [], encima: [], orden: [], texto: [], chica: [], palabras: [], emblema: [], imagen: [] }; let n = 0;
    for (const [w, h] of PANTALLAS) {
      if (modo && w >= 768 && RAPIDO) continue;
      const ctx = await contexto(w, h), p = await abrir(ctx, modo);
      for (const lg of (RAPIDO ? ['es', 'de', 'fr', 'pl', 'bg', 'zh'] : IDIOMAS)) {
        await p.evaluate(l => setLang(l), lg); await espera(p, 90); n++;
        const m = await p.evaluate(medir), id = w + '×' + h + '/' + lg + ': ';
        if (!m.j) { mal.fuera.push(id + 'no hay tarjeta'); continue; }
        const dentro = x => !x || (x.t >= -.5 && x.b <= m.alto + .5 && x.l >= -.5 && x.r <= m.ancho + .5);
        [['la tarjeta', m.j], ['«Comenzar»', m.comenzar], ['los idiomas', m.idiomas], ['los estilos', m.estilos], ['el emblema', m.emblema], ['la entrada a la cuenta', m.cuentaSeVe ? m.cuenta : null]].forEach(x => { if (!dentro(x[1])) mal.fuera.push(id + x[0] + ' ' + JSON.stringify(x[1] && [Math.round(x[1].t), Math.round(x[1].b)]) + ' de ' + m.alto); });
        if (toca(m.j, m.firma) || toca(m.j, m.comenzar) || toca(m.j, m.cuenta) || toca(m.j, m.emblema) || (m.cuentaSeVe && toca(m.cuenta, m.firma))) mal.encima.push(id + JSON.stringify([m.j, m.firma, m.cuenta].map(x => x && [Math.round(x.l), Math.round(x.t), Math.round(x.r), Math.round(x.b)])));
        if (m.antes !== 'v19-welcome-start' || m.tipo !== 'BUTTON/button' || !(m.j.t >= m.comenzar.b) || !(m.cuenta.t >= m.j.b) || Math.abs((m.j.l + m.j.r) / 2 - m.ancho / 2) > 1.5) mal.orden.push(id + JSON.stringify([m.antes, m.tipo]));
        if (m.nuevo !== TX.juegoNuevo[lg] || m.claveNuevo !== 'juegoNuevo' || m.tiempo !== TX.juegoTiempo[lg] || m.claveTiempo !== 'juegoTiempo' || m.idioma !== (lg === 'es' ? '' : TX.juegoIdioma[lg]) || m.cortado.length) mal.texto.push(id + JSON.stringify([m.nuevo, m.tiempo, m.idioma, m.cortado]));
        if (m.j.h < 43.5 || m.j.w < 200) mal.chica.push(id + Math.round(m.j.w) + '×' + Math.round(m.j.h));
        if (!m.emblema || m.emblema.h < 111.5) mal.emblema.push(id + JSON.stringify(m.emblema && Math.round(m.emblema.h)));
        if (!m.img || m.img[0] !== 264 || m.img[1] !== 161 || !m.img[2] || !m.img[3]) mal.imagen.push(id + JSON.stringify(m.img));
        (await p.evaluate(enteras, '#v19-welcome-juego')).forEach(x => mal.palabras.push(id + x));
      }
      await ctx.close();
    }
    const q = modo ? ' (con «Oro volcánico» puesto, y su fila de estilos)' : ' (la app de siempre)', d = x => x.length + ' · ' + x.slice(0, 5).join(' | ');
    ok(!mal.fuera.length, n + ' pantallas' + q + ': la tarjeta, «Comenzar», los idiomas, el emblema y la entrada a la cuenta, enteros dentro de la pantalla', d(mal.fuera));
    ok(!mal.encima.length, '  nada encima de nada: ni de la firma, ni de «Comenzar», ni de la entrada a la cuenta', d(mal.encima));
    ok(!mal.orden.length, '  es un botón, centrado, entre «Comenzar» y la entrada a la cuenta', d(mal.orden));
    ok(!mal.texto.length, '  sus textos, por clave y en su idioma, sin cortar; «Solo en castellano» en los otros diez, y no en castellano', d(mal.texto));
    ok(!mal.chica.length && !mal.palabras.length, '  mide 44 px o más, y ninguna palabra partida ni fuera de la tarjeta', d(mal.chica.concat(mal.palabras)));
    ok(!mal.emblema.length, '  el emblema, entero y de 112 px o más', d(mal.emblema));
    ok(!mal.imagen.length, '  la miniatura va dentro de la página (data:), y se ve', d(mal.imagen));
  }

  /* ── 3. tocarla ── */
  console.log('\n=== 3. tocar la tarjeta de la bienvenida: sin conexión, con ella y con el juego descargado ===');
  for (const lg of (RAPIDO ? ['es'] : ['es', 'de', 'zh'])) {
    const ctx = await contexto(390, 844), p = await abrir(ctx, null, lg), aqui = p.url();
    const e0 = await p.evaluate(medir);
    await ctx.setOffline(true); await espera(p, 120); await p.tap('#v19-welcome-juego'); await espera(p, 700);
    /* si la tarjeta saca de la app (sin conexion, a la pagina de error del navegador), ya no hay app que mirar: se dice aqui, en rojo, y no con un
       error de esta herramienta, que auditar.sh contaria como «no se pudo ejecutar» y no como un hallazgo */
    let e1 = null, m1 = null;
    try { e1 = await p.evaluate(() => { const e = document.getElementById('v19-welcome-juego-error'); return { txt: e.getClientRects().length ? e.textContent : '', rol: e.getAttribute('role'), bienvenida: !document.getElementById('v19-welcome').classList.contains('hidden') }; }); m1 = await p.evaluate(medir); } catch (x) { e1 = null; }
    const dentro = p.url() === aqui && !!e1 && !!m1;
    ok(!e0.error && dentro && e1.txt === TX.cocheErrorCarga[lg] && e1.rol === 'alert' && e1.bienvenida, lg + ': sin conexión, tocarla no saca de la app ni cierra la bienvenida, y se dice', [p.url(), e1]);
    if (!dentro) { await ctx.close(); continue; }
    ok(m1.error && m1.error.b <= m1.alto && m1.j.t >= -.5 && (!m1.cuentaSeVe || m1.cuenta.b <= m1.alto + .5) && !toca(m1.error, m1.firma), '  el aviso cabe en la pantalla, debajo de la tarjeta', [m1.error, m1.alto]);
    await ctx.setOffline(false); await p.evaluate(() => window.dispatchEvent(new Event('online'))); await espera(p, 150);
    ok(await p.evaluate(() => document.getElementById('v19-welcome-juego-error').getClientRects().length === 0), '  al volver la conexión, el aviso se va');
    await Promise.all([p.waitForURL(/\/isla\/$/, { timeout: 20000 }), p.tap('#v19-welcome-juego')]);
    /* «Volver a la app», en la pagina del juego: un boton con su onclick hasta la version 43 y un enlace desde la 45 (nota 176, que quita
       los guiones sueltos de esa pagina). Valen los dos: lo que se mira es que lleve a la app */
    const titulo = await p.title(), volver = await p.evaluate(() => { const s = document.getElementById('salir'); return s ? [s.tagName, s.getAttribute('onclick'), s.getAttribute('href')] : null; }).catch(() => null);
    const vuelve = !!volver && ((volver[0] === 'BUTTON' && volver[1] === "location.href='../'") || (volver[0] === 'A' && volver[2] === '../' && !volver[1]));
    await p.goBack({ waitUntil: 'load' }); await p.waitForFunction(() => typeof places !== 'undefined' && places.length > 100, null, { timeout: 60000 });
    ok(titulo === 'Tenerife Go a través del tiempo' && vuelve && p.url() === aqui, '  con conexión abre el juego (isla/), que está; su «Volver a la app» lleva a la app, y «atrás» también', [titulo, volver, p.url()]);
    /* con el juego descargado, sin conexion tambien se entra. La misma pagina, dos veces: sin la marca no pasa; con ella, si */
    let sinMarca = null, conMarca = false;
    try {
      await espera(p, 2400); await sinRedFingida(p);
      await p.evaluate(() => document.getElementById('v19-welcome-juego').click()); await espera(p, 400);
      sinMarca = await p.evaluate(() => [navigator.onLine, location.pathname.replace(/^.*\//, ''), document.getElementById('v19-welcome-juego-error').getClientRects().length > 0]);
      await p.evaluate(k => localStorage.setItem(k, '45'), MARCA);
      await Promise.all([p.waitForURL(/\/isla\/$/, { timeout: 20000 }), p.evaluate(() => document.getElementById('v19-welcome-juego').click()).catch(() => {})]);
      conMarca = await p.title() === 'Tenerife Go a través del tiempo';
    } catch (x) { conMarca = false; }
    ok(!!sinMarca && sinMarca[0] === false && sinMarca[1] === 'index.html' && sinMarca[2] === true && conMarca, '  sin conexión pero con el juego descargado (su marca, «' + MARCA + '»), la tarjeta sí abre; sin la marca, no', [sinMarca, conMarca, p.url()]);
    await ctx.close();
  }

  /* ── 4. los tres modos ── */
  console.log('\n=== 4. los tres modos: la tarjeta del Inicio, debajo de «Hoy en la isla», y el cuadro de «Más» ===');
  {
    const mal = { sitio: [], texto: [], medida: [], palabras: [], cuadro: [], imagen: [] }; let n = 0; let portada = null;
    for (const w of (RAPIDO ? [320, 390] : [320, 390, 430])) {
      const ctx = await contexto(w, w < 350 ? 568 : 844), p = await abrir(ctx, 'aventura');
      if (portada === null) { const pr = await ctx.request.get(SITIO + 'modulos/modos/juego-portada.webp'); portada = pr.status() === 200 && /webp/.test(pr.headers()['content-type'] || '') ? 200 : pr.status() + ' ' + pr.headers()['content-type']; }
      await entrar(p);
      for (const lg of (RAPIDO ? ['es', 'de', 'pl', 'bg', 'zh'] : IDIOMAS)) {
        await p.evaluate(l => setLang(l), lg); await espera(p, 60);
        for (const m of MODOS) {
          await p.evaluate(x => { TG_MODOS.aplicar(x, true); TG_MODOS.ir('inicio'); }, m); await espera(p, 40); n++;
          const id = w + '/' + lg + '/' + m + ': ';
          const r = await p.evaluate(() => {
            const c = document.getElementById('mo-inicio'), js = c.querySelectorAll('.mo-jg'), j = js[0]; if (!j) return null;
            const x = j.getBoundingClientRect(), cc = c.getBoundingClientRect(), img = j.querySelector('img'), chicos = [...j.querySelectorAll('small')].map(e => e.textContent), ir = j.querySelector('.ir');
            return { cuantas: js.length, antes: j.previousElementSibling && j.previousElementSibling.className, tipo: j.tagName + '/' + j.type, chica: j.classList.contains('ch'), l: x.left - cc.left, r: cc.right - x.right, w: x.width, h: x.height,
              eti: (j.querySelector('.eti') || {}).textContent || '', b: j.querySelector('b').textContent, chicos: chicos, ir: ir ? ir.textContent : '', irDentro: ir ? ir.getBoundingClientRect().right <= x.right + .5 && ir.getBoundingClientRect().bottom <= x.bottom + .5 : true,
              desborda: c.scrollWidth > c.clientWidth + 1, img: img ? [img.getAttribute('src'), img.getClientRects().length] : null };
          });
          if (!r) { mal.sitio.push(id + 'no hay tarjeta'); continue; }
          if (r.cuantas !== 1 || r.antes !== 'mo-hoy' || r.tipo !== 'BUTTON/button' || r.chica !== (m === 'jerome') || Math.abs(r.l - 20) > 1 || Math.abs(r.r - 20) > 1 || r.desborda) mal.sitio.push(id + JSON.stringify([r.cuantas, r.antes, r.chica, Math.round(r.l), Math.round(r.r), r.desborda]));
          const otro = lg === 'es' ? [] : [TX.juegoIdioma[lg]];
          const bienTxt = m === 'jerome' ? r.b === TX.juegoInvita[lg] && JSON.stringify(r.chicos) === JSON.stringify([TX.juegoSub[lg]].concat(otro)) && !r.eti && !r.ir
            : r.eti === TX.juegoEtiqueta[lg] && r.b === TX.juegoTitulo[lg] && r.ir === TX.juegoJugar[lg] && JSON.stringify(r.chicos) === JSON.stringify(otro);
          if (!bienTxt) mal.texto.push(id + JSON.stringify([r.eti, r.b, r.chicos, r.ir]));
          if (r.h < (m === 'jerome' ? 87.5 : 149.5) || r.w < 200 || !r.irDentro) mal.medida.push(id + Math.round(r.w) + '×' + Math.round(r.h) + (r.irDentro ? '' : ' «Jugar» se sale'));
          if (!r.img || r.img[0] !== './modulos/modos/juego-portada.webp' || !r.img[1]) mal.imagen.push(id + JSON.stringify(r.img));
          (await p.evaluate(enteras, '#mo-inicio .mo-jg')).forEach(x => mal.palabras.push(id + x));
          /* y el cuadro de «Más» */
          await p.evaluate(() => TG_MODOS.ir('mas')); await espera(p, 25);
          const c = await p.evaluate(() => { const t = document.querySelectorAll('#mo-mas [data-f="juego"]'), e = t[0]; if (!e) return null; const x = e.getBoundingClientRect(), s = e.querySelector('span');
            return { cuantos: t.length, txt: e.textContent, antes: e.previousElementSibling && e.previousElementSibling.getAttribute('data-f'), grupo: e.closest('.mo-gr').querySelector('h2').textContent, w: x.width, h: x.height, cortado: s.scrollWidth > s.clientWidth + 1, dibujo: !!e.querySelector('svg.mo-ic line') }; });
          if (!c || c.cuantos !== 1 || c.txt !== TX.juegoCorto[lg] || !/^(isla3d|sorpresa)$/.test(c.antes) || c.w < 43.5 || c.h < 43.5 || c.cortado || !c.dibujo) mal.cuadro.push(id + JSON.stringify(c));
          (await p.evaluate(enteras, '#mo-mas [data-f="juego"]')).forEach(x => mal.palabras.push(id + 'cuadro ' + x));
        }
      }
      await p.evaluate(() => TG_MODOS.ir('inicio')); await espera(p, 400);
      const nat = await p.evaluate(() => { const i = document.querySelector('#mo-inicio .mo-jg img'); return [i.naturalWidth, i.naturalHeight]; });
      if (nat[0] !== 1056 || nat[1] !== 480) mal.imagen.push(w + ': la portada mide ' + nat.join('×'));
      await ctx.close();
    }
    const d = x => x.length + ' · ' + x.slice(0, 5).join(' | ');
    ok(!mal.sitio.length, n + ' Inicios: una tarjeta, un botón, justo debajo de «Hoy en la isla», con sus 20 px a cada lado; la pequeña, solo en «Jérôme le guía»', d(mal.sitio));
    ok(!mal.texto.length, '  sus textos, en su idioma: etiqueta, nombre y «Jugar» en la grande; invitación y línea de abajo en la pequeña; «Solo en castellano» en los otros diez', d(mal.texto));
    ok(!mal.medida.length && !mal.palabras.length, '  150 px de alto la grande y 88 o más la pequeña; «Jugar» dentro; ninguna palabra partida ni fuera', d(mal.medida.concat(mal.palabras)));
    ok(!mal.imagen.length && portada === 200, '  la portada (modulos/modos/juego-portada.webp, 1056 × 480) llega y se ve', [portada, d(mal.imagen)]);
    ok(!mal.cuadro.length, '  el cuadro «Juego 3D» de «Más», en «Descubrir», detrás de «Isla en 3D» (o de «Sorpréndame» si no hay 3D), con su dibujo y de 44 px o más', d(mal.cuadro));
  }
  for (const m of MODOS) {
    const ctx = await contexto(390, 844), p = await abrir(ctx, m), aqui = p.url(); await entrar(p);
    await ctx.setOffline(true); await espera(p, 120);
    /* lo mismo que en la bienvenida: si algo saca de la app, se dice en rojo y no se sigue con esa pagina */
    const aviso = () => p.evaluate(() => { const a = document.querySelector('.mo-aviso'); return a && a.classList.contains('ab') ? a.textContent : ''; });
    let a1 = null, a0 = null, a2 = null;
    try {
      await p.tap('#mo-inicio .mo-jg'); await espera(p, 500); a1 = await aviso();
      await p.evaluate(() => TG_MODOS.ir('mas')); await espera(p, 250); a0 = await aviso();
      await p.evaluate(() => { const c = document.querySelector('#mo-mas [data-f="juego"]'); if (c) c.click(); }); await espera(p, 500); a2 = await aviso();
    } catch (x) { a2 = null; }
    const dentro = p.url() === aqui && a2 !== null;
    ok(dentro && a1 === TX.cocheErrorCarga.es && a0 === '' && a2 === TX.cocheErrorCarga.es, m + ': sin conexión, ni la tarjeta ni el cuadro sacan de la app, y se dice', [p.url(), a1, a0, a2]);
    if (!dentro) { await ctx.close(); continue; }
    await ctx.setOffline(false); await espera(p, 120);
    if (m === 'oro') await Promise.all([p.waitForURL(/\/isla\/$/, { timeout: 20000 }), p.evaluate(() => document.querySelector('#mo-mas [data-f="juego"]').click())]);
    else { await p.evaluate(() => TG_MODOS.ir('inicio')); await espera(p, 250); await Promise.all([p.waitForURL(/\/isla\/$/, { timeout: 20000 }), p.tap('#mo-inicio .mo-jg')]); }
    ok(await p.title() === 'Tenerife Go a través del tiempo', '  con conexión, ' + (m === 'oro' ? 'el cuadro de «Más»' : 'la tarjeta') + ' abre el juego');
    await ctx.close();
  }
  /* y con el juego descargado: sin conexion, la tarjeta del Inicio y el cuadro de «Más» tambien dejan pasar (es la misma regla, tgoJuego.abrir) */
  for (const [m, cuadro] of [['aventura', false], ['jerome', true]]) {
    const ctx = await contexto(390, 844), p = await abrir(ctx, m), aqui = p.url(); await entrar(p);
    const sel = cuadro ? '#mo-mas [data-f="juego"]' : '#mo-inicio .mo-jg';
    let sinMarca = null, conMarca = false;
    try {
      await sinRedFingida(p);
      if (cuadro) { await p.evaluate(() => TG_MODOS.ir('mas')); await espera(p, 250); }
      await p.evaluate(s => document.querySelector(s).click(), sel); await espera(p, 500);
      sinMarca = [p.url() === aqui, await p.evaluate(() => { const a = document.querySelector('.mo-aviso'); return a && a.classList.contains('ab') ? a.textContent : ''; })];
      await p.evaluate(k => localStorage.setItem(k, '45'), MARCA);
      await Promise.all([p.waitForURL(/\/isla\/$/, { timeout: 20000 }), p.evaluate(s => document.querySelector(s).click(), sel).catch(() => {})]);
      conMarca = await p.title() === 'Tenerife Go a través del tiempo';
    } catch (x) { conMarca = false; }
    ok(!!sinMarca && sinMarca[0] && sinMarca[1] === TX.cocheErrorCarga.es && conMarca, m + ': sin conexión pero con el juego descargado, ' + (cuadro ? 'el cuadro de «Más»' : 'la tarjeta del Inicio') + ' sí abre; sin la marca, no', [sinMarca, conMarca, p.url()]);
    await ctx.close();
  }

  /* ── 5. con los modos apagados ── */
  console.log('\n=== 5. con los modos apagados, la bienvenida no pide nada para el juego ===');
  {
    const ctx = await contexto(390, 844), p = await abrir(ctx);
    const suyos = p.pedidos.filter(u => /\/modulos\/modos|\/isla\/|juego/.test(u));
    ok(!suyos.length && await p.evaluate(() => !window.TG_MODOS && !!document.getElementById('v19-welcome-juego').getClientRects().length), 'ni un fichero de los modos ni del juego; y la tarjeta está', suyos);
    await ctx.close();
  }

  /* ── 6. en la app de las tiendas ── */
  console.log('\n=== 6. en la app de las tiendas (la marca TGO_NATIVO): no hay juego ===');
  {
    const ctx = await contexto(390, 844, { nativo: true }), p = await abrir(ctx);
    const n0 = await p.evaluate(() => { const q = id => document.getElementById(id), r = e => e.getBoundingClientRect(); return { nativo: window.TGO_NATIVO, hay: window.tgoJuego.hay(), abre: window.tgoJuego.abrir(), tarjeta: q('v19-welcome-juego').getClientRects().length, hueco: r(q('v19-welcome-cuenta')).top - r(q('v19-welcome-start')).bottom, aqui: location.pathname }; });
    ok(n0.nativo === true && n0.hay === false && n0.abre === false && n0.tarjeta === 0 && n0.hueco < 16 && /index\.html$/.test(n0.aqui), 'la bienvenida: sin tarjeta y sin su hueco (la entrada a la cuenta, pegada a «Comenzar»); tgoJuego dice que no hay y no abre nada', n0);
    await ctx.close();
    const cm = await contexto(390, 844, { nativo: true }), pm = await abrir(cm, 'aventura'); await entrar(pm);
    const vistos = [];
    for (const m of MODOS) { await pm.evaluate(x => { TG_MODOS.aplicar(x, true); TG_MODOS.ir('inicio'); }, m); await espera(pm, 60); const a = await pm.evaluate(() => document.querySelectorAll('#mo-inicio .mo-jg').length); await pm.evaluate(() => TG_MODOS.ir('mas')); await espera(pm, 60); vistos.push([m, a, await pm.evaluate(() => document.querySelectorAll('#mo-mas [data-f="juego"]').length), await pm.evaluate(() => document.querySelectorAll('#mo-mas .mo-az').length)]); }
    ok(vistos.every(v => v[1] === 0 && v[2] === 0 && v[3] > 15) && !pm.pedidos.some(u => /juego-portada|\/isla\//.test(u)), 'los tres modos: ni tarjeta en el Inicio ni cuadro en «Más» (lo demás, en su sitio), y la portada no se pide', vistos);
    await cm.close();
  }

  /* ── 7. el perfil de siempre ── */
  console.log('\n=== 7. el perfil de siempre: «Cuenta», sin el botón ===');
  {
    const ctx = await contexto(390, 844), p = await abrir(ctx); await entrar(p);
    await p.evaluate(() => abrirPerfil()); await p.waitForSelector('#tgp-tab-cuenta', { state: 'visible', timeout: 30000 }); await p.click('#tgp-tab-cuenta'); await espera(p, 200);
    const c = await p.evaluate(() => { const pe = document.getElementById('tgp-p-cuenta'); return { boton: !!document.getElementById('tgp-juego') || !!document.querySelector('#tgp-p-cuenta a[href*="isla"]'), primera: pe.firstElementChild && pe.firstElementChild.id, seVe: pe.getClientRects().length > 0 }; });
    ok(!c.boton && c.primera === 'tgp-cuenta' && c.seVe, 'en «Cuenta» ya no hay botón del juego; la primera tarjeta es la de la cuenta', c);
    await ctx.close();
  }

  console.log('\n=== 8. errores de página ===');
  ok(!errores.length, 'ninguno', errores);
  await b.close();
  console.log('\nprobar_juego.js: ' + bien + ' bien, ' + malos + ' mal');
  process.exit(malos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
