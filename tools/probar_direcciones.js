#!/usr/bin/env node
/* probar_direcciones.js — la caja de la dirección de «A→B»: sugiere la app, y a Nominatim solo se
 * le pregunta cuando se pide (4 de diciembre de 2026, nota 102; auditoría del 4-12, A3).
 *
 * POR QUE EXISTE. La caja «O escriba una dirección…» pedía sugerencias a Nominatim, el buscador
 * de direcciones de OpenStreetMap, a cada pausa de 420 ms al escribir. Su política de uso
 * (https://operations.osmfoundation.org/policies/nominatim/) lo prohíbe: nada de autocompletar
 * contra su servidor, una petición por segundo como mucho, no preguntar dos veces lo mismo, dar el
 * crédito, decir quién pregunta y poder dejar de usarlo sin publicar otra versión. Ningún control
 * abría esa caja: todos cortaban Nominatim y pasaban de largo.
 *
 * QUE MIRA, con un Nominatim de mentira que apunta cada petición que le llega y cuándo:
 *   · los datos: datos/localidades.json (los nombres del mapa) y datos/servicios.json (el
 *     interruptor) están bien escritos, y en index.html no queda nada del autocompletado de antes;
 *   · mientras se escribe, NI UNA petición: las sugerencias salen de los lugares de la app y de los
 *     nombres del mapa, sin tildes también, y un lugar cerrado no se propone;
 *   · elegir una sugerencia (Intro, las flechas, un toque) pone el punto sin preguntar a nadie;
 *   · al pedirlo (Intro sin sugerencias, el botón «→», la fila «Buscar … en OpenStreetMap»), UNA
 *     petición, con lo que debe llevar; lo que llega se enseña como texto (nada se inyecta), sin
 *     repetidos, sin lo que cae fuera de la isla y con su crédito;
 *   · lo ya preguntado no se vuelve a preguntar; entre dos peticiones pasa al menos 1 s; y lo que
 *     se cambia antes de salir, no sale;
 *   · cuando no hay resultados, no hay conexión, Nominatim dice que no o tarda: su mensaje;
 *   · el interruptor: apagado, ilegible o mal escrito, no se pregunta; y se apaga con la app abierta;
 *   · en los once idiomas, cada texto es la fila de su idioma y distinto del castellano, y el texto
 *     de ejemplo de la caja cabe entero a 320 px;
 *   · en un móvil pequeño y en escritorio: la lista dentro de la pantalla, filas que se pueden tocar
 *     y a las que se llega con el tabulador; y se cierra con el panel.
 * Las direcciones de las respuestas («Calle de Prueba…») son de este control, no de OpenStreetMap.
 *
 *     node tools/probar_direcciones.js [puerto]
 */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const fs = require('fs'), path = require('path');
const PUERTO = process.argv[2] || '8766';
const ORIGEN = 'http://127.0.0.1:' + PUERTO;
const BASE = ORIGEN + '/index.html';
const RAIZ = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
const IDIOMAS = ((html.match(/SUPPORTED_LANGS\s*=\s*\[([^\]]*)\]/) || [, ''])[1])
  .split(',').map(x => x.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);

let malos = 0, total = 0;
const caso = (nombre, ok, detalle) => {
  total++;
  if (!ok) malos++;
  console.log((ok ? '  ok   ' : ' FALLA ') + nombre + (ok || detalle === undefined ? '' : '\n        ' + String(typeof detalle === 'string' ? detalle : JSON.stringify(detalle)).slice(0, 600)));
};
const espera = ms => new Promise(r => setTimeout(r, ms));

/* lo que contesta el Nominatim de mentira */
const R = (nombre, lat, lon) => ({ display_name: nombre, lat: String(lat), lon: String(lon) });
const PAY = '<img src=x onerror="window.PWNED=1">';
const RESPUESTA = [
  R('Calle de Prueba, Barrio de Prueba, Santa Cruz de Tenerife, Canarias, 38003, España', 28.4671, -16.2511),
  R('Calle de Prueba, Barrio de Prueba, Santa Cruz de Tenerife, Canarias, 38003, España', 28.4675, -16.2519),   // otro tramo de la misma calle
  R('Calle de Prueba, San Sebastián de La Gomera, Canarias, España', 28.0910, -17.1110),                       // fuera del recuadro de Tenerife
  R(PAY + ', Barrio Hostil, Santa Cruz de Tenerife, Canarias', 28.4690, -16.2540),
  R('', 28.4, -16.3), { display_name: 'Sin coordenadas, Tenerife' }
];

