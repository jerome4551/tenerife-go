#!/usr/bin/env node
/* auditar_sin_traducir.js — el texto que NO cambia al cambiar de idioma.
 *
 * EL HUECO QUE TAPA: auditar_seguridad.py mira literales de JavaScript y
 * auditar_web.js mira las tablas de idiomas. Ninguno de los dos ve el texto
 * escrito directamente en el marcado. Parte de ese texto es solo relleno que
 * applyUiTx() repinta al arrancar —y entonces no falla nada—, y parte no lo
 * repinta nadie: sale en castellano en los otros diez idiomas.
 *
 * COMO SE DISTINGUEN SIN ADIVINAR: se pinta la pagina en castellano, se
 * apunta cada nodo de texto, se pide el bulgaro y se vuelve a mirar. El
 * bulgaro se escribe en cirilico, asi que lo traducido cambia de alfabeto.
 * Lo que sigue igual es, o un nombre propio (una playa, una linea de TITSA,
 * un pueblo), o un hueco. Los nombres propios se sacan de places[],
 * TITSA_LINES y el catalogo de paradas, no de una lista a mano.
 *
 * CON RED Y SIN RED, LAS DOS, SIEMPRE (6-12-2026, nota 114). Las teselas de
 * las calles se pedian de verdad: con red, en verde; sin red, la app pasaba
 * sola a la isla con su aviso, «Sin red: se pasa al mapa de la isla», y ese
 * aviso se quedaba escondido en la pagina, en ingles (el idioma con que
 * arranca este navegador), y salia aqui como texto sin traducir. La app ya
 * vacia sus avisos al esconderlos. Ahora se mira dos veces, sin depender de
 * la red de nadie: «con red», con las teselas respondidas aqui (un PNG de un
 * pixel), y «sin red», con las teselas cortadas. Y en cada una se comprueba
 * que la app esta en la capa de su red (las calles o la isla) y que se han
 * respondido o cortado teselas: si no, el control no miraria lo que dice.
 *
 *     node tools/auditar_sin_traducir.js [puerto] [--lista]
 */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const PUERTO = process.argv[2] && process.argv[2][0] !== '-' ? process.argv[2] : '8777';
const LISTA = process.argv.indexOf('--lista') !== -1;

const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
/* Las teselas de las calles, del servidor que pone index.html en layers.streets (6-12-2026, nota 114). */
const TESELAS = (() => {
  const html = require('fs').readFileSync(require('path').join(__dirname, '..', 'index.html'), 'utf8');
  const m = html.match(/streets: L\.tileLayer\('https:\/\/([^/']+)\//);
  return m ? new RegExp('^https://' + m[1].replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace('{s}', '[a-z0-9-]+') + '/') : null;
})();

(async () => {
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium' });
  if (!TESELAS) { console.log('no se encontro en index.html el servidor de las teselas de las calles (layers.streets)'); process.exitCode = 1; await b.close(); return; }
  let malos = 0;
  for (const red of ['con', 'sin']) malos += await mirar(b, red);
  process.exitCode = malos ? 1 : 0;
  await b.close();
})();

/* red: 'con' (las teselas, respondidas aqui: el mapa de calles) o 'sin' (cortadas: la app pasa sola a la isla).
   Devuelve cuantas cosas salen mal: los textos de la interfaz que no cambian y, si la app no esta en la capa de su
   red o no se ha respondido ni cortado ninguna tesela, una mas. */
