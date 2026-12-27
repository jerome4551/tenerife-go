#!/usr/bin/env node
/* Banco de pruebas del buscador del asistente.
 *
 * Saca de index.html el bloque CHAT_CORE tal cual esta y lo hace correr con
 * los faq/<lang>.json de verdad. No copia el codigo: si manana alguien toca
 * chatNorm o chatMatchKB, esto prueba lo que haya, no lo que hubo.
 */
'use strict';
const fs = require('fs'), path = require('path');
const RAIZ = path.dirname(__dirname);
const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');

function trozo(a, b, nombre) {
  const i = html.indexOf(a), j = html.indexOf(b);
  if (i < 0 || j < 0 || j < i) { console.error('no encuentro ' + nombre); process.exit(1); }
  return html.slice(i, j + b.length);
}

// TG_FAQ entero, tal y como esta escrito en la pagina
const modulo = trozo('const TG_FAQ = (function () {', '})();\n\nTG_LUGARES_I18N.arrancar', 'TG_FAQ')
                 .replace(/\n\nTG_LUGARES_I18N\.arrancar$/, '');
const core   = trozo('/*CHAT_CORE_START*/', '/*CHAT_CORE_END*/', 'CHAT_CORE');

// fetch de mentira: lee el fichero del disco, que es lo que sirve GitHub Pages
global.fetch = function (url) {
  const f = path.join(RAIZ, url);
  return Promise.resolve(fs.existsSync(f)
    ? { ok: true, json: () => Promise.resolve(JSON.parse(fs.readFileSync(f, 'utf8'))) }
    : { ok: false, json: () => Promise.resolve(null) });
};
// LANGS de verdad: chatDetectCats busca las categorias por su nombre
// traducido y con un LANGS de mentira esto no probaria nada.
const acorn = require('./acorn_local');
function sacarConst(nombre) {
  let valor = null;
  html.replace(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g, (m, js) => {
    if (valor || js.indexOf(nombre) < 0) return m;
    let ast; try { ast = acorn.parse(js, { ecmaVersion: 'latest' }); } catch (e) { return m; }
    for (const n of ast.body) if (n.type === 'VariableDeclaration')
      for (const d of n.declarations)
        if (d.id.name === nombre) valor = eval('(' + js.slice(d.init.start, d.init.end) + ')');
    return m;
  });
  if (!valor) { console.error('no encuentro ' + nombre); process.exit(1); }
  return valor;
}
const LANGS = sacarConst('LANGS');
// el chino tradicional se arma igual que en la pagina: copia del simplificado
// y encima los ZHT_OVERRIDES. Con LANGS.zht = LANGS.zh esto probaria el
// simplificado y daria por bueno un tradicional que no existe.
LANGS.zht = Object.assign(JSON.parse(JSON.stringify(LANGS.zh)), sacarConst('ZHT_OVERRIDES'));
const ctx = { places: [], LANGS: LANGS, currentLang: 'es', chatPending: null, chatLastPoiId: null };
const vm = require('vm');
vm.createContext(ctx);
ctx.fetch = global.fetch;
vm.runInContext(modulo + '\n' + core + '\nthis.TG_FAQ=TG_FAQ;this.chatNorm=chatNorm;this.chatTokens=chatTokens;'
              + 'this.chatMatchKB=chatMatchKB;this.chatDetectCats=chatDetectCats;this.chatResolve=chatResolve;'
              + 'this.chatSinEsp=chatSinEsp;', ctx);

function partes(pregunta) {
  const qn = ctx.chatNorm(pregunta);
  const toks = ctx.chatTokens(qn), tokset = {};
  for (const t of toks) { tokset[t] = 1; for (const v of [t, t.replace(/es$/, ''), t.replace(/s$/, '')]) tokset[v] = 1; }
  return { qn: qn, padded: ' ' + qn + ' ', tokset: tokset };
}
function resolver(pregunta) {
  const p = partes(pregunta);
  return ctx.chatMatchKB(p.padded, p.tokset, p.qn);
}
function categorias(pregunta) {
  const p = partes(pregunta);
  return ctx.chatDetectCats(p.padded, p.tokset, ctx.chatSinEsp(p.qn));
}

/* Las preguntas que tienen respuesta escrita en el FAQ. Las playas no estan
   aqui a proposito: son una categoria del mapa y se prueban mas abajo. */
