#!/usr/bin/env node
/* probar_puente_gasolineras.mjs — cómo bajan los robots los precios del Ministerio, sin red:
     · la función de Supabase (supabase/functions/precios-carburantes): el Ministerio y las claves de GitHub son de
       mentira, y los pases se firman aquí con una clave de usar y tirar. Que solo entra quien debe, que solo sale a las
       dos direcciones del Ministerio, que los datos pasan sin tocar un byte y que un fallo se dice, no se tapa;
     · tools/bajar_carburantes.sh, con un curl de mentira: primero el puente, después los dos dominios, y si no llega
       nada, sale con error y no toca el fichero que había;
     · los dos flujos: usan ese guion, y el pase de GitHub solo lo piden ellos.

       node tools/probar_puente_gasolineras.mjs

   Sale con 1 si algo falla. No escribe nada. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RAIZ = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const F = await import(path.join(RAIZ, 'supabase/functions/precios-carburantes/logica.mjs'));
let bien = 0, mal = 0;
setInterval(() => {}, 1000);   // sin red, los plazos de AbortSignal no mantienen vivo a Node: que no se vaya a medias
const vale = (t, ok, x) => { if (ok) bien++; else { mal++; console.log('  FALLO: ' + t + (x === undefined ? '' : ' · ' + JSON.stringify(x))); } };

const b64u = b => Buffer.from(b).toString('base64url');
const par = () => crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
const buena = await par(), otra = await par();
const jwk = Object.assign(await crypto.subtle.exportKey('jwk', buena.publicKey), { kid: 'k1', use: 'sig' });
const AHORA = Date.parse('2026-12-26T16:00:00Z'), s = AHORA / 1000;
const datos = {
  iss: F.EMISOR, aud: F.PARA, exp: s + 300, nbf: s - 10, iat: s - 5, repository: F.REPO, repository_id: F.REPO_ID,
  workflow_ref: F.FLUJOS[0], ref: 'refs/heads/main'
};
async function pase(cambios, cab, clave) {
  const c = b64u(JSON.stringify(Object.assign({ alg: 'RS256', typ: 'JWT', kid: 'k1' }, cab || {})));
  const d = b64u(JSON.stringify(Object.assign({}, datos, cambios || {})));
  return c + '.' + d + '.' + b64u(new Uint8Array(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', clave || buena.privateKey, new TextEncoder().encode(c + '.' + d))));
}
// una respuesta con lo que podría estropearse por el camino: acentos, espacios, comas y el orden de las claves
const REGISTRO = '{"Fecha":"26/12/2026 17:00:00", "ListaEESSPrecio":[{"IDEESS":"7858","Rótulo":"EL ESCOBONAL ñ €","Precio Gasolina 95 E5":"1,499"}],\r\n"Nota":"", "ResultadoConsulta":"OK"}';
async function llamar(q) {
  const v = Object.assign({ metodo: 'GET', ambito: '38', ministerio: [() => new Response(REGISTRO)], claves: () => Response.json({ keys: [jwk] }) }, q || {});
  const vistas = [], agentes = [];
  let n = 0;
  const fetch = async (u, o) => {
    if (u === F.EMISOR + '/.well-known/jwks') return v.claves();
    vistas.push(u); agentes.push(o.headers['User-Agent']);
    vale('ninguna petición sigue una redirección', o.redirect === 'error');
    vale('toda petición lleva su plazo', o.signal instanceof AbortSignal);
    return v.ministerio[Math.min(n++, v.ministerio.length - 1)](o);
  };
  const h = {};
  const p = v.pase === undefined ? await pase() : v.pase;
  if (p !== null) h.Authorization = 'Bearer ' + p;
  const r = await F.atender(new Request('https://x.supabase.co/functions/v1/precios-carburantes' + (v.ambito === null ? '' : '?ambito=' + v.ambito) + (v.mas || ''), { method: v.metodo, headers: h }),
    { fetch, ahora: () => AHORA, pausa: 1, espera: v.espera || 1000 });
  return { estado: r.status, cuerpo: await r.text(), cab: r.headers, vistas, agentes };
}

/* 1 · lo bueno */
let r = await llamar();
vale('con su pase, 200', r.estado === 200, r);
vale('los datos, sin tocar un byte', r.cuerpo === REGISTRO);
vale('una sola petición, a la provincia 38', r.vistas.length === 1 && r.vistas[0] === F.FUENTES['38'], r.vistas);
vale('se presenta por su nombre', /TenerifeGo.*tenerifego\.app/.test(r.agentes[0]), r.agentes);
vale('no se guarda en ningún sitio de paso', r.cab.get('Cache-Control') === 'no-store');
r = await llamar({ ambito: '05', pase: await pase({ workflow_ref: F.FLUJOS[1] }) });
vale('el registro de Canarias, con el otro flujo', r.estado === 200 && r.vistas[0] === F.FUENTES['05'], r.vistas);
const DIR = 'https://energia.serviciosmin.gob.es/ServiciosRestCarburantes/PreciosCarburantes/EstacionesTerrestres/';   // escritas aquí a mano, a propósito
vale('las dos direcciones del Ministerio, y ninguna más', JSON.stringify(Object.entries(F.FUENTES).sort()) === JSON.stringify([['05', DIR + 'FiltroCCAA/05'], ['38', DIR + 'FiltroProvincia/38']]), F.FUENTES);
vale('los dos flujos, solo desde main', F.FLUJOS.length === 2 && F.FLUJOS.every(f => /^jerome4551\/tenerife-go\/\.github\/workflows\/(precios|registro)-gasolineras\.yml@refs\/heads\/main$/.test(f)), F.FLUJOS);
F.FLUJOS.forEach(f => vale('el flujo existe: ' + f, fs.existsSync(path.join(RAIZ, f.split('@')[0].slice(F.REPO.length + 1)))));

