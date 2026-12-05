#!/usr/bin/env node
/* probar_recuperar.js — «He olvidado mi contraseña» (4 de diciembre de 2026, nota 105).
 *
 * POR QUE EXISTE. La auditoria del 4-12 (A4): quien olvidaba la contraseña perdia la cuenta, porque en toda la
 * app no habia como pedir otra. Ahora la pestaña de entrar tiene «¿Ha olvidado su contraseña?»: pide a Supabase
 * el correo con el enlace, el enlace vuelve a la web con la sesion en la direccion, y con ella se pone la
 * contraseña nueva. Es la puerta de la cuenta: tiene su control.
 *
 * COMO. Con un Supabase de mentira (las peticiones a …/auth/v1/ y …/rest/v1/ se contestan aqui; nada sale a la
 * red) y con los textos de index.html tal cual estan. QUE MIRA:
 *   · pedir el enlace: el enlace esta en la pestaña de entrar, lleva el email ya escrito, y sale UNA peticion
 *     (recover) con ese email y con la direccion de vuelta de esta misma pagina; lo que se dice despues; dos
 *     seguidas, no; un email mal escrito no sale; si Supabase dice «demasiados», se dice; sin red, se dice;
 *   · la vuelta del correo: la sesion desaparece de la barra de direcciones (y «atras» no la devuelve), se valida
 *     contra Supabase y se abre la contraseña nueva, con el email de la cuenta a la vista y sin pestañas; y, para
 *     el gestor de contraseñas del navegador, ese email va escondido en el formulario como su «usuario»;
 *   · la contraseña nueva: corta, no sale; filtrada, no sale; la misma de antes, lo dice; buena, sale UNA
 *     peticion con ella, se dice y se pasa a «Sesion iniciada como…»;
 *   · un enlace caducado o ya usado (en el «#», en la consulta o en los dos): lo dice, deja pedir otro y limpia
 *     la direccion sin llevarse lo que no es de Supabase;
 *     una sesion que Supabase no reconoce, lo mismo, y no se entra;
 *   · la pagina recargada a media recuperacion: sigue pidiendo la contraseña nueva, y abrir la cuenta tambien;
 *     al cerrar la sesion, se acaba;
 *   · la vuelta de confirmar el email (type=signup) no es una recuperacion: no se entra ni se abre nada, y la
 *     sesion tambien se quita de la direccion; y una direccion de la app (#sos) se queda como esta;
 *   · los once idiomas, a 320 px: los doce textos, los de index.html; nada se sale de la caja; los enlaces, de
 *     44 px de alto; y el email se llama como en la etiqueta de su campo;
 *   · la politica de privacidad dice lo que hace la app: que la contraseña nueva tambien se mira en las listas
 *     de contraseñas filtradas (ppTercHibp), en los once idiomas;
 *   · y ningun error de pagina.
 *
 *     node tools/probar_recuperar.js [puerto]                      (auditar.sh)
 */
'use strict';
/* Playwright: el de esta maquina, o el que diga TGO_PLAYWRIGHT (en GitHub) */
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ARG = process.argv[2] || '8766';
const BASE = 'http://127.0.0.1:' + ARG + '/index.html';
const ORIGEN = new URL(BASE).origin;
const RAIZ = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
const IDIOMAS = ((html.match(/SUPPORTED_LANGS\s*=\s*\[([^\]]*)\]/) || [, ''])[1])
  .split(',').map(x => x.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);

/* Las doce filas, leidas del fuente: el Object.assign(UI_TX, {…}) que trae «authOlvidoEnlace» */
const CLAVES = ['authOlvidoEnlace', 'authOlvidoTexto', 'authOlvidoEnviar', 'authOlvidoVolver', 'authOlvidoEnviado',
  'authOlvidoEspere', 'authEnlaceCaducado', 'authNuevaTexto', 'authNuevaLabel', 'authNuevaGuardar', 'authNuevaHecho',
  'authNuevaIgual'];
const TX = (() => {
  const i = html.indexOf('"authOlvidoEnlace"');
  if (i < 0) return null;
  const ini = html.lastIndexOf('Object.assign(UI_TX, {', i), fin = html.indexOf('\n});', i);
  if (ini < 0 || fin < 0) return null;
  try { return (new Function('return ' + html.slice(ini + 'Object.assign(UI_TX, '.length, fin + 2)))(); } catch (e) { return null; }
})();

/* La politica tiene que decir lo que hace la app. La contraseña nueva pasa por la misma comprobacion que la de
   crear la cuenta (Have I Been Pwned: solo salen cinco letras de su huella), y ppTercHibp lo dice asi: */