const CASOS = [
  // idioma, pregunta, un trozo que la respuesta tiene que contener
  ['de', 'Brauche ich eine Genehmigung für den Teide Gipfel?', 'Genehmigung'],
  ['zh', '泰德峰许可',                 '许可'],
  ['pl', 'autobusy na Teneryfie',      'TITSA'],
  ['pl', 'pozwolenie na szczyt',       'pozwolenie'],
  ['bg', 'разрешително за върха',      'разрешително'],
  ['bg', 'автобуси',                   'TITSA'],
  ['zht','登頂許可',                    '許可'],
  ['fr', 'permis pour le sommet',      'autorisation'],
  ['nl', 'vergunning voor de top',     'vergunning'],
  ['it', 'permesso per la vetta',      'autorizzazione'],
  ['en', 'do i need a permit for the peak', 'authorisation'],
  ['es', 'permiso teide',              'autorización'],
  /* La forma flexionada NO se busca a proposito. «gdzie rezerwuję pozwolenie»
     comparte dos palabras con la clave «gdzie zarezerwowac pozwolenie» pero no
     las tres, y la regla de la frase descolocada exige todas. Aflojarla a dos
     cualesquiera se probo: contestaba en aleman como se sube al Teide a pie a
     quien preguntaba «Was kann man hier machen», y en bulgaro el plan de tres
     dias a quien preguntaba «какво да видя наблизо». Se prefiere una respuesta
     de menos a una respuesta equivocada, asi que aqui se prueba lo que un
     polaco escribiria de verdad, que es la clave tal cual. */
  ['pl', 'rezerwacja teide',            'Tenerife ON'],
  ['zh', 'guagua是什么意思',            'guagua'],
  ['bg', 'колко е висок тейде',        '3715'],
  /* Lo que hasta el 12 de octubre de 2026 contestaba CHAT_KB, y en castellano
     en cualquier idioma: una pregunta por idioma, con un trozo que solo esta
     en la respuesta de ese idioma. Si alguna vuelve a caer en castellano o en
     otra entrada, canta. */
  ['de', 'Teide',                       'Genehmigung'],
  ['en', 'help',                        '112'],
  ['de', 'Hilfe',                       '112'],
  ['fr', 'au secours',                  '112'],
  ['zh', '救命',                         '112'],
  ['bg', 'помощ',                        '112'],
  ['pl', 'pomoc',                       '112'],
  ['it', 'Anaga',                       'Riserva della Biosfera'],
  ['nl', 'mag ik een drone vliegen',    'AESA'],
  ['zht','露營',                         'Cabildo'],
  ['fr', 'calima',                      'Sahara'],
  ['pl', 'guachinche',                  'winiarz'],
  ['bg', 'гофио',                        'брашно'],
  ['it', 'come funziona l app',         'Fai il tour'],
  ['de', 'funktioniert die app offline','Insel offline'],
  ['en', 'how do i install the app',    'Add to Home Screen'],
  ['zh', '怎么分享',                      '分享'],
  ['nl', 'wat zijn de waarschuwingen',  'waarschuwing'],
  ['pl', 'jak zmienic jezyk',           'Słuchaj'],
  ['fr', 'que faire s il pleut',        'Cueva del Viento'],
  ['es', 'teide',                       '3.715'],
  ['es', 'bus',                         'TITSA'],
  ['es', 'la gomera',                   'Los Cristianos'],
  ['es', 'ballena',                     'Barco Azul'],
  ['es', 'no funciona',                 'Recargar'],
  /* Lo nuevo de la app que el asistente no sabia (21 de octubre de 2026):
     el panel del cielo, borrar la cuenta, la privacidad, «Patrocinado», la
     frase de cada mañana y a quien pedir ayuda si se sufre violencia. Una
     pregunta por entrada, repartidas por los diez idiomas. */
  ['es', '¿qué se ve esta noche en el cielo?', 'Esta noche'],
  ['zh', '今晚能看到什么',                 '星图'],
  ['de', 'Sternschnuppen',                'Kalender'],
  ['it', 'eclissi',                       'ISO 12312-2'],
  ['bg', 'как да изтрия профила си',      'Изтрий акаунта'],
  ['bg', 'как да изтрия акаунта си',      'Изтрий акаунта'],
  ['en', 'delete my account',             'Yes, delete my account'],
  ['nl', 'privacy',                       'Privacy · AVG'],
  ['fr', 'que veut dire sponsorise',      'Sponsorisé'],
  ['pl', 'powiadomienia',                 'Włącz powiadomienia'],
  ['zht','通知',                           '開啟通知'],
  ['es', 'violencia de género',           '016'],
  ['en', 'domestic violence',             '016'],
  /* Los avisos de AEMET, desde el 21 de octubre de 2026 en el boton del mar:
     antes «avisos de AEMET» daba los avisos de seguridad de las fichas, y
     «Wetterwarnung» o «code oranje», nada. */
  ['es', 'avisos de AEMET',               'punto amarillo, naranja o rojo'],
  ['es', '¿dónde me baño hoy?',           'Báñese hoy aquí'],
  ['de', 'Wetterwarnung',                 'Heute hier baden'],
  ['nl', 'code oranje',                   'kustverschijnselen'],
  ['zh', '天气预警',                       '沿海风浪'],
  ['bg', 'жълт код',                      'Днес се къпете тук'],
  ['fr', 'calima',                        'poussière en suspension'],
  /* El rumano (el interruptor del rumano, 22-11-2026): una pregunta por cada tipo de las de arriba, como la escribiría
     alguien, con un trozo que solo está en la respuesta rumana. */
  ['ro', 'autobuze în Tenerife',          'TITSA'],
  ['ro', 'permis pentru vârf',            'autorizație'],
  ['ro', 'rezervare teide',               'Tenerife ON'],
  ['ro', 'cât de înalt este Teide',       '3.715'],
  ['ro', 'guachinche',                    'viticultorul'],
  ['ro', 'gofio',                         'făină'],
  ['ro', 'Anaga',                         'rezervație a biosferei'],
  ['ro', 'pot zbura cu o dronă',          'AESA'],
  ['ro', 'calima',                        'Sahara'],
  ['ro', 'cum schimb limba',              'Ascultați'],
  ['ro', 'cum îmi șterg contul',          'Ștergeți contul'],
  ['ro', 'notificări',                    'Activați notificările'],
  ['ro', 'confidențialitate',             'Confidențialitate · RGPD'],
  ['ro', 'violență domestică',            '016'],
  ['ro', 'avertizări AEMET',              'punct galben, portocaliu sau roșu'],
  ['ro', 'cod galben',                    'Faceți baie azi aici'],
  /* Los perros y el Teide (tei-16; nota 172, 27-12-2026): contestaba con los senderos y la nieve. Una por idioma, como se dice. */
  ['es', '¿puedo llevar a mi perro al Teide?',     'no se puede entrar con perros'],
  ['es', '¿se admiten perros en el Parque Nacional del Teide?', 'no se puede entrar con perros'],
  ['es', 'Teide con perro',               'no se puede entrar con perros'],
  ['es', 'parque nacional teide',         '3.715'],
  ['es', '¿puedo subir con mi perro en el teleférico?', 'El teleférico tampoco admite animales'],
  ['en', 'can I take my dog to Teide?',   'not even on a lead'],
  ['de', 'Darf mein Hund in den Teide-Nationalpark?', 'auch nicht an der Leine'],
  ['fr', 'chien au Teide',                'même en laisse'],
  ['it', 'cane al Teide',                 'nemmeno al guinzaglio'],
  ['nl', 'mag mijn hond mee naar de Teide', 'ook niet aangelijnd'],
  ['pl', 'pies na Teide',                 'nawet na smyczy'],
  ['zh', '可以带狗去泰德吗',               '牵绳也不行'],
  ['zht','可以帶狗去泰德嗎',               '牽繩也不行'],
  ['bg', 'куче на Тейде',                 'дори на повод'],
  ['ro', 'pot merge la Teide cu câinele', 'nici măcar în lesă'],
];

