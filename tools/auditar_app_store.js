#!/usr/bin/env node
/* auditar_app_store.js — la ficha de la App Store (datos/app-store/ficha.json),
 * contra lo que pide Apple y contra lo que hay. Desde el 21 de octubre de
 * 2026 («P4»).
 *
 * LO QUE PIDE APPLE (App Store Connect, «Platform version information» y
 * «App information», leidos el 21 de octubre de 2026):
 *   · nombre de 2 a 30 caracteres; subtitulo hasta 30; texto promocional
 *     hasta 170; descripcion hasta 4000, en texto plano (sin HTML);
 *     palabras clave hasta 100 BYTES, cada una de mas de dos caracteres,
 *     sin repetir el nombre de la app ni nombres de otras apps o empresas
 *     («Names of other apps or companies aren't allowed»: ni TITSA, ni
 *     Google, ni nadie: se coteja contra una lista de nombres);
 *     «novedades» hasta 4000 (vacio en la primera version);
 *   · las localizaciones que existen (el bulgaro no esta: la ficha en
 *     bulgaro se guarda y en Bulgaria la tienda ensena la de en-GB);
 *   · un Support URL con datos de contacto de verdad, la politica de
 *     privacidad con direccion propia, el copyright con el ano delante.
 *   Y lo que las directrices castigan en los metadatos (2.3): mencionar
 *   otras plataformas o apps, o prometer lo que la app no hace.
 *
 * LO QUE SE COTEJA CON LO QUE HAY
 *   · las cifras de la descripcion: los lugares (places[]) y las lineas
 *     (TITSA_LINES), en los once idiomas; «siete costas» (MAR_COSTAS) y
 *     «once idiomas» (SUPPORTED_LANGS), cada una con su numeral en su idioma;
 *   · las fuentes que nombra (OpenStreetMap, TITSA, AEMET, Open-Meteo,
 *     CelesTrak) son las del README; que no prometa fotos (no las hay),
 *     avisos push ni «sin anuncios» (hay negocios patrocinados: la politica
 *     lo dice);
 *   · que cada idioma este en su idioma (escritura y una palabra testigo) y
 *     no sea el castellano copiado;
 *   · que las funciones que nombra («Apunta al cielo», «Organiza tu dia»,
 *     «Como llegar») lleven el nombre de la app en ese idioma, y que no
 *     prometa elegir la hora de la guagua ni el municipio de cada lugar;
 *   · la variante en-US (ortografia y lexico de EE. UU.) con los mismos
 *     limites que la inglesa;
 *   · que las direcciones apunten a paginas que existen y que la de soporte
 *     lleve el correo de contacto (privacidad.html lo tiene).
 *
 * LAS NOVEDADES DE LA VERSION (3 de diciembre de 2026, nota 98): desde la
 * 1.1.0 van en datos/app-store/novedades.json, con su numero de version (las
 * sube tools/app_store_metadata.js como release_notes.txt). Aqui, con las
 * mismas reglas que la ficha (ni otras plataformas ni promesas), hasta 4000
 * caracteres, en los once idiomas, cada una en su escritura y distinta de las
 * demas, y lo que llevan entre comillas es un rotulo de la app en ese idioma
 * (tambien los del «Pase de viaje», que viven en modulos/pase.js).
 *
 *     node tools/auditar_app_store.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { PLACES, LINES, RAIZ } = require('./cargar');
const R = require('./rotulos_app');

const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
const F = JSON.parse(fs.readFileSync(path.join(RAIZ, 'datos', 'app-store', 'ficha.json'), 'utf8'));
const F_NOV = path.join(RAIZ, 'datos', 'app-store', 'novedades.json');
const NOV = fs.existsSync(F_NOV) ? JSON.parse(fs.readFileSync(F_NOV, 'utf8')) : null;
const PASE_UI = R.grab('var PASE_UI = {', 0, fs.readFileSync(path.join(RAIZ, 'modulos', 'pase.js'), 'utf8'));
const IDIOMAS = ((html.match(/SUPPORTED_LANGS\s*=\s*\[([^\]]*)\]/) || [, ''])[1]).split(',').map(x => x.trim().replace(/['"]/g, '')).filter(Boolean);
const MAR_COSTAS = R.grab('var MAR_COSTAS = [');

let mal = 0;
const ok = (c, que, detalle) => {
  if (!c) mal++;
  console.log((c ? '  OK   ' : '  MAL  ') + que + (!c && detalle !== undefined ? '\n         ' + String(detalle).slice(0, 400) : ''));
  return c;
};
const bytes = s => Buffer.byteLength(String(s), 'utf8');

/* Las localizaciones de App Store Connect (developer.apple.com/help/app-store-connect/reference/app-store-localizations/, 21-10-2026),
   con el codigo que usa la API de App Store Connect. */