const POLITICA = { es: 'o al poner una contraseña nueva', en: 'or set a new password', fr: 'ou au choix d’un nouveau mot de passe',
  de: 'oder beim Festlegen eines neuen Passworts', it: 'o imposta una nuova password', nl: 'of het instellen van een nieuw wachtwoord',
  zh: '或设置新密码时', zht: '或設定新密碼時', bg: 'или при задаване на нова парола', pl: 'lub ustawianiu nowego hasła',
  ro: 'sau la setarea unei parole noi' };

let fallos = 0, hechas = 0;
const errores = [];
function ok(nombre, bien, detalle) {
  hechas++;
  if (bien) { console.log('  OK    ' + nombre); return true; }
  fallos++;
  console.log('  FALLO ' + nombre + (detalle !== undefined ? ' · ' + (typeof detalle === 'string' ? detalle : JSON.stringify(detalle)) : ''));
  return false;
}

/* una sesion como la que manda Supabase en el enlace: un JWT sin caducar (la firma no la mira el navegador; la
   valida Supabase, que aqui es el de mentira) */
const USUARIO = { id: '3f0c1a52-7a0e-4b3e-9d2a-0d5b8a6c1e77', email: 'prueba@tenerifego.app' };
const b64 = o => Buffer.from(typeof o === 'string' ? o : JSON.stringify(o)).toString('base64url');
const AHORA = Math.floor(Date.now() / 1000);
const ACCESO = b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: USUARIO.id, aud: 'authenticated', role: 'authenticated',
  email: USUARIO.email, iat: AHORA, exp: AHORA + 3600, session_id: '0b7e7a0e-55aa-4c11-8f0e-6f1d2c3b4a59' }) + '.' + b64('firma-de-mentira');
const REFRESCO = 'refresco-de-mentira';
const usuarioJson = () => JSON.stringify({ id: USUARIO.id, aud: 'authenticated', role: 'authenticated', email: USUARIO.email,
  email_confirmed_at: '2026-11-01T10:00:00Z', app_metadata: { provider: 'email', providers: ['email'] }, user_metadata: {},
  identities: [], created_at: '2026-11-01T10:00:00Z', updated_at: '2026-12-04T10:00:00Z' });
const VUELTA = '#access_token=' + ACCESO + '&expires_at=' + (AHORA + 3600) + '&expires_in=3600&refresh_token=' + REFRESCO + '&token_type=bearer&type=recovery';
const CADUCADO = 'error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired';
const BUENA = 'Barranco-de-Masca-2026', FILTRADA = 'contraseña-filtrada-1';
const sha1 = s => crypto.createHash('sha1').update(s, 'utf8').digest('hex').toUpperCase();
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };

let browser;
/* Una pagina, con su Supabase de mentira. conf: recover (200 | 429 | 'sin-red'), usuario (true: Supabase reconoce
   la sesion), put ('bien' | 'igual'). Devuelve lo que le llego en `visto`. */
