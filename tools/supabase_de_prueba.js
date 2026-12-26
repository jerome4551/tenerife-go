/* supabase_de_prueba.js — SOLO PARA LAS PRUEBAS (nota 163, 26 de diciembre de 2026): no va a la app, ni a sw.js, ni a la app de la tienda.
 *
 * QUÉ ES. Un Supabase de mentira en la RED, no en la página: contesta a lo que pide el vendor/supabase.js de verdad (…/auth/v1/ y
 * …/rest/v1/) con lo que tiene en la memoria de la prueba. Así se prueba la app entera: su cliente, su módulo de la cuenta y su perfil.
 * tools/perfil_nube_de_prueba.js hace otra cosa: cambia window.AppAuth dentro de la página, y por eso no ve nada de lo de la cuenta.
 *
 *     const { nube } = require('./supabase_de_prueba.js');
 *     const N = nube({ cuentas: [{ email, clave }], favoritos: ['teide'] });
 *     await N.poner(contexto);           contesta a Supabase en ese contexto de Playwright
 *     N.sesion()                         lo que se guarda en localStorage («tenerife-go-auth») para llegar con la sesión abierta
 *     N.t.favorites, N.t.perfiles …      las tablas, para mirarlas y para cambiarlas como si fuera otro móvil
 *     N.pide                             lo que se ha pedido: [{ m, ruta, cuerpo }]
 *     N.red = false                      sin red: las peticiones se cortan        N.tarda = 400      cada una tarda eso (ms)
 *     N.tope = 300                       las filas que da de una vez, como mucho (en Supabase, 1000 si nadie lo cambia)
 *     N.vuelta()                         el «#…» del enlace de recuperar la contraseña        N.falla = { recover: 429 }
 *
 * SE PORTA COMO supabase/*.sql: cada cuenta ve y toca lo suyo; pesos y caminatas no existen sin su fila de perfiles (23503) y se van con
 * ella; borrar_mi_cuenta() se lleva la cuenta y todo lo suyo, y a un administrador no lo borra. */
'use strict';
const crypto = require('crypto');
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'access-control-expose-headers': '*' };
const PK = { favorites: ['user_id', 'place_id'], perfiles: ['user_id'], pesos: ['user_id', 'fecha'], caminatas: ['user_id', 'id'] };
const b64 = o => Buffer.from(typeof o === 'string' ? o : JSON.stringify(o)).toString('base64url');