/* 2 · quien no debe, no entra, y al Ministerio no le llega nada */
const [c0, d0, f0] = (await pase()).split('.');
const cambiado = b64u(JSON.stringify(Object.assign({}, datos, { sub: 'otro' })));
const malos = {
  'sin pase': null, 'pase vacío': '', 'cualquier cosa': 'hola', 'tres trozos sin sentido': 'a.b.c',
  'firmado por otro': await pase({}, {}, otra.privateKey), 'cambiado después de firmar': c0 + '.' + cambiado + '.' + f0, 'sin firma': c0 + '.' + d0 + '.',
  'algoritmo «none»': b64u('{"alg":"none","kid":"k1"}') + '.' + d0 + '.' + f0, 'algoritmo HS256': await pase({}, { alg: 'HS256' }), 'clave que no existe': await pase({}, { kid: 'k9' }),
  'de otro emisor': await pase({ iss: 'https://ejemplo.com' }), 'para otro destinatario': await pase({ aud: 'https://github.com/jerome4551' }), 'destinatario en lista': await pase({ aud: [F.PARA] }),
  'caducado': await pase({ exp: s - 61 }), 'sin caducidad': await pase({ exp: undefined }), 'del futuro': await pase({ nbf: s + 61 }), 'sin inicio': await pase({ nbf: undefined }),
  'de otro repositorio': await pase({ repository: 'otro/tenerife-go' }), 'mismo nombre, otro número': await pase({ repository_id: '1' }),
  'de un fork con su flujo': await pase({ repository: 'otro/tenerife-go', repository_id: '2', workflow_ref: 'otro/tenerife-go/.github/workflows/precios-gasolineras.yml@refs/heads/main' }),
  'de otra rama': await pase({ workflow_ref: F.FLUJOS[0].replace('heads/main', 'heads/prueba') }), 'de otro flujo': await pase({ workflow_ref: F.FLUJOS[0].replace('precios-gasolineras', 'vigia-sos') }),
  'sin flujo': await pase({ workflow_ref: undefined }), 'larguísimo': 'a.' + 'b'.repeat(9000) + '.c'
};
for (const [t, p] of Object.entries(malos)) {
  r = await llamar({ pase: p });
  vale('no entra: ' + t, r.estado === 401 && !r.vistas.length && !r.cuerpo.includes('ESCOBONAL'), { estado: r.estado, cuerpo: r.cuerpo.slice(0, 90), vistas: r.vistas });
}
for (const [t, c] of [['sin claves de GitHub', () => new Response('', { status: 500 })], ['GitHub caído', () => { throw new Error('red'); }], ['claves vacías', () => Response.json({})]]) {
  r = await llamar({ claves: c });
  vale('sin poder comprobar la firma, no entra: ' + t, r.estado === 401 && !r.vistas.length, r.estado);
}
vale('dentro del margen de un minuto, entra', (await llamar({ pase: await pase({ exp: s - 30, nbf: s + 30 }) })).estado === 200);