const LOCALIZACIONES = ['ar-SA', 'bn', 'ca', 'zh-Hans', 'zh-Hant', 'hr', 'cs', 'da', 'nl-NL', 'en-AU', 'en-CA', 'en-GB', 'en-US', 'fi', 'fr-FR', 'fr-CA', 'de-DE', 'el', 'gu', 'he', 'hi', 'hu', 'id', 'it', 'ja', 'kn', 'ko', 'ms', 'ml', 'mr', 'no', 'or', 'pl', 'pt-BR', 'pt-PT', 'pa', 'ro', 'ru', 'sk', 'sl', 'es-MX', 'es-ES', 'sv', 'ta', 'te', 'th', 'tr', 'uk', 'ur', 'vi'];   // 50, las de la pagina de Apple
/* nombres de otras apps y empresas que no pueden ir en las palabras clave (Apple) */
const EMPRESAS = /\b(titsa|google|apple|supabase|wikipedia|openstreetmap|tripadvisor|booking|airbnb|uber|aemet|fred\.? ?olsen|armas|binter|ryanair|stellarium|photopills)\b/i;
/* la escritura y una palabra testigo de cada idioma: que cada ficha este en el suyo */
const TESTIGO = { es: /\bguaguas\b/, en: /\bbuses\b/, fr: /\bhors ligne\b/, de: /\bBusse\b/, it: /\bautobus\b/, nl: /\bbussen\b/, zh: /公交/, zht: /公車/, bg: /автобуси/, pl: /\bautobusy\b/, ro: /\bautobuz/ };
const ESCRITURA = { zh: /[一-鿿]/g, zht: /[一-鿿]/g, bg: /[Ѐ-ӿ]/g };
/* los numerales de «siete costas» y «once idiomas» en cada idioma */
const SIETE = { es: /siete costas/, en: /seven coasts/, fr: /sept côtes/, de: /sieben Küsten/, it: /sette coste/, nl: /zeven kusten/, zh: /七处海岸/, zht: /七處海岸/, bg: /седем крайбрежия/, pl: /siedmiu wybrzeżach/, ro: /șapte coaste/ };
const ONCE = { es: /once idiomas/i, en: /eleven languages/i, fr: /onze langues/i, de: /elf sprachen/i, it: /undici lingue/i, nl: /elf talen/i, zh: /十一种语言/, zht: /十一種語言/, bg: /единадесет езика/i, pl: /jedenaście języków/i, ro: /unsprezece limbi/i };
/* lo que no puede decir: otras plataformas y apps (directrices 2.3), y promesas que la app no cumple */
const PROHIBIDO = [/android/i, /google play/i, /play store/i, /stellarium/i, /skyview/i, /sky tonight/i, /photopills/i, /star walk/i, /sky guide/i,
  /#1\b/, /n[ºo°]\s*1\b/i, /número uno/i, /number one/i, /la mejor app/i, /the best app/i, /beste app/i, /migliore app/i, /meilleure app/i, /najlepsza aplikacja/i, /най-доброто приложение/i, /最好的应用/, /最好的應用/,
  /* fotos (no las hay), avisos push (no en la app) y «sin anuncios» (hay patrocinados), en los once idiomas */
  /\bfotos?\b/i, /\bphotos?\b/i, /\bfoto'?s\b/i, /\bzdjęci[ae]\b/i, /\bсним[ка]и?\b/i, /照片|相片/, /(?<!\p{L})poz[eă](?!\p{L})/iu,
  /\bnotificaciones push\b/i, /push notifications/i, /notifications push/i, /push-benachrichtigungen/i, /notifiche push/i, /pushmeldingen/i, /powiadomienia push/i, /notificări push/i, /push известия/i, /推送通知/,
  /\bsin anuncios\b/i, /\bsin publicidad\b/i, /fără reclame/i, /\bfotografi/i, /\bno ads\b/i, /ad-free/i, /sans publicité\b/i, /werbefrei/i, /ohne werbung/i, /senza pubblicità/i, /zonder advertenties/i, /zonder reclame/i, /bez reklam/i, /без реклами/i, /无广告|沒有廣告|無廣告/];