async function abrir(L, op) {
  op = op || {};
  const conf = Object.assign({ recover: 200, usuario: true, put: 'bien' }, op.conf || {});
  const visto = { recover: [], put: [], usuario: 0, salir: 0, otras: [] };
  const ctx = await browser.newContext({ viewport: { width: op.ancho || 390, height: op.alto || 844 }, isMobile: true, hasTouch: true,
    locale: 'es-ES', serviceWorkers: 'block' });
  const p = await ctx.newPage();
  p.on('pageerror', e => errores.push((L || '') + ' ' + (op.nombre || '') + ' ' + e.message));
  /* fuera, solo la propia web: ni mapas ni fuentes de otros sitios… */
  await p.route(u => new URL(u).origin !== ORIGEN, r => r.abort());
  /* …menos las contraseñas filtradas (solo le llegan cinco letras de la huella) y Supabase, que se contestan aqui */
  await p.route(u => new URL(u).hostname === 'api.pwnedpasswords.com', r => {
    const pref = new URL(r.request().url()).pathname.split('/').pop().toUpperCase(), h = sha1(FILTRADA);
    const lineas = ['0018A45C4D1DEF81644B54AB7F969B88D65:3', '00D4F6E8FA6EECAD2A3AA415EEC418D38EC:0'];
    if (pref === h.slice(0, 5)) lineas.push(h.slice(5) + ':57');
    return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'text/plain' }, CORS), body: lineas.join('\r\n') });
  });
  await p.route(u => { const x = new URL(u); return x.origin !== ORIGEN && /\/rest\/v1\//.test(x.pathname); },
    r => r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'application/json' }, CORS), body: /\/rpc\//.test(r.request().url()) ? 'false' : '[]' }));
  await p.route(u => { const x = new URL(u); return x.origin !== ORIGEN && /\/auth\/v1\//.test(x.pathname); }, async r => {
    const q = r.request(), u = new URL(q.url()), m = q.method(), camino = u.pathname.replace(/^.*\/auth\/v1\//, '');
    const json = (estado, cuerpo) => r.fulfill({ status: estado, headers: Object.assign({ 'content-type': 'application/json' }, CORS), body: typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo) });
    if (m === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    let cuerpo = null;
    try { cuerpo = JSON.parse(q.postData() || 'null'); } catch (e) {}
    if (camino === 'recover' && m === 'POST') {
      visto.recover.push({ email: cuerpo && cuerpo.email, vuelta: u.searchParams.get('redirect_to') });
      if (conf.recover === 'sin-red') return r.abort();
      if (conf.recover === 429) return json(429, { code: 429, error_code: 'over_email_send_rate_limit', msg: 'email rate limit exceeded' });
      return json(200, {});
    }
    if (camino === 'user' && m === 'GET') {
      visto.usuario++;
      if (!conf.usuario || q.headers()['authorization'] !== 'Bearer ' + ACCESO) return json(403, { code: 403, error_code: 'bad_jwt', msg: 'invalid JWT: unable to parse or verify signature' });
      return json(200, usuarioJson());
    }
    if (camino === 'user' && m === 'PUT') {
      visto.put.push({ password: cuerpo && cuerpo.password, llave: q.headers()['authorization'] });
      if (conf.put === 'igual') return json(422, { code: 422, error_code: 'same_password', msg: 'New password should be different from the old password.' });
      return json(200, usuarioJson());
    }
    if (camino === 'logout') { visto.salir++; return r.fulfill({ status: 204, headers: CORS }); }
    visto.otras.push(m + ' ' + camino);
    return json(400, { code: 400, error_code: 'validation_failed', msg: 'no esperado por el control' });
  });
  await p.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); } catch (e) {} });
  await p.goto(op.url || BASE, { waitUntil: 'load' });
  await p.waitForFunction(() => window.AppAuth && typeof window.setLang === 'function' && typeof window.openAuthModal === 'function', null, { timeout: 20000 });
  if (L) await p.evaluate(l => window.setLang(l), L);
  await p.waitForTimeout(250);
  return { ctx, p, visto, conf };
}
/* lo que se ve de la cuenta */
const estado = p => p.evaluate(() => {
  const q = id => document.getElementById(id);
  const act = id => !!q(id) && q(id).classList.contains('active');
  const msg = id => { const e = q(id); return !e || !e.classList.contains('show') ? null : { texto: e.textContent, clase: e.classList.contains('success') ? 'success' : (e.classList.contains('error') ? 'error' : '') }; };
  let marca = null, guardada = false;
  try { marca = sessionStorage.getItem('tg-recuperando'); guardada = !!localStorage.getItem('tenerife-go-auth'); } catch (e) {}
  return { abierto: q('auth-modal-backdrop').classList.contains('show'), login: act('auth-form-login'), olvido: act('auth-form-olvido'),
    nueva: act('auth-form-nueva'), logged: act('auth-form-logged'), pestanas: getComputedStyle(q('auth-tabs')).display,
    pestanaEntrar: q('auth-tab-login').classList.contains('active'), olvidoMsg: msg('auth-olvido-msg'), nuevaMsg: msg('auth-nueva-msg'),
    loginMsg: msg('auth-login-msg'), emailOlvido: q('auth-olvido-email') ? q('auth-olvido-email').value : null,
    emailNueva: q('auth-nueva-email') ? q('auth-nueva-email').textContent : null, emailCuenta: q('auth-logged-email').textContent,
    hash: location.hash, consulta: location.search, direccion: location.href, marca, guardada, dentro: !!(window.AppAuth && window.AppAuth.isLoggedIn()) };
});
const espera = (p, f, arg, ms) => p.waitForFunction(f, arg, { timeout: ms || 8000 }).then(() => true, () => false);
const activo = (p, id, ms) => espera(p, i => { const e = document.getElementById(i); return !!e && e.classList.contains('active') && document.getElementById('auth-modal-backdrop').classList.contains('show'); }, id, ms);
const conMensaje = (p, id, ms) => espera(p, i => { const e = document.getElementById(i); return !!e && e.classList.contains('show') && e.textContent.length > 0; }, id, ms);
const sinLaSesion = s => !/access_token|refresh_token|error_code|error_description/.test(s.direccion);