function nube(op) {
  op = Object.assign({ cuentas: [{ email: 'prueba@tenerifego.app', clave: 'Barranco-de-Masca-2026' }], favoritos: [] }, op);
  const N = { red: true, tarda: 0, tope: 1000, pide: [], falla: {}, admin: !!op.admin, confirmar: true, t: { favorites: [], perfiles: [], pesos: [], caminatas: [] } };
  N.cuentas = op.cuentas.map(c => Object.assign({ id: crypto.randomUUID(), confirmada: true }, c));
  op.favoritos.forEach(p => N.t.favorites.push({ user_id: N.cuentas[0].id, place_id: p }));
  const usuario = c => ({ id: c.id, aud: 'authenticated', role: 'authenticated', email: c.email, email_confirmed_at: '2026-11-01T10:00:00Z', app_metadata: { provider: 'email', providers: ['email'] }, user_metadata: {}, identities: [], created_at: '2026-11-01T10:00:00Z', updated_at: '2026-12-04T10:00:00Z' });
  const acceso = (c, ahora) => b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: c.id, aud: 'authenticated', role: 'authenticated', email: c.email, iat: ahora, exp: ahora + 3600, session_id: c.id }) + '.' + b64('firma-de-mentira');
  N.sesion = (c, ahora) => { c = c || N.cuentas[0]; ahora = ahora || Math.floor(Date.now() / 1000); return { access_token: acceso(c, ahora), token_type: 'bearer', expires_in: 3600, expires_at: ahora + 3600, refresh_token: 'refresco-' + c.id, user: usuario(c) }; };
  N.vuelta = (c, ahora) => { const s = N.sesion(c, ahora); return '#access_token=' + s.access_token + '&expires_at=' + s.expires_at + '&expires_in=3600&refresh_token=' + s.refresh_token + '&token_type=bearer&type=recovery'; };
  N.borrarCuenta = id => { N.cuentas = N.cuentas.filter(c => c.id !== id); Object.keys(N.t).forEach(k => { N.t[k] = N.t[k].filter(f => f.user_id !== id); }); };
  /* quién pregunta: lo que dice su token. La clave pública sola (anon) no es nadie */
  const quien = r => { const a = (r.headers().authorization || '').replace(/^Bearer /, '').split('.')[1]; try { const d = JSON.parse(Buffer.from(a, 'base64url')); return N.cuentas.find(c => c.id === d.sub) || null; } catch (e) { return null; } };

  function auth(r, u, camino) {
    const m = r.method(); let q = {}; try { q = JSON.parse(r.postData() || '{}'); } catch (e) {}
    const mal = (s, code, msg) => [s, { code: s, error_code: code, msg }];
    if (N.falla[camino]) return mal(N.falla[camino], N.falla[camino] === 429 ? 'over_email_send_rate_limit' : 'unexpected_failure', 'fallo pedido por la prueba');
    if (camino === 'token' && u.searchParams.get('grant_type') === 'password') {
      const c = N.cuentas.find(x => x.email === q.email); if (!c || c.clave !== q.password) return mal(400, 'invalid_credentials', 'Invalid login credentials');
      return c.confirmada ? [200, N.sesion(c, N.ahora && N.ahora())] : mal(400, 'email_not_confirmed', 'Email not confirmed');
    }
    if (camino === 'token') { const c = N.cuentas.find(x => 'refresco-' + x.id === q.refresh_token); return c ? [200, N.sesion(c, N.ahora && N.ahora())] : mal(400, 'refresh_token_not_found', 'Invalid Refresh Token'); }
    if (camino === 'signup') {
      if (N.cuentas.some(x => x.email === q.email)) return mal(422, 'user_already_exists', 'User already registered');
      const c = { id: crypto.randomUUID(), email: q.email, clave: q.password, confirmada: !N.confirmar }; N.cuentas.push(c); return [200, usuario(c)];
    }
    if (camino === 'recover') return [200, {}];
    if (camino === 'logout') return [204, null];
    if (camino === 'user') {
      const c = quien(r); if (!c) return mal(403, 'session_not_found', 'Session from session_id claim in JWT does not exist');
      if (m === 'PUT') { if (q.password === c.clave) return mal(422, 'same_password', 'New password should be different from the old password.'); c.clave = q.password; } return [200, usuario(c)];
    }
    return mal(400, 'validation_failed', 'no esperado por la prueba: ' + camino);
  }

  /* lo justo de PostgREST: eq. e in.(…), select, order, offset y limit, on_conflict y Prefer */
  function rest(r, u, tabla) {
    const c = quien(r), m = r.method(), pr = r.headers().prefer || '', p = u.searchParams; let q = null; try { q = JSON.parse(r.postData() || 'null'); } catch (e) {}
    const mal = (s, code, message) => [s, { code, message, details: null, hint: null }];
    if (tabla.startsWith('rpc/')) {
      const f = tabla.slice(4);
      if (f === 'es_admin') return [200, !!c && N.admin];
      if (f === 'borrar_mi_cuenta') { if (N.falla[f]) return mal(500, 'XX000', 'fallo pedido por la prueba'); if (!c || N.admin) return [200, false]; N.borrarCuenta(c.id); return [200, true]; }
      return [200, null];
    }
    if (!N.t[tabla]) return m === 'GET' ? [200, []] : [201, null];
    if (!c) return mal(401, '42501', 'permission denied for table ' + tabla); if (N.falla[tabla]) return mal(500, 'XX000', 'fallo pedido por la prueba');
    const fs = []; p.forEach((v, k) => { if (/^(select|order|offset|limit|on_conflict|columns)$/.test(k)) return; if (v.startsWith('eq.')) fs.push(f => String(f[k]) === v.slice(3)); else if (v.startsWith('in.(')) { const l = v.slice(4, -1).match(/"(?:[^"\\]|\\.)*"|[^,]+/g).map(x => x.replace(/^"|"$/g, '')); fs.push(f => l.includes(String(f[k]))); } });
    const pasa = f => f.user_id === c.id && fs.every(x => x(f)), da = f => { const s = p.get('select'); if (!s || s === '*') return Object.assign({}, f); const o = {}; s.split(',').forEach(k => { k = k.trim(); o[k] = f[k] === undefined ? null : f[k]; }); return o; };
    if (m === 'GET' || m === 'HEAD') {
      let l = N.t[tabla].filter(pasa); const o = p.get('order'); if (o) { const [k, d] = o.split('.'), g = d === 'desc' ? -1 : 1; l.sort((a, b) => a[k] < b[k] ? -g : a[k] > b[k] ? g : 0); }
      const n = l.length, de = +(p.get('offset') || 0), hasta = Math.min(n, de + Math.min(N.tope, +(p.get('limit') || N.tope))); l = l.slice(de, hasta).map(da);
      return [200, l, { 'content-range': (l.length ? de + '-' + (de + l.length - 1) : '*') + '/' + (/count=exact/.test(pr) ? n : '*') }];
    }
    if (m === 'POST') {
      const nuevas = Array.isArray(q) ? q : [q], copia = N.t[tabla].slice(), sale = [];
      for (const f of nuevas) {
        if (f.user_id !== c.id) return mal(403, '42501', 'new row violates row-level security policy for table "' + tabla + '"');
        if ((tabla === 'pesos' || tabla === 'caminatas') && !N.t.perfiles.some(x => x.user_id === c.id)) return mal(409, '23503', 'violates foreign key constraint');
        const i = copia.findIndex(x => PK[tabla].every(k => String(x[k]) === String(f[k]))); if (i >= 0 && !/resolution=(merge|ignore)-duplicates/.test(pr)) return mal(409, '23505', 'duplicate key value violates unique constraint');
        if (i >= 0) copia[i] = Object.assign({}, copia[i], f); else copia.push(Object.assign({}, f)); sale.push(f);
      }
      N.t[tabla] = copia; return /return=representation/.test(pr) ? [201, sale.map(da)] : [201, null];
    }
    if (m === 'PATCH') { const sale = []; N.t[tabla] = N.t[tabla].map(f => { if (!pasa(f)) return f; f = Object.assign({}, f, q); sale.push(f); return f; }); return /return=representation/.test(pr) ? [200, sale.map(da)] : [204, null]; }
    if (m === 'DELETE') { const id = tabla === 'perfiles' && N.t.perfiles.some(pasa); N.t[tabla] = N.t[tabla].filter(f => !pasa(f)); if (id) ['pesos', 'caminatas'].forEach(k => { N.t[k] = N.t[k].filter(f => f.user_id !== c.id); }); return [204, null]; }
    return mal(405, 'x', m);
  }

  /* lo que contesta a una petición: r es { method(), headers(), postData() } y u, su URL. [estado, cuerpo, cabeceras] */
  N.contesta = (r, u) => { const x = /\/(auth|rest)\/v1\/(.*)$/.exec(u.pathname); N.pide.push({ m: r.method(), ruta: x[1] + '/' + x[2] + u.search, cuerpo: r.postData() }); return x[1] === 'auth' ? auth(r, u, x[2]) : rest(r, u, x[2]); };
  N.poner = ctx => ctx.route(u => /\/(auth|rest)\/v1\//.test(new URL(u).pathname) && !/^(127\.0\.0\.1|localhost)$/.test(new URL(u).hostname), async ruta => {
    const r = ruta.request(), u = new URL(r.url());
    if (r.method() === 'OPTIONS') return ruta.fulfill({ status: 204, headers: CORS });
    if (!N.red) return ruta.abort('internetdisconnected');
    if (N.tarda) await new Promise(f => setTimeout(f, N.tarda));
    const [estado, cuerpo, cab] = N.contesta(r, u);
    return ruta.fulfill({ status: estado, headers: Object.assign({ 'content-type': 'application/json' }, CORS, cab), body: cuerpo === null ? '' : JSON.stringify(cuerpo) }).catch(() => {});
  });
  return N;
}
module.exports = { nube };