const FUENTES = ['OpenStreetMap', 'TITSA', 'AEMET', 'Open-Meteo', 'CelesTrak'];
/* Las funciones que la ficha nombra, con el nombre que llevan en la app: quien
   lee «Pointez le ciel» en la tienda busca eso en la app, y la app dice
   «Pointez vers le ciel». Paso el 21 de octubre: asi en frances, «Punta il
   cielo» en italiano (la app, «Punta al cielo») y «安排一天» en chino (la app,
   «规划你的一天»). */
const FUNCIONES = ['UI.cieloApunta', 'UI.dpTitulo'];
/* Y todo lo que la ficha pone entre comillas tiene que ser algo que se lee en
   la app, en ese idioma: un rotulo, o un trozo de uno. Los aria-* no cuentan
   (no se ven): el mismo 21 se tomo «Route hierheen», que solo lo lee el lector
   de pantalla, por el «Cómo llegar» que se ve. */
const ROTULOS_DE = {};
for (const l of IDIOMAS) {
  const r = [];
  for (const [k, v] of Object.entries(R.UI)) if (!/^aria/.test(k) && v && typeof v[l] === 'string') r.push(v[l]);
  for (const [k, v] of Object.entries(R.LANGS[l] || {})) if (!/^aria/.test(k) && typeof v === 'string') r.push(v);
  for (const t of ['TTS', 'VIS', 'PWA', 'PUSH']) for (const v of Object.values(R.TABLAS[t] || {})) if (v && typeof v[l] === 'string') r.push(v[l]);
  ROTULOS_DE[l] = r.map(s => s.toLowerCase());
}
const CITAS = /«\s?([^»]{2,60}?)\s?»|„([^“”]{2,60})[“”]|“([^”]{2,60})”|"([^"]{2,60})"|「([^」]{1,30})」|(?:^|\s)'([^'\n]{2,40})'(?=[\s.,;:!?)]|$)/g;
/* Y dos promesas que la app no cumple, con las que salio la ficha: el
   planificador de guaguas calcula con la hora de ahora en Canarias
   (horaCanaria() en index.html; no hay donde elegir otra), y la ficha de un
   lugar no ensena su municipio (321 de los 980 no lo llevan ni en las
   etiquetas). */
const PROMESAS = [/a la hora que quieras?/i, /at the time you choose/i, /à l'heure de votre choix/i, /zur gewünschten Uhrzeit/i, /all'ora che (?:vuoi|vuole)/i,
  /op het tijdstip dat (?:jij|je|u) kiest/i, /指定时间/, /指定時間/, /в избран от вас час/i, /o wybranej godzinie/i, /la ora pe care o (?:alege|dori)\p{L}*/iu, /la ce oră (?:doriți|vreți|alegeți)/iu,
  /su municipio/i, /its municipality/i, /sa commune/i, /\bGemeinde\b/, /il comune/i, /\bgemeente\b/i, /所属市镇/, /所屬市鎮/, /община/i, /\bgmin[aąyęi]/i, /\bmunicipalitat\p{L}*|\bmunicipi[iu]\p{L}*/iu];   // sin \b detras: en JS \b no ve la «а» cirilica ni la «ą»