async function pedirElEnlace() {
  console.log('\n— pedir el enlace —');
  const t = TX || {};
  let { ctx, p, visto } = await abrir('es', { nombre: 'pedir' });
  await p.evaluate(() => window.openAuthModal());
  let s = await estado(p);
  ok('la cuenta se abre en la pestaña de entrar', s.abierto && s.login && !s.olvido && !s.nueva, s);
  const enlace = await p.evaluate(() => { const b = document.getElementById('auth-olvido-btn'); if (!b) return null; const r = b.getBoundingClientRect(), f = document.getElementById('auth-form-login'); return { texto: b.textContent, alto: r.height, dentro: f.contains(b), visible: r.width > 0 && r.height > 0, tipo: b.type }; });
  ok('el enlace esta en la pestaña de entrar, con su texto', !!enlace && enlace.dentro && enlace.visible && enlace.texto === t.authOlvidoEnlace.es, enlace);
  ok('y no envia el formulario de entrar (type=button)', !!enlace && enlace.tipo === 'button', enlace);
  await p.fill('#auth-login-email', '  ana@ejemplo.org ');
  await p.click('#auth-olvido-btn');
  ok('abre el formulario del enlace', await activo(p, 'auth-form-olvido'));
  s = await estado(p);
  ok('con el email que ya estaba escrito', s.emailOlvido === 'ana@ejemplo.org', s.emailOlvido);
  ok('en la pestaña de entrar, con las pestañas a la vista', s.pestanas === 'flex' && s.pestanaEntrar && !s.login, s);
  ok('todavia no se ha pedido nada', visto.recover.length === 0, visto.recover);
  await p.click('#auth-olvido-submit');
  ok('dice que lo ha enviado', await conMensaje(p, 'auth-olvido-msg'));
  s = await estado(p);
  ok('con el texto de la fila, en verde', !!s.olvidoMsg && s.olvidoMsg.clase === 'success' && s.olvidoMsg.texto === t.authOlvidoEnviado.es, s.olvidoMsg);
  ok('ha salido UNA peticion', visto.recover.length === 1, visto.recover);
  ok('con ese email', visto.recover.length === 1 && visto.recover[0].email === 'ana@ejemplo.org', visto.recover);
  ok('y con la direccion de vuelta de esta pagina, sin «#» ni consulta', visto.recover.length === 1 && visto.recover[0].vuelta === ORIGEN + new URL(BASE).pathname, visto.recover);
  ok('no se ha entrado en ninguna cuenta', !s.dentro && visto.usuario === 0 && visto.put.length === 0, s);
  await p.click('#auth-olvido-submit');
  await p.waitForTimeout(400);
  s = await estado(p);
  ok('dos seguidas, no: la segunda no sale', visto.recover.length === 1, visto.recover);
  ok('y dice que espere', !!s.olvidoMsg && s.olvidoMsg.clase === 'error' && s.olvidoMsg.texto === t.authOlvidoEspere.es, s.olvidoMsg);
  await p.click('#auth-olvido-volver');
  s = await estado(p);
  ok('«Volver» lleva a entrar', s.login && !s.olvido && s.pestanas === 'flex', s);
  await ctx.close();

  ({ ctx, p, visto } = await abrir('es', { nombre: 'email malo' }));
  await p.evaluate(() => window.openAuthModal());
  await p.click('#auth-olvido-btn');
  await activo(p, 'auth-form-olvido');
  await p.fill('#auth-olvido-email', 'esto no es un email');
  await p.click('#auth-olvido-submit');
  await conMensaje(p, 'auth-olvido-msg');
  s = await estado(p);
  const emailMalo = await p.evaluate(() => window.t().authErrorEmail);
  ok('un email mal escrito no sale, y lo dice', visto.recover.length === 0 && !!s.olvidoMsg && s.olvidoMsg.clase === 'error' && s.olvidoMsg.texto === emailMalo, { visto: visto.recover, msg: s.olvidoMsg });
  await ctx.close();

  ({ ctx, p, visto } = await abrir('es', { nombre: 'demasiados', conf: { recover: 429 } }));
  await p.evaluate(() => window.openAuthModal());
  await p.click('#auth-olvido-btn');
  await activo(p, 'auth-form-olvido');
  await p.fill('#auth-olvido-email', 'ana@ejemplo.org');
  await p.click('#auth-olvido-submit');
  await conMensaje(p, 'auth-olvido-msg');
  s = await estado(p);
  ok('si Supabase dice «demasiados correos», dice que espere', visto.recover.length === 1 && !!s.olvidoMsg && s.olvidoMsg.clase === 'error' && s.olvidoMsg.texto === t.authOlvidoEspere.es, s.olvidoMsg);
  await ctx.close();

  ({ ctx, p, visto } = await abrir('es', { nombre: 'sin red', conf: { recover: 'sin-red' } }));
  await p.evaluate(() => window.openAuthModal());
  await p.click('#auth-olvido-btn');
  await activo(p, 'auth-form-olvido');
  await p.fill('#auth-olvido-email', 'ana@ejemplo.org');
  await p.click('#auth-olvido-submit');
  await conMensaje(p, 'auth-olvido-msg');
  s = await estado(p);
  const sinRed = await p.evaluate(() => [window.t().authErrorNetwork, window.t().authErrorGeneric]);
  ok('sin red, lo dice y no da por enviado nada', !!s.olvidoMsg && s.olvidoMsg.clase === 'error' && sinRed.includes(s.olvidoMsg.texto), s.olvidoMsg);
  await p.click('#auth-olvido-submit');
  await p.waitForTimeout(500);
  ok('y se puede volver a intentar enseguida (no cuenta como enviado)', visto.recover.length === 2, visto.recover);
  await ctx.close();
}

