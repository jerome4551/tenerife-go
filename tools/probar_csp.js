#!/usr/bin/env node
/* probar_csp.js — la política de seguridad de contenido (CSP) de la app y de sus tres páginas fijas
 * (6 de diciembre de 2026; auditoría del 4-12, B3 y B4).
 *
 * B3: la de index.html dejaba conectar con «https://*.supabase.co»: con el proyecto de Supabase de cualquiera.
 *     Ahora nombra el de la app, en https y en wss.
 * B4: 404.html, borrar-cuenta.html y privacidad.html no llevaban ninguna. Ahora llevan la suya, cerrada: no piden
 *     nada fuera, y su estilo y su guion pasan por la huella sha256 de su texto (tools/pagina_fija.py, meta_csp).
 *
 * Sin navegador (lo que se lee en los ficheros):
 *   · index.html: una sola CSP; el proyecto de Supabase de connect-src es el de SUPABASE_URL y el de la clave pública,
 *     en https y en wss, y no hay ninguna otra fuente de Supabase ni más comodines que los de Wikipedia; sin
 *     «unsafe-eval» ni guiones de fuera; y lo demás, como estaba (object-src, frame-src, base-uri, form-action);
 *   · cada página fija: una sola CSP, delante de todo lo que carga; default-src 'none'; las huellas de script-src
 *     y de style-src son las de su <script> y su <style>, ni una más ni una menos; y nada que esa política no deje
 *     (atributos style, manejadores on…, hojas o guiones de fuera, marcos, formularios).
 * Con navegador (Chromium, con la app servida en PUERTO; ningún nombre de fuera resuelve: la red no se toca):
 *   · cada página fija se ve y funciona con su política puesta (su estilo, su idioma, su título, su icono, sin
 *     ningún aviso de la política), también 404.html en una dirección rota de tres niveles; y la política manda
 *     de verdad: un guion, un estilo, un manejador, una petición o una imagen que no son suyos no pasan;
 *   · la app arranca sin que su política le pare nada; puede hablar con su proyecto de Supabase (https y wss) y no
 *     con el de otro.
 *
 *     node tools/probar_csp.js PUERTO              (lo corre auditar.sh)
 *     node tools/probar_csp.js --sin-navegador     solo lo que se lee en los ficheros
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const RAIZ = path.dirname(__dirname);
const ARG = process.argv.slice(2);
const PUERTO = ARG.find(a => /^\d+$/.test(a)) || '8766';
const SIN_NAVEGADOR = ARG.includes('--sin-navegador');
const SITIO = 'http://127.0.0.1:' + PUERTO + '/';
const PAGINAS = ['404.html', 'borrar-cuenta.html', 'privacidad.html'];
/* Los únicos comodines de connect-src: Wikipedia tiene un subdominio por idioma (es., en., zh.…) y las fotos
   y sus datos salen de varios de wikimedia.org. Otro comodín tiene que justificarse aquí. */
const COMODINES = ['https://*.wikipedia.org', 'https://*.wikimedia.org'];

let fallos = 0, hechos = 0;
function ok(c, txt, det) {
  hechos++;
  if (c) console.log('  OK  ' + txt);
  else { fallos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + (typeof det === 'string' ? det : JSON.stringify(det)) : '')); }
}
const leer = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');

/* Las CSP de un documento (el content de cada <meta>), y una CSP en {directiva: [fuentes]}. */
function politicas(html) {
  return [...html.matchAll(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]*)"\s*\/?>/g)].map(m => ({ texto: m[1], pos: m.index }));
}
function directivas(texto) {
  const d = {};
  for (const trozo of texto.split(';').map(s => s.trim()).filter(Boolean)) {
    const [nombre, ...fuentes] = trozo.split(/\s+/);
    d[nombre] = (d[nombre] || []).concat(fuentes);
  }
  return d;
}
/* La huella que pide la CSP: sha256 del texto de dentro de la etiqueta, como lo deja el analizador de HTML
   (un fichero con CRLF se lee con LF). */
const huella = t => "'sha256-" + crypto.createHash('sha256').update(t.replace(/\r\n?/g, '\n'), 'utf8').digest('base64') + "'";
const iguales = (a, b) => a.length === b.length && [...a].sort().join(' ') === [...b].sort().join(' ');

