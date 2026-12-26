/* precios-carburantes — el puente de los precios de las gasolineras (26 de diciembre de 2026).

   POR QUÉ. Desde el 9 de diciembre de 2026 el servicio del Ministerio (energia.serviciosmin.gob.es) contesta a un móvil
   y no contesta nunca a los servidores de GitHub, donde trabaja nuestro robot: tiempo agotado en todas las pasadas. El
   Excel del Geoportal, probado también desde GitHub: 0 de 30. El robot necesita pedirlos desde otro sitio, y Tenerife Go
   ya tiene uno en Europa: su proyecto de Supabase, en Irlanda.

   QUÉ HACE. Pide al Ministerio UNA de las dos direcciones de FUENTES, mira que la respuesta sea la buena y se la da al
   robot tal cual, sin tocar un dato. Las cuentas las sigue haciendo tools/precios_gasolineras.py.

   QUÉ NO HACE. No es un puente para nada más: quien llama elige «38» o «05», no una dirección. No lee ni escribe en la
   base de datos, no ve a los usuarios y no guarda nada. Se presenta por su nombre (User-Agent), sin esconderse.

   QUIÉN PUEDE LLAMAR. Solo los flujos de FLUJOS, desde la rama main de este repositorio. No hay ninguna clave guardada
   en ningún sitio: GitHub firma en cada pasada un pase que dura minutos (OIDC) y aquí se comprueba la firma, para quién
   es, de qué repositorio y de qué flujo viene. Un «fork» no puede: su pase lleva el nombre de su repositorio.

   Lo prueba tools/probar_puente_gasolineras.mjs, sin red. */

const BASE = 'https://energia.serviciosmin.gob.es/ServiciosRestCarburantes/PreciosCarburantes/EstacionesTerrestres/';
export const FUENTES = { '38': BASE + 'FiltroProvincia/38', '05': BASE + 'FiltroCCAA/05' };
export const EMISOR = 'https://token.actions.githubusercontent.com';
export const PARA = 'precios-carburantes.tenerifego.app';
export const REPO = 'jerome4551/tenerife-go';
export const REPO_ID = '1253669314';
export const FLUJOS = [
  REPO + '/.github/workflows/precios-gasolineras.yml@refs/heads/main',
  REPO + '/.github/workflows/registro-gasolineras.yml@refs/heads/main'
];
const AGENTE = 'TenerifeGo/1.0 (+https://tenerifego.app/)';
const INTENTOS = 3, ESPERA_MS = 25000, PAUSA_MS = 3000;   // 81 s como mucho: Supabase corta a los 150
const MAX_BYTES = 4 * 1024 * 1024;                        // Canarias entera pesa unos 550 kB
const MARGEN_S = 60;                                      // relojes que no van a la par

const b64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const leer = s => JSON.parse(new TextDecoder().decode(b64(s)));
const respuesta = (estado, cuerpo, cab) => new Response(typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo),
  { status: estado, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }, cab || {}) });

/* El pase de GitHub: devuelve '' si vale, o por qué no. */
export async function revisarPase(pase, o) {
  const trozos = String(pase || '').split('.');
  if (trozos.length !== 3 || pase.length > 8192) return 'sin pase';
  let cab, d;
  try { cab = leer(trozos[0]); d = leer(trozos[1]); } catch (e) { return 'pase ilegible'; }
  if (cab.alg !== 'RS256' || typeof cab.kid !== 'string') return 'firma de otro tipo';
  let claves;
  try {
    const r = await o.fetch(EMISOR + '/.well-known/jwks', { signal: AbortSignal.timeout(10000), redirect: 'error' });
    if (!r.ok) return 'claves de GitHub: HTTP ' + r.status;
    claves = (await r.json()).keys || [];
  } catch (e) { return 'claves de GitHub: no llegan'; }
  const k = claves.find(x => x.kid === cab.kid && x.kty === 'RSA');
  if (!k) return 'clave desconocida';
  let vale = false;
  try {
    const clave = await crypto.subtle.importKey('jwk', { kty: 'RSA', n: k.n, e: k.e, alg: 'RS256', ext: true },
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    vale = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', clave, b64(trozos[2]), new TextEncoder().encode(trozos[0] + '.' + trozos[1]));
  } catch (e) { return 'firma ilegible'; }
  if (!vale) return 'firma falsa';
  const ya = o.ahora() / 1000;
  if (d.iss !== EMISOR) return 'emisor';
  if (d.aud !== PARA) return 'destinatario';
  if (!(typeof d.exp === 'number' && ya < d.exp + MARGEN_S)) return 'caducado';
  if (!(typeof d.nbf === 'number' && ya > d.nbf - MARGEN_S)) return 'todavía no vale';
  if (d.repository !== REPO || String(d.repository_id) !== REPO_ID) return 'repositorio';
  if (!o.flujos.includes(d.workflow_ref)) return 'flujo';
  return '';
}

/* Una respuesta buena del Ministerio: el texto tal cual, o un error que dice qué ha pasado. */
async function pedir(url, o) {
  const r = await o.fetch(url, { headers: { Accept: 'application/json', 'User-Agent': AGENTE }, signal: AbortSignal.timeout(o.espera), redirect: 'error' });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const b = await r.arrayBuffer();
  if (b.byteLength > MAX_BYTES) throw new Error('demasiado grande: ' + b.byteLength);
  const t = new TextDecoder().decode(b);
  let d;
  try { d = JSON.parse(t); } catch (e) { throw new Error('no es JSON'); }
  if (String((d && d.ResultadoConsulta) || '').trim().toUpperCase() !== 'OK') throw new Error('no dice OK');
  if (!Array.isArray(d.ListaEESSPrecio) || !d.ListaEESSPrecio.length) throw new Error('sin gasolineras');
  return t;
}

export async function atender(req, opc) {
  const o = Object.assign({ fetch: (u, q) => fetch(u, q), ahora: () => Date.now(), flujos: FLUJOS, espera: ESPERA_MS, pausa: PAUSA_MS }, opc || {});
  if (req.method !== 'GET') return respuesta(405, { error: 'solo GET' }, { Allow: 'GET' });
  const no = await revisarPase((/^Bearer (\S+)$/.exec(req.headers.get('Authorization') || '') || [])[1], o);
  if (no) return respuesta(401, { error: 'pase no válido: ' + no });
  const ambito = new URL(req.url).searchParams.get('ambito') || '';
  if (!Object.prototype.hasOwnProperty.call(FUENTES, ambito)) return respuesta(400, { error: 'ambito: 38 o 05' });
  const fallos = [];
  for (let i = 0; i < INTENTOS; i++) {
    if (i) await new Promise(f => setTimeout(f, o.pausa));
    try { return respuesta(200, await pedir(FUENTES[ambito], o), { 'X-Intentos': String(i + 1) }); }
    catch (e) { fallos.push(e && e.name === 'TimeoutError' ? 'tiempo agotado' : String((e && e.message) || e).slice(0, 160)); }
  }
  return respuesta(502, { error: 'el Ministerio no contesta', intentos: fallos });
}