async function laVuelta() {
  console.log('\n— la vuelta del correo y la contraseña nueva —');
  const t = TX || {};
  let { ctx, p, visto } = await abrir('es', { nombre: 'vuelta', url: BASE + VUELTA });
  ok('al volver del correo se abre la contraseña nueva', await activo(p, 'auth-form-nueva', 12000));
  let s = await estado(p);
  ok('la sesion ya no esta en la barra de direcciones', sinLaSesion(s) && s.hash === '', s.direccion);
  ok('se ha validado contra Supabase', visto.usuario >= 1, visto.usuario);
  ok('con el email de la cuenta a la vista', s.emailNueva === USUARIO.email, s.emailNueva);
  ok('sin pestañas, y solo ese formulario', s.pestanas === 'none' && s.nueva && !s.login && !s.olvido && !s.logged, s);
  ok('hay sesion, y queda apuntado que falta la contraseña', s.dentro && s.marca === '1' && s.guardada, s);
  const rotulos = await p.evaluate(() => ({ texto: document.getElementById('auth-nueva-texto').textContent, etiqueta: document.getElementById('auth-nueva-password-label').textContent,
    boton: document.getElementById('auth-nueva-submit').textContent, auto: document.getElementById('auth-nueva-password').autocomplete }));
  ok('sus rotulos, los de las filas', rotulos.texto === t.authNuevaTexto.es && rotulos.etiqueta === t.authNuevaLabel.es && rotulos.boton === t.authNuevaGuardar.es && rotulos.auto === 'new-password', rotulos);
  /* el gestor de contraseñas del navegador guarda «usuario + contraseña»: en este formulario solo se escribe la
     contraseña, y el usuario (el email de la cuenta) va en un campo escondido, delante de ella */
  const usuario = await p.evaluate(() => { const u = document.getElementById('auth-nueva-usuario'), c = document.getElementById('auth-nueva-password'); if (!u) return null; const r = u.getBoundingClientRect();
    return { valor: u.value, auto: u.autocomplete, mismoFormulario: u.form === c.form && !!u.form, delante: !!(u.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING), seVe: r.width > 0 || r.height > 0,
      soloLeer: u.readOnly, tabulador: u.tabIndex, letra: parseFloat(getComputedStyle(u).fontSize) }; });
  ok('para el gestor de contraseñas: el email de la cuenta, escondido en el formulario como «usuario», delante de la contraseña', !!usuario && usuario.valor === USUARIO.email && usuario.auto === 'username' && usuario.mismoFormulario &&
    usuario.delante && !usuario.seVe && usuario.soloLeer && usuario.tabulador === -1 && usuario.letra >= 16, usuario);

  const [corta, filtrada] = await p.evaluate(() => [window.t().authErrorCorta8, window.t().authErrorFiltrada]);
  await p.fill('#auth-nueva-password', '1234567');
  await p.click('#auth-nueva-submit');
  await conMensaje(p, 'auth-nueva-msg');
  s = await estado(p);
  ok('con 7 caracteres no sale, y lo dice', visto.put.length === 0 && !!s.nuevaMsg && s.nuevaMsg.clase === 'error' && s.nuevaMsg.texto === corta, s.nuevaMsg);
  await p.fill('#auth-nueva-password', FILTRADA);
  await p.click('#auth-nueva-submit');
  await espera(p, x => { const e = document.getElementById('auth-nueva-msg'); return e.classList.contains('show') && e.textContent === x; }, filtrada);
  s = await estado(p);
  ok('una contraseña que ha salido en filtraciones no sale, y lo dice', visto.put.length === 0 && !!s.nuevaMsg && s.nuevaMsg.texto === filtrada, s.nuevaMsg);
  await p.fill('#auth-nueva-password', BUENA);
  await p.click('#auth-nueva-submit');
  await espera(p, x => { const e = document.getElementById('auth-nueva-msg'); return e.classList.contains('show') && e.textContent === x; }, t.authNuevaHecho.es);
  s = await estado(p);
  ok('con una buena, dice que esta cambiada', !!s.nuevaMsg && s.nuevaMsg.clase === 'success' && s.nuevaMsg.texto === t.authNuevaHecho.es, s.nuevaMsg);
  ok('ha salido UNA peticion, con esa contraseña y con la sesion del enlace', visto.put.length === 1 && visto.put[0].password === BUENA && visto.put[0].llave === 'Bearer ' + ACCESO, visto.put.map(x => ({ p: x.password, l: (x.llave || '').slice(0, 20) })));
  ok('ya no falta nada: la marca se quita', s.marca === null && s.dentro, s);
  ok('y al poco pasa a la cuenta', await activo(p, 'auth-form-logged', 6000));
  s = await estado(p);
  ok('«Sesion iniciada como», con su email', s.logged && s.emailCuenta === USUARIO.email && !s.nueva, s);
  ok('nada que el control no esperase', visto.otras.length === 0, visto.otras);
  await ctx.close();

  ({ ctx, p, visto } = await abrir('es', { nombre: 'la misma', url: BASE + VUELTA, conf: { put: 'igual' } }));
  await activo(p, 'auth-form-nueva', 12000);
  await p.fill('#auth-nueva-password', BUENA);
  await p.click('#auth-nueva-submit');
  await conMensaje(p, 'auth-nueva-msg');
  s = await estado(p);
  ok('la misma contraseña de antes: lo dice y sigue en el formulario', visto.put.length === 1 && s.nueva && !!s.nuevaMsg && s.nuevaMsg.clase === 'error' && s.nuevaMsg.texto === t.authNuevaIgual.es && s.marca === '1', s);
  await ctx.close();

  /* el historial: la entrada con la que se llego se reescribe (replaceState), no se le pone otra encima. La app
     apunta una entrada propia al abrir un panel, para que «atras» lo cierre; al volver por ella tampoco esta */
  ({ ctx, p, visto } = await abrir('es', { nombre: 'atras', url: BASE + VUELTA }));
  await activo(p, 'auth-form-nueva', 12000);
  const antes = await p.evaluate(() => history.length);
  await p.evaluate(() => history.back());
  await p.waitForTimeout(600);
  s = await estado(p);
  ok('«atras» no devuelve la sesion a la barra de direcciones', sinLaSesion(s) && s.hash === '' && new URL(s.direccion).pathname === new URL(BASE).pathname, { direccion: s.direccion, entradas: antes });
  await ctx.close();
}