let malos = 0;
(async () => {
  for (const [lang, preg, esperado] of CASOS) {
    await ctx.TG_FAQ.cambiarA(lang);
    const r = resolver(preg);
    const txt = r ? r.item.answer : '';
    const ok = r && txt.indexOf(esperado) >= 0;
    if (!ok) malos++;
    console.log((ok ? '  ok  ' : ' FALLA') + ' [' + lang + '] ' + preg
      + (r ? '   → sc=' + r.sc + '  «' + txt.slice(0, 58).replace(/\n/g, ' ') + '…»'
           : '   → SIN RESPUESTA'));
  }
  /* Las playas no estan en el FAQ: son una categoria del mapa. Lo que hay
     que probar ahi no es que haya respuesta, sino que la categoria se
     detecte, que es lo que estaba roto fuera del castellano y el ingles. */
  console.log('');
  const CATS = [
    ['zh',  '海滩',            'playa'],
    ['zh',  '徒步路线',         'senderismo'],
    ['zht', '海灘',            'playa'],
    ['bg',  'плажове',         'playa'],
    ['bg',  'панорамни места', 'mirador'],
    ['de',  'Strände',         'playa'],
    ['de',  'Aussichtspunkte', 'mirador'],
    ['fr',  'plages',          'playa'],
    ['nl',  'stranden',        'playa'],
    ['it',  'spiagge',         'playa'],
    ['pl',  'plaże',           'playa'],
    ['ro',  'plaje',           'playa'],
    ['ro',  'puncte de belvedere', 'mirador'],
    ['es',  'playas',          'playa'],
    ['en',  'beaches',         'playa'],
  ];
  /* Una categoria se busca por su nombre en LANGS, asi que un idioma que la
     app todavia no tiene no puede pasar esta prueba por mucho que su
     faq/<lang>.json exista. Se salta diciendolo, no callando: el dia que ese
     idioma entre en LANGS la prueba se activa sola. */
  let saltadas = 0, mirados = 0;
  for (const [lang, preg, esperada] of CATS) {
    if (!ctx.LANGS[lang]) {
      saltadas++;
      console.log(' salta [' + lang + '] ' + preg + '   → ese idioma no esta en LANGS todavia');
      continue;
    }
    mirados++;
    await ctx.TG_FAQ.cambiarA(lang);
    ctx.currentLang = lang;
    const c = categorias(preg);
    const ok = c.keys.indexOf(esperada) >= 0;
    if (!ok) malos++;
    console.log((ok ? '  ok  ' : ' FALLA') + ' [' + lang + '] ' + preg
      + '   → ' + (c.keys.length ? c.keys.join(',') + '  «' + c.label + '»' : 'NINGUNA CATEGORIA'));
  }
  /* Con perro, solo donde dejan (nota 172): pedir otra cosa «con perro» es pedir «Con mascotas» (y con, esa otra cosa); el medico, el del
     perro. Y en los ocho idiomas que no sabian decirlo. */
  console.log('');
  const PERRO = [
    ['es', 'playas para perros', 'petfriendly', 'playa'], ['es', 'senderos con perro', 'petfriendly', 'senderismo'], ['es', 'restaurantes con perro', 'petfriendly', 'gastronomia'],
    ['es', 'playas y senderos con perro', 'petfriendly', 'playa'], ['es', 'perros', 'petfriendly', null], ['es', '¿puedo subir con mi perro en el teleférico?', 'petfriendly', null, 'tei-16'], ['en', 'are dogs allowed on the cable car', 'petfriendly', null, 'tei-16'], ['de', 'Hunde in der Seilbahn', 'petfriendly', null, 'tei-16'],
    ['es', 'senderos del Teide con perro', 'petfriendly', 'senderismo', 'tei-16'], ['it', 'cane in funivia', 'petfriendly', null, 'tei-16'], ['es', 'veterinario para mi perro', 'veterinario', null],
    ['es', 'urgencias para mi perro', 'veterinario', null], ['es', 'playas', 'playa', null], ['en', 'dog beach', 'petfriendly', 'playa'], ['en', 'hiking with my dog', 'petfriendly', 'senderismo'],
    ['de', 'Strände für Hunde', 'petfriendly', 'playa'], ['de', 'Wandern mit Hund', 'petfriendly', 'senderismo'], ['de', 'Hundestrand', 'petfriendly', null], ['fr', 'plage pour chiens', 'petfriendly', 'playa'],
    ['it', 'spiaggia per cani', 'petfriendly', 'playa'], ['nl', 'stranden voor honden', 'petfriendly', 'playa'], ['pl', 'plaże dla psów', 'petfriendly', 'playa'], ['zh', '可以带狗的海滩', 'petfriendly', 'playa'],
    ['zht', '可以帶狗的海灘', 'petfriendly', 'playa'], ['bg', 'плаж за кучета', 'petfriendly', 'playa'], ['ro', 'plaje pentru câini', 'petfriendly', 'playa'],
  ];
  for (const [lang, preg, esperada, con, kb] of PERRO) {
    await ctx.TG_FAQ.cambiarA(lang);
    ctx.currentLang = lang;
    const c = categorias(preg), r = kb ? ctx.chatResolve(preg, null) : null, ok = c.keys.join() === esperada && (c.con || null) === con && (!kb || (r.kb && r.kb.id) === kb);
    if (!ok) malos++;
    console.log((ok ? '  ok  ' : ' FALLA') + ' [' + lang + '] ' + preg + '   → ' + c.keys.join(',') + (c.con ? ' (' + c.con + ')' : '') + (kb ? ' · ' + (r.kb && r.kb.id) : ''));
  }
  mirados += PERRO.length;
  /* Lo accesible (nota 172), igual: pedir otra cosa «accesible» o «en silla de ruedas» es pedir «Accesible» (y con, esa otra cosa). Menos un servicio,
     y lo que es accesible en guagua o de precio. */
  console.log('');
  const RUEDAS = [
    ['es', 'playas accesibles', 'accesible', 'playa'], ['es', 'playa para silla de ruedas', 'accesible', 'playa'], ['es', 'senderos accesibles', 'accesible', 'senderismo'], ['es', 'miradores accesibles', 'accesible', 'mirador'],
    ['es', 'playas y senderos accesibles', 'accesible', 'playa'], ['es', 'museos accesibles', 'accesible', 'museo'], ['es', 'accesible', 'accesible', null], ['es', '¿se puede ir al Teide en silla de ruedas?', 'accesible', null],
    ['es', 'aparcamiento accesible', 'parking', null], ['es', 'farmacia accesible', 'farmacia', null], ['es', 'playas accesibles en guagua', 'playa', null], ['es', 'restaurantes a precios accesibles', 'gastronomia', null],
    ['es', 'playas accesibles en coche para silla de ruedas', 'accesible', 'playa'], ['en', 'wheelchair accessible beaches', 'accesible', 'playa'], ['en', 'accessible trails', 'accesible', 'senderismo'],
    ['en', 'beaches accessible by bus', 'playa', null], ['fr', 'plage fauteuil roulant', 'accesible', 'playa'], ['fr', 'plages accessibles', 'accesible', 'playa'], ['de', 'Strand Rollstuhl', 'accesible', 'playa'],
    ['de', 'barrierefreie Strände', 'accesible', 'playa'], ['it', 'spiaggia sedia a rotelle', 'accesible', 'playa'], ['it', 'ristoranti a prezzi accessibili', 'gastronomia', null], ['nl', 'strand rolstoel', 'accesible', 'playa'],
    ['pl', 'plaże dla niepełnosprawnych', 'accesible', 'playa'], ['zh', '轮椅海滩', 'accesible', 'playa'], ['zht', '輪椅海灘', 'accesible', 'playa'], ['bg', 'плаж инвалидна количка', 'accesible', 'playa'], ['bg', 'достъпни плажове', 'accesible', 'playa'], ['bg', 'ресторанти на достъпни цени', 'gastronomia', null], ['ro', 'plajă scaun cu rotile', 'accesible', 'playa'],
  ];
  for (const [lang, preg, esperada, con] of RUEDAS) {
    await ctx.TG_FAQ.cambiarA(lang);
    ctx.currentLang = lang;
    const c = categorias(preg), ok = c.keys.join() === esperada && (c.con || null) === con;
    if (!ok) malos++;
    console.log((ok ? '  ok  ' : ' FALLA') + ' [' + lang + '] ' + preg + '   → ' + c.keys.join(',') + (c.con ? ' (' + c.con + ')' : ''));
  }
  mirados += RUEDAS.length;
  /* Las zonas en el idioma de cada uno. La bienvenida de cada idioma invita a
     pedir «plages dans le nord»; hasta el 12 de octubre de 2026 el norte solo
     se entendia en castellano e ingles y el resto recibia la isla entera.
     Y «où est…» no puede leerse como «el este». */
  console.log('');
  const ZONAS = [
    ['fr', 'plages dans le nord', 'norte'], ['fr', "plages à l'est", 'este'], ['fr', 'où est la plage', null], ['fr', 'est', 'este', { type: 'what' }],
    ['de', 'Strände im Süden', 'sur'], ['it', 'spiagge al sud', 'sur'], ['nl', 'stranden in het westen', 'oeste'],
    ['pl', 'plaże na północy', 'norte'], ['bg', 'плажове на север', 'norte'], ['zh', '北部的海滩', 'norte'],
    ['zht', '東部的海灘', 'este'], ['es', 'playas en el norte', 'norte'], ['en', 'beaches in the south', 'sur'],
    /* en rumano «este» es el verbo («es»); el este es «est» */
    ['ro', 'plaje în nord', 'norte'], ['ro', 'plaje în est', 'este'], ['ro', 'unde este plaja', null],
  ];
  for (const [lang, preg, esperada, pendiente] of ZONAS) {
    await ctx.TG_FAQ.cambiarA(lang);
    ctx.currentLang = lang;
    /* «est» a secas solo tiene sentido como respuesta a «¿qué zona?» */
    ctx.chatPending = pendiente || null;
    const z = (ctx.chatResolve(preg, null) || {}).zone || null;
    ctx.chatPending = null;
    const ok = z === esperada;
    if (!ok) malos++;
    console.log((ok ? '  ok  ' : ' FALLA') + ' [' + lang + '] ' + preg + '   → zona ' + (z || 'ninguna'));
  }
  mirados += ZONAS.length;
  /* «Ordena mis favoritos por distancia» (12/10/2026): exc-03 lo prometia y
     el asistente no sabia hacerlo. Tiene que entenderse en cada idioma, con
     el rotulo del boton que lo lleva (app-23) y como lo escribiria cualquiera;
     y «favoritos» a secas tiene que seguir diciendo como se guardan. */
  console.log('');
  const FAVS = [
    ['es', 'ordena mis favoritos por distancia', 'favOrdenGeo'], ['es', 'mis favoritos cerca de mí', 'favOrdenGeo'],
    ['es', 'en qué orden visito mis favoritos', 'favOrdenGeo'], ['en', 'sort my favourites by distance', 'favOrdenGeo'],
    ['en', 'favorites route', 'favOrdenGeo'], ['fr', 'trie mes favoris par distance', 'favOrdenGeo'],
    ['de', 'Sortiere meine Favoriten nach Entfernung', 'favOrdenGeo'], ['it', 'ordina i miei preferiti per distanza', 'favOrdenGeo'],
    ['nl', 'sorteer mijn favorieten op afstand', 'favOrdenGeo'], ['zh', '按距离排列我的收藏', 'favOrdenGeo'],
    ['zht', '按距離排列我的收藏', 'favOrdenGeo'], ['bg', 'Подреди любимите ми по разстояние', 'favOrdenGeo'],
    ['pl', 'Posortuj moje ulubione według odległości', 'favOrdenGeo'], ['ro', 'Ordonează-mi favoritele după distanță', 'favOrdenGeo'],
    ['es', 'favoritos', 'kb'], ['es', 'cómo guardo favoritos', 'kb'], ['de', 'Favoriten', 'kb'], ['pl', 'ulubione', 'kb'], ['ro', 'favorite', 'kb'],
  ];
  for (const [lang, preg, esperada] of FAVS) {
    await ctx.TG_FAQ.cambiarA(lang);
    ctx.currentLang = lang;
    const k = (ctx.chatResolve(preg, null) || {}).kind;
    const ok = k === esperada;
    if (!ok) malos++;
    console.log((ok ? '  ok  ' : ' FALLA') + ' [' + lang + '] ' + preg + '   → ' + k);
  }
  mirados += FAVS.length;
  /* «ayuda» a secas (12/10/2026): puede ser una emergencia o la ayuda de la
     app, y se propone para elegir. Solo lo escrito entero; «pedir ayuda» y
     «ayuda con la app» siguen yendo a su respuesta, y las palabras de
     emergencia no se tocan. */
  console.log('');
  const AYUDA = [
    ['es', 'ayuda', 'elegirAyuda'], ['es', '¡Ayuda!', 'elegirAyuda'], ['es', 'necesito ayuda', 'elegirAyuda'],
    ['en', 'help', 'elegirAyuda'], ['en', 'Help me!', 'elegirAyuda'], ['fr', 'aide', 'elegirAyuda'],
    ['de', 'Hilfe', 'elegirAyuda'], ['it', 'aiuto', 'elegirAyuda'], ['nl', 'hulp', 'elegirAyuda'],
    ['zh', '帮助', 'elegirAyuda'], ['zht', '幫助', 'elegirAyuda'], ['bg', 'помощ', 'elegirAyuda'], ['pl', 'pomoc', 'elegirAyuda'],
    ['ro', 'ajutor', 'elegirAyuda'], ['ro', 'Ajutor!', 'elegirAyuda'], ['ro', 'urgență', 'kb'],
    ['es', 'pedir ayuda', 'kb'], ['es', 'ayuda con la app', 'kb'], ['es', 'emergencia', 'kb'], ['fr', 'au secours', 'kb'],
    ['zh', '救命', 'kb'], ['en', 'sos', 'kb'],
  ];
  for (const [lang, preg, esperada] of AYUDA) {
    await ctx.TG_FAQ.cambiarA(lang);
    ctx.currentLang = lang;
    const k = (ctx.chatResolve(preg, null) || {}).kind;
    const ok = k === esperada;
    if (!ok) malos++;
    console.log((ok ? '  ok  ' : ' FALLA') + ' [' + lang + '] ' + preg + '   → ' + k);
  }
  mirados += AYUDA.length;
  /* Saludos y gracias en los once idiomas (17/11/2026). La sesion del rumano
     vio, al traducir el asistente, que «Dzień dobry» y «Dziękuję» daban el «no
     tengo respuesta»; tambien el bulgaro, el chino, «buenos días» o «Guten
     Tag». Lo que pregunta algo mas no es un saludo y sigue su camino.
     «cześć» (hola) y «część» (parte) son lo mismo sin tildes, y en rumano
     «bună» es «hola» y «buena»: solos saludan, con otra palabra no ('no':
     ni saludo ni gracias). Los casos del rumano iban con el castellano
     mientras el rumano no se encendia; desde el interruptor (22-11-2026), en
     rumano, con su faq/ro.json. */
  console.log('');
  const CORTESIA = [
    ['es', 'hola', 'greet'], ['es', 'buenos días', 'greet'], ['es', 'hola Jérôme', 'greet'], ['es', 'muchas gracias', 'thanks'],
    ['en', 'good morning', 'greet'], ['en', 'thank you', 'thanks'], ['fr', 'bonsoir', 'greet'], ['fr', 'salut', 'greet'],
    ['fr', 'merci beaucoup', 'thanks'], ['de', 'Guten Tag', 'greet'], ['de', 'vielen Dank', 'thanks'], ['de', 'Dankeschön', 'thanks'],
    ['it', 'buongiorno', 'greet'], ['it', 'grazie mille', 'thanks'], ['nl', 'goedemorgen', 'greet'], ['nl', 'dank u wel', 'thanks'],
    ['pl', 'Dzień dobry', 'greet'], ['pl', 'Cześć!', 'greet'], ['pl', 'Dziękuję bardzo', 'thanks'], ['pl', 'Dzięki', 'thanks'],
    ['bg', 'Здравейте', 'greet'], ['bg', 'Добър ден', 'greet'], ['bg', 'Благодаря ви', 'thanks'], ['bg', 'Мерси', 'thanks'],
    ['zh', '你好', 'greet'], ['zh', '您好！', 'greet'], ['zh', '谢谢', 'thanks'], ['zht', '你好', 'greet'], ['zht', '謝謝您', 'thanks'],
    ['zh', '你好，我想去海滩', 'cat'], ['pl', 'Dzień dobry, gdzie jest plaża', 'cat'], ['es', 'hola, ¿qué playas hay en el norte?', 'cat'],
    ['pl', 'północna część', 'no'], ['pl', 'część wyspy', 'no'], ['pl', 'najlepsza część', 'no'],
    ['ro', 'Bună!', 'greet'], ['ro', 'Bună ziua', 'greet'], ['ro', 'Bună dimineața', 'greet'], ['ro', 'Salut', 'greet'],
    ['ro', 'Mulțumesc', 'thanks'], ['ro', 'Vă mulțumesc', 'thanks'], ['ro', 'Mersi', 'thanks'], ['ro', 'plajă bună', 'no'],
    ['ro', 'Bună ziua, unde este plaja', 'cat'],
  ];
  for (const [lang, preg, esperada] of CORTESIA) {
    await ctx.TG_FAQ.cambiarA(lang);
    ctx.currentLang = lang;
    const k = (ctx.chatResolve(preg, null) || {}).kind;
    const ok = esperada === 'no' ? (k !== 'greet' && k !== 'thanks') : k === esperada;
    if (!ok) malos++;
    console.log((ok ? '  ok  ' : ' FALLA') + ' [' + lang + '] ' + preg + '   → ' + k);
  }
  mirados += CORTESIA.length;
  /* Las categorías en singular (17/11/2026). En castellano e inglés «farmacia», «faro» o «mirador» sacan la
     lista, porque CHAT_CATS trae el singular y el plural; en los otros idiomas solo estaba el rótulo del menú, que
     va en plural, y «stacja paliw», «Tierarzt» o «belvédère» se quedaban sin respuesta (lo vio la sesión del
     rumano en polaco). Van en faq/fuente/intenciones/<idioma>.json las que no tenían ninguna respuesta y no están
     en una clave de la base: «Apotheke» ya lleva a su respuesta, y «Leuchtturm» está en «leuchtturm teno», que tiene
     la suya. «plage», «Strand», «spiaggia», «strand» y «plaża» se dejaron fuera por lo mismo, y con eso «plage de Las
     Teresitas» daba la respuesta general de las playas y nunca Las Teresitas (61 de las 70 playas, en los cinco), y
     «plage de Benijo», ni una palabra de que está cerrada: entran el 25/12/2026, y la respuesta de siempre sigue
     saliendo encima de la lista. «plaża» y «plaza» son lo mismo sin tildes: la «plaza» de «Plaza de España» no es una
     playa ('no': ni la categoría). */
  console.log('');
  const SINGULAR = [
    ['fr', 'plage', 'playa'], ['fr', 'plage de Las Teresitas', 'playa'], ['de', 'Strand', 'playa'], ['de', 'Strand Las Teresitas', 'playa'],
    ['de', 'an den Stränden im Süden', 'playa'], ['it', 'spiaggia', 'playa'], ['it', 'spiaggia di Las Teresitas', 'playa'],
    ['nl', 'strand', 'playa'], ['nl', 'strand Las Teresitas', 'playa'], ['pl', 'plaża', 'playa'], ['pl', 'plaża Las Teresitas', 'playa'],
    ['pl', 'na plaży Las Teresitas', 'playa'], ['pl', 'Plaza de España', 'no'], ['pl', 'gdzie jest Plaza del Charco', 'no'],
    ['bg', 'плажа', 'playa'], ['bg', 'плажът Las Teresitas', 'playa'], ['es', 'Plaza de España', 'no'],
    ['fr', 'ville', 'ciudad'], ['fr', 'commune', 'municipio'], ['fr', 'vétérinaire', 'veterinario'],
    ['fr', 'port commercial', 'puerto_comercial'], ['fr', 'port de plaisance', 'puerto_ocio'], ['fr', 'belvédère', 'mirador'],
    ['fr', 'point de vue', 'mirador'], ['fr', 'office de tourisme', 'oficina_turismo'], ['fr', 'office du tourisme', 'oficina_turismo'],
    ['de', 'Parkhaus', 'parking'], ['de', 'Stadt', 'ciudad'], ['de', 'Ortschaft', 'municipio'], ['de', 'Dorf', 'municipio'],
    ['de', 'Gemeinde', 'municipio'], ['de', 'Tierarzt', 'veterinario'], ['de', 'Jachthafen', 'puerto_ocio'],
    ['de', 'Yachthafen', 'puerto_ocio'], ['de', 'Hafen', 'puerto_ocio'], ['de', 'Aussichtspunkt', 'mirador'],
    ['de', 'Wochenmarkt', 'mercadillo'], ['de', 'Touristinformation', 'oficina_turismo'],
    ['de', 'Touristeninformation', 'oficina_turismo'], ['de', 'Campingplatz', 'camping'], ['it', 'comune', 'municipio'],
    ['it', 'porto commerciale', 'puerto_comercial'], ['it', 'porto turistico', 'puerto_ocio'], ['it', 'punto panoramico', 'mirador'],
    ['it', 'belvedere', 'mirador'], ['it', 'ufficio turistico', 'oficina_turismo'], ['nl', 'parkeergarage', 'parking'],
    ['nl', 'naaktstrand', 'nudista'], ['nl', 'berg', 'montana'], ['nl', 'stad', 'ciudad'], ['nl', 'gemeente', 'municipio'],
    ['nl', 'dorp', 'municipio'], ['nl', 'dierenarts', 'veterinario'], ['nl', 'benzinestation', 'gasolinera'],
    ['nl', 'handelshaven', 'puerto_comercial'], ['nl', 'jachthaven', 'puerto_ocio'], ['nl', 'haven', 'puerto_ocio'],
    ['nl', 'uitkijkpunt', 'mirador'], ['nl', 'vvv-kantoor', 'oficina_turismo'], ['nl', 'toeristenbureau', 'oficina_turismo'],
    ['pl', 'góra', 'montana'], ['pl', 'gmina', 'municipio'], ['pl', 'wieś', 'municipio'], ['pl', 'wioska', 'municipio'],
    ['pl', 'przychodnia', 'csalud'], ['pl', 'weterynarz', 'veterinario'], ['pl', 'stacja paliw', 'gasolinera'],
    ['pl', 'latarnia morska', 'faros'], ['pl', 'port handlowy', 'puerto_comercial'], ['pl', 'port jachtowy', 'puerto_ocio'],
    ['pl', 'punkt widokowy', 'mirador'], ['pl', 'targowisko', 'mercadillo'], ['pl', 'informacja turystyczna', 'oficina_turismo'],
    ['pl', 'pole namiotowe', 'camping'], ['pl', 'kamera na żywo', 'webcam'], ['bg', 'град', 'ciudad'], ['bg', 'община', 'municipio'],
    ['bg', 'ветеринар', 'veterinario'], ['bg', 'търговско пристанище', 'puerto_comercial'], ['bg', 'яхтено пристанище', 'puerto_ocio'],
    ['bg', 'панорамно място', 'mirador'], ['bg', 'туристически офис', 'oficina_turismo'],
    ['ro', 'munte', 'montana'], ['ro', 'oraș', 'ciudad'], ['ro', 'sat', 'municipio'], ['ro', 'municipiu', 'municipio'],
    ['ro', 'veterinar', 'veterinario'], ['ro', 'benzinărie', 'gasolinera'], ['ro', 'far', 'faros'], ['ro', 'port comercial', 'puerto_comercial'],
    ['ro', 'port de agrement', 'puerto_ocio'], ['ro', 'punct de belvedere', 'mirador'], ['ro', 'târg', 'mercadillo'],
    ['ro', 'centru de informare turistică', 'oficina_turismo'], ['ro', 'cameră web', 'webcam'], ['ro', 'plajă de nudiști', 'nudista'],
  ];
  for (const [lang, preg, esperada] of SINGULAR) {
    await ctx.TG_FAQ.cambiarA(lang);
    ctx.currentLang = lang;
    const r = ctx.chatResolve(preg, null) || {}, ks = (r.cats && r.cats.keys) || [];
    const ok = esperada === 'no' ? ks.indexOf('playa') < 0 : r.kind === 'cat' && ks.indexOf(esperada) >= 0;
    if (!ok) malos++;
    console.log((ok ? '  ok  ' : ' FALLA') + ' [' + lang + '] ' + preg + '   → ' + r.kind + (ks.length ? ' ' + ks.join(',') : ''));
  }
  mirados += SINGULAR.length;
  /* Cuatro preguntas que no llegaban a su respuesta (17/11/2026; las vio la sesión del rumano en castellano, y
     pasaba lo mismo en los demás idiomas): «ten+», porque chatNorm se comía el «+» y quedaba «ten» a secas;
     «IVA», que solo estaba como «iva en canarias»; «papeles», y «guanche» en singular. */
  console.log('');
  const CLAVES = [
    ['es', 'ten+', 'mov-04'], ['es', 'tarjeta ten+', 'mov-04'], ['es', 'ten más', 'mov-04'], ['en', 'ten+ card', 'mov-04'],
    ['de', 'Ten+ Karte', 'mov-04'], ['fr', 'carte ten+', 'mov-04'], ['it', 'tessera ten+', 'mov-04'], ['nl', 'ten+ kaart', 'mov-04'],
    ['pl', 'karta ten+', 'mov-04'], ['bg', 'карта ten+', 'mov-04'], ['zh', 'ten+卡', 'mov-04'], ['zht', 'ten+ 卡', 'mov-04'],
    ['es', 'IVA', 'pra-12'], ['es', '¿Hay IVA en Canarias?', 'pra-12'], ['en', 'VAT', 'pra-12'], ['fr', 'TVA', 'pra-12'],
    ['de', 'MwSt', 'pra-12'], ['de', 'Mehrwertsteuer', 'pra-12'], ['it', 'IVA', 'pra-12'], ['nl', 'btw', 'pra-12'],
    ['pl', 'VAT', 'pra-12'], ['bg', 'ДДС', 'pra-12'],
    ['es', '¿Qué papeles necesito?', 'pra-04'], ['es', '¿Qué documentos necesito?', 'pra-04'], ['en', 'what papers do I need', 'pra-04'],
    ['fr', 'quels papiers faut-il', 'pra-04'], ['de', 'welche Papiere brauche ich', 'pra-04'], ['nl', 'welke papieren heb ik nodig', 'pra-04'],
    ['es', 'guanche', 'cul-09'], ['en', 'guanche', 'cul-09'], ['fr', 'guanche', 'cul-09'], ['de', 'Guanche', 'cul-09'],
    ['nl', 'guanche', 'cul-09'], ['zh', '古安切人', 'cul-09'], ['zht', '古安切人', 'cul-09'],
    ['ro', 'card ten+', 'mov-04'], ['ro', 'TVA', 'pra-12'], ['ro', 'ce acte îmi trebuie', 'pra-04'], ['ro', 'guanșii', 'cul-09'],
  ];
  for (const [lang, preg, esperada] of CLAVES) {
    await ctx.TG_FAQ.cambiarA(lang);
    ctx.currentLang = lang;
    const r = ctx.chatResolve(preg, null) || {}, id = r.item && r.item.id;
    const ok = r.kind === 'kb' && id === esperada;
    if (!ok) malos++;
    console.log((ok ? '  ok  ' : ' FALLA') + ' [' + lang + '] ' + preg + '   → ' + r.kind + (id ? ' ' + id : ''));
  }
  /* y «ten» sin «+» sigue siendo diez: «top ten beaches» son las playas */
  await ctx.TG_FAQ.cambiarA('en');
  ctx.currentLang = 'en';
  { const r = ctx.chatResolve('top ten beaches', null) || {}, ok = r.kind === 'cat' && r.cats && r.cats.keys.indexOf('playa') >= 0;
    if (!ok) malos++;
    console.log((ok ? '  ok  ' : ' FALLA') + ' [en] top ten beaches   → ' + r.kind); }
  mirados += CLAVES.length + 1;
  /* LA NIEVE, EL HIELO Y LAS CARRETERAS DEL TEIDE (18/11/2026, lo vio la sesion del rumano). Con el Teide en la
     pregunta, la nieve o la carretera cortada se iban a pla-13 («¿Qué tengo que saber del Teide?»), en los diez
     idiomas: pla-13 suma «teide» y, si esta, «el teide» («le teide», «de teide»…), y tei-11 solo su palabra; y
     cuando empatan gana pla-13, que va antes por prioridad. tei-11 tiene ahora sus claves con el Teide. Lo que no
     es nieve ni carretera cortada («la mejor carretera al Teide») sigue en pla-13. Y «ice», «glace», «Eis» e
     «ijs», que tambien son el helado, ya no son claves de tei-11: «Wo gibt es Eis?» daba la nieve del Teide. */
  const NIEVE = [
    ['es', '¿Hay nieve en el Teide?'], ['es', '¿Nieva en el Teide?'], ['es', '¿Está cortada la carretera del Teide?'],
    ['en', 'Is there snow on the Teide?'], ['en', 'Is the road to the Teide closed?'],
    ['fr', 'Y a-t-il de la neige sur le Teide ?'], ['fr', 'La route du Teide est-elle fermée ?'],
    ['de', 'Liegt Schnee auf dem Teide?'], ['de', 'Ist die Straße zum Teide gesperrt?'],
    ['it', 'C’è neve sul Teide?'], ['it', 'Le strade per il Teide sono chiuse?'],
    ['nl', 'Ligt er sneeuw op de Teide?'], ['nl', 'Is de weg naar de Teide afgesloten?'],
    ['pl', 'Czy na Teide pada śnieg?'], ['pl', 'Czy droga na Teide jest zamknięta?'],
    ['bg', 'Има ли сняг на Тейде?'], ['bg', 'Затворен ли е пътят за Тейде?'],
    ['zh', '泰德峰有雪吗？'], ['zh', '泰德峰的路封了吗？'], ['zht', '泰德峰有雪嗎？'], ['zht', '泰德峰的路封了嗎？'],
    ['ro', 'Este zăpadă pe Teide?'], ['ro', 'Este închis drumul spre Teide?'],
  ];
  for (const [lang, preg] of NIEVE) {
    await ctx.TG_FAQ.cambiarA(lang);
    ctx.currentLang = lang;
    const r = ctx.chatResolve(preg, null) || {}, id = r.item && r.item.id;
    const ok = r.kind === 'kb' && id === 'tei-11';
    if (!ok) malos++;
    console.log((ok ? '  ok  ' : ' FALLA') + ' [' + lang + '] ' + preg + '   → ' + r.kind + (id ? ' ' + id : ''));
  }
  const NO_NIEVE = [
    ['es', '¿Cuál es la mejor carretera al Teide?'], ['en', 'Which road to Teide is best?'],
    ['en', 'Where can I get ice cream?'], ['fr', 'meilleure glace à Tenerife'], ['de', 'Wo gibt es Eis?'], ['nl', 'lekker ijs'],
    /* en rumano el helado es «înghețată», y la carretera helada, «drum înghețat»: casi la misma palabra */
    ['ro', 'Care este cel mai bun drum spre Teide?'], ['ro', 'unde găsesc înghețată?'],
  ];
  for (const [lang, preg] of NO_NIEVE) {
    await ctx.TG_FAQ.cambiarA(lang);
    ctx.currentLang = lang;
    const r = ctx.chatResolve(preg, null) || {}, id = r.item && r.item.id;
    const ok = id !== 'tei-11';
    if (!ok) malos++;
    console.log((ok ? '  ok  ' : ' FALLA') + ' [' + lang + '] ' + preg + '   → ' + r.kind + (id ? ' ' + id : '') + ' (no tei-11)');
  }
  /* Y el Teide con hielo o nieve, en tei-01, tei-06 y pla-13 y en cada idioma: o las tres empiezan por el mismo aviso, con su fecha, que es
     el de las fichas (nota 48), o ninguna, y las tres acaban con la regla de siempre, sin fecha. Lo pone y lo quita tools/teide_hielo.js. */
  const IDIOMAS_TEIDE = ['es', 'en', 'fr', 'de', 'it', 'nl', 'pl', 'bg', 'zh', 'zht', 'ro'];
  const nombra = x => /PNT 07/.test(x) && /Tenerife ON/.test(x);
  for (const lang of IDIOMAS_TEIDE) {
    await ctx.TG_FAQ.cambiarA(lang);
    const a1 = ctx.chatEntradaPorId('tei-01').answer, a6 = ctx.chatEntradaPorId('tei-06').answer;
    const g = ctx.chatEntradaPorId('pla-13').answer, tres = [a1, a6, g];
    let n = 0; while (tres.every(x => x.length > n && x[n] === a1[n])) n++;
    let c = 0; while (tres.every(x => x.length > c && x[x.length - 1 - c] === a1[a1.length - 1 - c])) c++;
    const aviso = a1.slice(0, n), regla = a1.slice(a1.length - c), hay = tres.some(x => x.indexOf('⚠️') === 0);
    const bien = hay ? aviso.indexOf('⚠️') === 0 && nombra(aviso) && /20\d\d/.test(aviso) && !nombra(regla)
      : nombra(regla) && regla.match(/Tenerife ON/g).length > 1 && !/20\d\d/.test(regla);
    if (!bien) malos++;
    console.log((bien ? '  ok  ' : ' FALLA') + ' [' + lang + '] tei-01, tei-06 y pla-13 ' + (hay ? 'empiezan por el aviso del hielo: ' + aviso : 'acaban con la regla del hielo: ' + regla).slice(0, 90) + '…');
    const ficha = lang === 'es' ? ((html.split('id:"montana-blanca"')[1] || '').match(/desc:\{ es:"([^"]*)"/) || [])[1]
      : JSON.parse(fs.readFileSync(path.join(RAIZ, 'idiomas', lang + '.json'), 'utf8'))['montana-blanca'].desc;
    const ok = hay ? ficha.indexOf(aviso.trim()) === 0 : ficha.indexOf('⚠️') !== 0;
    if (!ok) malos++;
    console.log((ok ? '  ok  ' : ' FALLA') + ' [' + lang + '] y la ficha de Montaña Blanca ' + (hay ? 'lleva ese mismo aviso' : 'no lleva aviso'));
    /* Y lo de detras no dice lo contrario (25/12/2026, nota 158): tei-06, «¿Se puede subir andando?», avisaba de que solo
       pueden ir personas expertas, con crampones y piolet, y seguia con «🥾 Sí» y por donde se sube. Dice con que condiciones,
       y manda al teleferico a quien no pueda; vale con el aviso y sin el. */
    const detras = hay ? a6.slice(n) : a6, ok6 = !/^\W*(?:S[íì]|Yes|Oui|Ja|Tak|Да|Da|可以)(?!\p{L})/u.test(detras) && /volcanoteide\.com/.test(detras);
    if (!ok6) malos++;
    console.log((ok6 ? '  ok  ' : ' FALLA') + ' [' + lang + '] tei-06, detras del aviso: ' + detras.slice(0, 60) + '…');
  }
  mirados += NIEVE.length + NO_NIEVE.length + 3 * IDIOMAS_TEIDE.length;
  console.log('\n' + malos + ' fallos de ' + (CASOS.length + mirados)
    + (saltadas ? '   (' + saltadas + ' saltada(s) por idioma que la app no tiene)' : ''));
  process.exit(malos ? 1 : 0);
})();