/* 3 · no es un puente para nada más */
for (const a of [null, '', '35', 'constructor', '__proto__', 'https://ejemplo.com/', '38/../05', '../../']) {
  r = await llamar({ ambito: a });
  vale('ámbito que no existe: ' + a, r.estado === 400 && !r.vistas.length, { estado: r.estado, vistas: r.vistas });
}
r = await llamar({ mas: '&url=https://ejemplo.com/&ambito=05' });
vale('lo que se añada no cambia la dirección', r.vistas.length === 1 && r.vistas[0] === F.FUENTES['38'], r.vistas);
for (const m of ['POST', 'PUT', 'DELETE', 'OPTIONS', 'HEAD']) vale('solo GET: ' + m, (await llamar({ metodo: m })).estado === 405);

/* 4 · un fallo se dice, y no se inventa nada */
const E503 = () => new Response('Service Unavailable', { status: 503 });
r = await llamar({ ministerio: [E503, () => new Response(REGISTRO)] });
vale('si falla una vez, insiste', r.estado === 200 && r.vistas.length === 2 && r.cab.get('X-Intentos') === '2', r.estado);
r = await llamar({ ministerio: [E503] });
vale('tres veces mal: 502, y dice por qué', r.estado === 502 && r.vistas.length === 3 && JSON.stringify(JSON.parse(r.cuerpo).intentos) === '["HTTP 503","HTTP 503","HTTP 503"]', r.cuerpo);
const callado = o => new Promise((_, no) => o.signal.addEventListener('abort', () => no(o.signal.reason)));
r = await llamar({ ministerio: [callado], espera: 40 });
vale('no contesta: no se queda colgado', r.estado === 502 && JSON.parse(r.cuerpo).intentos.join() === 'tiempo agotado,tiempo agotado,tiempo agotado', r.cuerpo);
for (const [t, c] of [['una página web', '<html>Mantenimiento</html>'], ['sin OK', REGISTRO.replace('"OK"', '"ERROR"')], ['la lista vacía', '{"ResultadoConsulta":"OK","ListaEESSPrecio":[]}'],
  ['sin lista', '{"ResultadoConsulta":"OK"}'], ['nada', ''], ['null', 'null'], ['enorme, aunque diga OK', REGISTRO.replace('"Nota":""', '"Nota":"' + 'a'.repeat(4 * 1024 * 1024) + '"')]]) {
  r = await llamar({ ministerio: [() => new Response(c)] });
  vale('respuesta que no vale: ' + t, r.estado === 502 && !r.cuerpo.includes('ESCOBONAL'), { estado: r.estado, cuerpo: r.cuerpo.slice(0, 120) });
}

/* 5 · lo que el código no puede llevar: ninguna clave, ni la base de datos */
const cod = ['logica.mjs', 'index.ts'].map(f => fs.readFileSync(path.join(RAIZ, 'supabase/functions/precios-carburantes', f), 'utf8')).join('\n');
vale('sin claves ni base de datos', !/Deno\.env|SERVICE_ROLE|sb_secret|createClient|postgres|eyJ[A-Za-z0-9_-]{20}/i.test(cod));
vale('la función publicada usa solo los flujos de main', /Deno\.serve\(\(req: Request\) => atender\(req\)\);/.test(cod));