async function caducados() {
  console.log('\n— un enlace caducado, y una sesion que no vale —');
  const t = TX || {};
  /* [donde viene, la direccion, la consulta que tiene que quedar]: lo que no es de Supabase se queda */
  for (const [nombre, url, queda] of [['en el «#»', BASE + '#' + CADUCADO, ''], ['en la consulta y en el «#»', BASE + '?' + CADUCADO + '#' + CADUCADO, ''],
    ['solo en la consulta, detras de otra cosa', BASE + '?desde=cartel&' + CADUCADO, '?desde=cartel']]) {
    const { ctx, p, visto } = await abrir('es', { nombre: 'caducado', url });
    ok('enlace caducado (' + nombre + '): se abre el formulario del enlace', await activo(p, 'auth-form-olvido', 12000));
    const s = await estado(p);
    ok('  y lo dice', !!s.olvidoMsg && s.olvidoMsg.clase === 'error' && s.olvidoMsg.texto === t.authEnlaceCaducado.es, s.olvidoMsg);
    ok('  la direccion queda limpia' + (queda ? ', con lo que no era de Supabase (' + queda + ')' : ''), sinLaSesion(s) && s.hash === '' && s.consulta === queda, s.direccion);
    ok('  sin entrar ni preguntar nada a Supabase', !s.dentro && visto.usuario === 0 && visto.recover.length === 0, visto);
    await ctx.close();
  }
  const { ctx, p, visto } = await abrir('es', { nombre: 'sesion mala', url: BASE + VUELTA, conf: { usuario: false } });
  ok('una sesion que Supabase no reconoce: el formulario del enlace', await activo(p, 'auth-form-olvido', 12000));
  const s = await estado(p);
  ok('  con su aviso, sin entrar y sin apuntar nada', !!s.olvidoMsg && s.olvidoMsg.texto === t.authEnlaceCaducado.es && !s.dentro && s.marca === null && !s.nueva, s);
  ok('  la direccion queda limpia', sinLaSesion(s) && s.hash === '', s.direccion);
  ok('  se ha preguntado a Supabase', visto.usuario >= 1, visto.usuario);
  await ctx.close();
}

