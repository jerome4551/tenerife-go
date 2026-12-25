#!/usr/bin/env node
/* probar_cuenta.js — la página de la cuenta (5 de diciembre de 2026, nota 105).
 *
 * POR QUÉ EXISTE. Jerome, 5-12, al ver «He olvidado mi contraseña» en la ventana de la cuenta: «la página debe
 * estar más guapa […] Algo guapo visualmente es importante». Desde ese día la cuenta es una página: arriba, la
 * escena (el Teide de noche sobre el mar de nubes, la que escribe tools/escena_cuenta.py); abajo, la hoja con los
 * formularios; y en la bienvenida, debajo de «Comenzar», «Iniciar sesión o crear cuenta». Que sea guapa no lo mide
 * una máquina; que el dibujo no pise el nombre, que nada se salga, que todo se pueda leer y tocar, y que no se mueva
 * nada cuando el sistema pide menos movimiento, sí. Eso es lo que mira.
 *
 * CÓMO. Con un Supabase de mentira (las peticiones a …/auth/v1/ y …/rest/v1/ se contestan aquí; nada sale a la
 * red) y con los textos de index.html tal cual están. QUÉ MIRA:
 *   · las pantallas: cada una (entrar, crear la cuenta, invitado, pedir el enlace, la contraseña nueva y la sesión
 *     iniciada) con su título, sus pestañas —solo en entrar y crear la cuenta, y dicen cuál está puesta—, su frase,
 *     su salida y UN solo botón dorado macizo; los caminos entre ellas; y lo que el código esconde, escondido;
 *   · la página y el dibujo, en nueve tamaños (de 320 × 568 a un escritorio): la escena y la hoja llenan la
 *     pantalla; las siete capas llevan el mismo dibujo, a la misma escala y en el mismo sitio, y ninguna es más
 *     grande que la escena; el monte asoma entero entre el nombre y la hoja; la luna no toca ni el nombre ni la
 *     ✕; el cielo y las nubes llegan a los dos lados; y entrar, en castellano, cabe sin deslizar desde 375 × 664.
 *     En pantallas anchas, una columna en el centro, y fuera de ella se cierra;
 *   · en un iPhone, con lo que tapa el teléfono (arriba, la barra, la muesca o la isla; abajo, la raya): la ✕ y
 *     el nombre bajan lo de arriba; lo último que se toca queda por encima de lo de abajo; y el monte no pisa el
 *     nombre ni en la pantalla más larga (la escena en su mínimo), tampoco donde el navegador no sabe medir la
 *     escena (Safari anterior al 16). En columna, la página queda entre lo uno y lo otro, sin apartarse de nada;
 *   · sin conexión, con el cartel de la app arriba del todo y por encima de todo: la ✕ y el nombre bajan lo que
 *     el cartel mida (también si ya estaba al cargar, si crece o si cambia de alto), la ✕ se puede tocar, y al
 *     volver la conexión todo vuelve a su sitio. En un teléfono con muesca, el cartel empieza debajo de ella —su
 *     texto se lee; hasta la nota 155 quedaba detrás—, y la ✕ y el nombre, debajo del cartel. En columna, la
 *     página empieza debajo del cartel;
 *   · la ✕: a mano aunque la página se deslice, de 44 px, y cierra; «Escape» también;
 *   · el ojo de las tres contraseñas: enseña y tapa, dice lo que es, se tapa solo al cambiar de pantalla y al
 *     cerrar, y no pisa lo escrito; quien lo toca mientras escribe sigue en su campo; y se acciona con el teclado;
 *   · los once idiomas, a 320 px: sus textos, nada fuera de la hoja ni cortado, y lo que se toca, de 44 px;
 *   · el contraste de cada texto con su fondo: 4,5 o más;
 *   · lo que se mueve: la luna, las estrellas, las nubes y la hoja, cada cosa en su capa y solo con «transform» y
 *     «opacity»; las nubes, sin dejar ver el borde en ningún extremo de su deriva; acabada la entrada, solo
 *     sigue lo que no acaba (la hoja, la luna y las estrellas sueltan su capa); y nada, si el sistema pide
 *     menos movimiento, ni con la página cerrada;
 *   · la entrada de la bienvenida: solo para quien no ha iniciado sesión (y solo si hay Supabase), sin que la
 *     pantalla salte al aparecer, en los once idiomas, de 44 px, y abre la cuenta;
 *   · y ningún error de página.
 * Que index.html lleva la escena que sale de tools/escena_cuenta.py lo mira esa herramienta (--comprobar).
 *
 *     node tools/probar_cuenta.js [puerto]                      (auditar.sh)
 */
'use strict';
/* Playwright: el de esta maquina, o el que diga TGO_PLAYWRIGHT (en GitHub) */
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const fs = require('fs'), path = require('path');
const ARG = process.argv[2] || '8766';
const BASE = 'http://127.0.0.1:' + ARG + '/index.html';
const ORIGEN = new URL(BASE).origin;
const RAIZ = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
const IDIOMAS = ((html.match(/SUPPORTED_LANGS\s*=\s*\[([^\]]*)\]/) || [, ''])[1])
  .split(',').map(x => x.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);

/* Las tres filas, leídas del fuente: el Object.assign(UI_TX, {…}) que trae «authLema» */
const CLAVES = ['authLema', 'bienvenidaCuenta', 'authVerContrasena'];
const TX = (() => {
  const i = html.indexOf('"authLema"');
  if (i < 0) return null;
  const ini = html.lastIndexOf('Object.assign(UI_TX, {', i), fin = html.indexOf('\n});', i);
  if (ini < 0 || fin < 0) return null;
  try { return (new Function('return ' + html.slice(ini + 'Object.assign(UI_TX, '.length, fin + 2)))(); } catch (e) { return null; }
})();

let fallos = 0, hechas = 0;
const errores = [];
function ok(nombre, bien, detalle) {
  hechas++;
  if (bien) { console.log('  OK    ' + nombre); return true; }
  fallos++;
  console.log('  FALLO ' + nombre + (detalle !== undefined ? ' · ' + (typeof detalle === 'string' ? detalle : JSON.stringify(detalle)) : ''));
  return false;
}

/* una sesión como las de Supabase: un JWT sin caducar (la firma no la mira el navegador) */
const USUARIO = { id: '3f0c1a52-7a0e-4b3e-9d2a-0d5b8a6c1e77', email: 'prueba@tenerifego.app' };
const b64 = o => Buffer.from(typeof o === 'string' ? o : JSON.stringify(o)).toString('base64url');
const AHORA = Math.floor(Date.now() / 1000);
const ACCESO = b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: USUARIO.id, aud: 'authenticated', role: 'authenticated',
  email: USUARIO.email, iat: AHORA, exp: AHORA + 3600, session_id: '0b7e7a0e-55aa-4c11-8f0e-6f1d2c3b4a59' }) + '.' + b64('firma-de-mentira');
const usuario = () => ({ id: USUARIO.id, aud: 'authenticated', role: 'authenticated', email: USUARIO.email,
  email_confirmed_at: '2026-11-01T10:00:00Z', app_metadata: { provider: 'email', providers: ['email'] }, user_metadata: {},
  identities: [], created_at: '2026-11-01T10:00:00Z', updated_at: '2026-12-04T10:00:00Z' });
const sesion = () => ({ access_token: ACCESO, token_type: 'bearer', expires_in: 3600, expires_at: AHORA + 3600, refresh_token: 'refresco-de-mentira', user: usuario() });
const VUELTA = '#access_token=' + ACCESO + '&expires_at=' + (AHORA + 3600) + '&expires_in=3600&refresh_token=refresco-de-mentira&token_type=bearer&type=recovery';
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
const CLAVE = 'Barranco-de-Masca-2026';

let browser;
/* Una página, con su Supabase de mentira. op: ancho, alto, quieto (el sistema pide menos movimiento), dentro (llega
   con la sesión iniciada), sinSupabase (la librería no carga), url, raton (un escritorio: con ratón y sin dedo),
   tapa ([arriba, abajo]: lo que tapa el teléfono, en px; lo que en la página es env(safe-area-inset-*)), sinRed
   (la app se cree sin conexión desde antes de cargar: navigator.onLine dice que no). */