console.log('=== la ficha de la App Store, en los once idiomas ===');
ok(Object.keys(F.idiomas).length === IDIOMAS.length && IDIOMAS.every(l => F.idiomas[l]), 'los idiomas de la ficha son los de la app (' + IDIOMAS.join(' ') + ')', Object.keys(F.idiomas).join(' '));
const tiendas = [].concat(...IDIOMAS.map(l => F.tienda[l] || []));
ok(tiendas.every(t => LOCALIZACIONES.includes(t)) && new Set(tiendas).size === tiendas.length && tiendas.length >= IDIOMAS.length - 1,
   'las localizaciones de la tienda existen en App Store Connect y no se repiten (' + tiendas.join(' ') + ')');
ok(Array.isArray(F.tienda.bg) && F.tienda.bg.length === 0 && /bulgaro/i.test(F.notaBg || ''), 'el bulgaro no tiene localizacion en la tienda, y la ficha lo dice (notaBg)');
ok(/^\d{4} \S/.test(F.copyright || ''), 'copyright con el ano delante (' + F.copyright + ')');
ok(F.urlSoporte === F.urlPrivacidad && F.urlPrivacidad === F.urlMarketing + 'privacidad.html' && /^https:\/\/tenerifego\.app\/$/.test(F.urlMarketing),
   'Support URL y Privacy Policy URL son privacidad.html, Marketing URL es la web, y las tres en el dominio (https://tenerifego.app/)');
const priv = fs.readFileSync(path.join(RAIZ, 'privacidad.html'), 'utf8');
ok(/mailto:[^"]+@[^"]+/.test(priv) && /Tenerife/.test(priv), 'privacidad.html lleva el correo de contacto y el lugar: vale como Support URL');
/* (29-11-2026) con el identificador de la API de App Store Connect, el que pide deliver: «Travel» lo traduce todavia, pero esta
   obsoleto. Los siete, de la lista de categorias de docs.fastlane.tools/actions/deliver */
ok(['TRAVEL', 'NAVIGATION', 'REFERENCE', 'EDUCATION', 'WEATHER', 'UTILITIES', 'LIFESTYLE'].includes(F.categoria) && F.categoriaSecundaria !== F.categoria,
   'categoria ' + F.categoria + ' (secundaria ' + F.categoriaSecundaria + ')');

const vistas = new Set(), vistasNov = new Set();
ok(!NOV || (/^\d+\.\d+\.\d+$/.test(NOV.version) && IDIOMAS.every(l => NOV.idiomas && NOV.idiomas[l])),
   'datos/app-store/novedades.json: las de la ' + (NOV && NOV.version) + ', en los once idiomas', NOV && IDIOMAS.filter(l => !(NOV.idiomas || {})[l]).join(' '));