async function recargar() {
  console.log('\n— la pagina recargada a media recuperacion —');
  const { ctx, p, visto } = await abrir('es', { nombre: 'recargar', url: BASE + VUELTA });
  await activo(p, 'auth-form-nueva', 12000);
  await p.reload({ waitUntil: 'load' });
  ok('al recargar sigue pidiendo la contraseña nueva', await activo(p, 'auth-form-nueva', 12000));
  let s = await estado(p);
  ok('con el email de la cuenta', s.emailNueva === USUARIO.email && s.dentro && s.marca === '1', s);
  await p.evaluate(() => window.closeAuthModal());
  await p.evaluate(() => window.openAuthModal());
  s = await estado(p);
  ok('cerrar y abrir la cuenta: lo mismo, no «Sesion iniciada»', s.abierto && s.nueva && !s.logged, s);
  await p.evaluate(() => window.AppAuth.logout());
  await espera(p, () => !window.AppAuth.isLoggedIn());
  await p.waitForTimeout(200);
  s = await estado(p);
  ok('al cerrar la sesion se acaba: ni marca ni formulario', !s.dentro && s.marca === null && !s.nueva && s.login && visto.salir >= 1, s);
  await p.evaluate(() => { window.closeAuthModal(); window.openAuthModal(); });
  s = await estado(p);
  ok('y la cuenta vuelve a abrirse en entrar', s.login && !s.nueva && !s.logged, s);
  await ctx.close();
}

async function loQueNoEs() {
  console.log('\n— lo que no es una recuperacion —');
  let { ctx, p, visto } = await abrir('es', { nombre: 'confirmar', url: BASE + VUELTA.replace('type=recovery', 'type=signup') });
  await p.waitForTimeout(1500);
  let s = await estado(p);
  ok('la vuelta de confirmar el email no abre nada ni inicia sesion', !s.abierto && !s.dentro && visto.usuario === 0 && s.marca === null, s);
  ok('y su sesion tambien se quita de la direccion', sinLaSesion(s) && s.hash === '', s.direccion);
  await ctx.close();
  ({ ctx, p, visto } = await abrir('es', { nombre: 'sos', url: BASE + '#sos' }));
  await p.waitForTimeout(1200);
  s = await estado(p);
  ok('una direccion de la app (#sos) se queda como esta', s.hash === '#sos' && !s.abierto, s);
  await ctx.close();
  ({ ctx, p, visto } = await abrir('es', { nombre: 'normal' }));
  await p.waitForTimeout(600);
  s = await estado(p);
  ok('y sin nada en la direccion, nada: ni cuenta abierta ni peticiones', !s.abierto && s.hash === '' && visto.usuario === 0 && visto.recover.length === 0 && visto.put.length === 0, s);
  await ctx.close();
}