(async () => {
  console.log('=== los datos y el código ===');
  let loc = null, serv = null;
  try { loc = JSON.parse(fs.readFileSync(path.join(RAIZ, 'datos', 'localidades.json'), 'utf8')); } catch (e) {}
  try { serv = JSON.parse(fs.readFileSync(path.join(RAIZ, 'datos', 'servicios.json'), 'utf8')); } catch (e) {}
  caso('datos/localidades.json: los nombres del mapa, con sus 10 clases y los 31 municipios',
    !!loc && Array.isArray(loc.lugares) && loc.lugares.length > 1000 && (loc.tipos || []).length === 10 && (loc.municipios || []).length === 31,
    loc && { lugares: (loc.lugares || []).length, tipos: (loc.tipos || []).length, municipios: (loc.municipios || []).length });
  const filaMala = ((loc && loc.lugares) || []).filter(f => !(Array.isArray(f) && f.length === 5 && typeof f[0] === 'string' && f[0].trim() === f[0] && f[0]
    && f[1] > 27.9 && f[1] < 28.7 && f[2] > -17 && f[2] < -16 && Number.isInteger(f[3]) && f[3] >= 0 && f[3] < 10 && Number.isInteger(f[4]) && f[4] >= 0 && f[4] < 31));
  caso('…y cada fila con su nombre, su punto dentro del recuadro en que «Calcular ruta» admite un punto, su clase y su municipio', !!loc && filaMala.length === 0, filaMala.slice(0, 3));
  caso('datos/servicios.json: el interruptor, bien escrito («direcciones.activo», verdadero o falso). Hoy: ' + (serv && serv.direcciones ? (serv.direcciones.activo ? 'ENCENDIDO' : 'APAGADO') : '¿?'),
    !!serv && !!serv.direcciones && typeof serv.direcciones.activo === 'boolean', serv);
  caso('index.html: no queda nada del autocompletado de antes (fetchAddrSug, el temporizador de 420 ms)',
    !/fetchAddrSug|_addrTimer|renderAddrSug|pickAddrSug|closeAddrSug/.test(html));
  const usos = (html.match(/nominatim\.openstreetmap\.org\/search/g) || []).length;
  caso('index.html: la dirección de Nominatim está escrita una sola vez', usos === 1, usos);
  if (serv && serv.direcciones && serv.direcciones.activo === false) console.log('  --   el interruptor del repositorio está APAGADO: lo que sigue se prueba con uno de mentira, encendido');

  const nav = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium' });
  const errores = [];
  /* el Nominatim de mentira y el interruptor, de verdad o de mentira */
  let pedidas = [], leidas = [];
  let responder = null;                 // (route, url) => …; por defecto, RESPUESTA
  let interruptor = { activo: true };   // null: no se puede leer; un texto: lo que haya en el fichero
  const nuevoContexto = async (opc) => {
    const ctx = await nav.newContext(Object.assign({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', locale: 'es-ES' }, opc || {}));
    await ctx.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tenerife.welcome.seen', '1'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); } catch (e) {} });
    await ctx.route('**/router.project-osrm.org/**', r => r.abort());
    await ctx.route('**/nominatim.openstreetmap.org/**', async route => {
      const req = route.request();
      pedidas.push({ t: Date.now(), url: req.url(), metodo: req.method(), cab: req.headers() });
      if (responder) return responder(route, new URL(req.url()));
      return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(RESPUESTA) });
    });
    await ctx.route('**/datos/servicios.json*', route => {
      leidas.push({ t: Date.now(), cab: route.request().headers() });
      if (interruptor === null) return route.abort();
      if (typeof interruptor === 'string') return route.fulfill({ status: 200, contentType: 'application/json', body: interruptor });
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ direcciones: interruptor }) });
    });
    return ctx;
  };
  const abrir = async (ctx) => {
    const pg = await ctx.newPage();
    pg.on('pageerror', e => errores.push(e.message));
    pg.on('dialog', d => d.dismiss().catch(() => {}));
    await pg.goto(BASE, { waitUntil: 'networkidle' });
    await pg.waitForFunction(() => typeof TG_DIRECCIONES === 'object' && typeof TG_DIRECCIONES.buscar === 'function' && typeof places !== 'undefined' && typeof map !== 'undefined', null, { timeout: 30000 });
    /* la bienvenida tapa la app hasta que se pulsa «Comenzar» */
    await pg.evaluate(() => { const b = document.getElementById('v19-welcome-start'); if (b) b.click(); });
    await pg.waitForTimeout(900);
    await pg.evaluate(() => { setLang('es'); if (!routePanelOpen) toggleRoutePanel(); switchRouteTab('ab'); });
    await pg.waitForTimeout(500);
    return pg;
  };
  const ok200 = cuerpo => route => route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(cuerpo) });
  const caja = t => '#addr-' + t + '-input';
  /* escribir de verdad, tecla a tecla, y dar tiempo de sobra a un temporizador como el de antes. A la caja se llega con
     el foco (como con el tabulador): si la otra tiene su lista abierta, la tapa, y con el dedo habría que cerrarla antes */
  const escribir = async (pg, t, texto, pausa) => {
    await pg.focus(caja(t));
    await pg.fill(caja(t), '');
    await pg.type(caja(t), texto, { delay: 70 });
    await pg.waitForTimeout(pausa === undefined ? 700 : pausa);
  };
  const lista = (pg, t) => pg.evaluate(t => {
    const c = document.getElementById('addr-' + t + '-sug'), msg = c.querySelector('.route-addr-sug-msg'), cred = c.querySelector('.route-addr-sug-credito a');
    const limpio = s => String(s || '').replace(/\s+/g, ' ').trim();
    return {
      abierta: getComputedStyle(c).display !== 'none',
      filas: [...c.querySelectorAll('.route-addr-sug-item')].map(b => ({
        nombre: limpio((b.querySelector('strong') || {}).textContent), sub: limpio((b.querySelector('.route-addr-sug-sub') || {}).textContent),
        texto: limpio(b.textContent), cuerpo: limpio(b.lastElementChild.textContent), fuera: b.classList.contains('fuera'), activa: b.classList.contains('activa'), boton: b.tagName === 'BUTTON' && b.type === 'button' })),
      mensaje: msg ? limpio(msg.textContent) : '', credito: cred ? { texto: limpio(cred.parentNode.textContent), href: cred.href, target: cred.target, rel: cred.rel } : null,
      imagenes: c.querySelectorAll('img, script, iframe').length,
      boton: (document.querySelector('#addr-' + t + '-row .route-addr-btn') || {}).textContent, botonParado: (document.querySelector('#addr-' + t + '-row .route-addr-btn') || {}).disabled
    };
  }, t);
  const punto = (pg, t) => pg.evaluate(t => {
    const p = t === 'origin' ? routeOrigin : routeDest;
    return { p: p && { id: p.id, name: p.name, lat: p.lat, lng: p.lng, emoji: p.emoji },
      rotulo: document.getElementById('stop-' + t + '-name').textContent, marcador: document.getElementById('stop-' + t + '-name').classList.contains('placeholder'),
      quitar: document.getElementById('stop-' + t + '-clear').classList.contains('visible'), caja: document.getElementById('addr-' + t + '-input').value,
      calcular: !document.getElementById('route-btn-go').disabled };
  }, t);

  let ctx = await nuevoContexto();
  let pg = await abrir(ctx);

  console.log('\n=== mientras se escribe: ni una petición ===');
  await escribir(pg, 'origin', 'L');
  let l = await lista(pg, 'origin');
  caso('con una letra no se sugiere nada', !l.abierta && l.filas.length === 0, l);
  await escribir(pg, 'origin', 'Lo');
  l = await lista(pg, 'origin');
  caso('con dos letras ya sugiere, con lo de dentro, y aún no ofrece preguntar fuera', l.abierta && l.filas.length > 0 && l.filas.length <= 4 && !l.filas.some(f => f.fuera), l.filas.map(f => f.texto));
  await escribir(pg, 'origin', 'Los Cris');
  l = await lista(pg, 'origin');
  caso('«Los Cris»: la primera fila es Los Cristianos, y va marcada (la que elige Intro)', l.filas.length > 1 && l.filas[0].nombre === 'Los Cristianos' && l.filas[0].activa && l.filas.filter(f => f.activa).length === 1, l.filas.map(f => f.texto));
  caso('…como mucho cuatro sugerencias de dentro, y todas son botones', l.filas.filter(f => !f.fuera).length <= 4 && l.filas.every(f => f.boton), l.filas.length);
  const ultima = l.filas[l.filas.length - 1] || {};
  caso('…y la última fila ofrece preguntar fuera, diciendo a quién: «' + ultima.texto + '»', !!ultima.fuera && ultima.nombre === 'Los Cris' && /OpenStreetMap/.test(ultima.texto) && l.filas.filter(f => f.fuera).length === 1, ultima);
  caso('…y a Nominatim no le ha llegado NADA (once teclas y tres pausas de más de 420 ms)', pedidas.length === 0, pedidas.map(p => p.url));

  /* un nombre del mapa que no es un lugar de la app, y que solo hay uno: sale con su municipio y con el crédito */
  const delMapa = await pg.evaluate(async () => {
    const d = await (await fetch('./datos/localidades.json')).json();
    const pl = s => sinTildes(s).replace(/[^a-z0-9]+/g, ' ').trim();
    const propios = new Set(); places.forEach(p => { propios.add(pl(p.name)); String(p.alias || '').split('·').forEach(a => propios.add(pl(a))); });
    const veces = {}; d.lugares.forEach(f => { veces[pl(f[0])] = (veces[pl(f[0])] || 0) + 1; });
    const f = d.lugares.find(f => f[3] <= 4 && veces[pl(f[0])] === 1 && !propios.has(pl(f[0])) && pl(d.municipios[f[4]]) !== pl(f[0]) && f[0].length >= 6
      && !places.some(p => (' ' + pl(p.name)).indexOf(' ' + pl(f[0])) >= 0));
    return f && { nombre: f[0], lat: f[1], lng: f[2], muni: d.municipios[f[4]] };
  });
  caso('hay con qué probar un nombre del mapa que la app no tiene como lugar: ' + (delMapa ? delMapa.nombre + ' (' + delMapa.muni + ')' : '—'), !!delMapa);
  if (delMapa) {
    await escribir(pg, 'origin', delMapa.nombre);
    l = await lista(pg, 'origin');
    caso('«' + delMapa.nombre + '»: primera fila, con su municipio debajo', l.filas.length > 0 && l.filas[0].nombre === delMapa.nombre && l.filas[0].sub === delMapa.muni, l.filas.map(f => f.texto));
    caso('…y con el crédito de OpenStreetMap, que lleva a su página de licencia en otra pestaña',
      !!l.credito && l.credito.texto === '© OpenStreetMap' && l.credito.href === 'https://www.openstreetmap.org/copyright' && l.credito.target === '_blank' && /noopener/.test(l.credito.rel), l.credito);
    await pg.keyboard.press('Enter');
    await pg.waitForTimeout(250);
    const p = await punto(pg, 'origin');
    caso('Intro la elige: el origen es ese punto del mapa, con su municipio en el nombre («' + (p.p && p.p.name) + '»)',
      !!p.p && p.p.id === 'addr-origin' && p.p.name === delMapa.nombre + ', ' + delMapa.muni && p.p.lat === delMapa.lat && p.p.lng === delMapa.lng && p.rotulo === '📍 ' + p.p.name && !p.marcador && p.quitar && p.caja === '', p);
    l = await lista(pg, 'origin');
    caso('…la lista se cierra y nada ha salido de la app', !l.abierta && l.filas.length === 0 && pedidas.length === 0, pedidas.length);
  }
  await escribir(pg, 'origin', 'guimar');
  l = await lista(pg, 'origin');
  caso('sin tildes también: «guimar» encuentra Güímar', l.filas.some(f => f.nombre === 'Güímar'), l.filas.map(f => f.texto));
  await escribir(pg, 'origin', 'playa cristianos');
  l = await lista(pg, 'origin');
  caso('y con las palabras sueltas: «playa cristianos» encuentra una playa de Los Cristianos', l.filas.some(f => !f.fuera && /playa/i.test(f.nombre) && /cristianos/i.test(f.nombre)), l.filas.map(f => f.texto));
  const cerrado = await pg.evaluate(() => {
    const p = places.find(p => p.estado && p.estado !== 'abierto' && typeof p.name === 'string' && p.name.length > 8);
    return p && { nombre: p.name, visto: nombreLugar(p), estado: p.estado };
  });
  if (cerrado) {
    await escribir(pg, 'origin', cerrado.nombre);
    l = await lista(pg, 'origin');
    caso('un lugar que no se propone (' + cerrado.nombre + ', «' + cerrado.estado + '») tampoco se sugiere aquí', !l.filas.some(f => !f.fuera && f.nombre === cerrado.visto), l.filas.map(f => f.texto));
  } else caso('hay un lugar cerrado con el que probar', false);
  const camara = await pg.evaluate(() => { const p = places.find(p => p.category === 'webcam' && /^Webcam /.test(p.name)); return p && nombreLugar(p); });
  if (camara) {
    await escribir(pg, 'origin', camara);
    l = await lista(pg, 'origin');
    caso('ni una cámara en directo (' + camara + '): no es un sitio al que ir', !l.filas.some(f => !f.fuera && f.nombre === camara), l.filas.map(f => f.texto));
  } else caso('hay una cámara con la que probar', false);
  await escribir(pg, 'origin', '机场');
  l = await lista(pg, 'origin');
  caso('en chino, dos caracteres ya son una búsqueda («机场», aeropuerto): la app no tiene nombres en chino y ofrece preguntar fuera', l.filas.length === 1 && l.filas[0].fuera && l.filas[0].nombre === '机场', l.filas.map(f => f.texto));
  caso('y todo eso, sin una sola petición a Nominatim', pedidas.length === 0, pedidas.length);

  console.log('\n=== elegir sin salir de la app ===');
  await escribir(pg, 'origin', 'Los Cris');
  await pg.keyboard.press('Enter');
  await pg.waitForTimeout(250);
  let p = await punto(pg, 'origin');
  const cristianos = await pg.evaluate(() => { const x = places.find(p => p.name === 'Los Cristianos'); return x && { id: x.id, lat: x.lat, lng: x.lng, emoji: x.emoji }; });
  caso('Intro con «Los Cris»: el origen es el lugar de la app Los Cristianos', !!p.p && !!cristianos && p.p.id === cristianos.id && p.p.lat === cristianos.lat && p.p.lng === cristianos.lng && p.rotulo === cristianos.emoji + ' Los Cristianos' && p.caja === '', p);
  await escribir(pg, 'dest', 'Garachico');
  await pg.click('#addr-dest-sug .route-addr-sug-item');
  await pg.waitForTimeout(250);
  p = await punto(pg, 'dest');
  caso('un toque en la primera fila de «Garachico»: destino puesto, y «Calcular ruta» ya se puede pulsar', !!p.p && p.p.name === 'Garachico' && !p.marcador && p.quitar && p.calcular && p.caja === '', p);
  l = await lista(pg, 'dest');
  caso('…y la lista se cierra', !l.abierta, l);
  await escribir(pg, 'dest', 'San Is');
  l = await lista(pg, 'dest');
  const segunda = l.filas[1];
  await pg.keyboard.press('ArrowDown');
  const trasBajar = await lista(pg, 'dest');
  await pg.keyboard.press('ArrowUp'); await pg.keyboard.press('ArrowUp');
  const trasSubir = await lista(pg, 'dest');
  await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('ArrowDown');
  caso('las flechas mueven la marca: abajo, la segunda; arriba dos veces, da la vuelta a la última',
    !!segunda && trasBajar.filas[1].activa && trasBajar.filas.filter(f => f.activa).length === 1 && trasSubir.filas[trasSubir.filas.length - 1].activa, [trasBajar.filas.map(f => f.activa), trasSubir.filas.map(f => f.activa)]);
  await pg.keyboard.press('Enter');
  await pg.waitForTimeout(250);
  p = await punto(pg, 'dest');
  caso('…e Intro elige la marcada (la segunda: «' + (segunda && segunda.texto) + '»)', !!p.p && !!segunda && !segunda.fuera && p.p.name.indexOf(segunda.nombre) === 0, p);
  await escribir(pg, 'dest', 'San Is');
  await pg.keyboard.press('Escape');
  l = await lista(pg, 'dest');
  const panelSigue = await pg.evaluate(() => routePanelOpen && document.getElementById('route-panel').classList.contains('open'));
  caso('Escape cierra la lista (y no el panel)', !l.abierta && panelSigue, l);
  await escribir(pg, 'origin', 'San Is');
  await pg.focus(caja('dest'));   // con el tabulador: con el dedo no se llega, la lista abierta la tapa
  await pg.waitForTimeout(200);
  l = await lista(pg, 'origin');
  caso('al pasar a la otra caja, la lista de la primera se cierra: no hay dos abiertas', !l.abierta, l);
  await escribir(pg, 'origin', 'San Is');
  await pg.click('#tab-ab');   // fuera de la caja y de su lista (que tapa lo que tiene debajo)
  await pg.waitForTimeout(200);
  l = await lista(pg, 'origin');
  caso('y al tocar fuera, también', !l.abierta, l);
  caso('hasta aquí, ni una petición a Nominatim', pedidas.length === 0, pedidas.length);

  console.log('\n=== al pedirlo: una petición, y lo que llega ===');
  responder = async (route) => { await espera(600); return ok200(RESPUESTA)(route); };
  await pg.evaluate(() => clearRoute());
  await escribir(pg, 'origin', 'Calle de Prueba 12');
  l = await lista(pg, 'origin');
  caso('«Calle de Prueba 12»: la app no tiene nada con ese nombre, y solo ofrece preguntar fuera', l.filas.length === 1 && l.filas[0].fuera && l.filas[0].activa && !l.credito, l.filas.map(f => f.texto));
  caso('…sin haber preguntado todavía', pedidas.length === 0, pedidas.length);
  await pg.keyboard.press('Enter');
  await pg.waitForTimeout(250);
  l = await lista(pg, 'origin');
  const filaBuscando = await pg.evaluate(() => tx('dirBuscando'));
  caso('Intro: mientras busca lo dice («' + l.mensaje + '») y el botón espera', l.abierta && l.mensaje === filaBuscando && !!filaBuscando && l.filas.length === 0 && l.boton === '⏳' && l.botonParado === true, l);
  await pg.keyboard.press('Enter'); await pg.keyboard.press('Enter');
  await pg.click('#addr-origin-row .route-addr-btn', { force: true }).catch(() => {});
  await pg.waitForTimeout(1300);
  caso('UNA petición, aunque se insista con Intro y con el botón mientras busca', pedidas.length === 1, pedidas.length);
  const u = pedidas[0] ? new URL(pedidas[0].url) : null, cab = pedidas[0] ? pedidas[0].cab : {};
  caso('…a nominatim.openstreetmap.org/search, por GET', !!u && u.origin + u.pathname === 'https://nominatim.openstreetmap.org/search' && pedidas[0].metodo === 'GET', u && u.href);
  caso('…con lo escrito y «, Tenerife»: q=' + (u && u.searchParams.get('q')), !!u && u.searchParams.get('q') === 'Calle de Prueba 12, Tenerife');
  caso('…cinco resultados como mucho, y solo dentro del recuadro de Tenerife en que «Calcular ruta» admite un punto',
    !!u && u.searchParams.get('limit') === '5' && u.searchParams.get('bounded') === '1' && u.searchParams.get('viewbox') === '-17,28.7,-16,27.9' && u.searchParams.get('format') === 'json', u && u.search);
  caso('…y nada más que eso (ni coordenadas ni nada de la persona)', !!u && [...u.searchParams.keys()].sort().join(',') === 'bounded,format,limit,q,viewbox', u && [...u.searchParams.keys()]);
  caso('…diciendo quién pregunta: el navegador manda la dirección de la app, y solo eso (Referer: ' + cab.referer + ')', cab.referer === ORIGEN + '/', cab.referer);
  caso('…y pidiendo los nombres en castellano, como los del resto de la app', cab['accept-language'] === 'es', cab['accept-language']);
  l = await lista(pg, 'origin');
  caso('llegan seis y se enseñan dos: sin el tramo repetido, sin el de La Gomera y sin los que no traen nombre o punto',
    l.filas.length === 2 && l.filas[0].nombre === 'Calle de Prueba, Barrio de Prueba' && l.filas[0].sub === 'Santa Cruz de Tenerife, Canarias' && !l.filas.some(f => f.fuera) && l.mensaje === '', l.filas.map(f => f.texto));
  const pwn = await pg.evaluate(() => !!window.PWNED);
  caso('lo que llega se enseña como texto: el nombre hostil se lee, y no mete nada en la página', l.filas[1] && l.filas[1].nombre === PAY + ', Barrio Hostil' && l.imagenes === 0 && !pwn, { fila: l.filas[1], imagenes: l.imagenes, pwn });
  caso('con el crédito de OpenStreetMap, y el botón otra vez en «→»', !!l.credito && l.credito.texto === '© OpenStreetMap' && l.boton === '→' && l.botonParado === false, l);
  caso('la primera va marcada: Intro la elegiría', l.filas[0].activa, l.filas.map(f => f.activa));
  await pg.click('#addr-origin-sug .route-addr-sug-item');
  await pg.waitForTimeout(250);
  p = await punto(pg, 'origin');
  caso('al tocarla, el origen es ese punto', !!p.p && p.p.id === 'addr-origin' && p.p.name === 'Calle de Prueba, Barrio de Prueba' && p.p.lat === 28.4671 && p.p.lng === -16.2511 && p.rotulo === '📍 Calle de Prueba, Barrio de Prueba' && p.caja === '', p);

  console.log('\n=== nada dos veces, y de una en una ===');
  responder = null;
  let antes = pedidas.length;
  await escribir(pg, 'origin', 'Calle de Prueba 12');
  await pg.keyboard.press('Enter');
  await pg.waitForTimeout(300);
  l = await lista(pg, 'origin');
  caso('lo mismo otra vez: sale al momento de lo ya preguntado, sin otra petición', pedidas.length === antes && l.filas.length === 2 && !l.filas[0].fuera, { pedidas: pedidas.length - antes, filas: l.filas.length });
  await escribir(pg, 'dest', '  calle   de prueba 12 ');
  await pg.click('#addr-dest-row .route-addr-btn');
  await pg.waitForTimeout(300);
  l = await lista(pg, 'dest');
  caso('y en la otra caja, con otras mayúsculas y espacios y con el botón «→»: tampoco', pedidas.length === antes && l.filas.length === 2, { pedidas: pedidas.length - antes, filas: l.filas.length });
  await pg.keyboard.press('Escape');
  /* tres búsquedas distintas seguidas: A sale; B espera su turno y antes de salir se cambia por C; C sale a más de 1 s de A */
  antes = pedidas.length;
  await pg.waitForTimeout(1300);
  const sep = await pg.evaluate(() => TG_DIRECCIONES.separacion);
  await pg.evaluate(() => { const c = document.getElementById('addr-origin-input'); c.value = 'Calle Uno de Prueba'; TG_DIRECCIONES.sugerir('origin'); TG_DIRECCIONES.buscar('origin');
    const d = document.getElementById('addr-dest-input'); d.value = 'Calle Dos de Prueba'; TG_DIRECCIONES.sugerir('dest'); TG_DIRECCIONES.buscar('dest'); });
  await pg.waitForTimeout(300);
  await pg.evaluate(() => { const d = document.getElementById('addr-dest-input'); d.value = 'Calle Tres de Prueba'; TG_DIRECCIONES.sugerir('dest'); TG_DIRECCIONES.buscar('dest'); });
  await pg.waitForTimeout(sep + 1500);
  const nuevas = pedidas.slice(antes), qs = nuevas.map(x => new URL(x.url).searchParams.get('q'));
  caso('tres búsquedas distintas seguidas, la segunda cambiada antes de salir: salen dos, la primera y la última', qs.join(' | ') === 'Calle Uno de Prueba, Tenerife | Calle Tres de Prueba, Tenerife', qs);
  const hueco = nuevas.length === 2 ? nuevas[1].t - nuevas[0].t : -1;
  caso('…y entre las dos pasa al menos 1 s (' + hueco + ' ms; la app espera ' + sep + ')', sep >= 1000 && hueco >= 1000, hueco);
  const lo = await lista(pg, 'origin'), ld = await lista(pg, 'dest');
  caso('…cada caja con sus resultados y su botón libre', lo.filas.length === 2 && ld.filas.length === 2 && lo.boton === '→' && ld.boton === '→' && !lo.botonParado && !ld.botonParado, [lo.filas.length, ld.filas.length, lo.boton, ld.boton]);
  await pg.keyboard.press('Escape');
  await pg.evaluate(() => { TG_DIRECCIONES.cerrar('origin'); TG_DIRECCIONES.cerrar('dest'); });
  antes = pedidas.length;
  await escribir(pg, 'origin', 'Calle Cinco de Prueba', 300);
  await pg.click('#addr-origin-sug .route-addr-sug-item.fuera');
  await pg.waitForTimeout(sep + 600);
  l = await lista(pg, 'origin');
  caso('un toque en la fila «Buscar … en OpenStreetMap»: una petición, y la lista se queda abierta con lo que llega', pedidas.length === antes + 1 && l.abierta && l.filas.length === 2 && !l.filas[0].fuera, { pedidas: pedidas.length - antes, l });
  caso('ninguna petición ha sido otra cosa que un GET (sin preguntas previas de CORS)', pedidas.every(x => x.metodo === 'GET'), pedidas.map(x => x.metodo));

  console.log('\n=== cuando no hay: su mensaje ===');
  const F = await pg.evaluate(() => ({ sin: tx('dirSinResultados'), red: tx('dirSinRed'), no: tx('dirNoDisponible') }));
  await pg.evaluate(() => { TG_DIRECCIONES.separacion = 0; });   // lo de 1 s ya está medido: de aquí en adelante, sin esperas
  responder = ok200([]);
  antes = pedidas.length;
  await escribir(pg, 'origin', 'Calle Que No Existe', 200);
  await pg.keyboard.press('Enter'); await pg.waitForTimeout(400);
  l = await lista(pg, 'origin');
  caso('sin resultados: «' + l.mensaje + '»', l.abierta && l.mensaje === F.sin && !!F.sin && l.filas.length === 0 && l.boton === '→' && pedidas.length === antes + 1, l);
  await pg.keyboard.press('Enter'); await pg.waitForTimeout(300);
  l = await lista(pg, 'origin');
  caso('…y otra vez Intro: el mismo mensaje, sin volver a preguntar', l.mensaje === F.sin && pedidas.length === antes + 1, pedidas.length - antes);
  responder = route => route.abort();
  antes = pedidas.length;
  await escribir(pg, 'origin', 'Calle Sin Red', 200);
  await pg.keyboard.press('Enter'); await pg.waitForTimeout(500);
  l = await lista(pg, 'origin');
  caso('la petición no llega: «' + l.mensaje + '»', l.mensaje === F.red && !!F.red && l.filas.length === 0 && l.boton === '→' && !l.botonParado, l);
  responder = null;
  await pg.keyboard.press('Enter'); await pg.waitForTimeout(500);
  l = await lista(pg, 'origin');
  caso('…y un fallo no se guarda: al volver a pedirlo, se pregunta otra vez y llega', pedidas.length === antes + 2 && l.filas.length === 2, { pedidas: pedidas.length - antes, filas: l.filas.length });
  await pg.evaluate(() => { TG_DIRECCIONES.plazo = 500; });
  responder = async (route) => { await espera(2000); return ok200(RESPUESTA)(route).catch(() => {}); };
  await escribir(pg, 'origin', 'Calle Que Tarda', 200);
  await pg.keyboard.press('Enter'); await pg.waitForTimeout(1100);
  l = await lista(pg, 'origin');
  caso('Nominatim no contesta a tiempo: se deja de esperar, con el mismo mensaje', l.mensaje === F.red && l.boton === '→', l);
  await pg.waitForTimeout(1500);
  await pg.evaluate(() => { TG_DIRECCIONES.plazo = 8000; });
  responder = route => route.fulfill({ status: 429, contentType: 'text/plain', headers: { 'access-control-allow-origin': '*' }, body: 'Too Many Requests' });
  antes = pedidas.length;
  await escribir(pg, 'origin', 'Calle Demasiadas', 200);
  await pg.keyboard.press('Enter'); await pg.waitForTimeout(500);
  l = await lista(pg, 'origin');
  caso('Nominatim dice que no (429): «' + l.mensaje + '»', l.mensaje === F.no && !!F.no && pedidas.length === antes + 1, l);
  responder = null;
  await escribir(pg, 'origin', 'Calle Otra Distinta', 200);
  await pg.keyboard.press('Enter'); await pg.waitForTimeout(500);
  l = await lista(pg, 'origin');
  const descanso = await pg.evaluate(() => TG_DIRECCIONES.descanso);
  caso('…y la app descansa (' + descanso / 1000 + ' s): otra búsqueda distinta no sale, con el mismo mensaje', l.mensaje === F.no && pedidas.length === antes + 1 && descanso >= 30000, pedidas.length - antes);
  await ctx.setOffline(true);
  antes = pedidas.length;
  await escribir(pg, 'dest', 'Calle Sin Conexion', 200);
  await pg.keyboard.press('Enter'); await pg.waitForTimeout(400);
  l = await lista(pg, 'dest');
  caso('sin conexión: su mensaje, sin intentarlo', l.mensaje === F.red && pedidas.length === antes, l);
  await escribir(pg, 'dest', 'Los Cris', 300);
  l = await lista(pg, 'dest');
  caso('…y sin conexión sigue sugiriendo con lo de dentro', l.filas.length > 1 && l.filas[0].nombre === 'Los Cristianos', l.filas.map(f => f.texto));
  await ctx.setOffline(false);
  await ctx.close();

  console.log('\n=== el interruptor (datos/servicios.json) ===');
  ctx = await nuevoContexto(); pedidas = []; leidas = []; responder = null; interruptor = { activo: false };
  pg = await abrir(ctx);
  await pg.evaluate(() => { TG_DIRECCIONES.separacion = 0; });
  await escribir(pg, 'origin', 'Calle de Prueba 12', 400);
  await pg.keyboard.press('Enter'); await pg.waitForTimeout(500);
  l = await lista(pg, 'origin');
  caso('apagado: no se pregunta a Nominatim, y se dice («' + l.mensaje + '»)', pedidas.length === 0 && l.mensaje === F.no && l.filas.length === 0, { pedidas: pedidas.length, l });
  caso('…tras leer el interruptor (' + leidas.length + ' vez/veces en esta página)', leidas.length >= 1, leidas.length);
  /* con las peticiones interceptadas el navegador no usa su caché, así que esto no se puede medir aquí: se mira en el código */
  caso('…que la app pide sin copia del navegador (cache: \'no-store\') y, en la app de las tiendas, a la web viva y no a la de dentro',
    /fetch\(\(window\.TGO_NATIVO \? TGO_BASE_VIVA : '\.\/'\) \+ 'datos\/servicios\.json', \{ cache: 'no-store', signal: ctrl\.signal \}\)/.test(html));
  await escribir(pg, 'origin', 'Los Cris', 300);
  l = await lista(pg, 'origin');
  caso('…y la caja sigue sugiriendo con lo de dentro, ya sin ofrecer la búsqueda de fuera', l.filas.length >= 1 && l.filas[0].nombre === 'Los Cristianos' && !l.filas.some(f => f.fuera), l.filas.map(f => f.texto));
  await ctx.close();
  for (const [como, valor] of [['no se puede leer', null], ['mal escrito («activo»: "true", un texto)', '{"direcciones":{"activo":"true"}}'], ['no es JSON', '<html>404</html>'], ['sin «direcciones»', '{}']]) {
    ctx = await nuevoContexto(); pedidas = []; leidas = []; interruptor = valor;
    pg = await abrir(ctx);
    await escribir(pg, 'origin', 'Calle de Prueba 12', 400);
    await pg.keyboard.press('Enter'); await pg.waitForTimeout(600);
    l = await lista(pg, 'origin');
    const esperado = (valor === null || valor === '<html>404</html>') ? F.red : F.no;
    caso('el interruptor ' + como + ': no se pregunta («' + l.mensaje + '»)', pedidas.length === 0 && l.mensaje === esperado && l.boton === '→', { pedidas: pedidas.length, mensaje: l.mensaje });
    await ctx.close();
  }
  ctx = await nuevoContexto(); pedidas = []; leidas = []; interruptor = { activo: true };
  pg = await abrir(ctx);
  await pg.evaluate(() => { TG_DIRECCIONES.separacion = 0; TG_DIRECCIONES.vigencia = 0; });
  await escribir(pg, 'origin', 'Calle de Prueba 12', 400);
  await pg.keyboard.press('Enter'); await pg.waitForTimeout(500);
  l = await lista(pg, 'origin');
  caso('encendido: se pregunta', pedidas.length === 1 && l.filas.length === 2, { pedidas: pedidas.length, filas: l.filas.length });
  interruptor = { activo: false };
  await escribir(pg, 'origin', 'Calle de Prueba 14', 400);
  await pg.keyboard.press('Enter'); await pg.waitForTimeout(500);
  l = await lista(pg, 'origin');
  caso('y se apaga con la app abierta: en cuanto caduca lo leído, la siguiente búsqueda ya no sale', pedidas.length === 1 && l.mensaje === F.no, { pedidas: pedidas.length, mensaje: l.mensaje });
  const vigencia = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8').match(/vigencia: (\d+),/);
  caso('lo leído vale 10 minutos como mucho (vigencia: ' + (vigencia && vigencia[1]) + ' ms)', !!vigencia && Number(vigencia[1]) > 0 && Number(vigencia[1]) <= 600000, vigencia && vigencia[1]);

  await ctx.close();

  console.log('\n=== en la app de las tiendas (la marca TGO_NATIVO, en un navegador) ===');
  /* como tools/probar_app.js: la misma página con la marca que le pone app_preparar.js. La web viva, de mentira. */
  ctx = await nuevoContexto(); pedidas = []; leidas = []; responder = null; interruptor = { activo: true };
  await ctx.addInitScript(() => { window.TGO_NATIVO = true; });
  let vivas = [], vivaActiva = true;
  await ctx.route('https://tenerifego.app/**', route => {
    const ruta = new URL(route.request().url()).pathname;
    vivas.push(ruta);
    if (ruta === '/datos/servicios.json') {
      if (vivaActiva === null) return route.abort();
      return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ direcciones: { activo: vivaActiva } }) });
    }
    return route.abort();   // lo demás de la web viva, como sin ella: cada panel tira de lo de dentro
  });
  pg = await abrir(ctx);
  await pg.evaluate(() => { TG_DIRECCIONES.separacion = 0; TG_DIRECCIONES.vigencia = 0; });
  const nativa = await pg.evaluate(() => window.TGO_NATIVO === true);
  await escribir(pg, 'origin', 'Los Cris', 500);
  l = await lista(pg, 'origin');
  caso('con la marca puesta, la caja sugiere igual, con los nombres que viajan dentro', nativa && l.filas.length > 1 && l.filas[0].nombre === 'Los Cristianos' && pedidas.length === 0, { nativa, filas: l.filas.map(f => f.texto) });
  await escribir(pg, 'origin', 'Calle de Prueba 12', 400);
  await pg.keyboard.press('Enter'); await pg.waitForTimeout(700);
  l = await lista(pg, 'origin');
  caso('el interruptor se pide a la web viva (https://tenerifego.app/datos/servicios.json) y no al de dentro', vivas.includes('/datos/servicios.json') && leidas.length === 0, { vivas: vivas.filter(v => /servicios/.test(v)).length, dentro: leidas.length });
  caso('…y con él encendido, se pregunta', pedidas.length === 1 && l.filas.length === 2, { pedidas: pedidas.length, filas: l.filas.length });
  vivaActiva = false;
  await escribir(pg, 'origin', 'Calle de Prueba 14', 400);
  await pg.keyboard.press('Enter'); await pg.waitForTimeout(700);
  l = await lista(pg, 'origin');
  caso('…apagado en la web, la app de las tiendas deja de preguntar sin publicar otra versión', pedidas.length === 1 && l.mensaje === F.no, { pedidas: pedidas.length, mensaje: l.mensaje });
  vivaActiva = null;
  await escribir(pg, 'origin', 'Calle de Prueba 16', 400);
  await pg.keyboard.press('Enter'); await pg.waitForTimeout(700);
  l = await lista(pg, 'origin');
  caso('…y sin poder leerlo de la web viva, no pregunta: lo de dentro no decide', pedidas.length === 1 && l.mensaje === F.red && leidas.length === 0, { pedidas: pedidas.length, mensaje: l.mensaje, dentro: leidas.length });
  await ctx.close();

  console.log('\n=== en los once idiomas ===');
  ctx = await nuevoContexto(); pedidas = []; leidas = []; responder = null; interruptor = { activo: true };
  pg = await abrir(ctx);
  await pg.evaluate(() => { TG_DIRECCIONES.separacion = 0; TG_DIRECCIONES.descanso = 0; });   // lo de 1 s y el descanso ya están medidos arriba
  const enIdioma = async (L, n) => {
    await pg.evaluate(L => setLang(L), L);
    await pg.waitForTimeout(250);
    const out = { filas: await pg.evaluate(() => ({ fuera: tx('dirBuscarFuera'), buscando: tx('dirBuscando'), sin: tx('dirSinResultados'), red: tx('dirSinRed'), no: tx('dirNoDisponible') })) };
    const texto = 'Calle de Prueba ' + n;
    responder = async (route) => { await espera(500); return ok200([])(route); };
    await escribir(pg, 'origin', texto, 150);
    out.fuera = ((await lista(pg, 'origin')).filas.find(f => f.fuera) || {}).cuerpo || '';
    await pg.keyboard.press('Enter'); await pg.waitForTimeout(200);
    out.buscando = (await lista(pg, 'origin')).mensaje;
    await pg.waitForTimeout(700);
    out.sin = (await lista(pg, 'origin')).mensaje;
    responder = route => route.abort();
    await escribir(pg, 'origin', texto + ' bis', 150);
    await pg.keyboard.press('Enter'); await pg.waitForTimeout(400);
    out.red = (await lista(pg, 'origin')).mensaje;
    responder = route => route.fulfill({ status: 503, contentType: 'text/plain', headers: { 'access-control-allow-origin': '*' }, body: 'no' });
    await escribir(pg, 'origin', texto + ' ter', 150);
    await pg.keyboard.press('Enter'); await pg.waitForTimeout(400);
    out.no = (await lista(pg, 'origin')).mensaje;
    out.ejemplo = await pg.evaluate(() => document.getElementById('addr-origin-input').placeholder);
    out.nombre = await pg.evaluate(() => { const c = document.getElementById('addr-origin-input'), r = document.getElementById(c.getAttribute('aria-labelledby')); return r ? r.textContent.trim() : ''; });
    await pg.keyboard.press('Escape');
    return out;
  };
  const es = await enIdioma('es', 100);
  let n = 100;
  for (const L of IDIOMAS) {
    const d = L === 'es' ? es : await enIdioma(L, ++n);
    const f = d.filas, texto = 'Calle de Prueba ' + n;
    caso(`[${L}] la fila de fuera: «${d.fuera}»`, !!f.fuera && f.fuera.split('{q}').length === 2 && d.fuera === f.fuera.replace('{q}', L === 'es' ? 'Calle de Prueba 100' : texto).replace(/\s+/g, ' ').trim() && /OpenStreetMap/.test(d.fuera) && !/[{}]/.test(d.fuera), [d.fuera, f.fuera]);
    caso(`[${L}] buscando, sin resultados, sin conexión y no disponible: cada uno, la fila de su idioma`,
      !!f.buscando && d.buscando === f.buscando && !!f.sin && d.sin === f.sin && !!f.red && d.red === f.red && !!f.no && d.no === f.no, d);
    caso(`[${L}] la caja se llama como su rótulo: «${d.nombre}»`, !!d.nombre && d.nombre.length >= 2, d.nombre);
    if (L !== 'es') {
      const iguales = ['fuera', 'buscando', 'sin', 'red', 'no'].filter(k => f[k] === es.filas[k]);
      caso(`[${L}] nada igual que en castellano`, iguales.length === 0 && d.ejemplo !== es.ejemplo && d.nombre !== es.nombre, iguales.concat([d.ejemplo, d.nombre]));
    }
  }
  const frances = await pg.evaluate(() => { setLang('fr'); return document.getElementById('addr-origin-input').placeholder; });
  caso('[fr] el texto de ejemplo, de «vous» como el resto de la app: «' + frances + '»', /saisissez/.test(frances) && !/saisis /.test(frances), frances);
  await pg.evaluate(() => setLang('es'));
  await ctx.close();

  console.log('\n=== en la pantalla: un móvil pequeño, uno corriente y un ordenador ===');
  for (const [nombre, vp, tactil] of [['320 × 568', { width: 320, height: 568 }, true], ['390 × 844', { width: 390, height: 844 }, true], ['1280 × 800', { width: 1280, height: 800 }, false]]) {
    ctx = await nuevoContexto({ viewport: vp, hasTouch: tactil, isMobile: tactil }); pedidas = []; leidas = []; responder = null; interruptor = { activo: true };
    pg = await abrir(ctx);
    if (nombre === '320 × 568') {
      const cabe = [];
      for (const L of IDIOMAS) {
        const m = await pg.evaluate(L => {
          setLang(L);
          const c = document.getElementById('addr-origin-input'), s = getComputedStyle(c), e = getComputedStyle(c, '::placeholder');
          /* el texto, con su letra, en un span de verdad; y el hueco, el ancho de la caja menos sus bordes y su relleno
             (no con clientWidth: en una caja de escribir Chromium ya le quita el relleno) */
          const sp = document.createElement('span');
          sp.textContent = c.placeholder;
          sp.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;font:' + e.fontStyle + ' ' + e.fontWeight + ' ' + e.fontSize + ' ' + e.fontFamily + ';letter-spacing:' + e.letterSpacing;
          document.body.appendChild(sp);
          const ancho = Math.ceil(sp.getBoundingClientRect().width); sp.remove();
          const hueco = Math.floor(c.getBoundingClientRect().width - parseFloat(s.borderLeftWidth) - parseFloat(s.borderRightWidth) - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight));
          return { L, texto: c.placeholder, letra: e.fontSize, ancho, hueco };
        }, L);
        if (!(m.ancho <= m.hueco)) cabe.push(m);
        if (L === 'fr' || L === 'it') console.log('  --   [' + L + '] «' + m.texto + '»: ' + m.ancho + ' px de ' + m.hueco + ' (letra de ' + m.letra + ')');
      }
      caso('[320 × 568] el texto de ejemplo de la caja cabe entero en los once idiomas', cabe.length === 0, cabe);
      await pg.evaluate(() => setLang('es'));
    }
    /* dónde está la pantalla antes de tocar nada: nada de lo que sigue puede moverla */
    const quieta = () => pg.evaluate(() => { const b = document.querySelector('.v19-bottom-nav, #v19-bottom-nav, nav'); const r = b ? b.getBoundingClientRect() : { top: 0 };
      return [window.scrollX, window.scrollY, document.documentElement.scrollTop, document.body.scrollTop, Math.round(r.top)].join(','); });
    const reposo = await quieta();
    await escribir(pg, 'origin', 'San', 300);
    /* con las flechas hasta la última fila y vuelta a la primera: la marcada, siempre a la vista dentro de la lista */
    const nFilas = (await lista(pg, 'origin')).filas.length;
    const vistas = [];
    for (let k = 0; k < nFilas; k++) {
      if (k) await pg.keyboard.press('ArrowDown');
      vistas.push(await pg.evaluate(() => { const c = document.getElementById('addr-origin-sug'), b = c.querySelector('.route-addr-sug-item.activa'), cr = c.querySelector('.route-addr-sug-credito');
        if (!b) return false; const h = c.getBoundingClientRect(), r = b.getBoundingClientRect(); return r.top >= h.top - 1 && r.bottom <= h.bottom - (cr ? cr.offsetHeight : 0) + 1; }));
    }
    await pg.keyboard.press('ArrowDown');
    const vuelta = await lista(pg, 'origin');
    caso(`[${nombre}] con las flechas, de la primera fila a la última y vuelta: la marcada se ve siempre entera (${nFilas} filas)`, nFilas >= 3 && vistas.every(Boolean) && vuelta.filas[0].activa, vistas);
    const g = await pg.evaluate(() => {
      const c = document.getElementById('addr-origin-sug'), r = c.getBoundingClientRect(), campo = document.getElementById('addr-origin-input').getBoundingClientRect();
      const filas = [...c.querySelectorAll('.route-addr-sug-item')].map(b => {
        const q = b.getBoundingClientRect(), x = q.left + q.width / 2, y = q.top + q.height / 2;
        const dentro = y > r.top && y < r.bottom, arriba = dentro ? document.elementFromPoint(x, y) : null;
        return { alto: Math.round(q.height), dentro, tocable: !dentro || (!!arriba && b.contains(arriba)), desborda: b.scrollWidth > b.clientWidth + 1 };
      });
      const hueco = document.getElementById('tab-content-ab').getBoundingClientRect();
      return { izq: Math.round(r.left), der: Math.round(r.right), ancho: innerWidth, arriba: Math.round(r.top), bajoCaja: Math.round(campo.bottom), alto: Math.round(r.height), filas, desliza: c.scrollHeight > c.clientHeight + 1,
        vista: Math.round(Math.max(0, Math.min(r.bottom, hueco.bottom) - Math.max(r.top, hueco.top))), cajaVista: campo.top >= hueco.top - 1 && campo.bottom <= hueco.bottom + 1 };
    });
    caso(`[${nombre}] la lista sale debajo de la caja y dentro de la pantalla a lo ancho`, g.izq >= 0 && g.der <= g.ancho && g.arriba >= g.bajoCaja - 1 && g.filas.length >= 2, g);
    caso(`[${nombre}] …y entera a la vista dentro del panel, con la caja (${g.vista} px de ${g.alto}; la primera fila, entera)`, g.vista >= g.alto - 1 && g.cajaVista && g.filas[0].dentro && g.alto >= 96, g);
    caso(`[${nombre}] cada fila mide al menos 44 px de alto, no se sale a lo ancho y las que se ven se pueden tocar`, g.filas.every(f => f.alto >= 44 && !f.desborda && f.tocable), g.filas);
    if (!tactil) {
      const filas2 = await pg.$$('#addr-origin-sug .route-addr-sug-item');
      const q2 = await filas2[1].boundingBox();
      await pg.mouse.move(q2.x + q2.width / 2, q2.y + q2.height / 2 - 3);
      await pg.mouse.move(q2.x + q2.width / 2, q2.y + q2.height / 2);
      const m2 = (await lista(pg, 'origin')).filas.map(f => f.activa);
      caso(`[${nombre}] el ratón mueve la marca a la fila que señala: siempre una sola fila marcada, la que se elegiría`, m2[1] === true && m2.filter(Boolean).length === 1, m2);
      await pg.focus(caja('origin'));
      await pg.keyboard.press('Tab'); await pg.keyboard.press('Tab');
      const foco = await pg.evaluate(() => { const a = document.activeElement; return { fila: !!(a && a.classList.contains('route-addr-sug-item')), i: a && a.getAttribute('data-i'), nombre: a && (a.querySelector('strong') || {}).textContent }; });
      caso(`[${nombre}] con el tabulador se llega a las filas (caja, botón «→», primera fila)`, foco.fila && foco.i === '0', foco);
      await pg.keyboard.press('Enter');
      await pg.waitForTimeout(250);
      const p2 = await punto(pg, 'origin');
      const vuelve = await pg.evaluate(() => document.activeElement === document.getElementById('addr-origin-input'));
      caso(`[${nombre}] …e Intro sobre una fila la elige y devuelve el foco a la caja`, !!p2.p && p2.p.name.indexOf(foco.nombre) === 0 && vuelve, { p: p2.p, vuelve });
    } else {
      await pg.tap('#addr-origin-sug .route-addr-sug-item');
      await pg.waitForTimeout(250);
      const p2 = await punto(pg, 'origin');
      const sinFoco = await pg.evaluate(() => document.activeElement !== document.getElementById('addr-origin-input'));
      caso(`[${nombre}] un toque elige la fila y suelta el teclado, para que se vea lo elegido`, !!p2.p && !p2.marcador && sinFoco, { p: p2.p, sinFoco });
      const seVe = await pg.evaluate(() => { const h = document.getElementById('tab-content-ab').getBoundingClientRect(), r = document.getElementById('stop-origin').getBoundingClientRect(); return r.top >= h.top - 1 && r.bottom <= h.bottom + 1; });
      caso(`[${nombre}] …y lo elegido queda a la vista (la parada del origen, entera dentro del panel)`, seVe);
    }
    await escribir(pg, 'dest', 'San', 300);
    const gd = await pg.evaluate(() => {
      const c = document.getElementById('addr-dest-sug').getBoundingClientRect(), campo = document.getElementById('addr-dest-input').getBoundingClientRect(), hueco = document.getElementById('tab-content-ab').getBoundingClientRect();
      return { alto: Math.round(c.height), vista: Math.round(Math.max(0, Math.min(c.bottom, hueco.bottom) - Math.max(c.top, hueco.top))), cajaVista: campo.top >= hueco.top - 1 && campo.bottom <= hueco.bottom + 1 };
    });
    caso(`[${nombre}] la lista del destino, que está más abajo, también entera a la vista con su caja (${gd.vista} px de ${gd.alto})`, gd.vista >= gd.alto - 1 && gd.cajaVista && gd.alto >= 96, gd);
    const ahora = await quieta();
    caso(`[${nombre}] y la pantalla no se ha movido: lo que se desliza es el hueco del panel`, ahora === reposo, [reposo, ahora]);
    await pg.evaluate(() => closeRoutePanel());
    await pg.waitForTimeout(250);
    l = await lista(pg, 'dest');
    caso(`[${nombre}] al cerrarse el panel de Rutas, la lista se cierra con él`, !l.abierta && l.filas.length === 0, l);
    caso(`[${nombre}] y sin una sola petición a Nominatim`, pedidas.length === 0, pedidas.length);
    await ctx.close();
  }

  caso('sin errores de página', errores.length === 0, errores.join(' / '));
  await nav.close();
  console.log('\n' + (malos ? malos + ' de ' + total + ' fallan' : total + ' de ' + total));
  process.exit(malos ? 1 : 0);
})().catch(e => { console.error(e && e.stack || e); process.exit(2); });