async function abrir(L, op) {
  op = op || {};
  const ancho = op.ancho || 390;
  const ctx = await browser.newContext({ viewport: { width: ancho, height: op.alto || 844 }, isMobile: !op.raton, hasTouch: !op.raton,
    locale: 'es-ES', serviceWorkers: 'block', reducedMotion: op.quieto === false ? 'no-preference' : 'reduce' });
  const p = await ctx.newPage();
  p.on('pageerror', e => errores.push((L || '') + ' ' + (op.nombre || '') + ' ' + e.message));
  if (op.tapa) {
    /* si este Chromium no supiera hacerlo, lo dice la primera comprobación de cada teléfono, que lo mide */
    try { await (await ctx.newCDPSession(p)).send('Emulation.setSafeAreaInsetsOverride', { insets: { top: op.tapa[0], bottom: op.tapa[1], left: 0, right: 0 } }); } catch (e) {}
  }
  /* fuera, solo la propia web… */
  await p.route(u => new URL(u).origin !== ORIGEN, r => r.abort());
  if (op.sinSupabase) await p.route('**/vendor/supabase.js', r => r.abort());
  /* …y Supabase, que se contesta aquí */
  await p.route(u => { const x = new URL(u); return x.origin !== ORIGEN && /\/rest\/v1\//.test(x.pathname); },
    r => r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'application/json' }, CORS), body: /\/rpc\//.test(r.request().url()) ? 'false' : '[]' }));
  await p.route(u => { const x = new URL(u); return x.origin !== ORIGEN && /\/auth\/v1\//.test(x.pathname); }, async r => {
    const q = r.request(), u = new URL(q.url()), m = q.method(), camino = u.pathname.replace(/^.*\/auth\/v1\//, '');
    const json = (estado, cuerpo) => r.fulfill({ status: estado, headers: Object.assign({ 'content-type': 'application/json' }, CORS), body: JSON.stringify(cuerpo) });
    if (m === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (camino === 'token' && m === 'POST') {
      let cuerpo = null; try { cuerpo = JSON.parse(q.postData() || 'null'); } catch (e) {}
      if (u.searchParams.get('grant_type') === 'password' && (!cuerpo || cuerpo.password !== CLAVE))
        return json(400, { code: 400, error_code: 'invalid_credentials', msg: 'Invalid login credentials' });
      return json(200, sesion());
    }
    if (camino === 'user') return json(200, usuario());
    if (camino === 'recover') return json(200, {});
    if (camino === 'logout') return r.fulfill({ status: 204, headers: CORS });
    return json(400, { code: 400, error_code: 'validation_failed', msg: 'no esperado por el control' });
  });
  await p.addInitScript(s => {
    try { localStorage.setItem('tenerife.tour.seen', '99'); if (s) localStorage.setItem('tenerife-go-auth', s); } catch (e) {}
  }, op.dentro ? JSON.stringify(sesion()) : null);
  if (op.sinRed) await p.addInitScript(() => { try { Object.defineProperty(Navigator.prototype, 'onLine', { configurable: true, get: () => false }); } catch (e) {} });
  await p.goto(op.url || BASE, { waitUntil: 'load' });
  await p.waitForFunction(() => window.AppAuth && typeof window.setLang === 'function' && typeof window.openAuthModal === 'function' &&
    (window.AppAuth.isReady() || !window.supabase), null, { timeout: 20000 });
  if (L) await p.evaluate(l => window.setLang(l), L);
  await p.evaluate(() => document.fonts && document.fonts.ready);
  await p.waitForTimeout(250);
  return { ctx, p };
}
const espera = (p, f, arg, ms) => p.waitForFunction(f, arg, { timeout: ms || 8000 }).then(() => true, () => false);
const activo = (p, id, ms) => espera(p, i => { const e = document.getElementById(i); return !!e && e.classList.contains('active') && document.getElementById('auth-modal-backdrop').classList.contains('show'); }, id, ms);
const pausa = (p, ms) => p.waitForTimeout(ms || 150);
/* entrar con la cuenta de mentira: la página se cierra sola al poco, y se vuelve a abrir en «Sesión iniciada» */
async function entrar(p) {
  await p.fill('#auth-login-email', USUARIO.email);
  await p.fill('#auth-login-password', CLAVE);
  await p.click('#auth-login-submit');
  await espera(p, () => window.AppAuth.isLoggedIn());
  await espera(p, () => !document.getElementById('auth-modal-backdrop').classList.contains('show'));
  await p.evaluate(() => window.openAuthModal());
  return activo(p, 'auth-form-logged');
}

/* lo que se ve de la hoja */
const pantalla = p => p.evaluate(() => {
  const q = id => document.getElementById(id);
  const ve = e => { if (!e) return false; const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
  const hoja = q('auth-modal');
  const macizos = [...hoja.querySelectorAll('button')].filter(ve).filter(b => /gradient/.test(getComputedStyle(b).backgroundImage)).map(b => b.id);
  return { abierta: q('auth-modal-backdrop').classList.contains('show'), vista: hoja.getAttribute('data-vista'), titulo: q('auth-modal-title').textContent,
    pestanas: ve(q('auth-tabs')), entrar: q('auth-tab-login').getAttribute('aria-pressed'), crear: q('auth-tab-signup').getAttribute('aria-pressed'),
    entrarPuesta: q('auth-tab-login').classList.contains('active'), crearPuesta: q('auth-tab-signup').classList.contains('active'),
    lema: ve(q('auth-lema')), lemaTexto: q('auth-lema').textContent, salida: ve(q('auth-tab-guest')), salidaTexto: q('auth-tab-guest').textContent, macizos,
    formularios: ['login', 'signup', 'guest', 'olvido', 'nueva', 'logged'].filter(n => q('auth-form-' + n).classList.contains('active')) };
});

async function lasPantallas() {
  console.log('\n— las pantallas —');
  let { ctx, p } = await abrir('es', { nombre: 'pantallas' });
  const t = await p.evaluate(() => ({ cuenta: window.t().authModalTitle, invitado: window.t().authTabGuest, olvido: tx('authOlvidoEnlace'), nueva: tx('authNuevaLabel'), lema: tx('authLema') }));
  await p.evaluate(() => window.openAuthModal());
  let s = await pantalla(p);
  ok('la cuenta se abre en «entrar»: su título, la frase, las dos pestañas y la salida', s.abierta && s.vista === 'login' && s.titulo === t.cuenta && s.lema && s.lemaTexto === TX.authLema.es && s.pestanas && s.salida && s.salidaTexto === t.invitado, s);
  ok('  las pestañas dicen cuál está puesta (aria-pressed)', s.entrar === 'true' && s.crear === 'false' && s.entrarPuesta && !s.crearPuesta, s);
  ok('  un solo botón dorado macizo: «Entrar»', s.macizos.join() === 'auth-login-submit', s.macizos);
  const tres = await p.evaluate(() => [...document.querySelectorAll('#auth-tabs button')].map(b => b.id));
  ok('  las pestañas son dos: «Continuar como invitado» ya no es una de ellas', tres.join() === 'auth-tab-login,auth-tab-signup', tres);
  const orden = await p.evaluate(() => { const y = id => document.getElementById(id).getBoundingClientRect().top; return y('auth-login-password') < y('auth-olvido-btn') && y('auth-olvido-btn') < y('auth-login-submit') && y('auth-login-submit') < y('auth-tab-guest'); });
  ok('  de arriba abajo: la contraseña, «¿Ha olvidado su contraseña?», «Entrar» y, al pie, la salida', orden);

  await p.click('#auth-tab-signup');
  s = await pantalla(p);
  ok('crear la cuenta: lo mismo, con su pestaña puesta y su botón', s.vista === 'signup' && s.titulo === t.cuenta && s.lema && s.pestanas && s.salida && s.entrar === 'false' && s.crear === 'true' && s.macizos.join() === 'auth-signup-submit' && s.formularios.join() === 'signup', s);

  await p.click('#auth-tab-guest');
  s = await pantalla(p);
  ok('la salida abre «invitado»: una pantalla propia, sin pestañas, sin la frase y sin la salida', s.vista === 'guest' && s.titulo === t.cuenta && !s.pestanas && !s.lema && !s.salida && s.formularios.join() === 'guest', s);
  ok('  su botón dorado, «Seguir sin cuenta»', s.macizos.join() === 'auth-guest-btn', s.macizos);
  const volver = await p.evaluate(() => { const b = document.getElementById('auth-invitado-volver'); return b ? { texto: b.textContent, quiere: tx('authOlvidoVolver'), alto: b.getBoundingClientRect().height } : null; });
  ok('  y su «Volver a iniciar sesión», de 44 px', !!volver && volver.texto === volver.quiere && volver.alto >= 44, volver);
  await p.click('#auth-invitado-volver');
  s = await pantalla(p);
  ok('  que vuelve a «entrar»', s.vista === 'login' && s.pestanas && s.entrar === 'true' && s.formularios.join() === 'login', s);

  await p.click('#auth-olvido-btn');
  s = await pantalla(p);
  ok('pedir el enlace: su título es su nombre; sin pestañas, sin la frase y sin la salida', s.vista === 'olvido' && s.titulo === t.olvido && !s.pestanas && !s.lema && !s.salida && s.macizos.join() === 'auth-olvido-submit', s);
  await p.evaluate(() => window.setLang('de'));
  await pausa(p, 300);
  const enAleman = await p.evaluate(() => ({ titulo: document.getElementById('auth-modal-title').textContent, quiere: UI_TX.authOlvidoEnlace.de }));
  ok('  al cambiar de idioma, el título sigue siendo el de la pantalla, en el idioma nuevo', enAleman.titulo === enAleman.quiere, enAleman);
  await p.evaluate(() => window.setLang('es'));
  await p.click('#auth-olvido-volver');
  s = await pantalla(p);
  ok('  «Volver» lleva a «entrar», con su título', s.vista === 'login' && s.titulo === t.cuenta && s.pestanas, s);

  ok('se entra, y la cuenta enseña «Sesión iniciada»', await entrar(p));
  s = await pantalla(p);
  ok('  sin pestañas, sin la frase, sin la salida y sin botón dorado macizo', s.vista === 'logged' && s.titulo === t.cuenta && !s.pestanas && !s.lema && !s.salida && s.macizos.length === 0, s);
  const dentro = await p.evaluate(() => {
    const q = id => document.getElementById(id), y = id => q(id).getBoundingClientRect().top, ve = id => { const r = q(id).getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    return { email: q('auth-logged-email').textContent, orden: y('auth-sync-status') < y('auth-push-btn') && y('auth-push-btn') < y('auth-logout-btn') && y('auth-logout-btn') < y('auth-borrar-btn'),
      admin: ve('auth-admin-btn'), caja: ve('auth-borrar-confirm'), adminEstilo: q('auth-admin-btn').getAttribute('style') };
  });
  ok('  el email, y de arriba abajo: la nube, las notificaciones, «Cerrar sesión» y, al final, «Eliminar cuenta»', dentro.email === USUARIO.email && dentro.orden, dentro);
  ok('  lo que el código esconde está escondido: «Administrador» y la confirmación de eliminar', !dentro.admin && !dentro.caja && dentro.adminEstilo === null, dentro);
  await p.click('#auth-borrar-btn');
  const borrar = await p.evaluate(() => { const ve = id => { const r = document.getElementById(id).getBoundingClientRect(); return r.width > 0 && r.height > 0; }; return { caja: ve('auth-borrar-confirm'), enlace: ve('auth-borrar-btn'), si: ve('auth-borrar-si'), no: ve('auth-borrar-no') }; });
  ok('  «Eliminar cuenta» enseña su confirmación y se esconde él', borrar.caja && !borrar.enlace && borrar.si && borrar.no, borrar);
  await p.click('#auth-borrar-no');
  await ctx.close();

  ({ ctx, p } = await abrir('es', { nombre: 'la nueva', url: BASE + VUELTA }));
  ok('al volver del correo, la contraseña nueva', await activo(p, 'auth-form-nueva', 12000));
  s = await pantalla(p);
  ok('  su título es su nombre; sin pestañas, sin la frase y sin la salida, y su botón', s.vista === 'nueva' && s.titulo === t.nueva && !s.pestanas && !s.lema && !s.salida && s.macizos.join() === 'auth-nueva-submit', s);
  await p.fill('#auth-nueva-password', CLAVE);
  await p.click('#auth-nueva-submit');
  await espera(p, () => document.getElementById('auth-nueva-msg').classList.contains('show'));
  const hecho = await p.evaluate(() => { const ve = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }; return { boton: ve(document.getElementById('auth-nueva-submit')), ojo: ve(document.querySelector('#auth-form-nueva .auth-ojo')), caja: document.getElementById('auth-nueva-password').disabled }; });
  ok('  puesta la contraseña, su botón y su ojo se esconden (el campo queda apagado)', !hecho.boton && !hecho.ojo && hecho.caja, hecho);
  await ctx.close();
}

/* la página y el dibujo, medidos con todo quieto */
const medidas = p => p.evaluate(() => {
  const q = id => document.getElementById(id), r = e => { const x = e.getBoundingClientRect(); return { izq: x.left, der: x.right, arr: x.top, aba: x.bottom, ancho: x.width, alto: x.height }; };
  const pagina = q('auth-pagina'), escena = q('auth-escena'), hoja = q('auth-modal');
  const dentro = (capa, forma) => { const a = r(document.querySelector(capa)), b = r(document.querySelector(forma)); return { izq: Math.max(a.izq, b.izq), der: Math.min(a.der, b.der), arr: Math.max(a.arr, b.arr), aba: Math.min(a.aba, b.aba) }; };
  const rango = document.createRange(); rango.selectNodeContents(document.querySelector('.auth-marca'));
  const luna = r(document.querySelector('.ac-luna rect')), cx = (luna.izq + luna.der) / 2, cy = (luna.arr + luna.aba) / 2, radio = luna.ancho * 13 / 60;
  /* las seis capas SVG llevan el mismo dibujo: cada una, su franja (de donde empieza lo suyo a 560), a la misma
     escala, centrada y con el mismo pie. La de las que titilan es la caja de las 390 × 560 unidades de ese dibujo.
     La escala de verdad se mide en el monte, que mide 600 unidades de ancho. */
  const svgs = [...document.querySelectorAll('svg.auth-capa')].map(c => { const x = r(c), vb = c.getAttribute('viewBox').split(' ').map(Number), cs = getComputedStyle(c);
    return { capa: c.classList[1], escala: x.alto / vb[3], pie: x.aba, centro: (x.izq + x.der) / 2, ancho: x.ancho, alto: x.alto, unidades: vb[3], acaba: vb[1] + vb[3], cuadra: vb[0] === 0 && vb[2] === 390 && c.getAttribute('preserveAspectRatio') === 'xMidYMax meet' && cs.overflow === 'hidden' && cs.getPropertyValue('--alto').trim() === String(vb[3]) }; });
  const titilan = r(document.querySelector('.auth-capa.ac-titilan')), monteAncho = document.querySelector('.ac-monte path').getBoundingClientRect().width;
  return { pantalla: { ancho: innerWidth, alto: innerHeight }, pagina: r(pagina), escena: r(escena), hoja: r(hoja), desliza: pagina.scrollHeight - pagina.clientHeight,
    sobraAncho: pagina.scrollWidth - pagina.clientWidth, marca: r(rango), marcaCaja: r(document.querySelector('.auth-marca')), cerrar: r(q('auth-modal-close')),
    monte: r(document.querySelector('.ac-monte path')), salida: r(q('auth-tab-guest')),
    luna: { izq: cx - radio, der: cx + radio, arr: cy - radio, aba: cy + radio },
    /* lo que se ve de cada capa es lo que cae dentro de su caja: el SVG recorta en ella */
    cielo: dentro('.ac-fondo', '.ac-fondo > rect'), estrellas: dentro('.ac-estrellas', '.ac-estrellas > rect'),
    atras: dentro('.ac-nubes-atras', '.ac-nubes-atras g'), delante: dentro('.ac-nubes-delante', '.ac-nubes-delante g'),
    cajaAtras: r(document.querySelector('.ac-nubes-atras')), cajaDelante: r(document.querySelector('.ac-nubes-delante')), pie: getComputedStyle(escena).backgroundImage,
    capas: document.querySelectorAll('.auth-capa').length, svgs, escalaTitilan: titilan.ancho / 390, escalaMonte: monteAncho / 600, titilan,
    escondida: escena.getAttribute('aria-hidden'), nombre: document.querySelector('.auth-marca').textContent };
});
const seTocan = (a, b, aire) => !(a.der + aire <= b.izq || b.der + aire <= a.izq || a.aba + aire <= b.arr || b.aba + aire <= a.arr);

async function laPaginaYElDibujo() {
  console.log('\n— la página y el dibujo, en nueve tamaños —');
  /* [ancho, alto, pantalla, «entrar cabe sin deslizar»] */
  const TAMANOS = [[320, 568, 'login', false], [360, 640, 'login', false], [375, 664, 'login', true], [390, 664, 'signup', true], [390, 844, 'login', true],
    [430, 932, 'olvido', true], [599, 568, 'login', false], [768, 1024, 'login', true], [1280, 800, 'login', true]];
  for (const [ancho, alto, vista, cabe] of TAMANOS) {
    const columna = ancho >= 600, donde = ancho + ' × ' + alto;
    const { ctx, p } = await abrir('es', { nombre: donde, ancho, alto, raton: columna });
    await p.evaluate(() => window.openAuthModal());
    if (vista === 'signup') await p.click('#auth-tab-signup');
    if (vista === 'olvido') await p.click('#auth-olvido-btn');
    await pausa(p, 250);
    const m = await medidas(p);
    if (!columna) ok(donde + ': la página ocupa la pantalla entera', Math.abs(m.pagina.ancho - ancho) < 1 && Math.abs(m.pagina.alto - alto) < 1 && Math.abs(m.pagina.izq) < 1 && Math.abs(m.pagina.arr) < 1, m.pagina);
    else ok(donde + ': la página es una columna en el centro, de 440 px o menos', m.pagina.ancho <= 440 && m.pagina.alto <= 880 && m.pagina.alto <= alto && Math.abs((m.pagina.izq + m.pagina.der) / 2 - ancho / 2) < 1 && Math.abs((m.pagina.arr + m.pagina.aba) / 2 - alto / 2) < 1, m.pagina);
    ok(donde + ': la escena (132 px o más) y la hoja la llenan, y nada se sale por los lados', m.escena.alto >= 131.5 && m.sobraAncho <= 0 &&
      Math.abs(m.escena.arr - m.pagina.arr) < 2 && (m.desliza > 0 || Math.abs(m.hoja.aba - m.pagina.aba) < 2) && Math.abs(m.escena.aba - 30 - m.hoja.arr) < 1.5 &&
      Math.abs(m.hoja.ancho - m.escena.ancho) < 1.5, { escena: m.escena, hoja: m.hoja, desliza: m.desliza, sobraAncho: m.sobraAncho });
    const centro = (m.escena.izq + m.escena.der) / 2, k = m.escalaMonte, pie = m.svgs.length ? m.svgs[0].pie : 0;
    const igual = m.svgs.every(x => x.cuadra && x.acaba === 560 && Math.abs(x.escala - k) < 0.004 && Math.abs(x.pie - pie) < 0.6 && Math.abs(x.centro - centro) < 0.6);
    ok(donde + ': las siete capas llevan el mismo dibujo, a la misma escala y en el mismo sitio; la escena es un adorno (aria-hidden) con el nombre', m.capas === 7 && m.svgs.length === 6 && igual &&
      Math.abs(m.escalaTitilan - k) < 0.004 && Math.abs((m.titilan.izq + m.titilan.der) / 2 - centro) < 0.6 && Math.abs(m.titilan.aba - pie) < 0.6 &&
      m.escondida === 'true' && m.nombre === 'Tenerife Go', { capas: m.capas, escalas: [m.escalaTitilan, k], titilan: m.titilan, svgs: m.svgs });
    /* para componerlas, al navegador le cuesta memoria cada capa entera: ninguna pasa del ancho de la escena (las
       nubes, un 8 % más, para su deriva), y solo el cielo y las estrellas son altas; las demás son una franja */
    const franjas = m.svgs.filter(x => !/^ac-(fondo|estrellas)$/.test(x.capa));
    ok(donde + ': ninguna capa es más ancha que la escena (las nubes, un 8 %), y la luna, el monte y las nubes van en franjas', m.svgs.every(x => x.ancho <= m.escena.ancho * 1.08 + 1 && x.alto <= 701 && k * 390 <= m.escena.ancho + 0.6) &&
      franjas.length === 4 && franjas.every(x => x.unidades <= 200), m.svgs.map(x => x.capa + ' ' + Math.round(x.ancho) + '×' + Math.round(x.alto)));
    ok(donde + ': el monte asoma entero, entre el nombre y la hoja', m.monte.arr >= m.marca.aba + 4 && m.monte.arr + 24 <= m.hoja.arr, { cima: m.monte.arr, nombre: m.marca.aba, hoja: m.hoja.arr });
    ok(donde + ': la luna se ve, y no toca ni el nombre ni la ✕', m.luna.arr >= m.escena.arr && m.luna.aba <= m.hoja.arr && m.luna.izq >= m.escena.izq && !seTocan(m.luna, m.marca, 3) && !seTocan(m.luna, m.cerrar, 3), { luna: m.luna, nombre: m.marca, cerrar: m.cerrar });
    ok(donde + ': el nombre cabe, y no toca la ✕', m.marca.izq >= m.escena.izq + 4 && !seTocan(m.marca, m.cerrar, 6), { nombre: m.marca, cerrar: m.cerrar });
    /* las nubes derivan un 3 % del ancho de su capa a cada lado: tienen que sobrar por los dos */
    const cubre = (x, sobra) => x.izq <= m.escena.izq - sobra + 0.5 && x.der >= m.escena.der + sobra - 0.5;
    const deriva = Math.max(m.cajaAtras.ancho, m.cajaDelante.ancho) * 0.03 + 1;
    ok(donde + ': el cielo y las estrellas llegan a los dos lados y arriba; las dos bandas de nubes, a los dos lados con sitio para derivar; y debajo, el pie de las nubes', cubre(m.cielo, 0) && cubre(m.estrellas, 0) && cubre(m.atras, deriva) && cubre(m.delante, deriva) &&
      (m.cielo.arr <= m.escena.arr + 0.5 || m.cielo.arr <= m.marca.arr - 40) && /rgb\(15, 18, 27\)/.test(m.pie),
      { escena: [m.escena.izq, m.escena.der, m.escena.arr], deriva, cielo: m.cielo, estrellas: [m.estrellas.izq, m.estrellas.der], atras: [m.atras.izq, m.atras.der], delante: [m.delante.izq, m.delante.der], pie: m.pie.slice(0, 80) });
    if (cabe) ok(donde + ': cabe sin deslizar', m.desliza <= 0, m.desliza);
    if (columna) {
      /* fuera de la columna, en lo oscuro, se cierra; dentro, no */
      await p.mouse.click(m.pagina.izq + 20, m.escena.arr + 100);
      const sigue = await p.evaluate(() => document.getElementById('auth-modal-backdrop').classList.contains('show'));
      await p.mouse.click(Math.max(4, m.pagina.izq - 60), alto / 2);
      const cerrada = await p.evaluate(() => !document.getElementById('auth-modal-backdrop').classList.contains('show'));
      ok(donde + ': un clic en la escena no cierra; fuera de la columna, sí', sigue && cerrada, { sigue, cerrada });
    }
    await ctx.close();
  }
}

/* lo que tapa el teléfono, como lo ve la página: [arriba, abajo] */
const tapado = p => p.evaluate(() => { const d = document.createElement('div');
  d.style.cssText = 'position:fixed;left:0;top:0;width:env(safe-area-inset-bottom,0px);height:env(safe-area-inset-top,0px)';
  document.body.appendChild(d); const r = d.getBoundingClientRect(); d.remove(); return [r.height, r.width]; });
/* un navegador que no sabe medir la escena (sin «cqh»): se le quitan las reglas que lo piden. Devuelve cuántas quita */
const sinMedir = p => p.evaluate(() => { let n = 0;
  for (const hoja of document.styleSheets) { let reglas; try { reglas = hoja.cssRules; } catch (e) { continue; }
    for (let i = reglas.length - 1; i >= 0; i--) if (reglas[i] instanceof CSSSupportsRule && /cqh/.test(reglas[i].conditionText)) { hoja.deleteRule(i); n++; } }
  return n; });

/* el dibujo, con algo tapando la pantalla por arriba: el monte, entero entre el nombre y la hoja; la luna, por
   debajo de lo que tapa y sin tocar ni el nombre ni la ✕ */
const monteBien = m => m.monte.arr >= m.marca.aba + 4 && m.monte.arr + 24 <= m.hoja.arr;
const lunaBien = (m, arriba) => m.luna.arr >= m.pagina.arr + arriba && m.luna.aba <= m.hoja.arr && !seTocan(m.luna, m.marca, 3) && !seTocan(m.luna, m.cerrar, 3);
const dibujo = m => ({ escena: m.escena.alto, nombre: [m.marca.arr, m.marca.aba], cima: m.monte.arr, hoja: m.hoja.arr, luna: m.luna, cerrar: [m.cerrar.izq, m.cerrar.arr, m.cerrar.aba] });

/* En la app instalada la página llega a los bordes de la pantalla (viewport-fit=cover), y el teléfono le tapa un
   trozo: arriba, la barra (20 px en un iPhone SE; de 47 a 62 con muesca o con isla); abajo, la raya (34 px). */
async function enUnIphone() {
  console.log('\n— en un iPhone: lo que tapa el teléfono —');
  /* [el teléfono, ancho, alto, lo que tapa arriba, lo que tapa abajo] */
  const TELEFONOS = [['un iPhone SE (375 × 667; arriba, la barra: 20 px)', 375, 667, 20, 0], ['un iPhone 14 (390 × 844; la muesca, 47 px, y la raya, 34)', 390, 844, 47, 34],
    ['un iPhone 16 Pro Max (440 × 956; la isla, 62 px, y la raya, 34)', 440, 956, 62, 34]];
  for (const [nombre, ancho, alto, arriba, abajo] of TELEFONOS) {
    const { ctx, p } = await abrir('es', { nombre, ancho, alto, tapa: [arriba, abajo] });
    const t = await tapado(p);
    if (!ok(nombre + ': el navegador de la prueba hace de ese teléfono', t[0] === arriba && t[1] === abajo, t)) { await ctx.close(); continue; }
    await p.evaluate(() => window.openAuthModal());
    await pausa(p, 250);
    let m = await medidas(p);
    ok('  la ✕ y el nombre bajan lo que mide lo de arriba', Math.abs(m.cerrar.arr - arriba - 10) < 1 && Math.abs(m.marcaCaja.arr - arriba - 21) < 1, { cerrar: m.cerrar.arr, nombre: m.marcaCaja.arr });
    ok('  el monte asoma entero, entre el nombre y la hoja; la luna, por debajo de lo de arriba, no toca ni el nombre ni la ✕', monteBien(m) && lunaBien(m, arriba), dibujo(m));
    ok('  «entrar» cabe sin deslizar: la hoja llega al borde de abajo, y lo último que se toca queda por encima de la raya', m.desliza <= 0 && Math.abs(m.hoja.aba - alto) < 2 && m.salida.alto >= 44 && m.salida.aba <= alto - abajo + 0.5,
      { desliza: m.desliza, hoja: m.hoja.aba, salida: [m.salida.arr, m.salida.aba], raya: alto - abajo });
    /* la pantalla más larga que pueda haber: con la hoja más alta que la pantalla, la escena se queda en su mínimo */
    const larga = await p.addStyleTag({ content: '#auth-modal { min-height: 1500px; }' });
    await pausa(p, 150);
    m = await medidas(p);
    ok('  en una pantalla más larga que el teléfono, la escena se queda en 132 px más lo de arriba, y el monte sigue sin pisar el nombre', m.desliza > 0 && Math.abs(m.escena.alto - 132 - arriba) < 1 && monteBien(m) && lunaBien(m, arriba), dibujo(m));
    /* un navegador que no sabe medir la escena: el dibujo va a un alto fijo, y en las pantallas altas (más de
       820 px), donde es más grande, la escena no baja de 156 px */
    const quitadas = await sinMedir(p), minimo = (alto > 820 ? 156 : 132) + arriba;
    await pausa(p, 150);
    m = await medidas(p);
    ok('  donde el navegador no sabe medir la escena (sin «cqh»), lo mismo: la escena no baja de ' + minimo + ' px, y el monte no pisa el nombre', quitadas >= 1 && Math.abs(m.escena.alto - minimo) < 1 && monteBien(m) && lunaBien(m, arriba), { quitadas, dibujo: dibujo(m) });
    await larga.evaluate(e => e.remove());
    await pausa(p, 150);
    m = await medidas(p);
    ok('  y en «entrar», a su alto, también: el monte, entre el nombre y la hoja, y sin deslizar', m.desliza <= 0 && monteBien(m) && lunaBien(m, arriba), { desliza: m.desliza, dibujo: dibujo(m) });
    await ctx.close();
  }
  /* en columna, la página no llega a los bordes de la pantalla: queda entre lo de arriba y lo de abajo (a 24 px
     de los bordes, o a lo que el aparato tape si es más), y dentro no se aparta de nada (la ✕ a 10 px de su borde
     y el nombre a 21, más el filo de 1 px de la columna) */
  for (const [nombre, ancho, alto, arriba, abajo] of [['un iPhone 14 tumbado (844 × 390; abajo, la raya: 21 px)', 844, 390, 0, 21], ['un iPad (768 × 1024; la barra, 24 px, y la raya, 20)', 768, 1024, 24, 20],
    ['una pantalla ancha y baja a la que le tapan más de 24 px (640 × 600; arriba 40 y abajo 30)', 640, 600, 40, 30]]) {
    const { ctx, p } = await abrir('es', { nombre, ancho, alto, tapa: [arriba, abajo] });
    const t = await tapado(p);
    if (!ok(nombre + ': el navegador de la prueba hace de ese aparato', t[0] === arriba && t[1] === abajo, t)) { await ctx.close(); continue; }
    await p.evaluate(() => window.openAuthModal());
    await pausa(p, 250);
    const m = await medidas(p);
    ok('  la página, en columna, queda entre lo de arriba y lo de abajo, y dentro no se aparta de nada', m.pagina.ancho <= 440 && m.pagina.arr >= arriba && m.pagina.aba <= alto - abajo + 0.5 &&
      Math.abs(m.cerrar.arr - m.pagina.arr - 11) < 1 && Math.abs(m.marcaCaja.arr - m.pagina.arr - 22) < 1 && monteBien(m) && lunaBien(m, 0), { pagina: [m.pagina.arr, m.pagina.aba], cerrar: m.cerrar.arr, nombre: m.marcaCaja.arr, dibujo: dibujo(m) });
    await ctx.close();
  }
}

/* El cartel de «Sin conexión» de la app (#offline-banner): fijo, arriba del todo y por encima de todos los paneles.
   Lo enseña la app al oír «offline» y lo quita 2,5 s después de oír «online»; aquí se le dice lo uno y lo otro. */
const elCartel = p => p.evaluate(() => { const c = document.getElementById('offline-banner'), r = c.getBoundingClientRect();
  const x = document.getElementById('auth-modal-close').getBoundingClientRect(), e = document.elementFromPoint(x.left + x.width / 2, x.top + x.height / 2), a = document.elementFromPoint(12, 6);
  const g = document.createRange(); g.selectNodeContents(document.getElementById('offline-banner-text'));
  return { visible: c.classList.contains('visible'), arr: r.top, aba: r.bottom, alto: r.height, texto: g.getBoundingClientRect().top, encimaDeTodo: !!a && !!a.closest('#offline-banner'), equisLibre: !!e && e.id === 'auth-modal-close',
    apuntado: getComputedStyle(document.documentElement).getPropertyValue('--ac-cartel').trim() }; });
const seCae = async p => { await p.evaluate(() => window.dispatchEvent(new Event('offline')));
  return espera(p, () => { const c = document.getElementById('offline-banner'); return c.classList.contains('visible') && Math.abs(c.getBoundingClientRect().top) < 0.5; }); };
const vuelve = async p => { await p.evaluate(() => window.dispatchEvent(new Event('online')));
  return espera(p, () => { const c = document.getElementById('offline-banner'); return !c.classList.contains('visible') && c.getBoundingClientRect().bottom <= 0.5; }, null, 9000); };

async function sinConexion() {
  console.log('\n— sin conexión: el cartel de la app —');
  /* debajo del cartel, a su distancia de siempre: la ✕ a 10 px y el nombre a 21 (lo apuntado es el alto del cartel, redondeado hacia arriba) */
  const debajo = (m, k) => Math.abs(k.arr) < 0.5 && Math.abs(m.cerrar.arr - Math.ceil(k.alto) - 10) < 1 && Math.abs(m.marcaCaja.arr - Math.ceil(k.alto) - 21) < 1;
  const sitios = (m, k) => ({ cartel: [k.arr, k.aba], apuntado: k.apuntado, cerrar: m.cerrar.arr, nombre: m.marcaCaja.arr, equisLibre: k.equisLibre });
  let { ctx, p } = await abrir('es', { nombre: 'sin conexión' });
  await p.evaluate(() => window.openAuthModal());
  await pausa(p, 250);
  let m = await medidas(p), k = await elCartel(p);
  ok('con conexión no hay cartel, y la ✕ y el nombre están en su sitio (a 10 y a 21 px de arriba)', !k.visible && k.aba <= 0.5 && k.apuntado === '0px' && Math.abs(m.cerrar.arr - 10) < 1 && Math.abs(m.marcaCaja.arr - 21) < 1, sitios(m, k));
  ok('se cae la conexión con la cuenta abierta: la app enseña su cartel, arriba del todo y por encima de la página', await seCae(p) && (k = await elCartel(p)).visible && k.encimaDeTodo && k.aba >= 30, k);
  await pausa(p, 150);
  m = await medidas(p); k = await elCartel(p);
  ok('  la ✕ y el nombre bajan lo que mide el cartel, y la ✕ se puede tocar', debajo(m, k) && k.equisLibre && k.apuntado === Math.ceil(k.alto) + 'px', sitios(m, k));
  ok('  el monte sigue entero entre el nombre y la hoja, y la luna no toca nada', monteBien(m) && lunaBien(m, k.aba), dibujo(m));
  /* el cartel crece (en polaco, y en rumano a 320 px, su texto ocupa dos líneas): aquí, con el doble de texto */
  await p.evaluate(() => { const t = document.getElementById('offline-banner-text'); t.textContent = t.textContent + ' — ' + t.textContent; });
  await pausa(p, 200);
  m = await medidas(p); const alto1 = k.alto; k = await elCartel(p);
  ok('  si el cartel crece (su texto en dos líneas), bajan con él: se mide, no se supone', k.alto >= alto1 + 10 && debajo(m, k) && k.equisLibre && monteBien(m), Object.assign({ antes: alto1, ahora: k.alto }, sitios(m, k)));
  /* cambia de alto sin que el cartel avise (al girar el teléfono, su texto ocupa otras líneas): se mide otra vez
     cuando cambia el tamaño de la pantalla */
  await p.addStyleTag({ content: '#offline-banner { padding-top: 26px !important; }' });
  await p.evaluate(() => window.dispatchEvent(new Event('resize')));
  await pausa(p, 200);
  m = await medidas(p); const alto2 = k.alto; k = await elCartel(p);
  ok('  y al cambiar el tamaño de la pantalla se vuelve a medir', k.alto >= alto2 + 10 && debajo(m, k) && k.equisLibre, Object.assign({ antes: alto2, ahora: k.alto }, sitios(m, k)));
  await p.tap('#auth-modal-close');
  ok('  la ✕ cierra', await p.evaluate(() => !document.getElementById('auth-modal-backdrop').classList.contains('show')));
  await p.evaluate(() => window.openAuthModal());
  ok('vuelve la conexión: la app quita su cartel…', await vuelve(p));
  await pausa(p, 150);
  m = await medidas(p); k = await elCartel(p);
  ok('  …y la ✕ y el nombre vuelven a su sitio', k.apuntado === '0px' && Math.abs(m.cerrar.arr - 10) < 1 && Math.abs(m.marcaCaja.arr - 21) < 1 && k.equisLibre && monteBien(m), sitios(m, k));
  await ctx.close();

  /* quien abre la app ya sin conexión: el cartel está desde el principio, y nadie avisa de él. Sin cambiar de
     idioma al abrir (abrir(null)): al cambiarlo, la app vuelve a escribir el texto del cartel, y con eso solo ya
     se mediría */
  ({ ctx, p } = await abrir(null, { nombre: 'sin conexión al cargar', sinRed: true }));
  await espera(p, () => { const c = document.getElementById('offline-banner'); return c.classList.contains('visible') && Math.abs(c.getBoundingClientRect().top) < 0.5; });
  await p.evaluate(() => window.openAuthModal());
  await pausa(p, 250);
  m = await medidas(p); k = await elCartel(p);
  ok('sin conexión desde antes de cargar: lo mismo, sin que el cartel tenga que avisar', k.visible && k.encimaDeTodo && debajo(m, k) && k.equisLibre && monteBien(m) && lunaBien(m, k.aba), sitios(m, k));
  await ctx.close();

  /* en un iPhone con muesca: el cartel mide la muesca y lo suyo, y su texto queda por debajo de ella. Hasta la nota
     155 medía 38 px, menos que la muesca, y quedaba entero detrás: no se podía leer */
  ({ ctx, p } = await abrir('es', { nombre: 'sin conexión, con muesca', tapa: [47, 34] }));
  const t = await tapado(p);
  if (ok('un iPhone 14 (la muesca, 47 px): el navegador de la prueba hace de ese teléfono', t[0] === 47 && t[1] === 34, t)) {
    await p.evaluate(() => window.openAuthModal());
    await seCae(p);
    await pausa(p, 200);
    m = await medidas(p); k = await elCartel(p);
    ok('  el texto del cartel se lee, debajo de la muesca; y debajo del cartel (' + Math.round(k.alto) + ' px con ella), la ✕ y el nombre, a su distancia de siempre', k.visible && k.texto >= 47 && k.alto >= 47 + 30 && debajo(m, k) && k.equisLibre && monteBien(m) && lunaBien(m, k.aba), Object.assign({ texto: k.texto }, sitios(m, k)));
    const alto3 = k.alto;
    await p.evaluate(() => { const x = document.getElementById('offline-banner-text'); x.textContent = x.textContent + ' — ' + x.textContent; });
    await pausa(p, 200);
    m = await medidas(p); k = await elCartel(p);
    ok('  y si el cartel crece (dos líneas, ' + Math.round(k.alto) + ' px), bajan con él', k.alto >= alto3 + 10 && k.texto >= 47 && debajo(m, k) && k.equisLibre && monteBien(m), Object.assign({ antes: alto3, texto: k.texto }, sitios(m, k)));
  }
  await ctx.close();

  /* en columna, la página no llega arriba: empieza 12 px por debajo del cartel, y sigue cabiendo en la pantalla */
  ({ ctx, p } = await abrir('es', { nombre: 'sin conexión, en columna', ancho: 768, alto: 700, raton: true }));
  await p.evaluate(() => window.openAuthModal());
  await pausa(p, 250);
  const antes = await medidas(p);
  await seCae(p);
  await pausa(p, 200);
  m = await medidas(p); k = await elCartel(p);
  ok('en columna (768 × 700): la página empieza 12 px por debajo del cartel y acaba, como antes, a 24 px del borde de abajo; dentro, todo en su sitio', k.visible && Math.abs(k.arr) < 0.5 && Math.abs(m.pagina.arr - Math.ceil(k.alto) - 12) < 1 && Math.abs(m.pagina.aba - 676) < 1 &&
    Math.abs(m.cerrar.arr - m.pagina.arr - 11) < 1 && Math.abs(m.marcaCaja.arr - m.pagina.arr - 22) < 1 && k.equisLibre && monteBien(m) && lunaBien(m, 0), { pagina: [m.pagina.arr, m.pagina.aba], antes: [antes.pagina.arr, antes.pagina.aba], cartel: k.aba, cerrar: m.cerrar.arr });
  await vuelve(p);
  await pausa(p, 150);
  m = await medidas(p);
  ok('  y al volver la conexión, la columna vuelve a su sitio', Math.abs(m.pagina.arr - antes.pagina.arr) < 1 && Math.abs(m.pagina.aba - antes.pagina.aba) < 1, { pagina: [m.pagina.arr, m.pagina.aba], antes: [antes.pagina.arr, antes.pagina.aba] });
  await ctx.close();
}

async function laEquis() {
  console.log('\n— la ✕ —');
  const { ctx, p } = await abrir('de', { nombre: 'la ✕', ancho: 320, alto: 568 });
  await p.evaluate(() => window.openAuthModal());
  await pausa(p, 200);
  const mide = () => p.evaluate(() => { const b = document.getElementById('auth-modal-close'), r = b.getBoundingClientRect(), g = document.getElementById('auth-pagina');
    return { arr: r.top, der: r.right, ancho: r.width, alto: r.height, deslizado: g.scrollTop, cabe: g.scrollHeight - g.clientHeight, adorno: !!b.closest('[aria-hidden="true"]'), dice: b.getAttribute('aria-label'), quiere: window.t().authClose,
      encima: document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === b, tipo: b.type }; });
  let c = await mide();
  ok('arriba a la derecha, de 44 px, con su nombre en el idioma, y no es parte del adorno', c.arr >= 0 && c.arr < 30 && c.der <= 320 && c.ancho >= 44 && c.alto >= 44 && !c.adorno && c.dice === c.quiere && c.tipo === 'button', c);
  ok('a 320 × 568 la página se desliza', c.cabe > 0, c.cabe);
  await p.evaluate(() => { const g = document.getElementById('auth-pagina'); g.scrollTop = g.scrollHeight; });
  await pausa(p, 200);
  const c2 = await mide();
  ok('deslizada hasta abajo, la ✕ sigue en su sitio y se puede tocar', c2.deslizado > 0 && Math.abs(c2.arr - c.arr) < 1 && c2.encima, c2);
  await p.tap('#auth-modal-close');
  ok('y cierra', await p.evaluate(() => !document.getElementById('auth-modal-backdrop').classList.contains('show')));
  await p.evaluate(() => window.openAuthModal());
  const arriba = await p.evaluate(() => document.getElementById('auth-pagina').scrollTop);
  ok('al volver a abrir, la página empieza por arriba', arriba === 0, arriba);
  await p.keyboard.press('Escape');
  ok('«Escape» también cierra', await p.evaluate(() => !document.getElementById('auth-modal-backdrop').classList.contains('show')));
  await ctx.close();
}

async function elOjo() {
  console.log('\n— el ojo de las contraseñas —');
  let { ctx, p } = await abrir('fr', { nombre: 'el ojo' });
  await p.evaluate(() => window.openAuthModal());
  const mira = id => p.evaluate(i => { const c = document.getElementById(i), b = document.querySelector('.auth-ojo[data-para="' + i + '"]'); if (!c || !b) return null;
    const rb = b.getBoundingClientRect(), rc = c.getBoundingClientRect(), cs = getComputedStyle(c);
    return { tipo: c.type, valor: c.value, apretado: b.getAttribute('aria-pressed'), dice: b.getAttribute('aria-label'), quiere: UI_TX.authVerContrasena[currentLang], boton: b.type, ancho: rb.width, alto: rb.height,
      dentro: rb.left >= rc.left && rb.right <= rc.right + 0.5 && rb.top >= rc.top - 0.5 && rb.bottom <= rc.bottom + 0.5, sitio: parseFloat(cs.paddingRight) >= rc.right - rb.left, auto: c.autocomplete, mayus: c.getAttribute('autocapitalize') }; }, id);
  for (const [id, pestana, auto] of [['auth-login-password', 'auth-tab-login', 'current-password'], ['auth-signup-password', 'auth-tab-signup', 'new-password']]) {
    await p.click('#' + pestana);
    await p.fill('#' + id, 'Masca 2026');
    let o = await mira(id);
    ok(id + ': tapada, con su ojo de 44 px dentro de la caja y su nombre en el idioma', !!o && o.tipo === 'password' && o.apretado === 'false' && o.dice === o.quiere && o.boton === 'button' && o.ancho >= 44 && o.alto >= 44 && o.dentro, o);
    ok(id + ': lo escrito no llega debajo del ojo, y la caja sigue siendo de contraseña para el navegador', !!o && o.sitio && o.auto === auto && o.mayus === 'none', o);
    await p.click('.auth-ojo[data-para="' + id + '"]');
    o = await mira(id);
    ok(id + ': el ojo la enseña, con lo escrito tal cual', !!o && o.tipo === 'text' && o.apretado === 'true' && o.valor === 'Masca 2026', o);
    await p.click('.auth-ojo[data-para="' + id + '"]');
    o = await mira(id);
    ok(id + ': y la vuelve a tapar', !!o && o.tipo === 'password' && o.apretado === 'false' && o.valor === 'Masca 2026', o);
  }
  /* quien toca el ojo mientras escribe no pierde su sitio (ni, en el teléfono, el teclado) */
  await p.click('#auth-tab-login');
  await p.fill('#auth-login-password', '');
  await p.tap('#auth-login-password');
  await p.keyboard.type('Masca2026');
  await p.evaluate(() => document.getElementById('auth-login-password').setSelectionRange(3, 3));
  await p.tap('.auth-ojo[data-para="auth-login-password"]');
  await p.keyboard.type('X');
  const sigue = await p.evaluate(() => { const c = document.getElementById('auth-login-password'); return { enElCampo: document.activeElement === c, tipo: c.type, valor: c.value }; });
  ok('se toca el ojo mientras se escribe: se sigue en el campo, y lo siguiente se escribe donde se estaba', sigue.enElCampo && sigue.tipo === 'text' && sigue.valor === 'MasXca2026', sigue);
  await p.keyboard.press('Tab');
  await p.keyboard.press('Enter');
  const tecla = await p.evaluate(() => { const c = document.getElementById('auth-login-password'), b = document.querySelector('.auth-ojo[data-para="auth-login-password"]'); return { enElOjo: document.activeElement === b, tipo: c.type, apretado: b.getAttribute('aria-pressed') }; });
  ok('con el teclado: del campo se pasa al ojo con el tabulador, e «Intro» lo acciona', tecla.enElOjo && tecla.tipo === 'password' && tecla.apretado === 'false', tecla);
  await p.click('.auth-ojo[data-para="auth-login-password"]');
  await p.click('#auth-tab-signup');
  let o = await mira('auth-login-password');
  ok('a la vista, y se cambia de pantalla: tapada otra vez', !!o && o.tipo === 'password' && o.apretado === 'false', o);
  await p.click('.auth-ojo[data-para="auth-signup-password"]');
  await p.evaluate(() => window.closeAuthModal());
  o = await mira('auth-signup-password');
  ok('a la vista, y se cierra la página: tapada otra vez', !!o && o.tipo === 'password' && o.apretado === 'false', o);
  await ctx.close();
  ({ ctx, p } = await abrir('fr', { nombre: 'el ojo de la nueva', url: BASE + VUELTA }));
  await activo(p, 'auth-form-nueva', 12000);
  await p.evaluate(() => window.setLang('fr'));
  await p.fill('#auth-nueva-password', 'Masca 2026');
  await p.click('.auth-ojo[data-para="auth-nueva-password"]');
  o = await mira('auth-nueva-password');
  ok('auth-nueva-password: su ojo, igual', !!o && o.tipo === 'text' && o.apretado === 'true' && o.dice === o.quiere && o.ancho >= 44 && o.dentro && o.sitio && o.auto === 'new-password', o);
  await ctx.close();
}

/* lo que se sale de la hoja, lo que se corta y lo que es pequeño para el dedo, en la pantalla que haya */
const revisa = p => p.evaluate(() => {
  const hoja = document.getElementById('auth-modal'), h = hoja.getBoundingClientRect(), pagina = document.getElementById('auth-pagina');
  const ve = e => { const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden'; };
  const nombre = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/)[0] : '');
  const fuera = [], cortado = [], pequeno = [];
  for (const e of hoja.querySelectorAll('*')) {
    if (!ve(e) || e.closest('svg')) continue;
    const r = e.getBoundingClientRect();
    if (r.left < h.left - 0.5 || r.right > h.right + 0.5) fuera.push(nombre(e));
    if (/^(BUTTON|LABEL|P|DIV)$/.test(e.tagName) && e.children.length === 0 && e.scrollWidth > e.clientWidth + 1) cortado.push(nombre(e) + ' «' + e.textContent.trim().slice(0, 30) + '»');
    if (e.tagName === 'BUTTON' && (r.height < 44 || r.width < 44)) pequeno.push(nombre(e) + ' ' + Math.round(r.width) + '×' + Math.round(r.height));
    if (e.tagName === 'INPUT' && r.height < 44) pequeno.push(nombre(e) + ' ' + Math.round(r.height));
  }
  const cerrar = document.getElementById('auth-modal-close').getBoundingClientRect();
  if (cerrar.width < 44 || cerrar.height < 44) pequeno.push('la ✕');
  return { fuera, cortado, pequeno, barra: pagina.scrollWidth - pagina.clientWidth, hoja: [h.left, h.right], pantalla: innerWidth };
});
const limpio = m => m.fuera.length === 0 && m.cortado.length === 0 && m.pequeno.length === 0 && m.barra <= 0 && m.hoja[0] >= -0.5 && m.hoja[1] <= m.pantalla + 0.5;

async function idiomas() {
  console.log('\n— los once idiomas, a 320 px —');
  for (const L of IDIOMAS) {
    const falta = CLAVES.filter(k => !TX[k] || typeof TX[k][L] !== 'string' || !TX[k][L].trim());
    if (!ok(L + ': las tres filas traen su texto', falta.length === 0, falta)) continue;
    const { ctx, p } = await abrir(L, { nombre: 'idioma', ancho: 320, alto: 568 });
    /* la bienvenida, con su entrada */
    await espera(p, () => document.getElementById('v19-welcome-cuenta').classList.contains('lista'));
    await pausa(p, 300);
    const b = await p.evaluate(() => {
      const q = id => document.getElementById(id), r = e => e.getBoundingClientRect(), e = q('v19-welcome-cuenta'), re = r(e), rb = r(q('v19-welcome-start')), rf = r(document.querySelector('.v19-signature')), ri = r(document.querySelector('.v19-welcome-inner'));
      const toca = (a, c) => !(a.right <= c.left || c.right <= a.left || a.bottom <= c.top || c.bottom <= a.top);
      return { texto: e.textContent, alto: re.height, visible: getComputedStyle(e).visibility, debajo: re.top >= rb.bottom, centrada: Math.abs((re.left + re.right) / 2 - innerWidth / 2) < 1.5,
        cabe: re.left >= ri.left - 0.5 && re.right <= ri.right + 0.5 && re.bottom <= innerHeight && e.scrollWidth <= e.clientWidth + 1, firma: toca(re, rf), boton: [rb.top, rb.bottom], pantalla: innerHeight };
    });
    ok(L + ': la entrada de la bienvenida, con su texto, debajo de «Comenzar» y centrada', b.texto === TX.bienvenidaCuenta[L] && b.visible === 'visible' && b.debajo && b.centrada, b);
    ok(L + ': cabe en la pantalla, mide 44 px o más y no toca la firma', b.cabe && b.alto >= 44 && !b.firma, b);
    /* la cuenta, pantalla a pantalla */
    await p.tap('#v19-welcome-cuenta');
    const abierta = await activo(p, 'auth-form-login');
    const mal = [];
    const paso = async (donde, espero) => {
      await pausa(p, 120);
      const m = await revisa(p);
      if (!limpio(m)) mal.push(donde + ': ' + JSON.stringify({ fuera: m.fuera, cortado: m.cortado, pequeno: m.pequeno, barra: m.barra }));
      if (espero) { const s = await pantalla(p); for (const k of Object.keys(espero)) if (s[k] !== espero[k]) mal.push(donde + ': ' + k + ' = «' + s[k] + '»'); }
    };
    const t = await p.evaluate(() => ({ cuenta: window.t().authModalTitle, invitado: window.t().authTabGuest, olvido: tx('authOlvidoEnlace'), ojo: tx('authVerContrasena') }));
    await paso('entrar', { titulo: t.cuenta, lemaTexto: TX.authLema[L], salidaTexto: t.invitado });
    const ojo = await p.evaluate(() => document.querySelector('.auth-ojo[data-para="auth-login-password"]').getAttribute('aria-label'));
    if (ojo !== TX.authVerContrasena[L] || ojo !== t.ojo) mal.push('el ojo dice «' + ojo + '»');
    await p.click('#auth-tab-signup'); await paso('crear la cuenta', { titulo: t.cuenta });
    await p.click('#auth-tab-guest'); await paso('invitado', { titulo: t.cuenta });
    await p.click('#auth-invitado-volver');
    await p.fill('#auth-login-email', 'ana@ejemplo.org');
    await p.click('#auth-olvido-btn'); await paso('pedir el enlace', { titulo: t.olvido });
    await p.click('#auth-olvido-submit'); await espera(p, () => document.getElementById('auth-olvido-msg').classList.contains('show')); await paso('pedir el enlace, enviado');
    await p.click('#auth-olvido-volver');
    await p.fill('#auth-login-password', 'no-es-esta'); await p.click('#auth-login-submit');
    await espera(p, () => document.getElementById('auth-login-msg').classList.contains('show')); await paso('entrar, con su error');
    const dentro = await entrar(p);
    await paso('la sesión iniciada', { titulo: t.cuenta });
    await p.click('#auth-borrar-btn'); await paso('eliminar la cuenta, su confirmación');
    ok(L + ': la entrada abre la cuenta, y se entra', abierta && dentro);
    ok(L + ': en las ocho pantallas, sus textos, nada fuera de la hoja ni cortado, y lo que se toca, de 44 px', mal.length === 0, mal.slice(0, 6));
    await ctx.close();
  }
}

/* el contraste (WCAG 2): la letra, mezclada con lo que tiene debajo si es translúcida, contra su fondo */
const contrastes = (p, cuales) => p.evaluate(cuales => {
  const HOJA = [13, 16, 24], NOCHE = [4, 6, 10];
  const color = s => { const m = String(s).match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(',').map(x => parseFloat(x)); return [v[0], v[1], v[2], v.length > 3 ? v[3] : 1]; };
  const sobre = (c, f) => [0, 1, 2].map(i => c[i] * c[3] + f[i] * (1 - c[3]));
  const luz = c => { const v = c.map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const razon = (a, b) => { const x = luz(a), y = luz(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const out = [];
  for (const [nombre, sel, pseudo] of cuales) {
    const e = document.querySelector(sel);
    if (!e) { out.push({ nombre, falta: true }); continue; }
    const r = e.getBoundingClientRect();
    if (!(r.width > 0 && r.height > 0)) { out.push({ nombre, falta: true }); continue; }
    /* el fondo: de la hoja (o de la noche de la bienvenida) hacia el elemento, capa a capa */
    const cadena = []; for (let a = e; a && a.id !== 'auth-modal' && a.id !== 'v19-welcome'; a = a.parentElement) cadena.unshift(a);
    let fondo = e.closest('#v19-welcome') ? NOCHE : HOJA, degradado = null;
    for (const a of cadena) {
      const cs = getComputedStyle(a), c = color(cs.backgroundColor);
      if (c && c[3] > 0) fondo = sobre(c, fondo);
      const g = cs.backgroundImage.match(/rgba?\([^)]+\)/g);
      if (/gradient/.test(cs.backgroundImage) && g) degradado = g.map(color);
    }
    const letra = sobre(color(getComputedStyle(e, pseudo || null).color), fondo);
    /* sobre un degradado (el botón dorado), contra cada uno de sus colores: vale el peor */
    const peor = degradado ? Math.min(...degradado.map(g => razon(sobre(color(getComputedStyle(e).color), sobre(g, fondo)), sobre(g, fondo)))) : razon(letra, fondo);
    out.push({ nombre, razon: Math.round(peor * 100) / 100 });
  }
  return out;
}, cuales);

async function elContraste() {
  console.log('\n— el contraste de cada texto con su fondo —');
  const flojos = [], faltan = [];
  let vistos = 0;
  const mira = async (p, cuales) => { for (const c of await contrastes(p, cuales)) { vistos++; if (c.falta) faltan.push(c.nombre); else if (c.razon < 4.5) flojos.push(c.nombre + ' ' + c.razon); } };
  let { ctx, p } = await abrir('es', { nombre: 'contraste' });
  await espera(p, () => document.getElementById('v19-welcome-cuenta').classList.contains('lista'));
  await mira(p, [['la entrada de la bienvenida', '#v19-welcome-cuenta']]);
  await p.evaluate(() => window.openAuthModal());
  await p.fill('#auth-login-email', 'ana@ejemplo.org');
  await mira(p, [['el título', '#auth-modal-title'], ['la frase', '#auth-lema'], ['la pestaña puesta', '#auth-tab-login'], ['la otra pestaña', '#auth-tab-signup'],
    ['el rótulo de un campo', '#auth-login-email-label'], ['lo escrito', '#auth-login-email'], ['el ejemplo de un campo', '#auth-login-password', '::placeholder'], ['el ojo', '#auth-form-login .auth-ojo'],
    ['«¿Ha olvidado su contraseña?»', '#auth-olvido-btn'], ['«Entrar»', '#auth-login-submit'], ['la salida de invitado', '#auth-tab-guest']]);
  await p.fill('#auth-login-password', 'no-es-esta'); await p.click('#auth-login-submit');
  await espera(p, () => document.getElementById('auth-login-msg').classList.contains('show'));
  await mira(p, [['un error', '#auth-login-msg']]);
  await p.click('#auth-tab-guest');
  await mira(p, [['el texto de invitado', '#auth-guest-hint'], ['«Seguir sin cuenta»', '#auth-guest-btn'], ['«Activar notificaciones»', '#auth-push-btn-invitado'], ['«Volver a iniciar sesión»', '#auth-invitado-volver']]);
  await p.click('#auth-invitado-volver'); await p.click('#auth-olvido-btn'); await p.click('#auth-olvido-submit');
  await espera(p, () => document.getElementById('auth-olvido-msg').classList.contains('show'));
  await mira(p, [['el texto de pedir el enlace', '#auth-olvido-texto'], ['un aviso de «hecho»', '#auth-olvido-msg']]);
  await p.click('#auth-olvido-volver');
  await entrar(p);
  await mira(p, [['«Sesión iniciada como»', '#auth-logged-label'], ['el email de la cuenta', '#auth-logged-email'], ['«Sus favoritos se guardan en la nube»', '#auth-sync-status'],
    ['«Cerrar sesión»', '#auth-logout-btn'], ['«Eliminar cuenta»', '#auth-borrar-btn']]);
  await p.click('#auth-borrar-btn');
  await mira(p, [['el aviso de eliminar', '#auth-borrar-confirm p'], ['«Sí, eliminar mi cuenta»', '#auth-borrar-si'], ['«Cancelar»', '#auth-borrar-no']]);
  await ctx.close();
  ok('se han podido medir los ' + vistos + ' textos', faltan.length === 0 && vistos >= 27, faltan);
  ok('todos, a 4,5 o más', flojos.length === 0, flojos);
}

const animaciones = p => p.evaluate(() => document.getAnimations().filter(a => /^ac[A-Z]/.test(a.animationName || '')).map(a => {
  const e = a.effect.target, props = new Set();
  for (const k of a.effect.getKeyframes()) for (const n of Object.keys(k)) if (!/^(offset|easing|composite|computedOffset)$/.test(n)) props.add(n);
  return { nombre: a.animationName, en: (e.closest('.auth-capa') || e).classList[1] || e.id || e.className, estado: a.playState, sinFin: a.effect.getComputedTiming().iterations === Infinity, props: [...props].sort().join('+') };
}));

async function loQueSeMueve() {
  console.log('\n— lo que se mueve —');
  let { ctx, p } = await abrir('es', { nombre: 'se mueve', quieto: false });
  await p.evaluate(() => window.openAuthModal());
  await pausa(p, 120);
  let a = await animaciones(p);
  const de = n => a.filter(x => x.nombre === n);
  ok('al abrir: la hoja entra, la luna sube y las estrellas aparecen', de('acHoja').length === 1 && de('acHoja')[0].en === 'auth-modal' && de('acLuna').length === 1 && de('acLuna')[0].en === 'ac-luna' && de('acAparece').length === 1 && de('acAparece')[0].en === 'ac-estrellas', a.filter(x => !x.sinFin));
  ok('después: ocho estrellas titilan y las dos bandas de nubes derivan, sin fin', de('acTitila').length === 8 && de('acTitila').every(x => x.en === 'ac-titilan' && x.sinFin) && de('acDeriva').length === 2 && de('acDeriva').map(x => x.en).sort().join() === 'ac-nubes-atras,ac-nubes-delante' && de('acDeriva').every(x => x.sinFin),
    a.filter(x => x.sinFin).map(x => x.nombre + ' en ' + x.en));
  const caras = a.filter(x => !/^(opacity|transform|opacity\+transform)$/.test(x.props));
  ok('todo, solo con «transform» y «opacity»: lo que el navegador mueve sin rehacer el dibujo', a.length >= 13 && caras.length === 0, caras);
  const capas = await p.evaluate(() => ['ac-estrellas', 'ac-luna', 'ac-nubes-atras', 'ac-nubes-delante', 'ac-monte', 'ac-fondo'].map(c => { const e = document.querySelector('.auth-capa.' + c); return c + ':' + (e ? e.tagName.toLowerCase() : '-'); }).join(' '));
  ok('cada cosa que se mueve, en su propia capa; el monte y el cielo, en las suyas', capas === 'ac-estrellas:svg ac-luna:svg ac-nubes-atras:svg ac-nubes-delante:svg ac-monte:svg ac-fondo:svg', capas);
  /* las nubes, en los dos extremos de su deriva: su capa sigue tapando la escena de lado a lado */
  const extremos = await p.evaluate(() => {
    const e = document.getElementById('auth-escena').getBoundingClientRect(), out = [];
    for (const a of document.getAnimations().filter(x => x.animationName === 'acDeriva')) {
      const d = a.effect.getComputedTiming().duration; a.pause();
      for (const t of [0, d * 0.999]) { a.currentTime = t; const r = a.effect.target.getBoundingClientRect(); out.push({ capa: a.effect.target.classList[1], izq: r.left - e.left, der: r.right - e.right }); }
      a.play();
    }
    return out;
  });
  ok('en los dos extremos de su deriva, cada banda de nubes sigue llegando a los dos lados', extremos.length === 4 && extremos.every(x => x.izq <= 0 && x.der >= 0) && new Set(extremos.map(x => Math.round(x.izq))).size > 1, extremos);
  /* la entrada dura 1,7 s. Lo que ya ha acabado no tiene que seguir «puesto»: mientras lo está, el navegador le
     guarda su capa (la hoja, la luna y el campo de estrellas enteros) */
  await pausa(p, 2300);
  a = await animaciones(p);
  ok('acabada la entrada, solo sigue lo que no acaba (las ocho que titilan y las dos bandas de nubes): la hoja, la luna y las estrellas sueltan su capa', a.length === 10 && a.every(x => x.sinFin), a.filter(x => !x.sinFin));
  await p.evaluate(() => window.closeAuthModal());
  await pausa(p, 150);
  a = await animaciones(p);
  ok('con la página cerrada no se mueve nada', a.length === 0, a);
  await ctx.close();
  ({ ctx, p } = await abrir('es', { nombre: 'quieto', quieto: true }));
  await p.evaluate(() => window.openAuthModal());
  await pausa(p, 400);
  a = await animaciones(p);
  /* «nada se mueve» se mira en lo que el navegador tiene en marcha y, además, en la regla: con menos movimiento
     pedido, la app acorta toda animación a nada (0,01 ms), y una entrada que acaba al instante ya no está en
     marcha cuando se mira. Por eso se mira también que ninguna pieza tenga animación puesta */
  const quieta = await p.evaluate(() => ({ luna: getComputedStyle(document.querySelector('.ac-luna')).opacity, estrellas: getComputedStyle(document.querySelector('.ac-estrellas')).opacity, hoja: getComputedStyle(document.getElementById('auth-modal')).transform,
    puestas: ['#auth-modal', '.auth-form.active', '.ac-estrellas', '.ac-luna', '.ac-nubes-atras', '.ac-nubes-delante', '.ac-titilan i'].filter(s => [...document.querySelectorAll(s)].some(e => getComputedStyle(e).animationName !== 'none')),
    piezas: document.querySelectorAll('#auth-modal, .auth-form.active, .ac-estrellas, .ac-luna, .ac-nubes-atras, .ac-nubes-delante, .ac-titilan i').length }));
  ok('si el sistema pide menos movimiento: nada se mueve ni tiene animación puesta, y todo está en su sitio desde el principio', a.length === 0 && quieta.puestas.length === 0 && quieta.piezas === 14 && quieta.luna === '1' && quieta.estrellas === '1' && quieta.hoja === 'none', { a, quieta });
  await ctx.close();
}

async function laEntrada() {
  console.log('\n— la entrada de la bienvenida —');
  const mide = p => p.evaluate(() => { const e = document.getElementById('v19-welcome-cuenta'), b = document.getElementById('v19-welcome-start').getBoundingClientRect(), r = e.getBoundingClientRect();
    return { lista: e.classList.contains('lista'), visible: getComputedStyle(e).visibility, alto: r.height, boton: Math.round(b.top * 10) / 10, clave: e.getAttribute('data-tx'), tipo: e.type,
      foco: document.activeElement === e, dentro: !!(window.AppAuth && window.AppAuth.isLoggedIn()) }; });
  let { ctx, p } = await abrir('es', { nombre: 'la entrada' });
  ok('sin sesión, aparece', await espera(p, () => document.getElementById('v19-welcome-cuenta').classList.contains('lista')));
  const fuera = await mide(p);
  ok('  es un botón de 44 px con su texto por clave, debajo de «Comenzar»', fuera.visible === 'visible' && fuera.alto >= 44 && fuera.clave === 'bienvenidaCuenta' && fuera.tipo === 'button', fuera);
  await p.tap('#v19-welcome-cuenta');
  ok('  abre la cuenta, en «entrar», encima de la bienvenida', await activo(p, 'auth-form-login') && await p.evaluate(() => { const b = document.getElementById('auth-pagina').getBoundingClientRect(); return document.elementFromPoint(b.left + b.width / 2, b.top + 60).closest('#auth-modal-backdrop') !== null && !document.getElementById('v19-welcome').classList.contains('hidden'); }));
  ok('  se entra…', await entrar(p));
  await p.evaluate(() => window.closeAuthModal());
  let s = await mide(p);
  ok('  …y la entrada se esconde, sin mover «Comenzar»', s.dentro && !s.lista && s.visible === 'hidden' && s.boton === fuera.boton, { antes: fuera.boton, ahora: s });
  await p.evaluate(() => window.AppAuth.logout());
  await espera(p, () => !window.AppAuth.isLoggedIn());
  ok('  al cerrar la sesión, vuelve', await espera(p, () => document.getElementById('v19-welcome-cuenta').classList.contains('lista')));
  await ctx.close();

  /* quien llega con la sesión iniciada no la ve ni un momento: se mira en cada pintado desde antes de cargar */
  ({ ctx, p } = await abrir('es', { nombre: 'la entrada, con sesión', dentro: true }));
  await espera(p, () => window.AppAuth.isLoggedIn());
  await pausa(p, 1500);
  s = await mide(p);
  ok('con la sesión iniciada no se enseña, y «Comenzar» está en el mismo sitio', s.dentro && !s.lista && s.visible === 'hidden' && s.boton === fuera.boton, { sinSesion: fuera.boton, conSesion: s });
  await ctx.close();
  {
    const c2 = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block', reducedMotion: 'reduce' });
    const q = await c2.newPage();
    q.on('pageerror', e => errores.push('la entrada, cada pintado ' + e.message));
    await q.route(u => new URL(u).origin !== ORIGEN, r => r.abort());
    await q.addInitScript(s2 => {
      try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tenerife-go-auth', s2); } catch (e) {}
      window.__vista = 0; window.__pintados = 0;
      const mira = () => { const e = document.getElementById('v19-welcome-cuenta'); if (e) { window.__pintados++; if (getComputedStyle(e).visibility !== 'hidden') window.__vista++; } requestAnimationFrame(mira); };
      requestAnimationFrame(mira);
    }, JSON.stringify(sesion()));
    await q.goto(BASE, { waitUntil: 'load' });
    await q.waitForFunction(() => window.AppAuth && window.AppAuth.isReady(), null, { timeout: 20000 });
    await q.waitForTimeout(1200);
    const v = await q.evaluate(() => ({ vista: window.__vista, pintados: window.__pintados, dentro: window.AppAuth.isLoggedIn() }));
    ok('  ni un pintado a la vista mientras carga (' + v.pintados + ' mirados)', v.dentro && v.vista === 0 && v.pintados > 20, v);
    await c2.close();
  }
  ({ ctx, p } = await abrir('es', { nombre: 'la entrada, sin Supabase', sinSupabase: true }));
  await pausa(p, 1500);
  s = await mide(p);
  ok('sin Supabase (la librería no carga) no hay cuenta en la que entrar: no se enseña', !s.lista && s.visible === 'hidden', s);
  await ctx.close();
}

(async () => {
  console.log('=== la página de la cuenta (' + BASE + ') ===');
  if (!ok('las tres filas están en index.html', !!TX && CLAVES.every(k => TX[k]), TX ? CLAVES.filter(k => !TX[k]) : 'no encuentro el bloque de UI_TX')) {
    console.log('\n' + hechas + ' comprobaciones, ' + fallos + ' en rojo');
    process.exit(1);
  }
  ok('once idiomas', IDIOMAS.length === 11, IDIOMAS);
  browser = await chromium.launch();
  try {
    await lasPantallas();
    await laPaginaYElDibujo();
    await enUnIphone();
    await sinConexion();
    await laEquis();
    await elOjo();
    await idiomas();
    await elContraste();
    await loQueSeMueve();
    await laEntrada();
  } finally { await browser.close(); }
  console.log('');
  ok('ningún error de página', errores.length === 0, errores.slice(0, 5));
  console.log('\n' + hechas + ' comprobaciones, ' + fallos + ' en rojo');
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error('  *** el control ha reventado: ' + (e && e.stack || e)); process.exit(1); });