for (const l of IDIOMAS) {
  const x = F.idiomas[l];
  const nov = NOV ? String((NOV.idiomas || {})[l] || '') : '';
  const todo = [x.nombre, x.subtitulo, x.promocion, x.descripcion, x.palabrasClave, x.novedades, nov].join('\n');
  const fallos = [];
  if (!(x.nombre.length >= 2 && x.nombre.length <= 30)) fallos.push('nombre ' + x.nombre.length);
  if (x.subtitulo.length > 30) fallos.push('subtitulo ' + x.subtitulo.length);
  if (x.promocion.length > 170) fallos.push('promocion ' + x.promocion.length);
  if (!(x.descripcion.length >= 500 && x.descripcion.length <= 4000)) fallos.push('descripcion ' + x.descripcion.length);
  if (/<[a-z][^>]*>/i.test(x.descripcion)) fallos.push('HTML en la descripcion');
  if (bytes(x.palabrasClave) > 100) fallos.push('palabras clave ' + bytes(x.palabrasClave) + ' bytes');
  const claves = x.palabrasClave.split(',').map(s => s.trim());
  if (claves.some(k => k.length <= 2)) fallos.push('palabra clave de dos letras o menos');
  if (new Set(claves.map(k => k.toLowerCase())).size !== claves.length) fallos.push('palabra clave repetida');
  if (claves.some(k => /^(tenerife|go)$/i.test(k))) fallos.push('el nombre de la app en las palabras clave');
  /* ni empresas ni apps de otros (directriz 2.3.7): las fuentes que la ficha cita, y TITSA tiene app propia */
  const ajenas = claves.filter(k => FUENTES.concat(['Metrotenerife']).some(f => f.toLowerCase().replace(/[^a-z]/g, '') === k.toLowerCase().replace(/[^a-z]/g, '')));
  if (ajenas.length) fallos.push('empresas en las palabras clave: ' + ajenas.join(' '));
  if (claves.some(k => EMPRESAS.test(k))) fallos.push('nombre de otra empresa o app en las palabras clave: ' + claves.filter(k => EMPRESAS.test(k)).join(', '));
  if (x.novedades.length > 4000) fallos.push('novedades ' + x.novedades.length);
  ok(fallos.length === 0, l + ': dentro de los limites de Apple (nombre ' + x.nombre.length + ', subtitulo ' + x.subtitulo.length + ', promocion ' + x.promocion.length
     + ', descripcion ' + x.descripcion.length + ', palabras clave ' + bytes(x.palabrasClave) + ' bytes)', fallos.join('; '));
  const malas = PROHIBIDO.filter(re => re.test(todo)).map(String);
  ok(malas.length === 0, l + ': sin otras plataformas ni apps, sin «numero uno», y sin prometer fotos, avisos push ni «sin anuncios»', malas.join(' '));
  const cifras = [];
  if (!new RegExp('(^|[^\\d.])' + PLACES.length + '([^\\d]|$)').test(x.descripcion)) cifras.push('lugares ' + PLACES.length);
  if (!new RegExp('(^|[^\\d.])' + LINES.length + '([^\\d]|$)').test(x.descripcion)) cifras.push('lineas ' + LINES.length);
  if (!(MAR_COSTAS.length === 7 && SIETE[l].test(x.descripcion))) cifras.push('costas ' + MAR_COSTAS.length);
  if (!(IDIOMAS.length === 11 && ONCE[l].test(x.descripcion))) cifras.push('idiomas ' + IDIOMAS.length);
  ok(cifras.length === 0, l + ': las cifras son las de hoy (' + PLACES.length + ' lugares, ' + LINES.length + ' lineas, ' + MAR_COSTAS.length + ' costas, ' + IDIOMAS.length + ' idiomas)', cifras.join('; '));
  ok(FUENTES.every(f => x.descripcion.includes(f)), l + ': nombra las fuentes del README (' + FUENTES.join(', ') + ')');
  const citas = [...x.descripcion.matchAll(CITAS)].map(m => (m.slice(1).find(Boolean) || '').trim());
  const noSeVen = citas.filter(c => !ROTULOS_DE[l].some(s => s.includes(c.toLowerCase())));
  ok(citas.length > 0 && noSeVen.length === 0, l + ': lo que va entre comillas se lee asi en la app (' + citas.join(' · ') + ')', 'no esta en la app: ' + noSeVen.join(' · '));
  const nombres = FUNCIONES.map(k => R.valor(k, l));
  const faltan = nombres.filter(n => !n || !x.descripcion.toLowerCase().includes(n.toLowerCase()));
  ok(faltan.length === 0, l + ': las funciones con el nombre que llevan en la app («' + nombres.join('», «') + '»)', 'no estan: ' + faltan.join(' · '));
  const promete = PROMESAS.filter(re => re.test(todo)).map(String);
  ok(promete.length === 0, l + ': sin elegir la hora de la guagua ni el municipio de cada lugar (la app no los tiene)', promete.join(' '));
  const suyo = TESTIGO[l].test(x.descripcion) && (!ESCRITURA[l] || (x.descripcion.match(ESCRITURA[l]) || []).length > 100)
    && (l === 'es' || !/\bguaguas\b/.test(x.descripcion)) && (l === 'zh' || !/公交/.test(x.descripcion)) && (l === 'zht' || !/公車/.test(x.descripcion));
  ok(suyo && !vistas.has(x.descripcion), l + ': en su idioma (escritura y palabra testigo) y distinto de los demas');
  vistas.add(x.descripcion);
  ok(x.nombre === 'Tenerife Go', l + ': el nombre es «Tenerife Go» (el de manifest.webmanifest)');
  if (NOV) {
    const rotulos = ROTULOS_DE[l].concat(Object.values(PASE_UI).map(v => v && typeof v[l] === 'string' ? v[l].toLowerCase() : '').filter(Boolean));
    const citasN = [...nov.matchAll(CITAS)].map(m => (m.slice(1).find(Boolean) || '').trim());
    const fN = [];
    if (!nov || nov.length > 4000) fN.push(nov.length + ' caracteres');
    if (/<[a-z][^>]*>/i.test(nov)) fN.push('HTML');
    const noSeVenN = citasN.filter(c => !rotulos.some(r => r.includes(c.toLowerCase())));
    if (!citasN.length || noSeVenN.length) fN.push('entre comillas y no es un rotulo de la app: ' + (noSeVenN.join(' · ') || 'ninguna cita'));
    if (ESCRITURA[l] && (nov.match(ESCRITURA[l]) || []).length < 40) fN.push('no esta en su escritura');
    if (vistasNov.has(nov)) fN.push('igual que otro idioma');
    vistasNov.add(nov);
    ok(fN.length === 0, l + ': las novedades de la ' + NOV.version + ' (' + nov.length + ' caracteres), en su idioma, y lo que llevan entre comillas se lee asi en la app (' + citasN.join(' · ') + ')', fN.join('; '));
  }
  for (const [v, y] of Object.entries(x.variantes || {})) {
    const f2 = [];
    if (!LOCALIZACIONES.includes(v) || !(F.tienda[l] || []).includes(v)) f2.push('variante ' + v + ' que no es una localizacion de este idioma');
    if (y.subtitulo.length > 30) f2.push('subtitulo ' + y.subtitulo.length);
    if (y.promocion.length > 170) f2.push('promocion ' + y.promocion.length);
    if (!(y.descripcion.length >= 500 && y.descripcion.length <= 4000) || /<[a-z][^>]*>/i.test(y.descripcion)) f2.push('descripcion ' + y.descripcion.length);
    if (bytes(y.palabrasClave) > 100 || y.palabrasClave.split(',').some(k => k.trim().length <= 2 || EMPRESAS.test(k) || /^(tenerife|go)$/i.test(k.trim()))) f2.push('palabras clave');
    const t2 = [y.subtitulo, y.promocion, y.descripcion, y.palabrasClave].join('\n');
    PROHIBIDO.filter(re => re.test(t2)).forEach(re => f2.push('prohibido ' + re));
    if (!new RegExp('(^|[^\\d.])' + PLACES.length + '([^\\d]|$)').test(y.descripcion) || !new RegExp('(^|[^\\d.])' + LINES.length + '([^\\d]|$)').test(y.descripcion)) f2.push('cifras');
    if (y.descripcion === x.descripcion) f2.push('identica a la principal (entonces sobra)');
    ok(f2.length === 0, l + ' · variante ' + v + ': los mismos limites y reglas, y distinta de la principal', f2.join('; '));
  }
}
const man = JSON.parse(fs.readFileSync(path.join(RAIZ, 'manifest.webmanifest'), 'utf8'));
ok(man.name === 'Tenerife Go', 'manifest.webmanifest: name «Tenerife Go»');

console.log(mal ? '\n*** ' + mal + ' control(es) en rojo ***' : '\n  todo en verde');
process.exit(mal ? 1 : 0);