/* 6 · bajar_carburantes.sh, con un curl de mentira que apunta cada petición y contesta lo que diga PLAN */
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'carburantes-'));
fs.writeFileSync(path.join(TMP, 'curl'), `#!/usr/bin/env python3
import json, os, sys
a = sys.argv[1:]; url = [x for x in a if x.startswith('https://')][0]
sal = a[a.index('-o') + 1] if '-o' in a else None
quien = 'pase' if 'pase.ejemplo' in url else 'puente' if 'supabase.co' in url else 'nuevo' if 'serviciosmin' in url else 'antiguo'
with open(os.environ['APUNTES'], 'a') as f: f.write(json.dumps({'quien': quien, 'url': url, 'args': a}) + chr(10))
n = sum(1 for l in open(os.environ['APUNTES']) if json.loads(l)['quien'] == quien)
plan = json.loads(os.environ['PLAN']).get(quien, ['28']); c = plan[min(n, len(plan)) - 1]
cuerpo = '{"value":"PASE%d"}' % n if quien == 'pase' else 'datos de ' + quien if c == '200' else '' if c == 'vacio' else '{"error":"' + c + '"}'
if c == '28':
    if '-w' in a: print('000', end='')
    sys.exit(28)
if c not in ('200', 'vacio') and '--fail' in a: sys.exit(22)
if sal: open(sal, 'w').write(cuerpo)
else: print(cuerpo)
if '-w' in a: print('200' if c == 'vacio' else c, end='')
`, { mode: 0o755 });
let vez = 0;
function bajar(plan, q) {
  const v = Object.assign({ args: ['38'], conPase: true, habia: null }, q || {});
  const dir = path.join(TMP, String(++vez)), salida = path.join(dir, 'salida.json'), apuntes = path.join(dir, 'apuntes');
  fs.mkdirSync(dir); fs.writeFileSync(apuntes, '');
  if (v.habia !== null) fs.writeFileSync(salida, v.habia);
  const env = { PATH: TMP + path.delimiter + process.env.PATH, HOME: dir, TMPDIR: dir, PLAN: JSON.stringify(plan), APUNTES: apuntes, CARBURANTES_PAUSA: '0' };
  if (v.conPase) Object.assign(env, { ACTIONS_ID_TOKEN_REQUEST_URL: 'https://pase.ejemplo/x?y=1', ACTIONS_ID_TOKEN_REQUEST_TOKEN: 'LLAVE' });
  const x = spawnSync('bash', [path.join(RAIZ, 'tools/bajar_carburantes.sh'), ...v.args, ...(v.sinSalida ? [] : [salida])], { env, encoding: 'utf8', timeout: 20000 });
  const pet = fs.readFileSync(apuntes, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
  return { rc: x.status, sal: x.stdout + x.stderr, pet, quien: pet.map(p => p.quien).join(), datos: fs.existsSync(salida) ? fs.readFileSync(salida, 'utf8') : null, sobra: fs.readdirSync(dir).filter(f => !['salida.json', 'apuntes'].includes(f)) };
}
const OKP = { pase: ['200'], puente: ['200'] };
let b = bajar(OKP);
vale('con el puente, y nadie más', b.rc === 0 && b.quien === 'pase,puente' && b.datos === 'datos de puente', b);
vale('el puente, en Irlanda y con su pase', b.pet[1].args.includes('x-region: eu-west-1') && b.pet[1].args.includes('Authorization: Bearer PASE1') && b.pet[1].url.endsWith('/functions/v1/precios-carburantes?ambito=38'), b.pet[1]);
vale('el pase, para quien es', b.pet[0].url === 'https://pase.ejemplo/x?y=1&audience=' + F.PARA, b.pet[0].url);
vale('el pase no se ve en el registro', b.sal.split('\n').filter(l => l.includes('PASE')).every(l => l.startsWith('::add-mask::')) && !b.sal.includes('LLAVE'), b.sal);
vale('no deja ficheros sueltos', !b.sobra.length, b.sobra);
b = bajar(OKP, { args: ['05'] });
vale('Canarias entera', b.rc === 0 && b.pet[1].url.endsWith('?ambito=05'), b.pet);
b = bajar({ pase: ['200'], puente: ['502', '28', '200'] });
vale('el puente falla dos veces: insiste, con un pase nuevo cada vez', b.rc === 0 && b.quien === 'pase,puente,pase,puente,pase,puente' && b.datos === 'datos de puente' && b.pet[5].args.includes('Authorization: Bearer PASE3'), b);
b = bajar({ pase: ['200'], puente: ['502'], nuevo: ['200'] });
vale('el puente caído: el Ministerio, directamente', b.rc === 0 && b.datos === 'datos de nuevo' && b.quien === 'pase,puente,pase,puente,pase,puente,nuevo', b);
vale('y dice qué contestó el puente', b.sal.includes('502 {"error":"502"}'), b.sal);
b = bajar({ pase: ['28'], nuevo: ['28'], antiguo: ['200'] });
vale('sin pase de GitHub y sin el dominio nuevo: el antiguo', b.rc === 0 && b.datos === 'datos de antiguo' && !b.quien.includes('puente'), b);
b = bajar({ nuevo: ['200'] }, { conPase: false });
vale('fuera de GitHub: directamente', b.rc === 0 && b.quien === 'nuevo' && b.pet[0].url.endsWith('/EstacionesTerrestres/FiltroProvincia/38'), b);
b = bajar({ nuevo: ['200'] }, { conPase: false, args: ['05'] });
vale('fuera de GitHub, Canarias entera', b.rc === 0 && b.pet[0].url.endsWith('/EstacionesTerrestres/FiltroCCAA/05'), b);
b = bajar({ pase: ['200'], puente: ['502'], nuevo: ['28'], antiguo: ['503'] }, { habia: 'lo de antes' });
vale('nada contesta: error, y lo que había se queda', b.rc === 1 && b.datos === 'lo de antes' && b.sal.includes('::error::') && !b.sobra.length, b);
b = bajar({ pase: ['200'], puente: ['vacio'], nuevo: ['vacio'], antiguo: ['vacio'] });
vale('una respuesta vacía no vale', b.rc === 1 && b.datos === null, b);
for (const a of [['35'], ['']]) vale('ámbito que no existe: ' + a, (b = bajar(OKP, { args: a })).rc === 2 && !b.pet.length, b);
vale('sin decir dónde escribir, no baja nada', (b = bajar(OKP, { sinSalida: true })).rc === 2 && !b.pet.length, b);
fs.rmSync(TMP, { recursive: true, force: true });

/* 7 · los flujos: el pase, solo los dos que lo usan, y ninguno vuelve a pedirlo por su cuenta */
const DIRF = path.join(RAIZ, '.github/workflows');
const flujos = fs.readdirSync(DIRF).filter(f => /\.ya?ml$/.test(f)).map(f => [f, fs.readFileSync(path.join(DIRF, f), 'utf8').split('\n').filter(l => !/^\s*#/.test(l)).join('\n')]);
vale('«id-token: write», solo en los dos de las gasolineras', flujos.filter(([, t]) => /id-token/.test(t)).map(([f]) => f).sort().join() === 'precios-gasolineras.yml,registro-gasolineras.yml', flujos.filter(([, t]) => /id-token/.test(t)).map(([f]) => f));
for (const [f, a] of [['precios-gasolineras.yml', '38'], ['registro-gasolineras.yml', '05']]) {
  const t = (flujos.find(x => x[0] === f) || [])[1] || '';
  vale(f + ' baja con tools/bajar_carburantes.sh ' + a, t.includes('bash tools/bajar_carburantes.sh ' + a + ' ') && !/serviciosmin|minetur/.test(t));
  vale(f + ': un plazo para todo el trabajo', /^    timeout-minutes: \d+$/m.test(t));
  vale(f + ' no corre con lo que manda alguien de fuera', !/pull_request/.test(t));
}

console.log(mal ? '=== ' + mal + ' FALLO(S) de ' + (bien + mal) + ' ===' : '=== EL PUENTE DE LOS PRECIOS, EN VERDE (' + bien + ' comprobaciones) ===');
process.exit(mal ? 1 : 0);