async function mirar(b, red) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  /* sin la base de datos de verdad: lo que se mira es el fuente. Desde el 7-12-2026 la tienda lee la base (ese dia se
     creo la columna i18n que pedia la app) y aqui salian las fichas que haya escrito el administrador, en castellano
     si no las ha traducido: contenido de la base, que se mira aparte, en la web publicada (tienda_i18n.js sacar) */
  await ctx.route(/^https:\/\/[a-z0-9-]+\.supabase\.co\//, r => r.abort());
  let teselas = 0;
  await ctx.route(TESELAS, r => {
    teselas++;
    return red === 'con' ? r.fulfill({ status: 200, contentType: 'image/png', body: PNG }) : r.abort('internetdisconnected');
  });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://127.0.0.1:' + PUERTO + '/index.html', { waitUntil: 'load' });
  await p.waitForTimeout(3500);

  const foto = () => p.evaluate(() => {
    const FUERA = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE']);
    const camino = el => {
      const partes = [];
      for (let n = el; n && n.tagName && n.tagName !== 'BODY'; n = n.parentElement) {
        const i = n.parentElement ? [].indexOf.call(n.parentElement.children, n) : 0;
        partes.unshift(n.tagName + (n.id ? '#' + n.id : '') + ':' + i);
      }
      return partes.join('/');
    };
    /* EXCEPCIONES DECLARADAS DONDE ESTA EL TEXTO, NO EN ESTA HERRAMIENTA.
       Hay texto que no cambia y no es un fallo: la marca, el nombre del autor,
       los creditos de OpenStreetMap, Leaflet o AEMET, los idiomas escritos en
       su propia lengua, las siglas y las unidades. Si esa lista viviera aqui
       envejeceria sin que nadie la viera; va en el marcado, con
       data-sin-traducir="<motivo>", al lado de lo que explica. */
    const exento = el => !!(el.closest && el.closest('[data-sin-traducir]'));
    /* LA ZONA SE DECIDE CON EL ELEMENTO EN LA MANO, NO POR SU NOMBRE.
       Se comparaba el id -o la clase, o el nombre de la etiqueta si no habia
       ninguna de las dos- contra una lista sacada del panel. Con eso, TODO
       <span> suelto de la pagina caia en "politica de privacidad", porque el
       panel tambien tiene spans sin clase. El numero de cada zona no valia. */
    const _admin = document.querySelector('#admin-panel, #adminPanel, [id*="admin" i]');
    const _priv  = document.querySelector('#privacy-panel, #privacyPanel, [id*="privacy" i]');
    const zonaDe = el => (_admin && _admin.contains(el)) ? 'admin'
                       : (_priv && _priv.contains(el)) ? 'privacidad' : 'interfaz';
    const out = [];
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    /* LA CLAVE NO PUEDE SER UN CONTADOR GLOBAL.
       Lo era, y bastaba con que el cambio de idioma anadiera o quitara un
       nodo -fiRender rehace las 18 fiestas- para que todo lo de despues se
       desplazara un numero. Entonces las dos fotos no casan, el control no
       encuentra el nodo anterior, se lo salta y da verde sin haberlo mirado:
       el panel de privacidad entero desaparecio del informe de un dia para
       otro sin que nadie lo tocara. Ahora la clave es el camino del elemento
       mas la posicion del nodo DENTRO de su propio padre. */
    while ((n = w.nextNode())) {
      const el = n.parentElement;
      if (!el || FUERA.has(el.tagName)) continue;
      const t = (n.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length < 2) continue;
      if (exento(el)) continue;
      const j = [].indexOf.call(el.childNodes, n);
      out.push({ k: camino(el) + '#' + j, t, z: zonaDe(el), id: el.id || el.className || el.tagName });
    }
    for (const el of document.querySelectorAll('*')) {
      if (FUERA.has(el.tagName) || exento(el)) continue;
      for (const a of ['title', 'aria-label', 'placeholder', 'alt']) {
        const v = el.getAttribute(a);
        if (!v) continue;
        const t = v.replace(/\s+/g, ' ').trim();
        if (t.length < 2) continue;
        out.push({ k: camino(el) + '@' + a, t, z: zonaDe(el), id: el.id || el.className || el.tagName, atr: a });
      }
    }
    return out;
  });

  await p.evaluate(() => { try { IDIOMAS_INCOMPLETOS.length = 0; } catch (e) {} setLang('es'); });
  await p.waitForTimeout(900);
  const a = await foto();
  await p.evaluate(() => setLang('bg'));
  await p.waitForTimeout(1200);
  const c = await foto();

  /* nombres propios: salen de los datos, no de una lista escrita a mano */
  const propios = await p.evaluate(() => {
    const s = new Set();
    const meter = x => { if (typeof x === 'string' && x.trim()) s.add(x.replace(/\s+/g, ' ').trim()); };
    /* Las fichas llaman a su nombre `name`. Hasta el 6 de noviembre de 2026 aqui se leia
       pl.nombre, que no existe en ninguna, y ningun nombre de lugar contaba como nombre
       propio: la madrugada del 6, con el mar en calma, tres playas de «donde banarse»
       salieron como texto sin traducir. */
    try { places.forEach(pl => { meter(pl.name); meter(pl.municipio); }); } catch (e) {}
    try { TITSA_LINES.forEach(l => { meter(l.nombre); meter(String(l.numero)); }); } catch (e) {}
    try { Object.values(TITSA_PARADAS).forEach(q => meter(q.n)); } catch (e) {}
    /* Los municipios donde se celebra cada fiesta tambien son nombres propios,
       y salen de los datos igual que los demas. */
    try { document.querySelectorAll('.fi-place').forEach(e => meter(e.textContent)); } catch (e) {}
    return [...s];
  });
  /* "📍 Tegueste" es el mismo nombre propio que "Tegueste": el icono de
     delante no lo convierte en texto por traducir. Se quita lo que no sea
     letra al principio y al final antes de comparar. */
  const pelar = t => t.replace(/^[^\p{L}\p{N}]+/u, '').replace(/[^\p{L}\p{N})\]]+$/u, '').trim();
  const propiosPelados = new Set(propios.map(pelar));
  const esPropio = t => {
    const p0 = pelar(t);
    if (propios.includes(t) || propiosPelados.has(p0)) return true;
    /* "Playa de Benijo · Anaga" y demas compuestos: si cada trozo es propio */
    const trozos = t.split(/\s*[·—–|>→,]\s*/).map(pelar).filter(x => x.length > 1);
    return trozos.length > 1 && trozos.every(x => propiosPelados.has(x));
  };

  const antes = new Map(a.map(x => [x.k, x]));
  const quietos = [];
  let sinPareja = 0;
  for (const x of c) {
    const y = antes.get(x.k);
    if (!y) { sinPareja++; continue; }           // no estaba en la primera foto
    if (y.t !== x.t) continue;                   // cambio: esta traducido
    if (/[Ѐ-ӿ]/.test(x.t)) continue;  // ya es cirilico
    if (esPropio(x.t)) continue;                // nombre propio
    if (!/[A-Za-zÀ-ÿ]{2,}/.test(x.t)) continue; // cifras, simbolos, emoji
    quietos.push(x);
  }
  const grupo = { interfaz: [], privacidad: [], admin: [] };
  quietos.forEach(x => grupo[x.z || 'interfaz'].push(x));

  const P = (t, v) => console.log('  ' + String(t).padEnd(46, '.') + ' ' + v);
  const capa = await p.evaluate(() => typeof currentLayer !== 'undefined' ? currentLayer : '?');
  const debe = red === 'con' ? 'streets' : 'isla';
  console.log((red === 'sin' ? '\n' : '') + '=== texto que no cambia de es a bg y no es nombre propio, ' + red + ' red ('
    + (red === 'con' ? 'las teselas, respondidas aqui: el mapa de calles' : 'las teselas, cortadas: la app pasa sola a la isla') + ') ===');
  P('nodos de texto y atributos mirados', c.length);
  P('nombres propios reconocidos', propios.length);
  P('en la interfaz', grupo.interfaz.length);
  P('en la politica de privacidad (aparte)', grupo.privacidad.length);
  P('en el panel de administrador (no cuenta)', grupo.admin.length);
  const nExentos = await p.evaluate(() => document.querySelectorAll('[data-sin-traducir]').length);
  P('exentos declarados en el marcado', nExentos);
  P('errores de pagina', errs.length);
  /* Un nodo sin pareja es un nodo que NO se ha podido comparar. Unos pocos
     son normales -paneles que se rehacen al cambiar de idioma-, pero muchos
     querrian decir que las dos fotos no casan y que el informe no vale. */
  P('nodos sin pareja entre las dos fotos', sinPareja + (sinPareja > c.length * 0.1 ? '   <--  MAL: demasiados, el informe no es de fiar' : ''));
  if (LISTA) for (const z of ['interfaz', 'privacidad'])
    grupo[z].forEach(x => console.log('   ' + z.padEnd(11) + (x.atr || 'texto').padEnd(11) + String(x.id).slice(0, 24).padEnd(26) + x.t.slice(0, 58)));
  if (grupo.interfaz.length) console.log('      <--  MAL: eso sale igual en los otros diez idiomas');
  const enSuCapa = capa === debe && teselas > 0;
  P('capa del mapa y teselas', capa + ', ' + teselas + ' ' + (red === 'con' ? 'respondidas' : 'cortadas')
    + (enSuCapa ? '' : '   <--  MAL: tendria que ser «' + debe + '» con teselas ' + (red === 'con' ? 'respondidas' : 'cortadas') + ': el control no miraria lo que dice'));
  await ctx.close();
  return grupo.interfaz.length + (enSuCapa ? 0 : 1);
}