async function idiomas() {
  console.log('\n— los once idiomas, a 320 px —');
  const t = TX || {};
  for (const L of IDIOMAS) {
    const falta = CLAVES.filter(k => !t[k] || typeof t[k][L] !== 'string' || !t[k][L].trim());
    if (!ok(L + ': las doce filas traen su texto', falta.length === 0, falta)) continue;
    let { ctx, p, visto } = await abrir(L, { nombre: 'idioma', ancho: 320, alto: 568 });
    await p.evaluate(() => window.openAuthModal());
    await p.fill('#auth-login-email', 'ana@ejemplo.org');
    const enlace = await p.evaluate(() => { const b = document.getElementById('auth-olvido-btn'), r = b.getBoundingClientRect(); return { texto: b.textContent, alto: Math.round(r.height), sobra: b.scrollWidth - b.clientWidth }; });
    await p.click('#auth-olvido-btn');
    await activo(p, 'auth-form-olvido');
    await p.click('#auth-olvido-submit');
    await conMensaje(p, 'auth-olvido-msg');
    const m = await p.evaluate(() => {
      const q = id => document.getElementById(id), caja = q('auth-form-olvido').closest('.auth-modal') || q('auth-form-olvido').parentElement, c = caja.getBoundingClientRect();
      const fuera = ['auth-olvido-texto', 'auth-olvido-email', 'auth-olvido-submit', 'auth-olvido-msg', 'auth-olvido-volver'].filter(id => { const r = q(id).getBoundingClientRect(); return r.left < c.left - 0.5 || r.right > c.right + 0.5 || q(id).scrollWidth > q(id).clientWidth + 1; });
      return { texto: q('auth-olvido-texto').textContent, boton: q('auth-olvido-submit').textContent, volver: q('auth-olvido-volver').textContent, msg: q('auth-olvido-msg').textContent,
        etiqueta: q('auth-olvido-email-label').textContent, esperado: window.t().authEmailLabel, fuera, cajaIzq: c.left, cajaDer: c.right, ancho: innerWidth,
        barra: caja.scrollWidth > caja.clientWidth + 1, altoVolver: Math.round(q('auth-olvido-volver').getBoundingClientRect().height) };
    });
    const mal = [];
    if (enlace.texto !== t.authOlvidoEnlace[L]) mal.push('enlace: ' + enlace.texto);
    if (m.texto !== t.authOlvidoTexto[L]) mal.push('texto');
    if (m.boton !== t.authOlvidoEnviar[L]) mal.push('boton: ' + m.boton);
    if (m.volver !== t.authOlvidoVolver[L]) mal.push('volver: ' + m.volver);
    if (m.msg !== t.authOlvidoEnviado[L]) mal.push('enviado: ' + m.msg);
    if (m.etiqueta !== m.esperado) mal.push('etiqueta: ' + m.etiqueta);
    /* el email se llama igual en la frase, en el aviso y en la etiqueta del campo que tienen al lado */
    const dice = x => String(x).toLowerCase().includes(String(m.esperado).toLowerCase());
    if (!dice(t.authOlvidoTexto[L]) || !dice(t.authOlvidoEnviado[L])) mal.push('el email no se llama como en su etiqueta («' + m.esperado + '»)');
    ok(L + ': pedir el enlace, con sus textos, y el email se llama como en su etiqueta', mal.length === 0 && visto.recover.length === 1, mal.length ? mal : visto.recover);
    ok(L + ': nada se sale de la caja, y la caja cabe en la pantalla', m.fuera.length === 0 && !m.barra && m.cajaIzq >= -0.5 && m.cajaDer <= m.ancho + 0.5 && enlace.sobra <= 1, m);
    ok(L + ': los dos enlaces, de 44 px de alto o mas', enlace.alto >= 44 && m.altoVolver >= 44, { enlace: enlace.alto, volver: m.altoVolver });
    await ctx.close();

    ({ ctx, p, visto } = await abrir(L, { nombre: 'idioma, la nueva', ancho: 320, alto: 568, url: BASE + VUELTA }));
    await activo(p, 'auth-form-nueva', 12000);
    await p.evaluate(l => window.setLang(l), L);
    await p.waitForTimeout(200);
    await p.fill('#auth-nueva-password', BUENA);
    const antes = await p.evaluate(() => {
      const q = id => document.getElementById(id), caja = q('auth-form-nueva').closest('.auth-modal') || q('auth-form-nueva').parentElement, c = caja.getBoundingClientRect();
      const fuera = ['auth-nueva-texto', 'auth-nueva-email', 'auth-nueva-password', 'auth-nueva-submit'].filter(id => { const r = q(id).getBoundingClientRect(); return r.left < c.left - 0.5 || r.right > c.right + 0.5; });
      return { texto: q('auth-nueva-texto').textContent, etiqueta: q('auth-nueva-password-label').textContent, boton: q('auth-nueva-submit').textContent, fuera, barra: caja.scrollWidth > caja.clientWidth + 1 };
    });
    await p.click('#auth-nueva-submit');
    await espera(p, x => { const e = document.getElementById('auth-nueva-msg'); return e.classList.contains('show') && e.textContent === x; }, t.authNuevaHecho[L]);
    const s = await estado(p);
    const mal2 = [];
    if (antes.texto !== t.authNuevaTexto[L]) mal2.push('texto: ' + antes.texto);
    if (antes.etiqueta !== t.authNuevaLabel[L]) mal2.push('etiqueta: ' + antes.etiqueta);
    if (antes.boton !== t.authNuevaGuardar[L]) mal2.push('boton: ' + antes.boton);
    if (!s.nuevaMsg || s.nuevaMsg.texto !== t.authNuevaHecho[L]) mal2.push('hecho: ' + (s.nuevaMsg && s.nuevaMsg.texto));
    ok(L + ': la contraseña nueva, con sus textos y dentro de la caja', mal2.length === 0 && antes.fuera.length === 0 && !antes.barra && visto.put.length === 1, mal2.length ? mal2 : antes);
    await ctx.close();
  }
}

(async () => {
  console.log('=== «He olvidado mi contraseña» (' + BASE + ') ===');
  if (!ok('las doce filas estan en index.html', !!TX && CLAVES.every(k => TX[k]), TX ? CLAVES.filter(k => !TX[k]) : 'no encuentro el bloque de UI_TX')) {
    console.log('\n' + hechas + ' comprobaciones, ' + fallos + ' en rojo');
    process.exit(1);
  }
  ok('once idiomas', IDIOMAS.length === 11, IDIOMAS);
  const calla = IDIOMAS.filter(L => {
    try { return !String(JSON.parse(fs.readFileSync(path.join(RAIZ, 'idiomas', 'privacidad', L + '.json'), 'utf8')).ppTercHibp || '').includes(POLITICA[L] || '\u0000'); }
    catch (e) { return true; }
  });
  ok('la politica dice, en los once idiomas, que la contraseña nueva tambien se mira en las filtraciones', calla.length === 0, calla);
  browser = await chromium.launch();
  try {
    await pedirElEnlace();
    await laVuelta();
    await caducados();
    await recargar();
    await loQueNoEs();
    await idiomas();
  } finally { await browser.close(); }
  console.log('');
  ok('ningun error de pagina', errores.length === 0, errores.slice(0, 5));
  console.log('\n' + hechas + ' comprobaciones, ' + fallos + ' en rojo');
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error('  *** el control ha reventado: ' + (e && e.stack || e)); process.exit(1); });
