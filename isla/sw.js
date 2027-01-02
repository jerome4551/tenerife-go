// Trabajador de servicio de «Tenerife Go a través del tiempo». Solo manda en /isla/ y no toca nada de la aplicación.
// Con la isla descargada (botón «Sin conexión»), el juego abre y funciona sin red. Lo descargado vive en IndexedDB, fuera de las cachés de la aplicación, que se vacían al cambiar de versión.
// Cada fichero se guarda por su huella (sha256); «lista» dice qué huella tiene cada ruta. Una versión nueva se baja al lado de la vieja y se cambia de golpe al final: nunca se mezclan.
const BD = 'tgo-isla', BASE = new URL('./', self.location).pathname, TIPO = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', json: 'application/json', png: 'image/png', webp: 'image/webp', jpg: 'image/jpeg', woff2: 'font/woff2', txt: 'text/plain; charset=utf-8', bin: 'application/octet-stream' };
let bd = null, lista, pagina;
const abre = () => bd || (bd = new Promise((si, no) => { const q = indexedDB.open(BD, 1); q.onupgradeneeded = () => { for (const s of ['f', 'm']) if (!q.result.objectStoreNames.contains(s)) q.result.createObjectStore(s); }; q.onsuccess = () => { const d = q.result; d.onversionchange = () => { d.close(); bd = null; }; d.onclose = () => { bd = null; }; si(d); }; q.onerror = () => no(q.error); q.onblocked = () => no(new Error('ocupada')); }).catch(e => { bd = null; throw e; }));
const lee = (s, k) => abre().then(d => new Promise((si, no) => { const r = d.transaction(s).objectStore(s).get(k); r.onsuccess = () => si(r.result); r.onerror = () => no(r.error); }));
const pon = (s, k, v) => abre().then(d => new Promise((si, no) => { const t = d.transaction(s, 'readwrite'); t.objectStore(s).put(v, k); t.oncomplete = () => si(); t.onerror = t.onabort = () => no(t.error); }));
const laLista = async () => { if (lista === undefined) lista = await lee('m', 'lista').catch(() => null) || null; return lista; };
// lo guardado de una ruta, o nada
async function guardado(ruta) { const L = await laLista(), h = L && L.f[ruta]; if (!h) return null; const b = await lee('f', h).catch(() => null); return b ? new Response(b, { headers: { 'Content-Type': TIPO[ruta.split('.').pop()] || TIPO.bin, 'Content-Length': String(b.byteLength) } }) : null; }
const pasajero = r => r.status >= 500 || r.status === 429 || r.status === 408, tarda = ms => new Promise((_, no) => setTimeout(() => no(new Error('tarda')), ms));
async function sirve(req) {
  const u = new URL(req.url), ruta = decodeURIComponent(u.pathname.slice(BASE.length)) || 'index.html', L = await laLista();
  // la página: primero la red, que puede traer una versión nueva; si no llega en cuatro segundos, la guardada
  if (req.mode === 'navigate') { try { const r = await (L ? Promise.race([fetch(req), tarda(4000)]) : fetch(req)); if (!(L && pasajero(r))) return r; } catch (e) { if (!L) return Response.redirect(new URL('../', self.location)); } return await guardado('index.html') || Response.redirect(new URL('../', self.location)); }
  // el programa dice de qué versión es la página: isla.js?45
  if (ruta === 'isla.js' && u.search.length > 1) { pagina = +u.search.slice(1) || 0; pon('m', 'pagina', pagina).catch(() => { }); } if (pagina === undefined) pagina = await lee('m', 'pagina').catch(() => 0) || 0;
  // si lo guardado es de esta misma versión, sale de ahí: más rápido y sin gastar datos
  if (L && L.ver === pagina && ruta !== 'lista.json' && !/^\?[0-9a-f]{16}$/.test(u.search)) { const r = await guardado(ruta); if (r) return r; }
  return fetch(req);
}
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('message', e => { if (e.data === 'lista') lista = undefined; });
self.addEventListener('fetch', e => { const q = e.request; if (q.method !== 'GET' || !q.url.startsWith(self.location.origin + BASE)) return; e.respondWith(sirve(q)); });