console.log('=== index.html: la CSP nombra el proyecto de Supabase de la app, y nada más de Supabase ===');
const index = leer('index.html');
const pi = politicas(index);
ok(pi.length === 1, 'index.html lleva una CSP, y solo una', pi.length);
const D = directivas(pi.length ? pi[0].texto : '');
const mUrl = index.match(/const SUPABASE_URL\s*=\s*'https:\/\/(([a-z0-9]+)\.supabase\.co)'/);
const HOST = mUrl ? mUrl[1] : 'no-encontrado.invalid', REF = mUrl ? mUrl[2] : '';
ok(!!mUrl, 'index.html dice cuál es su proyecto de Supabase (const SUPABASE_URL)', HOST);
{
  const k = index.match(/const SUPABASE_ANON_KEY\s*=\s*'[A-Za-z0-9_-]+\.([A-Za-z0-9_-]+)\.[A-Za-z0-9_-]+'/);
  let datos = {};
  try { datos = JSON.parse(Buffer.from(k[1], 'base64url').toString('utf8')); } catch (e) {}
  ok(datos.ref === REF && datos.role === 'anon', 'la clave que va en la app es la pública («anon») y de ese mismo proyecto', { ref: datos.ref, role: datos.role });
}
const con = D['connect-src'] || [];
ok(con.includes('https://' + HOST) && con.includes('wss://' + HOST), 'connect-src deja hablar con ese proyecto, en https y en wss', con.filter(s => /supabase/.test(s)).join(' '));
{
  const deSupabase = Object.entries(D).flatMap(([n, fs_]) => fs_.filter(s => /supabase/i.test(s)).map(s => n + ' ' + s));
  ok(deSupabase.length === 2 && deSupabase.every(s => s === 'connect-src https://' + HOST || s === 'connect-src wss://' + HOST),
     'y no hay ninguna otra fuente de Supabase en toda la política (ni «*.supabase.co»)', deSupabase.join(' · '));
  const raras = con.filter(s => s !== "'self'" && !/^(https|wss):\/\/(\*\.)?[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(s));
  ok(con.includes("'self'") && raras.length === 0, 'connect-src: cada fuente es un dominio con https o wss (ni «https:» a secas, ni «*», ni http)', raras.join(' '));
  const comodines = con.filter(s => s.includes('*'));
  ok(comodines.every(s => COMODINES.includes(s)), 'connect-src: los únicos comodines son los de Wikipedia', comodines.join(' '));
}
ok(iguales(D['default-src'] || [], ["'self'"]), "default-src 'self': lo que no se nombra, solo de casa", (D['default-src'] || []).join(' '));
ok(iguales(D['script-src'] || [], ["'self'", "'unsafe-inline'"]), "script-src: solo guiones de casa (con 'unsafe-inline', que la app necesita), ninguno de fuera y sin 'unsafe-eval'", (D['script-src'] || []).join(' '));
ok(!/'unsafe-eval'|'wasm-unsafe-eval'/.test(pi.length ? pi[0].texto : ''), "sin 'unsafe-eval' en ninguna directiva");
for (const [n, v] of [['object-src', "'none'"], ['frame-src', "'none'"], ['base-uri', "'self'"], ['form-action', "'self'"]])
  ok(iguales(D[n] || [], [v]), n + ' ' + v + ', como estaba', (D[n] || []).join(' '));

console.log('=== las tres páginas fijas: su CSP, con la huella de su estilo y de su guion ===');
const PAG = {};
for (const pag of PAGINAS) {
  const html = leer(pag);
  PAG[pag] = html;
  const ps = politicas(html);
  ok(ps.length === 1, pag + ': lleva una CSP, y solo una', ps.length);
  if (!ps.length) continue;
  const primera = html.search(/<(style|script|link|img|iframe|object|embed|base|form)\b/);
  ok(ps[0].pos < primera, pag + ': va delante de todo lo que la página carga o ejecuta (lo de antes no lo cubriría)', ps[0].pos + ' / ' + primera);
  const d = directivas(ps[0].texto);
  ok(iguales(d['default-src'] || [], ["'none'"]), pag + ": default-src 'none': lo que no se nombra no pasa", (d['default-src'] || []).join(' '));
  const guiones = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
  const estilos = [...html.matchAll(/<style\b([^>]*)>([\s\S]*?)<\/style>/g)];
  ok(guiones.length > 0 && guiones.every(m => !/\bsrc\s*=/.test(m[1])) && iguales(d['script-src'] || [], [...new Set(guiones.map(m => huella(m[2])))]),
     pag + ': script-src es la huella de su guion, y nada más (sin «unsafe-inline» ni dominios)', (d['script-src'] || []).join(' '));
  ok(estilos.length > 0 && iguales(d['style-src'] || [], [...new Set(estilos.map(m => huella(m[2])))]),
     pag + ': style-src es la huella de su estilo, y nada más', (d['style-src'] || []).join(' '));
  ok(iguales(d['img-src'] || [], ["'self'"]), pag + ": img-src 'self': el icono, que es de casa", (d['img-src'] || []).join(' '));
  ok(iguales(d['base-uri'] || [], ["'none'"]) && iguales(d['form-action'] || [], ["'none'"]), pag + ": base-uri 'none' y form-action 'none'");
  ok(Object.keys(d).sort().join(' ') === 'base-uri default-src form-action img-src script-src style-src', pag + ': y ninguna directiva más', Object.keys(d).sort().join(' '));
  /* lo que esa política no dejaría: si la página lo llevara, se rompería sin avisar */
  const etiquetas = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '').match(/<[a-zA-Z][^>]*>/g) || [];
  const conEstilo = etiquetas.filter(t => /\sstyle\s*=/.test(t)), conManejador = etiquetas.filter(t => /\son[a-z]+\s*=/.test(t));
  ok(conEstilo.length === 0 && conManejador.length === 0, pag + ': ninguna etiqueta con style="…" ni con un manejador on…="…" (la política no los deja)',
     conEstilo.concat(conManejador).slice(0, 3).join(' '));
  const cargan = etiquetas.filter(t => /^<(iframe|object|embed|base|form|video|audio|source|track)\b/i.test(t) || /^<link\b(?![^>]*\brel="icon")/i.test(t) || /\bhref\s*=\s*"\s*javascript:/i.test(t));
  ok(cargan.length === 0, pag + ': sin marcos, formularios, hojas de estilo de fuera ni enlaces «javascript:»', cargan.slice(0, 3).join(' '));
  const imagenes = etiquetas.filter(t => /^<(img|link)\b/i.test(t)).map(t => (t.match(/\b(?:src|href)="([^"]*)"/) || [])[1]);
  ok(imagenes.length > 0 && imagenes.every(u => u && !/^[a-z]+:|^\/\//i.test(u)), pag + ': sus imágenes son de casa', imagenes.join(' '));
}

async function conNavegador() {
  let chromium;
  try { chromium = require('playwright').chromium; } catch (e) { chromium = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright').chromium; }
  /* Ningún nombre de fuera resuelve: lo que la política deja pasar falla en la red sin salir de la máquina, y lo
     que para, lo dice el navegador con su aviso (securitypolicyviolation), que es lo que se cuenta. */
  const nav = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium', args: ['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'] });
  const VIGIA = () => {
    window.__csp = [];
    document.addEventListener('securitypolicyviolation', e => window.__csp.push({ d: e.effectiveDirective, u: e.blockedURI }));
  };
  const abrir = async (antes) => {
    const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', locale: 'es-ES' });
    await ctx.addInitScript(VIGIA);
    const pg = await ctx.newPage();
    const errores = [];
    pg.on('pageerror', e => errores.push(e.message));
    if (antes) await antes(pg, ctx);
    return { ctx, pg, errores };
  };

  console.log('=== las tres páginas fijas, en el navegador, con su política puesta ===');
  const mirar = () => ({
    csp: window.__csp.slice(),
    fondo: getComputedStyle(document.body).backgroundColor,
    visibles: [...document.querySelectorAll('.idioma')].filter(s => getComputedStyle(s).display !== 'none').map(s => s.id),
    lang: document.documentElement.lang,
    titulo: document.title,
    icono: (document.querySelector('.marca img') || {}).naturalWidth || 0
  });
  const titulos = pag => { const o = {}; for (const m of PAG[pag].matchAll(/<section class="idioma" id="([a-z]+)" lang="([^"]+)" data-titulo="([^"]*)"/g)) o[m[1]] = { lang: m[2], titulo: m[3].replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&') }; return o; };
  for (const pag of PAGINAS) {
    const T = titulos(pag);
    {
      const { ctx, pg, errores } = await abrir();
      await pg.goto(SITIO + pag + '#en', { waitUntil: 'load' });
      await pg.waitForTimeout(150);
      const v = await pg.evaluate(mirar);
      ok(v.csp.length === 0 && errores.length === 0, pag + ': abre sin que su política pare nada y sin errores', { csp: v.csp, errores });
      ok(v.fondo === 'rgb(15, 17, 23)' && v.visibles.join() === 'en', pag + ': su estilo se aplica (el fondo oscuro, y a la vista solo el idioma pedido)', { fondo: v.fondo, visibles: v.visibles });
      ok(v.lang === T.en.lang && v.titulo === T.en.titulo, pag + ': su guion corre (pone el idioma y el título de la página)', { lang: v.lang, titulo: v.titulo });
      ok(v.icono > 0, pag + ': su icono carga', v.icono);
      /* y la política manda de verdad: lo que no es de la página no pasa */
      const r = await pg.evaluate(async () => {
        const o = {}, n0 = window.__csp.length;
        const s = document.createElement('script'); s.textContent = 'window.__colado = 1'; document.head.appendChild(s);
        o.guion = window.__colado === undefined;
        const sf = document.createElement('script'); sf.src = '/sw.js'; document.head.appendChild(sf);
        const st = document.createElement('style'); st.textContent = 'body { background: rgb(1, 2, 3) !important; }'; document.head.appendChild(st);
        o.estilo = getComputedStyle(document.body).backgroundColor !== 'rgb(1, 2, 3)';
        const b = document.createElement('button'); b.setAttribute('onclick', 'window.__colado = 2'); document.body.appendChild(b); b.click();
        o.manejador = window.__colado === undefined;
        const d = document.createElement('div'); d.setAttribute('style', 'position: fixed; width: 321px'); document.body.appendChild(d);
        o.atributo = getComputedStyle(d).width !== '321px';
        o.peticion = await fetch(location.pathname).then(() => false, () => true);
        o.imagen = await new Promise(res => { const im = new Image(); im.onload = () => res(false); im.onerror = () => res(true); im.src = 'https://otro.sitio.invalid/x.png'; });
        await new Promise(res => setTimeout(res, 250));
        o.dir = [...new Set(window.__csp.slice(n0).map(x => x.d))].sort();
        return o;
      });
      ok(r.guion && r.manejador && r.dir.includes('script-src-elem') && r.dir.includes('script-src-attr'), pag + ': un guion que no es el suyo no corre (ni en línea, ni de un fichero, ni en un «onclick»)', r);
      ok(r.estilo && r.atributo && r.dir.includes('style-src-elem') && r.dir.includes('style-src-attr'), pag + ': un estilo que no es el suyo no se aplica (ni en un <style> ni en un atributo)', r);
      ok(r.peticion && r.dir.includes('connect-src'), pag + ': desde la página no sale ninguna petición, ni a casa', r);
      ok(r.imagen && r.dir.includes('img-src'), pag + ': una imagen de fuera no carga', r);
      await ctx.close();
    }
    {
      /* sin almohadilla, el guion lleva al idioma de la app (tg_lang) */
      const { ctx, pg, errores } = await abrir(async (_pg, c) => { await c.addInitScript(() => { try { localStorage.setItem('tg_lang', 'fr'); } catch (e) {} }); });
      await pg.goto(SITIO + pag, { waitUntil: 'load' });
      await pg.waitForTimeout(200);
      const v = await pg.evaluate(mirar);
      ok(pg.url().endsWith('#fr') && v.visibles.join() === 'fr' && v.lang === T.fr.lang && v.titulo === T.fr.titulo && v.csp.length === 0 && errores.length === 0,
         pag + ': sin almohadilla, abre en el idioma de la app (francés), sin avisos de la política', { url: pg.url(), v, errores });
      await ctx.close();
    }
  }
  {
    /* GitHub Pages enseña 404.html en la dirección rota, sea la que sea: tres niveles más abajo, igual */
    const { ctx, pg, errores } = await abrir(async p => {
      await p.route('**/enlace/roto/de-tres-niveles', r => r.fulfill({ status: 404, contentType: 'text/html; charset=utf-8', body: PAG['404.html'] }));
    });
    await pg.goto(SITIO + 'enlace/roto/de-tres-niveles#de', { waitUntil: 'load' });
    await pg.waitForTimeout(150);
    const v = await pg.evaluate(mirar);
    ok(v.csp.length === 0 && errores.length === 0 && v.icono > 0 && v.visibles.join() === 'de' && v.fondo === 'rgb(15, 17, 23)',
       '404.html, servida en una dirección rota de tres niveles: igual (estilo, idioma e icono, sin avisos de la política)', { v, errores });
    await ctx.close();
  }

  console.log('=== la app, en el navegador: habla con su proyecto de Supabase y no con el de otro ===');
  {
    const AJENO = 'otro-proyecto.supabase.co';
    const { ctx, pg, errores } = await abrir(async (p, c) => {
      await c.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tenerife.welcome.seen', '1'); } catch (e) {} });
      /* Las dos responden lo mismo, un 200: si la política no parase la ajena, llegaría y se vería aquí. A las
         tablas (/rest/v1/) se contesta una lista vacía, que es lo que la app espera de ellas al arrancar. */
      for (const h of [HOST, AJENO])
        await p.route('https://' + h + '/**', r => r.fulfill({ status: 200, contentType: 'application/json',
          headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' },
          body: new URL(r.request().url()).pathname.startsWith('/rest/v1/') ? '[]' : '{}' }));
    });
    await pg.goto(SITIO + 'index.html', { waitUntil: 'load' });
    await pg.waitForFunction(() => typeof setLang === 'function' && typeof places !== 'undefined', null, { timeout: 60000 });
    await pg.waitForTimeout(2500);
    const arranque = await pg.evaluate(() => window.__csp.slice());
    ok(arranque.length === 0, 'la app arranca sin que su política le pare nada', arranque.slice(0, 5));
    const r = await pg.evaluate(async ([suyo, ajeno]) => {
      const o = {}, n0 = window.__csp.length;
      const pedir = h => fetch('https://' + h + '/auth/v1/health').then(x => x.status, () => 'parada');
      const enchufe = h => new Promise(res => {
        let w;
        try { w = new WebSocket('wss://' + h + '/realtime/v1/websocket?vsn=1.0.0'); } catch (e) { return res('parada'); }
        w.onopen = () => { w.close(); res('abierto'); };
        w.onerror = () => res('error');
        setTimeout(() => res('nada'), 4000);
      });
      o.suyo = await pedir(suyo);
      o.ajeno = await pedir(ajeno);
      o.wsSuyo = await enchufe(suyo);
      o.wsAjeno = await enchufe(ajeno);
      await new Promise(res => setTimeout(res, 300));
      o.vio = window.__csp.slice(n0);
      return o;
    }, [HOST, AJENO]);
    const paradas = r.vio.filter(v => v.d === 'connect-src').map(v => v.u);
    ok(r.suyo === 200 && !paradas.some(u => u.includes(HOST)), 'con su proyecto de Supabase habla (https://' + HOST + ', y su wss tampoco lo para la política)', r);
    ok(r.ajeno === 'parada' && paradas.some(u => /^https:\/\/otro-proyecto\.supabase\.co/.test(u)), 'una petición al proyecto de Supabase de otro no sale: la política la para', r);
    ok(paradas.some(u => /^wss:\/\/otro-proyecto\.supabase\.co/.test(u)), 'y una conexión wss al proyecto de otro, tampoco', r);
    ok(errores.length === 0, 'sin errores de página', errores.slice(0, 3));
    await ctx.close();
  }
  await nav.close();
}

(async () => {
  if (!SIN_NAVEGADOR) await conNavegador();
  console.log('\n' + hechos + ' comprobaciones, ' + fallos + ' mal' + (SIN_NAVEGADOR ? ' (sin navegador)' : ''));
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
