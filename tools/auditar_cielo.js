#!/usr/bin/env node
/* auditar_cielo.js — el panel «Cielo de Tenerife» (17 de octubre de 2026).
 *
 *     python3 -m http.server 8766 &        (desde la raiz, como auditar.sh)
 *     node tools/auditar_cielo.js 8766 [--fuentes=/tmp/fuentes-cielo]
 *     node tools/auditar_cielo.js                  solo lo que no necesita navegador
 *     node tools/auditar_cielo.js 8766 --solo=6,8  solo esas partes del navegador
 *
 * POR QUE EXISTE. El panel no se carga al arrancar la app: modulos/cielo.js,
 * el motor (vendor/astronomy.browser.min.js) y el catalogo (datos/cielo.json)
 * se piden la primera vez que alguien lo abre. Ninguno de los controles que
 * recorren la app lo abre por su cuenta, y lo que ensena no esta escrito en
 * ningun sitio donde se pueda cotejar a ojo: el eclipse, la hora del maximo
 * de las Geminidas o la noche sin Luna se CALCULAN en el movil. Un calculo
 * mal hecho no da error: da una hora que parece buena. Por eso los calculos
 * se cotejan aqui con lo que publican el IMCCE, la IMO y otros.
 *
 * QUE MIRA
 *   1. el catalogo: el que sale de sus fuentes con commit fijado
 *      (tools/cielo_construir.js --comprobar, si estan bajadas con
 *      tools/cielo_fuentes.sh); si no, que dice venir de esos commits.
 *   2. el observatorio: la misma coordenada en el modulo, en el catalogo, en
 *      tools/cielo_construir.js y en la ficha «observatorio» de places[].
 *   3. los textos: cada fila de CIELO_UI, de las ocho del armazon (UI_TX) y de
 *      las tablas de nombres, con los once idiomas, los mismos {marcadores}
 *      en cada forma de plural, tres formas en polaco y en rumano y una en chino, y el
 *      alfabeto de cada idioma. Que exista cada fila que pide el codigo, y
 *      que no sobre ninguna. Que el catalogo tenga nombre para lo que ensena.
 *   4. la carga perezosa: lo que pide el cargador existe, no va en una
 *      etiqueta de arranque, el motor no usa eval (la CSP no lo deja) y la
 *      nubosidad se pide a un sitio que la CSP permite. El precache y el
 *      «sin red» del service worker los mira tools/auditar_sw.js (9c).
 *   5. los niveles: lo que cualquier guia dice que se ve a simple vista, con
 *      prismaticos o con telescopio, sale asi; y 47 Tucanae, que el PDF de
 *      partida daba como visible, no sale: desde Tenerife no asoma nunca.
 *   6. los calculos, con el motor de la app y en el navegador, contra fuentes
 *      de fuera (cada una con su pagina, abajo).
 *   7. las cinco pestanas en los once idiomas y en dos moviles: sin
 *      undefined, NaN ni {marcadores} sin rellenar, sin nada que se salga
 *      del panel, sin filas que falten (tx() devuelve '' sin avisar) y sin
 *      errores de pagina. Los filtros del calendario y del catalogo, la luz
 *      roja, la carta del cielo y el cambio de idioma con el panel abierto.
 *      Y que cada ficha del catalogo diga lo que dice datos/cielo.json: una
 *      cifra equivocada no es un texto roto, es un texto perfecto.
 *   8. sin conexion de verdad: con un servidor propio que se apaga despues de
 *      que el service worker haya instalado la app, el panel tiene que abrir.
 *   9. «Apunta al cielo» y la ficha (20 de octubre de 2026): la declinacion
 *      magnetica del WMM2025 contra la tabla de prueba de la NOAA y contra
 *      el calculo de tools/cielo_wmm.js; los sensores, simulados (la
 *      orientacion que la API DeviceOrientation daria apuntando a Jupiter),
 *      tienen que nombrar a Jupiter en el circulo; la busqueda, la flecha y
 *      el «ahi esta»; la camara falsa de Chromium detras del cielo; la ficha
 *      de cada clase de astro en los once idiomas sin texto roto, con cada
 *      cifra calculada aqui aparte (temperatura de Ballesteros, luminosidad,
 *      distancia, lunas de Jupiter); y Wikipedia, con una respuesta falsa:
 *      el resumen en el idioma del lector por los enlaces entre idiomas, la
 *      licencia y nada que no venga de la API; sin articulo en su idioma, lo
 *      dice en su idioma y nada en ingles; sin red, no dice nada.
 *  10. lo que piden las reseñas de las apps del cielo (21 de octubre de
 *      2026, APPS-DEL-CIELO-COMPETENCIA.md): los retrogrados contra dos
 *      tablas publicadas; las fases contra el motor y contra el eclipse de
 *      Luna del IMCCE; las horas dorada y azul con el Sol a 6, −4 y −6
 *      grados, calculado aparte; el indice de la noche recalculado aparte
 *      en tres noches; el .ics (RFC 5545: CRLF, 75 octetos, UTC, VALARM),
 *      sin sitio: Izaña es la referencia del calculo y no el destino de la
 *      cita, en todos los tipos de evento y en los once idiomas (nota 158);
 *      los avisos puestos, ensenados y quitados; la fecha libre; el
 *      recorrido; las capturas (PNG, y la descarga de verdad); la guia; la
 *      precision de iOS en el chip; la comprobacion de la brujula con los
 *      sensores simulados 10 grados desviados (y que la corrige); y que la
 *      Luna llena aclara el cielo mas que la nueva (lunaLuz iba al reves).
 *  11. la Estacion Espacial y los satelites brillantes (21 de octubre de
 *      2026): el motor SGP4 (vendor/satellite.js) contra los 33 casos de
 *      verificacion oficiales (tools/sgp4_verificacion.json), y byte a byte
 *      contra sus fuentes si estan bajadas (tools/satelites_fuentes.sh);
 *      datos/satelites.json (tres objetos, lineas de 69 caracteres, sumas de
 *      control, epocas); el robot sin red (no escribe con una linea mal ni
 *      con elementos mas viejos, ni reescribe los mismos); el flujo y el
 *      service worker. En el navegador, con el reloj de la pagina a la noche
 *      siguiente a la epoca: cada paso cumple la regla (mas de 10 grados,
 *      al Sol, cielo oscuro), y la lista entera se recalcula AQUI APARTE
 *      (GMST y Sol de Astronomy Engine, ECEF y acimut/altura a mano, umbra
 *      en cono, la regla de la app) y tiene que salir la misma; la tarjeta,
 *      el filtro del calendario, la carta (el punto pintado), «Apunta al
 *      cielo» (nombra al satelite y lo encuentra la busqueda), la ficha, el
 *      .ics con la alarma a media hora, el aviso; con elementos de 10 dias,
 *      lo dice y no ensena pasos; y los once idiomas sin texto roto ni
 *      palabras repetidas.
 *  12. la noche guiada, el sistema solar hoy, la luz roja completa y «sin red
 *      en el Teide» (21 de octubre de 2026, tercer bloque): cada parada de
 *      la guia recalculada aparte (altura con el motor desde las coordenadas
 *      del catalogo, los umbrales de cada clase, los planetas por brillo, las
 *      tres estrellas mas brillantes), «Llevame» con la flecha, otras noches
 *      (la Via Lactea sin Luna, las Perseidas con el radiante que sube mas
 *      tarde, las Geminidas); el sistema solar contra los elementos
 *      keplerianos de la JPL (tools/elementos_planetas.json, Standish)
 *      calculados aqui aparte en cuatro fechas, Tenerife hacia el Sol a
 *      mediodia y al contrario a medianoche, el lienzo pintado, la hoja de
 *      Jupiter con la distancia y la elongacion recalculadas, las vistas, el
 *      tiempo; la luz roja (la pista de noche y no de dia, «Activar», el
 *      regulador en el panel y en la vista, theme-color puesto y devuelto);
 *      sin red (el aviso con la fecha de los elementos, la comprobacion en
 *      «Donde ir» y, en la parte 8, que con el service worker diga
 *      «guardado»); y los once idiomas.
 *  13. las curiosidades y la ficha del planeta (22 de octubre de 2026, quinto
 *      bloque): la copia de datos/planetas.json que lleva el modulo
 *      (CIELO_PLANETAS) igual al JSON; los periodos orbitales de la NASA
 *      contra la tercera ley de Kepler con la a de la JPL; que cada frase
 *      que compara («el mas pequeño», «menos denso que el agua», «gira al
 *      reves», «el mas frio», «las mas lentas de esta lista») se cumpla en
 *      los numeros de donde sale; el cuerpo padre de cada lluvia (cometa o
 *      asteroide) como lo dicen la NASA y la IMO; en el navegador, las
 *      fichas de Jupiter (la hoja de la NASA), la Luna (perigeo y apogeo
 *      cotejados con la distancia del motor), el Sol, Canopus y la Polar
 *      (la geometria de la latitud), Omega Centauri, la ISS, las once
 *      lluvias en el calendario (plegadas, con su fuente como enlace), la
 *      luz zodiacal en su temporada y no fuera de ella (y la Luna recalculada
 *      aparte), la sombra del Teide con la hora de la puesta; y los once
 *      idiomas sin texto roto.
 *  14. las 88 constelaciones (22 de octubre de 2026, sexto bloque): la copia
 *      de datos/constelaciones.json que lleva el modulo (CIELO_CONS) igual
 *      al JSON; las 88 areas suman la esfera entera (41.253 grados
 *      cuadrados) y los puestos van del 1 al 88 en el orden de las areas; el
 *      origen de cada una es una de las siete categorias y el año cuadra con
 *      ella (47 de Ptolomeo + 3 de Argo, 12 de Keyser, 4 de Plancius, 7 de
 *      Hevelius, 14 de Lacaille, Coma Berenices); la estrella mas brillante
 *      de la lista de la UAI es la misma que la del catalogo (HYG) cuando el
 *      catalogo la nombra; 88 filas cieloCurCon*, cada una con la pagina de
 *      donde sale (Star Tales de Ian Ridpath en 87, Wikipedia en Orion) y
 *      las dos tablas de la UAI; lo que cuatro de ellas dicen de Tenerife
 *      (Canopus, Alfa y Omega Centauri, la Cruz del Sur, el Carro), contra la
 *      latitud del observatorio y el catalogo; en el navegador, las fichas
 *      de Orion, Hydra, Crux, Camelopardalis, Coma Berenices, Puppis y la
 *      Osa Mayor (origen, tamaño, curiosidad y sus tres fuentes), el
 *      catalogo, y los once idiomas. Y desde la tarde del 22, un fichero por
 *      idioma (idiomas/cielo/<l>.json): las 88 claves en los once, ninguna
 *      en el modulo, la cita de cada una en datos/constelaciones.json, el
 *      cargador, el service worker y tools/fuente.js; en el navegador, que
 *      se pide solo el del idioma, que sin el no sale la de otro idioma, y
 *      (parte 8) que abierto una vez con conexion queda para el Teide.
 *  15. la noche guiada en voz alta (22 de octubre de 2026, septimo bloque):
 *      sin navegador, que el lector de los lugares presta al cielo sus
 *      codigos de idioma y solo voces del dispositivo (localService), que el
 *      bloque de la voz no pide nada a la red, la pausa que dice la nota,
 *      donde se para y donde se queda en pausa, la regla de plural de la app
 *      contra la de CLDR y lo que se oye concordando con el numero en los
 *      once idiomas («1 grado», «32 stopnie», «5 przystanków», «20 de grade»), y el polaco
 *      de las cifras de la ficha. En el navegador, con una voz falsa que
 *      apunta cada frase: la intro, cada parada (lo que dice es lo que pone
 *      la tarjeta: el nombre, la clase, la hora si es otra, la direccion y
 *      la altura, lo que se ve) y el final; la voz del dispositivo y no la de
 *      red; la parada que se lee, marcada; la cuenta atras; «Pausa», «Seguir»
 *      (vuelve a leer la parada), «Siguiente» y «Parar»; la pantalla
 *      encendida solo mientras lee; que se para al cerrar el panel, al
 *      cambiar de noche o de idioma, y se queda en pausa con «Llévame», en
 *      otra pestaña, con la pagina oculta o si el lector de los lugares la
 *      corta; sin voz para el idioma, la nota y no el boton; con las voces
 *      sin cargar, se intenta; una voz que falla o que no empieza, el aviso;
 *      y los once idiomas, cada uno con su voz y sin texto roto.
 *  16. la revision del 22 de octubre de 2026 (octavo bloque, REVISION-22-10-
 *      2026.md): «Donde ir» contra sus fuentes (el «por lo general» del IAC, la
 *      Ley del Cielo y su reglamento, los cinco sitios de Turismo de
 *      Tenerife, el Observatorio de dia), las normas del Parque Nacional para
 *      la noche (Decreto 182/2025: telescopio, luces, dormir, excursiones), los
 *      enlaces nuevos (BOC, AEMET, IAC) y los que cambian (HYG en Codeberg, el
 *      IGN), el brillo del cielo del IAC, las seis fichas del Teide sin el
 *      permiso «gratuito», el teleferico a «~14 €», Pico Viejo «sin permiso» ni
 *      el «astroturismo nocturno»; las lluvias con la Luna arriba parte de la
 *      noche (las Leonidas de 2026 y las Perseidas de 2027: «desde que se pone
 *      la Luna (03:58)»; las Draconidas de 2028: «hasta que sale»), la
 *      letra del panel a 11 px como minimo y el trato de usted en las tarjetas
 *      de «Donde ir». Sin navegador (16a) y en la pantalla, en los once
 *      idiomas (16).
 *  17. la lectura linea por linea (12 de diciembre de 2026, nota 130): sin
 *      navegador (17a), que hasta donde pinta la carta es una regla
 *      (magLimite) y la usan la carta, la comprobacion de la brujula y la
 *      noche guiada. En el navegador: «Comprobar la brujula» en el crepusculo
 *      del 11-12-2026, minuto a minuto y con la camara, solo pide lo que la
 *      carta pinta y el circulo nombra (pedia Saturno, que no pintaba: el rojo
 *      de la entrada de Code de la 125); la noche guiada en el crepusculo, lo
 *      mismo con cada parada que el circulo puede nombrar (no la Via Lactea,
 *      la lluvia ni el paso de satelite); el teclado en las filas de «Esta
 *      noche» y del catalogo; la carta con «▶» al volver a la app; la pantalla
 *      encendida en «Apunte al cielo» al volver; el aviso del Sol como
 *      objetivo (el de la flecha, nota 135); y la ficha de la Luna y la del Sol
 *      con otra noche elegida en el panel.
 *  18. lo de la nota 147 (20 de diciembre de 2026), en el navegador: el
 *      eclipse de Luna que corta el horizonte (el .ics, solo con
 *      lo que se ve desde Izaña, contra Skyfield, PyEphem y el IMCCE, y los de
 *      aqui a 2041 contra la altura de la Luna calculada aparte; la ficha, con
 *      ese tramo primero y el horario global aparte; y «Lo proximo en el
 *      calendario», hasta que acaba); la carta con «▶», que sigue corriendo al
 *      cambiar las etiquetas, el rumbo, la vista o el idioma; los dos
 *      buscadores, que encuentran cada designacion con espacio y sin el; el
 *      foco del teclado, que sigue en su sitio al activar cada control del
 *      panel, uno a uno; «Llévame» con otra noche elegida, que dice que es el
 *      cielo en directo y ofrece el mapa de lo que se miraba; y «+ 1 mes» y
 *      «− 1 mes», meses del calendario.
 *
 * Sale con 1 si algo falla.
 */
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync, spawn } = require('child_process');
const RAIZ = path.dirname(__dirname);
const args = process.argv.slice(2);
const PUERTO = args.find(a => /^\d+$/.test(a));
const FUENTES = (args.find(a => a.startsWith('--fuentes=')) || '').slice(10) || process.env.FUENTES_CIELO || '/tmp/fuentes-cielo';
const FUENTES_SAT = (args.find(a => a.startsWith('--fuentes-satelites=')) || '').slice(20) || process.env.FUENTES_SATELITES || '/tmp/fuentes-satelites';
/* --solo=6,8: solo esas partes del navegador (para probar a mano; auditar.sh las pasa todas) */
const SOLO = (args.find(a => a.startsWith('--solo=')) || '').slice(7).split(',').filter(Boolean);
const toca = n => !SOLO.length || SOLO.includes(String(n));
const lee = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
const index = lee('index.html'), modulo = lee('modulos/cielo.js');
const D = JSON.parse(lee('datos/cielo.json'));
const SATJSON = JSON.parse(lee('datos/satelites.json'));     // 11a y 11

let fallos = 0, hechos = 0;
function ok(cond, txt, detalle) {
  hechos++;
  if (cond) console.log('  OK  ' + txt);
  else { fallos++; console.log('  MAL ' + txt + (detalle !== undefined && detalle !== '' ? '   -> ' + detalle : '')); }
  return !!cond;
}
const nota = txt => console.log('  --  ' + txt);
const titulo = txt => console.log('\n=== ' + txt + ' ===');

/* Los idiomas, de SUPPORTED_LANGS: escritos aqui se quedarian viejos el dia
   que entre otro y el control daria verde sin haberlo mirado. */
const IDI = ((index.match(/SUPPORTED_LANGS\s*=\s*\[([^\]]*)\]/) || [, ''])[1])
  .split(',').map(x => x.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
if (!IDI.includes('es')) { console.error('no encuentro SUPPORTED_LANGS en index.html'); process.exit(2); }

/* Un objeto literal entero a partir de su llave, saltando cadenas y
   comentarios (como tablasDelFuente en auditar_web.js). */
function objetoEn(src, i) {
  let d = 0, q = null;
  for (let k = i; k < src.length; k++) {
    const c = src[k];
    if (q) { if (c === '\\') { k++; continue; } if (c === q) q = null; continue; }
    if (c === '/' && src[k + 1] === '/') { k = src.indexOf('\n', k); if (k < 0) return null; continue; }
    if (c === '/' && src[k + 1] === '*') { k = src.indexOf('*/', k) + 1; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === '{') d++;
    else if (c === '}') { d--; if (d === 0) return src.slice(i, k + 1); }
  }
  return null;
}
function literal(src, marca) {
  const i = src.indexOf(marca);
  if (i < 0) return null;
  const t = objetoEn(src, src.indexOf('{', i + marca.length - 1));
  try { return t ? eval('(' + t + ')') : null; } catch (e) { return null; }
}
const tablaModulo = n => literal(modulo, 'var ' + n + ' = {');

/* ════════ 1. el catalogo ════════ */
titulo('1. el catalogo (datos/cielo.json)');
{
  const pines = {};
  for (const m of lee('tools/cielo_fuentes.sh').matchAll(/^traer\s+(\w+)\s+\S+\s+([0-9a-f]{40})/gm)) pines[m[1]] = m[2];
  const dice = D.fuentes || {};
  const mismos = Object.keys(pines).length > 0 && Object.keys(pines).every(k => dice[k] === pines[k]) &&
                 Object.keys(dice).every(k => pines[k] === dice[k]);
  ok(mismos, 'dice venir de los commits que fija tools/cielo_fuentes.sh (' + Object.keys(pines).join(', ') + ')',
     JSON.stringify(dice) + ' vs ' + JSON.stringify(pines));
  if (fs.existsSync(path.join(FUENTES, 'astro', 'source', 'js', 'astronomy.js'))) {
    let salida = '', rc = 0;
    try { salida = execFileSync('node', [path.join(RAIZ, 'tools', 'cielo_construir.js'), FUENTES, '--comprobar'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }); }
    catch (e) { rc = e.status || 1; salida = String(e.stdout || '') + String(e.stderr || ''); }
    ok(rc === 0, 'es exactamente el que sale de las fuentes (cielo_construir.js --comprobar)', salida.trim().split('\n').slice(-3).join(' | '));
    const motor = fs.readFileSync(path.join(RAIZ, 'vendor', 'astronomy.browser.min.js'));
    const deLaFuente = fs.readFileSync(path.join(FUENTES, 'astro', 'source', 'js', 'astronomy.browser.min.js'));
    ok(motor.equals(deLaFuente), 'vendor/astronomy.browser.min.js es el del commit fijado, byte a byte');
  } else {
    nota('sin las fuentes en ' + FUENTES + ': no se rehace el catalogo (bash tools/cielo_fuentes.sh ' + FUENTES + ')');
  }
  ok(D.licencia && /CC BY-SA 4\.0/.test(D.licencia), 'lleva su licencia (CC BY-SA 4.0, por HYG y OpenNGC)', D.licencia);
  /* El panel le pone a cada objeto su vector en .v al cargar (preparar()).
     Un dato que se llamara «v» se pisaria sin avisar: el 17 de octubre de
     2026 las 51 estrellas decian «su brillo varia entre...» con las cifras
     del vector, porque la variabilidad de HYG venia en «v». */
  const pisados = [];
  for (const col of ['estrellas', 'objetos', 'dobles', 'variables']) (D[col] || []).forEach(x => { if ('v' in x) pisados.push(col + ' ' + (x.id || x.h)); });
  Object.entries(D.con || {}).forEach(([k, c]) => { if ('v' in c) pisados.push('con ' + k); });
  ok(!pisados.length, 'ningun registro trae un campo «v»: el panel guarda ahi el vector de cada objeto', pisados.slice(0, 5).join(', '));
  /* Lo que entro el 20 de octubre de 2026 para la ficha y «Apunta al cielo» */
  const est8 = D.est.filter(e => e.length !== 8 || (e[5] !== null && !(e[5] > 0)) || (e[7] !== null && typeof e[7] !== 'string'));
  ok(D.est.length > 2000 && !est8.length, 'cada estrella de la carta trae [ra, dec, mag, B−V, HIP, años luz, designacion, tipo espectral] (' + D.est.length + ')', JSON.stringify(est8.slice(0, 2)));
  const conDes = D.est.filter(e => e[6]).length, conSp = D.est.filter(e => e[7]).length;
  ok(conDes > 1800 && conSp > 2600, 'y casi todas con designacion (' + conDes + ') y tipo espectral (' + conSp + ')');
  const iau = D.nombresIAU || {};
  const enCat = new Set(D.estrellas.map(e => e.h));
  const mal = Object.keys(iau).filter(h => enCat.has(+h) || !D.est.some(e => e[4] === +h) || typeof iau[h] !== 'string' || !iau[h]);
  ok(Object.keys(iau).length > 200 && !mal.length, 'nombresIAU: ' + Object.keys(iau).length + ' nombres de la UAI de estrellas de la carta que no estan en el catalogo', mal.slice(0, 5).join(', '));
  /* Esos nombres, en chino, chino tradicional y bulgaro (22 de octubre de
     2026): CIELO_UAI, de las traducciones de Stellarium. Siempre, que cada
     uno sea de una estrella de nombresIAU y este en su escritura; con las
     fuentes, que la tabla sea exactamente la que sale de ellas (la regla,
     las erratas y el cotejo con la cultura china: tools/cielo_uai.js). */
  const UAI = tablaModulo('CIELO_UAI') || {};
  const uaiMal = [];
  for (const [l, t] of Object.entries(UAI)) for (const [h, v] of Object.entries(t)) {
    const escritura = l === 'bg' ? /^[А-Яа-я][А-Яа-я\- ]*$/ : /^[\u3400-\u9fff\uf900-\ufaff]+[A-Z]?$/;
    if (!iau[h] || !escritura.test(v)) uaiMal.push(l + ' ' + h + ' ' + v);
  }
  ok(['zh', 'zht', 'bg'].every(l => Object.keys(UAI[l] || {}).length > 200) && !uaiMal.length,
     'CIELO_UAI: los nombres de la UAI en chino (' + Object.keys(UAI.zh || {}).length + '), chino tradicional (' + Object.keys(UAI.zht || {}).length
     + ') y bulgaro (' + Object.keys(UAI.bg || {}).length + '), cada uno de una estrella de nombresIAU y en su escritura', uaiMal.slice(0, 5).join(', '));
  if (fs.existsSync(path.join(FUENTES, 'stel', 'po', 'stellarium-sky', 'zh_CN.po'))) {
    let salida = '', rc = 0;
    try { salida = execFileSync('node', [path.join(RAIZ, 'tools', 'cielo_uai.js'), FUENTES, '--comprobar'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }); }
    catch (e) { rc = e.status || 1; salida = String(e.stdout || '') + String(e.stderr || ''); }
    ok(rc === 0, 'y es exactamente la que sale de las traducciones de Stellarium, con sus erratas cotejadas (cielo_uai.js --comprobar)', salida.trim().split('\n').slice(-3).join(' | '));
  } else nota('sin ' + FUENTES + '/stel: CIELO_UAI no se coteja con Stellarium (bash tools/cielo_fuentes.sh ' + FUENTES + ')');
  ok(D.estrellas.every(e => e.lum === null || e.lum > 0) && D.estrellas.filter(e => e.lum).length >= 45, 'las estrellas con nombre traen su luminosidad en soles (HYG)');
  const sinGen = Object.entries(D.con).filter(([k, c]) => !c.gen).map(([k]) => k);
  ok(!sinGen.length && D.con.Ori.gen === 'Orionis', 'cada constelacion trae su genitivo latino (Ori: «' + D.con.Ori.gen + '»)', sinGen.join(', '));
  /* La declinacion magnetica: el WMM2025, contra la tabla de prueba de la
     NOAA (WMM2025testvalues.pdf) y en Izaña contra el calculo aqui. */
  const W = require(path.join(RAIZ, 'tools', 'cielo_wmm.js'));
  const cof = fs.existsSync(path.join(FUENTES, 'wmm', 'pygeomag', 'wmm', 'WMM_2025.COF')) ? W.leerCOF(fs.readFileSync(path.join(FUENTES, 'wmm', 'pygeomag', 'wmm', 'WMM_2025.COF'), 'utf8')) : null;
  const dec = D.declinacion || {};
  ok(dec.modelo === 'WMM-2025' && Array.isArray(dec.anios) && dec.anios.length === 6 && dec.anios[0][0] === 2025 && dec.anios[5][0] === 2030 &&
     dec.anios.every(a => a[1] < -2 && a[1] > -5) && dec.anios.every((a, i) => !i || a[1] > dec.anios[i - 1][1]),
     'la declinacion magnetica en Izaña: WMM-2025, de 2025 a 2030, unos ' + (dec.anios ? dec.anios[0][1] : '?') + '° (oeste) y acercandose a cero', JSON.stringify(dec));
  if (cof) {
    const malNOAA = W.comprobar(cof);
    ok(!malNOAA.length, 'tools/cielo_wmm.js da los ' + W.PRUEBAS_NOAA.length + ' valores de prueba de la NOAA a 0,01° y 0,1 nT', malNOAA.slice(0, 2).join(' · '));
    const d26 = W.campo(cof, D.obs.lat, D.obs.lon, D.obs.h / 1000, 2026).D;
    ok(Math.abs(d26 - dec.anios[1][1]) < 0.002, 'y en Izaña a 1-1-2026 lo mismo que el catalogo (' + d26.toFixed(3) + '°)');
  } else nota('sin ' + FUENTES + '/wmm: la tabla de la NOAA se pasa al rehacer el catalogo (cielo_construir.js)');
}

/* ════════ 2. el observatorio ════════ */
titulo('2. el observador: el Observatorio del Teide, el mismo en los cuatro sitios');
{
  const num = m => m ? m.slice(1, 4).map(Number) : null;
  const enModulo = num(modulo.match(/var OBS = \{ lat: ([\d.-]+), lon: ([\d.-]+), h: (\d+) \}/));
  const enConstruir = num(lee('tools/cielo_construir.js').match(/const OBS = \{ lat: ([\d.-]+), lon: ([\d.-]+), h: (\d+) \}/));
  const enDatos = D.obs ? [D.obs.lat, D.obs.lon, D.obs.h] : null;
  const ficha = index.match(/id:"observatorio"[^\n]*?lat:([\d.-]+), lng:([\d.-]+)/);
  const enFicha = ficha ? [Number(ficha[1]), Number(ficha[2])] : null;
  const igual = (a, b) => a && b && a.every((x, i) => x === b[i]);
  ok(enModulo && igual(enModulo, enConstruir) && igual(enModulo, enDatos), 'modulos/cielo.js, tools/cielo_construir.js y datos/cielo.json',
     JSON.stringify({ modulo: enModulo, construir: enConstruir, datos: enDatos }));
  ok(enFicha && enModulo && enFicha[0] === enModulo[0] && enFicha[1] === enModulo[1], 'y la ficha «observatorio» de places[]', JSON.stringify(enFicha));
}

/* ════════ 3. los textos ════════ */
titulo('3. los textos, en los ' + IDI.length + ' idiomas');
const CIELO_UI = tablaModulo('CIELO_UI') || {};
/* Las 88 curiosidades de las constelaciones van un fichero por idioma
   (idiomas/cielo/<l>.json, 22-10-2026): se juntan aqui con CIELO_UI, fila a
   fila, para que las partes 3 y 14a las miren como antes. */
const CUR_IDIOMAS = {};
for (const l of IDI) {
  let d = {}; try { d = JSON.parse(lee('idiomas/cielo/' + l + '.json')); } catch (e) {}
  for (const [k, v] of Object.entries(d)) (CUR_IDIOMAS[k] = CUR_IDIOMAS[k] || {})[l] = v;
}
const FILAS_EN_MODULO = Object.keys(CIELO_UI).length;
Object.assign(CIELO_UI, CUR_IDIOMAS);
const INI = '/* ── CIELO DE TENERIFE: textos ── */', FIN = '/* ── fin CIELO DE TENERIFE: textos ── */';
const bloqueTx = index.includes(INI) ? index.slice(index.indexOf(INI), index.indexOf(FIN)) : '';
const CASCARA = literal(bloqueTx, 'Object.assign(UI_TX, {') || {};
const INI_M = '<!-- ══ CIELO DE TENERIFE ══ -->', FIN_M = '<!-- ══ fin CIELO DE TENERIFE ══ -->';
const cascaraSrc = index.includes(INI_M) ? index.slice(index.indexOf(INI_M), index.indexOf(FIN_M)) : '';
const TABLAS = ['CIELO_CON', 'CIELO_EST', 'CIELO_DOB', 'CIELO_CUERPO', 'CIELO_LLU', 'CIELO_TIPO', 'CIELO_OBJ', 'CIELO_DESC'];
const T = {}; TABLAS.forEach(n => { T[n] = tablaModulo(n) || {}; });
const tour = {};
/* (10-11-2026) el tour vive en modulos/guia.js, con sus filas y sus pasos */
const guiaSrc = lee('modulos/guia.js');
for (const k of ['tourCieloT', 'tourCieloP']) tour[k] = literal(guiaSrc, '"' + k + '": {');
{
  ok(Object.keys(CIELO_UI).length > 200, 'CIELO_UI se lee de modulos/cielo.js', Object.keys(CIELO_UI).length + ' filas');
  /* (10-11-2026) la octava: el rotulo del boton de la visita guiada, que va en el armazon del panel */
  ok(Object.keys(CASCARA).length === 8 && CASCARA.cieloTourBtn, 'las ocho filas del armazon (el boton, el «cargando» y el boton de la visita guiada) estan en index.html', Object.keys(CASCARA).join(', '));
  const HAN = /[㐀-鿿]/, CIR = /[Ѐ-ӿ]/;
  const marcas = s => (s.match(/\{[a-z]+\}/g) || []).sort().join(',');
  const mal = [];
  function revisar(donde, f) {
    if (!f || typeof f.es !== 'string') { mal.push(donde + ': sin castellano'); return; }
    const m0 = marcas(f.es.split('|')[0]);
    for (const l of IDI) {
      const v = f[l];
      if (typeof v !== 'string' || !v.trim()) { mal.push(donde + '.' + l + ': falta'); continue; }
      if (v !== v.trim()) mal.push(donde + '.' + l + ': espacio al borde');
      if (/[  ]{2}/.test(v)) mal.push(donde + '.' + l + ': espacio doble');
      if (v.includes('"')) mal.push(donde + '.' + l + ': comilla doble ASCII (van «» o “”)');
      const formas = v.split('|');
      if (formas.length > 1 && !v.includes('{n}')) mal.push(donde + '.' + l + ': «|» sin {n}: tx() no partiria las formas');
      formas.forEach(x => { if (marcas(x) !== m0) mal.push(donde + '.' + l + ': {marcadores} ' + (marcas(x) || '(ninguno)') + ' y no ' + (m0 || '(ninguno)')); });
      if (l === 'pl' && f.es.includes('|') && formas.length !== 3) mal.push(donde + '.pl: el plural polaco pide tres formas');
      /* el rumano tambien tiene tres (CLDR: 1 · 0 y los que acaban en 01-19 · el resto, con «de»); o ninguna, si la
         cifra va sin sustantivo detras, que no concuerda (el interruptor del rumano, 2026) */
      if (l === 'ro' && formas.length > 1 && formas.length !== 3) mal.push(donde + '.ro: el plural rumano pide tres formas');
      if ((l === 'zh' || l === 'zht') && formas.length !== 1) mal.push(donde + '.' + l + ': el chino no tiene plural');
      if (l === 'zh' || l === 'zht') {
        if (!HAN.test(v)) mal.push(donde + '.' + l + ': sin un solo hanzi');
        if (/[㐀-鿿][,:;!?]/.test(v) || /\([㐀-鿿]/.test(v) || /[㐀-鿿]\)/.test(v)) mal.push(donde + '.' + l + ': signo latino junto a un hanzi');
        if (CIR.test(v)) mal.push(donde + '.' + l + ': cirilico');
      } else if (l === 'bg') {
        if (!CIR.test(v)) mal.push(donde + '.bg: sin cirilico');
        if (HAN.test(v)) mal.push(donde + '.bg: hanzi');
        if (/[Ѐ-ӿ][A-Za-z]|[A-Za-z][Ѐ-ӿ]/.test(v)) mal.push(donde + '.bg: letra latina pegada a una cirilica (o/о, a/а...): ' + v.slice(0, 40));
        if (/[̀́]/.test(v)) mal.push(donde + '.bg: acento de pronunciacion');
      } else if (HAN.test(v) || CIR.test(v)) mal.push(donde + '.' + l + ': alfabeto de otro idioma');
    }
  }
  for (const [k, f] of Object.entries(CIELO_UI)) revisar(k, f);
  for (const [k, f] of Object.entries(CASCARA)) revisar(k, f);
  for (const [k, f] of Object.entries(tour)) revisar(k, f);
  for (const n of TABLAS) for (const [k, f] of Object.entries(T[n])) revisar(n + '.' + k, f);
  const nFilas = Object.keys(CIELO_UI).length + Object.keys(CASCARA).length + 2 + TABLAS.reduce((a, n) => a + Object.keys(T[n]).length, 0);
  ok(!mal.length, nFilas + ' filas: once idiomas, {marcadores} por forma de plural, alfabeto de cada uno', mal.slice(0, 8).join(' · ') + (mal.length > 8 ? ' · y ' + (mal.length - 8) + ' mas' : ''));
  ok(tour.tourCieloT && tour.tourCieloP && /\{ sel: '#cielo-btn',[^}]*k: 'tourCielo'/.test(guiaSrc), 'el tour tiene su paso (#cielo-btn) y sus dos filas');
  ok(/id="cielo-tour-btn"/.test(index) && /TOURS\.cielo = \{/.test(guiaSrc) && /data-guia', 'planetas'/.test(modulo) && /data-guia', 'sitios'/.test(modulo),
     'el panel tiene su propio tour: el boton de Jérôme (#cielo-tour-btn), TOURS.cielo y las dos tarjetas que señala (data-guia)');
  /* El calendario y los avisos dicen lo que hacen (22-10-2026). El .ics de un
     paso avisa media hora antes y el de lo demas, el dia antes: la nota de
     cada uno y la de «Mis avisos» tienen que decir eso. Y ninguna que
     Tenerife Go no tiene servidor: lo tiene (la notificacion diaria,
     .github/workflows/notificacion-diaria.yml). */
  {
    const trig = (modulo.match(/'TRIGGER:' \+ \(e\.tipo === 'paso' \? '(-PT\d+M)' : '(-P\d+D)'\)/) || []).slice(1);
    const usaPaso = /T\(e\.tipo === 'paso' \? 'IcsListoPaso' : 'IcsListo'\)/.test(modulo);
    const u = k => (CIELO_UI[k] || {}).es || '';
    const servidor = fs.existsSync(path.join(RAIZ, '.github', 'workflows', 'notificacion-diaria.yml'));
    ok(trig[0] === '-PT30M' && trig[1] === '-P1D' && usaPaso && /media hora antes/.test(u('cieloIcsListoPaso')) && /el día antes/.test(u('cieloIcsListo'))
       && /el día antes/.test(u('cieloAvisosNota')) && /media hora antes/.test(u('cieloAvisosNota')) && !(servidor && /no tiene ningun|sin un servidor/i.test(u('cieloAvisosNota'))),
       'el calendario dice cuando avisa: los pasos media hora antes (' + trig[0] + '), lo demas el dia antes (' + trig[1] + '), en la nota de cada uno y en «Mis avisos»; y ningun texto dice que Tenerife Go no tiene servidor',
       JSON.stringify({ trig, usaPaso, paso: u('cieloIcsListoPaso'), nota: u('cieloAvisosNota') }));
  }

  /* Las filas que pide el codigo. T('Clave') es tx('cieloClave'), y tx()
     devuelve '' si no hay fila, sin avisar: el texto desaparece. Las que se
     arman en tiempo de ejecucion van por familias, con sus sufijos tal y como
     estan en el codigo (RUMBOS, FASES...); las de una lista ('EvElongTarde',
     'SitioUcanca'...) se ven como cadenas sueltas del codigo. */
  const filas = new Set(Object.keys(CIELO_UI).concat(Object.keys(CASCARA)).map(k => k.replace(/^cielo/, '')));
  const pedidas = new Set([...modulo.matchAll(/\bT\('([A-Za-z0-9]+)'\s*[,)]/g)].map(m => m[1]));
  for (const m of (cascaraSrc + modulo).matchAll(/\btx\('cielo([A-Za-z0-9]+)'/g)) pedidas.add(m[1]);
  for (const m of cascaraSrc.matchAll(/data-tx(?:-aria|-title)?="cielo([A-Za-z0-9]+)"/g)) pedidas.add(m[1]);
  const arr = n => { const m = modulo.match(new RegExp('var ' + n + ' = \\[([^\\]]*)\\]')); return m ? [...m[1].matchAll(/'([^']+)'/g)].map(x => x[1]) : null; };
  const FAMILIAS = {
    Rumbo: arr('RUMBOS'), Hacia: arr('RUMBOS'), Fase: arr('FASES'),
    Pes: [...((modulo.match(/var PESTANAS = \[([^;]*)\];/) || [, ''])[1]).matchAll(/\['(\w+)'/g)].map(x => x[1][0].toUpperCase() + x[1].slice(1)),
    Cond: ['Buenas', 'Regulares', 'Malas'],
    Var: ['EA', 'EB', 'DCEP', 'M', 'SR', 'GCAS', 'RCB', 'RV', 'NR', 'Otra'],
    EvEclipseSol: ['Total', 'Anular', 'Hibrido', 'Parcial'],
    EvEclipseLuna: ['Total', 'Parcial', 'Penumbral'],
    /* la ficha: el color por letra espectral (claseMK: /[OBAFGKM]/) y la
       clase de luminosidad (I a V; VI se queda sin nombre) */
    Color: ['O', 'B', 'A', 'F', 'G', 'K', 'M'],
    Lum: ['I', 'II', 'III', 'IV', 'V'],
    /* el indice de la noche (21 de octubre): la palabra, de indiceNoche() */
    Indice: [...(modulo.match(/valor >= 9 \? '(\w+)' : valor >= 7 \? '(\w+)' : valor >= 5 \? '(\w+)' : valor >= 3 \? '(\w+)' : '(\w+)'/) || []).slice(1)],
    /* los satelites (21 de octubre): el nombre y el brillo de cada clave de datos/satelites.json */
    SatNombre: SATJSON.sat.map(s => s.clave[0].toUpperCase() + s.clave.slice(1)),
    SatBrillo: SATJSON.sat.map(s => s.clave[0].toUpperCase() + s.clave.slice(1)),
    /* las curiosidades (22 de octubre, quinto bloque): por cuerpo (los de
       CIELO_PLANETAS mas el Sol), por satelite y por lluvia del catalogo;
       CurSur y CurPolar se piden sueltas */
    Cur: Object.keys(JSON.parse((modulo.match(/var CIELO_PLANETAS = (\{.*\});\n/) || [, '{"cuerpos":{}}'])[1]).cuerpos).concat(['Sun'])
      .concat(SATJSON.sat.map(s => s.clave[0].toUpperCase() + s.clave.slice(1))).concat(D.lluvias.map(l => l.id)),
    /* las 88 constelaciones (22 de octubre, sexto bloque): el origen por su
       categoria (ORIGEN_FILA del codigo) y la curiosidad por la abreviatura
       del catalogo */
    ConOrigen: [...((modulo.match(/var ORIGEN_FILA = \{([^}]*)\}/) || [, ''])[1]).matchAll(/'(\w+)'/g)].map(x => x[1]),
    CurCon: Object.keys(D.con)
  };
  ok(Object.values(FAMILIAS).every(v => v && v.length) && FAMILIAS.Indice.length === 5, 'las familias se leen del codigo (RUMBOS, FASES, PESTANAS, las palabras del indice)');
  /* y si manana el codigo arma otra (T('Algo' + x)), que no pase sin mirar */
  const prefijos = [...new Set([...modulo.matchAll(/\bT\('([A-Za-z0-9]+)'\s*\+/g)].map(m => m[1]))];
  const sinFamilia = prefijos.filter(x => !FAMILIAS[x]);
  ok(!sinFamilia.length, 'cada T(\'Prefijo\' + ...) del codigo tiene su familia aqui (' + prefijos.join(', ') + ')', sinFamilia.join(', '));
  for (const [pre, sufs] of Object.entries(FAMILIAS)) (sufs || []).forEach(s => pedidas.add(pre + s));
  const sueltas = new Set([...modulo.matchAll(/'([A-Z][A-Za-z0-9]*)'/g)].map(m => m[1]).filter(s => filas.has(s)));
  for (const s of [...sueltas]) if (/^Sitio[A-Z]/.test(s) && !s.endsWith('Txt')) pedidas.add(s + 'Txt');   // T(s[1] + 'Txt')
  const faltan = [...pedidas].filter(k => !filas.has(k));
  ok(!faltan.length, 'cada fila que pide el codigo existe (' + pedidas.size + ' pedidas)', faltan.map(k => 'cielo' + k).join(', '));
  const sobran = [...filas].filter(k => !pedidas.has(k) && !sueltas.has(k));
  ok(!sobran.length, 'y no sobra ninguna que nadie pida', sobran.map(k => 'cielo' + k).join(', '));

  /* Lo que el catalogo ensena, con nombre en los once */
  const m = [];
  for (const c of Object.keys(D.con)) if (!T.CIELO_CON[c]) m.push('constelacion ' + c);
  for (const c of Object.keys(T.CIELO_CON)) if (!D.con[c]) m.push('CIELO_CON.' + c + ' no esta en el catalogo');
  for (const e of D.estrellas) if (!T.CIELO_EST[String(e.h)]) m.push('estrella ' + e.h + ' ' + e.n);
  const ids = new Set(D.objetos.map(o => o.id)), dob = new Set(D.dobles.map(d => d.id)), llu = new Set(D.lluvias.map(l => l.id));
  for (const l of llu) if (!T.CIELO_LLU[l]) m.push('lluvia ' + l);
  for (const k of Object.keys(T.CIELO_LLU)) if (!llu.has(k)) m.push('CIELO_LLU.' + k + ' no esta en el catalogo');
  for (const t of new Set(D.objetos.map(o => o.t))) if (!T.CIELO_TIPO[t]) m.push('tipo ' + t);
  for (const k of Object.keys(T.CIELO_OBJ)) if (!ids.has(k)) m.push('CIELO_OBJ.' + k + ' no esta en el catalogo');
  for (const k of Object.keys(T.CIELO_DOB)) if (!dob.has(k)) m.push('CIELO_DOB.' + k + ' no esta en el catalogo');
  for (const k of Object.keys(T.CIELO_DESC))
    if (!(ids.has(k) || (k.startsWith('d-') && dob.has(k.slice(2))) || (/^h\d+$/.test(k) && D.estrellas.some(e => 'h' + e.h === k)))) m.push('CIELO_DESC.' + k + ' sin objeto');
  const cuerpos = ['Sun', 'Moon'].concat(arr('PLANETAS') || []);
  for (const c of cuerpos) if (!T.CIELO_CUERPO[c]) m.push('cuerpo ' + c);
  for (const l of ['Io', 'Europa', 'Ganymede', 'Callisto']) if (!T.CIELO_CUERPO[l]) m.push('luna de Jupiter ' + l);
  ok(!m.length, 'el catalogo tiene nombre para todo lo que ensena: ' + Object.keys(D.con).length + ' constelaciones, ' + D.estrellas.length +
     ' estrellas, ' + llu.size + ' lluvias, ' + Object.keys(T.CIELO_TIPO).length + ' tipos, ' + cuerpos.length + ' cuerpos', m.slice(0, 8).join(' · '));
}

/* ════════ 4. la carga perezosa ════════ */
titulo('4. la carga perezosa y lo que pide el navegador');
{
  const decl = [...index.matchAll(/CARGA-PEREZOSA:\s*([\w./-]+\.js)/g)].map(m => m[1]);
  /* el cielo ya no es la unica carga perezosa (el perfil trae las suyas y el
     panel SOS, modulos/emergencias.js, la suya, 22 de octubre de 2026): aqui,
     que la del cielo esta y una vez */
  ok(decl.filter(d => d === 'modulos/cielo.js').length === 1, 'index.html declara CARGA-PEREZOSA: modulos/cielo.js, una vez (tools/fuente.js lo pega al fuente)', decl.join(', '));
  ok(/var MODULO = '\.\/modulos\/cielo\.js'/.test(cascaraSrc), 'el cargador pide ese mismo fichero');
  ok(!/<script[^>]+src=["'](?:\.\/)?modulos\/cielo\.js/.test(index), 'y no va en una etiqueta de arranque: si fuera, la carga perezosa no serviria de nada');
  let sintaxis = true; try { execFileSync('node', ['--check', path.join(RAIZ, 'modulos', 'cielo.js')], { stdio: 'pipe' }); } catch (e) { sintaxis = String(e.stderr || e).slice(0, 200); }
  ok(sintaxis === true, 'modulos/cielo.js es JavaScript valido', sintaxis);
  ok(!/<\/script/i.test(modulo), 'modulos/cielo.js no trae «</script» (tools/fuente.js lo pega en linea)');
  for (const f of ['vendor/astronomy.browser.min.js', 'datos/cielo.json', 'vendor/satellite.js', 'datos/satelites.json'])
    ok(modulo.includes("'./" + f + "'") && fs.existsSync(path.join(RAIZ, f)), 'el panel pide ./' + f + ' y existe');
  const motor = lee('vendor/astronomy.browser.min.js');
  ok(!/\beval\s*\(|new Function\s*\(|\bFunction\s*\(\s*['"]/.test(motor), 'el motor no usa eval ni new Function: la CSP no lleva unsafe-eval');
  const lic = fs.existsSync(path.join(RAIZ, 'vendor', 'LICENSE-astronomy.txt')) ? lee('vendor/LICENSE-astronomy.txt') : '';
  ok(/MIT License/.test(lic) && /Don Cross/.test(lic), 'vendor/LICENSE-astronomy.txt: la licencia MIT del motor, con su autor');
  const csp = (index.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/) || [, ''])[1];
  const conecta = (csp.match(/connect-src ([^;]+)/) || [, ''])[1].split(/\s+/);
  /* lo que se PIDE (fetch), no los enlaces que se ensenan para abrir fuera */
  const hosts = [...modulo.matchAll(/(?:fetch\(\s*|var url = )'https:\/\/([a-z0-9.-]+)\//g)].map(m => m[1]);
  /* `pedir` es fetch o, dentro de la aplicacion de las tiendas, tgoFetchDatos (index.html): la copia viva primero y la de dentro si no llega */
  const fetchs = [...modulo.matchAll(/\b(?:fetch|pedir)\(\s*([^)]{0,60})/g)].map(m => m[1].trim());
  ok(hosts.length > 0 && hosts.every(h => conecta.includes('https://' + h)), 'lo que el panel pide fuera (' + [...new Set(hosts)].join(', ') + ') esta en el connect-src de la CSP', conecta.join(' '));
  ok(fetchs.length >= 5 && fetchs.every(x => /^'\.\/datos\/cielo\.json'|^'\.\/datos\/satelites\.json'|^url\b|^rutaCurCon\(l\)?$/.test(x)), 'y no pide nada mas: el catalogo, los elementos de los satelites, la nubosidad, Wikipedia y las curiosidades de las constelaciones en su idioma (fetch: ' + fetchs.join(' · ') + ')');
  ok(/var pedir = typeof tgoFetchDatos === 'function' \? tgoFetchDatos : fetch;/.test(modulo) && /function tgoFetchDatos\(ruta, opc\)/.test(index) && /if \(!window\.TGO_NATIVO\) return fetch\(ruta, opc\);/.test(index),
     'los elementos de los satelites se piden con tgoFetchDatos (index.html): en la web es fetch tal cual; en la aplicacion de las tiendas, la copia viva primero');
  /* Wikipedia (20 de octubre de 2026): la ficha pide el resumen a
     <idioma>.wikipedia.org y los enlaces entre idiomas a en.wikipedia.org;
     la foto viene de upload.wikimedia.org (img-src https:). */
  const imgs = (csp.match(/img-src ([^;]+)/) || [, ''])[1].split(/\s+/);
  ok(modulo.includes(".wikipedia.org/api/rest_v1/page/summary/") && modulo.includes("en.wikipedia.org/w/api.php?action=query") &&
     conecta.includes('https://*.wikipedia.org') && imgs.includes('https:'), 'Wikipedia: el resumen y los enlaces entre idiomas van a *.wikipedia.org (connect-src) y la foto por img-src https:');
  ok(/origin=\*/.test(modulo) && /seguraWiki\(/.test(modulo) && !/innerHTML/.test(modulo), 'la API se pide con origin=* (CORS), cada URL pasa por seguraWiki() y el modulo no usa innerHTML');
  /* la camara y los sensores: Permissions-Policy los deja para el propio origen */
  const pp = (index.match(/http-equiv="Permissions-Policy" content="([^"]+)"/) || [, ''])[1];
  ok(/camera=\(self\)/.test(pp) && /accelerometer=\(self\)/.test(pp) && /gyroscope=\(self\)/.test(pp) && /magnetometer=\(self\)/.test(pp) && /microphone=\(\)/.test(pp),
     'Permissions-Policy: camera, accelerometer, gyroscope y magnetometer en (self); el microfono sigue en ()', pp);
  ok(/getUserMedia\(\{ video: \{ facingMode/.test(modulo) && !/audio: true/.test(modulo), 'la camara se pide sin audio y la de atras (facingMode environment)');
  const priv = JSON.parse(lee('idiomas/privacidad/es.json'));
  /* el nombre de la funcion, el de la app (desde el 22-10-2026, de usted: «Apunte al cielo») */
  const apuntaEs = (CIELO_UI.cieloApunta || {}).es || '\u0000';
  ok((priv.ppDatosSensoresTxt || '').includes('«' + apuntaEs + '»') && (priv.ppDatosCamaraTxt || '').includes('«' + apuntaEs + '»') && /astro/.test(priv.ppTercWiki || ''),
     'la politica de privacidad habla de los sensores y de la camara de «' + apuntaEs + '» (el rotulo de la app) y del resumen de Wikipedia del astro');
  /* 21 de octubre: los avisos, los .ics y las capturas, en los once idiomas */
  const sinIcs = IDI.filter(L => { const j = JSON.parse(lee('idiomas/privacidad/' + L + '.json')); return !/\.ics/.test(j.ppDatosPrefTxt || '') || !/📸/.test(j.ppDatosCamaraTxt || ''); });
  ok(!sinIcs.length, 'y de los avisos, los .ics y la captura 📸, en los ' + IDI.length + ' idiomas', sinIcs.join(', '));
  ok(/lunaLuz = luna\.alt > -2 \? \(1 \+ Math\.cos\(luna\.fase \* RAD\)\) \/ 2/.test(modulo),
     'la luz de la Luna en la carta es (1 + cos fase) / 2: 0 con Luna nueva y 1 con llena (el 20 de octubre iba al reves)');
  /* hasta el 7-12-2026 el corte era a las 7 en punto; ahora acaba con la ventana de la noche (la de los pasos), y
     en el navegador lo mira la parte 11 («Esta noche» acaba cuando acaba su ventana) */
  ok(/function finNoche\(fecha\) \{[^}]*var v = ventanaNoche\(fecha\); _finNoche\[fecha\] = v \? v\[1\] : null;/.test(modulo) &&
     /fin = finNoche\(ayer\);\s*if \(fin === null\) return partes\(ahora\)\.hour < 7 \? ayer : hoy;\s*return ahora\.getTime\(\) <= fin \? ayer : hoy;/.test(modulo) &&
     /cargar\(\)\.then\(function \(\) \{ seguirReloj\(\);/.test(modulo),
     '«esta noche» cambia a la noche que viene cuando acaba su ventana (el Sol a −6° por la manana, la de los pasos), no a las 7 ni a mediodia; sin el motor, a las 7, y al cargarlo se vuelve a mirar');
  ok(/t0 = A\.MakeTime\(instanteLocal\(n\.fecha, 12, 0\)\)/.test(modulo) && /SearchAltitude\(S_, o, -1, t0, 1, 6\)/.test(modulo) && /SearchAltitude\(S_, o, -1, t0, 1, -4\)/.test(modulo),
     'las horas para fotos buscan el Sol a 6° y a −4° con el motor (hora dorada y azul, definicion de PhotoPills)');
}

/* ════════ 5. los niveles ════════ */
titulo('5. el instrumento de cada objeto, contra lo que dice cualquier guia');
{
  const o = id => D.objetos.find(x => x.id === id) || {};
  const d = id => D.dobles.find(x => x.id === id) || {};
  const esperado = [
    ['M31', 1, 'galaxia de Andromeda'], ['M42', 1, 'nebulosa de Orion'], ['M45', 1, 'Pleyades'], ['M44', 1, 'el Pesebre'],
    ['C14', 1, 'doble cumulo de Perseo'], ['M13', 2, 'cumulo de Hercules'], ['M57', 3, 'nebulosa del Anillo'], ['M1', 3, 'nebulosa del Cangrejo']];
  const mal = esperado.filter(([id, n]) => o(id).niv !== n).map(([id, n, nom]) => id + ' (' + nom + ') sale ' + o(id).niv + ' y no ' + n);
  ok(!mal.length, 'a simple vista M31, M42, M45, M44 y C14; con prismaticos M13; con telescopio M57 y M1', mal.join(' · '));
  ok(d('mizar-alcor').niv === 1 && d('albireo').niv === 2 && d('mizar').niv === 3,
     'Mizar y Alcor a simple vista, Albireo con prismaticos, Mizar A y B con telescopio',
     JSON.stringify(['mizar-alcor', 'albireo', 'mizar'].map(k => d(k).niv)));
  const tuc = o('C106');
  ok(tuc.id && tuc.niv === null && tuc.alt < 0, '47 Tucanae (C106) no sale en el catalogo: desde Izaña no asoma nunca (altura maxima ' + tuc.alt + '°)');
}

/* ════════ 11a. los satelites, sin navegador ════════ */
titulo('11a. la Estacion Espacial y los satelites: el motor SGP4, los elementos orbitales, el robot y el flujo');
{
  const pines = {};
  for (const m of lee('tools/satelites_fuentes.sh').matchAll(/^traer\s+(\w+)\s+\S+\s+([0-9a-f]{40})/gm)) pines[m[1]] = m[2];
  const cab = lee('vendor/satellite.js').slice(0, 800);
  ok(pines.satjs && cab.includes(pines.satjs) && /satellite\.js 7\.1\.0/.test(cab) && /MIT/.test(cab),
     'vendor/satellite.js dice venir del commit que fija tools/satelites_fuentes.sh (' + (pines.satjs || '?').slice(0, 10) + '), satellite.js 7.1.0, MIT', cab.slice(0, 100));
  ok(fs.existsSync(path.join(RAIZ, 'vendor', 'LICENSE-satellite.txt')) && /MIT License/.test(lee('vendor/LICENSE-satellite.txt')), 'y lleva su licencia, vendor/LICENSE-satellite.txt');
  const SAT = require(path.join(RAIZ, 'vendor', 'satellite.js'));
  ok(['twoline2satrec', 'propagate', 'sgp4', 'gstime', 'eciToEcf', 'ecfToLookAngles', 'eciToGeodetic', 'sunPos', 'shadowFraction', 'jday'].every(f => typeof SAT[f] === 'function') && SAT.version === '7.1.0',
     'carga en Node y trae lo que usa el panel (twoline2satrec, propagate, gstime, eciToEcf, ecfToLookAngles, sunPos, shadowFraction…), version ' + SAT.version);
  /* los 33 casos oficiales, con el motor del repositorio */
  const VER = JSON.parse(lee('tools/sgp4_verificacion.json'));
  ok(pines.pysgp4 && (VER.fuente || '').includes(pines.pysgp4) && VER.casos.length === 33 && VER.casos.filter(c => c.esperaError).length === 1,
     'tools/sgp4_verificacion.json: los 33 casos de verificacion de SGP4 (uno espera el error 3), del commit de python-sgp4 que fija satelites_fuentes.sh');
  let n = 0, peor = 0; const malos = [];
  for (const c of VER.casos) {
    const rec = SAT.twoline2satrec(c.l1, c.l2);
    if (c.esperaError) { n++; const r = SAT.sgp4(rec, 0); if (rec.error !== c.esperaError && r !== null) malos.push(c.satnum + ': esperaba el error ' + c.esperaError + ' y da ' + rec.error); continue; }
    for (const f of c.filas) {
      const r = SAT.sgp4(rec, f[0]); n++;
      if (!r || !r.position) { malos.push(c.satnum + ' @' + f[0] + ': sin resultado (error ' + rec.error + ')'); continue; }
      const d = Math.max(Math.abs(r.position.x - f[1]), Math.abs(r.position.y - f[2]), Math.abs(r.position.z - f[3]));
      const dv = Math.max(Math.abs(r.velocity.x - f[4]), Math.abs(r.velocity.y - f[5]), Math.abs(r.velocity.z - f[6]));
      peor = Math.max(peor, d);
      if (d > 1e-6 || dv > 1e-7) malos.push(c.satnum + ' @' + f[0] + ': ' + d.toExponential(2) + ' km, ' + dv.toExponential(2) + ' km/s');
    }
  }
  ok(!malos.length && n === 97, 'el motor da los ' + n + ' vectores de verificacion (posicion y velocidad TEME) a 1e-6 km y 1e-7 km/s; desviacion maxima ' + peor.toExponential(1) + ' km', malos.slice(0, 3).join(' · '));
  if (fs.existsSync(path.join(FUENTES_SAT, 'satjs', 'src', 'index.ts')) && fs.existsSync(path.join(FUENTES_SAT, 'pysgp4', 'sgp4', 'tcppver.out'))) {
    let salida = '', rc = 0;
    try { salida = execFileSync('node', [path.join(RAIZ, 'tools', 'satelites_construir.js'), FUENTES_SAT, '--comprobar'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }); }
    catch (e) { rc = e.status || 1; salida = String(e.stdout || '') + String(e.stderr || ''); }
    ok(rc === 0, 'vendor/satellite.js, su licencia y sgp4_verificacion.json son exactamente los que salen de las fuentes (satelites_construir.js --comprobar, todos los instantes de tcppver.out)', salida.trim().split('\n').slice(-3).join(' | '));
  } else nota('sin las fuentes en ' + FUENTES_SAT + ': no se recompila el motor (bash tools/satelites_fuentes.sh ' + FUENTES_SAT + '; hace falta tsc)');
  /* datos/satelites.json */
  const suma = l => { let t = 0; for (const ch of l.slice(0, 68)) { if (/\d/.test(ch)) t += +ch; else if (ch === '-') t += 1; } return t % 10; };
  const epocaTle = l1 => { const aa = +l1.slice(18, 20), anio = aa < 57 ? 2000 + aa : 1900 + aa, dias = parseFloat(l1.slice(20, 32)); return new Date(Date.UTC(anio, 0, 1) + (dias - 1) * 864e5); };
  const ESPERADOS = [[25544, 'iss'], [48274, 'tiangong'], [20580, 'hubble']];
  const malSat = [];
  (SATJSON.sat || []).forEach(x => {
    if (x.l1.length !== 69 || x.l2.length !== 69) malSat.push(x.clave + ': lineas de ' + x.l1.length + '/' + x.l2.length);
    if (x.l1[0] !== '1' || x.l2[0] !== '2' || +x.l1.slice(2, 7) !== x.id || +x.l2.slice(2, 7) !== x.id) malSat.push(x.clave + ': numero de catalogo');
    if (suma(x.l1) !== +x.l1[68] || suma(x.l2) !== +x.l2[68]) malSat.push(x.clave + ': suma de control');
    if (Math.abs(epocaTle(x.l1) - new Date(x.epoca)) > 1000) malSat.push(x.clave + ': epoca ' + x.epoca + ' y la linea dice ' + epocaTle(x.l1).toISOString());
    if (new Date(x.epoca) > new Date(SATJSON.obtenido)) malSat.push(x.clave + ': epoca posterior a «obtenido»');
    const rec = SAT.twoline2satrec(x.l1, x.l2); if (rec.error) malSat.push(x.clave + ': el motor no lo traga (error ' + rec.error + ')');
  });
  ok(Array.isArray(SATJSON.sat) && SATJSON.sat.length === 3 && ESPERADOS.every(([id, k]) => SATJSON.sat.some(x => x.id === id && x.clave === k)) && SATJSON.maxDias === 7 && /celestrak/i.test(SATJSON.fuente || '') && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(SATJSON.obtenido || '') && !malSat.length,
     'datos/satelites.json: la ISS (25544), Tiangong (48274) y el Hubble (20580), de CelesTrak, lineas de 69 caracteres con la suma de control, epoca la de la linea 1 (' + (SATJSON.sat || []).map(x => x.clave + ' ' + (x.epoca || '').slice(0, 16)).join(', ') + '), maxDias 7', malSat.join(' · '));
  const edad = (Date.now() - Math.max(...(SATJSON.sat || []).map(x => new Date(x.epoca).getTime()))) / 864e5;
  nota('los elementos del repositorio tienen ' + edad.toFixed(1) + ' dias' + (edad > 7 ? ': la app no ensenaria pasos con ellos hasta que el robot los renueve (.github/workflows/satelites.yml)' : ''));
  /* el robot, sin red: lo mismo que hay (no reescribe), una linea mal (no escribe), elementos mas viejos (se quedan los de antes) */
  {
    const os = require('os'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tgo-sat-')), tle = path.join(tmp, 'a.tle'), out = path.join(tmp, 'salida.json');
    const texto = SATJSON.sat.map(x => x.nombre + '\n' + x.l1 + '\n' + x.l2).join('\n') + '\n';
    const corre = (argumentos) => { const r = require('child_process').spawnSync('python3', ['-I', path.join(RAIZ, 'tools', 'satelites_traer.py')].concat(argumentos), { encoding: 'utf8' }); return { rc: r.status, txt: String(r.stdout || '') + String(r.stderr || '') }; };
    const ahora = new Date(new Date(SATJSON.obtenido).getTime() + 3600000).toISOString().replace(/\.\d{3}/, '');
    fs.writeFileSync(tle, texto);
    const r1 = corre(['--tle', tle, '--ahora', ahora, '--salida', out]);
    const escrito = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : null;
    ok(r1.rc === 0 && escrito && JSON.stringify(escrito.sat) === JSON.stringify(SATJSON.sat) && escrito.maxDias === 7 && escrito.obtenido === ahora,
       'el robot (satelites_traer.py --tle) escribe con esas lineas exactamente los mismos elementos que hay en datos/satelites.json', r1.txt.slice(-200));
    const r2 = corre(['--tle', tle, '--ahora', ahora, '--salida', out]);
    ok(r2.rc === 0 && /sin elementos nuevos/.test(r2.txt) && JSON.parse(fs.readFileSync(out, 'utf8')).obtenido === ahora, 'con los mismos elementos no reescribe el fichero (el robot no deja commits vacios)', r2.txt.slice(-200));
    const mala = texto.replace(SATJSON.sat[0].l2, SATJSON.sat[0].l2.slice(0, 20) + (SATJSON.sat[0].l2[20] === '5' ? '6' : '5') + SATJSON.sat[0].l2.slice(21));
    fs.writeFileSync(tle, mala);
    const antes = fs.readFileSync(out, 'utf8'), r3 = corre(['--tle', tle, '--ahora', ahora, '--salida', out]);
    ok(r3.rc !== 0 && /suma de control/.test(r3.txt) && fs.readFileSync(out, 'utf8') === antes, 'con una cifra cambiada en una linea (la suma de control ya no cuadra) sale con error y no toca el fichero', r3.txt.slice(-200));
    /* tres dias antes, tambien en los primeros dias del año: la epoca va en año y dia del año, y el 27001 menos tres es el 26363. Hasta el
       2-1-2027 se le restaba solo al dia, con un tope de 1: con elementos del dia 1 salian los mismos, y el robot decia, con razon, que no habia nuevos */
    const l1v = SATJSON.sat[1].l1, atras = new Date(Date.UTC(2000 + +l1v.slice(18, 20), 0, +l1v.slice(20, 23) - 3)), anioV = atras.getUTCFullYear(), diaV = (atras - Date.UTC(anioV, 0, 1)) / 864e5 + 1;
    const vieja = texto.replace(l1v, l1v.slice(0, 18) + String(anioV % 100).padStart(2, '0') + String(diaV).padStart(3, '0') + l1v.slice(23));
    const arregla = l => { let t = 0; for (const ch of l.slice(0, 68)) { if (/\d/.test(ch)) t += +ch; else if (ch === '-') t += 1; } return l.slice(0, 68) + (t % 10); };
    const viejaOk = vieja.split('\n').map(l => l.startsWith('1 ') || l.startsWith('2 ') ? arregla(l) : l).join('\n');
    fs.writeFileSync(tle, viejaOk);
    const r4 = corre(['--tle', tle, '--ahora', ahora, '--salida', out]);
    const tras = JSON.parse(fs.readFileSync(out, 'utf8'));
    ok(r4.rc === 0 && /mas viejos que los que hay/.test(r4.txt) && tras.sat[1].l1 === SATJSON.sat[1].l1, 'con elementos de tres dias antes para uno, avisa y se queda con los que habia', r4.txt.slice(-200));
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  /* el flujo, el service worker y el modulo */
  const wf = lee('.github/workflows/satelites.yml');
  ok((wf.match(/^\s+- cron: '/gm) || []).length === 2 && /workflow_dispatch/.test(wf) && /python3 tools\/satelites_traer\.py/.test(wf) && /git add datos\/satelites\.json/.test(wf) && /contents: write/.test(wf) && /concurrency:/.test(wf),
     '.github/workflows/satelites.yml: dos lineas de cron y a mano, corre el robot, guarda solo datos/satelites.json, con permiso de escritura y sin solaparse');
  const sw = lee('sw.js');
  ok(/'\.\/vendor\/satellite\.js'/.test(sw) && /'\.\/datos\/satelites\.json'/.test(sw) && /endsWith\('\/datos\/satelites\.json'\)/.test(sw),
     'sw.js: el motor y los elementos van en el precache, y los elementos se piden primero a la red (si la hay) para tenerlos frescos');
  ok(/var SAT_MIN_ALT = 10, SAT_SOL_BAJO = -6/.test(modulo) && /pedir\('\.\/datos\/satelites\.json'\)/.test(modulo) && /s\.src = '\.\/vendor\/satellite\.js'/.test(modulo) && !/https?:\/\/[^'"\s]*celestrak/i.test(modulo),
     'el modulo: 10° y Sol a −6°, lee los elementos y el motor de su propio dominio y no llama a CelesTrak desde el movil');
  ok(!/vendor\/satellite\.js/.test(index.replace(/<!--[\s\S]*?-->/g, '')), 'vendor/satellite.js no va en ninguna etiqueta de arranque de index.html (se pide al abrir el panel)');
  ok(/SAT_WP = \{ iss: \['International Space Station'\], tiangong: \['Tiangong space station'\], hubble: \['Hubble Space Telescope'\] \}/.test(modulo), 'la ficha pide a Wikipedia los articulos que son (International Space Station, Tiangong space station, Hubble Space Telescope)');
}

/* ════════ 12a. la noche guiada y el sistema solar, sin navegador ════════ */
titulo('12a. la noche guiada y el sistema solar hoy: los elementos de la JPL y lo fijo del modulo');
const ELEM = JSON.parse(lee('tools/elementos_planetas.json'));
/* la posicion heliocentrica con los elementos keplerianos de la JPL (Standish), en la ecliptica J2000: lo que la pagina de la JPL explica, tal cual */
function standish(nombre, fecha) {
  const el = ELEM.cuerpos[nombre], RAD = Math.PI / 180, jd = fecha.getTime() / 864e5 + 2440587.5, T = (jd - 2451545.0) / 36525;
  const a = el[0] + el[1] * T, e = el[2] + el[3] * T, I = el[4] + el[5] * T, L = el[6] + el[7] * T, wb = el[8] + el[9] * T, O = el[10] + el[11] * T;
  const w = wb - O; const M = ((L - wb) % 360 + 540) % 360 - 180, es = e / RAD; let En = M + es * Math.sin(M * RAD);
  for (let i = 0; i < 60; i++) { const dE = (M - (En - es * Math.sin(En * RAD))) / (1 - e * Math.cos(En * RAD)); En += dE; if (Math.abs(dE) < 1e-8) break; }
  const xp = a * (Math.cos(En * RAD) - e), yp = a * Math.sqrt(1 - e * e) * Math.sin(En * RAD);
  const cw = Math.cos(w * RAD), sw = Math.sin(w * RAD), cO = Math.cos(O * RAD), sO = Math.sin(O * RAD), cI = Math.cos(I * RAD), sI = Math.sin(I * RAD);
  const x = (cw * cO - sw * sO * cI) * xp + (-sw * cO - cw * sO * cI) * yp, y = (cw * sO + sw * cO * cI) * xp + (-sw * sO + cw * cO * cI) * yp, z = sw * sI * xp + cw * sI * yp;
  return { x, y, z, r: Math.hypot(x, y, z), lon: (Math.atan2(y, x) / RAD + 360) % 360 };
}
{
  const cuerpos = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'];
  ok(/ssd\.jpl\.nasa\.gov\/planets\/approx_pos/.test(ELEM.fuente || '') && cuerpos.every(b => Array.isArray(ELEM.cuerpos[b]) && ELEM.cuerpos[b].length === 12 && ELEM.cuerpos[b].every(Number.isFinite)) && ELEM.columnas.length === 12,
     'tools/elementos_planetas.json: los ocho planetas con sus 12 numeros (Tabla 1 de la JPL, 1800-2050), con la pagina de donde salen');
  /* la Tierra: afelio y perihelio de la tabla, 0,983 y 1,017 UA; y Mercurio excentrico (0,206) */
  const tierra = ELEM.cuerpos.Earth, merc = ELEM.cuerpos.Mercury;
  ok(Math.abs(tierra[0] * (1 - tierra[2]) - 0.9833) < 0.001 && Math.abs(tierra[0] * (1 + tierra[2]) - 1.0167) < 0.001 && Math.abs(merc[2] - 0.2056) < 0.001,
     'y dicen lo que dice cualquier libro: la Tierra entre 0,983 y 1,017 UA del Sol, Mercurio con excentricidad 0,206');
  /* los periodos con que el modulo muestrea cada orbita, contra la tercera ley de Kepler con la a de la JPL */
  const per = literal(modulo, 'var SIS_PERIODO = {') || {};
  const malP = cuerpos.filter(b => !per[b] || Math.abs(per[b] / (365.25636 * Math.pow(ELEM.cuerpos[b][0], 1.5)) - 1) > 0.005).map(b => b + ' ' + per[b]);
  ok(!malP.length && Object.keys(per).length === 8, 'los periodos siderales del modulo (SIS_PERIODO) cumplen la tercera ley de Kepler con la a de la JPL a menos del 0,5 %', malP.join(', '));
  ok(/A\.HelioVector\(A\.Body\[b\], t\)/.test(modulo) && /Rotation_EQJ_ECL\(\)/.test(modulo) && /A\.ObserverVector\(t, obs\(\), false\)/.test(modulo) && /SIS_CUERPOS = \['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'\]/.test(modulo),
     'el modulo saca las posiciones de HelioVector giradas a la ecliptica J2000, y Tenerife de ObserverVector; los ocho planetas');
  ok(/'tgo_cielo_brillo'/.test(modulo) && /'tgo_cielo_rojo_pista'/.test(modulo) && /setProperty\('--cielo-brillo'/.test(modulo) && /brightness\(var\(--cielo-brillo, 0\.82\)\)/.test(index) && /setAttribute\('content', '#2a0000'\)/.test(modulo),
     'la luz roja: el brillo y la pista se guardan en el movil, el filtro lee --cielo-brillo y la barra del sistema se pone en rojo oscuro');
  ok(/FICHEROS_PANEL = \['\.\/index\.html', '\.\/modulos\/cielo\.js', '\.\/vendor\/astronomy\.browser\.min\.js', '\.\/datos\/cielo\.json', '\.\/vendor\/satellite\.js', '\.\/datos\/satelites\.json'\]/.test(modulo),
     'la comprobacion de la cache mira los seis ficheros del panel (los mismos que precachea sw.js)');
  const CORE = (lee('sw.js').match(/const CORE = \[([\s\S]*?)\];/) || [, ''])[1];
  ok(['./index.html', './modulos/cielo.js', './vendor/astronomy.browser.min.js', './datos/cielo.json', './vendor/satellite.js', './datos/satelites.json'].every(f => CORE.includes("'" + f + "'")), 'y los seis estan en el CORE de sw.js');
}

/* ════════ 13a. las curiosidades: las cifras de la NASA y lo que dicen las frases ════════ */
titulo('13a. las curiosidades y la ficha del planeta: datos/planetas.json, su copia en el modulo y las frases');
const PLJ = JSON.parse(lee('datos/planetas.json'));
{
  const m = modulo.match(/var CIELO_PLANETAS = (\{.*\});\n/);
  let copia = null; try { copia = m && JSON.parse(m[1]); } catch (e) {}
  ok(copia && JSON.stringify(copia.cuerpos) === JSON.stringify(PLJ.cuerpos) && JSON.stringify(copia.sol) === JSON.stringify(PLJ.sol) && copia.fecha === PLJ.fecha,
     'CIELO_PLANETAS (modulos/cielo.js) es la copia exacta de datos/planetas.json (los nueve cuerpos y el Sol, con su fecha)');
  ok(/nssdc\.gsfc\.nasa\.gov\/planetary\/factsheet\/index\.html/.test(PLJ.url) && /^\d{4}-\d{2}-\d{2}$/.test(PLJ.fecha) && /sunfact\.html/.test(PLJ.sol.url) && /^\d{4}-\d{2}-\d{2}$/.test(PLJ.sol.fecha) && /^\d{4}-\d{2}-\d{2}$/.test(PLJ.leido),
     'el JSON dice de donde sale cada tabla (Planetary Fact Sheet y Sun Fact Sheet de la NSSDCA), de cuando es y cuando se leyo: ' + PLJ.fecha + ' / ' + PLJ.sol.fecha + ', leido el ' + PLJ.leido);
  const C = PLJ.cuerpos, PLANETAS = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'];
  const campos = ['diametro_km', 'gravedad_ms2', 'rotacion_h', 'dia_h', 'periodo_d', 'periodo_sideral_d', 'temp_c', 'oblicuidad_deg', 'lunas', 'anillos', 'velocidad_kms', 'masa_e24kg', 'densidad_kgm3'];
  const faltan = PLANETAS.filter(b => !C[b] || campos.some(k => C[b][k] === undefined || C[b][k] === null)).concat(!C.Moon || campos.filter(k => k !== 'periodo_sideral_d').some(k => C.Moon[k] === undefined || C.Moon[k] === null) ? ['Moon'] : []);
  ok(!faltan.length, 'los ocho planetas y la Luna con los campos que usan la ficha y las curiosidades', faltan.join(', '));
  /* los periodos orbitales de la NASA contra Kepler con la a de la JPL (elementos_planetas.json): P = 365,25636 · a^1,5 */
  const malK = PLANETAS.filter(b => !C[b].periodo_sideral_d || Math.abs(C[b].periodo_sideral_d / (365.25636 * Math.pow(ELEM.cuerpos[b][0], 1.5)) - 1) > 0.002).map(b => b + ' ' + C[b].periodo_sideral_d);
  ok(!malK.length, 'los ocho periodos siderales de la NASA (hoja de cada planeta) cumplen la tercera ley de Kepler con la a de la JPL a menos del 0,2 % (dos fuentes distintas, la misma fisica)', malK.join(', '));
  const malTrop = PLANETAS.filter(b => { const q = C[b].periodo_d / C[b].periodo_sideral_d; return !(q > 0.99 && q < 1.001); }).map(b => b + ' ' + C[b].periodo_d + '/' + C[b].periodo_sideral_d);
  ok(!malTrop.length && /anioDe\(p\)/.test(modulo) && /periodo_sideral_d \|\| p\.periodo_d/.test(modulo), 'la tabla resumen trae el periodo tropico (igual o algo menor, Neptuno 59.800 frente a 60.189); la app enseña como «un año» el sideral', malTrop.join(', '));
  /* la distancia media al Sol de la NASA contra la a de la JPL (menos del 1 %) */
  const malD = PLANETAS.filter(b => Math.abs(C[b].dist_sol_mkm / (ELEM.cuerpos[b][0] * 149.597870) - 1) > 0.01).map(b => b + ' ' + C[b].dist_sol_mkm);
  ok(!malD.length, 'y la distancia media al Sol de la NASA coincide con la a de la JPL a menos del 1 %', malD.join(', '));
  /* lo que afirma cada frase, en los numeros de los que sale */
  const min = k => PLANETAS.reduce((a, b) => C[b][k] < C[a][k] ? b : a), max = k => PLANETAS.reduce((a, b) => C[b][k] > C[a][k] ? b : a);
  const afirma = [
    [min('diametro_km') === 'Mercury' && max('velocidad_kms') === 'Mercury', 'Mercurio «el mas pequeño y el mas rapido»'],
    [Math.abs(C.Mercury.dia_h / 24 / C.Mercury.periodo_sideral_d - 2) < 0.005, 'el dia solar de Mercurio dura «dos de sus años», justos con el año sideral que enseña la app (' + (C.Mercury.dia_h / 24 / C.Mercury.periodo_sideral_d).toFixed(3) + ')'],
    [C.Venus.rotacion_h < 0 && C.Venus.oblicuidad_deg > 170 && PLANETAS.filter(b => C[b].rotacion_h < 0).join() === 'Venus,Uranus' && Math.abs(C.Venus.rotacion_h) / 24 > C.Venus.periodo_d && max('temp_c') === 'Venus' && C.Venus.temp_c > C.Mercury.temp_c && C.Venus.presion_bar > 50,
     'Venus «gira al reves, como Urano» (en la tabla solo ellos dos rotan en negativo), su vuelta dura mas que su año, «el mas caliente, mas que Mercurio», 92 bares'],
    [Math.abs(C.Mars.dia_h - 24) < 1 && C.Mars.lunas === 2, 'Marte: dia «casi como el nuestro», dos lunas'],
    [max('diametro_km') === 'Jupiter' && min('dia_h') === 'Jupiter', 'Jupiter «el mayor» y «el que mas deprisa gira»'],
    [C.Saturn.densidad_kgm3 < 1000 && max('lunas') === 'Saturn', 'Saturno «menos denso que el agua» y con mas lunas que ninguno'],
    [C.Uranus.oblicuidad_deg > 90 && C.Uranus.oblicuidad_deg < 100 && Math.abs(C.Earth.oblicuidad_deg - 23.4) < 0.1, 'Urano «tumbado» (97,8°) frente a los 23° de la Tierra'],
    [max('dist_sol_mkm') === 'Neptune' && min('temp_c') === 'Neptune' && Math.abs(C.Neptune.dist_sol_mkm * 1e6 / 299792.458 / 3600 - 4.18) < 0.05, 'Neptuno «el mas lejano» y «el mas frio»; su luz tarda 4 h 11 min'],
    [Math.abs(C.Moon.rotacion_h / 24 - C.Moon.periodo_d) < 0.05, 'la Luna: rotacion igual a su periodo orbital («la misma cara»)'],
    [Math.abs(C.Earth.velocidad_kms * 4 - 119) < 5, 'la Tierra recorre «mas de cien kilometros» en los segundos de leer una frase (29,8 km/s)'],
    [Math.abs(PLJ.sol.radio_x_tierra - 109.2) < 0.01 && PLJ.sol.masa_x_tierra === 332900 && Math.abs(PLJ.sol.rotacion_h / 24 - 25.4) < 0.05 && Math.abs(PLJ.sol.temp_k - 273.15 - 5500) < 60,
     'el Sol: 109 radios terrestres, 332.900 masas, 25,4 dias de rotacion, unos 5.500 °C'],
    [PLJ.sol.masa_e24kg / (PLJ.sol.masa_e24kg + PLANETAS.reduce((a, b) => a + C[b].masa_e24kg, 0)) > 0.99, 'y «mas del 99 %» de la masa del sistema solar (Sol frente a Sol + ocho planetas)']
  ];
  const malA = afirma.filter(x => !x[0]).map(x => x[1]);
  ok(!malA.length, 'las ' + afirma.length + ' comparaciones de las curiosidades se cumplen en las cifras de la NASA de las que salen', malA.join(' · '));
  /* las lluvias: el cuerpo padre del catalogo (IMO) y lo que dicen las frases */
  const LL = {}; D.lluvias.forEach(l => { LL[l.id] = l; });
  const padre = id => (LL[id].padre || [])[0] || '';
  const esCometa = p => /^(\d+P|[PCDXI])\//.test(p);
  const malLl = [];
  if (esCometa(padre('QUA')) || !/2003 EH1/.test(padre('QUA'))) malLl.push('QUA: ' + padre('QUA'));
  if (esCometa(padre('GEM')) || !/3200/.test(padre('GEM'))) malLl.push('GEM: ' + padre('GEM'));
  ['LYR', 'ETA', 'SDA', 'CAP', 'PER', 'DRA', 'ORI', 'LEO', 'URS'].forEach(id => { if (!esCometa(padre(id))) malLl.push(id + ': ' + padre(id)); });
  ['ETA', 'ORI'].forEach(id => { if (!/1P\/Halley/.test(padre(id))) malLl.push(id + ' no es de Halley'); });
  if (!/109P/.test(padre('PER')) || !/55P/.test(padre('LEO')) || !/21P/.test(padre('DRA')) || !/8P\/Tuttle/.test(padre('URS')) || !/96P/.test(padre('SDA')) || !/C\/1861 G1/.test(padre('LYR')) || !/169P/.test(padre('CAP'))) malLl.push('un cuerpo padre no es el de la NASA/IMO');
  ok(!malLl.length, 'el cuerpo padre de las once lluvias (lista de la IMO, en el catalogo) es el que dice la NASA: dos asteroides (2003 EH1, Faeton) y nueve cometas, Halley dos veces', malLl.join(' · '));
  const vmin = D.lluvias.reduce((a, l) => l.v < a.v ? l : a), vmax = D.lluvias.reduce((a, l) => l.v > a.v ? l : a);
  ok(vmin.id === 'DRA' && vmax.id === 'LEO' && LL.ETA.v >= 60 && LL.ORI.v >= 60, 'las Draconidas son «las mas lentas de esta lista» (' + vmin.v + ' km/s), las Leonidas «las mas rapidas de esta lista» (' + vmax.v + '), Eta Acuaridas y Orionidas a 60 o mas');
  /* las fuentes de cada curiosidad, en el modulo: https, y una por lluvia */
  const urls = (modulo.match(/FUENTES_LLU = \{([\s\S]*?)\n  \};/) || [, ''])[1];
  const sinFuente = D.lluvias.map(l => l.id).filter(id => !new RegExp('\\n    ' + id + ': \\[').test(urls));
  ok(!sinFuente.length && !/http:\/\//.test(urls), 'las once lluvias tienen su fuente (NASA, AMS, Wikipedia, UCM), todas https', sinFuente.join(', '));
  const txt = tablaModulo('CIELO_UI') || {};
  const cur = Object.keys(txt).filter(k => /^cieloCur(?!Fuente|Con[A-Z])[A-Z]/.test(k));   // las 88 de las constelaciones (cieloCurCon*) van en la parte 14a
  ok(cur.length === 26, '26 curiosidades en CIELO_UI (Sol, Luna, ocho planetas, tres satelites, once lluvias, el sur y la Polar)', cur.length + ': ' + cur.join(' '));
  ok(/'Cur' \+ c\.cuerpo/.test(modulo) && /'Cur' \+ l\.id/.test(modulo) && /SearchLunarApsis/.test(modulo) && /NextLunarApsis/.test(modulo) && /DEC_SUR = -40/.test(modulo) && /HIP_POLAR = 11767/.test(modulo),
     'el modulo saca la curiosidad del cuerpo y de la lluvia por su clave, el perigeo y el apogeo del motor, y el sur desde -40° de declinacion; la Polar por su HIP');
}

/* ════════ 14a. las 88 constelaciones: el JSON, su copia y lo que dicen las filas ════════ */
titulo('14a. las 88 constelaciones: datos/constelaciones.json, su copia en el modulo, las areas, los origenes');
{
  const CJ = JSON.parse(lee('datos/constelaciones.json'));
  const m = modulo.match(/var CIELO_CONS = (\{.*\});\n/);
  let copia = null; try { copia = m && JSON.parse(m[1]); } catch (e) {}
  const sinCitas = o => { const r = {}; for (const [a, c] of Object.entries(o)) { const x = Object.assign({}, c); delete x.cita; r[a] = x; } return r; };
  ok(copia && JSON.stringify(copia.con) === JSON.stringify(sinCitas(CJ.con)) && copia.leido === CJ.leido, 'CIELO_CONS (modulos/cielo.js) es la copia exacta de datos/constelaciones.json sin las citas (88 constelaciones)');
  const abs = Object.keys(CJ.con), cat = Object.keys(D.con);
  ok(abs.length === 88 && abs.every(a => D.con[a]) && cat.every(a => CJ.con[a]), 'las 88 abreviaturas son las del catalogo (datos/cielo.json)');
  const suma = abs.reduce((t, a) => t + CJ.con[a].area, 0);
  ok(Math.abs(suma - 41252.96) < 0.1, 'las 88 areas suman la esfera entera: ' + suma.toFixed(3) + ' grados cuadrados (4π sr = 41.252,96)');
  const porArea = abs.slice().sort((a, b) => CJ.con[b].area - CJ.con[a].area);
  const malR = porArea.filter((a, i) => CJ.con[a].rango !== i + 1);
  ok(!malR.length && CJ.con.Hya.rango === 1 && CJ.con.Cru.rango === 88, 'los puestos van del 1 (Hydra, ' + CJ.con.Hya.area + ') al 88 (Crux, ' + CJ.con.Cru.area + ') en el orden de las areas', malR.join(', '));
  const ORI = { ptolomeo: [47, null], keyser: [12, 1598], plancius: [4, null], hevelius: [7, 1690], lacaille: [14, 1756], argo: [3, 1756], vopel: [1, 1536] };
  const cuenta = {}; abs.forEach(a => { cuenta[CJ.con[a].origen] = (cuenta[CJ.con[a].origen] || 0) + 1; });
  const malO = abs.filter(a => { const c = CJ.con[a], o = ORI[c.origen]; return !o || (o[1] !== null && c.anio !== o[1]) || (c.origen === 'ptolomeo' && c.anio !== null) || (c.origen === 'plancius' && ![1589, 1592, 1613].includes(c.anio)); });
  ok(!malO.length && Object.keys(ORI).every(k => cuenta[k] === ORI[k][0]), 'el origen de cada una es una de siete categorias y el año cuadra: ' + Object.entries(cuenta).map(x => x.join(' ')).join(', '), malO.join(', '));
  ok(['Pup', 'Vel', 'Car'].every(a => CJ.con[a].origen === 'argo') && CJ.con.Com.origen === 'vopel' && CJ.con.Cru.anio === 1589 && CJ.con.Col.anio === 1592 && CJ.con.Cam.anio === 1613 && CJ.con.Mon.anio === 1613,
     'Puppis, Vela y Carina vienen de Argo Navis; Coma Berenices de Vopel; Crux 1589, Columba 1592, Camelopardalis y Monoceros 1613 (Plancius)');
  /* la estrella mas brillante de la lista de la UAI contra la del catalogo (HYG): el mismo nombre cuando el catalogo lo tiene */
  const iau = {}; for (const [h, n] of Object.entries(D.nombresIAU || {})) iau[Number(h)] = n;
  const est = {}; D.estrellas.forEach(e => { est[e.h] = e.n; });
  const norm = x => String(x).toLowerCase().replace(/[^a-z]/g, '');
  const excep = { Cas: 'γ Cas (variable, mag. 2,15 en HYG) frente a Schedar (2,24): las dos valen', Lib: 'Zubeneschamali (UAI) / Zubeneschemali (la tabla): la misma estrella',
                  Cen: 'Alpha Centauri (la tabla nombra el sistema) / Rigil Kentaurus (UAI, su estrella principal, α¹ Cen): la misma' };
  const malB = [], comparadas = [];
  for (const a of abs) {
    const b = CJ.con[a].brillante, alfa = D.con[a].alfa, n = iau[alfa] || est[alfa];
    if (/^[α-ω]/.test(b) || !n) continue;
    comparadas.push(a);
    if (norm(n) !== norm(b) && !excep[a]) malB.push(a + ': ' + b + ' / ' + n);
  }
  /* 51 comparadas: de las 88, 24 dan la mas brillante con letra griega y 13
     con un nombre que el catalogo no lleva (no salen desde Tenerife o la UAI
     las nombro en 2023-2025: Paradys, Xami, Uridim, Alaybasan...) */
  ok(!malB.length && comparadas.length >= 50, 'la estrella mas brillante de la lista de la UAI es la del catalogo en las ' + comparadas.length + ' que el catalogo nombra (salvo ' + Object.keys(excep).join(', ') + ', explicadas)', malB.join(' · '));
  /* de donde sale cada curiosidad: la pagina de Star Tales (Ian Ridpath) que se
     leyo; Corvus y Crater comparten una; Orion, cuya pagina no se dejo leer,
     sale de Wikipedia (ridpath null, wiki) */
  const pag = a => CJ.con[a].ridpath || CJ.con[a].wiki;
  const malU = abs.filter(a => { const c = CJ.con[a]; return c.ridpath ? (!/^https:\/\/www\.ianridpath\.com\/startales\/[a-z]+\.html?$/.test(c.ridpath) || !!c.wiki) : !/^https:\/\/en\.wikipedia\.org\/wiki\/\S+$/.test(c.wiki || ''); });
  ok(!malU.length && abs.filter(a => !CJ.con[a].ridpath).join() === 'Ori' && CJ.con.Crv.ridpath === CJ.con.Crt.ridpath && new Set(abs.map(pag)).size === 87,
     'cada una con la pagina de su curiosidad: Star Tales (Ian Ridpath) en 87 (Corvus y Crater comparten la suya) y Wikipedia en Orion: 87 paginas', malU.join(', '));
  ok(CJ.fuentes && /\/IAU_designated_constellations$/.test(CJ.fuentes.origen) && /\/IAU_designated_constellations_by_solid_angle$/.test(CJ.fuentes.area),
     'las dos tablas de la UAI en Wikipedia (el origen y el tamaño) estan en el JSON, y la ficha las enlaza');
  /* las fuentes de mas: la pagina de Wikipedia de una estrella cuya curiosidad
     corrige a Star Tales con un nombre que la UAI aprobo despues */
  const conMas = abs.filter(a => CJ.con[a].mas);
  const malMas = conMas.filter(a => !CJ.con[a].mas.every(f => Array.isArray(f) && f.length === 2 && /^Wikipedia: /.test(f[0]) && /^https:\/\/en\.wikipedia\.org\/wiki\/\S+$/.test(f[1])));
  ok(!malMas.length && conMas.join() === 'Lup,Tri', 'Lupus y Triangulum llevan ademas la pagina de su estrella mas brillante (Uridim, 2024; Alaybasan, 2025)', malMas.join(', ') + ' / ' + conMas.join(', '));
  const txt = CIELO_UI;
  const sinFila = abs.filter(a => !txt['cieloCurCon' + a] || IDI.some(l => !txt['cieloCurCon' + a][l]));
  ok(!sinFila.length, 'las 88 filas cieloCurCon* existen en los ' + IDI.length + ' idiomas (y la parte 3 ya miro sus once idiomas)', sinFila.join(', '));
  /* un fichero por idioma (22-10-2026, tarde): las 88 van ahi y solo ahi */
  const claves88 = abs.map(a => 'cieloCurCon' + a);
  const malIdi = IDI.filter(l => { let d = null; try { d = JSON.parse(lee('idiomas/cielo/' + l + '.json')); } catch (e) {}
    return !d || Object.keys(d).join() !== claves88.join() || Object.values(d).some(v => typeof v !== 'string' || !v.trim() || /[<>]/.test(v)); });
  ok(!malIdi.length, 'idiomas/cielo/<l>.json en los ' + IDI.length + ' idiomas: las 88 claves en el orden de CIELO_CONS, cada una un texto sin etiquetas', malIdi.join(', '));
  const quedan = (modulo.match(/^\s*"cieloCurCon[A-Za-z]+"\s*:/gm) || []).length;
  ok(quedan === 0 && FILAS_EN_MODULO + 88 === Object.keys(CIELO_UI).length, 'y ninguna se queda en modulos/cielo.js: nadie las baja dos veces (CIELO_UI, ' + FILAS_EN_MODULO + ' filas)', quedan + ' filas cieloCurCon en el modulo');
  const sinCita = abs.filter(a => typeof CJ.con[a].cita !== 'string' || CJ.con[a].cita.length < 40 || !/«[^»]+»/.test(CJ.con[a].cita) || !/^(Star Tales, |Orion: )/.test(CJ.con[a].cita));
  ok(!sinCita.length && copia && abs.every(a => copia.con[a] && copia.con[a].cita === undefined), 'cada una con su cita en datos/constelaciones.json (lo que dice su pagina, entre «»), y la copia del modulo sin las citas', sinCita.join(', '));
  ok(/function rutaCurCon\(l\) \{ return '\.\/idiomas\/cielo\/' \+ l \+ '\.json'; \}/.test(modulo) && /var t = CUR_CON\[lang\(\)\];\s*if \(!t\) \{ S\.conFalta = true; cargarCurCon\(\); return null; \}/.test(modulo) && /cargarCurCon\(\);\n  \}\n  function cerrar\(\)/.test(modulo),
     'el modulo pide idiomas/cielo/<idioma de quien mira>.json al abrir el panel y, mientras no llega, la ficha sale sin curiosidad: nunca la de otro idioma');
  ok(/FICHEROS_PANEL\.concat\(\[rutaCurCon\(lang\(\)\)\]\)/.test(modulo), '«Antes de subir al Teide» cuenta tambien el fichero de las curiosidades del idioma');
  const RE_SW = '/\\/(idiomas\\/(etiquetas\\/|cielo\\/)?|faq\\/)[a-z]{2,3}\\.json$/';
  const reSw = /\/(idiomas\/(etiquetas\/|cielo\/)?|faq\/)[a-z]{2,3}\.json$/;
  ok(lee('sw.js').includes(RE_SW) && IDI.every(l => reSw.test('/tenerife-go/idiomas/cielo/' + l + '.json')) && !reSw.test('/tenerife-go/idiomas/cielo/fuentes.json'),
     'el service worker las sirve red primero y las guarda, como idiomas/<l>.json: en el Teide estan');
  const F = require('./fuente'), pi = F.porIdioma();
  ok(pi.length === 1 && pi[0].nombre === 'IDIOMAS_CIELO' && (pi[0].texto.match(/^    "cieloCurCon/gm) || []).length === 88 && F.html().includes('var IDIOMAS_CIELO = {'),
     'tools/fuente.js las junta en IDIOMAS_CIELO, 88 filas de once idiomas, para las herramientas que barren el fuente');
  /* lo que las curiosidades dicen de Tenerife, contra el catalogo: la latitud
     del observatorio (datos/cielo.json, obs) y la declinacion de cada estrella.
     Culminacion al sur: 90 - lat + dec; paso por debajo del polo: dec - (90 - lat).
     Una frase nueva que nombre Tenerife sin entrar en esta tabla, sale en rojo. */
  const LAT = D.obs.lat, culm = dec => 90 - LAT + dec, bajo = dec => dec - (90 - LAT);
  const est1 = n => (D.estrellas.find(e => e.n === n) || {}).dec;
  const bay = b => (D.est.find(e => e[6] === b) || [])[1];
  const c80 = (D.objetos.find(o => o.id === 'C80') || {}).dec;
  const cruz = [].concat(...(D.lin.Cru || [])).map(q => culm(q[1])).sort((x, y) => x - y);
  const carro = ['α UMa', 'β UMa', 'γ UMa', 'δ UMa', 'ε UMa', 'ζ UMa', 'η UMa'].map(bay);
  const TF = {
    Car: [culm(est1('Canopus')) > 3 && culm(est1('Canopus')) < 15, 'Canopus culmina a ' + culm(est1('Canopus')).toFixed(1) + '° («asoma unos grados»)'],
    Cen: [culm(est1('Rigil Kentaurus')) > 0 && culm(est1('Rigil Kentaurus')) < 2 && Math.round(culm(c80)) === 14,
          'Rigil Kentaurus a ' + culm(est1('Rigil Kentaurus')).toFixed(1) + '° («apenas roza») y Omega Centauri a ' + culm(c80).toFixed(1) + '° («unos 14°»)'],
    Cru: [cruz.length === 4 && cruz[0] < 0 && cruz.slice(1).every(x => x > 0 && x < 5), 'la Cruz culmina a ' + cruz.map(x => x.toFixed(1)).join(', ') + '°: asoman tres, a menos de 5°, y Acrux no sale'],
    UMa: [carro.every(d => typeof d === 'number') && carro.some(d => bajo(d) < 0), 'del Carro se ponen ' + carro.filter(d => bajo(d) < 0).length + ' de sus 7 estrellas («una parte se esconde»)']
  };
  /* «ninguna tiene nombre»: solo si la lista de la UAI da su estrella mas
     brillante con letra griega (sin nombre propio). Star Tales es de antes de
     los nombres de 2022-2025, y asi salieron Uridim (Lupus) y Alaybasan
     (Triangulum), que la fila decia sin nombre. */
  const SIN_NOMBRE = /ninguna (?:de sus estrellas )?tiene nombre|no tiene nombre/;
  const dicenSin = abs.filter(a => SIN_NOMBRE.test((txt['cieloCurCon' + a] || {}).es || ''));
  const malSin = dicenSin.filter(a => !/^[α-ω]/.test(CJ.con[a].brillante));
  ok(!malSin.length && dicenSin.length >= 3, 'las ' + dicenSin.length + ' que dicen que sus estrellas no tienen nombre (' + dicenSin.join(', ') + ') tienen la mas brillante con letra griega en la lista de la UAI', malSin.map(a => a + ': ' + CJ.con[a].brillante).join(', '));
  const conTF = abs.filter(a => /Tenerife/.test((txt['cieloCurCon' + a] || {}).es || ''));
  const malTF = conTF.filter(a => !TF[a] || !TF[a][0]);
  ok(!malTF.length && conTF.join() === Object.keys(TF).join() && /14°/.test((txt.cieloCurConCen || {}).es || ''),
     'lo que dicen de Tenerife lo confirma el catalogo (latitud ' + LAT + '): ' + Object.values(TF).map(x => x[1]).join(' · '), 'mal: ' + malTF.join(', ') + ' · nombran Tenerife: ' + conTF.join(', '));
  ok(/datosConstelacion\(c\.ab, L\)/.test(modulo) && /datosConstelacion\(x\.ab, d\)/.test(modulo) && /curiosidadConstelacion\(c\.ab\)/.test(modulo),
     'la ficha y el catalogo llevan el origen y el tamaño, y la curiosidad sale por la abreviatura');
}

/* ════════ 15a. la noche guiada en voz alta, sin navegador ════════ */
titulo('15a. la noche guiada en voz alta: el lector de index.html, las voces del dispositivo y el plural de lo que se oye');
{
  /* el lector de los lugares (AUDIO-GUIA) es el que presta las voces */
  const LOCALE = literal(index, 'var TTS_LOCALE = {') || {};
  const ESPERA = { es: 'es-ES', en: 'en-GB', fr: 'fr-FR', de: 'de-DE', it: 'it-IT', nl: 'nl-NL', zh: 'zh-CN', zht: 'zh-TW', bg: 'bg-BG', pl: 'pl-PL', ro: 'ro-RO' };
  ok(IDI.every(l => LOCALE[l] === ESPERA[l]) && Object.keys(LOCALE).length === IDI.length,
     'TTS_LOCALE (index.html): un codigo de voz por idioma de la app, los once (' + IDI.map(l => LOCALE[l]).join(', ') + ')', JSON.stringify(LOCALE));
  const tts = index.slice(index.indexOf('AUDIO-GUIA TTS'), index.indexOf('BOTON WEBCAM URL'));
  ok(/window\.TG_VOZ = \{\s*locale: function \(lg\) \{ return TTS_LOCALE\[lg\] \|\| TTS_LOCALE\[ttsLang\(\)\]; \},\s*hayVoces: function \(\) \{ loadVoices\(\); return voices\.length > 0; \},\s*vozLocal: function \(lg\) \{ loadVoices\(\); return pickVoice\(TTS_LOCALE\[lg\] \|\| TTS_LOCALE\[ttsLang\(\)\], true\); \},\s*parar: ttsStop\s*\};/.test(tts)
     && (tts.match(/if \(soloLocal && voices\[i\]\.localService === false\) continue;/g) || []).length === 2 && /function pickVoice\(locale, soloLocal\)/.test(tts),
     'el lector de los lugares presta al cielo su codigo de idioma, sus voces y su «parar» (window.TG_VOZ); vozLocal solo da voces del dispositivo (localService), en las dos pasadas de pickVoice');
  /* el bloque de la voz en el modulo: sin red, solo voces del dispositivo */
  const vozSrc = modulo.slice(modulo.indexOf('/* ── LA NOCHE GUIADA EN VOZ ALTA'), modulo.indexOf('/* ── EL SISTEMA SOLAR HOY'));
  const red = ['fetch(', 'XMLHttpRequest', 'sendBeacon', 'WebSocket', 'import(', 'getVoices'].filter(x => vozSrc.includes(x));
  ok(vozSrc.length > 3000 && !red.length && /V\.vozLocal\(VOZ\.lang\)/.test(vozSrc) && /u\.lang = V\.locale\(VOZ\.lang\)/.test(vozSrc) && !/\.voice = (?!v;)/.test(vozSrc),
     'el modulo no pide nada a la red para leer y la unica voz que pone es la que da vozLocal (las del dispositivo)', red.join(', '));
  const pausa = Number((vozSrc.match(/var VOZ_PAUSA = (\d+)/) || [])[1]);
  ok(pausa === 30 && /T\('VozNota', \{ s: VOZ_PAUSA \}\)/.test(vozSrc) && /VOZ\.cuenta = VOZ_PAUSA/.test(vozSrc) && /\{s\} segundos/.test((CIELO_UI.cieloVozNota || {}).es || ''),
     'la pausa entre paradas (' + pausa + ' s) es la que dice la nota de debajo del boton');
  /* donde se para y donde se queda en pausa */
  const cuerpo = n => { const i = modulo.indexOf(n); return i < 0 ? '' : modulo.slice(i, modulo.indexOf('\n  }\n', i)); };
  const sitios = {
    'cerrar el panel → parar': /vozParar\(\);/.test(cuerpo('  function cerrar() {\n    var p = document.getElementById(\'cielo-panel\');')),
    'cambiar de noche → parar': /vozParar\(\);/.test(cuerpo('  function cambiarFecha(f) {')),
    'cambiar de idioma → parar': /TG_IDIOMA\.registrar\('cielo de Tenerife', function \(\) \{ vozParar\(\);/.test(modulo),
    '«Apunte al cielo» → pausa': /vozPausar\(\);/.test(cuerpo('  function abrirVista(opc) {')),
    'salir de «Esta noche» → pausa': /if \(S\.pestana !== 'noche'\) vozPausar\(\);/.test(cuerpo('  function pintar() {')),
    'la pagina oculta → pausa': /addEventListener\('visibilitychange', function \(\) \{ if \(document\.hidden\) vozPausar\(\); \}\)/.test(modulo),
    'otro lector corta la frase → pausa': /if \(er === 'interrupted' \|\| er === 'canceled'\) vozPausar\(\); else vozFallo\(\);/.test(vozSrc)
  };
  ok(Object.values(sitios).every(Boolean), 'se para al cerrar el panel, al cambiar de noche o de idioma; se queda en pausa al abrir «Apunte al cielo», al salir de «Esta noche», con la pagina oculta o si otro lector la corta',
     Object.entries(sitios).filter(([, v]) => !v).map(([k]) => k).join(' · '));
  ok(/\.cielo-voz-btns \{ display: flex;/.test(index) && /\.cielo-parada-activa \{/.test(index) && /navigator\.wakeLock\.request\('screen'\)/.test(vozSrc),
     'los botones y la parada que se lee tienen su estilo (index.html), y la pantalla no se apaga mientras lee (Wake Lock)');
  /* el plural de lo que se oye, en cada idioma, con la regla de CLDR
     (Intl.PluralRules) y con la de la app (PLURAL_FORMA de index.html) */
  const pfSrc = index.slice(index.indexOf('var PLURAL_FORMA = {'), index.indexOf('function plural(clave, n)'));
  const ctxPF = { currentLang: 'es' }; require('vm').runInNewContext(pfSrc, ctxPF);
  const formaApp = (l, n) => { ctxPF.currentLang = l; return ctxPF.pluralIdx(n, 3); };
  const malPF = [];
  for (let n = 0; n <= 230; n++) {
    const cat = new Intl.PluralRules('pl').select(n), esp = cat === 'one' ? 0 : cat === 'few' ? 1 : 2;
    if (formaApp('pl', n) !== esp) malPF.push('pl ' + n + ': ' + formaApp('pl', n) + ' y CLDR ' + cat);
    const catRo = new Intl.PluralRules('ro').select(n), espRo = catRo === 'one' ? 0 : catRo === 'few' ? 1 : 2;
    if (formaApp('ro', n) !== espRo) malPF.push('ro ' + n + ': ' + formaApp('ro', n) + ' y CLDR ' + catRo);
    for (const l of ['es', 'en', 'fr', 'de', 'it', 'nl', 'bg']) { const e2 = n === 1 ? 0 : 1; if (formaApp(l, n) !== e2) malPF.push(l + ' ' + n); }
  }
  ok(!malPF.length, 'la regla de plural de la app (PLURAL_FORMA) es la de CLDR de 0 a 230 en polaco (1 · 2-4 salvo 12-14 · el resto) y en rumano (1 · 0 y los que acaban en 01-19 · el resto), y la de dos formas en los demas', malPF.slice(0, 5).join(', '));
  const forma = (k, l, n) => { const v = (CIELO_UI[k] || {})[l] || '', f = v.split('|'); return f[Math.min(formaApp(l, n), f.length - 1)].split('{n}').join(String(n)); };
  const PALABRA = {
    cieloVozDonde: { es: ['1 grado ', '35 grados '], en: ['1 degree ', '35 degrees '], fr: ['1 degré ', '35 degrés '], de: ['1 Grad ', '35 Grad '], it: ['1 grado ', '35 gradi '],
                     nl: ['1 graad ', '35 graden '], zh: ['1度', '35度'], zht: ['1度', '35度'], bg: ['1 градус ', '35 градуса '], pl: ['1 stopień ', '35 stopni ', '32 stopnie ', '12 stopni ', '22 stopnie '],
                     ro: ['1 grad ', '2 grade ', '19 grade ', '20 de grade ', '35 de grade '] },
    cieloVozIntro: { es: ['1 parada.', '8 paradas,'], en: ['1 stop.', '8 stops,'], fr: ['1 étape.', '8 étapes,'], de: ['1 Station.', '8 Stationen,'], it: ['1 tappa.', '8 tappe,'],
                     nl: ['1 halte.', '8 haltes,'], zh: ['共1站', '共8站'], zht: ['共1站', '共8站'], bg: ['1 спирка.', '8 спирки,'], pl: ['1 przystanek.', '8 przystanków,', '3 przystanki,', '4 przystanki,', '5 przystanków,'],
                     ro: ['1 oprire.', '8 opriri,', '19 opriri,', '20 de opriri,'] },
    cieloGuiaIntro: { pl: ['1 przystanek ', '8 przystanków ', '3 przystanki ', '4 przystanki ', '5 przystanków '] }
  };
  const malPal = [];
  for (const [k, porIdioma] of Object.entries(PALABRA)) for (const [l, lista] of Object.entries(porIdioma)) for (const esp of lista) {
    const n = Number(esp.match(/\d+/)[0]), t = forma(k, l, n);
    if (!t.includes(esp)) malPal.push(k + '.' + l + ' n=' + n + ': «' + t.slice(0, 70) + '» sin «' + esp.trim() + '»');
  }
  ok(!malPal.length, 'lo que se oye concuerda con el numero: «1 grado», «35 grados»; en polaco «1 stopień», «32 stopnie», «12 stopni», «3 przystanki», «5 przystanków»; en rumano «1 grad», «19 grade», «20 de grade», «20 de opriri» (VozDonde, VozIntro y la entrada de la tarjeta)', malPal.slice(0, 4).join(' · '));
  /* la hora va como etiqueta: «a las 01:10» seria «a la una» */
  const horaMal = ['cieloVozIntro', 'cieloVozHoraParada'].filter(k => /(?:las|la) \{t\}/.test((CIELO_UI[k] || {}).es || ''));
  ok(!horaMal.length && /Hora de referencia: \{t\}/.test((CIELO_UI.cieloVozIntro || {}).es || ''), 'la hora que se oye va como etiqueta («Hora de referencia: 21:40»), sin «a las»', horaMal.join(', '));
  /* el polaco que ya no concuerda mal (22-10-2026, septimo bloque): ningun
     numero que cambia lleva detras un sustantivo que tenga que concordar */
  const PL_MAL = /\{[a-z]+\}\s+(?:lat\b(?! temu)|Słońc\b|obiektów|gwiazd\b|gwiazdozbiorów|meteorów|stopni kwadratowych|dni\b|sekund\b|barów)/;
  const plMal = ['cieloFichaLuzAnio', 'cieloFichaLuzUnos', 'cieloFichaLum', 'cieloFichaEdadLuna', 'cieloOrbitaRapida', 'cieloDistancia', 'cieloNotaMessier', 'cieloLluviaThz', 'cieloConArea', 'cieloFichaDistLuna', 'cieloCurVenus', 'cieloGuiaIntro']
    .filter(k => PL_MAL.test((CIELO_UI[k] || {}).pl || '') || /widzisz|Dotknij|cię\b/.test((CIELO_UI[k] || {}).pl || '')
      || (k === 'cieloGuiaIntro' && ((CIELO_UI[k] || {}).pl || '').split('|').length !== 3));
  ok(!plMal.length, 'el polaco de las cifras: «Odległość w latach świetlnych: 8,6», «Zawiera: obiekty Messiera (109)…», la entrada de la noche guiada en tres formas; sin «8,6 lat» ni «594 stopni»', plMal.join(', '));
  /* lo que se oye, de usted en los once idiomas (Jerome, 21-10-2026: «Usted en
     toda la app»): la voz no puede pasar del usted de las filas nuevas al tu
     de las de siempre en la misma parada. Las filas que se leen y las
     descripciones de CIELO_DESC (la parada de un objeto); los huecos ({dir})
     no cuentan. */
  const HABLADAS = ['cieloGuiaParada', 'cieloVozIntro', 'cieloVozDonde', 'cieloVozHoraParada', 'cieloVozFin', 'cieloGuiaLuna', 'cieloGuiaVenus', 'cieloGuiaMarte',
    'cieloGuiaJupiter', 'cieloGuiaSaturno', 'cieloGuiaMercurio', 'cieloGuiaPlanetaLuz', 'cieloGuiaObjeto', 'cieloGuiaVia', 'cieloGuiaPaso', 'cieloGuiaLluvia',
    'cieloFichaLuzAnio', 'cieloFichaLuzUnos', 'cieloIluminada', 'cieloEnCon'];
  const TU = {
    es: /(?<![\p{L}])(?:tú|ves|puedes|mira|espera|busca)(?![\p{L}])/iu, fr: /(?<![\p{L}])(?:tu|te|toi|ton|ta|tes|vois|regarde|attends)(?![\p{L}])/iu,
    de: /(?<![\p{L}])(?:du|dich|dir|dein\w*|schau|warte|siehst)(?![\p{L}])/iu, it: /(?<![\p{L}])(?:tu|ti|tuo|tua|vedi|puoi|guarda|aspetta)(?![\p{L}])/iu,
    nl: /(?<![\p{L}])(?:je|jij|jou|jouw)(?![\p{L}])/iu, bg: /(?<![\p{L}])(?:ти|теб|твой|твоя|виждаш|можеш|гледай|чакай)(?![\p{L}])/iu,
    pl: /(?<![\p{L}])(?:ty|ci|cię|twój|twoja|widzisz|poznasz|zobaczysz|patrz|czekaj|dotknij)(?![\p{L}])/iu, zh: /你/u, zht: /你/u,
    /* el rumano: el pronombre y el posesivo del tu, y los verbos que solo son de tu; no el imperativo de la
       primera conjugacion («caută», «verifică»), que se escribe como la tercera persona (el interruptor del rumano, 2026) */
    ro: /(?<![\p{L}])(?:tu|te|ți|îți|tău|ta|tăi|tale|vezi|poți|ești|uită-te|uite)(?![\p{L}])/iu
  };
  const DESC = tablaModulo('CIELO_DESC') || {};
  const tuMal = [];
  for (const [k, f] of HABLADAS.map(k => [k, CIELO_UI[k] || {}]).concat(Object.entries(DESC).map(([k, f]) => ['CIELO_DESC.' + k, f])))
    for (const [l, re] of Object.entries(TU)) { const t = String(f[l] || '').replace(/\{[a-z0-9]+\}/gi, ''); const m = t.match(re); if (m) tuMal.push(k + '.' + l + ': «' + m[0] + '»'); }
  ok(HABLADAS.every(k => CIELO_UI[k]) && Object.keys(DESC).length >= 12 && !tuMal.length,
     'lo que se oye va de usted en los once idiomas: las ' + HABLADAS.length + ' filas que lee la voz y las ' + Object.keys(DESC).length + ' descripciones de CIELO_DESC, sin las marcas del tu', tuMal.slice(0, 6).join(' · '));
  /* «jakieś {n} lat temu» (FichaLuzUnos, de 100 años luz para arriba): la
     distancia va a dos cifras (distancia()), asi que acaba en 0 y en polaco
     es siempre «lat»; y la luz de la Luna, con dos decimales: «1,28 sekundy» */
  const fDist = (modulo.match(/function distancia\(al\) \{[\s\S]*?\n  \}/) || [''])[0];
  const distancia = new Function('numero', fDist + '; return distancia;')((x, d) => Number(x).toLocaleString('pl-PL', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }));
  const alts = D.estrellas.map(e => e.al).concat(D.est.map(e => e[5])).filter(a => a >= 100);
  const noLat = [...new Set(alts.map(a => distancia(a)))].filter(v => new Intl.PluralRules('pl').select(Number(v.replace(/\D/g, ''))) !== 'many');
  ok(alts.length > 500 && !noLat.length && /T\('FichaLuzUnos', \{ n: distancia\(e\.al\) \}\)/.test(modulo) && /s: numero\(dk \/ C, 2\)/.test(modulo) && / sekundy/.test((CIELO_UI.cieloFichaDistLuna || {}).pl || ''),
     'y «jakieś {n} lat temu» sale bien con las ' + alts.length + ' distancias del catalogo de 100 años luz para arriba (todas a dos cifras, acaban en 0: «lat»); la luz de la Luna va con dos decimales: «sekundy»', noLat.slice(0, 5).join(', '));
}

/* ════════ 16a. la revision del 22 de octubre, sin navegador ════════ */
titulo('16a. «Donde ir» contra sus fuentes, las normas del Parque Nacional, las fichas del Teide, la Luna en las lluvias y la letra');
{
  const es = k => (CIELO_UI[k] || {}).es || '';
  /* los textos, contra lo que dicen sus fuentes (REVISION-22-10-2026.md, 2.2) */
  ok(/queda por lo general muy por debajo de las cumbres/.test(es('cieloPorQueTxt')) && !/quedan por encima de la capa de inversión/.test(es('cieloPorQueTxt')),
     '«Por que»: la capa de inversion queda «por lo general» por debajo de las cumbres (el folleto del IAC: «generally remains well below the mountain peaks»)', es('cieloPorQueTxt').slice(0, 80));
  ok(/^La Ley del Cielo \(Ley 31\/1988\) y su reglamento protegen/.test(es('cieloLeyCielo')) && /El alumbrado exterior solo se regula en La Palma/.test(es('cieloLeyCielo')) && !/contaminación lumínica/.test(es('cieloLeyCielo')),
     'la Ley del Cielo: las rutas aereas van con su reglamento (R. D. 243/1992, art. 25) y el alumbrado solo se regula en La Palma y en la parte de Tenerife que se ve desde alli (la ley, en Tenerife, «excepto en lo concerniente a la iluminación de exteriores»)', es('cieloLeyCielo').slice(0, 90));
  const sit = [...((modulo.match(/var SITIOS = \[([\s\S]*?)\];/) || [, ''])[1]).matchAll(/'(Sitio\w+)'/g)].map(m => m[1]);
  ok(sit.slice(0, 5).join() === 'SitioUcanca,SitioRuleta,SitioParador,SitioGuajara,SitioTabonal' && /^Los cinco primeros/.test(es('cieloSitiosFuente')),
     'los cinco primeros sitios son los que recomienda Turismo de Tenerife en julio de 2023 (Guajara, el Parador, Ucanca, el Tabonal Negro y La Ruleta), y la nota dice «cinco»', sit.join(', '));
  /* y cada sitio tiene su ficha, y esta donde dice el mapa de miradores del propio Parque Nacional (nota 167, 26-12-2026). El Tabonal
     Negro llevaba dos meses recomendado aqui sin ficha: ni boton de mapa, ni sitio en el mapa, ni la lupa lo encontraba, y ningun
     control lo decia. Los puntos son los de su capa «MIRADORES EN EL PARQUE NACIONAL DEL TEIDE 2025», leida el 26-12-2026
     (https://www.gobiernodecanarias.org/parquesnacionales/teide/visita/rutas_miradores_y_areas_recreativas/miradores/) */
  const puntoFicha = id => { const m = index.match(new RegExp('\\{ id:"' + id + '",[^\\n]*?lat:([\\d.]+), lng:(-[\\d.]+)')); return m && [Number(m[1]), Number(m[2])]; };
  const metros = (a, b) => Math.round(Math.hypot((a[0] - b[0]) * 111195, (a[1] - b[1]) * 111195 * Math.cos(a[0] * Math.PI / 180)));
  const PARQUE = { 'llano-ucanca': [28.2111, -16.635076], 'mirador-la-ruleta': [28.223104, -16.630996], 'turismo-cv-canada-blanca': [28.224242, -16.627128],
                   'sendero-guajara': [28.216877, -16.612098], 'mir-tabonal-negro': [28.257688, -16.610749] };
  const conFicha = [...((modulo.match(/var SITIOS = \[([\s\S]*?)\];/) || [, ''])[1]).matchAll(/\[(null|'[^']+'), '(Sitio\w+)'\]/g)].map(m => [m[1].replace(/'/g, ''), m[2]]);
  const sinFicha = conFicha.filter(x => !puntoFicha(x[0])).map(x => x[1]);
  const aCuanto = Object.keys(PARQUE).map(id => [id, puntoFicha(id) ? metros(puntoFicha(id), PARQUE[id]) : Infinity]);
  ok(conFicha.length === sit.length && !sinFicha.length, 'los ' + sit.length + ' sitios tienen su ficha, y con ella su boton al mapa y su sitio en la lupa', sinFicha.join(', '));
  ok(Object.keys(PARQUE).every(id => conFicha.some(x => x[0] === id)) && aCuanto.every(x => x[1] <= 60),
     'y los cinco del Parque estan donde los pone su mapa de miradores (' + aCuanto.map(x => x[0] + ', ' + x[1] + ' m').join('; ') + ')', aCuanto.filter(x => x[1] > 60).join(' · '));
  /* y las seis paradas de la ruta de los paneles, que la misma pestana nombra: a tres les pasaba lo del Tabonal (nota 167) */
  const PANELES = { 'mir-minas-san-jose': ['Minas de San José', [28.265783, -16.588747]], 'mir-tabonal-negro': ['Tabonal Negro', PARQUE['mir-tabonal-negro']],
                    'mirador-la-ruleta': ['Roques de García', PARQUE['mirador-la-ruleta']], 'mir-los-azulejos': ['Los Azulejos', [28.218556, -16.627898]],
                    'llano-ucanca': ['Llano de Ucanca', PARQUE['llano-ucanca']], 'museo-juan-evora': ['Museo Juan Évora', [28.212361, -16.681649]] };
  const malPan = Object.keys(PANELES).filter(id => !es('cieloRutaPaneles').includes(PANELES[id][0]) || !puntoFicha(id) || metros(puntoFicha(id), PANELES[id][1]) > 60);
  ok(!malPan.length, 'las seis paradas de la ruta de los paneles tienen tambien su ficha, donde dice el mapa del Parque (' + Object.values(PANELES).map(x => x[0]).join(', ') + ')', malPan.join(', '));
  ok(/^A 2\.390 m\./.test(es('cieloSitioIzanaTxt')) && /Las visitas son de día; de noche no se visita, y no se admiten menores de 8 años\./.test(es('cieloSitioIzanaTxt'))
     && / hay que reservar antes la zona de vivac en Tenerife ON\.$/.test(es('cieloSitioGuajaraTxt')) && / Tiene acreditación Starlight desde 2015\.$/.test(es('cieloSitioParadorTxt')),
     'Izaña a 2.390 m y de dia (Volcano Teide: «El observatorio no se puede visitar en horario nocturno.», «no admite menores de 8 años»); Guajara, con la zona de vivac reservada en Tenerife ON; el Parador, acreditado Starlight en 2015');
  /* las filas nuevas, en los once idiomas y con sus cifras */
  const NUEVAS = ['cieloBrilloCielo', 'cieloRutaPaneles', 'cieloNormas', 'cieloNorma1', 'cieloNorma2', 'cieloNorma3', 'cieloNorma4', 'cieloNormasFuente',
                  'cieloEnlacePrug', 'cieloEnlaceAemetTeide', 'cieloEnlaceBrillo', 'cieloCondBuenasDesde', 'cieloCondBuenasHasta'];
  const faltaN = NUEVAS.filter(k => !CIELO_UI[k] || IDI.some(l => !String(CIELO_UI[k][l] || '').trim()));
  ok(!faltaN.length, 'las ' + NUEVAS.length + ' filas nuevas estan en los once idiomas', faltaN.join(', '));
  const cifra = (k, re) => IDI.filter(l => !re.test(String((CIELO_UI[k] || {})[l] || '')));
  const malC = [].concat(cifra('cieloBrilloCielo', /21[,.]20[\s\S]*21[,.]70/).map(l => 'BrilloCielo.' + l), cifra('cieloNorma4', /\b30\b/).map(l => 'Norma4.' + l),
    cifra('cieloNorma1', /TF-21/).map(l => 'Norma1.' + l), cifra('cieloNormasFuente', /182\/2025[\s\S]*240[\s\S]*6\.2\.1[\s\S]*6\.2\.5[\s\S]*6\.3\.2\.5[\s\S]*6\.3\.2\.7[\s\S]*6\.3\.3/).map(l => 'NormasFuente.' + l));
  ok(!malC.length, 'y con sus cifras en los once: el brillo del IAC (21,20 y 21,70), los 30 de un grupo, la TF-21 y el decreto con sus apartados', malC.join(', '));
  /* las normas, contra el decreto */
  const n1 = es('cieloNorma1');
  const sitiosTel = ['La Ruleta', 'Parador', 'Cañada Blanca', 'TF-21', 'estación base', 'Altavista', 'Minas de San José', 'Portillo Alto'];
  ok(sitiosTel.every(s => n1.includes(s)) && !/Ucanca|Tabonal|Guajara/.test(n1),
     'el telescopio, solo donde dice el 6.3.2.5 (' + sitiosTel.join(', ') + '); ni Ucanca, ni el Tabonal, ni Guajara', n1.slice(0, 120));
  ok(/linternas de mano y los frontales\. Los punteros láser, solo en las observaciones guiadas\./.test(es('cieloNorma2'))
     && /No se puede acampar ni dormir en el coche o la autocaravana\./.test(es('cieloNorma3')) && /zonas de vivac, con reserva previa en Tenerife ON/.test(es('cieloNorma3')) && !/permiso/.test(es('cieloNorma3') + es('cieloSitioGuajaraTxt'))
     && /grupos de 30 personas como máximo y guía acreditado/.test(es('cieloNorma4')),
     'las luces (6.2.5: linternas, frontales y laser solo guiado), dormir (6.2.1: ni acampada ni pernoctacion en vehiculos; el vivac, 6.3.2.7, con comunicacion previa: la reserva de Tenerife ON, no un «permiso») y las excursiones (6.3.3: grupos de 30 como maximo con guia acreditado)');
  /* la pestana pinta las normas, el brillo y la ruta, con sus enlaces */
  const donde = (modulo.match(/function pintarDonde\(c\) \{[\s\S]*?\n  \}\n/) || [''])[0];
  const URLS = {
    URL_PRUG: 'https://www.gobiernodecanarias.org/boc/2025/240/4148.html',
    URL_AEMET_TEIDE: 'https://www.aemet.es/documentos/es/eltiempo/prediccion/montana/boletin_montana/BM_Teide.pdf'
  };
  ok(Object.entries(URLS).every(([k, u]) => modulo.includes("var " + k + " = '" + u + "';"))
     && /var tn = tarjeta\(T\('Normas'\)\);/.test(donde) && /\['Norma1', 'Norma2', 'Norma3', 'Norma4'\]/.test(donde) && /T\('NormasFuente'\)/.test(donde)
     && /enlaces\(\[\['EnlacePrug', URL_PRUG\]\]\)/.test(donde) && /enlaces\(\[\['EnlaceAemetTeide', URL_AEMET_TEIDE\]\]\)/.test(donde)
     && /T\('BrilloCielo'\)/.test(donde) && /T\('RutaPaneles'\)/.test(donde),
     '«Donde ir» pinta la tarjeta de las normas (con el BOC), el enlace a la prediccion de AEMET bajo los consejos, el brillo del cielo y la ruta de los paneles');
  /* desde la nota 174, las dos listas de enlaces estan aparte: las paginas de los modos pintan las mismas */
  const listas = ['OFICIALES', 'CREDITOS'].map(k => donde.includes('enlaces(ENLACES_' + k + ')') ? (modulo.match(new RegExp('  var ENLACES_' + k + ' = \\[[\\s\\S]*?\\n  \\];')) || [''])[0] : '').join('\n');
  ok(listas.includes("['EnlaceBrillo', 'https://iac.es/en/observatorios-de-canarias/sky-quality/sky-quality-parameters/night-sky-background']")
     && listas.includes("['EnlaceEclipsesIgn', 'https://astronomia.ign.es/eclipses-de-sol-y-luna']") && listas.includes("['CreditoHyg', 'https://codeberg.org/astronexus/hyg']")
     && !/github\.com\/astronexus|web\/guest\/eclipses/.test(listas + donde),
     'los enlaces: el brillo del cielo del IAC, los eclipses del IGN en su direccion de ahora y HYG en Codeberg (el GitHub esta archivado)');
  /* las seis fichas del Teide (index.html y los otros diez idiomas), sin lo que la revision vio mal */
  const FT = ['pico-teide-cumbre', 'montana-blanca', 'mir-rambleta-teide', 'ruta-pico-viejo', 'sendero-pico-viejo', 'observatorio'];
  /* entre la primera linea y la descripcion puede haber otras: reserva, estado, fuente, verificado (30 de octubre) */
  const descEs = id => (index.match(new RegExp('\\{ id:"' + id + '",[^\\n]*\\n(?:\\s*(?:reserva|estado|fuente|verificado):[^\\n]*\\n)*\\s*desc:\\{ es:"((?:[^"\\\\]|\\\\.)*)" \\}')) || [, ''])[1];
  const MAL_ES = /Permiso gratuito|~\s?14\s?€|No requiere permiso|astroturismo nocturno|Mejor observatorio solar|Sendero 10 \(TF-6\)|mucho agua/;
  const malT = FT.filter(id => !descEs(id) || MAL_ES.test(descEs(id)) || (id !== 'observatorio' && !/Tenerife ON/.test(descEs(id))));
  /* El teleferico, con los precios de volcanoteide.com (teleferico_del_teide/tarifas_y_horarios,
     leida el 5 de noviembre de 2026: subida y bajada, «Precio DESDE», adulto no residente 43,00 €,
     adulto residente 10,75 €). Hasta ese dia la ficha decia 42 € y 10,50 €, octubre de 2026. */
  ok(!malT.length && /de noche no se visita/.test(descEs('observatorio')) && /desde 43,00 € no residente y desde 10,75 € residente; precios de volcanoteide\.com, noviembre de 2026/.test(descEs('mir-rambleta-teide')),
     'las seis fichas del Teide, en castellano: la autorizacion en Tenerife ON (no «permiso gratuito»), el teleferico desde 43,00 € y desde 10,75 € (noviembre de 2026; no «~14 €»; volcanoteide.com: «Precio DESDE»), Pico Viejo con reserva y el Observatorio de dia', malT.join(', '));
  const MAL_OTRO = /~\s?14\s?€|€\s?14\b|14\s?€\s|14 ?欧元|14 ?歐元|TF-6/;
  const malTi = [];
  for (const l of IDI.filter(l => l !== 'es')) {
    const J = JSON.parse(lee('idiomas/' + l + '.json'));
    for (const id of FT) { const t = (J[id] || {}).desc || ''; if (!t || MAL_OTRO.test(t) || (id !== 'observatorio' && !/Tenerife ON/.test(t)) || (id === 'observatorio' && !/volcanoteide\.com/.test(t))) malTi.push(l + '.' + id); }
  }
  ok(!malTi.length, 'y en los otros diez idiomas (idiomas/<l>.json): Tenerife ON, sin el teleferico a 14 € ni el «TF-6»', malTi.join(', '));
  const malTel = IDI.filter(l => l !== 'es').filter(l => {
    const t = (JSON.parse(lee('idiomas/' + l + '.json'))['mir-rambleta-teide'] || {}).desc || '';
    return !/43[.,]00/.test(t) || !/10[.,]75/.test(t) || /(^|[^\d.,])42([^\d]|$)|10[.,]50/.test(t) || !/volcanoteide\.com/.test(t);
  });
  ok(!malTel.length, 'el teleferico en los otros diez idiomas: desde 43,00 € y desde 10,75 €, sin los 42 € ni los 10,50 € de octubre', malTel.join(', '));
  /* 24 de octubre de 2026 (AUDITORIA-FINAL.md, noveno bloque): lo que las fuentes cambiaron en
     estas fichas y en la de Las Narices. Las siete islas no se ven a la vez (Volcano Teide nombra
     cuatro, y las del oeste, desde el mirador de Pico Viejo, PNT 12); el crater de Pico Viejo esta
     a unos 3.100 m (Tenerife ON, PNT 09), no a 3.135; el PNT 07 ya pide reserva, con tarifa de 09:00
     a 17:00; y el «Sendero del Sanatorio a Pico Viejo» de 20 km no existe: el del Sanatorio es el
     PNT 16 */
  const FT2 = ['pico-teide-cumbre', 'montana-blanca', 'mir-rambleta-teide', 'ruta-pico-viejo', 'sendero-pico-viejo', 'mir-narices-teide'];
  const VIEJO = /siete islas|seven Canary|sept îles|sieben Kanarischen|sette isole|zeven Canarische|七座|седемте Канарски|siedem Wysp|șapte insule|3[.,  ]?135(?!\d)|360 ?°|360度|Sanatorio a Pico Viejo|20 km|5-10 ?°C|5至10|Menos concurrido|Less crowded|Moins fréquenté|Weniger überfüllt|Meno affollato|Minder druk|比泰德峰人少|По-малко посещаван|Mniej uczęszczany|Mai puțin aglomerat|七峡谷|七峽谷|toestemming vragen|vraagt (?:vooraf |een aparte )?toestemming/i;
  const textos = { es: {} };
  for (const id of FT2) textos.es[id] = descEs(id);
  for (const l of IDI.filter(l => l !== 'es')) { const J = JSON.parse(lee('idiomas/' + l + '.json')); textos[l] = {}; for (const id of FT2) textos[l][id] = (J[id] || {}).desc || ''; }
  const mal24 = [];
  for (const l of Object.keys(textos)) {
    const t = textos[l];
    for (const id of FT2) { const m = t[id].match(VIEJO); if (!t[id] || m) mal24.push(l + '.' + id + (m ? ' «' + m[0] + '»' : ' vacia')); }
    if (!/TF-21/.test(t['sendero-pico-viejo']) || !/PNT 04/.test(t['sendero-pico-viejo']) || !/4[.,]58/.test(t['sendero-pico-viejo'])) mal24.push(l + '.sendero-pico-viejo sin el PNT 16 (de la TF-21 al PNT 04, 4,58 km)');
    if (!/07:00/.test(t['montana-blanca']) || !/09:00/.test(t['montana-blanca']) || !/17:00/.test(t['montana-blanca'])) mal24.push(l + '.montana-blanca sin la reserva del PNT 07');
    if (!/PNT 12/.test(t['mir-rambleta-teide']) || !/0[.,]72/.test(t['mir-rambleta-teide'])) mal24.push(l + '.mir-rambleta-teide sin el mirador de Pico Viejo');
    if (!/3[., ]?100/.test(t['ruta-pico-viejo']) || !/800/.test(t['ruta-pico-viejo']) || !/3[., ]?100/.test(t['mir-narices-teide'])) mal24.push(l + ' sin el crater a unos 3.100 m');
  }
  ok(!mal24.length && /name:"Sendero del Sanatorio \(PNT 16\)", emoji:"[^"]*", color:"#6d4c41", lat:28\.253674, lng:-16\.625022,/.test(index)
     && !/zie je/.test(textos.nl['mir-narices-teide']) && /Ноздрите на Тейде · TF-38/.test(lee('idiomas/bg.json')),
     'las fichas del Teide en los once idiomas, con lo que dicen las fuentes del 24 de octubre: cuatro islas a la vista y no siete, el crater de Pico Viejo a unos 3.100 m, la reserva del PNT 07 y el Sanatorio, que es el PNT 16, con la salida de su mapa',
     mal24.slice(0, 8).join(' · '));
  /* las lluvias con la Luna arriba parte de la noche */
  ok(/if \(lunaAlt < 0 && luz >= 0\.3\) \{\s*var po = A\.SearchRiseSet\(A\.Body\.Moon, obs\(\), -1, n\.oscuro, n\.claro\.ut - n\.oscuro\.ut\);\s*if \(po && po\.ut < mejor\.u\) lunaPone = po\.date;/.test(modulo)
     && /T\('CondBuenasDesde', \{ h: hora\(e\.lunaPone\) \}\)/.test(modulo) && /T\('CondBuenasHasta', \{ h: hora\(e\.lunaSale\) \}\)/.test(modulo)
     && ['cieloCondBuenasDesde', 'cieloCondBuenasHasta'].every(k => IDI.every(l => /\{h\}/.test((CIELO_UI[k] || {})[l] || ''))) && !/ las \{h\}/.test(es('cieloCondBuenasDesde') + es('cieloCondBuenasHasta')),
     'lluvias: con la Luna a mas del 30 % y bajo el horizonte en el mejor momento, se dice desde que se pone o hasta que sale, con su hora entre parentesis (sin «a las», que con la 01:xx seria «a la»)');
  /* la letra: el bloque del final, a 11 px, y el contraste */
  const css = (index.match(/\/\* 22 de octubre, octavo bloque: ningun texto del panel por debajo de 11 px[\s\S]*?<\/style>/) || [''])[0];
  ok(/#cielo-panel \.cielo-pestanas button, #cielo-panel \.cielo-nota,[\s\S]*?\{ font-size: 0\.6875rem; \}/.test(css) && /#cielo-panel \.cielo-nota:not\(\.cielo-nota-aviso\),[\s\S]*?\{ color: rgba\(255,255,255,0\.62\); \}/.test(css)
     && /#cielo-panel \.cielo-enlaces button small \{ overflow-wrap: anywhere; \}/.test(css),
     'la letra del panel, a 0.6875rem (11 px) como minimo, lo que pide Apple para iOS («11 pt»); las notas, fuentes y direcciones, a 4,5:1; y las direcciones largas, cortadas dentro del boton (la medida, en la parte 16)');
  /* el trato de usted en las tarjetas de «Donde ir» */
  const TU = {
    fr: /(?<![\p{L}])(?:tu|te|toi|ton|ta|tes)(?![\p{L}])/iu,
    de: /(?<![\p{L}])(?:du|dich|dir|dein\w*|schau|nimm|prüfe|parke|bleib|fahr|schalte|nutze)(?![\p{L}])/iu,
    it: /(?<![\p{L}])(?:tu|ti|tuo|tua|vedi|porta|spegni|usa|parcheggia|esci|scendi|controlla|guarda|mostra|nascondi)(?![\p{L}])|di’/iu,
    nl: /(?<![\p{L}])(?:je|jij|jou|jouw)(?![\p{L}])/iu,
    bg: /(?<![\p{L}])(?:ти|теб|твой|твоя|виждаш|можеш|покажи|скрий|виж|вземи|изключи|паркирай|провери|гледай|чакай)(?![\p{L}])/iu,
    pl: /(?<![\p{L}])(?:ty|ci|cię|twój|twoja|twoim|weź|zgaś|parkuj|zjeżdżaj|sprawdź|patrz|pokaż|ukryj)(?![\p{L}])/iu,
    ro: /(?<![\p{L}])(?:tu|te|ți|îți|tău|ta|tăi|tale|vezi|poți|ești|uită-te|uite)(?![\p{L}])/iu,
    zh: /你/u, zht: /你/u
  };
  const DONDE = Object.keys(CIELO_UI).filter(k => /^cielo(PorQue|LeyCielo|BrilloCielo|Starlight|Sitio|Sitios|VerEnElMapa|VerEnMapa|Recorrido|RutaPaneles|Consejo|AvisoSol|Normas?|Equipo|CreditosTxt|CondBuenas)/.test(k));
  const tuD = [];
  /* los botones («Ver en el mapa», el recorrido) son rotulos: en italiano, bulgaro y polaco van en
     imperativo, como el resto de los botones de la app, y los mira tools/auditar_registro.js con
     ROTULOS_IT, ROTULOS_BG y ROTULOS_PL (23 de octubre de 2026, al juntar el octavo bloque) */
  const BOTON = /^cielo(VerEnElMapa|VerEnMapa|Recorrido)/;
  for (const k of DONDE) if (!BOTON.test(k)) for (const [l, re] of Object.entries(TU)) { const t = String(CIELO_UI[k][l] || '').replace(/\{[a-z0-9]+\}/gi, ''); const m = t.match(re); if (m) tuD.push(k + '.' + l + ': «' + m[0] + '»'); }
  ok(DONDE.length >= 40 && !tuD.length, 'las ' + DONDE.filter(k => !BOTON.test(k)).length + ' filas de «Donde ir» (con la Luna de las lluvias), de usted en los once idiomas; los botones de la ficha, «Ver en el mapa del cielo» y el recorrido, en imperativo como los demas rotulos (auditar_registro.js)', tuD.slice(0, 6).join(' · '));
}

titulo('17a. la lectura linea por linea (nota 130): una sola regla para lo que pinta la carta');
{
  /* Hasta la nota 130 la carta decidia hasta que magnitud pintaba y la brujula y la guia elegian por su cuenta: en el
     crepusculo pedian lo que la carta no pintaba. La formula, una vez y con nombre; y quien pide o propone, con ella. */
  const cuerpo = nombre => { const i = modulo.indexOf('function ' + nombre + '('); return i < 0 ? '' : modulo.slice(i, modulo.indexOf('\n  }\n', i)); };
  ok((modulo.match(/6\.5 \* oscuridad/g) || []).length === 1 && /function magLimite\(V, I\) \{/.test(modulo),
     'el limite de la carta (−1 + 6,5 × oscuridad − 1,3 × luz de la Luna + el campo) esta una sola vez, en magLimite', (modulo.match(/6\.5 \* oscuridad/g) || []).length);
  ok(/lim = magLimite\(V, I\)/.test(cuerpo('pintarCielo')) && /profundoVisible\(V, I\)/.test(cuerpo('pintarCielo')) && /brilloViaLactea\(V, I\)/.test(cuerpo('pintarCielo')) &&
     /lim \+ MAS_ESTRELLA/.test(cuerpo('pintarCielo')) && /lim \+ MAS_PLANETA/.test(cuerpo('pintarCielo')) && !/lim \+ 0\.[35]/.test(modulo),
     'la carta la usa: el limite, los margenes de planetas y estrellas, el cielo profundo y la Via Lactea, con nombre');
  ok(/lim = magLimite\(V, I\)/.test(cuerpo('referenciaBrujula')) && /laPintaLaCarta\(\{ planeta: p \}, I, V, lim\)/.test(cuerpo('referenciaBrujula')) && /laPintaLaCarta\(\{ est: st \}, I, V, lim\)/.test(cuerpo('referenciaBrujula')) &&
     /referenciaBrujula\(I, VI\.V\)/.test(cuerpo('comprobarBrujula')),
     '«Comprobar la brujula» elige solo entre lo que la carta pinta en la vista abierta');
  ok(/lim = magLimite\(VG, I\)/.test(cuerpo('paradasGuia')) && (cuerpo('paradasGuia').match(/pinta\(\{/g) || []).length === 4,
     'la noche guiada, igual, con planetas, estrellas, objetos y la Via Lactea');
  ok(/document\.addEventListener\('visibilitychange', alVolverMapa\)/.test(modulo) && /\(!VI\.lock \|\| VI\.lock\.released\)/.test(cuerpo('despierto')) &&
     /proximasFases\(fecha\)/.test(cuerpo('datosCuerpo')) && /nocheDe\(fecha\)/.test(cuerpo('datosCuerpo')),
     'la carta vuelve a correr al volver a la app, la vista pide otra vez la pantalla encendida, y la ficha de la Luna y la del Sol van con su instante');
  /* nota 135: el aviso del Sol de la flecha es el suyo, en los once idiomas, y distinto del de la ficha; lo usa la
     flecha (solSinMirar) y solo ella. Nota 140: la comprobacion de la brujula con el Sol, tambien el suyo
     (AvisoSolBrujula, en pintarComprobar), distinto de los otros dos; la ficha y los consejos siguen con AvisoSol */
  const avF = CIELO_UI.cieloAvisoSolFlecha || {}, avS = CIELO_UI.cieloAvisoSol || {}, avB = CIELO_UI.cieloAvisoSolBrujula || {};
  const malAv = IDI.filter(l => typeof avF[l] !== 'string' || avF[l].trim().length < 20 || avF[l] === avS[l]);
  ok(!malAv.length && /avisar\(T\('AvisoSolFlecha'\), ms\)/.test(cuerpo('solSinMirar')) && (modulo.match(/T\('AvisoSolFlecha'\)/g) || []).length === 1,
     'el aviso del Sol de la flecha, el suyo (AvisoSolFlecha), en los ' + IDI.length + ' idiomas y distinto del de la ficha; lo pone solo la flecha',
     malAv.join(', ') || 'AvisoSolFlecha, ' + (modulo.match(/T\('AvisoSolFlecha'\)/g) || []).length + ' veces');
  // (en chino, una frase entera cabe en 19 caracteres: «请勿直视太阳：用手机对准它，不要看它。»)
  const malAvB = IDI.filter(l => typeof avB[l] !== 'string' || avB[l].trim().length < (/^zh/.test(l) ? 8 : 20) || avB[l] === avS[l] || avB[l] === avF[l]);
  ok(!malAvB.length && /'cv-comprobar-sol', T\('AvisoSolBrujula'\)/.test(cuerpo('pintarComprobar')) && (modulo.match(/T\('AvisoSolBrujula'\)/g) || []).length === 1 &&
     (modulo.match(/T\('AvisoSol'\)/g) || []).length === 2 && /T\('AvisoSol'\)/.test(cuerpo('datosCuerpo')),
     'nota 140: el aviso del Sol de la comprobacion de la brujula, el suyo (AvisoSolBrujula), en los ' + IDI.length + ' idiomas y distinto de los otros dos; lo pone solo ella, y la ficha y los consejos, el de antes (AvisoSol)',
     malAvB.join(', ') || ((modulo.match(/T\('AvisoSol'\)/g) || []).length + ' veces AvisoSol, ' + (modulo.match(/T\('AvisoSolBrujula'\)/g) || []).length + ' AvisoSolBrujula'));
}

if (!PUERTO) {
  nota('sin puerto: se salta todo lo que va en el navegador (6 a 18)');
  fin();
} else {
  navegador().then(fin, e => { fallos++; console.log('  MAL el navegador no termino   -> ' + (e && e.stack || e)); fin(); });
}

function fin() {
  console.log('\n  ' + (fallos ? fallos + ' MAL de ' + hechos : hechos + ' controles, todos en verde') + '\n');
  process.exit(fallos ? 1 : 0);
}

/* ════════ 6, 7 y 8: en el navegador ════════ */
async function navegador() {
  const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
  /* la camara falsa de Chromium: un video de prueba, sin pedir permiso, para la parte 9 */
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium',
    args: ['--no-proxy-server', '--no-sandbox', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  try {
    if (toca(6)) await calculos(b);
    if (toca(7)) await pantallas(b);
    if (toca(8)) await sinConexion(b);
    if (toca(9)) await apunta(b);
    if (toca(10)) await quejas(b);
    if (toca(11)) await satelites(b);
    if (toca(12)) await tercerBloque(b);
    if (toca(13)) await quintoBloque(b);
    if (toca(14)) await sextoBloque(b);
    if (toca(15)) await vozAlta(b);
    if (toca(16)) await octavoBloque(b);
    if (toca(17)) await lecturaL2(b);
    if (toca(18)) { await nota147(b); await nota147Foco(b); }
  } finally { await b.close(); }
}

/* ── 16. la revision del 22 de octubre, en la pantalla ─────────────────────
   «Donde ir» en los once idiomas: la tarjeta de las normas con sus cuatro
   frases y el enlace al BOC, los enlaces nuevos y los cambiados, sin texto
   roto, ningun texto por debajo de 11 px (tambien en «Esta noche») y ninguna
   direccion que se salga de su boton. Y las Perseidas de 2027 en el .ics de
   cada idioma: la Luna (86 %) se pone a las 03:58, hora de Canarias, y se
   dice «desde que se pone la Luna (03:58)»; las Cuadrantidas de 2027 (11 %),
   como antes. */
async function octavoBloque(b) {
  titulo('16. la revision del 22 de octubre en la pantalla: «Donde ir», la letra y la Luna de las lluvias, en los once idiomas');
  const { ctx, p, err } = await abrirApp(b, 390, 844, null, false, { isMobile: true, hasTouch: true });
  await p.clock.setFixedTime(new Date('2026-10-22T21:00:00Z'));
  await p.evaluate(async () => { await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar(); });
  const DIRS = ['www.gobiernodecanarias.org/boc/2025/240/4148.html', 'www.aemet.es/documentos/es/eltiempo/prediccion/montana/boletin_montana/BM_Teide.pdf',
                'iac.es/en/observatorios-de-canarias/sky-quality/sky-quality-parameters/night-sky-background', 'codeberg.org/astronexus/hyg', 'astronomia.ign.es/eclipses-de-sol-y-luna'];
  const malP = [], malL = [], resumen = [];
  for (const l of IDI) {
    const x = await p.evaluate(async ({ l, normas }) => {
      setLang(l); await TG_CIELO.ver('donde'); await new Promise(r => setTimeout(r, 300));
      const cuerpo = document.getElementById('cielo-cuerpo'), panel = document.getElementById('cielo-panel');
      const tarjetas = [...cuerpo.querySelectorAll('.cielo-tarjeta')];
      const tn = tarjetas.find(t => (t.querySelector('h3, .cielo-tarjeta-tit, .cielo-h') || t.firstElementChild || {}).textContent === normas) || tarjetas.find(t => t.textContent.indexOf(normas) === 0);
      const dirs = [...cuerpo.querySelectorAll('.cielo-enlaces button small')].map(s => s.textContent);
      const salen = [...cuerpo.querySelectorAll('.cielo-enlaces button')].filter(bt => bt.scrollWidth > bt.clientWidth + 1).map(bt => bt.textContent.slice(0, 40));
      const minimo = vista => { let m = 99, q = ''; const w = document.createTreeWalker(vista, NodeFilter.SHOW_TEXT); let n;
        while ((n = w.nextNode())) { if (!n.textContent.trim()) continue; const e = n.parentElement; const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
          const px = parseFloat(getComputedStyle(e).fontSize); if (px < m) { m = px; q = e.className + ' «' + n.textContent.trim().slice(0, 20) + '»'; } } return { m, q }; };
      const enDonde = minimo(panel);
      await TG_CIELO.ver('noche'); await new Promise(r => setTimeout(r, 300));
      const enNoche = minimo(panel);
      await TG_CIELO.ver('donde'); await new Promise(r => setTimeout(r, 200));
      return { normas: !!tn, li: tn ? tn.querySelectorAll('li').length : 0, texto: cuerpo.innerText, dirs, salen, enDonde, enNoche };
    }, { l, normas: (CIELO_UI.cieloNormas || {})[l] });
    if (!x.normas || x.li !== 4) malP.push(l + ': la tarjeta de las normas (' + x.li + ' frases)');
    const faltan = DIRS.filter(d => !x.dirs.includes(d));
    if (faltan.length) malP.push(l + ': faltan los enlaces ' + faltan.join(', '));
    if (/\{[a-z]+\}|undefined|NaN/.test(x.texto)) malP.push(l + ': texto roto');
    for (const k of ['cieloNorma1', 'cieloNorma2', 'cieloNorma3', 'cieloNorma4', 'cieloNormasFuente', 'cieloBrilloCielo', 'cieloRutaPaneles'])
      if (!x.texto.includes(CIELO_UI[k][l])) malP.push(l + ': no se ve ' + k);
    if (x.salen.length) malP.push(l + ': se sale del boton: ' + x.salen.join(' · '));
    if (x.enDonde.m < 10.99 || x.enNoche.m < 10.99) malL.push(l + ': ' + Math.min(x.enDonde.m, x.enNoche.m) + ' px (' + (x.enDonde.m < x.enNoche.m ? x.enDonde.q : x.enNoche.q) + ')');
    resumen.push(l + ' ' + x.enDonde.m + '/' + x.enNoche.m + ' px');
  }
  ok(!malP.length, '«Donde ir» en los once idiomas: las normas del Parque (cuatro frases y su fuente), el brillo del cielo, la ruta de los paneles, los enlaces al BOC, a AEMET, al IAC, a Codeberg y al IGN, sin texto roto y sin direcciones que se salgan del boton', malP.slice(0, 4).join(' · '));
  ok(!malL.length, 'ningun texto del panel por debajo de 11 px, en «Donde ir» y en «Esta noche», en los once idiomas (' + resumen.slice(0, 3).join(', ') + '…)', malL.slice(0, 4).join(' · '));
  /* las lluvias con la Luna arriba parte de la noche, en el .ics de cada idioma: las Leonidas
     de 2026 (la Luna al 58 % se pone a la 01:09) y las Perseidas de 2027 (al 86 %, a las 03:58),
     «desde que se pone»; las Draconidas de 2028 (al 77 %, sale a las 22:49), «hasta que sale»,
     la unica rama que no sale en el calendario de ahora; y las Cuadrantidas de 2027 (al 11 %),
     «Buenas condiciones» a secas. Las horas, del motor de la app (hora de Canarias). */
  const malI = [];
  for (const l of IDI) {
    const r = await p.evaluate((l) => {
      setLang(l);
      const ev = TG_CIELO.eventos('2027-06-01').concat(TG_CIELO.eventos('2026-11-01'));
      const ev28 = TG_CIELO.eventos('2028-07-01');
      const una = (lista, id, y) => lista.find(e => e.tipo === 'lluvia' && e.l.id === id && e.t.getUTCFullYear() === y);
      const des = e => { const m = /DESCRIPTION:([\s\S]*?)\r?\n[A-Z-]+[:;]/.exec(TG_CIELO.ics(e)); return m ? m[1].replace(/\r?\n /g, '').replace(/\\n/g, '\n').replace(/\\([,;\\])/g, '$1') : ''; };
      const de = e => e ? { pone: e.lunaPone && e.lunaPone.toISOString(), sale: e.lunaSale && e.lunaSale.toISOString(), d: des(e) } : null;
      return { leo: de(una(ev, 'LEO', 2026)), per: de(una(ev, 'PER', 2027)), dra: de(una(ev28, 'DRA', 2028)), qua: de(una(ev, 'QUA', 2027)) };
    }, l);
    const fila = (k, h) => (CIELO_UI[k] || {})[l].replace('{h}', h), buenas = (CIELO_UI.cieloCondBuenas || {})[l];
    for (const [n, x, pone, sale, texto] of [['las Leonidas de 2026', r.leo, '2026-11-18T01:09', null, fila('cieloCondBuenasDesde', '01:09')],
                                             ['las Perseidas de 2027', r.per, '2027-08-13T02:58', null, fila('cieloCondBuenasDesde', '03:58')],
                                             ['las Draconidas de 2028', r.dra, null, '2028-10-08T21:49', fila('cieloCondBuenasHasta', '22:49')]]) {
      if (!x || (pone ? !(x.pone || '').startsWith(pone) || x.sale : x.pone || !(x.sale || '').startsWith(sale))) malI.push(l + ': ' + n + ', la Luna ' + JSON.stringify(x && { pone: x.pone, sale: x.sale }));
      else if (!x.d.includes(texto)) malI.push(l + ': ' + n + ' no dicen «' + texto + '»');
    }
    if (!r.qua || r.qua.pone || r.qua.sale || !r.qua.d.includes(buenas)) malI.push(l + ': las Cuadrantidas no dicen «' + buenas + '» a secas');
  }
  ok(!malI.length, 'las lluvias con la Luna arriba parte de la noche, en el .ics de los once idiomas: las Leonidas de 2026 y las Perseidas de 2027, «' + (CIELO_UI.cieloCondBuenasDesde || {}).es.replace('{h}', '03:58') + '» (la 01:09 y las 03:58, hora de Canarias); las Draconidas de 2028, «' + (CIELO_UI.cieloCondBuenasHasta || {}).es.replace('{h}', '22:49') + '»; las Cuadrantidas de 2027 (Luna al 11 %), «Buenas condiciones» a secas', malI.slice(0, 4).join(' · '));
  ok(!err.length, 'sin errores de pagina', err.slice(0, 3).join(' · '));
  await ctx.close();
}

/* «▶», en el sistema solar, anda un mes por segundo, con la hora que el navegador le da a cada cuadro. Esperar un rato de
   reloj no vale: el 28 de diciembre de 2026, con la maquina muy cargada, en cuatro decimas no cupo mas que el cuadro de
   partida, la fecha no se movio (28 feb → 28 feb) y la auditoria salio en rojo sin que la app tuviera nada. Aqui los
   cuadros los da la prueba, uno cada decima de segundo: «▶», n cuadros y «⏸». El primero es el de partida, y cada uno de
   los otros son 3 dias justos. Lo que pida otro sigue con el reloj de siempre. */
const CUADROS = () => {
  window.__cuadros = (boton, n) => new Promise(listo => {
    const raf = window.requestAnimationFrame, caf = window.cancelAnimationFrame, de = Math.round(performance.now()); let paso = null, i = 0;
    const deja = () => { window.requestAnimationFrame = raf; window.cancelAnimationFrame = caf; };
    window.requestAnimationFrame = f => {
      if (!paso) paso = f; if (f !== paso) return raf(f);
      if (i < n) return setTimeout(() => f(de + 100 * i++), 0);
      setTimeout(() => { deja(); boton().click(); listo(true); }, 0); return 0;
    };
    boton().click(); if (!paso) { deja(); listo(false); }
  });
};

/* La app abierta y el panel cargado. La bienvenida se pasa como lo hace
   barrido_pantallas.js; las nubes (Open-Meteo) no se piden: sin red de
   fuera, la tarjeta no sale, que es lo que tiene que pasar. */
async function abrirApp(b, ancho, alto, puerto, sw, opc, init) {
  const ctx = await b.newContext(Object.assign({ viewport: { width: ancho, height: alto }, serviceWorkers: sw ? 'allow' : 'block' }, opc || {}));
  /* Sin «Compartir» del sistema (navigator.share y navigator.canShare), como en el Chromium sin cabeza de Linux, que
     no lo tiene: de ahi parte la prueba de las capturas («sin hoja de compartir, se descarga con su nombre»). El
     Chrome sin cabeza del Mac si lo tiene, y su hoja no contesta nunca: la prueba se quedaba colgada (18 de diciembre
     de 2026; Jerome: «Si hazlo»). Solo en la prueba: la app no cambia. En Linux no cambia nada. */
  await ctx.addInitScript(() => { try { delete Navigator.prototype.share; delete Navigator.prototype.canShare; } catch (e) {} });
  const p = await ctx.newPage();
  const err = [];
  p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); } catch (e) {} });
  await p.addInitScript(CUADROS);
  if (init) await p.addInitScript(init);          // lo que la pagina tiene que encontrar ya puesto (la voz falsa de la parte 15)
  if (!sw) await p.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  await p.goto('http://127.0.0.1:' + (puerto || PUERTO) + '/index.html', { waitUntil: 'load', timeout: 60000 });
  await p.waitForTimeout(800);
  if (await p.$('.v19-w-lang[data-lang="es"]')) { await p.click('.v19-w-lang[data-lang="es"]'); await p.waitForTimeout(200); await p.click('#v19-welcome-start'); }
  await p.waitForTimeout(1500);
  return { ctx, p, err };
}

/* ── 6. los calculos, contra fuentes de fuera ─────────────────────────────
   Con el motor que lleva la app (vendor/) y con el calendario del panel tal
   cual (TG_CIELO.eventos desde un dia fijo, para que no dependa de hoy).
     · eclipse de Sol del 2 de agosto de 2027 en Güímar, snowy.es: 78,72 %,
       primer contacto 09:32:53, maximo 10:33:40 y ultimo 11:41:36 en hora
       peninsular (CEST, UTC+2), el Sol a 26,0°. Se calcula en la coordenada
       de la ficha «ciudad-guimar»: snowy.es no publica la suya.
       https://snowy.es/eclipse-2027/guimar
       El panel lo calcula en Izaña, a unos 10 km: ahi el margen es mayor.
     · eclipse total de Luna del 31 de diciembre de 2028, IMCCE: P1 14:03:54,
       U1 15:07:41, U2 16:16:25, maximo 16:52:06, U3 17:27:49, U4 18:36:34,
       P4 19:40:12 (UTC). En Izaña la Luna sale ya eclipsada, a las 18:21.
       https://promenade.imcce.fr/fr/images/pdf/elu-31dec2028.pdf
     · Geminidas de 2026: maximo el 14 de diciembre hacia las 14:00 UTC (IMO,
       citado por Star Walk). https://starwalk.space/en/news/66D7B9E5-6774-F3A1-8478-732832D52E24
     · Cuadrantidas de 2027: el 4 de enero hacia las 3:30 UTC (Star Walk).
       https://starwalk.space/en/news/20056067-5690-9270-BC92-E3218DE7E486
     · Marte y Jupiter, 16 de noviembre de 2026: a 1,193°, en Leo (Sky Tonight).
       https://sky-tonight.com/object/close-approach/Mars-Jupiter-2026-11-16 */
async function calculos(b) {
  titulo('6. los calculos, contra el IMCCE, la IMO, snowy.es y Sky Tonight');
  const { ctx, p, err } = await abrirApp(b, 390, 844);
  const r = await p.evaluate(async () => {
    await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar();
    const A = Astronomy, iso = d => d ? new Date(d).toISOString() : null;
    const g = places.find(x => x.id === 'ciudad-guimar');
    const eg = A.SearchLocalSolarEclipse(new Date('2027-07-01T00:00:00Z'), new A.Observer(g.lat, g.lng, 0));
    const ev27 = TG_CIELO.eventos('2027-01-01');
    const sol = ev27.find(e => e.tipo === 'eclipseSol' && iso(e.t).startsWith('2027-08-02'));
    const ev28 = TG_CIELO.eventos('2028-06-01');
    const luna = ev28.find(e => e.tipo === 'eclipseLuna' && iso(e.t).startsWith('2028-12-31'));
    const ev26 = TG_CIELO.eventos('2026-10-17');
    const gem = ev26.find(e => e.tipo === 'lluvia' && e.l.id === 'GEM');
    const qua = ev26.find(e => e.tipo === 'lluvia' && e.l.id === 'QUA');
    const mj = ev26.find(e => e.tipo === 'conjuncion' && e.a === 'Mars' && e.b === 'Jupiter');
    const mjCon = mj ? A.Constellation(A.Equator(A.Body.Mars, A.MakeTime(mj.t), new A.Observer(28.2987, -16.5106, 2390), false, true).ra,
                                       A.Equator(A.Body.Mars, A.MakeTime(mj.t), new A.Observer(28.2987, -16.5106, 2390), false, true).dec).symbol : null;
    return {
      guimar: { obsc: eg.obscuration, c1: iso(eg.partial_begin.time.date), max: iso(eg.peak.time.date), c4: iso(eg.partial_end.time.date), alt: eg.peak.altitude, kind: eg.kind },
      sol: sol ? { obsc: sol.obsc, c1: iso(sol.ini.time.date), max: iso(sol.pico.time.date), c4: iso(sol.fin.time.date), alt: sol.pico.altitude, global: sol.global } : null,
      luna: luna ? { kind: luna.kind, p1: iso(luna.p1), u1: iso(luna.u1), u2: iso(luna.u2), max: iso(luna.t), u3: iso(luna.u3), u4: iso(luna.u4), p4: iso(luna.p4), salePone: luna.salePone, entero: luna.entero } : null,
      gem: gem ? iso(gem.t) : null, qua: qua ? iso(qua.t) : null,
      mj: mj ? { t: iso(mj.t), sep: mj.sep, con: mjCon } : null
    };
  });
  const seg = (a, bb) => Math.abs(new Date(a) - new Date(bb)) / 1000;
  const fuera = (pares, tol) => pares.filter(([n, a, bb]) => !a || seg(a, bb) > tol).map(([n, a, bb]) => n + ' ' + (a ? Math.round((new Date(a) - new Date(bb)) / 1000) + ' s' : 'no sale'));
  const SNOWY = { obsc: 78.72, c1: '2027-08-02T07:32:53Z', max: '2027-08-02T08:33:40Z', c4: '2027-08-02T09:41:36Z', alt: 26.0 };
  const g = r.guimar;
  let f = fuera([['C1', g.c1, SNOWY.c1], ['maximo', g.max, SNOWY.max], ['C4', g.c4, SNOWY.c4]], 30);
  ok(!f.length && Math.abs(g.obsc * 100 - SNOWY.obsc) <= 0.5 && Math.abs(g.alt - SNOWY.alt) <= 0.3,
     'eclipse de Sol 2027 en Güímar: ' + (g.obsc * 100).toFixed(2) + ' % (snowy.es 78,72), contactos a ±30 s, Sol a ' + g.alt.toFixed(1) + '°',
     f.join(' · ') + ' ' + JSON.stringify(g));
  if (ok(r.sol, 'el calendario del panel trae el eclipse de Sol del 2 de agosto de 2027')) {
    f = fuera([['C1', r.sol.c1, SNOWY.c1], ['maximo', r.sol.max, SNOWY.max], ['C4', r.sol.c4, SNOWY.c4]], 60);
    ok(!f.length && Math.abs(r.sol.obsc * 100 - SNOWY.obsc) <= 1 && Math.abs(r.sol.alt - SNOWY.alt) <= 1 && r.sol.global === 'total',
       '  desde Izaña: ' + (r.sol.obsc * 100).toFixed(1) + ' %, contactos a ±60 s de los de Güímar, total en la franja (global «' + r.sol.global + '»)',
       f.join(' · ') + ' ' + JSON.stringify(r.sol));
  }
  const IMCCE = { p1: '2028-12-31T14:03:54Z', u1: '2028-12-31T15:07:41Z', u2: '2028-12-31T16:16:25Z', max: '2028-12-31T16:52:06Z',
                  u3: '2028-12-31T17:27:49Z', u4: '2028-12-31T18:36:34Z', p4: '2028-12-31T19:40:12Z' };
  if (ok(r.luna, 'el calendario trae el eclipse total de Luna del 31 de diciembre de 2028 (en Izaña la Luna sale eclipsada)')) {
    f = fuera(Object.keys(IMCCE).map(k => [k.toUpperCase(), r.luna[k], IMCCE[k]]), 90);
    ok(!f.length && r.luna.kind === 'total' && r.luna.salePone === 'Sale' && r.luna.entero === false,
       '  sus siete contactos a ±90 s de los del IMCCE, total, y «sale ya eclipsada»', f.join(' · ') + ' ' + JSON.stringify(r.luna));
  }
  ok(r.gem && seg(r.gem, '2026-12-14T14:00:00Z') <= 3600, 'Geminidas 2026: maximo a menos de una hora del de la IMO (14 dic., 14:00 UTC)', r.gem);
  ok(r.qua && seg(r.qua, '2027-01-04T03:30:00Z') <= 3600, 'Cuadrantidas 2027: a menos de una hora del de Star Walk (4 ene., 3:30 UTC)', r.qua);
  ok(r.mj && Math.abs(r.mj.sep - 1.193) <= 0.02 && seg(r.mj.t, '2026-11-16T02:00:00Z') <= 86400 && r.mj.con === 'Leo',
     'Marte y Jupiter: ' + (r.mj ? r.mj.sep.toFixed(3) : '?') + '° en ' + (r.mj && r.mj.con) + ' (Sky Tonight: 1,193°, en Leo, 16 nov. 2026)', JSON.stringify(r.mj));
  ok(!err.length, 'sin errores de pagina', err.slice(0, 3).join(' · '));
  await ctx.close();
}

/* ── 7. las cinco pestanas, en los once idiomas y en dos moviles ──────────
   La noche fija es la del 13 de diciembre de 2026, la de las Geminidas.
   Lo que va oculto hasta tocarlo (el detalle de cada objeto) se abre antes
   de mirar, para que tambien cuente. */
async function pantallas(b) {
  titulo('7. las cinco pestanas, en los ' + IDI.length + ' idiomas, a 320 y a 390 px');
  const problemas = [], errores = [];
  let vistas = 0;
  for (const [ancho, alto] of [[390, 844], [320, 568]]) {
    const { ctx, p, err } = await abrirApp(b, ancho, alto);
    await p.evaluate(async () => {
      window.__faltan = new Set();
      const tx0 = window.tx;
      window.tx = function (k, v) { const r = tx0.apply(this, arguments); if (/^cielo/.test(k) && !r) window.__faltan.add(k); return r; };
      await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar();
      /* lo que se mira en cada vista: textos rotos, botones vacios y lo que se sale */
      window.__mira = () => {
        const panel = document.getElementById('cielo-panel'), cuerpo = document.getElementById('cielo-cuerpo');
        panel.querySelectorAll('.cielo-item').forEach(i => i.classList.add('abierto'));
        const txt = panel.innerText, out = [];
        const roto = txt.match(/undefined|NaN|\[object Object\]|\{[a-z]+\}/g);
        if (roto) out.push('texto roto: ' + [...new Set(roto)].join(', '));
        if (!txt.trim()) out.push('panel vacio');
        const caja = panel.getBoundingClientRect();
        if (caja.right > innerWidth + 1 || caja.left < -1) out.push('el panel se sale de la pantalla (' + Math.round(caja.left) + '..' + Math.round(caja.right) + ' de ' + innerWidth + ')');
        if (cuerpo.scrollWidth > cuerpo.clientWidth + 1) out.push('el contenido es mas ancho que el panel (' + cuerpo.scrollWidth + ' > ' + cuerpo.clientWidth + ')');
        for (const e of panel.querySelectorAll('button')) {
          const vis = e.checkVisibility ? e.checkVisibility() : !!e.offsetParent;
          if (!vis) continue;
          if (!e.textContent.trim() && !e.querySelector('svg,img') && !e.getAttribute('aria-label')) out.push('boton vacio');
          if (e.scrollWidth > e.clientWidth + 1 && e.closest('#cielo-pestanas')) out.push('pestana cortada: «' + e.textContent.trim() + '»');
        }
        panel.querySelectorAll('.cielo-item').forEach(i => i.classList.remove('abierto'));
        return out;
      };
    });
    for (const L of IDI) {
      const r = await p.evaluate(async L => {
        setLang(L);
        const out = [];
        const vista = async (nombre, antes) => {
          try { if (antes) await antes(); } catch (e) { out.push([nombre, 'error: ' + e.message]); return; }
          await new Promise(r => setTimeout(r, nombre.startsWith('mapa') ? 500 : 60));
          n++;
          __mira().forEach(x => out.push([nombre, x]));
        };
        const S = TG_CIELO.estado;
        let n = 0;
        for (const t of ['noche', 'calendario', 'catalogo', 'mapa', 'donde']) await vista(t, () => TG_CIELO.ver(t, '2026-12-13'));
        /* los filtros, pulsando los botones de verdad */
        await TG_CIELO.ver('calendario', '2026-12-13');
        const chipsCal = [...document.querySelectorAll('#cielo-cuerpo .cielo-chips')[0].querySelectorAll('button')].map(x => x.textContent);
        for (let i = 0; i < chipsCal.length; i++) await vista('calendario: ' + chipsCal[i], async () => { document.querySelectorAll('#cielo-cuerpo .cielo-chips')[0].querySelectorAll('button')[i].click(); });
        S.cal = 'todo';
        await TG_CIELO.ver('catalogo', '2026-12-13');
        const nTipos = document.querySelectorAll('#cielo-cuerpo .cielo-chips')[0].querySelectorAll('button').length;
        for (let i = 0; i < nTipos; i++) await vista('catalogo: tipo ' + i, async () => { document.querySelectorAll('#cielo-cuerpo .cielo-chips')[0].querySelectorAll('button')[i].click(); });
        S.cat.tipo = 'todo'; await TG_CIELO.ver('catalogo', '2026-12-13');
        const nNiv = document.querySelectorAll('#cielo-cuerpo .cielo-chips')[1].querySelectorAll('button').length;
        for (let i = 0; i < nNiv; i++) await vista('catalogo: nivel ' + i, async () => { document.querySelectorAll('#cielo-cuerpo .cielo-chips')[1].querySelectorAll('button')[i].click(); });
        S.cat.nivel = 0; S.cat.estaNoche = false; S.cat.busca = '';
        await vista('catalogo: buscar «orion»', async () => { S.cat.busca = 'orion'; await TG_CIELO.ver('catalogo', '2026-12-13'); });
        S.cat.busca = '';
        /* otra noche: la de hoy, que es la que se abre sin tocar nada */
        await vista('noche de hoy', async () => { S.fecha = null; await TG_CIELO.ver('noche'); });
        TG_CIELO.cerrar();
        return { out, n };
      }, L);
      vistas += r.n;
      r.out.forEach(([v, x]) => problemas.push(L + ' · ' + ancho + ' px · ' + v + ': ' + x));
    }
    const faltan = await p.evaluate(() => [...window.__faltan]);
    ok(!faltan.length, ancho + ' px: ninguna fila pedida que no exista (tx() la devolveria vacia)', faltan.join(', '));
    err.forEach(e => errores.push(ancho + ' px: ' + e));
    if (ancho === 390) { await extras(p); await fichas(p); }
    await ctx.close();
  }
  ok(!problemas.length, vistas + ' vistas sin texto roto, sin botones vacios y sin nada que se salga', problemas.slice(0, 10).join('\n        ') + (problemas.length > 10 ? '\n        y ' + (problemas.length - 10) + ' mas' : ''));
  ok(!errores.length, 'sin errores de pagina', errores.slice(0, 3).join(' · '));
}

/* la luz roja, la carta del cielo y el cambio de idioma con el panel abierto */
async function extras(p) {
  /* «de dia se va a la noche cerrada» pide que sea de dia: el reloj de la pagina,
     a las 13:00 UTC del 13 de diciembre (el Sol a 38°). Con el reloj de verdad, la
     noche del 13-12 la carta se abria, como debe, en «Ahora», y esta prueba salia
     roja por la hora a la que pasaba (auditoria de la nota 129, 13-12 por la noche). */
  await p.clock.setFixedTime(new Date('2026-12-13T13:00:00Z'));
  const r = await p.evaluate(async () => {
    const out = {};
    setLang('es');
    await TG_CIELO.ver('noche', '2026-12-13');
    /* el idioma cambia con el panel abierto: se repinta solo (TG_IDIOMA) */
    setLang('de'); await new Promise(r => setTimeout(r, 300));
    out.titulo = document.getElementById('cielo-titulo').textContent;
    out.pestana = document.querySelector('#cielo-pestanas button').textContent;
    out.esperado = [UI_TX.cieloTitulo.de, UI_TX.cieloPesNoche.de];
    setLang('es');
    /* la luz roja: se pone, se va al cerrar, vuelve al abrir y se recuerda */
    const rojo = document.getElementById('cielo-rojo');
    out.rojoVisible = !rojo.hidden;
    rojo.click();
    out.rojoPuesto = document.documentElement.classList.contains('cielo-rojo') && rojo.getAttribute('aria-pressed') === 'true';
    TG_CIELO.cerrar();
    out.rojoAlCerrar = document.documentElement.classList.contains('cielo-rojo');
    await TG_CIELO.ver('noche', '2026-12-13');
    out.rojoAlAbrir = document.documentElement.classList.contains('cielo-rojo');
    try { out.rojoGuardado = localStorage.getItem('tgo_cielo_rojo'); } catch (e) {}
    rojo.click();
    out.rojoQuitado = !document.documentElement.classList.contains('cielo-rojo');
    /* la noche sin Luna: el total es la suma de los tramos que se ensenan
       (contando muestras de cinco minutos salian 5 minutos de mas) */
    out.sinLuna = [];
    for (const f of ['2026-12-13', '2026-10-17', '2027-01-04', '2027-06-21']) {
      await TG_CIELO.ver('noche', f);
      const filas = [...document.querySelectorAll('#cielo-cuerpo .cielo-fila')].map(x => [...x.children].map(y => y.textContent));
      const val = k => (filas.find(x => x[0] === UI_TX['cielo' + k].es) || [])[1] || '';
      const tot = val('SinLuna').match(/(\d+) h (\d+) min/);
      const tramos = [...val('SinLunaDe').matchAll(/(\d\d):(\d\d)–(\d\d):(\d\d)/g)]
        .reduce((a, m) => a + ((+m[3] * 60 + +m[4]) - (+m[1] * 60 + +m[2]) + 1440) % 1440, 0);
      out.sinLuna.push({ f, total: tot ? +tot[1] * 60 + +tot[2] : null, tramos, texto: val('SinLuna') + ' / ' + val('SinLunaDe') });
    }
    /* la carta: de dia se va a la noche cerrada, y pinta estrellas */
    await TG_CIELO.ver('mapa', '2026-12-13');
    await new Promise(r => setTimeout(r, 600));
    const n = TG_CIELO.noche('2026-12-13'), t = TG_CIELO.estado.mapa.t;
    out.mapaDeNoche = !!t && t >= n.oscuro.date && t <= n.claro.date;
    const cv = document.querySelector('#cielo-cuerpo canvas');
    if (cv) {
      const c = cv.getContext('2d'), d = c.getImageData(0, 0, cv.width, cv.height).data;
      let claros = 0; for (let i = 0; i < d.length; i += 4) if (d[i] + d[i + 1] + d[i + 2] > 450) claros++;
      out.mapaPuntos = claros; out.mapaTam = [cv.width, cv.height];
    }
    TG_CIELO.cerrar();
    return out;
  });
  await p.clock.setSystemTime(new Date());        // el reloj, de vuelta a hoy
  ok(r.titulo === r.esperado[0] && r.pestana.includes(r.esperado[1]), 'con el panel abierto, al pasar al aleman se repinta en aleman', JSON.stringify([r.titulo, r.pestana]));
  ok(r.rojoVisible && r.rojoPuesto && !r.rojoAlCerrar && r.rojoAlAbrir && r.rojoGuardado === '1' && r.rojoQuitado,
     'la luz roja: se pone, se quita al cerrar el panel, vuelve al abrirlo y se recuerda', JSON.stringify(r));
  const sl = r.sinLuna.filter(x => x.total !== null);
  ok(sl.length >= 3 && sl.every(x => Math.abs(x.total - x.tramos) <= 2), 'la noche sin Luna suma lo que dicen sus tramos (' + sl.length + ' noches)',
     JSON.stringify(r.sinLuna));
  ok(r.mapaDeNoche && r.mapaPuntos > 200, 'la carta del cielo se abre en plena noche y pinta estrellas (' + r.mapaPuntos + ' pixeles claros en ' + (r.mapaTam || []).join('×') + ')', JSON.stringify(r));
}

/* Lo que dice cada ficha del catalogo, contra datos/cielo.json leido aqui, en
   crudo. Los demas controles miran que no haya «undefined» ni «NaN», pero una
   cifra equivocada es texto perfecto: el 17 de octubre de 2026 las 51
   estrellas decian «Su brillo varía entre mag. 0,9 y −0,3» (Sirio) con las
   componentes de su vector, y solo siete varian. Se mira en castellano, con
   el mismo formato que el panel: magnitudes con un decimal y el menos
   tipografico. */
async function fichas(p) {
  const crudo = {
    est: D.estrellas.map(e => ({ h: e.h, alt: e.alt, sp: e.sp, vr: e.vr || null })),
    vari: D.variables.map(v => ({ h: v.h, max: v.max, min: v.min, per: v.per, tipo: v.tipo })),
    dob: D.dobles.map(d => ({ id: d.id, sep: d.sep, m1: d.m1, m2: d.m2 })),
    obj: D.objetos.filter(o => o.niv).map(o => ({ id: o.id, alt: o.alt, m: o.m, tam: o.tam || null })),
    con: Object.entries(D.con).map(([k, c]) => ({ k, n6v: c.n6v, vis: c.vis })),
    lat: D.obs.lat
  };
  const r = await p.evaluate(async crudo => {
    setLang('es');
    const num = (x, d) => Number(x).toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d });
    const mag = m => { const q = Math.round(m * 10) / 10 + 0; return q < 0 ? '−' + num(-q, 1) : num(q, 1); };
    const U = k => UI_TX['cielo' + k].es;
    const fila = (k, v) => Object.keys(v).reduce((s, x) => s.split('{' + x + '}').join(v[x]), U(k));
    const S = TG_CIELO.estado, mal = [], vistas = { est: 0, var: 0, dob: 0, obj: 0, con: 0 };
    S.cat.nivel = 0; S.cat.busca = ''; S.cat.estaNoche = false;
    const mirar = async (tipo, comprobar) => {
      S.cat.tipo = tipo; await TG_CIELO.ver('catalogo', '2026-12-13');
      const items = [...document.querySelectorAll('#cielo-cuerpo .cielo-item')];
      const lista = TG_CIELO.catalogo().filter(x => x.tipo === tipo);
      if (items.length !== Math.min(lista.length, 250)) mal.push(tipo + ': ' + items.length + ' fichas para ' + lista.length);
      items.forEach((it, i) => { it.classList.add('abierto'); comprobar(lista[i], it.innerText); });
    };
    const pide = (donde, txt, frase) => { if (!txt.includes(frase)) mal.push(donde + ': falta «' + frase + '»'); };
    const prefijoRango = U('VariableRango').split('{a}')[0];
    await mirar('estrellas', (x, txt) => {
      const e = crudo.est.find(y => y.h === x.o.h); vistas.est++;
      if (!e) { mal.push('estrella ' + x.o.h + ' no esta en datos/cielo.json'); return; }
      pide(x.nombre, txt, fila('AltMax', { alt: num(e.alt, 0) }));
      if (e.sp) pide(x.nombre, txt, fila('Espectro', { s: e.sp }));
      if (e.vr) pide(x.nombre, txt, fila('VariableRango', { a: mag(e.vr[1]), b: mag(e.vr[2]) }));
      else if (txt.includes(prefijoRango)) mal.push(x.nombre + ': dice que varia y en el catalogo no varia');
    });
    await mirar('variables', (x, txt) => {
      const v = crudo.vari.find(y => y.h === x.o.h); vistas.var++;
      if (!v) { mal.push('variable ' + x.o.h + ' no esta en datos/cielo.json'); return; }
      pide(x.nombre, txt, fila('VariableRango', { a: mag(v.max), b: mag(v.min) }));
      if (v.per && v.tipo !== 'NR') pide(x.nombre, txt, fila('Periodo', { d: num(v.per, v.per < 20 ? 2 : 0) }));
    });
    await mirar('sistemas', (x, txt) => {
      const d = crudo.dob.find(y => y.id === x.o.id); vistas.dob++;
      if (!d) { mal.push('doble ' + x.o.id + ' no esta en datos/cielo.json'); return; }
      if (d.sep !== null) pide(x.nombre, txt, d.sep >= 120 ? fila('SeparacionMin', { s: num(d.sep / 60, 1) }) : fila('Separacion', { s: num(d.sep, d.sep < 100 ? 1 : 0) }));
      if (d.m1 !== null && d.m2 !== null) pide(x.nombre, txt, fila('Componentes', { a: mag(d.m1), b: mag(d.m2) }));
    });
    const arco = x => num(x, x < 10 ? 1 : 0) + '′';
    for (const tipo of ['cumulos', 'nebulosas', 'galaxias']) await mirar(tipo, (x, txt) => {
      const o = crudo.obj.find(y => y.id === x.o.id); vistas.obj++;
      if (!o) { mal.push('objeto ' + x.o.id + ' no esta en datos/cielo.json'); return; }
      const nom = x.nombre || x.des;
      pide(nom, txt, fila('AltMax', { alt: num(o.alt, 0) }));
      if (o.m !== null) pide(nom, txt, fila('Mag', { m: mag(o.m) }));
      if (o.tam) pide(nom, txt, fila('Tamano', { t: o.tam[1] ? arco(o.tam[0]) + ' × ' + arco(o.tam[1]) : arco(o.tam[0]) }));
    });
    await mirar('constelaciones', (x, txt) => {
      const c = crudo.con.find(y => y.k === x.ab); vistas.con++;
      if (!c) { mal.push('constelacion ' + x.ab + ' no esta en datos/cielo.json'); return; }
      pide(x.nombre, txt, fila('ConEstrellas', { n: String(c.n6v) }));
      if (c.vis === 'p') pide(x.nombre, txt, fila('ConParcialDet', { d: '−' + num(90 - crudo.lat, 0) }));
    });
    S.cat.tipo = 'todo';
    TG_CIELO.cerrar();
    return { mal, vistas };
  }, crudo);
  ok(!r.mal.length && r.vistas.est === D.estrellas.length && r.vistas.var === D.variables.length && r.vistas.dob === D.dobles.length &&
     r.vistas.obj === D.objetos.filter(o => o.niv).length && r.vistas.con === Object.keys(D.con).length,
     'cada ficha dice lo que dice el catalogo: ' + r.vistas.est + ' estrellas (' + D.estrellas.filter(e => e.vr).length + ' variables), ' +
     r.vistas.var + ' variables, ' + r.vistas.dob + ' sistemas, ' + r.vistas.obj + ' objetos y ' + r.vistas.con +
     ' constelaciones: altura, brillo, tamaño, periodo, separacion y estrellas',
     r.mal.slice(0, 6).join(' · ') + (r.mal.length > 6 ? ' · y ' + (r.mal.length - 6) + ' mas' : ''));
}

/* ── 8. sin conexion de verdad ───────────────────────────────────────────
   Un servidor solo para esto: se carga la app, el service worker instala
   (y precachea el panel sin que nadie lo haya abierto), y el servidor se
   APAGA. Despues se recarga y se abre el panel. Si algo del panel no
   estuviera en el cache, no habria de donde sacarlo. */
async function sinConexion(b) {
  titulo('8. sin conexion: el servidor apagado, como en el Teide');
  const puerto = Number(PUERTO) + 7;
  const srv = spawn('python3', ['-m', 'http.server', String(puerto), '--bind', '127.0.0.1'], { cwd: RAIZ, stdio: 'ignore' });
  try {
    for (let i = 0; i < 50; i++) {
      try { await new Promise((ok_, mal) => require('http').get('http://127.0.0.1:' + puerto + '/sw.js', r => { r.resume(); ok_(); }).on('error', mal)); break; }
      catch (e) { await new Promise(r => setTimeout(r, 100)); }
    }
    const { ctx, p, err } = await abrirApp(b, 390, 844, puerto, true);
    const listo = await p.evaluate(async () => {
      const reg = await navigator.serviceWorker.ready;
      for (let i = 0; i < 100; i++) {
        const ya = await Promise.all(['./modulos/cielo.js', './vendor/astronomy.browser.min.js', './datos/cielo.json', './index.html', './vendor/satellite.js', './datos/satelites.json'].map(u => caches.match(new URL(u, location.href).href)));
        if (ya.every(Boolean)) return { activo: !!reg.active };
        await new Promise(r => setTimeout(r, 200));
      }
      return { activo: !!reg.active, falta: true };
    });
    ok(listo.activo && !listo.falta, 'el service worker instala la app y deja el panel en el cache sin abrirlo', JSON.stringify(listo));
    /* las curiosidades de las constelaciones van un fichero por idioma: se
       guardan la primera vez que se abre el panel con conexion («abra el
       panel una vez con conexion y se guarda solo») */
    const cur = await p.evaluate(async () => {
      for (let i = 0; i < 50 && !navigator.serviceWorker.controller; i++) await new Promise(r => setTimeout(r, 100));
      await window.TG_CIELO_CARGAR(); TG_CIELO.abrir(); await TG_CIELO.curiosidades();
      const u = new URL('./idiomas/cielo/es.json', location.href).href;
      for (let i = 0; i < 50; i++) { if (await caches.match(u)) break; await new Promise(r => setTimeout(r, 100)); }
      TG_CIELO.cerrar();
      return { guardado: !!(await caches.match(u)), otro: !!(await caches.match(new URL('./idiomas/cielo/en.json', location.href).href)) };
    });
    ok(cur.guardado && !cur.otro, 'abierto una vez con conexion, el fichero de las curiosidades del idioma queda guardado (y solo el suyo)', JSON.stringify(cur));
    srv.kill(); await new Promise(r => setTimeout(r, 300));
    await p.reload({ waitUntil: 'load' });
    await p.waitForTimeout(1500);
    const r = await p.evaluate(async () => {
      if (typeof TG_CIELO_CARGAR !== 'function') return { app: false };
      try { await window.TG_CIELO_CARGAR(); await TG_CIELO.ver('noche', '2026-12-13'); } catch (e) { return { app: true, error: String(e) }; }
      const txt = document.getElementById('cielo-panel').innerText;
      await TG_CIELO.curiosidades();
      const ori = TG_CIELO.ficha({ con: 'Ori' }, new Date()).querySelector('.cielo-curio-txt');
      return { app: true, motor: typeof Astronomy !== 'undefined', datos: !!TG_CIELO.estado.datos, fallo: TG_CIELO.estado.fallo,
               luna: txt.includes(UI_TX.cieloLuna ? UI_TX.cieloLuna.es : 'Luna'), error: txt.includes(UI_TX.cieloErrorCarga.es),
               curiosidad: ori ? ori.innerText.length : 0 };
    });
    ok(r.app && r.motor && r.datos && !r.fallo && r.luna && !r.error, 'con el servidor apagado, el panel abre: motor, catalogo y la noche calculada', JSON.stringify(r));
    ok(r.curiosidad > 60, 'y la ficha de Orion lleva su curiosidad, sacada de lo guardado', JSON.stringify(r));
    /* 21 de octubre, tercer bloque: «Antes de subir al Teide» tiene que decir que esta guardado */
    const off = await p.evaluate(async () => {
      const espera = ms => new Promise(r => setTimeout(r, ms));
      const listo = await TG_CIELO.cacheListo();
      await TG_CIELO.ver('donde'); await espera(800);
      const e = document.querySelector('#cielo-cuerpo .cielo-offline');
      return { listo, texto: e ? e.innerText : '', ok: !!(e && e.classList.contains('cielo-offline-ok')) };
    });
    ok(off.listo === true && off.ok && /Guardado en el móvil/.test(off.texto), '«Antes de subir al Teide» comprueba la cache del movil y dice que el panel esta guardado', JSON.stringify(off));
    ok(!err.filter(e => !/Failed to fetch|NetworkError|ERR_/i.test(e)).length, 'sin errores de pagina (fuera de los de red)', err.slice(0, 3).join(' · '));
    await ctx.close();
  } finally { try { srv.kill(); } catch (e) {} }
}

/* ── 9. «Apunta al cielo» y la ficha ──────────────────────────────────────
   Los sensores se simulan con los eventos que la API DeviceOrientation (W3C)
   daria: alpha es el rumbo (a la izquierda, 360 − az) respecto al norte
   MAGNETICO -asi lo da Chrome en Android (deviceorientationabsolute) y
   webkitCompassHeading en iOS («relative to magnetic north», Apple)-, y
   beta la inclinacion: 90 es de pie, mas de 90 es la camara mirando al
   cielo. El panel corrige la declinacion del WMM2025 (datos/cielo.json), asi
   que para apuntar a un astro con azimut verdadero A se simula el rumbo
   magnetico A − D. La camara es la falsa de Chromium (un video de prueba).
   Wikipedia se responde aqui con JSON falso, con un titulo en aleman por
   los enlaces entre idiomas, una foto con URL no segura (tiene que
   rechazarse) y texto con <script> (tiene que salir como texto). En
   frances no hay enlace: la ficha lo dice en frances, sin nada en ingles
   (Jerome, 21-10-2026). Y los enlaces al italiano no llegan (la red se
   corta): no se sabe, asi que no se dice nada ni se guarda. */
async function apunta(b) {
  titulo('9. «Apunte al cielo», la ficha y Wikipedia');
  const { ctx, p, err } = await abrirApp(b, 390, 844, null, false, { permissions: ['camera', 'accelerometer', 'gyroscope', 'magnetometer'], isMobile: true, hasTouch: true });
  const WIKI = {
    'en/Alpha_Orionis': { type: 'standard', title: 'Betelgeuse', titles: { canonical: 'Betelgeuse' }, description: 'Red supergiant star in the constellation Orion',
      extract: 'Betelgeuse is a red supergiant star of spectral type M1-2 and one of the largest stars visible to the naked eye.',
      thumbnail: { source: 'https://upload.wikimedia.org/wikipedia/commons/thumb/x/Betelgeuse.jpg/320px-Betelgeuse.jpg' },
      content_urls: { desktop: { page: 'https://en.wikipedia.org/wiki/Betelgeuse' }, mobile: { page: 'https://en.m.wikipedia.org/wiki/Betelgeuse' } } },
    'de/Beteigeuze': { type: 'standard', title: 'Beteigeuze', description: 'Stern im Sternbild Orion',
      extract: 'Beteigeuze ist ein Roter Überriese im Sternbild Orion. <script>alert(1)</script> Er ist einer der größten bekannten Sterne.',
      thumbnail: { source: 'javascript:alert(1)' }, content_urls: { mobile: { page: 'https://de.m.wikipedia.org/wiki/Beteigeuze' } } },
    'en/Jupiter': { type: 'standard', title: 'Jupiter', titles: { canonical: 'Jupiter' }, description: 'Fifth planet from the Sun', extract: 'Jupiter is the fifth planet from the Sun and the largest in the Solar System.',
      content_urls: { mobile: { page: 'https://en.m.wikipedia.org/wiki/Jupiter' } } },
    'en/Castor_(star)': { type: 'standard', title: 'Castor (star)', description: 'Star system in the constellation Gemini', extract: 'Castor is a sextuple star system in the constellation Gemini.', content_urls: { mobile: { page: 'https://en.m.wikipedia.org/wiki/Castor_(star)' } } },
    'en/Alpha_Geminorum': { type: 'standard', title: 'Castor (star)', description: 'Star system in the constellation Gemini', extract: 'Castor is a sextuple star system in the constellation Gemini.', content_urls: { mobile: { page: 'https://en.m.wikipedia.org/wiki/Castor_(star)' } } },
    'en/Messier_42': { type: 'standard', title: 'Orion Nebula', description: 'Diffuse nebula in the constellation Orion', extract: 'The Orion Nebula is a diffuse nebula situated in the Milky Way.', content_urls: { mobile: { page: 'https://en.m.wikipedia.org/wiki/Orion_Nebula' } } },
    'en/Vega': { type: 'standard', title: 'Vega', description: 'Brand of electric vehicles', extract: 'Vega is a brand.', content_urls: { mobile: { page: 'https://en.m.wikipedia.org/wiki/Vega' } } },
    'en/Alpha_Lyrae': { type: 'disambiguation', title: 'Alpha Lyrae', description: 'Topics referred to by the same term', extract: 'Alpha Lyrae may refer to:', content_urls: { mobile: { page: 'https://en.m.wikipedia.org/wiki/Alpha_Lyrae' } } },
  };
  const pedidas = [];
  await p.route(/wikipedia\.org/, r => {
    const u = new URL(r.request().url()); pedidas.push(u.host + u.pathname + u.search);
    let m = u.pathname.match(/^\/api\/rest_v1\/page\/summary\/(.+)$/);
    if (m) {
      const k = u.host.split('.')[0] + '/' + decodeURIComponent(m[1]);
      return WIKI[k] ? r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(WIKI[k]) }) : r.fulfill({ status: 404, contentType: 'application/json', body: '{"type":"https://mediawiki.org/wiki/HyperSwitch/errors/not_found"}' });
    }
    if (u.pathname === '/w/api.php' && u.searchParams.get('prop') === 'langlinks') {
      const t = u.searchParams.get('titles'), l = u.searchParams.get('lllang');
      if (l === 'it') return r.abort('internetdisconnected');
      const ll = t === 'Betelgeuse' && l === 'de' ? [{ lang: 'de', title: 'Beteigeuze' }] : [];
      return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ batchcomplete: true, query: { pages: [{ title: t, langlinks: ll }] } }) });
    }
    return r.abort();
  });
  await p.evaluate(async () => { await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar(); });
  /* la declinacion que usa el panel: la del catalogo, interpolada */
  const dec = await p.evaluate(() => ({ hoy: TG_CIELO.declinacion(new Date()), a: TG_CIELO.declinacion(new Date('2026-01-01T00:00:00Z')), m: TG_CIELO.declinacion(new Date('2026-07-02T12:00:00Z')), fin: TG_CIELO.declinacion(new Date('2035-01-01T00:00:00Z')) }));
  const an = D.declinacion.anios;
  ok(Math.abs(dec.a - an[1][1]) < 1e-9 && Math.abs(dec.m - (an[1][1] + an[2][1]) / 2) < 0.002 && dec.fin === an[5][1],
     'el panel interpola la declinacion del catalogo (1-1-2026: ' + dec.a + '°, mitad de 2026: ' + dec.m.toFixed(3) + '°, pasado 2030 se queda en ' + dec.fin + '°)', JSON.stringify(dec));
  /* la ficha, en castellano, con las cifras calculadas aqui aparte */
  const f = await p.evaluate(() => {
    setLang('es');
    const D = TG_CIELO.estado.datos, A = Astronomy, t = new Date('2026-12-13T22:00:00Z');
    const txt = sel => TG_CIELO.ficha(sel, t).innerText;
    const bet = D.estrellas.find(e => e.n === 'Betelgeuse'), sir = D.estrellas.find(e => e.n === 'Sirius');
    const m42 = D.objetos.find(o => o.id === 'M42');
    const lj = TG_CIELO.lunasJupiter(t);
    const g = A.GeoVector(A.Body.Moon, A.MakeTime(t), true), dLuna = Math.sqrt(g.x * g.x + g.y * g.y + g.z * g.z) * A.KM_PER_AU;
    const gj = A.GeoVector(A.Body.Jupiter, A.MakeTime(t), true), dJup = Math.sqrt(gj.x * gj.x + gj.y * gj.y + gj.z * gj.z) * A.KM_PER_AU;
    const fichaJ = TG_CIELO.ficha({ planeta: 'Jupiter' }, t);
    return { bet: txt({ k: 'est', rec: bet, v: bet.v }), sir: txt({ k: 'est', rec: sir, v: sir.v }), luna: txt({ planeta: 'Moon' }), sol: txt({ planeta: 'Sun' }),
             jup: fichaJ.innerText, jupCirculos: fichaJ.querySelectorAll('svg.cielo-lunas-j circle').length, m42: txt({ k: 'obj', rec: m42, v: m42.v }), ori: txt({ con: 'Ori' }),
             betK: TG_CIELO.kelvinBV(bet.bv), betClase: TG_CIELO.claseMK(bet.sp), lj: lj.lunas.map(l => [l.k, l.e, l.n, l.atras]), dLuna, dJup,
             carta7: txt({ est: D.est.find(e => e[6] === '7 Cet') }) };
  });
  const bet = D.estrellas.find(e => e.n === 'Betelgeuse'), sir = D.estrellas.find(e => e.n === 'Sirius');
  const kelvin = bv => 4600 * (1 / (0.92 * bv + 1.7) + 1 / (0.92 * bv + 0.62));       // Ballesteros 2012
  const num = (x, d) => Number(x).toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d });
  const dos = x => { const q = Math.pow(10, Math.floor(Math.log10(x)) - 1); return Math.round(x / q) * q; };
  const pide = (donde, txt, frase, lista) => { if (!txt.includes(frase)) lista.push(donde + ': falta «' + frase + '»'); };
  const mal = [];
  pide('Betelgeuse', f.bet, 'Tipo espectral: ' + bet.sp, mal);
  pide('Betelgeuse', f.bet, 'Clase: supergigante', mal);
  pide('Betelgeuse', f.bet, 'Color: rojo anaranjado, con una temperatura de unos ' + num(Math.round(kelvin(bet.bv) / 100) * 100, 0) + ' K', mal);
  pide('Betelgeuse', f.bet, 'Está a unos ' + num(dos(bet.al), 0) + ' años luz: la luz que ve salió de ella hace unos ' + num(dos(bet.al), 0) + ' años', mal);
  pide('Betelgeuse', f.bet, 'Brilla como unos ' + num(dos(bet.lum), 0) + ' soles', mal);
  pide('Betelgeuse', f.bet, 'Su brillo varía entre mag. ' + num(bet.vr[1], 1) + ' y ' + num(bet.vr[2], 1), mal);
  pide('Betelgeuse', f.bet, 'Altura máxima desde Tenerife: ' + num(bet.alt, 0) + '°', mal);
  // «a la» vale para «a las 21:10» y para la una, «a la 01:10» (12-11-2026)
  pide('Betelgeuse', f.bet, 'Esta noche', mal); pide('Betelgeuse', f.bet, 'Sale a la', mal); pide('Betelgeuse', f.bet, 'se pone a la', mal);
  /* el año en que salio la luz: la fecha de la ficha menos 8,6 años de 365,25 dias. Hasta el 1-1-2027 se pedia el año de HOY menos 9: la
     ficha es de una fecha fija, asi que fallaba sola con el año nuevo, y daba por bueno un año de menos (ver la comprobacion de abajo) */
  const anioLuz = (t, al) => +new Intl.DateTimeFormat('en-GB', { timeZone: 'Atlantic/Canary', year: 'numeric' }).format(new Date(t - al * 365.25 * 864e5));
  pide('Sirio', f.sir, 'Está a ' + num(sir.al, 1) + ' años luz: la luz que ve salió de ella en ' + anioLuz(Date.parse('2026-12-13T22:00:00Z'), sir.al), mal);
  pide('Sirio', f.sir, 'Brilla como unos ' + num(dos(sir.lum), 0) + ' soles', mal);
  pide('Sirio', f.sir, 'Clase: enana, como el Sol', mal);
  pide('Sirio', f.sir, 'Es la estrella más brillante de Can Mayor', mal);
  if (/más brillante/.test(f.bet)) mal.push('Betelgeuse: dice que es la mas brillante de Orion, y es Rigel (HYG)');
  if (/varía/.test(f.sir)) mal.push('Sirio: dice que varía');
  pide('Luna', f.luna, 'A ' + num(Math.round(f.dLuna / 100) * 100, 0) + ' km: su luz tarda ' + num(f.dLuna / 299792.458, 2) + ' segundos', mal);
  pide('Luna', f.luna, 'Edad de la Luna: ', mal); pide('Luna', f.luna, '% iluminada', mal);
  pide('Sol', f.sol, 'Nunca mire el Sol', mal);
  pide('Júpiter', f.jup, 'A ' + num(f.dJup / 1e6, 0) + ' millones de km de la Tierra', mal);
  pide('Júpiter', f.jup, 'Sus cuatro lunas grandes ahora', mal);
  /* Calisto llega a unos 26 radios de Jupiter (unos 10 minutos de arco); el
     eje de las lunas se ve inclinado respecto al ecuador celeste hasta unos
     23 grados (la eclíptica), asi que el norte-sur llega a un tercio del
     este-oeste */
  /* y las cuatro, con su nombre, dentro del dibujo: el eje de Jupiter se ve inclinado, y las de fuera caian por encima o por debajo (nota 174) */
  const jupFuera = await p.evaluate(() => { const mal = []; for (let i = 0; i < 120; i++) { const t = new Date(Date.parse('2027-01-01T23:00:00Z') + i * 864e5 * 3.1), s = TG_CIELO.ficha({ planeta: 'Jupiter' }, t).querySelector('svg.cielo-lunas-j'), [, , W, H] = s.getAttribute('viewBox').split(' ').map(Number);
    const n = [...s.querySelectorAll('circle, text')].filter(e => { const x = +(e.getAttribute('cx') || e.getAttribute('x')), y = +(e.getAttribute('cy') || e.getAttribute('y')); return !(x > 1 && x < W - 1 && y > 1 && y < H + .5); }).length; if (n) mal.push(t.toISOString().slice(0, 10) + ': ' + n); } return mal; });
  if (jupFuera.length) mal.push('lunas de Jupiter fuera del dibujo en ' + jupFuera.length + ' noches de 120: ' + jupFuera.slice(0, 4));
  /* una fecha que acaba en abreviatura y la frase con su punto: uno solo (en bulgaro salia «2027 г..») */
  const puntos = await p.evaluate(() => { const l = currentLang; currentLang = 'bg'; const r = [tx('cieloViaLacteaVuelve', { f: '29.01.2027 г.' }), tx('cieloViaLacteaVuelve', { f: '29.01.2027' })]; currentLang = l; return r; });
  if (!/2027 г\.$/.test(puntos[0]) || !/2027\.$/.test(puntos[1])) mal.push('el punto final despues de «г.»: ' + JSON.stringify(puntos));
  if (f.jupCirculos !== 4 || f.lj.length !== 4 || f.lj.some(l => !isFinite(l[1]) || !isFinite(l[2]) || Math.abs(l[1]) > 700 || Math.abs(l[2]) > 0.45 * Math.abs(l[1]) + 40)) mal.push('lunas de Jupiter: ' + JSON.stringify(f.lj) + ' / ' + f.jupCirculos + ' circulos');
  pide('M42', f.m42, 'mag. ' + num(D.objetos.find(o => o.id === 'M42').m, 1), mal); pide('M42', f.m42, 'Tamaño aparente: ', mal); pide('M42', f.m42, 'Nebulosa', mal);
  pide('Orión', f.ori, 'Estrellas a simple vista (hasta mag. 6) que salen sobre el horizonte: ' + D.con.Ori.n6v, mal);
  pide('7 Cet', f.carta7, 'Tipo espectral: ' + D.est.find(e => e[6] === '7 Cet')[7], mal);
  const roto = [f.bet, f.sir, f.luna, f.sol, f.jup, f.m42, f.ori, f.carta7].join('\n').match(/undefined|NaN|\[object|\{[a-z]+\}/g);
  if (roto) mal.push('texto roto: ' + roto.join(', '));
  ok(!mal.length, 'la ficha dice lo que dan el catalogo y el motor: Betelgeuse, Sirio, la Luna, el Sol, Jupiter y sus lunas, M42, Orion y una estrella de la carta (7 Cet)', mal.slice(0, 6).join(' · '));
  /* y en las 19 estrellas con nombre a menos de 100 años luz, en ocho dias del año: en la ficha y en la noche guiada (1-1-2027) */
  const DIAS = ['2026-03-01', '2026-06-15', '2026-09-15', '2026-12-13', '2026-12-31', '2027-01-01', '2027-03-01', '2027-09-15'];
  const luz = await p.evaluate(dias => {
    const D = TG_CIELO.estado.datos, out = [], anio = x => { const m = String(x).match(/salió de ella en (\d{4})/); return m ? +m[1] : null; };
    for (const d of dias) {
      const t = new Date(d + 'T22:00:00Z');
      for (const e of D.estrellas) if (e.al && e.al < 100) out.push(['ficha', e.n, e.al, d, anio(TG_CIELO.ficha({ k: 'est', rec: e, v: e.v }, t).innerText)]);
      for (const x of TG_CIELO.guia(d)) if (x.clave === 'estrella' && x.sel.rec.al && x.sel.rec.al < 100) out.push(['guia', x.sel.rec.n, x.sel.rec.al, d, anio(x.que)]);
    }
    return out;
  }, DIAS);
  /* la ficha es de las 22:00 en punto. La noche guiada elige su hora, de ese dia o de la madrugada: si la luz salio en Nochevieja
     (Vega, a 25 años luz justos, el 31 de diciembre) valen los dos años, el de un dia antes y el de un dia despues */
  const deLuz = luz.map(([q, n, al, d, y]) => { const t = Date.parse(d + 'T22:00:00Z'), m = q === 'ficha' ? 0 : 864e5; return { q, n, al, d, y, a: anioLuz(t - m, al), b: anioLuz(t + m, al) }; });
  const malLuz = deLuz.filter(x => x.y !== x.a && x.y !== x.b), deLa = q => deLuz.filter(x => x.q === q).length;
  ok(!malLuz.length && deLa('ficha') === 19 * DIAS.length && deLa('guia') >= DIAS.length,
     'el año en que salió la luz, contado con su fracción: ' + deLa('ficha') + ' fichas (19 estrellas a menos de 100 años luz, en ' + DIAS.length + ' días) y ' + deLa('guia') + ' paradas de la noche guiada',
     malLuz.slice(0, 6).map(x => x.q + ' de ' + x.n + ' (' + x.al + ') el ' + x.d + ': dice ' + x.y + ', salió en ' + x.a).join(' · '));
  /* La una (12-11-2026): en castellano y en italiano, con la una el artículo va en singular («Sale a la 01:10»,
     «Sorge all’01:10»; tx, txLaUna). Todas las filas de UI_TX, ya con las del cielo, con la una en cada marca de hora
     (y un 2 en {n}, que elige el plural): ninguna deja «las 01:10» ni «alle», «dalle» o «le 01:10»; y las demás
     horas siguen con su «a las» y su «alle». */
  const una = await p.evaluate(() => {
    const antes = currentLang, mal = [];
    let n = 0, bien = [];
    try {
      for (const l of ['es', 'it']) {
        currentLang = l;
        for (const k of Object.keys(UI_TX)) {
          const s0 = UI_TX[k] && UI_TX[k][l];
          if (typeof s0 !== 'string' || !/\{[A-Za-z0-9_]+\}/.test(s0)) continue;
          const v = {};
          for (const m of s0.match(/\{[A-Za-z0-9_]+\}/g)) v[m.slice(1, -1)] = m === '{n}' ? 2 : '01:10';
          const s = tx(k, v); n++;
          if (l === 'es' ? /(^|\s)[Ll]as 01:10/.test(s) : /(^|\s)([Aa]|[Dd]a|[Ss]u|[Dd]e|[Nn]e)lle 01:10|(^|\s)[Ll]e 01:10/.test(s)) mal.push(l + ' ' + k + ': «' + s.slice(0, 90) + '»');
        }
      }
      currentLang = 'es'; bien.push(tx('cieloLunaSale', { h: '01:10' }), tx('cieloLunaSale', { h: '11:10' }));
      currentLang = 'it'; bien.push(tx('cieloLunaSale', { h: '01:10' }), tx('cieloLunaSale', { h: '11:10' }), tx('cieloVisibleDeA', { a: '23:40', b: '01:10' }));
    } finally { currentLang = antes; }
    return { n, mal, bien };
  });
  // las del cielo son unas 180 por idioma: con menos de 350, es que no se leyeron
  ok(!una.mal.length && una.n > 350 && JSON.stringify(una.bien) === JSON.stringify(['Sale a la 01:10', 'Sale a las 11:10', 'Sorge all’01:10', 'Sorge alle 11:10', 'Visibile dalle 23:40 all’01:10']),
     'la una, en castellano y en italiano: «Sale a la 01:10», «Sorge all’01:10» (y «a las 11:10», «alle 11:10»), en las ' + una.n + ' filas con marcas de la app y del cielo',
     JSON.stringify({ mal: una.mal.slice(0, 6), bien: una.bien, n: una.n }));
  /* en los once idiomas: sin texto roto, y los mismos datos (mismo numero de lineas) */
  const porIdioma = await p.evaluate(IDI => {
    const D = TG_CIELO.estado.datos, t = new Date('2026-12-13T22:00:00Z'), out = {};
    const bet = D.estrellas.find(e => e.n === 'Betelgeuse'), m42 = D.objetos.find(o => o.id === 'M42');
    for (const L of IDI) {
      setLang(L);
      out[L] = [{ k: 'est', rec: bet, v: bet.v }, { planeta: 'Moon' }, { planeta: 'Jupiter' }, { k: 'obj', rec: m42, v: m42.v }, { con: 'Ori' }, { est: D.est.find(e => e[6] === '7 Cet') }]
        .map(sel => { const e = TG_CIELO.ficha(sel, t); return { li: e.querySelectorAll('li').length, txt: e.innerText }; });
    }
    setLang('es');
    return out;
  }, IDI);
  const malL = [];
  for (const L of IDI) porIdioma[L].forEach((x, i) => {
    const r = x.txt.match(/undefined|NaN|\[object|\{[a-z]+\}/g); if (r) malL.push(L + ' ficha ' + i + ': ' + r.join(','));
    if (x.li !== porIdioma.es[i].li) malL.push(L + ' ficha ' + i + ': ' + x.li + ' datos y en castellano ' + porIdioma.es[i].li);
  });
  ok(!malL.length, 'las seis fichas en los ' + IDI.length + ' idiomas: sin texto roto y con los mismos datos que en castellano', malL.slice(0, 6).join(' · '));
  /* Wikipedia: en aleman por los enlaces entre idiomas; lo no seguro, fuera */
  const w = await p.evaluate(async () => {
    const D = TG_CIELO.estado.datos, t = new Date('2026-12-13T22:00:00Z'), out = {};
    const bet = D.estrellas.find(e => e.n === 'Betelgeuse'), vega = D.estrellas.find(e => e.n === 'Vega'), castor = D.estrellas.find(e => e.n === 'Castor');
    const espera = async (e, ms) => { for (let i = 0; i < ms / 50; i++) { if (e.querySelector('.cielo-wiki-txt, .cielo-wiki-no') || e.__sin) return; await new Promise(r => setTimeout(r, 50)); } };
    const mira = e => { const w = e.querySelector('.cielo-wiki'); if (!w || !w.children.length) return null;
      const img = w.querySelector('img'), a = w.querySelector('a'), p = w.querySelector('.cielo-wiki-txt');
      return { txt: p ? p.textContent : '', lang: p ? p.getAttribute('lang') : null, img: img ? img.getAttribute('src') : null, href: a ? a.href : null, lic: (w.querySelector('.cielo-wiki-lic') || {}).textContent || '', scripts: w.querySelectorAll('script').length, cab: (w.querySelector('.cielo-wiki-cab') || {}).textContent || '', no: (w.querySelector('.cielo-wiki-no') || {}).textContent || '' }; };
    setLang('de');
    let e = TG_CIELO.ficha({ k: 'est', rec: bet, v: bet.v }, t); document.body.appendChild(e); await espera(e, 4000); out.de = mira(e); e.remove();
    setLang('en');
    e = TG_CIELO.ficha({ k: 'est', rec: bet, v: bet.v }, t); document.body.appendChild(e); await espera(e, 4000); out.en = mira(e); e.remove();
    e = TG_CIELO.ficha({ planeta: 'Jupiter' }, t); document.body.appendChild(e); await espera(e, 4000); out.jup = mira(e); e.remove();
    e = TG_CIELO.ficha({ k: 'est', rec: vega, v: vega.v }, t); document.body.appendChild(e); await new Promise(r => setTimeout(r, 1500)); out.vega = mira(e); e.remove();
    e = TG_CIELO.ficha({ k: 'est', rec: castor, v: castor.v }, t); document.body.appendChild(e); await espera(e, 4000); out.castor = mira(e); e.remove();
    setLang('fr');
    e = TG_CIELO.ficha({ k: 'est', rec: bet, v: bet.v }, t); document.body.appendChild(e); await espera(e, 4000); out.fr = mira(e); e.remove();
    setLang('it');
    e = TG_CIELO.ficha({ k: 'est', rec: bet, v: bet.v }, t); document.body.appendChild(e); await new Promise(r => setTimeout(r, 1500)); out.it = mira(e); e.remove();
    setLang('es');
    try { const c = JSON.parse(localStorage.getItem('tgo_cielo_wiki_v1') || '{}'); out.cache = Object.keys(c); out.cacheFr = (c['h27989|fr'] || {}).r || null; } catch (x) { out.cache = []; }
    return out;
  });
  ok(w.de && /Beteigeuze ist ein Roter Überriese/.test(w.de.txt) && w.de.txt.includes('<script>alert(1)</script>') && w.de.scripts === 0 && w.de.lang === 'de' &&
     w.de.img === null && w.de.href === 'https://de.m.wikipedia.org/wiki/Beteigeuze' && /CC BY-SA 4\.0/.test(w.de.lic) && !/englisch/i.test(w.de.cab),
     'en aleman: el resumen de de.wikipedia por los enlaces entre idiomas, el <script> como texto, la foto con URL no segura rechazada, el enlace y la licencia', JSON.stringify(w.de));
  ok(w.en && /red supergiant/.test(w.en.txt) && w.en.img === WIKI['en/Alpha_Orionis'].thumbnail.source && w.en.href === 'https://en.m.wikipedia.org/wiki/Betelgeuse',
     'en ingles: el resumen, la foto (upload.wikimedia.org) y el enlace', JSON.stringify(w.en));
  ok(w.fr && w.fr.no === 'Pas d’article dans votre langue.' && /Wikipédia/.test(w.fr.cab) && !w.fr.txt && w.fr.img === null && w.fr.href === null && !w.fr.lic && !/supergiant|anglais/i.test(JSON.stringify(w.fr)),
     'en frances, sin articulo en frances: lo dice en frances, y nada en ingles (ni texto, ni foto, ni enlace)', JSON.stringify(w.fr));
  ok(w.it === null && !w.cache.includes('h27989|it'), 'en italiano, sin red para los enlaces entre idiomas: no se sabe si hay articulo, asi que no se dice nada ni se guarda', JSON.stringify(w.it));
  ok(w.jup && /fifth planet/.test(w.jup.txt), 'Jupiter: el articulo del planeta', JSON.stringify(w.jup));
  ok(w.vega === null, 'Vega: «Alpha Lyrae» es una desambiguacion y «Vega» no es de astronomia en la respuesta falsa: no sale nada', JSON.stringify(w.vega));
  ok(w.castor && /sextuple star/.test(w.castor.txt), 'Castor: «Alpha Geminorum» lleva a la estrella', JSON.stringify(w.castor));
  ok(w.cacheFr && w.cacheFr.sin === true && !w.cacheFr.texto, 'y «no hay articulo en francés» se recuerda como tal (en el Teide, sin cobertura, se sigue diciendo), sin texto en ingles guardado', JSON.stringify(w.cacheFr));
  ok(w.cache.includes('h27989|de') && w.cache.includes('h27989|en') && w.cache.every(k => new RegExp('\\|(' + IDI.join('|') + ')$').test(k)),
     'lo leido se guarda en el movil 30 dias (tgo_cielo_wiki_v1: ' + w.cache.length + ' resumenes, por astro e idioma)', w.cache.join(', '));
  const pedidasMal = pedidas.filter(x => !/^(en|de|fr)\.wikipedia\.org\/(api\/rest_v1\/page\/summary\/|w\/api\.php\?)/.test(x));
  ok(pedidas.length > 0 && !pedidasMal.length, 'solo se pidio el resumen y los enlaces entre idiomas (' + pedidas.length + ' peticiones)', pedidasMal.join(' · '));
  /* «Apunta al cielo» con los sensores simulados: a lo mas brillante que este arriba.
     A una hora fija y de noche, desde el 30 de octubre de 2026: con la hora de
     verdad, a las 17:00 de Canarias y sin planetas altos, elegia Arturo, que de
     dia la app no pinta (en pintarCielo el limite de magnitud sale de lo oscuro
     que esta el cielo, `oscuridad`), y el circulo decia la constelacion: la
     prueba salia bien o mal segun la hora a la que se pasara. La noche, la de las
     Geminidas de 2026, como las capturas. */
  await p.clock.setFixedTime(new Date('2026-12-13T22:00:00Z'));
  const v = await p.evaluate(async () => {
    const A = Astronomy, D = TG_CIELO.estado.datos, o = new A.Observer(D.obs.lat, D.obs.lon, D.obs.h), t = A.MakeTime(new Date());
    const horiz = (ra, dec) => { const h = A.Horizon(t, o, ra, dec, 'normal'); return { alt: h.altitude, az: h.azimuth }; };
    const cand = [];
    setLang('es');
    for (const pl of ['Jupiter', 'Venus', 'Saturn', 'Mars', 'Moon']) { const eq = A.Equator(A.Body[pl], t, o, true, true); const h = horiz(eq.ra, eq.dec); if (h.alt > 12) cand.push({ sel: { planeta: pl }, nombre: TG_CIELO.cosa({ planeta: pl }).nombre, h }); }
    if (!cand.length) for (const e of D.estrellas.slice(0, 12)) { const h = horiz(e.ra / 15, e.dec); if (h.alt > 12) { const sel = { k: 'est', rec: e, v: e.v }; cand.push({ sel, nombre: TG_CIELO.cosa(sel).nombre, h }); break; } }
    if (!cand.length) return { nada: true };
    const c = cand[0], dec = TG_CIELO.declinacion(new Date());
    const magnetico = az => (az - dec + 360) % 360;                  // azimut verdadero -> rumbo de la brujula
    const evento = (az, alt) => { const ev = new Event('deviceorientationabsolute'); Object.assign(ev, { alpha: (360 - magnetico(az)) % 360, beta: 90 + alt, gamma: 0, absolute: true }); window.dispatchEvent(ev); };
    const espera = ms => new Promise(r => setTimeout(r, ms));
    /* El Chromium de las pruebas desde el 30-10-2026 (el 153) tiene, como
       Safari, DeviceOrientationEvent.requestPermission, y la vista pide el
       permiso de los sensores. Por eso el contexto concede tambien los
       sensores (accelerometer, gyroscope, magnetometer) y no solo la camara:
       Playwright, al conceder una lista, deniega lo demas, y con el permiso
       denegado la vista no escucha (lo que pasaria en un movil que lo
       deniega). Y como la vista empieza a escuchar cuando el navegador
       contesta, unos milisegundos despues, se espera a que escuche
       (VS.tipoEv) antes de mandarle lecturas. */
    const VS = TG_CIELO.vista({ sinGuia: true });
    await espera(200); for (let i = 0; i < 100 && !VS.tipoEv && !VS.sinSensor; i++) await espera(20);
    const out = { nombre: c.nombre, h: c.h, dec };
    out.sinSensor = document.querySelector('#cielo-vista .cv-aviso').textContent;
    evento(c.h.az, c.h.alt); await espera(700);
    out.centro = document.querySelector('#cielo-vista .cv-nombre').innerText;
    out.sensores = document.querySelector('#cielo-vista .cv-chip[aria-pressed="true"]') ? document.querySelector('#cielo-vista .cv-chip[aria-pressed="true"]').textContent : '';
    /* 60 grados a un lado: ya no esta en el circulo; se busca, y la flecha dice cuanto falta */
    evento(c.h.az + 60, c.h.alt); await espera(500);
    out.centroLejos = document.querySelector('#cielo-vista .cv-nombre').innerText;
    document.querySelector('#cielo-vista [data-modo="buscar"]').click(); await espera(200);
    out.busqueda = !document.querySelector('#cielo-vista .cv-busqueda').hidden;
    const inp = document.querySelector('#cielo-vista .cv-busqueda input'); inp.value = c.nombre.slice(0, 4); inp.dispatchEvent(new Event('input')); await espera(100);
    const it = [...document.querySelectorAll('#cielo-vista .cv-busqueda-item')].find(x => x.textContent.includes(c.nombre));
    out.encontrado = !!it; if (it) it.click();
    await espera(600);
    out.objetivo = document.querySelector('#cielo-vista .cv-objetivo').innerText;
    const a = c.h.alt * Math.PI / 180, dAz = 60 * Math.PI / 180;
    out.separacion = Math.acos(Math.sin(a) * Math.sin(a) + Math.cos(a) * Math.cos(a) * Math.cos(dAz)) * 180 / Math.PI;
    evento(c.h.az, c.h.alt); await espera(700);
    out.objetivoCerca = document.querySelector('#cielo-vista .cv-objetivo').innerText;
    out.cerca = document.querySelector('#cielo-vista .cv-objetivo').classList.contains('cerca');
    /* la camara falsa */
    document.querySelector('#cielo-vista [data-modo="camara"]').click(); await espera(1500);
    out.camara = { video: !document.querySelector('#cielo-vista video').hidden, avisa: document.querySelector('#cielo-vista .cv-aviso').textContent.slice(0, 40) };
    const cv = document.querySelector('#cielo-vista canvas'), g = cv.getContext('2d'), d = g.getImageData(0, 0, cv.width, cv.height).data;
    let claros = 0; for (let i = 0; i < d.length; i += 4) if (d[i] + d[i + 1] + d[i + 2] > 450) claros++;
    out.camara.pintado = claros;
    document.querySelector('#cielo-vista [data-modo="camara"]').click(); await espera(300);
    out.camaraFuera = document.querySelector('#cielo-vista video').hidden;
    /* la hoja con la ficha, tocando el nombre */
    document.querySelector('#cielo-vista .cv-nombre').click(); await espera(600);
    const hoja = document.querySelector('#cielo-vista .cv-hoja');
    out.hoja = hoja.hidden ? null : hoja.innerText.slice(0, 200);
    /* a mano, sin sensores: el cielo sigue al dedo */
    document.querySelector('#cielo-vista [data-modo="sensores"]').click(); await espera(100);
    out.aMano = document.querySelector('#cielo-vista [data-modo="sensores"]').textContent;
    TG_CIELO.cerrarVista();
    out.cerrada = !document.getElementById('cielo-vista');
    return out;
  });
  if (v.nada) nota('ahora mismo no hay planeta ni estrella brillante a mas de 12 grados: se salta la prueba de los sensores');
  else {
    ok(v.centro.includes(v.nombre), 'apuntando a ' + v.nombre + ' (az ' + v.h.az.toFixed(0) + '°, alt ' + v.h.alt.toFixed(0) + '°, brujula corregida ' + v.dec.toFixed(2) + '°), el circulo lo nombra', v.centro);
    ok(/Sensores/.test(v.sensores), 'y la vista pasa sola a los sensores al recibir el primer dato', v.sensores);
    ok(!v.centroLejos.includes(v.nombre), '60 grados a un lado ya no esta en el circulo', v.centroLejos);
    const g = (v.objetivo.match(/(\d+)°/) || [])[1];
    ok(v.busqueda && v.encontrado && g && Math.abs(+g - v.separacion) <= 3, 'buscado en 🔍, la flecha dice a cuantos grados queda (' + g + '°, calculado aqui ' + v.separacion.toFixed(1) + '°)', v.objetivo);
    ok(v.cerca && /Ahí está/.test(v.objetivoCerca), 'y al volver a apuntarle: «¡Ahí está!»', v.objetivoCerca);
    ok(v.camara.video && v.camara.pintado > 50 && v.camaraFuera, 'la camara (falsa) arranca detras del cielo, se sigue pintando encima (' + v.camara.pintado + ' pixeles claros) y se apaga al quitarla', JSON.stringify(v.camara));
    ok(v.hoja && v.hoja.includes(v.nombre), 'tocando el nombre sale su ficha en la hoja de abajo', v.hoja);
    ok(/A mano/.test(v.aMano) && v.cerrada, 'se puede pasar a mano, y la vista se cierra', v.aMano);
  }
  /* iOS: deviceorientation relativo + webkitCompassHeading. El rumbo que
     vale es el de la brujula: con un alpha cualquiera, apuntar al norte
     verdadero es un heading de −D (D negativa: unos 3,7° al este). */
  const ios = await p.evaluate(async () => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    /* Chromium tiene deviceorientationabsolute: se le pide al panel el
       camino de iOS (deviceorientation + webkitCompassHeading) */
    const VS = TG_CIELO.vista({ evento: 'deviceorientation', sinGuia: true }); await espera(150); for (let i = 0; i < 100 && !VS.tipoEv && !VS.sinSensor; i++) await espera(20);
    const dec = TG_CIELO.declinacion(new Date());
    const ev = (alpha, beta, h, prec) => { const e = new Event('deviceorientation'); Object.assign(e, { alpha, beta, gamma: 0, absolute: false, webkitCompassHeading: h, webkitCompassAccuracy: prec }); window.dispatchEvent(e); };
    const H = (0 - dec + 360) % 360;                            // la brujula apuntando al norte verdadero
    ev(37, 50, 0, -1); await espera(20);                        // lo que manda WebKit hasta que llega el primer rumbo: no vale (nota 166)
    const nada = TG_CIELO.sensores().firme;
    for (let i = 0; i < 6; i++) { ev(37, 50, H, 10); await espera(20); }      // inclinado hacia delante: se toma la diferencia
    ev(37, 130, H, 10); await espera(600);                      // la camara 40 grados arriba, mismo rumbo
    const s = TG_CIELO.sensores();
    /* con alpha 37 el rumbo del movil en su marco es 360 − 37 = 323; la
       diferencia esperada es H − 323 */
    const out = { n: s.n, nada, firme: s.firme, off: s.off, clase: s.clase, esperado: ((H - 323) + 540) % 360 - 180 };
    TG_CIELO.cerrarVista();
    return out;
  });
  ok(ios.n === 8 && ios.clase === 'ios' && ios.nada === false && ios.firme === true && Math.abs(ios.off - ios.esperado) < 0.5,
     'iOS: deviceorientation relativo + webkitCompassHeading: la diferencia con la brujula (' + (ios.off || 0).toFixed(1) + '°) se toma con el movil inclinado hacia delante y lleva al rumbo de la brujula', JSON.stringify(ios));
  ok(!err.filter(e => !/Failed to fetch|NetworkError|ERR_/i.test(e)).length, 'sin errores de pagina', err.slice(0, 3).join(' · '));
  await ctx.close();
}

/* ── 10. lo que piden las reseñas (21 de octubre de 2026) ─────────────────
   Fuentes de fuera:
     · Retrogrados (fechas de los puntos estacionarios, en hora del este de
       EE. UU.): cafeastrology.com/retrogrades.html (Mercurio, Venus, Marte,
       Jupiter y Saturno 2026-2027) y farmersalmanac.com/mercury-retrograde
       (Mercurio 2026 y 2027): coinciden entre si. Aqui, a ±1,5 dias del
       mediodia de esa fecha (la hora no la publican y hay 4-5 h de zona).
     · Hora dorada y azul: photopills.com/glossary/g y /b: 6° a −4° y −4° a
       −6° (centro del Sol).
     · El eclipse total de Luna del 31-12-2028 (IMCCE, maximo 16:52:06 UTC):
       la Luna llena del calendario tiene que caer cerca.
     · RFC 5545 (iCalendar): lineas de 75 octetos plegadas con CRLF y un
       espacio; comas, puntos y coma y barras escapados; DTSTART en UTC. */
async function quejas(b) {
  titulo('10. lo que piden las reseñas: retrogrados, fases, fotos, indice, .ics, avisos, fecha, recorrido, captura y brujula');
  const { ctx, p, err } = await abrirApp(b, 390, 844, null, false, { permissions: ['camera', 'accelerometer', 'gyroscope', 'magnetometer'], isMobile: true, hasTouch: true });
  await p.evaluate(async () => { await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar(); setLang('es'); });
  /* retrogrados */
  const retro = await p.evaluate(() => TG_CIELO.eventos('2026-10-17').filter(e => e.tipo === 'retro').map(e => ({ p: e.p, ini: e.ini, t: e.t.toISOString(), otro: e.otro && e.otro.toISOString(), con: e.con })));
  const TABLA = [['Mercury', true, '2026-10-24'], ['Mercury', false, '2026-11-13'], ['Venus', false, '2026-11-13'], ['Saturn', false, '2026-12-10'],
                 ['Jupiter', true, '2026-12-12'], ['Mars', true, '2027-01-10'], ['Mercury', true, '2027-02-09'], ['Mercury', false, '2027-03-03'],
                 ['Mars', false, '2027-04-01'], ['Jupiter', false, '2027-04-12'], ['Mercury', true, '2027-06-10'], ['Mercury', false, '2027-07-04'],
                 ['Saturn', true, '2027-08-09'], ['Mercury', true, '2027-10-07']];
  const cerca = (iso, dia) => Math.abs(new Date(iso) - new Date(dia + 'T12:00:00Z')) <= 1.5 * 864e5;
  const faltan = TABLA.filter(([pl, ini, dia]) => !retro.some(r => r.p === pl && r.ini === ini && cerca(r.t, dia))).map(x => x.join(' '));
  const sobran = retro.filter(r => !TABLA.some(([pl, ini, dia]) => r.p === pl && r.ini === ini && cerca(r.t, dia))).map(r => r.p + ' ' + r.ini + ' ' + r.t.slice(0, 10));
  ok(!faltan.length && !sobran.length && retro.length === TABLA.length,
     'retrogrados: los ' + TABLA.length + ' puntos estacionarios de Mercurio, Venus, Marte, Jupiter y Saturno hasta octubre de 2027, a ±1,5 dias de las dos tablas publicadas',
     'faltan: ' + faltan.join(' · ') + ' | sobran: ' + sobran.join(' · '));
  const pares = retro.filter(r => r.ini && r.otro).every(r => retro.some(q => q.p === r.p && !q.ini && q.t === r.otro) || new Date(r.otro) > new Date('2027-10-17'));
  ok(pares && retro.every(r => r.otro && r.con), 'cada principio sabe su final y cada final su principio, y todos llevan constelacion', JSON.stringify(retro.filter(r => !r.otro || !r.con)));
  /* fases: contra el motor aparte y contra el eclipse del IMCCE */
  const fases = await p.evaluate(() => {
    const A = Astronomy, ev = TG_CIELO.eventos('2028-12-01').filter(e => e.tipo === 'fase');
    const aparte = []; let q = A.SearchMoonQuarter(new Date('2028-12-01T00:00:00Z'));
    while (q && aparte.length < ev.length) { aparte.push({ q: q.quarter, t: q.time.date.toISOString() }); q = A.NextMoonQuarter(q); }
    return { ev: ev.map(e => ({ q: e.q, t: e.t.toISOString() })), aparte, n26: TG_CIELO.eventos('2026-10-17').filter(e => e.tipo === 'fase').length };
  });
  const llena = fases.ev.find(e => e.q === 2 && e.t.startsWith('2028-12-31'));
  ok(fases.ev.length >= 48 && fases.ev.every((e, i) => fases.aparte[i] && e.q === fases.aparte[i].q && e.t === fases.aparte[i].t) && fases.n26 >= 48,
     'fases: las cuatro de cada mes, las mismas que da SearchMoonQuarter aparte (' + fases.ev.length + ' en 12 meses)');
  ok(llena && Math.abs(new Date(llena.t) - new Date('2028-12-31T16:52:06Z')) <= 2 * 3600000,
     'la Luna llena del 31-12-2028 (' + (llena ? llena.t.slice(11, 16) : '?') + ' UTC) cae a menos de 2 h del maximo del eclipse total del IMCCE (16:52)', JSON.stringify(llena));
  /* horas para fotos: el Sol, calculado aparte, a 6, −4 y −6 grados */
  const fotos = await p.evaluate(() => {
    const A = Astronomy, D = TG_CIELO.estado.datos, o = new A.Observer(D.obs.lat, D.obs.lon, D.obs.h);
    /* altura geometrica del centro del Sol, sin refraccion: la de los crepusculos (y la que busca SearchAltitude) */
    const alt = t => { const eq = A.Equator(A.Body.Sun, t, o, true, true); return A.Horizon(t, o, eq.ra, eq.dec).altitude; };
    const out = {};
    for (const f of ['2026-12-13', '2027-06-21']) { const h = TG_CIELO.fotos(f); out[f] = {}; for (const k in h) out[f][k] = [alt(h[k][0]), alt(h[k][1]), h[k][0].date.toISOString(), h[k][1].date.toISOString()]; }
    return out;
  });
  const ESP = { doradaT: [6, -4], azulT: [-4, -6], azulM: [-6, -4], doradaM: [-4, 6] };
  const malF = [];
  for (const f in fotos) for (const k in ESP) { const x = fotos[f][k]; if (!x || Math.abs(x[0] - ESP[k][0]) > 0.05 || Math.abs(x[1] - ESP[k][1]) > 0.05 || new Date(x[3]) <= new Date(x[2])) malF.push(f + ' ' + k + ': ' + JSON.stringify(x)); }
  ok(!malF.length, 'horas dorada y azul (13-12-2026 y 21-6-2027): en cada borde el centro del Sol esta a 6°, −4° o −6° geometricos (±0,05°, calculado aparte) y van en orden', malF.join(' · '));
  /* el indice, recalculado aparte en tres noches: con Luna creciente fina, llena y nueva */
  const idx = await p.evaluate(() => ['2026-12-13', '2026-12-24', '2026-11-09'].map(f => { const n = TG_CIELO.noche(f), x = TG_CIELO.indice(f);
    return { f, valor: x.valor, palabra: x.palabra, oscuro: (n.claro.ut - n.oscuro.ut) * 24, sinLuna: n.sinLuna, ilum: n.ilum, nubes: x.nubes }; }));
  const aparte = x => { const frac = Math.min(x.sinLuna, x.oscuro) / x.oscuro; return Math.max(0, Math.min(10, Math.round(10 * (1 - (1 - frac) * Math.min(1, 0.2 + x.ilum))))); };
  const malI = idx.filter(x => x.nubes !== null || x.valor !== aparte(x) || x.palabra !== (x.valor >= 9 ? 'Excelente' : x.valor >= 7 ? 'Buena' : x.valor >= 5 ? 'Regular' : x.valor >= 3 ? 'Floja' : 'Mala'));
  ok(!malI.length && idx[2].valor === 10 && idx[1].valor <= 2 && idx[0].valor >= 8,
     'indice de la noche: ' + idx.map(x => x.f + ' → ' + x.valor + ' (' + x.palabra + ')').join(', ') + ': el mismo que sale de la formula aparte; Luna nueva 10, llena 0-2, sin nubes porque no hay prevision', JSON.stringify(malI));
  const tarjeta = await p.evaluate(async () => { await TG_CIELO.ver('noche', '2026-12-13'); const c = document.querySelector('.cielo-indice'); return c ? c.parentNode.innerText : ''; });
  ok(/Índice de la noche/.test(tarjeta) && new RegExp('\\b' + idx[0].valor + '\\b').test(tarjeta) && /Excelente|Buena/.test(tarjeta) && /Cómo se calcula/.test(tarjeta) && /Compartir/.test(tarjeta),
     'la tarjeta ensena el numero, la palabra, como se calcula y «Compartir»', tarjeta.slice(0, 160));
  /* el .ics: dos eventos, parseados aqui */
  const ics = await p.evaluate(() => { const ev = TG_CIELO.eventos('2026-10-17'); const g = ev.find(e => e.tipo === 'lluvia' && e.l.id === 'GEM'), s = TG_CIELO.eventos('2027-01-01').find(e => e.tipo === 'eclipseSol');
    return { gem: TG_CIELO.ics(g), gemMejor: new Date(Astronomy.MakeTime(g.mejor.u).date).toISOString(), sol: TG_CIELO.ics(s), solC1: s.ini.time.date.toISOString(), solC4: s.fin.time.date.toISOString() }; });
  const octetos = l => Buffer.byteLength(l, 'utf8');
  const parsea = txt => { const lineas = txt.split('\r\n'); const des = []; for (const l of lineas) { if (l.startsWith(' ')) des[des.length - 1] += l.slice(1); else des.push(l); } return { lineas, des }; };
  const fechaIcs = d => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const revisa = (txt, nombre, ini, fin) => {
    const { lineas, des } = parsea(txt), mal = [];
    if (!/\r\n$/.test(txt) || /(^|[^\r])\n/.test(txt)) mal.push('saltos sin CRLF');
    const largas = lineas.filter(l => octetos(l) > 75); if (largas.length) mal.push(largas.length + ' lineas de mas de 75 octetos');
    for (const k of ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT', 'END:VEVENT', 'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'END:VALARM', 'END:VCALENDAR']) if (!des.includes(k)) mal.push('falta ' + k);
    const get = k => (des.find(l => l.startsWith(k + ':')) || '').slice(k.length + 1);
    if (get('DTSTART') !== fechaIcs(ini)) mal.push('DTSTART ' + get('DTSTART') + ' y no ' + fechaIcs(ini));
    if (get('DTEND') !== fechaIcs(fin)) mal.push('DTEND ' + get('DTEND') + ' y no ' + fechaIcs(fin));
    if (!/^[A-Za-z0-9-]+@tenerifego\.app$/.test(get('UID'))) mal.push('UID ' + get('UID'));
    if (!/Hora de Canarias: \d\d:\d\d/.test(get('DESCRIPTION').replace(/\\n/g, '\n'))) mal.push('DESCRIPTION sin la hora de Canarias');
    if (/[^\\][,;]/.test(get('DESCRIPTION'))) mal.push('DESCRIPTION sin escapar');
    if (!get('SUMMARY')) mal.push('sin SUMMARY');
    return mal.length ? nombre + ': ' + mal.join(', ') : '';
  };
  const malIcs = [revisa(ics.gem, 'Geminidas', new Date(new Date(ics.gemMejor).getTime() - 3600000), new Date(new Date(ics.gemMejor).getTime() + 3600000)), revisa(ics.sol, 'eclipse 2027', ics.solC1, ics.solC4)].filter(Boolean);
  ok(!malIcs.length, '.ics de las Geminidas (una hora a cada lado del mejor momento) y del eclipse de 2027 (de C1 a C4): RFC 5545, CRLF, 75 octetos, UTC, VALARM −1 dia, escapes, UID', malIcs.join(' | '));
  /* SIN SITIO (25-12-2026, nota 158). Todos los .ics llevaban LOCATION y GEO del Observatorio del Teide: el calendario lo
     tomaba por el destino de una cita que nadie habia elegido, y alli solo se entra con reserva del IAC. Izaña es para donde
     se calcula: lo dice la descripcion, con la pestaña donde se elige el sitio. Y la imagen que se comparte y el pie de las
     capturas, que decian «Observatorio del Teide» (la imagen, en castellano en los once idiomas), lo mismo. */
  const sitio = await p.evaluate(async L => {
    const out = {}, F = CanvasRenderingContext2D.prototype, o = F.fillText;
    const tipo = e => e.tipo + (e.l ? ':' + e.l.id : e.p ? ':' + e.p : '');
    for (const l of L) {
      setLang(l);
      const vistos = {}; TG_CIELO.eventos('2026-12-25').concat(TG_CIELO.pasosProximos().slice(0, 1)).forEach(e => { if (!vistos[tipo(e)]) vistos[tipo(e)] = TG_CIELO.ics(e); });
      const pinta = []; F.fillText = function (t) { pinta.push(String(t)); return o.apply(this, arguments); };
      try { TG_CIELO.imagenNoche('2026-12-13'); } finally { F.fillText = o; }
      out[l] = { ics: vistos, pinta };
    }
    setLang('es'); return out;
  }, IDI);
  for (const l of IDI) { const u = k => (CIELO_UI[k] || {})[l] || ''; sitio[l].ref = u('cieloIcsReferencia').replace('{p}', u('cieloPesDonde')); sitio[l].pie = u('cieloCapturaDesde'); }
  const malSitio = [];
  let nTipos = 0;
  for (const l of IDI) {
    const x = sitio[l], pie = x.pie.split('{f}');
    nTipos = Math.max(nTipos, Object.keys(x.ics).length);
    for (const [k, t] of Object.entries(x.ics)) {
      const { des } = parsea(t), d = (des.find(y => y.startsWith('DESCRIPTION:')) || '').replace(/\\n/g, '\n').replace(/\\([,;\\])/g, '$1').split('\n');
      if (des.some(y => /^(LOCATION|GEO|X-APPLE-STRUCTURED-LOCATION)\b/.test(y))) malSitio.push(l + ' ' + k + ': lleva un sitio');
      if (!x.ref || !d.includes(x.ref)) malSitio.push(l + ' ' + k + ': no dice que Izaña es la referencia');
      if (d.some(y => /Observatorio del Teide/.test(y))) malSitio.push(l + ' ' + k + ': nombra el Observatorio');
    }
    if (!/Iza|伊[萨薩]尼[亚亞]|Исаня/.test(x.ref) || (l !== 'es' && x.ref === sitio.es.ref)) malSitio.push(l + ': la frase de la referencia');
    if (!pie[0] || !x.pinta.some(y => y.startsWith(pie[0]) && !y.endsWith('…') && /2026/.test(y)) || x.pinta.some(y => /Observatorio/.test(y))) malSitio.push(l + ': la imagen, ' + (x.pinta.find(y => /2026/.test(y)) || 'sin la linea'));
  }
  ok(nTipos >= 20 && !malSitio.length, 'los ' + nTipos + ' tipos de evento del calendario, en los ' + IDI.length + ' idiomas: sin LOCATION ni GEO, y «' + sitio.es.ref + '»; y la imagen que se comparte, «' + sitio.es.pie.replace(/[,，]? ?\{f\}/, '') + '»',
     malSitio.slice(0, 6).join(' | ') + ' (' + malSitio.length + '; ' + nTipos + ' tipos)');
  /* los avisos: ponerlo, verlo arriba en «esta noche» la vispera (con el
     reloj de la pagina puesto en el 12 de diciembre), quitarlos todos */
  await p.exposeFunction('__vispera', async () => { await p.clock.setFixedTime(new Date('2026-12-12T20:00:00Z')); });
  /* el aviso se pone con el reloj de la pagina en el 10 de diciembre de 2026, antes de las Geminidas: con el de hoy, a
     partir del 16-12-2026 la fila de 2026 ya no admite aviso (mas de 36 horas despues: lo mira el control de abajo) */
  await p.clock.setFixedTime(new Date('2026-12-10T20:00:00Z'));
  const av = await p.evaluate(async () => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    TG_CIELO.quitarAvisos();
    const g = TG_CIELO.eventos().find(e => e.tipo === 'lluvia' && e.l.id === 'GEM');
    await TG_CIELO.ver('calendario'); await espera(200);
    const fila = [...document.querySelectorAll('#cielo-cuerpo .cielo-item')].find(x => /Gemínidas/.test(x.textContent));
    const b = fila && fila.querySelectorAll('.cielo-aviso-btns button')[1];
    const out = { botonAntes: b && b.textContent };
    if (b) { b.click(); await espera(150); }
    out.botonDespues = b && b.textContent; out.nota = b && (b.parentNode.querySelector('.cielo-nota-aviso') || {}).textContent;
    /* «Añadir a mi calendario» (22-10-2026): aqui no hay hoja de compartir,
       se descarga, y la nota de debajo dice cuando avisa (−1 dia) */
    const bc = fila && fila.querySelectorAll('.cielo-aviso-btns button')[0];
    out.calTxt = bc && bc.textContent;
    if (bc) { bc.click(); await espera(300); }
    out.notaCal = bc && bc.nextSibling && bc.nextSibling.classList && bc.nextSibling.classList.contains('cielo-nota-aviso') ? bc.nextSibling.textContent : null;
    out.guardados = TG_CIELO.avisos(); out.id = TG_CIELO.idEvento(g);
    out.misAvisosCal = /Mis avisos/.test(document.querySelector('#cielo-cuerpo').innerText.slice(0, 400));
    /* la vispera: el reloj de la pagina puesto en el 12 de diciembre (page.clock), «esta noche» lo ensena arriba del todo */
    await window.__vispera(); await TG_CIELO.ver('noche', '2026-12-12'); await espera(200);
    out.vispera = document.querySelector('#cielo-cuerpo').innerText.slice(0, 500);
    const q = document.querySelector('#cielo-cuerpo .cielo-tarjeta .cielo-boton'); out.quitarTxt = q && q.textContent;
    await TG_CIELO.ver('calendario'); await espera(200);
    const todos = [...document.querySelectorAll('#cielo-cuerpo .cielo-boton')].find(x => /Quitar todos/.test(x.textContent));
    if (todos) { todos.click(); await espera(150); }
    out.trasQuitar = TG_CIELO.avisos().length; out.clave = localStorage.getItem('tgo_cielo_avisos_v1');
    out.misAvisosTras = /Mis avisos/.test(document.querySelector('#cielo-cuerpo').innerText.slice(0, 400));
    return out;
  });
  ok(/Recordármelo/.test(av.botonAntes || '') && /Quitar/.test(av.botonDespues || '') && /Guardado/.test(av.nota || '') && av.guardados.length === 1 && av.guardados[0].id === av.id && av.misAvisosCal,
     'un aviso en las Geminidas: el boton pasa a «Quitar», se guarda en el movil (' + av.id + ') y sale en «Mis avisos»', JSON.stringify(av).slice(0, 300));
  ok(/Añadir a mi calendario/.test(av.calTxt || '') && /el día antes/.test(av.notaCal || '') && !/media hora/.test(av.notaCal || ''),
     '«Añadir a mi calendario» en las Geminidas: la nota dice que el calendario avisa el dia antes, que es su alarma (−1 dia)', av.notaCal);
  ok(/Mis avisos/.test(av.vispera) && /Gemínidas/.test(av.vispera) && /Quitar/.test(av.quitarTxt || ''), 'la vispera sale arriba del todo en «Esta noche», con su «Quitar»', av.vispera.slice(0, 200));
  ok(av.trasQuitar === 0 && av.clave === null && !av.misAvisosTras, '«Quitar todos los avisos» los quita de verdad (localStorage vacio y la tarjeta fuera)', JSON.stringify({ n: av.trasQuitar, clave: av.clave }));
  /* pasadas 36 horas un aviso se borra solo; el calendario aun ensena dos dias de lo pasado. El 16-12-2026 a las
     06:00 UTC (unas 41 horas despues del maximo) las Geminidas de 2026 siguen en la lista, sin «Recordármelo en la
     app» (se guardaria y se borraria) y con «Añadir a mi calendario»; las de 2027, con los dos */
  await p.clock.setFixedTime(new Date('2026-12-16T06:00:00Z'));
  const pas = await p.evaluate(async () => {
    TG_CIELO.quitarAvisos();
    await TG_CIELO.ver('calendario'); await new Promise(r => setTimeout(r, 200));
    const filas = [...document.querySelectorAll('#cielo-cuerpo .cielo-item')].filter(x => /Gemínidas/.test(x.textContent));
    const gem = TG_CIELO.eventos().filter(e => e.tipo === 'lluvia' && e.l.id === 'GEM').map(e => e.t.toISOString());
    return { gem, botones: filas.map(f => [...f.querySelectorAll('.cielo-aviso-btns button')].map(b => b.textContent)) };
  });
  ok(pas.gem.length === 2 && /^2026-12-14/.test(pas.gem[0]) && /^2027-12-1[34]/.test(pas.gem[1]) && pas.botones.length === 2
     && pas.botones[0].length === 1 && /Añadir a mi calendario/.test(pas.botones[0][0])
     && pas.botones[1].length === 2 && /Recordármelo/.test(pas.botones[1][1]),
     'pasadas 36 horas (16-12-2026): las Geminidas de 2026, sin «Recordármelo en la app»; las de 2027, con él', JSON.stringify(pas));
  await p.clock.setSystemTime(new Date());        // el reloj, de vuelta a hoy
  /* la fecha libre en la carta, y el recorrido */
  const fecha = await p.evaluate(async () => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    await TG_CIELO.ver('mapa', '2026-12-13'); await espera(400);
    TG_CIELO.cambiarFecha('2027-08-02'); await espera(500);
    const S = TG_CIELO.estado, n = TG_CIELO.noche('2027-08-02');
    const out = { fecha: S.fecha, etiqueta: document.querySelector('.cielo-mapa-hora').textContent, input: document.querySelector('.cielo-fecha-input').value, t: S.mapa.t && S.mapa.t.toISOString(), oscuro: n.oscuro.date.toISOString() };
    TG_CIELO.cambiarFecha('mañana'); out.malFecha = S.fecha;
    return out;
  });
  ok(fecha.fecha === '2027-08-02' && fecha.input === '2027-08-02' && fecha.t === fecha.oscuro && /2 ago/.test(fecha.etiqueta) && fecha.malFecha === '2027-08-02',
     'fecha libre: 2027-08-02 pone la carta al empezar la noche cerrada de ese dia (' + fecha.etiqueta + '); una fecha mal escrita no cambia nada', JSON.stringify(fecha));
  const rec = await p.evaluate(async () => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    const A = Astronomy, D = TG_CIELO.estado.datos, o = new A.Observer(D.obs.lat, D.obs.lon, D.obs.h);
    TG_CIELO.cambiarFecha('2026-12-13'); await espera(300);
    const t = new Date('2026-12-14T00:00:00Z'), bet = D.estrellas.find(e => e.n === 'Betelgeuse');
    const jup = TG_CIELO.trayectoria({ planeta: 'Jupiter' }, t), est = TG_CIELO.trayectoria({ k: 'est', rec: bet, v: bet.v }, t);
    /* cada punto de Jupiter, contra el motor aparte */
    let peor = 0;
    for (const q of jup) { const tt = A.MakeTime(q.u), eq = A.Equator(A.Body.Jupiter, tt, o, true, true), h = A.Horizon(tt, o, eq.ra, eq.dec, 'normal');
      const alt = Math.asin(q.e[2]) * 180 / Math.PI, az = (Math.atan2(q.e[0], q.e[1]) * 180 / Math.PI + 360) % 360;
      peor = Math.max(peor, Math.abs(alt - h.altitude), Math.abs(((az - h.azimuth + 540) % 360) - 180)); }
    const S = TG_CIELO.estado;
    /* el lienzo se lee cada vez: TG_CIELO.ver('mapa') lo crea de nuevo. Dorado: mas rojo que verde que azul, y rojo lejos del azul (la linea va al 62 %) */
    const dorados = () => { const cv = S.mapa.canvas, d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 120 && d[i] > d[i + 1] && d[i + 1] > d[i + 2] && d[i] - d[i + 2] > 60) n++; return n; };
    S.mapa.sel = { planeta: 'Jupiter' }; S.mapa.az = 110; S.mapa.alt = 30; S.mapa.fov = 110; await TG_CIELO.ver('mapa', '2026-12-13'); await espera(500);
    const antes = dorados();
    const b = [...document.querySelectorAll('.cielo-sel .cielo-boton')].find(x => /recorrido/.test(x.textContent)); if (b) b.click(); await espera(500);
    const despues = dorados(), nota = (document.querySelector('.cielo-sel .cielo-nota') || {}).textContent || '';
    const b2 = [...document.querySelectorAll('.cielo-sel .cielo-boton')].find(x => /Quitar el recorrido/.test(x.textContent)); if (b2) b2.click(); await espera(300);
    return { n: jup.length, horas: jup.filter(x => x.hora).length, minAlt: Math.min(...jup.map(x => Math.asin(x.e[2]) * 180 / Math.PI)), peor, est: est.length, estHoras: est.filter(x => x.hora).length, boton: !!b, antes, despues, nota, quitado: !!b2, rastro: S.mapa.rastro };
  });
  ok(rec.n > 60 && rec.horas >= 12 && rec.minAlt >= -3.6 && rec.peor < 0.02 && rec.est > 60 && rec.estHoras >= 12,
     'recorrido: Jupiter (' + rec.n + ' puntos, ' + rec.horas + ' horas en punto) y Betelgeuse (' + rec.est + '), cada punto a menos de 0,02° del motor aparte y nada mas de 3,5° bajo el horizonte', JSON.stringify(rec));
  ok(rec.boton && rec.despues > rec.antes + 150 && /recorrido de Júpiter/.test(rec.nota) && rec.quitado && rec.rastro === null,
     'en la ficha, «Ver su recorrido» lo pinta en la carta (' + (rec.despues - rec.antes) + ' pixeles dorados mas), la nota lo dice y «Quitar» lo quita', JSON.stringify({ antes: rec.antes, despues: rec.despues, nota: rec.nota }));
  /* las capturas: PNG de verdad, y la descarga (sin Web Share en Chromium sin cabeza) */
  const descargas = [];
  p.on('download', d => { descargas.push(d.suggestedFilename()); d.cancel().catch(() => {}); });
  const cap = await p.evaluate(async () => {
    const b = await TG_CIELO.capturarMapa();
    const buf = b ? new Uint8Array(await b.arrayBuffer()).slice(0, 8) : [];
    return { type: b && b.type, size: b && b.size, png: Array.from(buf).join(',') === '137,80,78,71,13,10,26,10', share: typeof navigator.share };
  });
  await p.waitForTimeout(600);
  ok(cap.png && cap.type === 'image/png' && cap.size > 20000, 'captura de la carta: un PNG de verdad (' + Math.round(cap.size / 1024) + ' kB)', JSON.stringify(cap));
  ok(cap.share === 'undefined' && descargas.some(n => /^tenerife-go-cielo-2026-12-13\.png$/.test(n)), 'sin hoja de compartir (navigator.share ' + cap.share + '), se descarga con su nombre: ' + descargas.join(', '));
  /* con «Compartir» del sistema (18 de diciembre de 2026): el iPhone lo tiene y el Chromium de Linux no, asi que ese camino
     no lo probaba nadie. Uno de prueba, que apunta lo que recibe y contesta como el del sistema: compartido, cancelado
     (AbortError: no se descarga) o con otro error (entonces se descarga). Despues se quita otra vez. */
  const nDesc = descargas.length;
  const comp = await p.evaluate(async () => {
    const r = [];
    Object.defineProperty(navigator, 'canShare', { configurable: true, value: d => !!(d && Array.isArray(d.files) && d.files.length && d.files.every(f => f instanceof File)) });
    for (const resp of ['bien', 'AbortError', 'NotAllowedError']) {
      let rec = null;
      Object.defineProperty(navigator, 'share', { configurable: true, value: d => { const f = d.files[0]; rec = { n: d.files.length, nombre: f.name, tipo: f.type, bytes: f.size };
        return resp === 'bien' ? Promise.resolve() : Promise.reject(new DOMException('prueba', resp)); } });
      const b = await TG_CIELO.capturarMapa();
      await new Promise(ok => setTimeout(ok, 600));
      r.push({ resp, png: !!(b && b.type === 'image/png'), rec });
    }
    delete navigator.share; delete navigator.canShare;
    return { r, share: typeof navigator.share };
  });
  await p.waitForTimeout(600);
  const descNuevas = descargas.slice(nDesc);
  ok(comp.r.length === 3 && comp.r.every(x => x.png && x.rec && x.rec.n === 1 && x.rec.nombre === 'tenerife-go-cielo-2026-12-13.png' && x.rec.tipo === 'image/png' && x.rec.bytes > 20000)
     && descNuevas.length === 1 && descNuevas[0] === 'tenerife-go-cielo-2026-12-13.png' && comp.share === 'undefined',
     'con «Compartir» del sistema (el del iPhone; aqui, uno de prueba): la captura va en un fichero con su nombre; compartida o cancelada, no se descarga; con otro error, se descarga una vez', JSON.stringify({ comp, descNuevas }));
  const capN = await p.evaluate(async () => { const c = TG_CIELO.imagenNoche('2026-12-13'); return { w: c.width, h: c.height }; });
  ok(capN.w === 1080 && capN.h === 1350, 'la imagen del indice para compartir mide 1080 × 1350', JSON.stringify(capN));
  /* la vista: guia, precision de iOS, comprobacion con la brujula 10 grados desviada, captura con la camara */
  const vista = await p.evaluate(async () => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    try { localStorage.removeItem('tgo_cielo_guia'); localStorage.removeItem('tgo_cielo_giro'); } catch (e) {}
    const A = Astronomy, D = TG_CIELO.estado.datos, o = new A.Observer(D.obs.lat, D.obs.lon, D.obs.h), out = {};
    let t = A.MakeTime(new Date());
    const VS = TG_CIELO.vista({}); await espera(300); for (let i = 0; i < 100 && !VS.tipoEv && !VS.sinSensor; i++) await espera(20);
    const guia = document.querySelector('#cielo-vista .cv-guia');
    out.guia = !guia.hidden; out.guiaTxt = guia.innerText;
    out.pasos = guia.querySelectorAll('.cv-guia-paso').length;
    guia.querySelector('.cielo-boton').click(); await espera(100);
    out.guiaCerrada = guia.hidden; out.guiaGuardada = localStorage.getItem('tgo_cielo_guia');
    const dec = TG_CIELO.declinacion(new Date());
    const magnetico = az => (az - dec + 360) % 360;
    const evento = (az, alt) => { const ev = new Event('deviceorientationabsolute'); Object.assign(ev, { alpha: (360 - magnetico(az)) % 360, beta: 90 + alt, gamma: 0, absolute: true }); window.dispatchEvent(ev); };
    evento(200, 40); await espera(500);
    out.chipAntes = document.querySelector('#cielo-vista [data-modo="sensores"]').textContent;
    out.chipComprobar = [...document.querySelectorAll('#cielo-vista .cv-chip')].filter(x => !x.hidden).map(x => x.textContent).join(' | ');
    let ref = TG_CIELO.comprobar(); await espera(200);
    /* Con el Sol entre −3 y 8 grados (al amanecer y al atardecer) no hay con
       que comprobar, y la app lo dice. La prueba lo mira y sigue con el reloj
       de la pagina dos horas despues (o antes), con el Sol ya alto o la noche
       cerrada: si no, la parte entera dependia de la hora a la que se pasara
       (el 22 de octubre de 2026, al amanecer, se cayo leyendo ref.planeta). */
    const ahoraDeVerdad = Date.now;
    out.sinReferencia = null; out.relojMovido = 0;
    if (!ref) {
      out.sinReferencia = document.querySelector('#cielo-vista .cv-aviso').textContent;
      for (const m of [120, -120, 240, -240]) {
        Date.now = () => ahoraDeVerdad.call(Date) + m * 60000;
        ref = TG_CIELO.comprobar(); await espera(200);
        if (ref) { out.relojMovido = m; break; }
      }
      t = A.MakeTime(new Date(Date.now()));
    }
    out.ref = ref && TG_CIELO.cosa(ref).nombre;
    out.banner = document.querySelector('#cielo-vista .cv-comprobar').innerText;
    let h;
    if (ref.planeta) { const eq = A.Equator(A.Body[ref.planeta], t, o, true, true); const x = A.Horizon(t, o, eq.ra, eq.dec, 'normal'); h = { alt: x.altitude, az: x.azimuth }; }
    else { const x = A.Horizon(t, o, ref.est[0] / 15, ref.est[1], 'normal'); h = { alt: x.altitude, az: x.azimuth }; }
    /* lejos: 40 grados de cielo de verdad, «Ya» no corrige y lo dice. En altura y
       no en rumbo: 40 grados de rumbo son menos de cielo cuanto mas alta esta la
       referencia, y el 21-10-2026 a las 22:40, con la Luna a unos 52 grados,
       quedaban 24,6, dentro de los 25 que la app acepta: la app corrigio, como
       debe, y la prueba salio en rojo por la hora a la que se paso */
    evento(h.az, h.alt >= 0 ? h.alt - 40 : h.alt + 40); await espera(600);
    out.lejos = TG_CIELO.comprobarYa(); out.lejosAviso = document.querySelector('#cielo-vista .cv-aviso').textContent; out.lejosAjuste = TG_CIELO.ajuste();
    /* el movil apunta de verdad a la referencia; la brujula, 10 grados desviada, dice az+10 */
    evento(h.az + 10, h.alt); await espera(700);
    out.r = TG_CIELO.comprobarYa(); await espera(200);
    out.ajuste = TG_CIELO.ajuste(); out.aviso = document.querySelector('#cielo-vista .cv-aviso').textContent;
    out.chip = document.querySelector('#cielo-vista [data-modo="sensores"]').textContent; out.bannerFuera = document.querySelector('#cielo-vista .cv-comprobar').hidden;
    out.guardado = (JSON.parse(localStorage.getItem('tgo_cielo_giro')) || {}).g;
    await espera(700);
    out.centro = document.querySelector('#cielo-vista .cv-nombre').innerText;
    Date.now = ahoraDeVerdad;
    /* la captura con la camara falsa puesta */
    document.querySelector('#cielo-vista [data-modo="camara"]').click(); await espera(1200);
    const b = await TG_CIELO.capturarVista();
    out.cap = { type: b && b.type, size: b && b.size, video: !document.querySelector('#cielo-vista video').hidden };
    document.querySelector('#cielo-vista [data-modo="camara"]').click(); await espera(200);
    TG_CIELO.cerrarVista(); await espera(100);
    /* la segunda vez, sin guia; y la precision de iOS en el chip */
    const VS2 = TG_CIELO.vista({ evento: 'deviceorientation' }); await espera(200); for (let i = 0; i < 100 && !VS2.tipoEv && !VS2.sinSensor; i++) await espera(20);
    out.guia2 = !document.querySelector('#cielo-vista .cv-guia').hidden;
    const ev = new Event('deviceorientation'); Object.assign(ev, { alpha: 37, beta: 50, gamma: 0, absolute: false, webkitCompassHeading: 100, webkitCompassAccuracy: 15 }); window.dispatchEvent(ev);
    await espera(900);
    out.chipIOS = document.querySelector('#cielo-vista [data-modo="sensores"]').textContent; out.chipTitulo = document.querySelector('#cielo-vista [data-modo="sensores"]').title;
    TG_CIELO.cerrarVista();
    return out;
  });
  ok(vista.guia && vista.pasos === 3 && /Antes de apuntar/.test(vista.guiaTxt) && /imanes/.test(vista.guiaTxt) && /ocho/.test(vista.guiaTxt) && /Comprobar la brújula/.test(vista.guiaTxt) && /° al oeste/.test(vista.guiaTxt) && vista.guiaCerrada && vista.guiaGuardada === '1' && vista.guia2 === false,
     'la guia de 20 segundos sale la primera vez (imanes, el ocho, comprobar, la declinacion), «Entendido» la cierra y no vuelve a salir', JSON.stringify({ guia: vista.guia, pasos: vista.pasos, cerrada: vista.guiaCerrada, g: vista.guiaGuardada, g2: vista.guia2 }));
  if (vista.sinReferencia !== null) ok(/no hay nada brillante sobre el horizonte/.test(vista.sinReferencia) && vista.relojMovido !== 0,
     'con el Sol bajo no hay con que comprobar y la app lo dice («' + vista.sinReferencia.slice(0, 60) + '…»); la prueba sigue con el reloj ' + (vista.relojMovido / 60) + ' h movido', vista.sinReferencia);
  ok(/Comprobar la brújula/.test(vista.chipComprobar) && vista.ref && /dentro del círculo y toque «Ya»/.test(vista.banner) && vista.banner.includes(vista.ref),
     'con los sensores sale el chip «Comprobar la brújula»; al tocarlo pide poner ' + vista.ref + ' en el circulo', vista.banner);
  ok(vista.lejos === undefined || vista.lejos === null, 'a 40 grados, «Ya» no corrige nada', JSON.stringify(vista.lejos));
  ok(/queda a \d+° del círculo/.test(vista.lejosAviso) && Math.abs(vista.lejosAjuste) < 0.01, '…y lo dice: ' + vista.lejosAviso.slice(0, 70), JSON.stringify(vista.lejosAjuste));
  ok(vista.r && Math.abs(vista.r.dAz + 10) < 0.3 && Math.abs(vista.r.dAlt) < 0.3 && Math.abs(vista.ajuste + 10) < 0.3 && Math.abs(parseFloat(vista.guardado) + 10) < 0.3,
     'con la brujula 10° desviada y ' + vista.ref + ' en el circulo, «Ya» mide −10,0° y corrige el ajuste (guardado en el movil)', JSON.stringify({ r: vista.r, ajuste: vista.ajuste, guardado: vista.guardado }));
  ok(/iba 10° desviada/.test(vista.aviso) && / ✓$/.test(vista.chip) && vista.bannerFuera && vista.centro.includes(vista.ref),
     'lo dice («' + vista.aviso.slice(0, 40) + '…»), el chip queda «' + vista.chip + '» y el circulo ya nombra a ' + vista.ref, JSON.stringify({ aviso: vista.aviso, chip: vista.chip, centro: vista.centro }));
  ok(vista.cap.video && vista.cap.type === 'image/png' && vista.cap.size > 20000, 'la captura de la vista con la camara (falsa) debajo es un PNG (' + Math.round(vista.cap.size / 1024) + ' kB)', JSON.stringify(vista.cap));
  ok(/±15°/.test(vista.chipIOS) && /Precisión de la brújula: ±15°/.test(vista.chipTitulo), 'iOS: la precision de la brujula (webkitCompassAccuracy 15) sale en el chip: «' + vista.chipIOS + '»', vista.chipTitulo);
  /* La brujula muy torcida (24-10-2026, la prueba del Hubble de Jerome: con la
     Luna a 35 grados, el rumbo del movil iba 43 grados desviado, y «Ya» habria
     contestado «queda a 35° del circulo» con la Luna dentro). A esa hora y con
     esa Luna: con la altura bien, «Ya» corrige los 43 grados; con la altura 10
     grados mal, no, porque podria ser otra cosa; y mientras se comprueba con la
     Luna no hay flecha, que apuntaria justo a donde va desviado. */
  const torcida = await p.evaluate(async () => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    const A = Astronomy, D = TG_CIELO.estado.datos, o = new A.Observer(D.obs.lat, D.obs.lon, D.obs.h), out = {};
    const ahoraDeVerdad = Date.now, T0 = Date.parse('2026-10-24T20:05:00Z');
    const dec = TG_CIELO.declinacion(new Date(T0));
    const magnetico = az => (az - dec + 360) % 360;
    const evento = (az, alt) => { const ev = new Event('deviceorientationabsolute'); Object.assign(ev, { alpha: (360 - magnetico(az)) % 360, beta: 90 + alt, gamma: 0, absolute: true }); window.dispatchEvent(ev); };
    const t = A.MakeTime(new Date(T0)), eq = A.Equator(A.Body.Moon, t, o, true, true), x = A.Horizon(t, o, eq.ra, eq.dec, 'normal');
    out.luna = { alt: x.altitude, az: x.azimuth };
    const aviso = () => document.querySelector('#cielo-vista .cv-aviso').textContent;
    try {
      Date.now = () => T0;
      for (const [k, dAlt] of [['bien', 0], ['mal', 10]]) {
        TG_CIELO.cerrarVista(); try { localStorage.removeItem('tgo_cielo_giro'); } catch (e) {}
        const V = TG_CIELO.vista({ sinGuia: true }); await espera(300); for (let i = 0; i < 100 && !V.tipoEv && !V.sinSensor; i++) await espera(20);
        evento(x.azimuth + 43, x.altitude + dAlt); await espera(700);
        const ref = TG_CIELO.comprobar(); await espera(200);
        out[k] = { ref: ref && ref.planeta, flecha: !!(V && V.V && V.V.objetivo) };
        out[k].r = TG_CIELO.comprobarYa() || null; await espera(200);
        out[k].ajuste = TG_CIELO.ajuste(); out[k].aviso = aviso();
      }
    } finally { Date.now = ahoraDeVerdad; }
    TG_CIELO.cerrarVista(); try { localStorage.removeItem('tgo_cielo_giro'); } catch (e) {}
    return out;
  });
  ok(torcida.bien.ref === 'Moon' && !torcida.bien.flecha && torcida.bien.r && Math.abs(torcida.bien.r.dAz + 43) < 0.5 && Math.abs(torcida.bien.ajuste + 43) < 0.5 && /iba 43° desviada/.test(torcida.bien.aviso),
     'la brujula 43° torcida (la prueba del Hubble, 24-10-2026, con la Luna a ' + Math.round(torcida.luna.alt) + '°): con la Luna en el circulo y la altura bien, «Ya» corrige los 43° y lo dice; mientras se comprueba con la Luna no hay flecha', JSON.stringify(torcida.bien));
  ok(torcida.mal.ref === 'Moon' && !torcida.mal.r && Math.abs(torcida.mal.ajuste) < 0.01 && /queda a \d+° del círculo/.test(torcida.mal.aviso),
     '…y con la altura 10° mal no corrige nada (podria ser otra cosa) y lo dice: «' + torcida.mal.aviso.slice(0, 50) + '…»', JSON.stringify(torcida.mal));
  /* El aviso de un satelite en la sombra de la Tierra (24-10-2026: el Hubble
     entro en la sombra a las 21:03:16 y el aviso siguio con «siga la flecha»,
     sin decir que ya no se podia ver). Con los elementos de hoy: un momento en que
     un satelite esta alto y a oscuras, y otro en que esta alto y al Sol. */
  const sombraSat = await p.evaluate(async () => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    await TG_CIELO.satelites();
    const out = {}, ahoraDeVerdad = Date.now, t0 = ahoraDeVerdad.call(Date);
    let enSombra = null, alSol = null;
    for (const clave of ['iss', 'tiangong', 'hubble']) {
      for (let s = 0; s < 3 * 86400 && !(enSombra && alSol); s += 20) {
        const f = new Date(t0 + s * 1000), d = TG_CIELO.dondeSat(clave, f);
        if (!d || d.alt < 15) continue;
        if (!d.sol && !enSombra) enSombra = { clave, t: f.getTime(), alt: d.alt };
        if (d.sol && !alSol) alSol = { clave, t: f.getTime(), alt: d.alt };
      }
    }
    const banner = () => (document.querySelector('#cielo-vista .cv-objetivo') || {}).textContent || '';
    try {
      for (const [k, c] of [['sombra', enSombra], ['sol', alSol]]) {
        if (!c) { out[k] = null; continue; }
        Date.now = () => c.t;
        TG_CIELO.cerrarVista();
        const V = TG_CIELO.vista({ objetivo: { sat: c.clave }, sinGuia: true }); for (let i = 0; i < 80 && !V.sinSensor; i++) await espera(50); await espera(500);      // sin sensores: hasta saberlo no se dice (nota 166)
        out[k] = { clave: c.clave, alt: Math.round(c.alt), hora: new Date(c.t).toISOString().slice(0, 16), txt: banner() };
      }
    } finally { Date.now = ahoraDeVerdad; }
    TG_CIELO.cerrarVista();
    return out;
  });
  ok(sombraSat.sombra && /Ahora está en la sombra de la Tierra: no se ve/.test(sombraSat.sombra.txt) && !/siga la flecha|Ahí está/.test(sombraSat.sombra.txt),
     'un satelite alto y en la sombra de la Tierra (' + (sombraSat.sombra ? sombraSat.sombra.clave + ' a ' + sombraSat.sombra.alt + '°, ' + sombraSat.sombra.hora + ' UTC' : '?') + '): el aviso dice que no se ve, no «siga la flecha»', JSON.stringify(sombraSat.sombra));
  ok(sombraSat.sol && /siga la flecha|Ahí está/.test(sombraSat.sol.txt) && !/sombra/.test(sombraSat.sol.txt),
     '…y al Sol (' + (sombraSat.sol ? sombraSat.sol.clave + ' a ' + sombraSat.sol.alt + '°' : '?') + '), el aviso de siempre: «' + (sombraSat.sol ? sombraSat.sol.txt.slice(0, 50) : '') + '»', JSON.stringify(sombraSat.sol));
  /* la Luna llena aclara el cielo: la misma vista (hacia la Luna, alta) con
     Luna llena y con Luna nueva, y la media del lienzo tiene que ser mayor */
  const luz = await p.evaluate(async () => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    const A = Astronomy, D = TG_CIELO.estado.datos, o = new A.Observer(D.obs.lat, D.obs.lon, D.obs.h), S = TG_CIELO.estado;
    const media = () => { const cv = S.mapa.canvas, d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let s = 0; for (let i = 0; i < d.length; i += 16) s += d[i] + d[i + 1] + d[i + 2]; return s / (d.length / 16) / 3; };
    const out = {};
    for (const [k, iso] of [['llena', '2026-12-24T02:00:00Z'], ['nueva', '2026-11-09T22:00:00Z']]) {
      const t = A.MakeTime(new Date(iso)), eq = A.Equator(A.Body.Moon, t, o, true, true), h = A.Horizon(t, o, eq.ra, eq.dec, 'normal');
      S.mapa.sel = null; S.mapa.rastro = null; S.mapa.cenital = false; S.mapa.az = h.azimuth; S.mapa.alt = 40; S.mapa.fov = 100;
      await TG_CIELO.ver('mapa', iso.slice(0, 10)); S.mapa.t = new Date(iso); S.mapa.porDefecto = false; S.mapa.desfase = 0; await TG_CIELO.ver('mapa', iso.slice(0, 10)); await espera(500);
      out[k] = { alt: h.altitude, ilum: A.Illumination(A.Body.Moon, t).phase_fraction, media: media() };
    }
    return out;
  });
  ok(luz.llena.alt > 30 && luz.llena.ilum > 0.98 && luz.nueva.ilum < 0.03 && luz.llena.media > luz.nueva.media * 1.2,
     'la Luna llena (' + Math.round(luz.llena.ilum * 100) + ' %, a ' + luz.llena.alt.toFixed(0) + '°) aclara el cielo de la carta: media ' + luz.llena.media.toFixed(1) + ' frente a ' + luz.nueva.media.toFixed(1) + ' con Luna nueva', JSON.stringify(luz));
  ok(!err.filter(e => !/Failed to fetch|NetworkError|ERR_/i.test(e)).length, 'sin errores de pagina', err.slice(0, 3).join(' · '));
  await ctx.close();
}

/* ── 11. la Estacion Espacial y los satelites, en el navegador ────────────
   El reloj de la pagina se pone a las 18:00 UTC del dia siguiente a la epoca
   mas nueva de datos/satelites.json: asi el control vale igual el dia que
   se corre, con los elementos que haya. La lista de pasos se recalcula aqui
   aparte (en Node): GMST y Sol de Astronomy Engine, ECEF y acimut/altura a
   mano, umbra en cono (la regla de la app, desde el 6-12-2026: ver
   pasosAparte); la propagacion SGP4 es la misma biblioteca, ya cotejada en
   11a con los vectores oficiales. */
async function satelites(b) {
  titulo('11. la Estacion Espacial y los satelites: pasos, tarjeta, calendario, carta, vista, ficha, .ics, avisos, idiomas');
  const { ctx, p, err } = await abrirApp(b, 390, 844, null, false, { permissions: ['camera', 'accelerometer', 'gyroscope', 'magnetometer'], isMobile: true, hasTouch: true });
  const epocaMax = Math.max(...SATJSON.sat.map(x => new Date(x.epoca).getTime()));
  const e = new Date(epocaMax), T0 = new Date(Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate() + 1, 18, 0, 0));
  await p.clock.setFixedTime(T0);
  await p.evaluate(async () => { await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar(); setLang('es'); TG_CIELO.estado.fecha = null; TG_CIELO.abrir(); await TG_CIELO.satelites(); });
  nota('reloj de la pagina: ' + T0.toISOString() + ' (epoca mas nueva ' + e.toISOString().slice(0, 16) + 'Z)');
  const r = await p.evaluate(() => {
    const S = TG_CIELO.estado, A = Astronomy, o = new A.Observer(S.datos.obs.lat, S.datos.obs.lon, S.datos.obs.h);
    const solAlt = d => { const t = A.MakeTime(d), eq = A.Equator(A.Body.Sun, t, o, true, false); return A.Horizon(t, o, eq.ra, eq.dec, '').altitude; };
    const pasos = TG_CIELO.pasosProximos().map(x => {
      const enMax = TG_CIELO.dondeSat(x.s.clave, x.max.t), enIni = TG_CIELO.dondeSat(x.s.clave, x.ini.t), enFin = TG_CIELO.dondeSat(x.s.clave, x.fin.t);
      return { sat: x.s.clave, ini: x.ini.t.getTime(), max: x.max.t.getTime(), fin: x.fin.t.getTime(), altIni: x.ini.alt, altMax: x.max.alt, altFin: x.fin.alt, azMax: x.max.az, dur: x.dur, desdeSombra: x.desdeSombra, aSombra: x.aSombra, crepIni: !!x.ini.crep, crepFin: !!x.fin.crep,
               solMax: enMax.sol, sombraMax: enMax.sombra, solIni: enIni.sol, solFin: enFin.sol, solObsIni: solAlt(x.ini.t), solObsFin: solAlt(x.fin.t), solObsMax: solAlt(x.max.t) };
    });
    return { fecha: S.fecha, ahora: Date.now(), sats: S.sat.datos.sat.map(x => ({ clave: x.clave, epoca: x.epocaMs, error: x.rec.error })), pasos, hoy: TG_CIELO.pasos(S.fecha).length };
  });
  ok(r.sats.length === 3 && r.sats.every(x => !x.error), 'los tres satelites cargan en el panel (' + r.sats.map(x => x.clave).join(', ') + ')', JSON.stringify(r.sats));
  ok(r.pasos.length >= 1, r.pasos.length + ' pasos visibles en las siete noches desde el ' + r.fecha + ' (' + r.hoy + ' esta noche)', 'ninguno: raro con tres satelites y siete noches');
  const malPaso = [];
  r.pasos.forEach((x, i) => {
    const q = x.sat + ' ' + new Date(x.max).toISOString().slice(0, 16);
    /* el primero puede ser el maximo, igual que el ultimo: si sale de la sombra de
       la Tierra ya bajando, lo mas alto que se ve es donde aparece (la ISS el
       5-11-2026 culmina a 47,8° a las 05:35:43, aun en la sombra, y sale al Sol a
       las 05:36:03, a 46,3°); si entra en la sombra subiendo, donde desaparece.
       Y lo mismo si ya estaba arriba al oscurecer y bajando: lo mas alto que se ve es
       donde aparece, con el Sol a −6° (29-11-2026: la ISS el 2-12-2026 a las
       18:34:54, a 15,5° y bajando, hasta los 10° de las 18:35:41; el control lo daba
       por desordenado, y la app lo dice bien: «ya arriba al oscurecer»); y al
       amanecer, si sigue subiendo cuando el cielo se aclara, donde se pierde */
    const maxEnBorde = (x.crepIni && x.max === x.ini) || (x.crepFin && x.max === x.fin);
    if (!((x.desdeSombra || x.crepIni ? x.ini <= x.max : x.ini < x.max) && x.max <= x.fin)) malPaso.push(q + ': orden de instantes');
    if (!(x.dur >= 20 && Math.abs((x.fin - x.ini) / 1000 - x.dur) < 1.5)) malPaso.push(q + ': duracion ' + x.dur);
    if (!(x.altMax >= 10 && x.altMax >= x.altIni - 0.01 && x.altMax >= x.altFin - 0.01)) malPaso.push(q + ': el maximo no es el maximo');
    /* ya arriba al oscurecer (o aun arriba al amanecer): el paso empieza (acaba) con el Sol a −6° */
    if (!x.desdeSombra && !x.crepIni && Math.abs(x.altIni - 10) > 0.3) malPaso.push(q + ': aparece a ' + x.altIni.toFixed(2) + '° y no a 10°');
    if (!x.aSombra && !x.crepFin && Math.abs(x.altFin - 10) > 0.3) malPaso.push(q + ': se pierde a ' + x.altFin.toFixed(2) + '° y no a 10°');
    if (x.crepIni && !(x.altIni >= 10 && Math.abs(x.solObsIni + 6) < 0.1)) malPaso.push(q + ': «ya arriba al oscurecer» sin el Sol a −6° (' + x.solObsIni.toFixed(2) + ')');
    if (x.crepFin && !(x.altFin >= 10 && Math.abs(x.solObsFin + 6) < 0.1)) malPaso.push(q + ': «se pierde en el amanecer» sin el Sol a −6° (' + x.solObsFin.toFixed(2) + ')');
    if (x.desdeSombra && !(x.altIni >= 10 && x.solIni)) malPaso.push(q + ': sale de la sombra pero no esta al Sol y arriba');
    if (x.aSombra && !(x.altFin >= 10 && x.solFin)) malPaso.push(q + ': entra en la sombra pero no esta al Sol y arriba');
    /* y al Sol en la aparicion y en la desaparicion de todos, tambien de los que
       aparecen o se pierden a 10 grados: entre la ultima muestra y los 10 grados
       puede entrar en la sombra (Hubble, 6-11-2026: en la umbra desde las
       19:33:17, y se daba hasta las 19:33:27, a 10 grados) */
    if (!(x.solIni && x.solFin)) malPaso.push(q + ': en la aparicion o en la desaparicion no esta al Sol');
    if (!(x.solMax && x.sombraMax < 1)) malPaso.push(q + ': en el maximo no esta al Sol');
    /* en el maximo, bajo −6°; si el maximo es el borde del crepusculo, con la misma holgura que ese borde */
    if (!(x.solObsIni < -5.95 && x.solObsFin < -5.95 && x.solObsMax < (maxEnBorde ? -5.95 : -6))) malPaso.push(q + ': el Sol del observador no esta bajo −6°');
    if (i && x.max < r.pasos[i - 1].max) malPaso.push(q + ': desordenado');
    if (x.fin < r.ahora - 3600000) malPaso.push(q + ': ya pasado');
  });
  ok(!malPaso.length, 'cada paso cumple la regla: aparece y se pierde a 10° (o en la sombra de la Tierra), el maximo es el mas alto, el satelite al Sol en la aparicion, el maximo y la desaparicion, y el Sol del Teide bajo −6°, en orden y por venir', malPaso.slice(0, 4).join(' · '));
  /* la lista entera, recalculada aparte */
  const cruce = pasosAparte(T0, r.pasos);
  ok(!cruce.mal.length, 'recalculados aqui aparte (GMST y Sol de Astronomy Engine, ECEF y acimut/altura a mano, umbra en cono): los mismos ' + r.pasos.length + ' pasos a ±10 s y ±1,5° en el maximo (' + cruce.n + ' de los de aqui con mas de un minuto, todos en la app); acimut y altura en cada maximo a ' + cruce.peor.toFixed(3) + '°', cruce.mal.slice(0, 4).join(' · '));
  /* la tarjeta de esta noche y el filtro del calendario */
  const ui = await p.evaluate(async () => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    const S = TG_CIELO.estado, out = {};
    await TG_CIELO.ver('noche'); await espera(300);
    const h = [...document.querySelectorAll('#cielo-panel .cielo-tarjeta h3')].find(x => /🛰/.test(x.textContent)), t = h && h.closest('.cielo-tarjeta');
    out.tarjeta = t ? { texto: t.innerText, filas: t.querySelectorAll('.cielo-item').length, botones: t.querySelectorAll('button').length } : null;
    out.hoy = TG_CIELO.pasos(S.fecha).length;
    S.cal = 'satelites'; await TG_CIELO.ver('calendario'); await espera(300);
    const c = document.getElementById('cielo-cuerpo');
    out.cal = { filas: c.querySelectorAll('.cielo-item').length, noches: c.querySelectorAll('.cielo-mes-cab').length, texto: c.innerText, chip: !!document.querySelector('#cielo-panel .cielo-filtro[aria-pressed="true"], #cielo-panel button[aria-pressed="true"]') };
    out.n = TG_CIELO.pasosProximos().length;
    /* la septima noche, de Sol a −6° a Sol a −6°, como la calcula el panel */
    const A = Astronomy, o = new A.Observer(S.datos.obs.lat, S.datos.obs.lon, S.datos.obs.h);
    const t0 = A.MakeTime(new Date(Date.parse(S.fecha + 'T12:00:00Z') + 6 * 864e5)), tarde = A.SearchAltitude(A.Body.Sun, o, -1, t0, 1, -6), manana = tarde && A.SearchAltitude(A.Body.Sun, o, +1, tarde, 1, -6);
    out.ultimaFuera = !!manana && S.sat.datos.sat.some(s => Math.abs(manana.date.getTime() - s.epocaMs) > S.sat.datos.maxDias * 864e5);
    return out;
  });
  ok(ui.tarjeta && ui.tarjeta.filas === ui.hoy && /La Estación Espacial y otros satélites/.test(ui.tarjeta.texto) && /CelesTrak/.test(ui.tarjeta.texto) && /SGP4/.test(ui.tarjeta.texto) && (ui.hoy ? ui.tarjeta.botones === 3 * ui.hoy && /Aparece a las|Sale de la sombra|Ya arriba/.test(ui.tarjeta.texto) && /Más alto a las \d\d:\d\d: \d+°/.test(ui.tarjeta.texto) : /no pasa ninguno/.test(ui.tarjeta.texto)),
     'la tarjeta de «Esta noche»: ' + ui.hoy + ' paso(s) con sus tres botones, de donde salen los elementos y como se calcula', ui.tarjeta && ui.tarjeta.texto.slice(0, 200));
  ok(ui.cal.filas === ui.n && ui.n === r.pasos.length && ui.cal.noches >= 1 && ui.cal.noches <= 7 && /NOCHE DEL/.test(ui.cal.texto) && (!ui.ultimaFuera || /solo se calculan hasta 7 días/.test(ui.cal.texto)),
     'el calendario con el filtro «Satélites»: los ' + ui.n + ' pasos agrupados en ' + ui.cal.noches + ' noches' + (ui.ultimaFuera ? ', y dice que las ultimas noches se quedan sin elementos de menos de 7 dias' : ''), JSON.stringify({ filas: ui.cal.filas, n: ui.n, noches: ui.cal.noches }));
  /* la carta en el maximo del primer paso, la vista, la busqueda y la ficha */
  const primero = r.pasos[0];
  if (primero) {
    await p.clock.setFixedTime(new Date(primero.max));
    const carta = await p.evaluate(async (q) => {
      const espera = ms => new Promise(r => setTimeout(r, ms));
      const S = TG_CIELO.estado, out = { sat: q.sat };
      await TG_CIELO.ver('noche'); await espera(300);
      const h = [...document.querySelectorAll('#cielo-panel .cielo-tarjeta h3')].find(x => /🛰/.test(x.textContent));
      const bt = h && [...h.closest('.cielo-tarjeta').querySelectorAll('button')].find(b => /🗺/.test(b.textContent));
      if (!bt) return out; bt.click(); await espera(1200);
      out.pestana = S.pestana; out.sel = S.mapa.sel; out.t = S.mapa.t && new Date(S.mapa.t).getTime();
      const d = (S.mapa.dianas || []).find(x => x.sel && x.sel.sat === q.sat);
      if (d) {
        const cv = S.mapa.canvas, g = cv.getContext('2d'), im = g.getImageData(Math.max(0, Math.round(d.x) - 4), Math.max(0, Math.round(d.y) - 4), 9, 9).data;
        let mx = 0; for (let i = 0; i < im.length; i += 4) mx = Math.max(mx, im[i], im[i + 1], im[i + 2]);
        out.diana = { x: d.x, y: d.y, brillo: mx, dentro: d.x > 0 && d.y > 0 && d.x < cv.width && d.y < cv.height };
      }
      /* la ficha abierta en la carta */
      out.ficha = document.querySelector('#cielo-panel .cielo-ficha, #cielo-panel .cielo-hoja') ? document.querySelector('#cielo-panel .cielo-ficha, #cielo-panel .cielo-hoja').innerText : '';
      /* «Apunta al cielo»: los sensores al satelite */
      const x = TG_CIELO.dondeSat(q.sat, new Date()), dec = TG_CIELO.declinacion(new Date());
      const VS = TG_CIELO.vista({ sinGuia: true }); await espera(300); for (let i = 0; i < 100 && !VS.tipoEv && !VS.sinSensor; i++) await espera(20);
      const ev = new Event('deviceorientationabsolute'); Object.assign(ev, { alpha: (360 - ((x.az - dec + 360) % 360)) % 360, beta: 90 + x.alt, gamma: 0, absolute: true }); window.dispatchEvent(ev);
      await espera(900);
      out.centro = document.querySelector('#cielo-vista .cv-nombre').innerText;
      out.donde = { alt: x.alt, az: x.az, sol: x.sol };
      /* la busqueda encuentra al Hubble por su nombre y a la ISS por sus siglas */
      document.querySelector('#cielo-vista [data-modo="buscar"]').click(); await espera(200);
      const inp = document.querySelector('#cielo-vista .cv-busqueda input');
      inp.value = 'Hubble'; inp.dispatchEvent(new Event('input')); await espera(100);
      out.buscaHubble = [...document.querySelectorAll('#cielo-vista .cv-busqueda-item')].map(x => x.textContent);
      inp.value = 'ISS'; inp.dispatchEvent(new Event('input')); await espera(100);
      const it = [...document.querySelectorAll('#cielo-vista .cv-busqueda-item')].find(x => /Estación Espacial Internacional/.test(x.textContent));
      out.buscaIss = !!it; if (it) it.click(); await espera(500);
      out.objetivo = document.querySelector('#cielo-vista .cv-objetivo') ? document.querySelector('#cielo-vista .cv-objetivo').innerText : '';
      TG_CIELO.cerrarVista(); await espera(100);
      /* la ficha de cada uno, con la hora del proximo paso */
      out.fichas = {};
      for (const s of S.sat.datos.sat) {
        const f = TG_CIELO.ficha({ sat: s.clave }, new Date()); out.fichas[s.clave] = f.innerText || f.textContent;
      }
      out.proximos = {}; S.sat.datos.sat.forEach(s => { const pr = TG_CIELO.pasosProximos().filter(z => z.s === s && z.fin.t > new Date())[0]; out.proximos[s.clave] = pr ? { h: pr.ini.t.getTime(), alt: Math.round(pr.max.alt) } : null; });
      return out;
    }, primero);
    const nom = { iss: 'Estación Espacial Internacional', tiangong: 'Estación espacial china Tiangong', hubble: 'Telescopio espacial Hubble' };
    ok(carta.pestana === 'mapa' && carta.sel && carta.sel.sat === primero.sat && Math.abs(carta.t - primero.max) < 1000 && carta.diana && carta.diana.dentro && carta.diana.brillo > 150,
       '«Ver en el mapa del cielo» abre la carta en el maximo del paso con ' + nom[primero.sat] + ' seleccionado y pintado (brillo ' + (carta.diana && carta.diana.brillo) + ')', JSON.stringify({ pestana: carta.pestana, sel: carta.sel, diana: carta.diana }));
    ok(carta.donde && carta.donde.alt > 10 && carta.donde.sol && carta.centro.includes(nom[primero.sat]) && /Satélite artificial/.test(carta.centro),
       '«Apunte al cielo» con los sensores hacia el satelite (' + carta.donde.alt.toFixed(0) + '° de altura) lo nombra en el circulo: «' + carta.centro.split('\n')[0] + '»', carta.centro);
    ok(carta.buscaHubble.some(x => /Telescopio espacial Hubble/.test(x)) && carta.buscaIss && /Estación Espacial Internacional/.test(carta.objetivo),
       'la busqueda encuentra «Hubble» y «ISS», y la flecha apunta a la Estacion', JSON.stringify({ h: carta.buscaHubble, iss: carta.buscaIss, obj: carta.objetivo.slice(0, 60) }));
    const hora = ms => new Intl.DateTimeFormat('es-ES', { timeZone: 'Atlantic/Canary', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(ms));
    const malF = [];
    for (const k of ['iss', 'tiangong', 'hubble']) {
      const f = carta.fichas[k], pr = carta.proximos[k];
      if (!f.includes(nom[k]) || !/Satélite artificial/.test(f) || !/A \d[\d.]* km de altura, a \d,\d km\/s/.test(f) || !/Elementos orbitales del/.test(f) || /undefined|NaN|\{/.test(f)) malF.push(k + ': ' + f.slice(0, 120));
      // a la una, «aparece a la 01:10» (12-11-2026)
      const aLas = h => (/^01:/.test(h) ? 'a la ' : 'a las ') + h;
      if (pr ? !(f.includes('Próximo paso visible') && f.includes('aparece ' + aLas(hora(pr.h))) && f.includes('sube hasta ' + pr.alt + '°')) : !/Sin pasos visibles/.test(f)) malF.push(k + ' proximo paso: ' + f.slice(0, 200));
    }
    ok(!malF.length, 'la ficha de cada uno: nombre, «Satélite artificial», altura y velocidad, el proximo paso visible (o que no hay en siete noches) y la fecha de los elementos', malF.join(' | '));
    /* el .ics y el aviso del primer paso */
    const ics = await p.evaluate(() => { const x = TG_CIELO.pasosProximos()[0]; TG_CIELO.quitarAvisos(); TG_CIELO.ponerAviso(x); const av = TG_CIELO.avisos(); const id = TG_CIELO.idEvento(x); TG_CIELO.quitarAvisos(); return { txt: TG_CIELO.ics(x), ini: x.ini.t.toISOString(), fin: x.fin.t.toISOString(), nAvisos: av.length, avId: av[0] && av[0].id, id }; });
    const des = []; for (const l of ics.txt.split('\r\n')) { if (l.startsWith(' ')) des[des.length - 1] += l.slice(1); else des.push(l); }
    const get = k => (des.find(l => l.startsWith(k + ':')) || '').slice(k.length + 1);
    const fechaIcs = d => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const malIcs = [];
    if (!/\r\n$/.test(ics.txt) || ics.txt.split('\r\n').some(l => Buffer.byteLength(l, 'utf8') > 75)) malIcs.push('CRLF o 75 octetos');
    if (get('DTSTART') !== fechaIcs(ics.ini) || get('DTEND') !== fechaIcs(ics.fin)) malIcs.push('DTSTART/DTEND ' + get('DTSTART') + ' ' + get('DTEND'));
    if (!des.includes('TRIGGER:-PT30M') || !/Dentro de media hora/.test(get('DESCRIPTION') + des.join('\n'))) malIcs.push('alarma: ' + des.filter(l => /TRIGGER|media hora/.test(l)).join(' '));
    if (!/paso visible/.test(get('SUMMARY')) || !new RegExp(nom[primero.sat]).test(get('SUMMARY'))) malIcs.push('SUMMARY ' + get('SUMMARY'));
    if (!/Aparece a las|Sale de la sombra|Ya arriba/.test(get('DESCRIPTION').replace(/\\n/g, '\n')) || !/Más alto/.test(get('DESCRIPTION')) || /undefined/.test(ics.txt)) malIcs.push('DESCRIPTION ' + get('DESCRIPTION').slice(0, 80));
    if (!/^paso-[a-z]+-\d{4}-\d\d-\d\dT\d\d@tenerifego\.app$/.test(get('UID'))) malIcs.push('UID ' + get('UID'));
    if (des.some(l => /^(LOCATION|GEO)\b/.test(l))) malIcs.push('lleva un sitio que nadie ha elegido');
    ok(!malIcs.length && ics.nAvisos === 1 && ics.avId === ics.id && /^paso\|[a-z]+\|\d{4}-\d\d-\d\dT\d\d$/.test(ics.id),
       'el .ics del paso: de la aparicion a la desaparicion, alarma media hora antes, el nombre y el detalle; y el aviso en la app se pone y se quita (id ' + ics.id + ')', malIcs.join(' | ') + ' avisos ' + ics.nAvisos);
    /* la nota al descargar el .ics de un paso (22-10-2026): decia «con un
       aviso el dia antes», y su alarma es media hora antes */
    const notaPaso = await p.evaluate(async () => {
      const espera = ms => new Promise(r => setTimeout(r, ms));
      TG_CIELO.estado.cal = 'satelites'; await TG_CIELO.ver('calendario'); await espera(300);
      const bc = [...document.querySelectorAll('#cielo-cuerpo .cielo-aviso-btns button')].find(x => /📅/.test(x.textContent));
      if (bc) { bc.click(); await espera(300); }
      return bc && bc.nextSibling && bc.nextSibling.classList && bc.nextSibling.classList.contains('cielo-nota-aviso') ? bc.nextSibling.textContent : null;
    });
    ok(/media hora antes/.test(notaPaso || '') && !/el día antes/.test(notaPaso || ''), '«Añadir a mi calendario» en un paso: la nota dice que el calendario avisa media hora antes, que es la alarma del .ics', notaPaso);
  }
  /* con elementos de diez dias: lo dice y no ensena pasos */
  await p.clock.setFixedTime(new Date(epocaMax + 10 * 864e5));
  const viejo = await p.evaluate(async () => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    const S = TG_CIELO.estado; S.fecha = null; S.sat.pasos = {}; TG_CIELO.cerrar(); TG_CIELO.abrir(); await TG_CIELO.ver('noche'); await espera(300);
    const h = [...document.querySelectorAll('#cielo-panel .cielo-tarjeta h3')].find(x => /🛰/.test(x.textContent)), t = h && h.closest('.cielo-tarjeta');
    const out = { tarjeta: t ? t.innerText : '', filas: t ? t.querySelectorAll('.cielo-item').length : -1, pasos: TG_CIELO.pasosProximos().length };
    S.cal = 'satelites'; await TG_CIELO.ver('calendario'); await espera(300);
    out.cal = document.getElementById('cielo-cuerpo').innerText; out.calFilas = document.querySelectorAll('#cielo-cuerpo .cielo-item').length;
    out.ficha = TG_CIELO.ficha({ sat: 'iss' }, new Date()).innerText;
    return out;
  });
  ok(viejo.filas === 0 && viejo.pasos === 0 && /solo se calculan hasta 7 días/.test(viejo.tarjeta) && viejo.calFilas === 0 && /solo se calculan hasta 7 días/.test(viejo.cal) && /Sin pasos visibles/.test(viejo.ficha) && !/km de altura/.test(viejo.ficha),
     'diez dias despues de la epoca, sin elementos nuevos: la tarjeta, el calendario y la ficha dicen que los pasos solo se calculan hasta 7 dias, y no ensenan ninguno ni posicion', JSON.stringify({ filas: viejo.filas, pasos: viejo.pasos, t: viejo.tarjeta.slice(0, 100), cal: viejo.cal.slice(0, 80) }));
  /* los once idiomas: tarjeta, calendario, ficha y un paso en la carta, sin texto roto ni palabras repetidas */
  await p.clock.setFixedTime(T0);
  const idiomas = await p.evaluate(async (IDI) => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    const S = TG_CIELO.estado, out = {}; S.fecha = null; S.sat.pasos = {}; TG_CIELO.cerrar(); TG_CIELO.abrir();
    const x = TG_CIELO.pasosProximos()[0];
    for (const L of IDI) {
      setLang(L); await espera(50);
      await TG_CIELO.ver('noche'); await espera(150);
      const h = [...document.querySelectorAll('#cielo-panel .cielo-tarjeta h3')].find(y => /🛰/.test(y.textContent));
      const tarjeta = h ? h.closest('.cielo-tarjeta').innerText : '';
      S.cal = 'satelites'; await TG_CIELO.ver('calendario'); await espera(150);
      const cal = document.getElementById('cielo-cuerpo').innerText;
      const fichas = S.sat.datos.sat.map(s => TG_CIELO.ficha({ sat: s.clave }, new Date()).innerText).join('\n');
      const ics = x ? TG_CIELO.ics(x) : '';
      out[L] = { tarjeta, cal, fichas, ics, titulo: h ? h.textContent : '' };
    }
    setLang('es');
    return out;
  }, IDI);
  const malIdi = [];
  for (const L of IDI) {
    const t = idiomas[L], todo = [t.tarjeta, t.cal, t.fichas, t.ics].join('\n');
    if (!t.tarjeta || !t.cal || !t.fichas) malIdi.push(L + ': falta algo');
    if (/undefined|NaN|\{[a-z]+\}|\[object/.test(todo)) malIdi.push(L + ': texto roto');
    if (!/[^\x00-\x7F]/.test(t.titulo) && !['en', 'nl'].includes(L) && L !== 'it') { /* el titulo puede ser ASCII en algunos idiomas */ }
    const rep = todo.match(/\b([^\s\d]{2,} [^\s\d]{2,}) \1\b/u); if (rep) malIdi.push(L + ': «' + rep[0] + '» repetido');
    if (!/CelesTrak/.test(t.tarjeta) || !/SGP4/.test(t.tarjeta)) malIdi.push(L + ': la tarjeta no dice de donde salen los elementos');
    if (IDI.indexOf(L) && t.tarjeta === idiomas[IDI[0]].tarjeta) malIdi.push(L + ': la tarjeta sale igual que en ' + IDI[0]);
    if (!/TRIGGER:-PT30M/.test(t.ics)) malIdi.push(L + ': .ics sin la alarma de media hora');
  }
  ok(!malIdi.length, 'en los ' + IDI.length + ' idiomas: tarjeta, calendario, fichas y .ics sin texto roto, sin palabras repetidas (el rumbo lleva ya su preposicion) y cada uno en su idioma', malIdi.slice(0, 4).join(' · '));
  /* «Esta noche» sigue al reloj (11-11-2026): el panel abierto una noche y vuelto a abrir al dia siguiente enseña la
     noche de ese dia (hasta entonces se quedaba con la de ayer); una noche elegida con ‹ › o 📅 se respeta, y «Hoy»
     la deja otra vez siguiendo al reloj. 20:00 UTC es la misma fecha en Canarias en invierno y en verano. */
  const diaA = (n, h) => new Date(Date.UTC(T0.getUTCFullYear(), T0.getUTCMonth(), T0.getUTCDate() + n, h, 0, 0));
  const fl = d => d.toISOString().slice(0, 10), elegida = fl(diaA(6, 20)), sig = {};
  await p.clock.setFixedTime(diaA(0, 20));
  sig.a = await p.evaluate(async () => { const S = TG_CIELO.estado; TG_CIELO.cerrar(); S.fecha = null; S.fechaElegida = false; await TG_CIELO.ver('noche'); return S.fecha; });
  await p.clock.setFixedTime(diaA(1, 20));
  sig.b = await p.evaluate(async () => { TG_CIELO.cerrar(); await TG_CIELO.ver('noche'); return TG_CIELO.estado.fecha; });
  sig.eligio = await p.evaluate(f => { TG_CIELO.cambiarFecha(f); TG_CIELO.cerrar(); return TG_CIELO.estado.fechaElegida; }, elegida);
  await p.clock.setFixedTime(diaA(2, 20));
  sig.c = await p.evaluate(async () => { await TG_CIELO.ver('noche'); return TG_CIELO.estado.fecha; });
  sig.hoy = await p.evaluate(f => { TG_CIELO.cambiarFecha(f); TG_CIELO.cerrar(); return TG_CIELO.estado.fechaElegida; }, fl(diaA(2, 20)));
  await p.clock.setFixedTime(diaA(3, 20));
  sig.d = await p.evaluate(async () => { await TG_CIELO.ver('noche'); return TG_CIELO.estado.fecha; });
  ok(sig.a === fl(diaA(0, 20)) && sig.b === fl(diaA(1, 20)) && sig.eligio === true && sig.c === elegida && sig.hoy === false && sig.d === fl(diaA(3, 20)),
     '«Esta noche» sigue al reloj: el panel vuelto a abrir al dia siguiente enseña la noche de ese dia; una noche elegida con ‹ › o 📅 se respeta, y «Hoy» la deja otra vez siguiendo al reloj', JSON.stringify(sig));
  /* «Esta noche» acaba cuando acaba su ventana (7-12-2026): es la de ayer mientras el Sol no ha vuelto a −6° por la
     manana, y despues, la que viene. Hasta entonces el corte era a las 7 en punto, y el paso de la Estacion Espacial
     del 8 de diciembre a las 7:08 (de la noche del 7, que acaba a las 7:20) ya no salia ni en «Esta noche» ni en la
     lista de pasos. Los finales, con el motor de la app, aqui en Node: la noche del 7 de diciembre de 2026 acaba
     despues de las 7 y la del 21 de junio, antes. Un minuto antes y uno despues de cada final, con las dos reglas
     solo da bien la nueva. Y el instante del final es todavia de esa noche (2-1-2027): ahi tiene su punto mas alto el
     satelite que sigue subiendo cuando amanece, y la carta lo ponia en la noche siguiente. Y la primera vez que se abre el panel, sin el motor: la regla de las 7 hasta cargarlo, y
     al cargarlo, la buena; una noche pedida con ver() se respeta, y si es la de hoy, vuelve a seguir al reloj. */
  const AN = require(path.join(RAIZ, 'vendor', 'astronomy.browser.min.js')), oN = new AN.Observer(D.obs.lat, D.obs.lon, D.obs.h);
  const finDe = f => { const t = AN.SearchAltitude(AN.Body.Sun, oN, -1, AN.MakeTime(new Date(f + (f === '2026-06-21' ? 'T12:00:00+01:00' : 'T12:00:00Z'))), 1, -6), m = t && AN.SearchAltitude(AN.Body.Sun, oN, +1, t, 1, -6); return m ? m.date.getTime() : null; };   // desde el mediodia de Canarias, como la app: el mismo final, al milisegundo
  const horaC = ms => new Intl.DateTimeFormat('es-ES', { timeZone: 'Atlantic/Canary', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).format(new Date(ms));
  const corte = {};
  for (const f of ['2026-12-07', '2026-06-21']) {
    const fin = finDe(f), luego = fl(new Date(Date.parse(f + 'T12:00:00Z') + 864e5));
    corte[f] = { fin: fin && horaC(fin) };
    if (!fin) continue;
    for (const [k, t, debe] of [['antes', fin - 60000, f], ['justo', fin, f], ['despues', fin + 60000, luego]]) {
      await p.clock.setFixedTime(new Date(t));
      const v = await p.evaluate(async () => { const S = TG_CIELO.estado; TG_CIELO.cerrar(); S.fecha = null; S.fechaElegida = false; await TG_CIELO.ver('noche'); return S.fecha; });
      corte[f][k] = { hora: horaC(t), fecha: v, debe };
    }
  }
  const malCorte = Object.keys(corte).filter(f => !corte[f].fin || ['antes', 'justo', 'despues'].some(k => !corte[f][k] || corte[f][k].fecha !== corte[f][k].debe));
  ok(!malCorte.length, '«Esta noche» acaba cuando acaba su ventana (el Sol a −6° por la manana): la del 7 de diciembre de 2026 a las ' + (corte['2026-12-07'].fin || '?') +
     ' y la del 21 de junio a las ' + (corte['2026-06-21'].fin || '?') + ', un minuto antes y en ese mismo instante todavia es esa noche, y un minuto despues ya la siguiente', JSON.stringify(corte));
  ok(!err.filter(e => !/Failed to fetch|NetworkError|ERR_/i.test(e)).length, 'sin errores de pagina', err.slice(0, 3).join(' · '));
  await ctx.close();
  /* la primera vez, sin el motor, a las 7:15 del 8 de diciembre (despues de las 7 y antes del final, las 7:20) */
  const finDic = finDe('2026-12-07');
  const { ctx: c2, p: p2, err: e2 } = await abrirApp(b, 390, 844, null, false);
  await p2.clock.setFixedTime(new Date(finDic - 5 * 60000));
  const pr = await p2.evaluate(async () => {
    await window.TG_CIELO_CARGAR();
    const sinMotor = !window.Astronomy;
    TG_CIELO.abrir(); const antes = TG_CIELO.estado.fecha;
    await TG_CIELO.cargar(); await new Promise(r => setTimeout(r, 200));
    const despues = TG_CIELO.estado.fecha, S = TG_CIELO.estado;
    TG_CIELO.cerrar(); await TG_CIELO.ver('noche', '2026-12-07'); const hoyElegida = S.fechaElegida, hoyFecha = S.fecha;
    TG_CIELO.cerrar(); await TG_CIELO.ver('noche', '2026-12-08'); const otraElegida = S.fechaElegida, otraFecha = S.fecha;
    TG_CIELO.cerrar();
    return { sinMotor, antes, despues, hoyElegida, hoyFecha, otraElegida, otraFecha };
  });
  ok(pr.sinMotor && pr.antes === '2026-12-08' && pr.despues === '2026-12-07' && pr.hoyElegida === false && pr.hoyFecha === '2026-12-07' && pr.otraElegida === true && pr.otraFecha === '2026-12-08',
     'la primera vez que se abre el panel, a las ' + horaC(finDic - 5 * 60000) + ': sin el motor, la regla de las 7 (' + pr.antes + '); al cargarlo, la noche que no ha acabado (' + pr.despues +
     '); y una noche pedida con ver() se respeta (la del 8) y, si es la de hoy (la del 7), vuelve a seguir al reloj', JSON.stringify(pr));
  ok(!e2.filter(e => !/Failed to fetch|NetworkError|ERR_/i.test(e)).length, 'sin errores de pagina', e2.slice(0, 3).join(' · '));
  await c2.close();
}

/* Los pasos recalculados aparte, en Node. Devuelve los fallos del cruce con
   la lista de la app (pasos), cuantos de los de aqui duran mas de un minuto
   y la peor diferencia de acimut/altura en los maximos de la app. */
function pasosAparte(T0, pasos) {
  const SAT = require(path.join(RAIZ, 'vendor', 'satellite.js')), A = require(path.join(RAIZ, 'vendor', 'astronomy.browser.min.js'));
  const OBS = D.obs, RAD = Math.PI / 180, RT = 6378.137, F = 1 / 298.257223563, obs = new A.Observer(OBS.lat, OBS.lon, OBS.h);
  /* en km: la unidad astronomica (UAI 2012, resolucion B2) y el radio nominal del Sol (UAI 2015, resolucion B3) */
  const KM_UA = 149597870.7, RSOL = 695700;
  const lat = OBS.lat * RAD, lon = OBS.lon * RAD, e2 = F * (2 - F), N = RT / Math.sqrt(1 - e2 * Math.sin(lat) ** 2), h = OBS.h / 1000;
  const RO = [(N + h) * Math.cos(lat) * Math.cos(lon), (N + h) * Math.cos(lat) * Math.sin(lon), (N * (1 - e2) + h) * Math.sin(lat)];
  const donde = (rec, d) => {
    const pv = SAT.propagate(rec, d); if (!pv || !pv.position) return null;
    const t = A.MakeTime(d), g = A.SiderealTime(t) * 15 * RAD, r = pv.position, c = Math.cos(g), s = Math.sin(g);
    const ecef = [c * r.x + s * r.y, -s * r.x + c * r.y, r.z], d3 = [ecef[0] - RO[0], ecef[1] - RO[1], ecef[2] - RO[2]];
    const ee = -Math.sin(lon) * d3[0] + Math.cos(lon) * d3[1];
    const nn = -Math.sin(lat) * Math.cos(lon) * d3[0] - Math.sin(lat) * Math.sin(lon) * d3[1] + Math.cos(lat) * d3[2];
    const uu = Math.cos(lat) * Math.cos(lon) * d3[0] + Math.cos(lat) * Math.sin(lon) * d3[1] + Math.sin(lat) * d3[2];
    const dist = Math.hypot(ee, nn, uu), alt = Math.asin(uu / dist) / RAD, az = (Math.atan2(ee, nn) / RAD + 360) % 360;
    /* la sombra de la Tierra, con la regla de la app (6-12-2026): al Sol mientras
       se vea algo del disco del Sol, es decir, fuera de la umbra. Visto desde el
       satelite, la Tierra es un disco de radio asin(RT / |r|) y el Sol otro de
       radio asin(RSOL / |sol - r|); en la umbra, el del Sol queda entero detras
       del de la Tierra. Hasta ese dia aqui iba un cilindro del radio de la
       Tierra (al Sol si se ve el centro del Sol), y entre las dos reglas esta el
       radio del Sol, 0,27°: unos 4 s si el satelite cruza el borde de frente, y
       mas cuanto mas de refilon. La ISS, el 12-12-2026, sale de la sombra a las
       05:33:02 con la regla de la app y a las 05:33:13 con el cilindro (su
       orbita tiene el Sol a 60° de su plano y el borde avanza 0,025° por
       segundo), y con el margen de 10 s el control se puso en rojo con la app
       bien. Con la misma regla solo queda lo que separa los dos Soles (el de
       baja precision de satellite.js y el de Astronomy Engine) y el paso de
       cada busqueda. */
    const sv = A.RotateVector(A.Rotation_EQJ_EQD(t), A.GeoVector(A.Body.Sun, t, true));
    const aSol = [sv.x * KM_UA - r.x, sv.y * KM_UA - r.y, sv.z * KM_UA - r.z], dSol = Math.hypot(aSol[0], aSol[1], aSol[2]), dr = Math.hypot(r.x, r.y, r.z);
    const sep = Math.acos(Math.max(-1, Math.min(1, -(r.x * aSol[0] + r.y * aSol[1] + r.z * aSol[2]) / (dr * dSol))));
    const umbra = sep <= Math.asin(RT / dr) - Math.asin(RSOL / dSol);
    const eq = A.Equator(A.Body.Sun, t, obs, true, false), solAlt = A.Horizon(t, obs, eq.ra, eq.dec, '').altitude;
    return { alt, az, sol: !umbra, solAlt };
  };
  /* las siete noches desde la de T0 (hora canaria), cada una de Sol a −6° a Sol a −6°. La de T0 es la de ayer
     mientras la de ayer no ha acabado (el Sol aun no ha vuelto a −6° por la manana), como nocheDeHoy() */
  const partes = new Intl.DateTimeFormat('en-GB', { timeZone: 'Atlantic/Canary', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(T0).reduce((o, x) => (o[x.type] = x.value, o), {});
  let dia0 = Date.UTC(+partes.year, +partes.month - 1, +partes.day, 12);
  {
    const tAyer = A.SearchAltitude(A.Body.Sun, obs, -1, A.MakeTime(new Date(dia0 - 864e5)), 1, -6), fAyer = tAyer && A.SearchAltitude(A.Body.Sun, obs, +1, tAyer, 1, -6);
    if (fAyer && T0.getTime() < fAyer.date.getTime()) dia0 -= 864e5;
  }
  const noches = [];
  for (let i = 0; i < 7; i++) {
    const t0 = A.MakeTime(new Date(dia0 + i * 864e5)), tarde = A.SearchAltitude(A.Body.Sun, obs, -1, t0, 1, -6), manana = tarde && A.SearchAltitude(A.Body.Sun, obs, +1, tarde, 1, -6);
    if (tarde && manana) noches.push([tarde.date.getTime(), manana.date.getTime()]);
  }
  const mios = [];
  for (const s of SATJSON.sat) {
    const rec = SAT.twoline2satrec(s.l1, s.l2), ep = new Date(s.epoca).getTime();
    for (const [ini, fin] of noches) {
      if (Math.abs(ini - ep) > SATJSON.maxDias * 864e5 || Math.abs(fin - ep) > SATJSON.maxDias * 864e5) continue;
      const visible = ms => { const x = donde(rec, new Date(ms)); return !!x && x.alt >= 10 && x.sol && x.solAlt < -6; };
      let tramo = [];
      const cerrar = () => {
        if (!tramo.length) return; const m = tramo; tramo = [];
        let a = m[0], b = a - 10000; for (let i = 0; i < 20 && a - b > 500; i++) { const c = (a + b) / 2; if (visible(c)) a = c; else b = c; }
        let a2 = m[m.length - 1], b2 = a2 + 10000; for (let i = 0; i < 20 && b2 - a2 > 500; i++) { const c = (a2 + b2) / 2; if (visible(c)) a2 = c; else b2 = c; }
        let tMax = m[0], altMax = -99;
        for (let u = Math.max(ini, a); u <= Math.min(fin, a2); u += 1000) { const y = donde(rec, new Date(u)); if (y && y.alt > altMax) { altMax = y.alt; tMax = u; } }
        mios.push({ sat: s.clave, ini: Math.max(ini, a), max: tMax, altMax, fin: Math.min(fin, a2), dur: (Math.min(fin, a2) - Math.max(ini, a)) / 1000 });
      };
      for (let t = ini; t <= fin; t += 10000) { if (visible(t)) tramo.push(t); else cerrar(); }
      cerrar();
    }
  }
  const mal = []; let peor = 0;
  for (const x of pasos) {
    const m = mios.find(y => y.sat === x.sat && Math.abs(y.max - x.max) <= 10000);
    if (!m) { mal.push(x.sat + ' ' + new Date(x.max).toISOString().slice(0, 16) + ' no sale aqui'); continue; }
    /* si el maximo es el borde de la sombra (entra en ella subiendo, o sale
       bajando), su altura es la de ese instante, y el satelite puede subir
       medio grado por segundo. Hasta el 6-12-2026 la sombra de aqui era un
       cilindro y la de la app la umbra, a unos segundos una de otra (Hubble,
       27 de octubre de 2026: 63,6° aqui y 65,4° en la app, 4 s); con la misma
       regla queda menos de un segundo, el paso de cada busqueda. Ahi lo que se
       compara es la hora del borde (±10 s, abajo) y la posicion en el mismo
       instante (`peor`, 0,05°), no la altura maxima. */
    const enBorde = (x.aSombra && x.max === x.fin) || (x.desdeSombra && x.max === x.ini);
    if ((!enBorde && Math.abs(m.altMax - x.altMax) > 1.5) || Math.abs(m.ini - x.ini) > 10000 || Math.abs(m.fin - x.fin) > 10000) mal.push(x.sat + ' ' + new Date(x.max).toISOString().slice(0, 16) + ': aqui ' + m.altMax.toFixed(1) + '° ' + new Date(m.ini).toISOString().slice(11, 19) + '-' + new Date(m.fin).toISOString().slice(11, 19) + ' y en la app ' + x.altMax.toFixed(1) + '° ' + new Date(x.ini).toISOString().slice(11, 19) + '-' + new Date(x.fin).toISOString().slice(11, 19));
    const rec = SAT.twoline2satrec(SATJSON.sat.find(s => s.clave === x.sat).l1, SATJSON.sat.find(s => s.clave === x.sat).l2), y = donde(rec, new Date(x.max));
    const dAz = Math.abs(((y.az - x.azMax + 540) % 360) - 180);
    peor = Math.max(peor, Math.abs(y.alt - x.altMax), dAz * Math.cos(x.altMax * RAD));
  }
  if (peor > 0.05) mal.push('acimut/altura en los maximos a ' + peor.toFixed(3) + '° (mas de 0,05)');
  let n = 0;
  for (const m of mios) if (m.dur >= 60) { n++; if (!pasos.some(x => x.sat === m.sat && Math.abs(x.max - m.max) <= 10000)) mal.push(m.sat + ' ' + new Date(m.max).toISOString().slice(0, 16) + ' (' + Math.round(m.dur) + ' s, ' + m.altMax.toFixed(0) + '°) falta en la app'); }
  return { mal, n, peor, mios: mios.length };
}

/* ── 12. la noche guiada, el sistema solar, la luz roja completa y sin red ──
   El reloj de la pagina, como en la 11: las 18:00 UTC del dia siguiente a la
   epoca mas nueva de datos/satelites.json (asi la guia de esa noche puede
   llevar el paso de un satelite). Cada parada se recalcula aqui con el motor
   desde las coordenadas del catalogo; el sistema solar, en Node, con los
   elementos de la JPL. */
async function tercerBloque(b) {
  titulo('12. la noche guiada, el sistema solar hoy, la luz roja completa y sin red en el Teide');
  const { ctx, p, err } = await abrirApp(b, 390, 844, null, false, { permissions: ['camera', 'accelerometer', 'gyroscope', 'magnetometer'], isMobile: true, hasTouch: true });
  const epocaMax = Math.max(...SATJSON.sat.map(x => new Date(x.epoca).getTime()));
  const e0 = new Date(epocaMax), T0 = new Date(Date.UTC(e0.getUTCFullYear(), e0.getUTCMonth(), e0.getUTCDate() + 1, 18, 0, 0));
  await p.clock.setFixedTime(T0);
  await p.evaluate(async () => {
    try { localStorage.removeItem('tgo_cielo_rojo'); localStorage.removeItem('tgo_cielo_rojo_pista'); localStorage.removeItem('tgo_cielo_brillo'); } catch (e) {}
    await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar(); setLang('es'); TG_CIELO.estado.fecha = null; TG_CIELO.estado.rojo = false; TG_CIELO.abrir(); await TG_CIELO.satelites();
  });
  nota('reloj de la pagina: ' + T0.toISOString());
  /* ── la noche guiada ── */
  const g = await p.evaluate(() => {
    const A = Astronomy, S = TG_CIELO.estado, D = S.datos, o = new A.Observer(D.obs.lat, D.obs.lon, D.obs.h);
    const tg = TG_CIELO.instanteGuia(), P = TG_CIELO.guia(), tm = A.MakeTime(tg), rot = A.Rotation_EQJ_HOR(tm, o);
    /* coordenadas J2000 del catalogo: el vector girado al horizonte de la fecha (precesion y nutacion dentro), con refraccion */
    const horV = (v, t) => { const r = A.RotateVector(t ? A.Rotation_EQJ_HOR(t, o) : rot, new A.Vector(v[0], v[1], v[2], tm)); const sph = A.HorizonFromVector(r, 'normal'); return { alt: sph.lat, az: sph.lon }; };
    const unit = (ra, dec) => { const a = ra * Math.PI / 180, d = dec * Math.PI / 180; return [Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)]; };
    const hor = (ra, dec, t) => horV(unit(ra, dec), t);
    const cuerpo = (b, t) => { const eq = A.Equator(A.Body[b], t || tm, o, true, true); const h = A.Horizon(t || tm, o, eq.ra, eq.dec, 'normal'); return { alt: h.altitude, az: h.azimuth }; };
    const paradas = P.map(x => {
      let ind = null, extra = {};
      const t = x.t ? A.MakeTime(x.t) : tm;
      if (x.sel.planeta) { ind = cuerpo(x.sel.planeta, t); extra.mag = x.sel.planeta === 'Moon' ? null : A.Illumination(A.Body[x.sel.planeta], tm).mag; }
      else if (x.sel.k === 'est') { ind = hor(x.sel.rec.ra, x.sel.rec.dec, t); extra.hip = x.sel.rec.h; extra.m = x.sel.rec.m; }
      else if (x.sel.k) { ind = hor(x.sel.rec.ra, x.sel.rec.dec, t); extra.niv = x.sel.rec.niv; }
      else if (x.sel.con === 'Sgr') { ind = hor(266.405, -28.936, t); }
      else if (x.sel.sat) { const d = TG_CIELO.dondeSat(x.sel.sat, x.t); ind = d && { alt: d.alt, az: d.az }; extra.sol = d && d.sol; }
      else if (x.sel.v) { ind = horV(x.sel.v, t); }
      return { clave: x.clave, nombre: x.nombre, des: x.des || '', sub: x.sub, que: x.que || '', alt: x.h.alt, az: x.h.az, t: x.t ? x.t.toISOString() : null, ind, extra };
    });
    /* lo que deberia salir, calculado aparte: planetas por brillo, las tres estrellas mas brillantes altas */
    const pl = ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'].map(b => ({ b, h: cuerpo(b), mag: A.Illumination(A.Body[b], tm).mag })).filter(x => x.h.alt >= 10 && x.mag <= 2).sort((a, b) => a.mag - b.mag).map(x => x.b);
    const es = D.estrellas.map(e => ({ h: e.h, m: e.m, alt: hor(e.ra, e.dec).alt })).filter(x => x.alt >= 15).sort((a, b) => a.m - b.m).slice(0, 3).map(x => x.h);
    const luna = cuerpo('Moon'), ilum = A.Illumination(A.Body.Moon, tm).phase_fraction;
    /* la tarjeta */
    const h3 = [...document.querySelectorAll('#cielo-panel .cielo-tarjeta h3')].find(x => /🌠/.test(x.textContent)), tarjeta = h3 && h3.closest('.cielo-tarjeta');
    return { tg: tg.toISOString(), paradas, pl, es, luna, ilum, tarjeta: tarjeta ? { texto: tarjeta.innerText, filas: tarjeta.querySelectorAll('.cielo-parada').length, botones: tarjeta.querySelectorAll('.cielo-parada button').length } : null };
  });
  const horaCan = iso => new Intl.DateTimeFormat('es-ES', { timeZone: 'Atlantic/Canary', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(iso));
  ok(g.paradas.length >= 3 && g.paradas.length <= 8, g.paradas.length + ' paradas para la noche del ' + g.tg.slice(0, 10) + ' a las ' + horaCan(g.tg) + ' (' + g.paradas.map(x => x.clave + ':' + x.nombre).join(', ') + ')');
  const ORDEN = ['luna', 'planeta', 'estrella', 'objeto', 'via', 'paso', 'lluvia'], UMBRAL = { luna: 5, planeta: 10, estrella: 15, objeto: 20, via: 10, paso: 10, lluvia: 10 };
  const malG = [];
  g.paradas.forEach((x, i) => {
    if (i && ORDEN.indexOf(x.clave) < ORDEN.indexOf(g.paradas[i - 1].clave)) malG.push(x.nombre + ': fuera de orden');
    if (!x.ind) malG.push(x.nombre + ': sin posicion aparte');
    else { const dAz = Math.abs(((x.ind.az - x.az + 540) % 360) - 180); if (Math.abs(x.ind.alt - x.alt) > 0.3 || dAz * Math.cos(x.alt * Math.PI / 180) > 0.3) malG.push(x.nombre + ': la app dice ' + x.alt.toFixed(1) + '°/' + x.az.toFixed(1) + '° y aparte sale ' + x.ind.alt.toFixed(1) + '°/' + x.ind.az.toFixed(1) + '°'); }
    if (x.alt < UMBRAL[x.clave] - 0.01) malG.push(x.nombre + ': a ' + x.alt.toFixed(1) + '°, bajo el umbral de ' + UMBRAL[x.clave]);
    if (!x.que || !x.sub && x.clave !== 'lluvia') malG.push(x.nombre + ': sin texto');
    if (x.clave === 'planeta' && x.extra.mag > 2) malG.push(x.nombre + ': magnitud ' + x.extra.mag);
    if (x.clave === 'paso' && !x.extra.sol) malG.push(x.nombre + ': el satelite no esta al Sol en el maximo');
  });
  const plApp = g.paradas.filter(x => x.clave === 'planeta').map(x => x.sub && x.nombre), plEsp = g.pl;
  const planetasApp = g.paradas.filter(x => x.clave === 'planeta');
  if (planetasApp.length !== plEsp.length) malG.push('planetas: la app da ' + planetasApp.length + ' y aparte salen ' + plEsp.join(','));
  const esApp = g.paradas.filter(x => x.clave === 'estrella').map(x => x.extra.hip);
  if (JSON.stringify(esApp) !== JSON.stringify(g.es)) malG.push('estrellas: la app ' + esApp.join(',') + ' y aparte ' + g.es.join(','));
  const conLuna = g.luna.alt > 5 && g.ilum > 0.05;
  if (conLuna !== g.paradas.some(x => x.clave === 'luna')) malG.push('la Luna (' + g.luna.alt.toFixed(0) + '°, ' + Math.round(g.ilum * 100) + ' %) ' + (conLuna ? 'falta' : 'sobra'));
  ok(!malG.length, 'cada parada, recalculada aparte con el motor desde el catalogo: su altura y acimut a 0,3°, por encima del umbral de su clase, en orden; los planetas por brillo (mag ≤ 2) y las tres estrellas con nombre mas brillantes por encima de 15°, exactamente las que salen aparte', malG.slice(0, 4).join(' · '));
  ok(g.tarjeta && g.tarjeta.filas === g.paradas.length && g.tarjeta.botones === 2 * g.paradas.length && g.tarjeta.texto.includes(horaCan(g.tg)) && /Llévame/.test(g.tarjeta.texto) && /PARADA 1 DE|Parada 1 de/i.test(g.tarjeta.texto) && /Cambie la noche/.test(g.tarjeta.texto),
     'la tarjeta «Su noche guiada»: una fila por parada con «Llévame» y «Ver en el mapa del cielo», la hora de referencia y como se hace', g.tarjeta && JSON.stringify({ filas: g.tarjeta.filas, botones: g.tarjeta.botones }));
  /* «Llevame» y «Ver en el mapa» */
  const lleva = await p.evaluate(async () => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    const h3 = [...document.querySelectorAll('#cielo-panel .cielo-tarjeta h3')].find(x => /🌠/.test(x.textContent)), t = h3.closest('.cielo-tarjeta');
    const filas = [...t.querySelectorAll('.cielo-parada')], out = {};
    const nombre = filas[0].querySelector('.cielo-item-nom').childNodes[0].textContent;
    filas[0].querySelectorAll('button')[0].click(); await espera(900);
    const v = document.getElementById('cielo-vista');
    out.vista = !!v; out.objetivo = v ? document.querySelector('#cielo-vista .cv-objetivo').innerText : ''; out.nombre = nombre;
    TG_CIELO.cerrarVista(); await espera(200);
    /* «Ver en el mapa» de la ultima parada */
    const ult = filas[filas.length - 1], nomUlt = ult.querySelector('.cielo-item-nom').childNodes[0].textContent;
    ult.querySelectorAll('button')[1].click(); await espera(800);
    out.pestana = TG_CIELO.estado.pestana; out.sel = JSON.stringify(TG_CIELO.estado.mapa.sel || null).slice(0, 80); out.nomUlt = nomUlt;
    out.ficha = document.querySelector('#cielo-panel .cielo-ficha') ? document.querySelector('#cielo-panel .cielo-ficha').innerText.slice(0, 120) : '';
    await TG_CIELO.ver('noche'); await espera(300);
    return out;
  });
  ok(lleva.vista && lleva.objetivo.includes(lleva.nombre) && lleva.pestana === 'mapa' && lleva.sel !== 'null' && lleva.ficha.includes(lleva.nomUlt),
     '«Llévame» abre «Apunte al cielo» con la flecha puesta en ' + lleva.nombre + '; «Ver en el mapa del cielo» abre la carta con ' + lleva.nomUlt + ' seleccionado', JSON.stringify(lleva));
  /* otras noches: las Perseidas con Luna nueva (12-8-2026: la Via Lactea y el radiante que sube mas tarde), las Geminidas (13-12-2026) */
  const otras = await p.evaluate(() => {
    const A = Astronomy, D = TG_CIELO.estado.datos, o = new A.Observer(D.obs.lat, D.obs.lon, D.obs.h);
    const f = (fecha) => { const tg = TG_CIELO.instanteGuia(fecha), P = TG_CIELO.guia(fecha); return { tg: tg.toISOString(), claves: P.map(x => x.clave + ':' + (x.des || x.nombre) + (x.t ? '@' + x.t.toISOString().slice(11, 16) : '')),
      lluvia: P.filter(x => x.clave === 'lluvia').map(x => { const t = A.MakeTime(x.t || tg); const l = D.lluvias.find(q => q.id === x.des); const a = l.ra * Math.PI / 180, d = l.dec * Math.PI / 180; const r = A.RotateVector(A.Rotation_EQJ_HOR(t, o), new A.Vector(Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d), t)); const hh = A.HorizonFromVector(r, 'normal'); return { id: x.des, alt: x.h.alt, aparte: hh.lat, t: x.t ? x.t.toISOString() : null, que: x.que.slice(0, 60) }; })[0] || null,
      luna: (function () { const t = A.MakeTime(tg); const eq = A.Equator(A.Body.Moon, t, o, true, true); return { alt: A.Horizon(t, o, eq.ra, eq.dec, 'normal').altitude, ilum: A.Illumination(A.Body.Moon, t).phase_fraction }; })() }; };
    return { per: f('2026-08-12'), gem: f('2026-12-13') };
  });
  ok(otras.per.claves.some(c => c.startsWith('via:')) && otras.per.lluvia && otras.per.lluvia.id === 'PER' && Math.abs(otras.per.lluvia.alt - otras.per.lluvia.aparte) < 0.3 && otras.per.lluvia.alt >= 10 && otras.per.luna.ilum < 0.05 && /Perseidas/.test(otras.per.lluvia.que),
     'la noche de las Perseidas (12-8-2026, Luna nueva): la Via Lactea y la lluvia (radiante a ' + (otras.per.lluvia && otras.per.lluvia.alt.toFixed(0)) + '°' + (otras.per.lluvia && otras.per.lluvia.t ? ', que sube a las ' + horaCan(otras.per.lluvia.t) : '') + ') estan entre las paradas', JSON.stringify(otras.per));
  ok(otras.gem.lluvia && otras.gem.lluvia.id === 'GEM' && Math.abs(otras.gem.lluvia.alt - otras.gem.lluvia.aparte) < 0.3 && otras.gem.lluvia.alt >= 10,
     'la de las Geminidas (13-12-2026): la lluvia esta, con el radiante recalculado aparte', JSON.stringify(otras.gem));
  /* ── el sistema solar ── */
  const FECHAS = ['2026-10-21T20:30:00Z', '2027-06-01T00:00:00Z', '2031-01-01T00:00:00Z', '2020-03-15T00:00:00Z'];
  const sis = await p.evaluate((FECHAS) => FECHAS.map(f => { const s = TG_CIELO.sistema(new Date(f)); const o = {}; Object.keys(s.cuerpos).forEach(k => { o[k] = { lon: s.cuerpos[k].lon, r: s.cuerpos[k].r, z: s.cuerpos[k].z }; }); return { f, cuerpos: o, obs: s.obs }; }), FECHAS);
  const malS = []; let peorL = 0, peorR = 0;
  sis.forEach(x => {
    Object.keys(x.cuerpos).forEach(b => {
      const st = standish(b, new Date(x.f)), dl = Math.abs(((st.lon - x.cuerpos[b].lon + 540) % 360) - 180), dr = Math.abs(st.r / x.cuerpos[b].r - 1);
      peorL = Math.max(peorL, dl); peorR = Math.max(peorR, dr);
      if (dl > 0.2 || dr > 0.005) malS.push(b + ' ' + x.f.slice(0, 10) + ': ' + dl.toFixed(3) + '° / ' + (dr * 100).toFixed(2) + ' %');
    });
  });
  ok(!malS.length, 'las posiciones heliocentricas de los ocho planetas en cuatro fechas (2020 a 2031), contra los elementos keplerianos de la JPL calculados aqui aparte: longitud a ' + peorL.toFixed(3) + '° y distancia al ' + (peorR * 100).toFixed(2) + ' % (la propia tabla vale a menos de medio grado)', malS.slice(0, 3).join(' · '));
  /* Tenerife sobre la Tierra: hacia el Sol a mediodia solar, al contrario a medianoche (el 21-10-2026 el mediodia solar en Izaña cae hacia las 12:51 UTC: 12:00 + 66 min de longitud - 15 min de ecuacion del tiempo) */
  const ten = await p.evaluate(() => ['2026-10-21T12:51:00Z', '2026-10-22T00:51:00Z'].map(f => { const s = TG_CIELO.sistema(new Date(f)), E = s.cuerpos.Earth; return { f, hacia: -(s.obs.x * E.x + s.obs.y * E.y) / Math.hypot(s.obs.x, s.obs.y) / Math.hypot(E.x, E.y) }; }));
  ok(ten[0].hacia > 0.9 && ten[1].hacia < -0.9, 'Tenerife sobre la Tierra: mira al Sol al mediodia solar (coseno ' + ten[0].hacia.toFixed(2) + ') y al lado contrario a medianoche (' + ten[1].hacia.toFixed(2) + ')', JSON.stringify(ten));
  /* el lienzo y la hoja de Jupiter */
  const lienzo = await p.evaluate(async () => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    const A = Astronomy, S = TG_CIELO.estado, out = {};
    await TG_CIELO.ver('noche'); await espera(400);
    const h3 = [...document.querySelectorAll('#cielo-panel .cielo-tarjeta h3')].find(x => /🪐/.test(x.textContent)), t = h3 && h3.closest('.cielo-tarjeta');
    if (!t) return { sin: true };
    t.scrollIntoView(); await espera(300);
    const cv = t.querySelector('canvas.cielo-sistema'), g = cv.getContext('2d'), d = g.getImageData(0, 0, cv.width, cv.height).data;
    let claros = 0; for (let i = 0; i < d.length; i += 4) if (d[i] + d[i + 1] + d[i + 2] > 300) claros++;
    out.claros = claros; out.px = cv.width; out.dianas = (S.sis.dianas || []).length;
    const fecha = new Date(S.sis.t); out.fecha = fecha.toISOString();
    /* tocar Jupiter en la vista exterior */
    [...t.querySelectorAll('.cielo-sis-chips .cielo-chip')].find(x => x.getAttribute('data-vista') === 'ext').click(); await espera(200);
    const dInt = JSON.stringify(S.sis.dianas.map(q => [Math.round(q.x), Math.round(q.y)]));
    const dj = S.sis.dianas.find(q => q.b === 'Jupiter'), r = cv.getBoundingClientRect();
    cv.dispatchEvent(new MouseEvent('click', { clientX: r.left + dj.x, clientY: r.top + dj.y, bubbles: true })); await espera(300);
    out.sel = S.sis.sel; out.hoja = t.querySelector('.cielo-sis-hoja').innerText;
    const tm = A.MakeTime(fecha), gv = A.GeoVector(A.Body.Jupiter, tm, true), hv = A.HelioVector(A.Body.Jupiter, tm);
    out.distTierra = Math.hypot(gv.x, gv.y, gv.z); out.distSol = Math.hypot(hv.x, hv.y, hv.z); out.elong = A.AngleFromSun(A.Body.Jupiter, tm);
    out.minLuz = Math.round(out.distTierra * 499.004784 / 60);
    /* un mes mas, y el tiempo corriendo */
    const antes = S.sis.t; [...t.querySelectorAll('.cielo-sis-chips .cielo-chip')].find(x => /\+ 1/.test(x.textContent)).click(); await espera(150);
    out.unMes = [antes, S.sis.t].map(ms => new Intl.DateTimeFormat('en-CA', { timeZone: 'Atlantic/Canary' }).format(new Date(ms))); out.fechaTxt = t.querySelector('.cielo-sis-fecha').textContent;
    const bplay = () => [...t.querySelectorAll('.cielo-sis-chips .cielo-chip')].find(x => x.textContent === '▶' || x.textContent === '⏸');
    const t1 = S.sis.t; await window.__cuadros(bplay, 6); out.corrio = (S.sis.t - t1) / 864e5;
    /* y con los cuadros del navegador, que llegan cuando pueden: anda, y con «⏸» se para */
    const t2 = S.sis.t; bplay().click(); for (let i = 0; i < 300 && S.sis.t === t2; i++) await espera(50); out.anda = S.sis.t > t2;
    bplay().click(); const t3 = S.sis.t; for (let i = 0; i < 3; i++) await new Promise(r => requestAnimationFrame(r)); await espera(300); out.paro = S.sis.t === t3 && !S.sis.corre;
    const dExt = JSON.stringify(S.sis.dianas.map(q => [Math.round(q.x), Math.round(q.y)]));
    out.vistasDistintas = dInt !== dExt;
    [...t.querySelectorAll('.cielo-sis-chips .cielo-chip')].find(x => /Hoy/.test(x.textContent)).click(); await espera(150);
    out.hoy = Math.abs(S.sis.t - Date.now()) < 2000;
    return out;
  });
  const num = s => { const m = s && s.match(/(\d+(?:[.,]\d+)?)/); return m ? parseFloat(m[1].replace(',', '.')) : NaN; };
  const hojaL = (lienzo.hoja || '').split('\n');
  const lineaSol = hojaL.find(l => /del Sol$/.test(l)) || '', lineaTierra = hojaL.find(l => /de la Tierra/.test(l)) || '', lineaElong = hojaL.find(l => /nuestro cielo/.test(l)) || '';
  ok(!lienzo.sin && lienzo.claros > 200 && lienzo.dianas === 8 && lienzo.sel === 'Jupiter' && /Júpiter/.test(lienzo.hoja) && Math.abs(num(lineaSol) - lienzo.distSol) < 0.011 && Math.abs(num(lineaTierra) - lienzo.distTierra) < 0.011 && new RegExp('tarda ' + lienzo.minLuz + ' min').test(lineaTierra) && Math.abs(num(lineaElong) - lienzo.elong) < 0.51,
     'el lienzo esta pintado (' + lienzo.claros + ' pixeles claros, 8 planetas tocables); Jupiter tocado: a ' + lienzo.distSol.toFixed(2) + ' UA del Sol, ' + lienzo.distTierra.toFixed(2) + ' de la Tierra (' + lienzo.minLuz + ' min de luz), a ' + lienzo.elong.toFixed(0) + '° del Sol, lo mismo que sale aparte', (lienzo.hoja || '').slice(0, 160));
  /* el mismo dia del mes siguiente, o su ultimo dia (nota 147: hasta entonces, 30 dias) */
  const mesMas = f => { const [y, m, d] = f.split('-').map(Number); return new Date(Date.UTC(y, m, Math.min(d, new Date(Date.UTC(y, m + 1, 0)).getUTCDate()))).toISOString().slice(0, 10); };
  ok(lienzo.unMes && lienzo.unMes[1] === mesMas(lienzo.unMes[0]) && /20[2-9]\d/.test(lienzo.fechaTxt) && Math.abs(lienzo.corrio - 15) < 1e-6 && lienzo.anda && lienzo.paro && lienzo.vistasDistintas && lienzo.hoy,
     '«+ 1 mes» va del ' + lienzo.unMes.join(' al ') + ', ▶ hace correr el tiempo (' + lienzo.corrio.toFixed(0) + ' dias en 0,5 s: un mes por segundo) y para, «Hasta Neptuno» cambia la escala, «Hoy» vuelve', JSON.stringify({ unMes: lienzo.unMes, corrio: lienzo.corrio, anda: lienzo.anda, paro: lienzo.paro, vistas: lienzo.vistasDistintas, hoy: lienzo.hoy }));
  /* los nombres del sistema solar no se pisan (21-10-2026: en la vista exterior
     «Júpiter» caia encima de «Tierra» y «Saturno» de «Neptuno», y asi salia en las
     capturas de la App Store): once idiomas, dos anchos, 24 meses, las dos vistas;
     ni entre ellos, ni sobre otro planeta, el Sol o Aries, ni fuera del lienzo */
  const etq = await p.evaluate(() => {
    const choca = (a, z) => a.l < z.r && z.l < a.r && a.t < z.d && z.t < a.d;
    const antes = currentLang, S = TG_CIELO.estado, guarda = { t: S.sis.t, base: S.sis.base, vista: S.sis.vista };
    const malos = []; let lienzos = 0, nombres = 0;
    for (const L of SUPPORTED_LANGS) {
      setLang(L);
      for (const ancho of [300, 360]) {
        const cv = document.createElement('canvas'); cv.style.width = ancho + 'px'; document.body.appendChild(cv);
        for (let m = 0; m < 24; m++) for (const vista of ['int', 'ext']) {
          const f = new Date(Date.UTC(2026, m, 13, 20)), x = TG_CIELO.lienzoSistema(cv, f, vista), e = x.etiquetas;
          lienzos++; nombres += e.length;
          const donde = L + ' ' + ancho + ' ' + f.toISOString().slice(0, 7) + ' ' + vista + ' ';
          for (let i = 0; i < e.length; i++) {
            if (e[i].l < 0 || e[i].r > x.lado || e[i].t < 0 || e[i].d > x.lado) malos.push(donde + e[i].b + ' fuera');
            for (let j = i + 1; j < e.length; j++) if (choca(e[i], e[j])) malos.push(donde + e[i].b + '/' + e[j].b);
            for (const o of x.obstaculos) if (o.b !== e[i].b && choca(e[i], o)) malos.push(donde + e[i].b + ' sobre ' + (o.b || 'el Sol o Aries'));
          }
        }
        cv.remove();
      }
    }
    setLang(antes); S.sis.t = guarda.t; S.sis.base = guarda.base; S.sis.vista = guarda.vista;
    return { lienzos, nombres, malos };
  });
  ok(etq.lienzos === 1056 && etq.nombres > 4000 && !etq.malos.length, 'los nombres del sistema solar no se pisan: ' + etq.nombres + ' en ' + etq.lienzos + ' lienzos (once idiomas, 300 y 360 px, 24 meses, las dos vistas), ni entre ellos ni sobre otro planeta, el Sol o Aries', etq.malos.slice(0, 6).join(' · '));
  /* ── la luz roja completa: ya de noche (tres horas despues), con el panel recien abierto ── */
  await p.clock.setFixedTime(new Date(T0.getTime() + 3 * 3600000));
  const rojo = await p.evaluate(async () => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    const out = {}, meta = document.querySelector('meta[name="theme-color"]');
    out.temaAntes = meta.getAttribute('content');
    TG_CIELO.estado._pistaDada = false; TG_CIELO.cerrar(); TG_CIELO.abrir(); await espera(500);
    const s = Astronomy.Equator(Astronomy.Body.Sun, Astronomy.MakeTime(new Date()), new Astronomy.Observer(28.2987, -16.5106, 2390), true, true);
    out.sol = Astronomy.Horizon(Astronomy.MakeTime(new Date()), new Astronomy.Observer(28.2987, -16.5106, 2390), s.ra, s.dec, 'normal').altitude;
    const barra = document.getElementById('cielo-pista'); out.pista = barra ? barra.innerText : null;
    if (barra) { barra.querySelectorAll('button')[0].click(); await espera(200); }
    out.clase = document.documentElement.classList.contains('cielo-rojo'); out.tema = meta.getAttribute('content');
    const sl = document.getElementById('cielo-brillo'); out.slider = sl ? !sl.hidden : null;
    if (sl) { sl.value = '0.5'; sl.dispatchEvent(new Event('input')); await espera(50); }
    out.variable = getComputedStyle(document.documentElement).getPropertyValue('--cielo-brillo').trim();
    out.filtro = getComputedStyle(document.getElementById('cielo-panel')).filter;
    out.guardado = localStorage.getItem('tgo_cielo_brillo'); out.pistaGuardada = localStorage.getItem('tgo_cielo_rojo_pista'); out.rojoGuardado = localStorage.getItem('tgo_cielo_rojo');
    TG_CIELO.vista({ sinGuia: true }); await espera(300);
    const vb = document.querySelector('#cielo-vista .cv-brillo'); out.vistaSlider = vb ? !vb.hidden : null; out.vistaValor = vb && vb.value;
    TG_CIELO.cerrarVista(); await espera(100);
    TG_CIELO.cerrar(); await espera(100); out.temaCerrado = meta.getAttribute('content'); out.claseCerrado = document.documentElement.classList.contains('cielo-rojo');
    TG_CIELO.abrir(); await espera(300); out.temaAbierto = meta.getAttribute('content'); out.pista2 = !!document.getElementById('cielo-pista');
    TG_CIELO.rojo(false); await espera(50); out.sliderFuera = document.getElementById('cielo-brillo').hidden; out.temaApagado = meta.getAttribute('content');
    return out;
  });
  ok(rojo.sol < -6 && rojo.pista && /Es de noche/.test(rojo.pista) && rojo.clase && rojo.tema === '#2a0000' && rojo.slider === true && rojo.variable === '0.5' && /brightness\(0\.5\)/.test(rojo.filtro) && rojo.guardado === '0.5' && rojo.pistaGuardada === '1' && rojo.rojoGuardado === '1',
     'de noche (Sol a ' + rojo.sol.toFixed(0) + '°) y con la luz blanca sale la pista; «Activar» pone la pantalla en rojo, la barra del sistema en rojo oscuro, el regulador a la vista, y el brillo (0,5) se aplica y se guarda', JSON.stringify(rojo));
  ok(rojo.vistaSlider === true && rojo.vistaValor === '0.5' && rojo.claseCerrado === false && rojo.temaCerrado === rojo.temaAntes && rojo.temaAbierto === '#2a0000' && rojo.pista2 === false && rojo.sliderFuera === true && rojo.temaApagado === rojo.temaAntes,
     'el regulador esta tambien en «Apunte al cielo»; al cerrar el panel vuelve el color de la barra y al abrirlo la pista ya no sale; al apagar la luz roja, regulador fuera y barra devuelta', JSON.stringify(rojo));
  /* de dia no hay pista */
  await p.clock.setFixedTime(new Date(T0.getTime() - 6 * 3600000));
  const dia = await p.evaluate(async () => { const espera = ms => new Promise(r => setTimeout(r, ms)); try { localStorage.removeItem('tgo_cielo_rojo_pista'); } catch (e) {} TG_CIELO.estado._pistaDada = false; TG_CIELO.cerrar(); TG_CIELO.abrir(); await espera(400); const s = Astronomy.Equator(Astronomy.Body.Sun, Astronomy.MakeTime(new Date()), new Astronomy.Observer(28.2987, -16.5106, 2390), true, true); return { pista: !!document.getElementById('cielo-pista'), sol: Astronomy.Horizon(Astronomy.MakeTime(new Date()), new Astronomy.Observer(28.2987, -16.5106, 2390), s.ra, s.dec, 'normal').altitude }; });
  ok(dia.pista === false && dia.sol > -6, 'de dia (Sol a ' + dia.sol.toFixed(0) + '°) la pista no sale', JSON.stringify(dia));
  await p.clock.setFixedTime(T0);
  /* ── sin red ── */
  await ctx.setOffline(true);
  const red = await p.evaluate(async () => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    await espera(300); await TG_CIELO.ver('noche'); await espera(300);
    const chip = document.querySelector('#cielo-cuerpo .cielo-sinred');
    /* la app dice «Comprobando lo guardado…» hasta que lo sabe: se espera a que lo sepa (28 de diciembre: con la maquina muy cargada, 0,8 s no bastaban) */
    await TG_CIELO.ver('donde'); let off = null;
    for (let i = 0; i < 150; i++) { await espera(100); off = document.querySelector('#cielo-cuerpo .cielo-offline'); if (off && !/Comprobando/.test(off.innerText)) break; }
    return { onLine: navigator.onLine, chip: chip ? chip.innerText : null, offline: off ? off.innerText : null, offlineNo: !!(off && off.classList.contains('cielo-offline-no')), listo: await TG_CIELO.cacheListo() };
  });
  await ctx.setOffline(false);
  const chipFuera = await p.evaluate(async () => { const espera = ms => new Promise(r => setTimeout(r, ms)); await espera(300); await TG_CIELO.ver('noche'); await espera(300); return !document.querySelector('#cielo-cuerpo .cielo-sinred'); });
  const fElem = new Intl.DateTimeFormat('es-ES', { timeZone: 'Atlantic/Canary', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(epocaMax));
  ok(red.onLine === false && red.chip && /Sin conexión/.test(red.chip) && red.chip.includes(fElem) && /nubes y Wikipedia/.test(red.chip) && chipFuera,
     'sin conexion, «Esta noche» dice que el cielo se calcula igual, que faltan las nubes y Wikipedia y de cuando son los elementos (' + fElem + '); con conexion, el aviso se va', JSON.stringify(red).slice(0, 200));
  ok(red.listo === false && red.offlineNo && /Aún no está guardado/.test(red.offline || ''), 'sin service worker (como en esta prueba), «Antes de subir al Teide» dice que aun no esta guardado; con el, la parte 8 comprueba que diga «guardado»', JSON.stringify({ listo: red.listo, texto: red.offline }));
  /* ── los once idiomas ── */
  const idiomas = await p.evaluate(async (IDI) => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    const S = TG_CIELO.estado, out = {}; S.sis.sel = 'Jupiter';
    for (const L of IDI) {
      setLang(L); await espera(50);
      await TG_CIELO.ver('noche'); await espera(200);
      const q = e => { const h = [...document.querySelectorAll('#cielo-panel .cielo-tarjeta h3')].find(x => e.test(x.textContent)); return h ? h.closest('.cielo-tarjeta').innerText : ''; };
      await espera(100);
      const guia = q(/🌠/), sistema = q(/🪐/);
      await TG_CIELO.ver('donde'); await espera(300);
      const donde = q(/📶/);
      out[L] = { guia, sistema, donde };
    }
    setLang('es');
    return out;
  }, IDI);
  const malIdi = [];
  for (const L of IDI) {
    const t = idiomas[L], todo = [t.guia, t.sistema, t.donde].join('\n');
    if (!t.guia || !t.sistema || !t.donde) malIdi.push(L + ': falta una tarjeta');
    if (/undefined|NaN|\{[a-z]+\}|\[object/.test(todo)) malIdi.push(L + ': texto roto');
    const rep = todo.match(/\b([^\s\d]{3,} [^\s\d]{3,}) \1\b/u); if (rep) malIdi.push(L + ': «' + rep[0] + '» repetido');
    if (IDI.indexOf(L) && t.guia === idiomas[IDI[0]].guia) malIdi.push(L + ': la guia sale igual que en ' + IDI[0]);
    if (!/Astronomy Engine/.test(t.sistema)) malIdi.push(L + ': el sistema solar no dice de donde sale');
    if (!/\d/.test(t.sistema)) malIdi.push(L + ': la hoja de Jupiter sin cifras');
  }
  ok(!malIdi.length, 'en los ' + IDI.length + ' idiomas: la noche guiada, el sistema solar (con la hoja de Jupiter) y «Antes de subir al Teide» sin texto roto, sin palabras repetidas y cada uno en su idioma', malIdi.slice(0, 4).join(' · '));
  ok(!err.filter(e => !/Failed to fetch|NetworkError|ERR_/i.test(e)).length, 'sin errores de pagina', err.slice(0, 3).join(' · '));
  await ctx.close();
}

/* ── 13. las curiosidades, en la pantalla ────────────────────────────── */
async function quintoBloque(b) {
  titulo('13. las curiosidades y la ficha del planeta, en la pantalla');
  const { ctx, p, err } = await abrirApp(b, 390, 844, null, false, { isMobile: true, hasTouch: true });
  const T0 = new Date(Date.UTC(2026, 9, 22, 20, 0, 0));          // 22-10-2026, 20:00 UTC: Luna gibosa creciente, de noche en Izaña
  await p.clock.setFixedTime(T0);
  const r = await p.evaluate(async () => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar(); setLang('es'); TG_CIELO.estado.fecha = null; TG_CIELO.abrir(); await TG_CIELO.satelites().catch(() => {});
    const A = Astronomy, D = TG_CIELO.estado.datos, out = {}, ahora = new Date();
    const ficha = sel => TG_CIELO.ficha(sel, ahora);
    const txt = e => e ? e.innerText : '';
    const canopus = D.estrellas.find(e => e.h === 30438), polar = D.estrellas.find(e => e.h === 11767), omega = D.objetos.find(o => o.C === 80);
    /* Jupiter: la hoja de la NASA y la curiosidad */
    const fj = ficha({ planeta: 'Jupiter' });
    out.jupiter = { hoja: txt(fj.querySelector('.cielo-ficha-pl')), li: fj.querySelectorAll('.cielo-ficha-pl li').length, curio: txt(fj.querySelector('.cielo-curio')), fuentes: [...fj.querySelectorAll('.cielo-fuente button')].map(x => x.textContent) };
    /* la Luna: perigeo y apogeo, y la distancia del motor en esas fechas y un dia antes y despues */
    const fl = ficha({ planeta: 'Moon' });
    const ap = A.SearchLunarApsis(A.MakeTime(ahora)), ap2 = A.NextLunarApsis(ap);
    const dist = t => { const v = A.GeoVector(A.Body.Moon, t, true); return Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z) * A.KM_PER_AU; };
    out.luna = { texto: txt(fl), curio: txt(fl.querySelector('.cielo-curio')),
      apsides: [ap, ap2].map(a => ({ kind: a.kind, km: a.dist_km, d: dist(a.time), antes: dist(a.time.AddDays(-1)), despues: dist(a.time.AddDays(1)), dias: a.time.ut - A.MakeTime(ahora).ut })) };
    out.sol = txt(ficha({ planeta: 'Sun' }).querySelector('.cielo-curio'));
    out.venus = txt(ficha({ planeta: 'Venus' }).querySelector('.cielo-curio'));
    out.canopus = { curio: txt(ficha({ k: 'est', rec: canopus }).querySelector('.cielo-curio')), dec: canopus.dec, alt: canopus.alt };
    out.polar = { curio: txt(ficha({ k: 'est', rec: polar }).querySelector('.cielo-curio')), lat: D.obs.lat };
    out.omega = { curio: txt(ficha({ k: 'obj', rec: omega }).querySelector('.cielo-curio')), dec: omega.dec, alt: omega.alt };
    out.betelgeuse = !!ficha({ k: 'est', rec: D.estrellas.find(e => e.h === 27989) }).querySelector('.cielo-curio');
    out.sat = {}; ['iss', 'tiangong', 'hubble'].forEach(k => { const f = ficha({ sat: k }); out.sat[k] = { curio: txt(f.querySelector('.cielo-curio')), fuentes: [...f.querySelectorAll('.cielo-fuente button')].map(x => x.textContent) }; });
    /* las lluvias */
    out.lluvias = D.lluvias.map(l => ({ id: l.id, v: l.v, padre: TG_CIELO.lluviaPadre(l.id), curio: TG_CIELO.curiosidadLluvia(l.id).txt, fuentes: TG_CIELO.curiosidadLluvia(l.id).fuentes.map(x => x[0]) }));
    /* el calendario: plegadas, se abren, con su fuente */
    TG_CIELO.estado.cal = 'lluvia'; await TG_CIELO.ver('calendario', '2026-10-22'); await espera(300);
    const bts = [...document.querySelectorAll('#cielo-panel .cielo-curio-cab button')];
    out.cal = { filas: document.querySelectorAll('#cielo-panel .cielo-item').length, botones: bts.length, cerradas: document.querySelectorAll('#cielo-panel .cielo-curio-cuerpo[hidden]').length };
    bts.forEach(x => x.click()); await espera(100);
    out.cal.abiertas = document.querySelectorAll('#cielo-panel .cielo-curio-cuerpo:not([hidden])').length;
    out.cal.fuentes = document.querySelectorAll('#cielo-panel .cielo-fuente button').length;
    out.cal.padres = [...document.querySelectorAll('#cielo-panel .cielo-item-sub')].filter(x => /restos del/.test(x.textContent)).length;
    /* el panel se repinta solo (satelites, fecha): las abiertas siguen abiertas */
    await TG_CIELO.ver('calendario', '2026-10-22'); await espera(300);
    out.cal.trasPintar = document.querySelectorAll('#cielo-panel .cielo-curio-cuerpo:not([hidden])').length;
    document.querySelectorAll('#cielo-panel .cielo-curio-cab button').forEach(x => x.click()); await espera(100);
    out.cal.cerradasOtraVez = document.querySelectorAll('#cielo-panel .cielo-curio-cuerpo[hidden]').length;
    /* la luz zodiacal: en su temporada y no fuera; la Luna recalculada aparte */
    const o = new A.Observer(D.obs.lat, D.obs.lon, D.obs.h);
    const lunaMolesta = (f, tarde) => {
      const n = TG_CIELO.noche(f), t = tarde ? n.oscuro.AddDays(0.75 / 24) : n.claro.AddDays(-0.75 / 24);
      const eq = A.Equator(A.Body.Moon, t, o, true, true), h = A.Horizon(t, o, eq.ra, eq.dec, 'normal');
      return h.altitude > 0 && A.Illumination(A.Body.Moon, t).phase_fraction > 0.25;
    };
    out.zod = {};
    for (const [f, tarde] of [['2027-02-20', true], ['2027-03-10', true], ['2027-09-20', false], ['2027-10-15', false], ['2026-10-22', false]]) {
      const z = TG_CIELO.zodiacal(f); out.zod[f] = { txt: txt(z), molesta: lunaMolesta(f, tarde) };
    }
    out.zodFuera = ['2027-01-20', '2027-04-05', '2027-06-20', '2027-08-15', '2027-11-20', '2026-12-13'].map(f => f + ':' + (TG_CIELO.zodiacal(f) ? 'si' : 'no'));
    /* la sombra del Teide con la hora de la puesta del dia */
    const n22 = TG_CIELO.noche('2026-10-22');
    const hh = new Intl.DateTimeFormat('es-ES', { timeZone: 'Atlantic/Canary', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(n22.ocaso.date);
    out.sombra = { txt: txt(TG_CIELO.sombra('2026-10-22')), ocaso: hh };
    /* la tarjeta «Para fotos» de una noche de febrero: zodiacal y sombra dentro */
    await TG_CIELO.ver('noche', '2027-02-20'); await espera(300);
    const hf = [...document.querySelectorAll('#cielo-panel .cielo-tarjeta h3')].find(x => /📷/.test(x.textContent));
    out.fotos = hf ? hf.closest('.cielo-tarjeta').querySelectorAll('.cielo-curio').length : -1;
    /* el sistema solar: la hoja de la Tierra (que no tiene ficha) y la de Jupiter con su curiosidad plegada */
    TG_CIELO.estado.sis.vista = 'ext'; TG_CIELO.estado.sis.sel = 'Earth'; await TG_CIELO.ver('noche', '2026-10-22'); await espera(400);
    const hojaT = document.querySelector('#cielo-panel .cielo-sis-hoja');
    out.sistema = { tierra: hojaT ? (hojaT.querySelector('.cielo-curio-txt') || {}).textContent || '' : null, plegada: hojaT ? !!hojaT.querySelector('.cielo-curio-cuerpo[hidden]') : null };
    TG_CIELO.estado.sis.sel = 'Jupiter'; await TG_CIELO.ver('noche', '2026-10-22'); await espera(400);
    const hojaJ = document.querySelector('#cielo-panel .cielo-sis-hoja');
    out.sistema.jupiter = hojaJ ? (hojaJ.querySelector('.cielo-curio-txt') || {}).textContent || '' : null;
    TG_CIELO.estado.sis.sel = null;
    /* el catalogo: Canopus con su curiosidad dentro del detalle */
    await TG_CIELO.ver('catalogo', '2026-10-22'); await espera(300);
    const bus = document.querySelector('#cielo-panel input[type="search"], #cielo-panel .cielo-busca input, #cielo-panel input');
    if (bus) { bus.value = 'Canop'; bus.dispatchEvent(new Event('input', { bubbles: true })); await espera(300); }
    const it = [...document.querySelectorAll('#cielo-panel .cielo-item')].find(x => /Canop/.test(x.textContent));
    out.catalogo = it ? { curio: txt(it.querySelector('.cielo-curio')), oculta: !it.classList.contains('abierto') } : null;
    return out;
  });
  const J = r.jupiter;
  ok(J.li === 7 && /142\.984/.test(J.hoja) && /11,2/.test(J.hoja) && /9,9 h/.test(J.hoja) && /11,9 años/.test(J.hoja) && /95/.test(J.hoja) && /−110/.test(J.hoja) && /23,1/.test(J.hoja) && /anillos/i.test(J.hoja) && /2025/.test(J.hoja),
     'la ficha de Jupiter lleva la hoja de la NASA: siete lineas (142.984 km = 11,2 Tierras, 9,9 h, 11,9 años, 95 lunas, −110 °C, 23,1 m/s², anillos) y la fecha de la tabla', J.hoja);
  ok(/11,2/.test(J.curio) && /9,9 h/.test(J.curio) && /95/.test(J.curio) && J.fuentes.some(f => /Planetary Fact Sheet/.test(f)) && J.fuentes.length >= 2, 'y la curiosidad («el mayor», «el que mas deprisa gira») con la misma fuente como enlace', J.curio + ' | ' + J.fuentes.join(', '));
  const L = r.luna, apsOK = L.apsides.every(a => a.d < a.antes && a.d < a.despues ? a.kind === 0 : (a.d > a.antes && a.d > a.despues && a.kind === 1)) && L.apsides.every(a => a.dias > 0 && a.dias < 29) && L.apsides.some(a => a.kind === 0) && L.apsides.some(a => a.kind === 1);
  ok(apsOK && /perigeo/.test(L.texto) && /apogeo/.test(L.texto) && L.apsides.every(a => new RegExp(Math.round(a.km / 100) * 100 >= 1e5 ? String(Math.round(a.km / 100) * 100).replace(/(\d{3})$/, '.$1') : '').test(L.texto)),
     'la Luna: perigeo y apogeo que vienen (' + L.apsides.map(a => (a.kind ? 'apogeo ' : 'perigeo ') + Math.round(a.km) + ' km en ' + a.dias.toFixed(1) + ' d').join(', ') + '), cada uno un minimo o maximo de la distancia del motor y en la ficha con sus km', L.texto.slice(0, 200));
  ok(/27,3 días/.test(L.curio) && /3,8 cm/.test(L.curio) && /Apolo/.test(L.curio), 'y su curiosidad: la misma cara (27,3 dias), 3,8 cm al año, las huellas del Apolo', L.curio);
  ok(/109/.test(r.sol) && /332\.900/.test(r.sol) && /5500/.test(r.sol) && /16° del ecuador da una vuelta en 25,4 días/.test(r.sol) && /99 %/.test(r.sol), 'el Sol: 109 radios, 332.900 masas, 5500 °C, 25,4 dias a 16° del ecuador (el periodo de la hoja), mas del 99 % (Sun Fact Sheet)', r.sol);
  ok(/243 días/.test(r.venus) && /224,7 días/.test(r.venus) && /464 °C/.test(r.venus) && /92 bares/.test(r.venus), 'Venus: 243 dias de vuelta, 224,7 de año, 464 °C, 92 bares', r.venus);
  const lim = d => Math.round(90 - Math.abs(d)), culm = d => Math.round(90 - 28.2987 + d);
  ok(new RegExp('\\b' + lim(r.canopus.dec) + '°').test(r.canopus.curio) && new RegExp('\\b' + culm(r.canopus.dec) + '°').test(r.canopus.curio) && Math.abs(culm(r.canopus.dec) - r.canopus.alt) < 1 && /40°/.test(r.canopus.curio) && /49°/.test(r.canopus.curio),
     'Canopus (dec ' + r.canopus.dec.toFixed(1) + '°): «nunca sale al norte de los ' + lim(r.canopus.dec) + '°», culmina a ' + culm(r.canopus.dec) + '° (la altura maxima del catalogo: ' + r.canopus.alt + '°), con Madrid y Paris', r.canopus.curio);
  ok(new RegExp('\\b' + lim(r.omega.dec) + '°').test(r.omega.curio) && new RegExp('\\b' + culm(r.omega.dec) + '°').test(r.omega.curio) && Math.abs(culm(r.omega.dec) - r.omega.alt) < 1, 'Omega Centauri (objeto, dec ' + r.omega.dec.toFixed(1) + '°): lo mismo, ' + lim(r.omega.dec) + '° y ' + culm(r.omega.dec) + '°', r.omega.curio);
  ok(/\b28°/.test(r.polar.curio) && Math.round(r.polar.lat) === 28 && /es la latitud del lugar/.test(r.polar.curio) && !/navegantes/.test(r.polar.curio) && !r.betelgeuse, 'la Polar: su altura es la latitud (28°), sin lo de los navegantes, que no tiene fuente; Betelgeuse (dec +7°) no lleva curiosidad', r.polar.curio);
  const S_ = r.sat;
  ok(/8 km\/s/.test(S_.iss.curio) && /90 minutos/.test(S_.iss.curio) && /16/.test(S_.iss.curio) && /109 m/.test(S_.iss.curio) && /2000/.test(S_.iss.curio) && S_.iss.fuentes.join() === 'NASA ↗',
     'la ISS: 8 km/s, 90 minutos, 16 amaneceres, 109 m, desde 2000, fuente NASA', S_.iss.curio);
  ok(/palacio celestial/.test(S_.tiangong.curio) && /29 de abril de 2021/.test(S_.tiangong.curio) && /tres módulos/.test(S_.tiangong.curio) && /volumen presurizado es poco más de un tercio/.test(S_.tiangong.curio) && /seis meses/.test(S_.tiangong.curio) && S_.tiangong.fuentes.length === 2,
     'Tiangong: «palacio celestial», 29-4-2021, tres modulos, un tercio del volumen presurizado de la ISS, seis meses; Wikipedia y The Planetary Society', S_.tiangong.curio);
  ok(/Discovery/.test(S_.hubble.curio) && /24 de abril de 1990/.test(S_.hubble.curio) && /610 km/.test(S_.hubble.curio) && /13 m/.test(S_.hubble.curio) && /1,2 millones/.test(S_.hubble.curio) && S_.hubble.fuentes.length === 2,
     'el Hubble: Discovery, 24-4-1990, 610 km, 13 m, 1,2 millones de observaciones; dos paginas de la NASA', S_.hubble.curio);
  const malLl = r.lluvias.filter(l => !l.curio || /\{[a-z]+\}|undefined|NaN/.test(l.curio) || !l.padre || !l.fuentes.length || (l.curio.indexOf('{v}') < 0 && /km\/s/.test(l.curio) && !new RegExp('\\b' + l.v + ' km/s').test(l.curio))).map(l => l.id);
  ok(!malLl.length && r.lluvias.length === 11, 'las once lluvias: cuerpo padre, curiosidad con la velocidad del catalogo y fuente', malLl.join(', '));
  const qua = r.lluvias.find(l => l.id === 'QUA'), gem = r.lluvias.find(l => l.id === 'GEM'), per = r.lluvias.find(l => l.id === 'PER');
  const sda = r.lluvias.find(l => l.id === 'SDA');
  ok(/^Se cree que son restos del cometa 96P\/Machholz/.test(sda.padre) && /se cree/.test(sda.curio) && r.lluvias.filter(l => /^Se cree/.test(l.padre)).length === 1,
     'las Delta Acuaridas, «se cree que son restos del cometa 96P/Machholz», como su curiosidad (la NASA lo da como sospechado); las otras diez, sin el «se cree»', sda.padre);
  ok(/asteroide 2003 EH1/.test(qua.padre) && /asteroide \(3200\) Phaethon/.test(gem.padre) && /cometa 109P\/Swift-Tuttle/.test(per.padre) && /San Lorenzo/.test(per.curio) && /133 años/.test(per.curio) && /59 km\/s/.test(per.curio),
     'Cuadrantidas y Geminidas «restos del asteroide», Perseidas «del cometa 109P/Swift-Tuttle», con San Lorenzo, 133 años y 59 km/s', [qua.padre, gem.padre, per.padre].join(' | '));
  ok(r.cal.filas >= 11 && r.cal.botones === r.cal.filas && r.cal.cerradas === r.cal.botones && r.cal.abiertas === r.cal.botones && r.cal.fuentes >= r.cal.botones && r.cal.padres === r.cal.filas,
     'el calendario de lluvias: ' + r.cal.filas + ' filas, cada una con el cuerpo padre y «¿Sabias que...?» plegado, que se abre y enseña su fuente', JSON.stringify(r.cal));
  ok(r.cal.trasPintar === r.cal.botones && r.cal.cerradasOtraVez === r.cal.botones, 'las abiertas siguen abiertas cuando el panel se vuelve a pintar, y se cierran al tocar otra vez', JSON.stringify(r.cal));
  const malZ = Object.keys(r.zod).filter(f => !r.zod[f].txt || (r.zod[f].molesta ? !/la tapa con su luz/.test(r.zod[f].txt) : !/no molesta/.test(r.zod[f].txt)));
  ok(!malZ.length && /oeste/.test(r.zod['2027-02-20'].txt) && /oeste/.test(r.zod['2027-03-10'].txt) && /este/.test(r.zod['2027-09-20'].txt) && /este/.test(r.zod['2027-10-15'].txt) && /Britannica/.test(r.zod['2027-02-20'].txt),
     'la luz zodiacal: al oeste en febrero-marzo, al este en septiembre-octubre, y si la Luna molesta coincide con la Luna recalculada aparte en las cinco noches (' + Object.keys(r.zod).map(f => f + (r.zod[f].molesta ? ' tapa' : ' libre')).join(', ') + ')', malZ.join(', '));
  ok(r.zodFuera.every(x => /:no$/.test(x)), 'y fuera de temporada (enero, abril, junio, agosto, noviembre, diciembre) no sale', r.zodFuera.join(' '));
  ok(new RegExp(r.sombra.ocaso.replace(':', '[:.]')).test(r.sombra.txt) && /triangular/.test(r.sombra.txt) && /perspectiva/.test(r.sombra.txt) && /cinturón de Venus/.test(r.sombra.txt) && /TWAN/.test(r.sombra.txt) && /APOD/.test(r.sombra.txt) && /Atmospheric Optics/.test(r.sombra.txt),
     'las sombras del atardecer: la del Teide con la puesta de sol del dia (' + r.sombra.ocaso + '), triangular por perspectiva (TWAN, APOD), y la de la Tierra con el cinturon de Venus (Atmospheric Optics)', r.sombra.txt);
  ok(r.fotos === 2, 'la tarjeta «Para fotos» del 20 de febrero lleva la luz zodiacal y la sombra', String(r.fotos));
  ok(r.catalogo && /37°/.test(r.catalogo.curio) && r.catalogo.oculta, 'en el catalogo, Canopus lleva la curiosidad dentro de su detalle (plegado hasta tocar)', JSON.stringify(r.catalogo));
  ok(r.sistema && /29,8 km\/s/.test(r.sistema.tierra) && /107\.280/.test(r.sistema.tierra) && r.sistema.plegada && /11,2/.test(r.sistema.jupiter), 'en el sistema solar, la hoja de la Tierra lleva su curiosidad (29,8 km/s, 107.280 km/h) y la de Jupiter la suya, plegadas', JSON.stringify(r.sistema));
  /* los once idiomas: las fichas de Jupiter, la Luna, el Sol, Canopus y la ISS, y una lluvia */
  const idiomas = await p.evaluate(async (IDI) => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    const D = TG_CIELO.estado.datos, out = {}, ahora = new Date(), canopus = D.estrellas.find(e => e.h === 30438);
    for (const L of IDI) {
      setLang(L); await espera(30);
      const f = sel => TG_CIELO.ficha(sel, ahora);
      const t = {};
      const fj = f({ planeta: 'Jupiter' }); t.hoja = fj.querySelector('.cielo-ficha-pl').innerText; t.jup = fj.querySelector('.cielo-curio').innerText;
      t.luna = f({ planeta: 'Moon' }).innerText; t.sol = f({ planeta: 'Sun' }).querySelector('.cielo-curio').innerText;
      t.canopus = f({ k: 'est', rec: canopus }).querySelector('.cielo-curio').innerText; t.iss = f({ sat: 'iss' }).querySelector('.cielo-curio').innerText;
      t.per = TG_CIELO.curiosidadLluvia('PER').txt + ' ' + TG_CIELO.lluviaPadre('PER'); t.zod = TG_CIELO.zodiacal('2027-02-20').innerText; t.sombra = TG_CIELO.sombra('2026-10-22').innerText;
      out[L] = t;
    }
    setLang('es');
    return out;
  }, IDI);
  const malIdi = [];
  for (const L of IDI) {
    const t = idiomas[L], todo = Object.values(t).join('\n');
    if (/undefined|NaN|\{[a-z]+\}|\[object/.test(todo)) malIdi.push(L + ': texto roto');
    if (Object.values(t).some(x => !x || x.length < 20)) malIdi.push(L + ': falta un bloque');
    const rep = todo.match(/\b([^\s\d]{3,} [^\s\d]{3,}) \1\b/u); if (rep) malIdi.push(L + ': «' + rep[0] + '» repetido');
    if (IDI.indexOf(L) && t.jup === idiomas[IDI[0]].jup) malIdi.push(L + ': Jupiter sale igual que en ' + IDI[0]);
    if (!/142[.,\s\u00a0\u202f]?984/.test(t.hoja)) malIdi.push(L + ': la hoja de Jupiter sin el diametro');
    if (!/59/.test(t.per) || !/133/.test(t.per) || !/109P/.test(t.per)) malIdi.push(L + ': las Perseidas sin 59 km/s, 133 años o 109P');
    if (!/28/.test(t.zod)) malIdi.push(L + ': la luz zodiacal sin los 28° de Tenerife');
    if (!/↗/.test(t.jup) || !/↗/.test(t.iss)) malIdi.push(L + ': sin el enlace de la fuente');
  }
  ok(!malIdi.length, 'en los ' + IDI.length + ' idiomas: la hoja y la curiosidad de Jupiter, la Luna, el Sol, Canopus, la ISS, las Perseidas, la luz zodiacal y la sombra sin texto roto ni repeticiones, cada uno en su idioma', malIdi.slice(0, 5).join(' · '));
  ok(!err.filter(e => !/Failed to fetch|NetworkError|ERR_/i.test(e)).length, 'sin errores de pagina', err.slice(0, 3).join(' · '));
  await ctx.close();
}

/* ── 14. las constelaciones, en la pantalla ─────────────────────────────── */
async function sextoBloque(b) {
  titulo('14. las 88 constelaciones, en la pantalla');
  const { ctx, p, err } = await abrirApp(b, 390, 844, null, false, { isMobile: true, hasTouch: true });
  await p.clock.setFixedTime(new Date(Date.UTC(2026, 9, 22, 20, 0, 0)));
  const r = await p.evaluate(async () => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar(); setLang('es'); TG_CIELO.estado.fecha = null; TG_CIELO.abrir();
    await TG_CIELO.curiosidades('es');
    const out = {}, ahora = new Date();
    const txt = e => e ? e.innerText : '';
    for (const ab of ['Ori', 'Hya', 'Cru', 'Cam', 'Com', 'Pup', 'UMa']) {
      const f = TG_CIELO.ficha({ con: ab }, ahora);
      out[ab] = { datos: [...f.querySelectorAll('.cielo-ficha-datos li')].map(x => x.textContent), curio: txt(f.querySelector('.cielo-curio-txt')), fuentes: [...f.querySelectorAll('.cielo-fuente button')].map(x => x.textContent) };
    }
    /* el catalogo: Orion en «constelaciones» con el detalle */
    TG_CIELO.estado.cat.tipo = 'constelaciones'; TG_CIELO.estado.cat.busca = 'Ori';
    await TG_CIELO.ver('catalogo', '2026-10-22'); await espera(300);
    const it = [...document.querySelectorAll('#cielo-panel .cielo-item')].find(x => /Ori/.test(x.textContent) && /✳️/.test(x.textContent));
    TG_CIELO.estado.cat.tipo = 'todo'; TG_CIELO.estado.cat.busca = '';
    out.catalogo = it ? { mas: txt(it.querySelector('.cielo-item-mas')), curio: txt(it.querySelector('.cielo-curio')) } : null;
    return out;
  });
  const O = r.Ori;
  ok(O.datos.some(x => /Ptolomeo/.test(x) && /siglo II/.test(x)) && O.datos.some(x => /594 grados cuadrados/.test(x) && /n\.º 26 de 88/.test(x)), 'Orion: «una de las 48 de Ptolomeo», 594 grados cuadrados, la n.º 26 de 88', O.datos.join(' | '));
  ok(O.curio.length > 60 && O.fuentes.length === 3 && /^Wikipedia ↗/.test(O.fuentes[0]) && /origen/.test(O.fuentes[1]) && /tamaño/.test(O.fuentes[2]),
     'y su curiosidad con sus tres fuentes: Wikipedia (la pagina de Orion en Star Tales no se dejo leer), y las tablas de la UAI del origen y del tamaño', O.curio + ' | ' + O.fuentes.join(', '));
  ok(['Hya', 'Cru', 'Cam', 'Com', 'Pup', 'UMa'].every(a => r[a].fuentes.length === 3 && /^Star Tales \(Ian Ridpath\) ↗/.test(r[a].fuentes[0])),
     'las otras seis, con Star Tales (Ian Ridpath) delante', ['Hya', 'Cru', 'Cam', 'Com', 'Pup', 'UMa'].map(a => a + ': ' + r[a].fuentes.join(', ')).join(' // ').slice(0, 300));
  ok(r.Hya.datos.some(x => /1303 grados/.test(x) && /n\.º 1 de 88/.test(x)) && r.Cru.datos.some(x => /68 grados/.test(x) && /n\.º 88 de 88/.test(x)), 'Hydra la n.º 1 (1303) y Crux la n.º 88 (68)', r.Hya.datos.join(' | ') + ' // ' + r.Cru.datos.join(' | '));
  ok(r.Cam.datos.some(x => /Plancius en 1613/.test(x)) && r.Com.datos.some(x => /Vopel \(1536\)/.test(x)) && r.Pup.datos.some(x => /Argo Navis/.test(x) && /1756/.test(x)) && r.UMa.datos.some(x => /Ptolomeo/.test(x)),
     'Camelopardalis (Plancius, 1613), Coma Berenices (Vopel, 1536), Puppis (Argo Navis, Lacaille 1756), la Osa Mayor (Ptolomeo)', [r.Cam.datos, r.Com.datos, r.Pup.datos].map(x => x.join(' | ')).join(' // '));
  ok(['Ori', 'Hya', 'Cru', 'Cam', 'Com', 'Pup', 'UMa'].every(a => r[a].curio && !/\{[a-z]+\}|undefined/.test(r[a].curio)), 'las siete fichas con curiosidad y sin texto roto');
  ok(r.catalogo && /Ptolomeo/.test(r.catalogo.mas) && /594/.test(r.catalogo.mas) && r.catalogo.curio.length > 60, 'en el catalogo, Orion lleva origen, tamaño y curiosidad en su detalle', JSON.stringify(r.catalogo).slice(0, 200));
  /* los once idiomas: tres constelaciones */
  const idiomas = await p.evaluate(async (IDI) => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    const out = {}, ahora = new Date();
    for (const L of IDI) {
      setLang(L); await TG_CIELO.curiosidades(L); await espera(30);
      out[L] = {};
      for (const ab of ['Ori', 'Cru', 'Lac']) { const f = TG_CIELO.ficha({ con: ab }, ahora); out[L][ab] = f.innerText; }
    }
    setLang('es');
    return out;
  }, IDI);
  const malIdi = [];
  for (const L of IDI) {
    const t = idiomas[L], todo = Object.values(t).join('\n');
    if (/undefined|NaN|\{[a-z]+\}|\[object/.test(todo)) malIdi.push(L + ': texto roto');
    const rep = todo.match(/\b([^\s\d]{3,} [^\s\d]{3,}) \1\b/u); if (rep) malIdi.push(L + ': «' + rep[0] + '» repetido');
    if (IDI.indexOf(L) && t.Ori === idiomas[IDI[0]].Ori) malIdi.push(L + ': Orion sale igual que en ' + IDI[0]);
    if (!/594/.test(t.Ori) || !/26/.test(t.Ori) || !/88/.test(t.Ori)) malIdi.push(L + ': Orion sin su tamaño');
    if (!/1690/.test(t.Lac)) malIdi.push(L + ': Lacerta sin el 1690 de Hevelius');
    if (!/↗/.test(t.Cru)) malIdi.push(L + ': Crux sin el enlace de la fuente');
  }
  ok(!malIdi.length, 'en los ' + IDI.length + ' idiomas: Orion, Crux y Lacerta con origen, tamaño y curiosidad, cada una en su idioma', malIdi.slice(0, 5).join(' · '));
  ok(!err.filter(e => !/Failed to fetch|NetworkError|ERR_/i.test(e)).length, 'sin errores de pagina', err.slice(0, 3).join(' · '));
  await ctx.close();
  /* Un fichero por idioma (22-10-2026, tarde): en una pagina nueva, que el
     panel pida solo el del idioma de quien mira; que al cambiar de idioma
     pida el nuevo; y que si un idioma no llega (aqui, el aleman con 404) la
     ficha salga sin curiosidad, no con la de otro idioma. */
  const n2 = await abrirApp(b, 390, 844, null, false, { isMobile: true, hasTouch: true });
  const pedidos = [];
  n2.p.on('request', q => { const m = q.url().match(/\/idiomas\/cielo\/([a-z]+)\.json/); if (m) pedidos.push(m[1]); });
  await n2.p.route(/\/idiomas\/cielo\/de\.json$/, r => r.fulfill({ status: 404, body: '' }));
  const r2 = await n2.p.evaluate(async () => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    setLang('fr'); await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar(); TG_CIELO.abrir();
    for (let i = 0; i < 50 && !TG_CIELO.ficha({ con: 'Ori' }, new Date()).querySelector('.cielo-curio-txt'); i++) await espera(100);
    const fr = TG_CIELO.ficha({ con: 'Ori' }, new Date());
    const out = { fr: fr.querySelector('.cielo-curio-txt') ? fr.querySelector('.cielo-curio-txt').innerText : '' };
    setLang('bg'); await espera(100);
    for (let i = 0; i < 50 && !TG_CIELO.ficha({ con: 'Ori' }, new Date()).querySelector('.cielo-curio-txt'); i++) await espera(100);
    const bg = TG_CIELO.ficha({ con: 'Ori' }, new Date());
    out.bg = bg.querySelector('.cielo-curio-txt') ? bg.querySelector('.cielo-curio-txt').innerText : '';
    setLang('de'); await TG_CIELO.curiosidades('de'); await espera(300);
    const de = TG_CIELO.ficha({ con: 'Ori' }, new Date());
    out.de = { curio: !!de.querySelector('.cielo-curio'), texto: de.innerText };
    TG_CIELO.cerrar(); setLang('es');
    return out;
  });
  const vistos = [...new Set(pedidos)];
  const esperado = l => (JSON.parse(lee('idiomas/cielo/' + l + '.json')).cieloCurConOri || '\u0000').trim();
  ok(vistos.join() === 'fr,bg,de' && r2.fr.trim() === esperado('fr') && r2.bg.trim() === esperado('bg'),
     'el panel pide solo el fichero del idioma de quien mira (frances; al pasar a bulgaro, el bulgaro): ' + vistos.join(', '), JSON.stringify({ vistos, fr: r2.fr.slice(0, 60), bg: r2.bg.slice(0, 60) }));
  ok(!r2.de.curio && /Herkunft/.test(r2.de.texto) && !/Sabías|Did you know|Le saviez|你知道/.test(r2.de.texto),
     'sin el fichero del aleman (404), la ficha de Orion sale en aleman sin curiosidad: nunca la de otro idioma', r2.de.texto.slice(0, 200));
  await n2.ctx.close();
}

/* ── 15. la noche guiada en voz alta, en la pantalla ─────────────────────
   Chromium sin cabeza no tiene voces: la pagina recibe, antes de cargar, una
   speechSynthesis falsa que apunta cada frase (texto, idioma, voz, velocidad)
   y la «dice» en unos milisegundos, con voces de los once idiomas (y dos de
   red, que no se tienen que usar), y un Wake Lock que cuenta lo que se pide
   y lo que se suelta. La noche es la de la parte 12, con los satelites. */
const VOZ_FALSA = () => {
  const reg = { dichos: [], cortes: 0, pedidos: 0, soltados: 0, modo: 'normal', ms: 120 };
  reg.todas = [
    { name: 'Google español', lang: 'es-ES', localService: false, default: false, voiceURI: 'red-es' },
    { name: 'Mónica', lang: 'es-ES', localService: true, default: true, voiceURI: 'es' },
    { name: 'Daniel', lang: 'en-GB', localService: true, voiceURI: 'en' },
    { name: 'Thomas', lang: 'fr-FR', localService: true, voiceURI: 'fr' },
    { name: 'Anna', lang: 'de-DE', localService: true, voiceURI: 'de' },
    { name: 'Alice', lang: 'it-IT', localService: true, voiceURI: 'it' },
    { name: 'Xander', lang: 'nl_NL', localService: true, voiceURI: 'nl' },          // con guion bajo, como algunos Android
    { name: 'Tingting', lang: 'zh-CN', localService: true, voiceURI: 'zh' },
    { name: 'Meijia', lang: 'zh-TW', localService: true, voiceURI: 'zht' },
    { name: 'Daria', lang: 'bg-BG', localService: true, voiceURI: 'bg' },
    { name: 'Zosia', lang: 'pl-PL', localService: true, voiceURI: 'pl' },
    { name: 'Ioana', lang: 'ro-RO', localService: true, voiceURI: 'ro' },
    { name: 'Google Nederlands', lang: 'nl-NL', localService: false, voiceURI: 'red-nl' }
  ];
  reg.voces = reg.todas.slice();
  let cola = [], actual = null;
  const S = {
    speaking: false, pending: false, paused: false,
    getVoices: () => reg.voces.slice(),
    speak(u) { reg.dichos.push({ text: u.text, lang: u.lang, voz: u.voice ? u.voice.name : null, rate: u.rate }); cola.push(u); S.pending = true; sig(); },
    cancel() {
      reg.cortes++;
      const v = [actual].concat(cola).filter(Boolean); cola = []; actual = null; S.speaking = false; S.pending = false;
      v.forEach(u => setTimeout(() => u.onerror && u.onerror({ error: 'interrupted' }), 0));
    },
    pause() {}, resume() {}, addEventListener() {}, removeEventListener() {}
  };
  function sig() {
    if (actual || !cola.length) { S.pending = cola.length > 0; return; }
    actual = cola.shift(); S.pending = cola.length > 0;
    const u = actual;
    if (reg.modo === 'mudo') return;                     // no empieza nunca
    S.speaking = true;
    if (reg.modo === 'error') { setTimeout(() => { if (actual !== u) return; actual = null; S.speaking = false; if (u.onerror) u.onerror({ error: 'synthesis-failed' }); sig(); }, 20); return; }
    setTimeout(() => { if (actual === u && u.onstart) u.onstart({}); }, 5);
    setTimeout(() => { if (actual !== u) return; actual = null; S.speaking = false; if (u.onend) u.onend({}); sig(); }, reg.ms);
  }
  Object.defineProperty(window, 'speechSynthesis', { value: S, configurable: true, writable: true });
  window.SpeechSynthesisUtterance = function (t) { this.text = t; this.lang = ''; this.voice = null; this.rate = 1; };
  const lock = { request: () => { reg.pedidos++; const sen = { released: false, release: () => { if (!sen.released) { sen.released = true; reg.soltados++; } return Promise.resolve(); } }; return Promise.resolve(sen); } };
  try { Object.defineProperty(navigator, 'wakeLock', { value: lock, configurable: true }); } catch (e) {}
  window.__voz = reg;
};
async function vozAlta(b) {
  titulo('15. la noche guiada en voz alta, en la pantalla');
  const { ctx, p, err } = await abrirApp(b, 390, 844, null, false, { isMobile: true, hasTouch: true }, VOZ_FALSA);
  const epocaMax = Math.max(...SATJSON.sat.map(x => new Date(x.epoca).getTime()));
  const e0 = new Date(epocaMax), T0 = new Date(Date.UTC(e0.getUTCFullYear(), e0.getUTCMonth(), e0.getUTCDate() + 1, 18, 0, 0));
  await p.clock.setFixedTime(T0);
  await p.evaluate(async () => { await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar(); setLang('es'); TG_CIELO.estado.fecha = null; TG_CIELO.abrir(); await TG_CIELO.satelites(); });
  /* la primera hora, de 20 en 20 minutos y de esa noche a dos mas tarde, en
     que la guia lleva un paso de satelite por venir: asi se oye tambien el
     paso. Hay noches sin ninguno; si en tres no sale, se informa. */
  const fechaCan = t => new Intl.DateTimeFormat('en-CA', { timeZone: 'Atlantic/Canary', year: 'numeric', month: '2-digit', day: '2-digit' }).format(t);
  let T1 = null;
  for (let d = 0; d <= 2 && !T1; d++) for (let k = 0; k <= 15 && !T1; k++) {
    const t = new Date(T0.getTime() + d * 864e5 + k * 20 * 60000);
    await p.clock.setFixedTime(t);
    if (await p.evaluate(f => TG_CIELO.guia(f).some(x => x.clave === 'paso'), fechaCan(t))) T1 = t;
  }
  const conPaso = !!T1; T1 = T1 || T0;
  await p.clock.setFixedTime(T1);
  await p.evaluate(async f => { await TG_CIELO.ver('noche', f); }, fechaCan(T1));
  nota('reloj de la pagina: ' + T1.toISOString() + (conPaso ? ' (desde la noche de la parte 12, la primera hora con un paso de satelite en la guia)' : ' (la noche de la parte 12: en tres noches ninguna hora con un paso de satelite en la guia)'));
  /* en la pagina: esperar, leer la tarjeta y lo que deberia decir cada parada */
  const AYUDA = () => {
    window.__a = {
      espera: ms => new Promise(r => setTimeout(r, ms)),
      hasta: async (f, ms) => { const t = performance.now(); while (!f()) { if (performance.now() - t > (ms || 8000)) return false; await new Promise(r => setTimeout(r, 25)); } return true; },
      caja: () => { const c = document.getElementById('cielo-voz'); return c ? c.innerText.replace(/\s+/g, ' ').trim() : null; },
      boton: q => document.querySelector('#cielo-voz [data-voz="' + q + '"]'),
      /* cada parada como la pinta la tarjeta: el nombre, la clase, la linea
         «hora: altura, direccion» y lo que se ve; y la hora de referencia */
      tarjeta: () => {
        const g = document.getElementById('cielo-guia');
        const ref = (g.querySelector('.cielo-p').textContent.match(/(\d\d:\d\d)/) || [])[1];
        const paradas = [...g.querySelectorAll('.cielo-parada')].map(it => {
          const subs = [...it.querySelectorAll('.cielo-item-sub')].filter(x => !x.classList.contains('cielo-parada-que')).map(x => x.textContent);
          const arriba = subs[subs.length - 1], sub = subs.length > 1 ? subs[0] : '';
          const q = it.querySelector('.cielo-parada-que');
          return { n: it.getAttribute('data-parada'), ico: it.querySelector('.cielo-item-ico').textContent, nombre: it.querySelector('.cielo-item-nom').childNodes[0].textContent,
                   sub, arriba, hora: (arriba.match(/^(\d\d:\d\d)/) || [])[1], alt: Number((arriba.match(/(\d+)°/) || [])[1]), dir: arriba.split(/, |，/).pop(), que: q ? q.textContent : '' };
        });
        return { ref, paradas, activa: [...g.querySelectorAll('.cielo-parada-activa')].map(x => x.getAttribute('data-parada')) };
      },
      /* lo que tiene que contener la frase de una parada, de lo que pinta la tarjeta */
      espero: (x, i, total, ref) => {
        const piezas = [tx('cieloGuiaParada', { i: i + 1, n: total }), x.nombre];
        if (!/🛰/u.test(x.ico) && x.sub) piezas.push(x.sub.replace(/\s*·\s*/g, currentLang.startsWith('zh') ? '，' : ', '));
        if (x.hora !== ref) piezas.push(tx('cieloVozHoraParada', { t: x.hora }));
        piezas.push(tx('cieloVozDonde', { r: x.dir, n: x.alt }));
        if (x.que) piezas.push(x.que);
        return piezas;
      },
      contiene: (t, piezas) => { let desde = 0; const faltan = []; piezas.forEach(pz => { const k = t.toLocaleLowerCase().indexOf(pz.toLocaleLowerCase().replace(/[.。]$/, ''), desde); if (k < 0) faltan.push(pz); else desde = k; }); return faltan; }
    };
  };
  await p.evaluate(AYUDA);
  /* ── una noche entera, en castellano ── */
  const r = await p.evaluate(async () => {
    const A = window.__a, V = window.__voz, out = {};
    out.antes = { caja: A.caja(), dentro: !!document.querySelector('#cielo-guia #cielo-voz'), estado: TG_CIELO.voz().estado, tg: typeof window.TG_VOZ };
    const tj = A.tarjeta(); out.tarjeta = tj;
    TG_CIELO.vozTiempos(2, 3000); V.ms = 1000;      // cada frase dura 1 s: da tiempo a mirar mientras lee
    A.boton('leer').click();
    out.alTocar = { dichos: V.dichos.length, estado: TG_CIELO.voz().estado };          // la intro sale dentro del toque
    await A.hasta(() => V.dichos.length >= 2);
    await A.espera(150);
    out.parada1 = { estado: TG_CIELO.voz(), activa: A.tarjeta().activa, caja: A.caja(), pedidos: V.pedidos, soltados: V.soltados };
    await A.hasta(() => TG_CIELO.voz().estado === 'esperando'); await A.espera(100);
    out.espera = { estado: TG_CIELO.voz(), caja: A.caja() };
    await A.hasta(() => V.dichos.length >= 3); await A.espera(100);
    const n3 = V.dichos.length, cortes = V.cortes;
    A.boton('pausa').click(); await A.espera(100);
    out.pausa = { estado: TG_CIELO.voz(), caja: A.caja(), cortes: V.cortes - cortes, pedidos: V.pedidos, soltados: V.soltados, seguir: !!A.boton('seguir') };
    await A.espera(2600);
    out.pausa.nuevas = V.dichos.length - n3;
    A.boton('seguir').click(); await A.hasta(() => V.dichos.length > n3); await A.espera(100);
    out.seguir = { igual: V.dichos[V.dichos.length - 1].text === V.dichos[n3 - 1].text, estado: TG_CIELO.voz() };
    const n4 = V.dichos.length, c4 = V.cortes;
    A.boton('siguiente').click();
    await A.hasta(() => V.dichos.length > n4, 1500);
    out.siguiente = { cortes: V.cortes - c4, i: TG_CIELO.voz().i, nuevo: V.dichos.length > n4 ? V.dichos[V.dichos.length - 1].text.slice(0, 40) : null };
    TG_CIELO.vozTiempos(1, 1500); V.ms = 40;
    await A.hasta(() => TG_CIELO.voz().estado === 'parado', 60000);
    out.fin = { estado: TG_CIELO.voz(), caja: A.caja(), activa: A.tarjeta().activa, pedidos: V.pedidos, soltados: V.soltados };
    out.dichos = V.dichos.slice();
    return out;
  });
  const P = r.tarjeta.paradas, N = P.length;
  ok(r.antes.tg === 'object' && r.antes.dentro && r.antes.estado === 'parado' && /^🔊 Leer en voz alta Lo leen las voces instaladas en el dispositivo, sin red: así puede mirar al cielo y no a la pantalla\. Tras cada parada hay 30 segundos para buscarla/.test(r.antes.caja),
     'la tarjeta «Su noche guiada» lleva el boton «Leer en voz alta» y la nota (las voces del dispositivo, sin red, 30 segundos por parada)', r.antes.caja);
  const intro = r.dichos[0] || {};
  ok(r.alTocar.dichos === 1 && intro.text === 'Noche guiada: ' + N + ' paradas, de la más fácil de ver a la más difícil. Hora de referencia: ' + r.tarjeta.ref + '. Tras cada una, una pausa para buscarla en el cielo.'
     && intro.lang === 'es-ES' && intro.voz === 'Mónica' && intro.rate === 0.95,
     'al tocar, en el acto: «Noche guiada: ' + N + ' paradas… Hora de referencia: ' + r.tarjeta.ref + '…», en es-ES con la voz del dispositivo (Mónica) y no con la de red que va antes en la lista', JSON.stringify(intro));
  /* cada parada dice lo que pone la tarjeta, en orden */
  const malP = [];
  const paradasDichas = r.dichos.slice(1).map(d => d.text).filter(t => /^Parada \d+ de \d+\./.test(t));
  const espero = await p.evaluate(({ P, N, ref }) => P.map((x, i) => window.__a.espero(x, i, N, ref)), { P, N, ref: r.tarjeta.ref });
  const orden = paradasDichas.map(t => Number(t.match(/^Parada (\d+)/)[1]));
  P.forEach((x, i) => {
    const t = paradasDichas.find(s => s.startsWith('Parada ' + (i + 1) + ' de ' + N + '.'));
    if (!t) { malP.push('falta la parada ' + (i + 1)); return; }
    const piezas = espero[i];
    let desde = 0; const faltan = [];
    piezas.forEach(pz => { const k = t.toLocaleLowerCase('es').indexOf(pz.toLocaleLowerCase('es').replace(/\.$/, ''), desde); if (k < 0) faltan.push(pz); else desde = k; });
    if (faltan.length) malP.push((i + 1) + ': falta «' + faltan.join('» «') + '» en «' + t.slice(0, 120) + '»');
    if (/[·{}]|undefined|NaN|\s{2}|\p{Extended_Pictographic}/u.test(t)) malP.push((i + 1) + ': texto roto «' + t.slice(0, 80) + '»');
    if (/🛰/u.test(x.ico) && x.sub && t.includes(x.sub)) malP.push((i + 1) + ': el paso lee su franja de horas');
  });
  ok(!malP.length && paradasDichas.length >= N && orden.slice(0, 4).join() === '1,2,2,3' && orden.includes(N) && orden.slice(3).every((k, i, a) => !i || k === a[i - 1] + 1),
     'las ' + N + ' paradas, cada una con lo que pone su tarjeta y en ese orden: «Parada k de ' + N + '», el nombre, la clase, la hora si no es la de referencia, «Mire hacia…, a … grados sobre el horizonte» con la altura y la direccion de la tarjeta, y lo que se ve',
     malP.slice(0, 3).join(' · ') + ' · orden ' + orden.join(','));
  const conHora = P.filter(x => x.hora !== r.tarjeta.ref).map(x => x.nombre);
  nota('paradas: ' + P.map(x => x.ico + ' ' + x.nombre + ' (' + x.alt + '°, ' + x.dir + (x.hora !== r.tarjeta.ref ? ', a las ' + x.hora : '') + ')').join(' · '));
  if (conPaso) ok(conHora.length >= 1 && P.some(x => /🛰/u.test(x.ico)), 'esa noche hay un paso de satelite (no lee su franja de horas: ya va en lo que se ve) y ' + conHora.length + ' parada(s) con su propia hora («Hora de esta parada: …»)', conHora.join(', '));
  else nota('sin paso de satelite en la guia: lo del paso no se oye esta vez (' + conHora.length + ' parada(s) con su propia hora)');
  ok(r.parada1.estado.estado === 'hablando' && r.parada1.estado.i === 0 && r.parada1.activa.join() === '0' && /^⏸️ Pausa ⏭️ Siguiente ⏹️ Parar 🔊 Parada 1 de /.test(r.parada1.caja) && r.parada1.pedidos === 1 && r.parada1.soltados === 0,
     'mientras lee la primera: la tarjeta la marca (y solo a ella), «Pausa · Siguiente · Parar», «🔊 Parada 1 de ' + N + '» y la pantalla encendida (Wake Lock pedido)', JSON.stringify(r.parada1));
  ok(r.espera.estado.estado === 'esperando' && /⏳ Siguiente parada en [12] s$/.test(r.espera.caja), 'entre parada y parada, la cuenta atras («Siguiente parada en 2 s»)', r.espera.caja);
  ok(r.pausa.estado.estado === 'pausa' && r.pausa.cortes >= 1 && r.pausa.nuevas === 0 && r.pausa.seguir && /⏸️ En pausa\. «Seguir» vuelve a leer esta parada\.$/.test(r.pausa.caja) && r.pausa.soltados === r.pausa.pedidos,
     '«Pausa» corta la frase, no lee nada mas en 2,6 s, ofrece «Seguir» y deja apagarse la pantalla', JSON.stringify(r.pausa));
  ok(r.seguir.igual && r.seguir.estado.estado === 'hablando', '«Seguir» vuelve a leer la misma parada', JSON.stringify(r.seguir));
  ok(r.siguiente.cortes >= 1 && r.siguiente.nuevo && r.siguiente.nuevo.startsWith('Parada ' + (r.seguir.estado.i + 2) + ' de'), '«Siguiente» corta la que lee y pasa a la otra', JSON.stringify(r.siguiente));
  const ult = r.dichos[r.dichos.length - 1] || {};
  ok(ult.text === 'Fin de la noche guiada.' && r.fin.estado.estado === 'parado' && !r.fin.activa.length && /^🔊 Leer en voz alta/.test(r.fin.caja) && r.fin.pedidos >= 2 && r.fin.soltados === r.fin.pedidos,
     'al acabar: «Fin de la noche guiada.», vuelve el boton, ninguna parada marcada y la pantalla otra vez libre (' + r.fin.pedidos + ' Wake Lock pedidos, ' + r.fin.soltados + ' soltados)', JSON.stringify({ ult: ult.text, fin: r.fin }));
  /* ── lo que la para y lo que la deja en pausa ── */
  const cortes = await p.evaluate(async () => {
    const A = window.__a, V = window.__voz, out = {};
    TG_CIELO.vozTiempos(30, 1500); V.ms = 4000;
    const empezar = async () => {
      await TG_CIELO.ver('noche'); await A.espera(150);
      if (TG_CIELO.voz().estado !== 'parado') { A.boton('parar').click(); await A.espera(50); }
      const n0 = V.dichos.length;
      A.boton('leer').click(); await A.hasta(() => TG_CIELO.voz().estado === 'hablando' && V.dichos.length > n0);
    };
    await empezar(); TG_CIELO.cerrar(); await A.espera(100);
    out.cerrar = TG_CIELO.voz().estado;
    await empezar(); const f0 = TG_CIELO.estado.fecha; TG_CIELO.cambiarFecha('2026-12-13'); await A.espera(100);
    out.fecha = TG_CIELO.voz().estado; TG_CIELO.cambiarFecha(f0);
    await empezar(); document.querySelector('#cielo-guia .cielo-parada button').click(); await A.espera(400);
    out.llevame = { estado: TG_CIELO.voz().estado, vista: !!document.getElementById('cielo-vista') }; TG_CIELO.cerrarVista(); await A.espera(200);
    await empezar(); const pes = [...document.querySelectorAll('#cielo-pestanas button')].find(x => x.getAttribute('aria-selected') !== 'true'); pes.click(); await A.espera(200);
    out.pestana = { estado: TG_CIELO.voz().estado, pestana: TG_CIELO.estado.pestana };
    await empezar();
    Object.defineProperty(document, 'hidden', { value: true, configurable: true }); Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true });
    document.dispatchEvent(new Event('visibilitychange')); await A.espera(100);
    out.oculta = TG_CIELO.voz().estado;
    delete document.hidden; delete document.visibilityState;
    await empezar(); window.TG_VOZ.parar(); await A.espera(150);
    out.otroLector = TG_CIELO.voz().estado;
    await empezar(); setLang('fr'); await A.espera(400);
    out.idioma = { estado: TG_CIELO.voz().estado, caja: A.caja() }; setLang('es'); await A.espera(300);
    TG_CIELO.vozTiempos(2, 1500); V.ms = 120;
    return out;
  });
  ok(cortes.cerrar === 'parado' && cortes.fecha === 'parado' && cortes.idioma.estado === 'parado' && /^🔊 Lecture à voix haute/.test(cortes.idioma.caja),
     'se para al cerrar el panel, al cambiar de noche y al cambiar de idioma (y el boton sale en el idioma nuevo: «Lecture à voix haute»)', JSON.stringify(cortes));
  ok(cortes.llevame.estado === 'pausa' && cortes.llevame.vista && cortes.pestana.estado === 'pausa' && cortes.pestana.pestana !== 'noche' && cortes.oculta === 'pausa' && cortes.otroLector === 'pausa',
     'y se queda en pausa con «Llévame» (abre «Apunte al cielo»), en otra pestaña, con la pagina oculta y si el lector de los lugares corta la frase', JSON.stringify(cortes));
  /* ── sin voz, voces que llegan tarde, una voz que falla ── */
  const voces = await p.evaluate(async () => {
    const A = window.__a, V = window.__voz, out = {};
    V.voces = V.todas.filter(v => !(v.voiceURI === 'nl'));                      // en neerlandes, solo la de red
    setLang('nl'); await A.espera(300); await TG_CIELO.ver('noche'); await A.espera(150);
    out.nl = { caja: A.caja(), boton: !!A.boton('leer') };
    V.voces = []; setLang('es'); await A.espera(300); await TG_CIELO.ver('noche'); await A.espera(150);
    out.vacias = { boton: !!A.boton('leer') };
    const n0 = V.dichos.length; A.boton('leer').click(); await A.hasta(() => V.dichos.length > n0);
    out.vacias.dicho = V.dichos[V.dichos.length - 1]; out.vacias.dicho = { lang: out.vacias.dicho.lang, voz: out.vacias.dicho.voz };
    A.boton('parar').click(); await A.espera(100);
    V.voces = V.todas.slice();
    V.modo = 'error'; A.boton('leer').click(); await A.hasta(() => TG_CIELO.voz().estado === 'parado'); await A.espera(100);
    out.error = { estado: TG_CIELO.voz(), caja: A.caja() };
    V.modo = 'mudo'; TG_CIELO.vozTiempos(2, 1200); A.boton('leer').click(); await A.espera(300);
    out.mudo = { antes: TG_CIELO.voz().estado };
    await A.hasta(() => TG_CIELO.voz().estado === 'parado', 4000); await A.espera(100);
    out.mudo.despues = TG_CIELO.voz(); out.mudo.caja = A.caja();
    V.modo = 'normal'; window.speechSynthesis.cancel();
    return out;
  });
  ok(!voces.nl.boton && /^🔇 Dit apparaat heeft geen stem voor deze taal\./.test(voces.nl.caja || ''), 'sin voz del dispositivo para el idioma (en neerlandes solo hay una de red): la nota de como instalarla y ningun boton', JSON.stringify(voces.nl));
  ok(voces.vacias.boton && voces.vacias.dicho.lang === 'es-ES' && voces.vacias.dicho.voz === null, 'si el navegador aun no ha dicho que voces tiene (Safari las da tarde), el boton esta y lee con el idioma puesto (es-ES)', JSON.stringify(voces.vacias));
  ok(voces.error.estado.estado === 'parado' && voces.error.estado.fallo && /⚠️ La voz del dispositivo no ha podido leer el texto\. Pruebe otra vez\./.test(voces.error.caja),
     'una voz que falla (synthesis-failed): se para y lo dice', voces.error.caja);
  ok(voces.mudo.antes === 'hablando' && voces.mudo.despues.estado === 'parado' && voces.mudo.despues.fallo && /⚠️ La voz del dispositivo no ha podido leer/.test(voces.mudo.caja),
     'una voz que no llega a empezar: a los ' + (voces.mudo.despues.vigia / 1000) + ' s se para con el mismo aviso, no se queda colgada', JSON.stringify(voces.mudo));
  /* ── los once idiomas ── */
  const LOCALE = literal(index, 'var TTS_LOCALE = {') || {};
  const VOZ_DE = { es: 'Mónica', en: 'Daniel', fr: 'Thomas', de: 'Anna', it: 'Alice', nl: 'Xander', zh: 'Tingting', zht: 'Meijia', bg: 'Daria', pl: 'Zosia', ro: 'Ioana' };
  const malI = [], resumen = [];
  for (const l of IDI) {
    const x = await p.evaluate(async (l) => {
      const A = window.__a, V = window.__voz;
      TG_CIELO.vozTiempos(1, 1500); V.ms = 60;
      setLang(l); await A.espera(300); await TG_CIELO.ver('noche'); await A.espera(150);
      const tj = A.tarjeta(), n0 = V.dichos.length;
      A.boton('leer').click();
      await A.hasta(() => V.dichos.length >= n0 + 3, 10000);
      const caja = A.caja();
      A.boton('parar').click(); await A.espera(100);
      const d = V.dichos.slice(n0, n0 + 3);
      return { tj, d, caja, espero: A.espero(tj.paradas[0], 0, tj.paradas.length, tj.ref), espero2: A.espero(tj.paradas[1], 1, tj.paradas.length, tj.ref), estado: TG_CIELO.voz().estado };
    }, l);
    const zh = l === 'zh' || l === 'zht';
    const roto = t => /[·{}|]|undefined|NaN|\s{2}|\p{Extended_Pictographic}/u.test(t) || (zh && /\. /.test(t));
    const falta = (t, piezas) => { let desde = 0; return piezas.filter(pz => { const k = t.toLocaleLowerCase().indexOf(pz.toLocaleLowerCase().replace(/[.。]$/, ''), desde); if (k < 0) return true; desde = k; return false; }); };
    if (x.d.length < 3) { malI.push(l + ': ' + x.d.length + ' frases'); continue; }
    if (x.d.some(d => d.lang !== LOCALE[l] || d.voz !== VOZ_DE[l] || d.rate !== 0.95)) malI.push(l + ': voz ' + x.d.map(d => d.lang + '/' + d.voz).join(','));
    if (x.d.some(d => roto(d.text))) malI.push(l + ': texto roto «' + x.d.find(d => roto(d.text)).text.slice(0, 80) + '»');
    if (!x.d[0].text.includes(String(x.tj.paradas.length)) || !x.d[0].text.includes(x.tj.ref)) malI.push(l + ': la intro sin ' + x.tj.paradas.length + ' paradas o sin ' + x.tj.ref + ': «' + x.d[0].text.slice(0, 80) + '»');
    const f1 = falta(x.d[1].text, x.espero), f2 = falta(x.d[2].text, x.espero2);
    if (f1.length || f2.length) malI.push(l + ': falta «' + f1.concat(f2).join('» «').slice(0, 120) + '»');
    if (zh && !x.d[1].text.includes('。')) malI.push(l + ': sin «。»');
    if (x.estado !== 'parado') malI.push(l + ': «Parar» no para');
    resumen.push(l + ' «' + x.d[1].text.slice(0, 48) + '…»');
  }
  ok(!malI.length, 'en los once idiomas: su voz (' + IDI.map(l => LOCALE[l]).join(', ') + '), la intro con las paradas y la hora, las dos primeras paradas con lo que pone su tarjeta, sin texto roto (en chino, con «。»)', malI.slice(0, 4).join(' · '));
  nota(resumen.slice(0, 4).join(' · '));
  ok(!err.length, 'sin errores de pagina', err.slice(0, 3).join(' · '));
  await ctx.close();
}

/* ── 17. la lectura linea por linea (12 de diciembre de 2026, nota 130) ─────
   Lo que salio de leer modulos/cielo.js entero, cada cosa con su caso:
     · «Comprobar la brujula» en el crepusculo. El 11-12-2026, de 18:15 a 18:45
       UTC, minuto a minuto, con los sensores simulados: lo que pide, la carta
       lo pinta (esta entre sus dianas) y, apuntando a ello, el circulo lo
       nombra. Hasta la nota 130 pedia Saturno de 18:25 a 18:35, con el Sol de
       −3 a −5 grados, y la carta no lo pintaba: el rojo que vio Code en la
       parte 10 a las 18:25 (su entrada de la 125). Y con la camara puesta.
     · La noche guiada en el crepusculo (la tarde del 11 y el amanecer del 12):
       cada parada a la que «Llevame» lleva a un punto, apuntando a ella, el
       circulo la nombra (proponia el cielo profundo con el Sol por encima de
       −10 grados, que la carta no pinta, y alguna estrella).
     · El teclado: las filas de planetas y de «Lo mejor de la noche» y el
       nombre de cada fila del catalogo se alcanzan con Tab y responden a Intro
       y a Espacio como el dedo; Intro en un boton de dentro es de ese boton.
     · La carta con «▶»: la pagina se oculta y vuelve, y la noche sigue.
     · «Apunte al cielo»: al volver, otra vez la pantalla encendida (con un Wake
       Lock de mentira, que se suelta al ocultarse, como hace el navegador).
     · El Sol como objetivo (🔍 «Sol» y la vista con el Sol): el aviso, el de la flecha (nota 135), y la ficha del
       Sol con el suyo.
     · La ficha de la Luna y la del Sol con otra noche elegida en el panel: las
       lunas que vienen, y la puesta y la salida, del instante de la ficha. */
async function lecturaL2(b) {
  titulo('17. la lectura linea por linea (nota 130): la brujula y la guia en el crepusculo, el teclado, la vuelta a la app, el Sol y las fichas');
  /* un Wake Lock de mentira: el navegador de las pruebas no da el de verdad */
  const candado = () => {
    const lista = []; window.__candados = lista;
    try {
      Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request: function (tipo) {
        const s = new EventTarget(); s.type = tipo; s.released = false;
        s.release = function () { if (!s.released) { s.released = true; s.dispatchEvent(new Event('release')); } return Promise.resolve(); };
        lista.push(s); return Promise.resolve(s);
      } } });
    } catch (e) {}
  };
  const { ctx, p, err } = await abrirApp(b, 390, 844, null, false, { permissions: ['camera', 'accelerometer', 'gyroscope', 'magnetometer'], isMobile: true, hasTouch: true }, candado);
  await p.evaluate(async () => { try { localStorage.setItem('tgo_cielo_guia', '1'); localStorage.removeItem('tgo_cielo_giro'); localStorage.setItem('tgo_cielo_rojo_pista', '1'); } catch (e) {} await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar(); setLang('es'); TG_CIELO.estado.fecha = null; TG_CIELO.abrir(); });
  /* lo que hace falta en cada prueba de la vista: abrirla, esperar a que escuche y apuntar el movil a algo */
  const VISTA = `
    window.__espera = ms => new Promise(r => setTimeout(r, ms));
    window.__abrir = async (opc) => { TG_CIELO.cerrarVista(); const VI = TG_CIELO.vista(Object.assign({ sinGuia: true }, opc || {})); await __espera(120); for (let i = 0; i < 60 && !VI.tipoEv && !VI.sinSensor; i++) await __espera(20); return VI; };
    window.__apuntar = (az, alt, ms) => { const dec = TG_CIELO.declinacion(new Date(ms)); const ev = new Event('deviceorientationabsolute'); Object.assign(ev, { alpha: (360 - ((az - dec + 360) % 360)) % 360, beta: 90 + alt, gamma: 0, absolute: true }); window.dispatchEvent(ev); };
    window.__circulo = () => ((document.querySelector('#cielo-vista .cv-nombre') || {}).innerText || '').split('\\n')[0];
  `;
  await p.evaluate(VISTA);
  /* 1. «Comprobar la brujula» en el crepusculo, sin y con la camara */
  const brujula = await p.evaluate(async () => {
    const A = Astronomy, D = TG_CIELO.estado.datos, o = new A.Observer(D.obs.lat, D.obs.lon, D.obs.h), ahoraDeVerdad = Date.now, out = { filas: [] };
    const hor = (ref, t) => { if (ref.planeta) { const eq = A.Equator(A.Body[ref.planeta], t, o, true, true); const x = A.Horizon(t, o, eq.ra, eq.dec, 'normal'); return { alt: x.altitude, az: x.azimuth }; } const x = A.Horizon(t, o, ref.est[0] / 15, ref.est[1], 'normal'); return { alt: x.altitude, az: x.azimuth }; };
    try {
      for (const camara of [false, true]) {
        for (let ms = Date.parse('2026-12-11T18:15:00Z'); ms <= Date.parse('2026-12-11T18:45:00Z'); ms += 60000) {
          Date.now = () => ms;
          const VI = await __abrir();
          __apuntar(200, 40, ms); await __espera(200);
          if (camara && !VI.V.camara) { document.querySelector('#cielo-vista [data-modo="camara"]').click(); await __espera(900); }
          const t = A.MakeTime(new Date(ms)), ref = TG_CIELO.comprobar(); await __espera(80);
          const sol = A.Horizon(t, o, A.Equator(A.Body.Sun, t, o, true, true).ra, A.Equator(A.Body.Sun, t, o, true, true).dec, 'normal').altitude;
          const fila = { t: new Date(ms).toISOString().slice(11, 16), camara: !!VI.V.camara, sol: +sol.toFixed(1), ref: null };
          if (ref) {
            const c = TG_CIELO.cosa(ref), h = hor(ref, t);
            __apuntar(h.az, h.alt, ms); await __espera(380);
            fila.ref = c.nombre;
            fila.pinta = (VI.V.dianas || []).some(d => d.sel && (ref.planeta ? d.sel.planeta === ref.planeta : d.sel.est === ref.est));
            fila.nombra = __circulo().includes(c.nombre);
          }
          out.filas.push(fila);
        }
      }
    } finally { Date.now = ahoraDeVerdad; TG_CIELO.cerrarVista(); }
    return out;
  });
  const sinCam = brujula.filas.filter(f => !f.camara), conCam = brujula.filas.filter(f => f.camara), malB = brujula.filas.filter(f => f.ref && !(f.pinta && f.nombra));
  const pideSaturno = sinCam.filter(f => f.ref === 'Saturno'), primero = pideSaturno.length ? pideSaturno[0] : null;
  ok(sinCam.length === 31 && conCam.length === 31 && conCam.every(f => f.camara) && !malB.length && sinCam.some(f => !f.ref) && sinCam.some(f => f.ref) && primero && primero.sol <= -4.5,
     '«Comprobar la brujula» el 11-12-2026 de 18:15 a 18:45 UTC, minuto a minuto, sin camara y con ella: pide solo lo que la carta pinta y el circulo nombra (' +
     sinCam.filter(f => f.ref).length + ' y ' + conCam.filter(f => f.ref).length + ' veces); antes, «no hay nada brillante»; Saturno, desde las ' + (primero ? primero.t + ' (Sol a ' + primero.sol + '°)' : '—') +
     ' (hasta la nota 130, desde las 18:25, con el Sol a −3° y sin pintarlo)', malB.slice(0, 3).map(f => f.t + (f.camara ? ' camara' : '') + ' ' + f.ref + (f.pinta ? '' : ' sin pintar') + (f.nombra ? '' : ' sin nombrar')).join(' · '));
  /* 2. la noche guiada en el crepusculo */
  const guia = await p.evaluate(async () => {
    const A = Astronomy, D = TG_CIELO.estado.datos, o = new A.Observer(D.obs.lat, D.obs.lon, D.obs.h), ahoraDeVerdad = Date.now, out = [];
    try {
      for (const [desde, hasta] of [['2026-12-11T18:38:00Z', '2026-12-11T19:08:00Z'], ['2026-12-12T06:50:00Z', '2026-12-12T07:20:00Z']]) {
        for (let ms = Date.parse(desde); ms <= Date.parse(hasta); ms += 6 * 60000) {
          Date.now = () => ms;
          /* la noche de ese instante, la del 11-12 en los dos tramos, puesta a mano: el panel la saca de la hora de verdad
             (new Date(), que este Date.now no mueve), y asi la prueba solo salia bien pasada en esa misma noche */
          const tg = TG_CIELO.instanteGuia('2026-12-11'), P = TG_CIELO.guia('2026-12-11');
          const t = A.MakeTime(new Date(ms)), eq = A.Equator(A.Body.Sun, t, o, true, true), sol = A.Horizon(t, o, eq.ra, eq.dec, 'normal').altitude;
          const fila = { t: new Date(ms).toISOString().slice(5, 16), sol: +sol.toFixed(1), ahora: Math.abs(tg.getTime() - ms) <= 60000, paradas: [] };
          for (const x of P) {
            if (x.clave === 'via' || x.clave === 'lluvia' || x.clave === 'paso') { fila.paradas.push({ clave: x.clave, nombre: x.nombre }); continue; }
            await __abrir({ objetivo: x.sel });
            __apuntar(x.h.az, x.h.alt, ms); await __espera(380);
            const circulo = __circulo();
            fila.paradas.push({ clave: x.clave, nombre: x.nombre, circulo, nombra: [x.nombre, x.des].filter(Boolean).some(n => circulo.includes(n)) });
          }
          TG_CIELO.cerrarVista();
          out.push(fila);
        }
      }
    } finally { Date.now = ahoraDeVerdad; TG_CIELO.cerrarVista(); const S = TG_CIELO.estado; S.fecha = null; S.fechaElegida = false; TG_CIELO.cerrar(); TG_CIELO.abrir(); }
    return out;
  });
  const conAhora = guia.filter(f => f.ahora), malG = [];
  conAhora.forEach(f => f.paradas.filter(x => x.nombra === false).forEach(x => malG.push(f.t + ' (Sol ' + f.sol + '°) ' + x.clave + ' ' + x.nombre + ' → «' + x.circulo + '»')));
  const objetos = conAhora.reduce((n, f) => n + f.paradas.filter(x => x.clave === 'objeto').length, 0);
  ok(conAhora.length >= 8 && !malG.length && conAhora.some(f => f.sol > -10 && f.paradas.length) && guia.some(f => f.sol < -10 && f.paradas.some(x => x.clave === 'objeto')),
     'la noche guiada en el crepusculo (11-12 de 18:38 a 19:08 y 12-12 de 06:50 a 07:20 UTC, cada 6 min; ' + conAhora.length + ' con «ahora»): cada parada de la Luna, un planeta, una estrella o lo mejor a simple vista, el circulo la nombra al apuntarla con «Llevame» (' +
     conAhora.reduce((n, f) => n + f.paradas.filter(x => x.nombra).length, 0) + '); el cielo profundo, solo con el Sol bajo −10° (' + objetos + ' paradas)', malG.slice(0, 3).join(' · '));
  /* 3. el teclado */
  await p.clock.setFixedTime(new Date('2026-12-12T21:00:00Z'));
  const teclado = await p.evaluate(async () => {
    const S = TG_CIELO.estado; S.fecha = null; S.fechaElegida = false; TG_CIELO.cerrar(); TG_CIELO.abrir(); await TG_CIELO.ver('noche'); await __espera(500);
    const tarj = h => [...document.querySelectorAll('#cielo-panel .cielo-tarjeta')].find(t => t.querySelector('h3') && t.querySelector('h3').textContent.trim() === h);
    const pl = [...document.querySelectorAll('#cielo-panel .cielo-tarjeta[data-guia="planetas"] .cielo-item')];
    const mj = [...((tarj(tx('cieloMejores')) || document.createElement('div')).querySelectorAll('.cielo-item'))];
    const out = { pl: pl.map(x => x.tabIndex + '/' + (x.getAttribute('role') || '')), mj: mj.map(x => x.tabIndex + '/' + (x.getAttribute('role') || '')) };
    const pulsa = (e, key) => e.dispatchEvent(new KeyboardEvent('keydown', { key, code: key === ' ' ? 'Space' : key, bubbles: true, cancelable: true }));
    if (pl[0]) { pl[0].focus(); out.foco = document.activeElement === pl[0]; pulsa(pl[0], 'Enter'); await __espera(400); out.intro = { pestana: S.pestana, sel: JSON.stringify(S.mapa.sel || null) }; }
    await TG_CIELO.ver('noche'); await __espera(300);
    const mj2 = [...((tarj(tx('cieloMejores')) || document.createElement('div')).querySelectorAll('.cielo-item'))];
    if (mj2[0]) { pulsa(mj2[0], ' '); await __espera(400); out.espacio = { pestana: S.pestana, sel: !!S.mapa.sel }; }
    await TG_CIELO.ver('catalogo'); await __espera(400);
    const fila = document.querySelector('#cielo-panel .cielo-item'), nm = fila && fila.querySelector('.cielo-item-nom');
    out.cat = { tab: nm && nm.tabIndex, role: nm && nm.getAttribute('role'), exp0: nm && nm.getAttribute('aria-expanded') };
    if (nm) {
      pulsa(nm, 'Enter'); await __espera(120); out.cat.intro = fila.classList.contains('abierto') && nm.getAttribute('aria-expanded') === 'true';
      const bm = fila.querySelector('.cielo-item-mas button'); out.cat.boton = !!bm;
      if (bm) { pulsa(bm, 'Enter'); await __espera(120); out.cat.botonNoCierra = fila.classList.contains('abierto'); }
      pulsa(nm, ' '); await __espera(120); out.cat.espacio = !fila.classList.contains('abierto') && nm.getAttribute('aria-expanded') === 'false';
      fila.click(); await __espera(120); out.cat.dedo = fila.classList.contains('abierto') && nm.getAttribute('aria-expanded') === 'true';
    }
    await TG_CIELO.ver('noche'); await __espera(300);
    return out;
  });
  /* y con Tab de verdad, desde el principio del panel hasta la primera fila de planetas */
  const tab = await (async () => {
    await p.evaluate(() => { const c = document.getElementById('cielo-cuerpo'); c.setAttribute('tabindex', '-1'); c.focus(); });
    for (let i = 0; i < 160; i++) {
      await p.keyboard.press('Tab');
      const r = await p.evaluate(() => { const a = document.activeElement, x = document.querySelector('#cielo-panel .cielo-tarjeta[data-guia="planetas"] .cielo-item'); return { es: !!x && a === x, fuera: !a || !a.closest || !a.closest('#cielo-panel') }; });
      if (r.es) return i + 1;
      if (r.fuera && i > 5) return null;
    }
    return null;
  })();
  ok(teclado.pl.length && teclado.pl.every(x => x === '0/button') && teclado.mj.length && teclado.mj.every(x => x === '0/button') && tab && teclado.foco &&
     teclado.intro && teclado.intro.pestana === 'mapa' && /"planeta"/.test(teclado.intro.sel) && teclado.espacio && teclado.espacio.pestana === 'mapa' && teclado.espacio.sel,
     'el teclado en «Esta noche»: las ' + teclado.pl.length + ' filas de planetas y las ' + teclado.mj.length + ' de «Lo mejor de la noche», con Tab (la primera, a ' + tab + ' pulsaciones) e Intro o Espacio, abren la carta como el dedo', JSON.stringify(teclado).slice(0, 220));
  ok(teclado.cat.tab === 0 && teclado.cat.role === 'button' && teclado.cat.exp0 === 'false' && teclado.cat.intro && teclado.cat.espacio && teclado.cat.dedo && (!teclado.cat.boton || teclado.cat.botonNoCierra),
     'y en el catalogo: el nombre de la fila, con Intro y Espacio, la abre y la cierra (aria-expanded), como el dedo en la fila; Intro en «Ver en el mapa» no la cierra', JSON.stringify(teclado.cat));
  /* 4. la carta con «▶» al volver a la app, 5. la pantalla encendida en la vista al volver */
  const vuelta = await p.evaluate(async () => {
    const oculta = si => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => si }); Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => si ? 'hidden' : 'visible' }); document.dispatchEvent(new Event('visibilitychange')); };
    const out = {}, M = TG_CIELO.estado.mapa;
    try {
      await TG_CIELO.ver('mapa'); await __espera(500);
      M.botonPlay.click(); await __espera(600);
      oculta(true); await __espera(400); const d0 = M.desfase;
      oculta(false); await __espera(700); const d1 = M.desfase; await __espera(600);
      out.mapa = { parada: d1 - d0 < 15, d1, d2: M.desfase, boton: M.botonPlay.textContent, corre: M.corre };
      M.corre = false; await TG_CIELO.ver('noche'); await __espera(200);
      const vivos = () => window.__candados.filter(s => !s.released).length, antes = window.__candados.length;   // las vistas de arriba ya pidieron las suyas
      out.vista = { antes: vivos() };
      await __abrir(); await __espera(300);
      out.vista.abierta = vivos();
      oculta(true); window.__candados.forEach(s => s.release()); await __espera(300);
      out.vista.oculta = vivos();
      oculta(false); await __espera(500);
      out.vista.vuelve = vivos(); out.vista.pedidos = window.__candados.length - antes;
      TG_CIELO.cerrarVista(); await __espera(200);
      out.vista.cerrada = vivos();
    } finally { delete document.hidden; delete document.visibilityState; }
    return out;
  });
  ok(vuelta.mapa.d2 > vuelta.mapa.d1 && vuelta.mapa.corre && vuelta.mapa.boton === '❚❚',
     'la carta con «▶»: la pagina se oculta y vuelve, y la noche sigue corriendo (de ' + Math.round(vuelta.mapa.d1) + ' a ' + Math.round(vuelta.mapa.d2) + ' min); hasta la nota 130 se quedaba quieta con «❚❚»', JSON.stringify(vuelta.mapa));
  ok(vuelta.vista.antes === 0 && vuelta.vista.abierta === 1 && vuelta.vista.oculta === 0 && vuelta.vista.vuelve === 1 && vuelta.vista.pedidos === 2 && vuelta.vista.cerrada === 0,
     '«Apunte al cielo»: la pantalla encendida al abrir; el navegador la suelta al ocultarse y al volver se pide otra; al cerrar, ninguna (con un Wake Lock de mentira)', JSON.stringify(vuelta.vista));
  /* 6. el Sol como objetivo */
  await p.clock.setFixedTime(new Date('2026-12-12T13:00:00Z'));
  const sol = await p.evaluate(async () => {
    const aviso = () => (document.querySelector('#cielo-vista .cv-aviso') || {}).textContent || '', out = {};
    await __abrir(); __apuntar(200, 40, Date.now()); await __espera(300);          // un movil con sensores: la ayuda sale al primer dato
    document.querySelector('#cielo-vista [data-modo="buscar"]').click(); await __espera(250);
    const inp = document.querySelector('#cielo-vista .cv-busqueda input'); inp.value = TG_CIELO.cosa({ planeta: 'Sun' }).nombre; inp.dispatchEvent(new Event('input')); await __espera(150);
    const item = [...document.querySelectorAll('#cielo-vista .cv-busqueda-item')].find(x => x.textContent.includes(TG_CIELO.cosa({ planeta: 'Sun' }).nombre));
    if (item) { item.click(); await __espera(250); }
    out.busqueda = aviso();
    await __abrir({ objetivo: { planeta: 'Sun' } }); await __espera(200);
    __apuntar(200, 40, Date.now()); await __espera(400);
    out.objetivo = aviso();
    TG_CIELO.cerrarVista();
    out.ficha = (TG_CIELO.ficha({ planeta: 'Sun' }, new Date()).querySelector('.cielo-ficha-datos li') || {}).textContent || '';
    /* nota 140: «Comprobar la brujula» de dia, con el Sol alto: el aviso suyo, debajo de «Ponga el Sol dentro del circulo» */
    await __abrir(); __apuntar(200, 40, Date.now()); await __espera(300);
    const ref = TG_CIELO.comprobar(); await __espera(200);
    const k = document.querySelector('#cielo-vista .cv-comprobar');
    out.comprobar = { ref: ref && ref.planeta, visible: !!k && !k.hidden, banner: k ? k.innerText : '', sol: ((k && k.querySelector('.cv-comprobar-sol')) || {}).textContent || '' };
    TG_CIELO.cerrarVista();
    return out;
  });
  /* nota 135: la flecha, con su aviso (AvisoSolFlecha: a simple vista); la ficha del Sol, con el suyo (AvisoSol) */
  const avisoSol = String((CIELO_UI.cieloAvisoSolFlecha || {}).es || '\u0000'), avisoFicha = String((CIELO_UI.cieloAvisoSol || {}).es || '\u0000');
  ok(sol.busqueda === avisoSol && sol.objetivo === avisoSol && sol.ficha === avisoFicha,
     'el Sol como objetivo, de dia: con 🔍 y abriendo la vista con el, el aviso de la flecha «' + avisoSol.slice(0, 40) + '…», y la ayuda de los sensores no lo tapa; la ficha del Sol, el suyo («' + avisoFicha.slice(0, 30) + '…»)', JSON.stringify(sol).slice(0, 300));
  const avisoBrujula = String((CIELO_UI.cieloAvisoSolBrujula || {}).es || '\u0000');
  ok(sol.comprobar.ref === 'Sun' && sol.comprobar.visible && sol.comprobar.sol === avisoBrujula && sol.comprobar.banner.includes(avisoBrujula) && !sol.comprobar.banner.includes(avisoFicha),
     'nota 140: «Comprobar la brujula» de dia, con el Sol: «' + (sol.comprobar.banner.split('\n')[0] || '') + '» y su aviso, «' + avisoBrujula + '», no el de la ficha', JSON.stringify(sol.comprobar).slice(0, 300));
  /* 7. las fichas de la Luna y del Sol con otra noche elegida */
  await p.clock.setFixedTime(new Date('2026-12-12T22:00:00Z'));
  /* nota 140: y «Comprobar la brujula» de noche, con otra referencia: sin el aviso del Sol */
  const noche140 = await p.evaluate(async () => {
    await __abrir(); __apuntar(200, 40, Date.now()); await __espera(300);
    const ref = TG_CIELO.comprobar(); await __espera(200);
    const k = document.querySelector('#cielo-vista .cv-comprobar');
    const out = { ref: ref ? TG_CIELO.cosa(ref).nombre : null, sol: !!ref && ref.planeta === 'Sun', visible: !!k && !k.hidden,
                  banner: k ? k.innerText : '', aviso: !!(k && k.querySelector('.cv-comprobar-sol')) };
    TG_CIELO.cerrarVista();
    return out;
  });
  ok(!!noche140.ref && !noche140.sol && noche140.visible && !noche140.aviso && !noche140.banner.includes(avisoBrujula),
     'nota 140: y de noche (12-12, 22:00 UTC), con ' + noche140.ref + ': «' + (noche140.banner.split('\n')[0] || '') + '», sin el aviso del Sol', JSON.stringify(noche140).slice(0, 300));
  const fichas = await p.evaluate(async () => {
    const A = Astronomy, D = TG_CIELO.estado.datos, o = new A.Observer(D.obs.lat, D.obs.lon, D.obs.h), out = {};
    const dia = d => new Intl.DateTimeFormat('es-ES', { timeZone: 'Atlantic/Canary', weekday: 'short', day: 'numeric', month: 'short' }).format(d);
    const hm = d => new Intl.DateTimeFormat('es-ES', { timeZone: 'Atlantic/Canary', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(d);
    let q = A.SearchMoonQuarter(new Date()); const fases = [];
    while (q && fases.length < 2) { if (q.quarter === 0 || q.quarter === 2) fases.push(dia(q.time.date)); q = A.NextMoonQuarter(q); }
    const ocaso = A.SearchRiseSet(A.Body.Sun, o, -1, A.MakeTime(new Date('2026-12-12T12:00:00Z')), 1), orto = A.SearchRiseSet(A.Body.Sun, o, +1, ocaso, 1);
    out.esperado = { fases, sol: [hm(ocaso.date), hm(orto.date)] };
    TG_CIELO.cambiarFecha('2026-12-28'); await __espera(200);
    const li = el => [...el.querySelectorAll('.cielo-ficha-datos li')].map(x => x.textContent);
    out.luna = li(TG_CIELO.ficha({ planeta: 'Moon' }, new Date())).filter(x => /^Luna (nueva|llena):/.test(x));
    out.sol = li(TG_CIELO.ficha({ planeta: 'Sun' }, new Date())).filter(x => /Puesta de sol/.test(x));
    TG_CIELO.estado.fecha = null; TG_CIELO.estado.fechaElegida = false; TG_CIELO.cerrar(); TG_CIELO.abrir();
    return out;
  });
  ok(fichas.luna.length === 2 && fichas.esperado.fases.every((f, i) => fichas.luna[i].endsWith(f)) && fichas.sol.length === 1 && fichas.esperado.sol.every(h => fichas.sol[0].includes(h)),
     'con el 28-12 elegido en el panel, la ficha de ahora (12-12, 22:00 UTC): la Luna, ' + fichas.luna.join(' y ') + ', y el Sol, ' + (fichas.sol[0] || '—') + ', los de su instante (hasta la nota 130, los del 28)', JSON.stringify(fichas));
  ok(!err.length, 'sin errores de pagina', err.slice(0, 3).join(' · '));
  await ctx.close();
}

/* ── 18. lo de la nota 147 (20 de diciembre de 2026) ───────────────────────
   Lo encontro una prueba a mano de la web publicada, en el Chrome de
   escritorio. Aqui, en el navegador; en nota147(), los tres primeros fallos:
     · El eclipse de Luna que corta el horizonte. La ficha y el .ics del
       31-12-2028 daban el eclipse entero, desde las 15:07 y con la totalidad
       de 16:15 a 17:28, y en Izaña la Luna sale a las 18:20: solo se ve el
       final de la fase parcial, dieciseis minutos y muy baja. El del
       17-08-2027 se exportaba hasta las 10:03, y alli la Luna se pone a las
       07:39. Ahora se exporta lo que se ve y la ficha lo dice primero, con el
       horario global aparte. Las dos horas de la Luna, contra Skyfield 1.55
       con las efemerides DE421 de la JPL y contra PyEphem 4.2.1, que dan lo
       mismo al segundo (borde de arriba, 34' de refraccion, Izaña):
       18:20:21 UTC el 31-12-2028 y 06:39:21 UTC el 17-08-2027. El final de la
       sombra del 31-12-2028, contra el IMCCE (18:36:34 UTC, parte 6). Y todos
       los eclipses de Luna hasta 2041, contra la altura de la Luna calculada
       aqui aparte cada quince segundos.
     · «Lo proximo en el calendario», hasta que acaba lo que se ve desde aqui.
     · La carta con «▶»: cada boton que la rehace (Figuras, Nombres, Cielo
       profundo, los cuatro rumbos, ◎, ⌒, «+», la pestana y el idioma) la deja
       corriendo, y al mismo paso; «❚❚», la barra de la hora, «Ahora», otra
       noche y salir de la pestana la paran.
     · Los dos buscadores: cada designacion del catalogo, con espacio, sin el,
       con guion y en minusculas, encuentra lo mismo, y nada que no empiece
       por ella («C14» no es NGC 1432 ni «C 14», NGC 147). Lo que no es una
       designacion se busca como antes. */
async function nota147(b) {
  titulo('18. lo de la nota 147: el eclipse que corta el horizonte, la carta con «▶» y los buscadores');
  const { ctx, p, err } = await abrirApp(b, 390, 844, null, false, { acceptDownloads: true });
  await p.evaluate(async () => { try { localStorage.setItem('tgo_cielo_guia', '1'); localStorage.setItem('tgo_cielo_rojo_pista', '1'); } catch (e) {} await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar(); setLang('es'); TG_CIELO.abrir(); });
  /* 1. cada eclipse de Luna hasta 2041: lo que se exporta, contra la altura de la Luna */
  const lunas = await p.evaluate(() => {
    const A = Astronomy, D = TG_CIELO.estado.datos, o = new A.Observer(D.obs.lat, D.obs.lon, D.obs.h), vistos = new Set(), out = [];
    const luna = ms => { const t = A.MakeTime(new Date(ms)), eq = A.Equator(A.Body.Moon, t, o, true, true), h = A.Horizon(t, o, eq.ra, eq.dec, 'normal');
      return { borde: h.altitude + Math.asin(1737.4 / (eq.dist * A.KM_PER_AU)) * 180 / Math.PI, centro: h.altitude }; };
    for (let y = 2026; y <= 2038; y += 2) for (const e of TG_CIELO.eventos(y + '-12-20')) {
      if (e.tipo !== 'eclipseLuna' || vistos.has(e.t.toISOString())) continue;
      vistos.add(e.t.toISOString());
      const ini = (e.u1 || e.p1).getTime(), fin = (e.u4 || e.p4).getTime();
      let pri = null, ult = null, alto = -90;
      for (let ms = ini; ms <= fin; ms += 15000) { const h = luna(ms); if (h.borde > 0) { if (pri === null) pri = ms; ult = ms; alto = Math.max(alto, h.centro); } }
      const ics = TG_CIELO.ics(e).replace(/\r\n /g, ''), de = k => (ics.match(new RegExp('^' + k + ':(.*)$', 'm')) || [, ''])[1].trim();
      const utc = s => Date.parse(s.replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/, '$1-$2-$3T$4:$5:$6Z'));
      out.push({ t: e.t.toISOString(), kind: e.kind, entero: e.entero, ini, fin, pri, ult, alto, u2: e.u2 && e.u2.getTime(), u3: e.u3 && e.u3.getTime(), u4: e.u4 && e.u4.getTime(),
                 a: utc(de('DTSTART')), z: utc(de('DTEND')), tit: de('SUMMARY').replace(/\\(.)/g, '$1'), aviso: (ics.match(/^DESCRIPTION:(Mañana.*)$/m) || [, ''])[1].replace(/\\(.)/g, '$1'),
                 desc: de('DESCRIPTION').split('\\n').map(x => x.replace(/\\(.)/g, '$1')) });
    }
    return out;
  });
  const hh = ms => new Intl.DateTimeFormat('es-ES', { timeZone: 'Atlantic/Canary', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(ms));
  const dia18 = d => lunas.find(e => e.t.startsWith(d)) || { desc: [] }, cortados = lunas.filter(e => !e.entero), enteros = lunas.filter(e => e.entero);
  const malL = lunas.filter(e => e.pri === null || Math.abs(e.a - e.pri) > 60000 || Math.abs(e.z - e.ult) > 60000 || e.a < e.ini - 1000 || e.z > e.fin + 1000 || e.entero !== (e.pri === e.ini && e.fin - e.ult < 15000));
  ok(lunas.length >= 24 && cortados.length >= 9 && !malL.length,
     'los ' + lunas.length + ' eclipses de Luna hasta 2041: el .ics va de cuando la Luna esta a la vista a cuando deja de estarlo, dentro de la sombra (o de la penumbra), a ±1 min de su altura calculada aqui aparte; ' + cortados.length + ' los corta el horizonte',
     malL.slice(0, 4).map(e => e.t.slice(0, 10) + ': ' + hh(e.a) + '–' + hh(e.z) + ' y a la vista ' + hh(e.pri) + '–' + hh(e.ult)).join(' · '));
  const e28 = dia18('2028-12-31'), e27 = dia18('2027-08-17'), seg = (a, iso) => Math.round((a - Date.parse(iso)) / 1000);
  ok(Math.abs(seg(e28.a, '2028-12-31T18:20:21Z')) <= 60 && Math.abs(seg(e28.z, '2028-12-31T18:36:34Z')) <= 60 && Math.abs(seg(e27.z, '2027-08-17T06:39:21Z')) <= 60,
     'el 31-12-2028, de la salida de la Luna (18:20:21 UTC, Skyfield y PyEphem) al final de la sombra (18:36:34, IMCCE); el 17-08-2027, hasta que se pone (06:39:21): a ' + [seg(e28.a, '2028-12-31T18:20:21Z'), seg(e28.z, '2028-12-31T18:36:34Z'), seg(e27.z, '2027-08-17T06:39:21Z')].join(', ') + ' s',
     JSON.stringify([e28.a, e28.z, e27.z].map(x => x && new Date(x).toISOString())));
  /* los de Sol, hasta 2041: ninguno lo corta el horizonte, y el .ics va de principio a fin */
  const soles = await p.evaluate(() => { const vistos = new Set(), out = [];
    for (let y = 2026; y <= 2038; y += 2) for (const e of TG_CIELO.eventos(y + '-12-20')) { if (e.tipo !== 'eclipseSol' || vistos.has(e.t.toISOString())) continue; vistos.add(e.t.toISOString());
      const ics = TG_CIELO.ics(e), de = k => ics.match(new RegExp('^' + k + ':(\\S+)', 'm'))[1], z = d => d.toISOString().replace(/[-:]|\.\d+/g, '');
      out.push({ t: e.t.toISOString().slice(0, 10), alt: [e.ini.altitude, e.fin.altitude], igual: de('DTSTART') === z(e.ini.time.date) && de('DTEND') === z(e.fin.time.date) }); }
    return out; });
  ok(soles.length >= 9 && soles.every(e => e.igual && Math.min(...e.alt) > 0), 'los ' + soles.length + ' eclipses de Sol hasta 2041 empiezan y acaban con el Sol a la vista (a ' + Math.min(...soles.map(e => Math.min(...e.alt))).toFixed(1) + '° el que menos): el .ics, de principio a fin', JSON.stringify(soles).slice(0, 400));
  const e29 = dia18('2029-12-20');
  ok(e29.entero && new Date(e29.a).toISOString().startsWith('2029-12-20T20:5') && Math.abs(seg(e29.z, '2029-12-21T00:28:54Z')) <= 5,
     'el total del 20-12-2029, que se ve entero y acaba al dia siguiente: el .ics, hasta el ' + new Date(e29.z || 0).toISOString() + ' (no cambia)', JSON.stringify([e29.entero, e29.a && new Date(e29.a).toISOString()]));
  /* lo que dice: primero lo que se ve, despues el horario global con su rotulo */
  const ui = k => String((CIELO_UI['cielo' + k] || {}).es || '\u0000'), global_ = ui('EclLunaGlobal');
  ok(e28.desc[0] === 'Visible como parcial desde Izaña: de 18:20 a 18:36' && /^La Luna, a [23]° como mucho, hacia el noreste$/.test(e28.desc[1] || '') && e28.desc[2] === ui('EclLunaSale') && e28.desc[3] === global_ &&
     e28.desc[4] === 'En la sombra: de 15:07 a 18:36' && e28.desc[5] === 'Totalidad: de 16:15 a 17:28' && e28.desc[6] === 'Hora de Canarias: 18:20' &&
     e28.tit === 'Eclipse total de Luna, visible como parcial desde Izaña' && e28.aviso === 'Mañana: ' + e28.tit,
     'el total del 31-12-2028: «' + e28.desc[0] + '», «' + e28.desc[1] + '», y aparte el horario global; el titulo y el aviso de la vispera, «' + e28.tit + '»; la hora de Canarias, la de cuando empieza', JSON.stringify([e28.tit, e28.desc]).slice(0, 420));
  ok(e27.desc[0] === 'Visible desde Izaña: de 06:23 a 07:38' && e27.desc[2] === ui('EclLunaPone') && e27.desc[3] === global_ && /^En la penumbra: de 06:23 a 10:03\./.test(e27.desc[4] || '') && e27.tit === 'Eclipse penumbral de Luna',
     'el penumbral del 17-08-2027, con la Luna poniendose: «' + e27.desc[0] + '», y aparte «' + String(e27.desc[4]).slice(0, 34) + '…»', JSON.stringify([e27.tit, e27.desc]).slice(0, 420));
  const conTotal = cortados.filter(e => e.kind === 'total' && e.a < e.u3 && e.z > e.u2), sinTotal = cortados.filter(e => e.kind === 'total' && !(e.a < e.u3 && e.z > e.u2));
  const malT = conTotal.filter(e => e.desc[0] !== 'Visible desde Izaña: de ' + hh(e.a) + ' a ' + hh(e.z) || e.desc[1] !== 'Totalidad: de ' + hh(Math.max(e.a, e.u2)) + ' a ' + hh(Math.min(e.z, e.u3)) || e.tit !== 'Eclipse total de Luna')
    .concat(sinTotal.filter(e => !/^Visible como parcial desde Izaña/.test(e.desc[0])), enteros.filter(e => e.desc.includes(global_) || e.desc.some(x => /desde Izaña/.test(x)) || !e.desc.includes(ui('EclLunaEntero'))));
  ok(conTotal.length >= 3 && sinTotal.length >= 1 && enteros.length >= 12 && !malT.length,
     'con algo de la totalidad a la vista (' + conTotal.map(e => e.t.slice(0, 10)).join(', ') + '), sus horas desde Izaña; y los ' + enteros.length + ' que se ven enteros, como antes, sin horario global', malT.slice(0, 2).map(e => e.t.slice(0, 10) + ' ' + JSON.stringify(e.desc)).join(' · ').slice(0, 420));
  /* los once idiomas: el mismo numero de lineas, con sus horas, sin castellano ni texto roto */
  const idi = await p.evaluate(L => {
    const out = {}, ev = ['2027-08-01', '2028-12-01', '2032-10-01', '2033-04-01'].map(f => TG_CIELO.eventos(f).find(e => e.tipo === 'eclipseLuna' && !e.entero));
    for (const l of L) { setLang(l); out[l] = ev.map(e => { const t = TG_CIELO.ics(e).replace(/\r\n /g, ''); return { tit: t.match(/^SUMMARY:(.*)$/m)[1].trim(), desc: t.match(/^DESCRIPTION:(.*)$/m)[1].trim().split('\\n') }; }); }
    setLang('es'); return out;
  }, IDI);
  const malI = [];
  for (const l of IDI) idi[l].forEach((x, i) => {
    const es = idi.es[i], h = s => (s.match(/\d\d:\d\d/g) || []).join();
    if (x.desc.length !== es.desc.length || x.desc.some((y, k) => !y || /undefined|NaN|\{\w+\}/.test(y) || h(y) !== h(es.desc[k]))) malI.push(l + ' ' + i + ': lineas u horas');
    if (l !== 'es' && (x.tit === es.tit || x.desc.slice(0, -1).some((y, k) => y === es.desc[k]))) malI.push(l + ' ' + i + ': en castellano');
  });
  ok(!malI.length, 'y en los ' + IDI.length + ' idiomas, las mismas lineas con las mismas horas (' + ['en', 'de', 'zh'].map(l => l + ' «' + idi[l][1].tit.replace(/\\/g, '') + '»').join(', ') + ')', malI.slice(0, 5).join(' · '));
  /* con el boton de verdad: el filtro «Eclipses», la fila y el fichero que se descarga */
  await p.clock.setFixedTime(new Date('2028-12-01T12:00:00Z'));
  await p.evaluate(async () => { TG_CIELO.estado.cal = 'eclipse'; await TG_CIELO.ver('calendario'); });
  const filaE = p.locator('#cielo-cuerpo .cielo-item', { hasText: 'Eclipse total de Luna' }).first(), ficha = (await filaE.innerText()).split('\n');
  const claras = await filaE.evaluate(f => [...f.querySelectorAll('.cielo-item-sub')].map(x => +(getComputedStyle(x).color.match(/rgba\(255, 255, 255, ([\d.]+)\)/) || [, 1])[1]));
  const [baja] = await Promise.all([p.waitForEvent('download', { timeout: 15000 }), filaE.locator('.cielo-aviso-btns button').first().click()]);
  const bajado = fs.readFileSync(await baja.path(), 'utf8');
  ok(ficha.includes('Visible como parcial desde Izaña: de 18:20 a 18:36') && ficha.indexOf(global_) > 0 && ficha.indexOf('Totalidad: de 16:15 a 17:28') > ficha.indexOf(global_) &&
     claras.length === 6 && claras.slice(0, 3).every(x => x >= 0.8) && claras.slice(3).every(x => x < 0.7) &&
     /^DTSTART:20281231T18(20|21)\d\dZ\r$/m.test(bajado) && /^DTEND:20281231T1836\d\dZ\r$/m.test(bajado) && baja.suggestedFilename() === 'cielo-tenerife-2028-12-31.ics',
     'en el calendario, filtro «Eclipses»: la ficha lo dice, lo que se ve mas claro que el horario global, y «Añadir a mi calendario» descarga ' + baja.suggestedFilename() + ' con ' + (bajado.match(/^DTSTART:\S+/m) || [''])[0] + ' y ' + (bajado.match(/^DTEND:\S+/m) || [''])[0], ficha.join(' | ').slice(0, 400) + ' ' + claras.join());
  await p.evaluate(() => { TG_CIELO.estado.cal = 'todo'; });
  /* «Lo proximo en el calendario», con el reloj de la pagina */
  const proximo = async iso => { await p.clock.setFixedTime(new Date(iso)); return p.evaluate(async () => { const S = TG_CIELO.estado; S.fecha = null; S.fechaElegida = false; TG_CIELO.cerrar(); TG_CIELO.abrir(); await TG_CIELO.ver('noche'); await new Promise(r => setTimeout(r, 120));
    const t = [...document.querySelectorAll('#cielo-cuerpo .cielo-tarjeta')].find(x => x.querySelector('h3') && x.querySelector('h3').textContent === tx('cieloProximo')); const n = t && t.querySelector('.cielo-item-nom'); return n ? n.textContent + ' ' + t.querySelector('.cielo-item-der').textContent : ''; }); };
  const px = [await proximo('2028-12-31T17:30:00Z'), await proximo('2028-12-31T18:45:00Z'), await proximo('2026-12-14T20:00:00Z'), await proximo('2026-12-15T07:00:00Z')];
  ok(/Eclipse total de Luna.*31 dic/.test(px[0]) && !/31 dic/.test(px[1]) && /Gemínidas.*14 dic/.test(px[2]) && px[3] && !/Gemínidas/.test(px[3]),
     '«Lo proximo en el calendario», hasta que acaba lo que se ve: el 31-12-2028 a las 17:30, pasado el maximo y con la Luna sin salir, el eclipse; a las 18:45, lo siguiente; y la noche del 14-12-2026, con el maximo a mediodia, las Geminidas', JSON.stringify(px));
  /* 2. la carta con «▶» */
  await p.clock.setFixedTime(new Date('2026-12-20T21:00:00Z'));
  const carta = async () => { await p.evaluate(async () => { const S = TG_CIELO.estado, M = S.mapa; if (S.pestana === 'mapa') await TG_CIELO.ver('noche'); Object.assign(M, { cenital: false, az: 180, alt: 40, fov: 105, lineas: true, nombres: true, profundo: true, sel: null, rastro: null, desfase: 0 }); await TG_CIELO.ver('mapa', '2026-12-25'); }); await p.waitForTimeout(150); };
  /* El paso se mide con los cuadros que pinta el navegador, como lo cuenta la app: cada uno vale lo que ha tardado, y 0,1 s como mucho (asi, en un movil
     lento, el cielo va mas despacio, pero no a saltos). Tienen que salir 20 minutos por segundo justos, vaya la maquina como vaya. Hasta el 28 de diciembre
     de 2026 se media con el reloj: se daba por bueno de 4 a 26, y con la maquina muy frenada salia rojo sin que la app fallara. */
  await p.evaluate(() => { const raf = window.requestAnimationFrame, c = window.__cuadro = { n: 0, s: 0, ant: null };
    window.requestAnimationFrame = f => raf(t => { if (t !== c.ant) { if (c.ant !== null) c.s += Math.min(0.1, (t - c.ant) / 1000); c.ant = t; c.n++; } f(t); }); });
  const estadoC = () => p.evaluate(() => { const M = TG_CIELO.estado.mapa, c = window.__cuadro; return { d: M.desfase, corre: M.corre, boton: M.botonPlay.isConnected ? M.botonPlay.textContent + M.botonPlay.getAttribute('aria-pressed') : '', n: c.n, s: c.s }; });
  const cuadros = async n => { const de = await p.evaluate(() => window.__cuadro.n); await p.waitForFunction(x => window.__cuadro.n >= x, de + n, { timeout: 8000 }).catch(() => {}); };   // si no corre, no los hay: lo dice la comprobacion
  const play = () => p.locator('.cielo-mapa-ctl button', { hasText: /^(▶|❚❚)$/ }).first().click();
  const fila3 = i => () => p.locator('.cielo-mapa-ctl').nth(2).locator('button').nth(i).click(), rumbo_ = az => () => p.locator('.cielo-mapa-ctl button[data-az="' + az + '"]').click(), hud = t => () => p.locator('.cielo-hud-btn', { hasText: t }).first().click();
  const pestana = i => () => p.locator('#cielo-pestanas button').nth(i).click();
  const SIGUE = [['Figuras', fila3(0)], ['Nombres', fila3(1)], ['Cielo profundo', fila3(2)], ['N', rumbo_(0)], ['E', rumbo_(90)], ['S', rumbo_(180)], ['O', rumbo_(270)], ['◎', hud('◎')], ['⌒', hud('⌒'), hud('◎')], ['«+» desde ◎', hud(/^\+$/), hud('◎')],
                 ['la pestana «Mapa»', pestana(3)], ['el idioma', () => p.evaluate(() => setLang('en'))], ['cinco seguidos', async () => { for (const f of [fila3(1), rumbo_(0), fila3(1), rumbo_(180), fila3(2)]) await f(); }]];
  const malC = [], pasos_ = [];
  for (const [n, f, antes] of SIGUE) {
    await carta(); if (antes) await antes();
    await play(); await cuadros(3);
    const a = await estadoC(); await f(); await cuadros(3);
    const x = await estadoC(); await cuadros(5); const y = await estadoC(), paso = (y.d - x.d) / (y.s - x.s);
    pasos_.push(paso);
    if (!(a.corre && y.corre && y.boton === '❚❚true' && x.d >= a.d && Math.abs(paso - 20) < 0.1)) malC.push(n + ': ' + (y.corre ? 'corre' : 'parada') + ' ' + y.boton + ', ' + paso.toFixed(1) + ' min/s');
    if (n === 'el idioma') await p.evaluate(() => setLang('es'));
  }
  ok(!malC.length, 'la carta con «▶»: ' + SIGUE.map(x => x[0]).join(', ') + ': sigue corriendo, con «❚❚» y al mismo paso (20 minutos de cielo por segundo; aqui, de ' + Math.min(...pasos_).toFixed(2) + ' a ' + Math.max(...pasos_).toFixed(2) + ')', malC.join(' · '));
  const PARA = [['❚❚', play], ['la barra de la hora', () => p.evaluate(() => { const r = TG_CIELO.estado.mapa.rango; r.value = 60; r.dispatchEvent(new Event('input')); })], ['«Ahora»', () => p.locator('.cielo-mapa-ctl').nth(0).locator('button').last().click()],
                ['otra noche (›)', () => p.locator('.cielo-fecha button').nth(1).click()], ['salir de la pestana y volver', async () => { await pestana(0)(); await pestana(3)(); }], ['cerrar el panel y abrirlo', () => p.evaluate(async () => { TG_CIELO.cerrar(); await TG_CIELO.ver('mapa'); })]];
  const malP = [];
  for (const [n, f] of PARA) {
    await carta(); await play(); await p.waitForTimeout(200); const a = await estadoC(); await f(); await p.waitForTimeout(250);
    const x = await estadoC(); await p.evaluate(() => new Promise(r => { let n = 0; const f = () => (++n > 5 ? r() : requestAnimationFrame(f)); f(); })); const y = await estadoC();   // cinco cuadros mas, y quieta
    if (!(a.corre && !y.corre && y.boton === '▶false' && Math.abs(y.d - x.d) < 0.01)) malP.push(n + ': ' + (y.corre ? 'corre' : 'parada') + ' ' + y.boton + ' ' + (y.d - x.d).toFixed(1));
  }
  ok(!malP.length, 'y la paran ' + PARA.map(x => x[0]).join(', '), malP.join(' · '));
  /* 3. los buscadores */
  const buscar = await p.evaluate(async () => {
    const S = TG_CIELO.estado; Object.assign(S.cat, { tipo: 'todo', nivel: 0, estaNoche: false, busca: '' }); await TG_CIELO.ver('catalogo');
    const inp = document.querySelector('.cielo-busca'), enCat = q => { inp.value = q; inp.dispatchEvent(new Event('input')); return [...document.querySelectorAll('#cielo-cuerpo .cielo-item-nom')].map(x => x.textContent); };
    const objs = TG_CIELO.catalogo().filter(x => x.k === 'obj'), out = { n: 0, variantes: 0, mal: [], textos: {} }, des = [];
    objs.forEach(x => x.des.split(' · ').forEach(d => des.push({ d, fila: (x.nombre || '') + (x.nombre && x.nombre !== x.des ? x.des : x.nombre ? '' : x.des) })));
    const todas = des.map(x => x.d), clave = d => d.toLowerCase().replace(/[^a-z0-9]/g, '');
    const casos = des.map(x => { const m = x.d.match(/^([A-Za-z]+) ?(\d+)$/); return Object.assign(x, { vars: m ? [m[1] + ' ' + m[2], m[1] + m[2], m[1] + '-' + m[2], (m[1] + m[2]).toLowerCase(), ' ' + m[1] + '  ' + m[2] + ' '] : null }); });
    out.n = casos.length; out.sinForma = casos.filter(x => !x.vars).map(x => x.d);
    const mira = (donde, f) => { for (const c of casos) { if (!c.vars) continue; const r = c.vars.map(f), uno = JSON.stringify(r[0]); out.variantes += r.length;
      /* lo que tiene que salir: las designaciones que empiezan por ella, ni una mas */
      const n = objs.filter(x => x.des.split(' · ').some(d => clave(d).startsWith(clave(c.d)))).length;
      if (r.some(x => JSON.stringify(x) !== uno) || r[0].length !== Math.min(n, 40) || !(n > 40 || r[0].includes(c.fila))) out.mal.push(donde + ' «' + c.d + '»: ' + r.map(x => x.length).join('/') + ' y no ' + n); } };
    mira('catalogo', enCat);
    for (const q of ['C 14', 'C14', 'Messier 42', 'messier42', 'Caldwell 14', 'Mel 111', 'Cr399', 'B 33', 'M 4', 'M4', 'NGC 19', 'NGC19', 'M 999', 'M42 · NGC 1976', 'orion', 'Orión', 'osa mayor', 'la', 'ngc', 'm', '61 cyg']) out.textos[q] = enCat(q);
    out.todo = TG_CIELO.catalogo().filter(x => !(x.k === 'con' && x.vis === 'n')).length;
    enCat('');
    TG_CIELO.vista({ sinGuia: true }); await new Promise(r => setTimeout(r, 400));
    document.querySelector('#cielo-vista [data-modo="buscar"]').click(); await new Promise(r => setTimeout(r, 150));
    const inv = document.querySelector('.cv-busqueda input'), enVista = q => { inv.value = q; inv.dispatchEvent(new Event('input')); return [...document.querySelectorAll('.cv-busqueda-item')].map(x => x.textContent.slice(x.querySelector('.cielo-item-ico').textContent.length)); };
    mira('Apunte al cielo', enVista);
    out.vista = { vacio: enVista('').length, c14: enVista('C 14'), orion: enVista('orion').length };
    TG_CIELO.cerrarVista();
    return out;
  });
  const tq = buscar.textos, solo = (q, re) => tq[q].length === 1 && re.test(tq[q][0]);
  ok(buscar.n >= 300 && !buscar.sinForma.length && !buscar.mal.length,
     'los dos buscadores: las ' + buscar.n + ' designaciones del catalogo, cada una con espacio, sin el, con guion y en minusculas (' + buscar.variantes + ' busquedas), dan lo mismo: su objeto y los que empiezan por ella, y ninguno mas', buscar.mal.slice(0, 6).join(' · ') + ' ' + buscar.sinForma.join(', '));
  ok(solo('C 14', /C14$/) && solo('C14', /C14$/) && solo('Messier 42', /M42 · NGC 1976$/) && solo('messier42', /M42 · NGC 1976$/) && solo('Caldwell 14', /C14$/) && solo('Mel 111', /Melotte 111$/) && solo('Cr399', /Collinder 399$/) && solo('B 33', /Barnard 33$/) &&
     tq['M 4'].length === 11 && String(tq['M 4']) === String(tq.M4) && tq['NGC 19'].length > 3 && String(tq['NGC 19']) === String(tq.NGC19) && !tq['M 999'].length && buscar.vista.c14.length === 1 && /C14$/.test(buscar.vista.c14[0]),
     '«C 14» es el Doble Cumulo y no NGC 147; «Messier 42», «Caldwell 14», «Mel 111», «Cr399» y «B 33», tambien; «M 4», como «M4», las once que empiezan asi; «M 999», nada', JSON.stringify(Object.fromEntries(Object.entries(tq).map(([k, v]) => [k, v.length]))));
  ok(solo('M42 · NGC 1976', /M42 · NGC 1976$/) && tq.orion.length > 10 && String(tq.orion) === String(tq['Orión']) && tq['osa mayor'].length > 10 && tq.la.length > 40 && tq.ngc.length > 150 && tq.m.length > 100 && tq['61 cyg'].length === 1 && buscar.vista.vacio === 16 && buscar.vista.orion >= 2,
     'lo que no es una designacion se busca como antes, en el texto entero: «orion» (' + tq.orion.length + '), «osa mayor» (' + tq['osa mayor'].length + '), «la» (' + tq.la.length + '), «ngc» (' + tq.ngc.length + '), «M42 · NGC 1976», «61 cyg»', JSON.stringify(buscar.vista));
  /* las variantes de M42, M31 y M45, en los once idiomas: una sola ficha y la misma; con los filtros; y lo que no existe, nada */
  const variantes = await p.evaluate(async L => {
    const S = TG_CIELO.estado, out = { mal: [], fichas: {} }; Object.assign(S.cat, { tipo: 'todo', nivel: 0, estaNoche: false, busca: '' });
    const pon = q => { const inp = document.querySelector('.cielo-busca'); inp.value = q; inp.dispatchEvent(new Event('input')); return [...document.querySelectorAll('#cielo-cuerpo .cielo-item')].map(x => x.querySelector('.cielo-item-nom').textContent); };
    for (const l of L) {
      setLang(l); S.cat.tipo = 'todo'; await TG_CIELO.ver('catalogo');
      for (const [V, des] of [[['M 42', 'M42', 'm42', 'NGC 1976', 'NGC1976', 'ngc1976'], 'M42 · NGC 1976'], [['M 31', 'M31'], 'M31 · NGC 224'], [['M 45', 'M45'], 'M45']]) {
        const r = V.map(pon); if (r.some(x => x.length !== 1 || x[0] !== r[0][0] || !x[0].endsWith(des))) out.mal.push(l + ' ' + V[0] + ': ' + r.map(x => x.length).join('/') + ' ' + r[0][0]); if (V[0] === 'M 42') out.fichas[l] = r[0][0]; }
      for (const q of ['M 999', 'NGC99999', 'xyzzy']) if (pon(q).length || !/\b0\b/.test(document.querySelector('.cielo-cuenta').textContent)) out.mal.push(l + ' ' + q);
      for (const [tipo, n] of [['nebulosas', 1], ['galaxias', 0]]) { pon('M 42'); S.cat.tipo = tipo; await TG_CIELO.ver('catalogo'); const k = document.querySelectorAll('#cielo-cuerpo .cielo-item').length; if (k !== n || document.querySelector('.cielo-busca').value !== 'M 42') out.mal.push(l + ' M 42 en ' + tipo + ': ' + k); }
    }
    setLang('es'); Object.assign(S.cat, { tipo: 'todo', busca: '' }); return out;
  }, IDI);
  ok(!variantes.mal.length && new Set(Object.values(variantes.fichas)).size >= 8, '«M 42», «M42», «NGC 1976» y «NGC1976», «M 31» y «M31», «M 45» y «M45»: una sola ficha y la misma en los ' + IDI.length + ' idiomas (' + variantes.fichas.es + '; en ingles, ' + variantes.fichas.en + '); en «Nebulosas» sale y en «Galaxias» no; y «M 999», nada', variantes.mal.slice(0, 4).join(' · '));
  await p.clock.setSystemTime(new Date());        // el reloj, de vuelta a hoy
  ok(!err.length, 'sin errores de pagina', err.slice(0, 3).join(' · '));
  await ctx.close();
}

/* ── 18, sigue: el foco del teclado, «Llévame» en otra noche y los meses ──────
   Las otras tres de la nota 147, del informe V2 y de la prueba de las 14:18:
     · El foco. Casi todo el panel se rehace al tocar algo, y el control que se
       acababa de activar con Intro desaparecia: el foco iba al principio de la
       pagina y el segundo Intro no hacia nada (84 de 84 controles, el 20-12-2026).
       Aqui, con teclas de verdad: dos Intros son dos noches, en los dos sentidos,
       en «Esta noche» y en «Mapa»; y cada control de las cinco pestañas, uno a
       uno, deja el foco en si mismo, o en el que toca si desaparece, con su aro
       y a la vista. Un control nuevo que se rehaga sin conFoco() sale aqui. Y
       cuando el panel se repinta solo, con el raton y con el dedo, al abrir y
       cerrar el panel y «Apunte al cielo»; y que lo que cambia en cada cuadro se
       puede pulsar.
     · «Llévame» y «Encuéntrelo en el cielo» abren el cielo de ahora. Con la noche
       del 21-06-2027 elegida la guia daba Jupiter a las 23:09 y «Llévame» abria
       las 14:05 de ese dia sin decirlo. Ahora lo dice el boton, lo dice la vista,
       y el mapa de lo que se miraba queda a un toque.
       Y el selector de la carta dice la noche que la carta enseña: al llegar desde
       un paso del viernes decia «Esta noche», y «›» iba a mañana.
     · «+ 1 mes» y «− 1 mes», meses del calendario: eran 30 dias, y del 31 de enero
       se pasaba al 2 de marzo. */
async function nota147Foco(b) {
  titulo('18, sigue: el foco del teclado, «Llévame» en otra noche y los meses del sistema solar');
  const { ctx, p, err } = await abrirApp(b, 390, 844, null, false, { acceptDownloads: true, hasTouch: true }, VOZ_FALSA);
  /* El reloj, a una hora fija (la misma que mas abajo). Con la de verdad, el 24-12-2026, de 17:40 a 18:40, el Sol estaba
     a menos de 8 grados y la Luna y los planetas sin salir: «Comprobar la brujula» contesta entonces, y hace bien, que no
     hay nada brillante con lo que comprobar, y la prueba se caia buscando un «Ya» que no sale. Ese momento se mira aparte. */
  await p.clock.setSystemTime(new Date('2026-12-20T14:05:00Z'));
  await p.evaluate(async () => {
    try { localStorage.setItem('tgo_cielo_guia', '1'); localStorage.setItem('tgo_cielo_rojo_pista', '1'); } catch (e) {}
    await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar(); await TG_CIELO.satelites().catch(() => {}); setLang('es'); window.__voz.ms = 60000;
    /* el nombre que lee un lector de pantalla: sin lo que va con aria-hidden (el rumbo de «Apunte al cielo», que cambia a cada paso; nota 166) */
    const texto = e => { const c = e.cloneNode(true); c.querySelectorAll('[aria-hidden="true"]').forEach(x => x.remove()); return c.textContent; };
    const dice = e => !e || e === document.body ? 'LA PAGINA' : (e.getAttribute('aria-label') || texto(e) || e.tagName).replace(/\s+/g, ' ').trim();
    const aLaVista = e => e.getClientRects().length > 0;
    window.__f = {
      dice, espera: ms => new Promise(r => setTimeout(r, ms)),
      foco: () => { const a = document.activeElement, r = a.getBoundingClientRect(), c = getComputedStyle(a), k = (a.closest('#cielo-cuerpo') || document.documentElement).getBoundingClientRect();
        return { en: dice(a), aro: a !== document.body && a.matches(':focus-visible') && c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) >= 1, seVe: a !== document.body && aLaVista(a) && r.width > 2 && r.height > 2 && r.bottom > k.top && r.top < k.bottom,
                 elegida: dice(document.querySelector('#cielo-pestanas [aria-selected="true"]')), fecha: TG_CIELO.estado.fecha, pestana: TG_CIELO.estado.pestana, vista: !!document.getElementById('cielo-vista') }; },
      todos: () => [...document.querySelectorAll('#cielo-pestanas button, #cielo-cuerpo button, #cielo-cuerpo input, #cielo-cuerpo a[href], #cielo-cuerpo [tabindex="0"]')].filter(e => aLaVista(e) && e.tabIndex >= 0 && !e.closest('.cielo-enlaces, .cielo-fuente') && e.tagName !== 'A'),      // sin los enlaces: abren otra pagina
      sensores: async () => { for (let i = 0; i < 4; i++) { const e = new Event('deviceorientationabsolute'); Object.assign(e, { alpha: 180, beta: 60, gamma: 0, absolute: true }); window.dispatchEvent(e); await new Promise(r => setTimeout(r, 25)); } }
    };
  });
  const foco = () => p.evaluate(() => window.__f.foco()), bien = (f, en) => f.en === en && f.aro && f.seVe, di = f => '«' + f.en.slice(0, 40) + '»' + (f.aro ? '' : ' sin aro') + (f.seVe ? '' : ' fuera de la vista');
  const tab = async (re, max) => { for (let i = 0; i < (max || 30); i++) { await p.keyboard.press('Tab'); const f = await foco(); if (re.test(f.en)) return f; } return foco(); };
  /* 1. como lo haria quien usa el teclado: el telescopio con Intro, Tab hasta «›», y dos Intros */
  await p.evaluate(() => { TG_CIELO.estado.pestana = 'noche'; TG_CIELO.estado.fecha = '2027-06-21'; TG_CIELO.estado.fechaElegida = true; document.getElementById('cielo-btn').focus(); });
  await p.keyboard.press('Enter'); await p.waitForTimeout(500);
  const alAbrir = await foco(), malD = [], pasos = [];
  for (const t of ['noche', 'mapa']) {
    if (t === 'mapa') { await p.keyboard.press('Shift+Tab'); await p.evaluate(() => document.querySelectorAll('#cielo-pestanas button')[3].focus()); await p.keyboard.press('Enter'); await p.waitForTimeout(250); }
    for (const [boton, fechas] of [['Noche siguiente', ['2027-06-22', '2027-06-23']], ['Noche anterior', ['2027-06-22', '2027-06-21']]]) {
      if (boton === 'Noche siguiente') await tab(/^Noche siguiente$/); else await p.keyboard.press('Shift+Tab');
      for (const f of fechas) { await p.keyboard.press('Enter'); await p.waitForTimeout(200); const r = await foco(); pasos.push(r.fecha); if (r.fecha !== f || r.pestana !== t || !bien(r, boton)) malD.push(t + ' ' + boton + ': ' + r.fecha + ' y no ' + f + ', foco en ' + di(r)); }
    }
  }
  ok(bien(alAbrir, 'Cielo de Tenerife') && !malD.length && pasos.length === 8, 'con el teclado, en «Esta noche» y en «Mapa»: 🔭 con Intro entra en el panel, Tab llega a «›», dos Intros pasan dos noches y otros dos en «‹» las devuelven, con el foco en el boton, su aro y a la vista', malD.slice(0, 3).join(' · ') + ' ' + di(alAbrir));
  /* 2. cada control de las cinco pestañas, uno a uno */
  const prepara = t => p.evaluate(async t => {
    TG_CIELO.cerrarVista(); const calla = document.querySelector('[data-voz="parar"]'); if (calla) calla.click(); const S = TG_CIELO.estado; S.cal = 'eclipse'; Object.assign(S.cat, { tipo: 'nebulosas', nivel: 0, estaNoche: false, busca: 'M' });
    Object.assign(S.mapa, { corre: false, cenital: false, az: 180, alt: 40, fov: 105, lineas: true, nombres: true, profundo: true, sel: { planeta: 'Jupiter' }, rastro: null, desfase: 0 });
    /* la historia de Teide 1, plegada: abierta, tiene diez controles mas, y los de debajo cambiaban de numero (nota 166) */
    Object.assign(S.t1, { abierta: {}, resp: null, quita: null });
    TG_CIELO.quitarAvisos(); TG_CIELO.ponerAviso(TG_CIELO.eventos().find(e => e.tipo === 'eclipseLuna')); S.sis.sel = 'Mars'; S.sis.corre = false; await TG_CIELO.ver(t, '2026-12-25'); await window.__f.espera(20);
  }, t);
  const OTRO = { Hoy: /^Elegir otra fecha$/, 'Todo el cielo': /^Vista desde el suelo$/, '🛤️ Ver su recorrido esta noche': /^✕ Quitar el recorrido$/, Quitar: /^🛰️ Satélites$/, 'Quitar todos los avisos': /^🛰️ Satélites$/, '🔊 Leer en voz alta': /^⏸️ Pausa$/ };
  const malF = []; let n = 0, rehechos = 0;
  for (const t of ['noche', 'calendario', 'catalogo', 'mapa', 'donde']) {
    await prepara(t); const vistos = new Set();
    const L = await p.evaluate(() => window.__f.todos().map(e => ({ en: window.__f.dice(e), tipo: e.tagName + (e.type || '') + (e.classList.contains('cielo-item') ? ' fila' : e.classList.contains('cielo-item-nom') ? ' nombre' : '') })));
    for (let i = 0; i < L.length; i++) {
      const q = L[i];
      /* de los que se repiten (una fila por astro, un boton por evento), uno */
      const k = q.tipo + '|' + (/ fila| nombre/.test(q.tipo) ? '' : /^(🗺️ Ver en|📅 Añadir|🔔|🧭)/.test(q.en) ? q.en.slice(0, 6) : q.en); if (vistos.has(k) || /^(📤|📸|Guardar|📍 Ver)/.test(q.en)) continue; vistos.add(k);      // «📍 Ver en el mapa» deja el panel: al final
      await prepara(t); await p.evaluate(i => { window.__e = window.__f.todos()[i]; window.__e.focus(); }, i);
      await p.keyboard.press(/range|search/.test(q.tipo) ? 'ArrowLeft' : 'Enter'); await p.waitForTimeout(90);
      const r = await foco(), [vivo, mismo] = await p.evaluate(() => [window.__e.isConnected && window.__e.getClientRects().length > 0, document.activeElement === window.__e]); n++; if (!vivo) rehechos++;
      /* el mismo boton, sin rehacer; la vista; otra pestaña; o su equivalente */
      /* una etiqueta de los apartados lleva al suyo, y el foco, a su titulo (nota 166) */
      const suyo = await p.evaluate(() => { const b = window.__e.closest('.cielo-ir') && window.__e.getAttribute('data-foco'); return b ? window.__f.dice(document.querySelector('[data-ir="' + b.slice(3) + '"] h3')) : null; });
      const va = suyo ? r.en === suyo && r.pestana === t : mismo || (r.vista ? r.en === 'Apunte al cielo' : r.pestana !== t ? r.en === r.elegida : (OTRO[q.en] || { test: x => x === q.en }).test(r.en));
      if (!va || !r.seVe || !r.aro) malF.push(t + ' «' + q.en.slice(0, 34) + '» → ' + di(r));
    }
  }
  ok(!malF.length && n >= 60 && rehechos >= 38, 'cada control del panel con Intro, uno a uno (' + n + ', y ' + rehechos + ' se rehacen al activarlos): el foco sigue en el mismo, con su aro y a la vista; si lleva a otra pestaña, en esa pestaña; si es la etiqueta de un apartado, en su titulo; y si desaparece («Hoy», «Quitar»), en el de delante', malF.slice(0, 5).join(' · '));
  /* 3. con varios avisos, «Quitar» pasa al siguiente; y la voz: pausa, seguir, siguiente y parar */
  const varios = await p.evaluate(async () => {
    const S = TG_CIELO.estado, F = window.__f; TG_CIELO.quitarAvisos(); TG_CIELO.eventos().filter(e => e.tipo === 'eclipseLuna').slice(0, 3).forEach(e => TG_CIELO.ponerAviso(e)); S.cal = 'lluvia'; await TG_CIELO.ver('calendario', '2026-12-25');
    const q = () => [...document.querySelectorAll('#cielo-cuerpo button')].filter(x => x.textContent === 'Quitar'), fila = () => { const i = q().indexOf(document.activeElement); return i < 0 ? F.dice(document.activeElement) : i + ' de ' + q().length + ' ' + document.activeElement.closest('.cielo-item').querySelector('.cielo-item-der').textContent; };
    const f = q().map(x => x.closest('.cielo-item').querySelector('.cielo-item-der').textContent), out = { f, va: [] }; q()[1].focus(); q()[1].click(); out.va.push(fila()); document.activeElement.click(); out.va.push(fila()); document.activeElement.click(); out.va.push(fila()); S.cal = 'todo'; return out;
  });
  ok(varios.f.length === 3 && varios.va[0] === '1 de 2 ' + varios.f[2] && varios.va[1] === '0 de 1 ' + varios.f[0] && varios.va[2] === '🛰️ Satélites', 'con tres avisos puestos: al quitar el segundo, el foco va al tercero, que ocupa su sitio; al quitar ese, al primero; y al quitarlo, al filtro de encima', JSON.stringify(varios));
  await p.evaluate(() => TG_CIELO.ver('noche')); const voz = [];
  await p.evaluate(() => document.querySelector('[data-voz="leer"]').focus());
  for (const [tecla, re] of [['Enter', /^⏸️ Pausa$/], ['Enter', /^▶️ Seguir$/], ['Enter', /^⏸️ Pausa$/], ['Tab', /^⏭️ Siguiente$/], ['Enter', /^⏭️ Siguiente$/], ['Tab', /^⏹️ Parar$/], ['Enter', /^🔊 Leer en voz alta$/]]) { await p.keyboard.press(tecla); await p.waitForTimeout(120); const f = await foco(); voz.push(f.en); if (!re.test(f.en) || !f.aro) { voz.push('MAL'); break; } }
  ok(voz.length === 7 && !voz.includes('MAL'), 'la noche guiada en voz alta, con Intro: ' + voz.join(' → '), voz.join(' → '));
  /* 4. el panel se repinta solo (vuelve la red): el foco, el cursor del buscador y la altura, donde estaban */
  await p.evaluate(async () => { Object.assign(TG_CIELO.estado.cat, { tipo: 'todo', busca: '' }); await TG_CIELO.ver('catalogo'); document.querySelector('.cielo-busca').focus(); });
  await p.keyboard.type('pleyades'); for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowLeft');
  await p.evaluate(() => { window.__v = document.querySelector('.cielo-busca'); window.dispatchEvent(new Event('online')); }); await p.keyboard.type('X');
  const escribe = await p.evaluate(() => ({ otro: !window.__v.isConnected, vale: document.querySelector('.cielo-busca').value, foco: document.activeElement === document.querySelector('.cielo-busca') }));
  const baja_ = await p.evaluate(async () => { const c = document.getElementById('cielo-cuerpo'), out = []; TG_CIELO.estado.cat.busca = ''; await TG_CIELO.ver('noche', '2026-12-25'); const e = [...document.querySelectorAll('.cielo-sis-hoja button')].pop(); e.focus(); c.scrollTop = 1200; out.push(c.scrollTop, window.__f.dice(e)); window.dispatchEvent(new Event('online')); out.push(c.scrollTop, window.__f.dice(document.activeElement), document.activeElement !== e && !!document.activeElement.closest('.cielo-sis-hoja')); c.scrollTop = 0; window.dispatchEvent(new Event('online')); out.push(c.scrollTop, window.__f.dice(document.activeElement)); return out; });
  ok(escribe.otro && escribe.vale === 'pleyaXdes' && escribe.foco && baja_[4] && baja_[1] === baja_[3] && baja_[5] === 0 && baja_[6] === baja_[1], 'el panel que se repinta solo no interrumpe: a medio escribir en el buscador, la letra siguiente va a su sitio («' + escribe.vale + '»), y el foco en la hoja del sistema solar sigue en ella, sin mover el panel si se esta leyendo en otra parte', JSON.stringify([escribe, baja_]));
  /* 5. la altura, en la carta: cada etiqueta y cada rumbo la subian */
  const altura = await p.evaluate(async () => { const c = document.getElementById('cielo-cuerpo'), out = {}; Object.assign(TG_CIELO.estado.mapa, { sel: { planeta: 'Jupiter' }, cenital: false }); await TG_CIELO.ver('mapa', '2026-12-25'); await window.__f.espera(150);
    c.scrollTop = 420; out.antes = c.scrollTop; out.va = []; for (const s of ['.cielo-mapa-ctl button[data-az="0"]', '.cielo-mapa-ctl button[data-az="180"]', '.cielo-mapa-ctl button[aria-pressed]:not([data-az]):last-child', '.cielo-hud-btn', '.cielo-hud-btn']) { document.querySelector(s).click(); out.va.push(c.scrollTop); await window.__f.espera(60); out.va.push(c.scrollTop); } return out; });
  ok(altura.antes > 300 && altura.va.every(x => x === altura.antes), 'la carta, con el panel bajado: los rumbos, las etiquetas y ◎ lo dejan donde estaba (' + altura.antes + ' px)', JSON.stringify(altura));
  /* 6. el raton y el dedo, como siempre: sin aro, y cada toque, una noche */
  await p.evaluate(() => TG_CIELO.ver('noche', '2027-06-21')); await p.keyboard.press('Escape'); await p.mouse.click(5, 400);
  const pto_ = async (s, i) => { const r = await p.locator(s).nth(i || 0).boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; };
  const raton = []; await p.mouse.click(...await pto_('#cielo-btn')); await p.waitForTimeout(250); raton.push(await foco());
  for (let i = 0; i < 2; i++) { await p.mouse.click(...await pto_('.cielo-fecha button', 1)); await p.waitForTimeout(120); raton.push(await foco()); }
  for (let i = 0; i < 2; i++) { await p.touchscreen.tap(...await pto_('.cielo-fecha button', 0)); await p.waitForTimeout(150); raton.push(await foco()); }
  ok(raton.map(x => x.fecha).join() === '2027-06-21,2027-06-22,2027-06-23,2027-06-22,2027-06-21' && raton.every(x => !x.aro), 'con el raton y con el dedo, cada toque en «›» y «‹» es una noche y el aro no sale', JSON.stringify(raton.map(x => x.fecha + (x.aro ? ' CON ARO' : ''))));
  /* quien pasa del raton al teclado: el aro sale con la primera tecla, tambien en el mismo boton (se va con Tab y se vuelve) */
  await p.mouse.click(...await pto_('.cielo-fecha button', 1)); await p.waitForTimeout(120); const luego = [await foco()];
  const mismo_ = await p.evaluate(() => { window.__b = document.activeElement; return window.__b.style.outline; }), vuelve = []; for (const k of ['Tab', 'Shift+Tab']) { await p.keyboard.press(k); vuelve.push(await foco()); }
  const esEl = await p.evaluate(() => window.__b === document.activeElement);
  for (let i = 0; i < 2; i++) { await p.keyboard.press('Enter'); await p.waitForTimeout(150); luego.push(await foco()); }
  /* y un navegador que no conoce preventScroll (el Chrome de Android) ni focusVisible (el Safari de antes del 18.4): ni se desplaza ni sale el aro */
  const viejo = await p.evaluate(async () => { const f = HTMLElement.prototype.focus, c = document.getElementById('cielo-cuerpo'), out = {}; HTMLElement.prototype.focus = function () { f.call(this); };
    try { Object.assign(TG_CIELO.estado.mapa, { sel: { planeta: 'Jupiter' }, rastro: null }); await TG_CIELO.ver('mapa', '2026-12-25'); document.dispatchEvent(new PointerEvent('pointerdown')); const b_ = document.querySelector('[data-foco="recorrido"]'); b_.focus(); c.scrollTop = 0; b_.click(); const a = document.activeElement; out.alto = c.scrollTop; out.en = window.__f.dice(a); out.aro = getComputedStyle(a).outlineStyle; out.lejos = a.getBoundingClientRect().top > c.getBoundingClientRect().bottom; }
    finally { HTMLElement.prototype.focus = f; } TG_CIELO.estado.mapa.rastro = null; return out; });
  ok(luego.map(x => x.fecha).join() === '2027-06-22,2027-06-23,2027-06-24' && !luego[0].aro && luego[1].aro && luego[2].aro && /none/.test(mismo_) && esEl && vuelve.every(x => x.aro) && vuelve[1].en === luego[0].en && viejo.alto === 0 && viejo.lejos && viejo.en === '✕ Quitar el recorrido' && viejo.aro === 'none',
     'quien pasa del raton al teclado ve el aro con la primera tecla; y en un navegador que no conoce preventScroll ni focusVisible, con el dedo, ni se desplaza ni sale', JSON.stringify([luego.map(x => x.fecha + (x.aro ? ' con aro' : '')), mismo_, esEl, vuelve.map(di), viejo]));
  /* 7. ninguna parada del Tab que no se vea: el campo de fecha de 1 px, detras del 📅; y elegir una fecha ahi devuelve el foco al 📅 */
  await p.evaluate(() => document.querySelector('.cielo-fecha-cal').focus()); await p.keyboard.press('Tab'); const tras = await foco();
  await p.evaluate(() => { document.querySelector('.cielo-fecha-cal').focus(); const i = document.querySelector('.cielo-fecha-input'); i.value = '2027-07-04'; i.dispatchEvent(new Event('change')); }); const tras2 = await foco();
  ok(tras.en === 'Hoy' && tras.seVe && tras2.en === 'Elegir otra fecha' && tras2.fecha === '2027-07-04', 'del 📅, Tab va a «Hoy» (antes, cuatro paradas en un campo de 1 px); y al elegir una fecha, el foco sigue en el 📅', di(tras) + ' ' + di(tras2));
  /* 8. lo que cambia en cada cuadro se puede pulsar, con un clic de 90 ms */
  const aprieta = async (s, txt) => { const c = await p.evaluate(([s, txt]) => { const e = [...document.querySelectorAll(s)].find(x => !txt || x.textContent.includes(txt)); e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, [s, txt]); await p.mouse.move(...c); await p.mouse.down(); await p.waitForTimeout(90); await p.mouse.up(); await p.waitForTimeout(120); };
  /* hasta que haya andado esos dias, con 15 s de margen: con la maquina cargada, en un cuarto de segundo no siempre cabe un cuadro (28/12/2026) */
  const anda_ = dias => p.evaluate(async d => { const S = TG_CIELO.estado, t = S.sis.t; for (let i = 0; i < 300 && S.sis.corre && S.sis.t < t + d * 864e5; i++) await window.__f.espera(50); }, dias);
  const corre = async () => { await p.evaluate(async () => { TG_CIELO.cerrarVista(); const S = TG_CIELO.estado; S.sis.sel = 'Mars'; S.sis.corre = false; await TG_CIELO.ver('noche', '2026-12-25'); await window.__f.espera(40); [...document.querySelectorAll('.cielo-sis-chips button')].find(x => x.textContent === '▶').click(); }); await anda_(1); };
  await corre(); const t0 = await p.evaluate(() => [TG_CIELO.estado.sis.t, document.querySelector('.cielo-sis-hoja').innerText]); await anda_(7); const t1 = await p.evaluate(() => [TG_CIELO.estado.sis.t, document.querySelector('.cielo-sis-hoja').innerText]);
  const curio = () => p.evaluate(() => document.querySelector('.cielo-sis-hoja [aria-expanded]').getAttribute('aria-expanded')), antes_ = await curio();
  await aprieta('.cielo-sis-hoja button', 'Sabía que'); const pliega = antes_ + ' → ' + await curio(); const tc = await p.evaluate(() => TG_CIELO.estado.sis.t);
  await aprieta('.cielo-sis-hoja button', 'Ver en el mapa'); const alMapa = await p.evaluate(() => ({ pestana: TG_CIELO.estado.pestana, t: TG_CIELO.estado.mapa.t && TG_CIELO.estado.mapa.t.getTime(), sel: JSON.stringify(TG_CIELO.estado.mapa.sel) }));
  await corre(); const r0 = await p.evaluate(() => { window.dispatchEvent(new Event('online')); return [TG_CIELO.estado.sis.t, performance.now()]; }); await anda_(2); const r1 = await p.evaluate(() => [TG_CIELO.estado.sis.corre, TG_CIELO.estado.sis.t, [...document.querySelectorAll('.cielo-sis-chips button')].pop().textContent, performance.now()]);
  ok(r1[0] && r1[1] > r0[0] + 864e5 && r1[1] < r0[0] + (40 + 30 * (r1[3] - r0[1]) / 1000) * 864e5 && r1[2] === '⏸', 'y si el panel se repinta solo mientras corre, sigue corriendo', JSON.stringify([r0, r1]));
  ok(t1[0] > t0[0] && t1[1] !== t0[1] && /^(true → false|false → true)$/.test(pliega) && alMapa.pestana === 'mapa' && alMapa.sel === '{"planeta":"Mars"}' && alMapa.t >= tc, 'el sistema solar con «▶»: las cifras de la hoja corren, «¿Sabía que…?» se abre o se cierra y «Ver en el mapa» lleva a la carta, en la fecha por la que iba', JSON.stringify({ pliega, alMapa }));
  /* El movil da la vuelta entera, parando cada 5 grados, y en cada parada lo que se lee es lo que falta de verdad hasta Venus, calculado aqui
     aparte; al tenerla delante, «¡Ahí está!». (A la hora fijada arriba, Venus esta a 17 grados de alto: de lo que esta bajo el horizonte no se dicen
     los grados; nota 166.) Son 72 paradas y cada numero sale dos veces, una a cada lado de Venus: unos 35 distintos; con menos de 30, la vista no
     habria girado. Y luego gira sin parar, entre 30 y 150 grados de Venus, donde los grados cambian a cada paso: no dejan de cambiar, y la ✕ se
     deja pulsar (nota 147). En marcha no se comparan con los de verdad: con el reloj fijado, el giro puede caer entre el pintado y la lectura.
     Hasta el 27-12-2026 se leia dos veces, con 0,2 s entre las dos, y bastaba con que no saliera lo mismo. Pero al girar los grados suben hasta el
     lado contrario y vuelven a bajar: con la maquina cargada, las dos lecturas cayeron una a cada lado, «a 141°» y «a 141°», y salio en rojo sin
     haber nada mal. Un numero equivocado, si cambiaba, pasaba por bueno; y una ✕ que no se dejara pulsar, a veces tambien. En marcha se acaba al
     salir 20 numeros distintos; el minuto de margen es para una maquina muy cargada (28/12/2026: con el procesador 20 veces mas lento, en los 10
     segundos de antes salieron 9). */
  const gira = await p.evaluate(async () => { const A = Astronomy, o = new A.Observer(28.3009, -16.5106, 2390), R = Math.PI / 180, cuadros = async n => { while (n--) await new Promise(r => requestAnimationFrame(r)); };
    const lee = () => document.querySelector('.cv-objetivo').textContent, num = x => +(/a (\d+)°: siga la flecha/.exec(x) || [0, NaN])[1], out = { mal: [], numeros: new Set(), ahi: 0, andando: new Set() };
    const V = TG_CIELO.vista({ sinGuia: true, objetivo: { planeta: 'Venus' } }); for (let i = 0; i < 80 && !V.sinSensor; i++) await window.__f.espera(50);
    const venus = () => { const t = A.MakeTime(new Date()), q = A.Equator(A.Body.Venus, t, o, true, true); return A.Horizon(t, o, q.ra, q.dec, 'normal'); };
    const mira = () => { const h = venus(), a = V.V.alt * R, b = h.altitude * R, d = Math.acos(Math.sin(a) * Math.sin(b) + Math.cos(a) * Math.cos(b) * Math.cos((V.V.az - h.azimuth) * R)) / R, x = lee(), ahi = /Ahí está/.test(x);
      if (!(d < 3 ? ahi : Math.abs(num(x) - d) <= 1 || (d < 5 && ahi))) out.mal.push([Math.round(V.V.az), +d.toFixed(1), x]); return [x, ahi]; };
    for (let az = 0; az < 360; az += 5) { V.V.az = az; await cuadros(2); const [x, ahi] = mira(); if (ahi) out.ahi++; else out.numeros.add(num(x)); }
    const az0 = venus().azimuth + 30; let g = 0; window.__m = setInterval(() => { g = (g + 2) % 120; V.V.az = (az0 + g) % 360; }, 16);
    for (const fin = performance.now() + 6e4; out.andando.size < 20 && performance.now() < fin;) { await cuadros(1); out.andando.add(lee()); }
    return { mal: out.mal.length, cuales: out.mal.slice(0, 4), numeros: out.numeros.size, ahi: out.ahi, andando: out.andando.size }; });
  await aprieta('.cv-objetivo .cv-btn'); const quitado = await p.evaluate(() => { clearInterval(window.__m); return document.querySelector('.cv-objetivo').hidden; });
  ok(!gira.mal && gira.numeros >= 30 && gira.ahi >= 1 && gira.andando >= 20 && quitado, '«Apunte al cielo» con el movil en movimiento: en toda la vuelta, los grados que faltan son los de verdad; no dejan de cambiar, y la ✕ del objetivo se deja pulsar', JSON.stringify([gira, quitado]));
  /* 9. «Apunte al cielo»: al abrirla el foco entra, el Tab da la vuelta dentro, y al cerrarla vuelve al boton que la abrio, aunque el panel se haya repintado debajo */
  await p.keyboard.press('Escape'); await p.evaluate(async () => { Object.assign(TG_CIELO.estado.mapa, { sel: { planeta: 'Jupiter' } }); await TG_CIELO.ver('mapa', '2027-06-21'); document.querySelector('.cielo-vivo').focus(); }); const boton = (await foco()).en;
  await p.keyboard.press('Enter'); await p.waitForTimeout(250); const dentro = await foco(), vuelta = [];
  for (let i = 0; i < 24; i++) { await p.keyboard.press('Tab'); vuelta.push(await p.evaluate(() => !!document.activeElement.closest('#cielo-vista'))); }
  await p.evaluate(() => window.dispatchEvent(new Event('online'))); await p.keyboard.press('Escape'); await p.waitForTimeout(200); const fuera = await foco();
  /* cada paso espera a lo que va a tocar, y no un rato fijo: el nombre del circulo lo pone el primer cuadro de la carta, y
     el foco del buscador llega 50 ms despues de abrirlo. Con la maquina cargada (25-12-2026) la prueba tocaba antes: el
     circulo aun sin nombre, que no abre nada, y se caia; y «Vega», antes de que el buscador tuviera el foco. */
  const DENTRO = [['la ficha', async () => { await p.waitForFunction(() => /\S/.test((document.querySelector('.cv-nombre') || {}).textContent || '')); await p.evaluate(() => { const x = document.querySelector('.cv-nombre'); x.focus(); x.click(); document.querySelector('.cv-hoja .cv-btn').focus(); }); }, /./], ['el buscador', async () => { await p.evaluate(() => document.querySelector('#cielo-vista [data-modo="buscar"]').click()); await p.waitForFunction(() => document.activeElement && document.activeElement.matches('#cielo-vista input[type="search"]')); await p.keyboard.type('Vega'); await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); }, /^Buscar$/],
    ['el objetivo', () => p.evaluate(() => document.querySelector('.cv-objetivo .cv-btn').focus()), /^Buscar$/], ['«Comprobar la brújula»', async () => { await p.evaluate(async () => { await window.__f.sensores(); TG_CIELO.sensores(); const x = [...document.querySelectorAll('.cv-chip')].find(y => /🎯/.test(y.textContent)); x.focus(); }); }, /^Ya$/], ['la guia de antes de apuntar', async () => { await p.evaluate(() => { const x = document.querySelector('.cv-comprobar:not(.cv-plan) .cv-btn'); x.click(); document.querySelector('.cv-guia button').focus(); }); }, /^Antes de apuntar: 20 segundos$/],
    ['la ✕ de la brujula', () => p.evaluate(() => [...document.querySelectorAll('.cv-comprobar:not(.cv-plan) .cv-btn')].pop().focus()), /^Comprobar la brújula$/],
    ['«Quitar el ajuste»', async () => { await p.evaluate(async () => { TG_CIELO.cerrarVista(); localStorage.setItem('tgo_cielo_giro', JSON.stringify({ g: 12, t: Date.now() })); TG_CIELO.vista({ sinGuia: true }); await window.__f.espera(60); await window.__f.sensores(); [...document.querySelectorAll('.cv-chip')].find(y => /^↺/.test(y.textContent) && y.getClientRects().length).focus(); }); }, /^Sensores$/]], malV = [];
  await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  for (const [que, f, re] of DENTRO) { await f(); await p.keyboard.press('Enter'); await p.waitForTimeout(150); const r = await foco(); if (!re.test(r.en) || r.en === 'LA PAGINA' || !r.seVe) malV.push(que + ' → ' + di(r)); }
  /* sin nada brillante sobre el horizonte (el 24-12-2026 a las 17:55): lo dice, no abre la caja del «Ya» y el foco sigue en el chip */
  await p.clock.setSystemTime(new Date('2026-12-24T17:55:00Z'));
  await p.evaluate(async () => { TG_CIELO.vista({ sinGuia: true }); await window.__f.espera(60); await window.__f.sensores(); TG_CIELO.sensores(); await window.__f.sensores(); [...document.querySelectorAll('.cv-chip')].find(y => /🎯/.test(y.textContent)).focus(); });
  const chipSin = await foco(); await p.keyboard.press('Enter'); await p.waitForTimeout(150); const sinNada = await foco();
  const dicho = await p.evaluate(() => ({ caja: !!document.querySelector('.cv-comprobar-ya'), aviso: document.getElementById('cielo-vista').innerText.includes('Ahora mismo no hay nada brillante sobre el horizonte con lo que comprobar.') }));
  if (sinNada.en !== chipSin.en || !/Comprobar la brújula/.test(sinNada.en) || !sinNada.seVe || dicho.caja || !dicho.aviso) malV.push('sin nada brillante → ' + di(sinNada) + ' ' + JSON.stringify(dicho));
  await p.clock.setSystemTime(new Date('2026-12-20T14:05:00Z'));
  await p.evaluate(() => TG_CIELO.cerrarVista());
  ok(/^📱 Encuéntrelo en el cielo/.test(boton) && bien(dentro, 'Apunte al cielo') && vuelta.every(Boolean) && bien(fuera, boton) && !malV.length, '«Apunte al cielo», con el teclado: el foco entra, el Tab no sale, ' + DENTRO.map(x => x[0]).join(', ') + ' lo dejan dentro; sin nada brillante (17:55 del 24-12-2026), «Comprobar la brújula» lo dice y el foco no se mueve; y Escape lo devuelve al boton que la abrio, aunque el panel se repinte debajo', JSON.stringify([boton, di(dentro), vuelta.filter(x => !x).length, di(fuera)]) + ' ' + malV.join(' · '));
  await p.evaluate(() => document.getElementById('cielo-cerrar').focus()); await p.keyboard.press('Enter'); await p.waitForTimeout(120); const cierra = await foco();
  ok(/^Cielo de Tenerife: /.test(cierra.en) && cierra.aro, 'la ✕ del panel, con Intro, devuelve el foco a 🔭', di(cierra));

  /* ── «Llévame» con otra noche elegida ── */
  await p.clock.setFixedTime(new Date('2026-12-20T14:05:00Z'));
  const guia_ = () => p.evaluate(() => { const g = document.getElementById('cielo-guia'); return { intro: g.querySelector('.cielo-p').textContent, filas: [...g.querySelectorAll('.cielo-parada')].map(x => ({ nom: x.querySelector('.cielo-item-nom').childNodes[0].textContent, sub: [...x.querySelectorAll('.cielo-item-sub')].map(y => y.textContent).find(y => /^\d\d:\d\d/.test(y)) || '', bot: [...x.querySelectorAll('button')].map(y => y.textContent) })) }; });
  const vista_ = () => p.evaluate(() => { const v = document.getElementById('cielo-vista'); if (!v) return null; const k = v.querySelector('.cv-plan'); return { chip: v.querySelector('[data-modo="hora"]').textContent, obj: v.querySelector('.cv-objetivo').textContent, plan: k.hidden ? null : k.querySelector('span').textContent, boton: k.hidden ? null : k.querySelector('button').textContent }; });
  const mapa_ = () => p.evaluate(() => { const M = TG_CIELO.estado.mapa; return { pestana: TG_CIELO.estado.pestana, hora: document.querySelector('.cielo-mapa-hora').textContent, noche: document.querySelector('.cielo-fecha-txt').textContent, sel: JSON.stringify(M.sel || {}).slice(0, 60), ficha: (document.querySelector('.cielo-ficha-nom') || document.querySelector('.cielo-ficha') || {}).textContent || '' }; });
  await p.evaluate(() => TG_CIELO.ver('noche', '2027-06-21')); await p.waitForTimeout(150);
  const g27 = await guia_(), malG = [];
  for (const que of ['Júpiter', 'Vega']) {
    await p.evaluate(() => TG_CIELO.ver('noche', '2027-06-21')); const fila = p.locator('#cielo-guia .cielo-parada', { hasText: que }).first();
    await fila.locator('button', { hasText: 'Llévame' }).click(); await p.waitForTimeout(200); const v = await vista_();
    await p.locator('.cv-plan button').first().click(); await p.waitForTimeout(200); const m = await mapa_();
    if (!v || v.chip !== '🕒14:05' || !v.obj.includes(que) || v.plan !== 'Este es el cielo en directo, el de ahora mismo. Lo que miraba es de otro momento: 21 jun 2027, 23:09.' || v.boton !== '🗺️ Ver ese momento en el mapa del cielo' || m.pestana !== 'mapa' || m.hora !== 'lun, 21 jun · 23:09' || m.noche !== 'Noche del lun, 21 jun' || !m.ficha.includes(que)) malG.push(que + ': ' + JSON.stringify([v, m]));
  }
  ok(/^Paradas de la noche del 21 jun 2027, desde las 23:09, /.test(g27.intro) && /«Llévame» usa el cielo en directo, el de ahora mismo, y no el de esa noche\.$/.test(g27.intro) && g27.filas.length >= 6 && g27.filas[0].nom === 'Júpiter' && /^23:09/.test(g27.filas[0].sub) && g27.filas.every(f => f.bot.length === 2 && f.bot[0] === '🗺️ Ver en el mapa del cielo' && f.bot[1] === '🧭 Llévame · en directo') && !malG.length,
     'la noche del 21-06-2027, mirada el 20-12-2026 a las 14:05: la guia dice de que noche es y que «Llévame» es el cielo de ahora; cada parada, primero su mapa y despues «🧭 Llévame · en directo»; y si se toca (Jupiter, Vega), la vista lo dice y el mapa de las 23:09 de esa noche queda a un toque, con el astro elegido', malG.slice(0, 2).join(' · ').slice(0, 420) + ' ' + JSON.stringify(g27).slice(0, 300));
  /* los otros dos sitios que abren el cielo en directo con un astro: la ficha del mapa y el sistema solar */
  const otros = {};
  await p.locator('#cielo-cuerpo button', { hasText: 'Encuéntrelo en el cielo · en directo' }).click(); await p.waitForTimeout(200); otros.ficha = await vista_();
  await p.locator('.cv-plan .cv-btn').click(); await p.waitForTimeout(80); otros.quitado = await vista_(); await p.evaluate(() => TG_CIELO.cerrarVista());
  await p.evaluate(async () => { TG_CIELO.estado.sis.sel = 'Jupiter'; await TG_CIELO.ver('noche', '2027-06-21'); [...document.querySelectorAll('.cielo-sis-chips button')].find(x => /^\+/.test(x.textContent)).click(); });
  await p.locator('.cielo-sis-hoja button', { hasText: 'Llévame · en directo' }).click(); await p.waitForTimeout(200); otros.sistema = await vista_(); await p.locator('.cv-plan button').first().click(); await p.waitForTimeout(200); otros.mapa = await mapa_();
  ok(/21 jun 2027, 23:09\.$/.test(otros.ficha.plan) && otros.quitado.plan === null && otros.quitado.obj.length > 3 && /21 jul 2027, 23:09\.$/.test(otros.sistema.plan) && /21 jul · 23:09$/.test(otros.mapa.hora),
     'tambien «📱 Encuéntrelo en el cielo» de la ficha del mapa y el «Llévame» del sistema solar, con un mes mas (21 jul 2027, 23:09); la ✕ del aviso lo quita y deja el objetivo', JSON.stringify(otros).slice(0, 420));
  /* y el selector de la carta dice la noche que la carta enseña (antes, la de «Esta noche»); la elegida no cambia por ir a ver; y «›» sigue desde la que se ve */
  const sel_ = [otros.mapa.noche]; const clic = async s => { await p.locator(s[0]).nth(s[1]).click(); await p.waitForTimeout(150); };
  await clic(['#cielo-pestanas button', 0]); sel_.push(await p.textContent('.cielo-fecha-txt')); await clic(['#cielo-pestanas button', 3]); sel_.push((await mapa_()).noche); await clic(['.cielo-fecha button', 1]); sel_.push((await mapa_()).noche, (await mapa_()).hora.split(' · ')[0]);
  ok(sel_.join(' | ') === 'Noche del mié, 21 jul | Noche del lun, 21 jun | Noche del mié, 21 jul | Noche del jue, 22 jul | jue, 22 jul',
     'el selector de la carta dice la noche que se ve en ella: un mes mas en el sistema solar, ' + sel_[0] + '; en «Esta noche» sigue la elegida, ' + sel_[1] + '; y «›» en la carta va a la siguiente de la que se ve, ' + sel_[3], JSON.stringify(sel_));
  /* esta noche: por la tarde, la hora de la guia; ya de noche, el cielo que se tiene delante, como siempre; un satelite, al minuto */
  const hoy = async iso => { await p.clock.setFixedTime(new Date(iso)); await p.evaluate(async () => { const S = TG_CIELO.estado; TG_CIELO.cerrarVista(); S.fecha = null; S.fechaElegida = false; S.sis.t = null; TG_CIELO.cerrar(); TG_CIELO.abrir(); await TG_CIELO.ver('noche'); }); await p.waitForTimeout(120); const g = await guia_(); await p.locator('#cielo-guia .cielo-parada button', { hasText: 'Llévame' }).first().click(); await p.waitForTimeout(150); const v = await vista_(); await p.evaluate(() => TG_CIELO.cerrarVista()); return { g, v }; };
  const tarde = await hoy('2026-12-20T14:05:00Z'), noche_ = await hoy('2026-12-20T21:00:00Z');
  ok(/para esta noche, desde las 20:\d\d/.test(tarde.g.intro) && tarde.g.filas.every(f => f.bot[0] === '🧭 Llévame · en directo') && /otro momento: 20 dic 2026, 20:\d\d\.$/.test(tarde.v.plan) &&
     /para esta noche, desde las 21:00/.test(noche_.g.intro) && noche_.g.filas.filter(f => /^21:00/.test(f.sub)).length >= 4 && noche_.g.filas.filter(f => /^21:00/.test(f.sub)).every(f => f.bot[0] === '🧭 Llévame') && noche_.v.plan === null && noche_.v.chip === '🕒21:00',
     'la de esta noche: por la tarde «Llévame» tambien avisa (la guia es de las ' + ((tarde.v.plan || '').match(/\d\d:\d\d/) || [''])[0] + '); ya de noche, «🧭 Llévame» a secas y sin aviso, como siempre', JSON.stringify([tarde.g.intro.slice(0, 60), tarde.v, noche_.g.filas.map(f => f.sub.slice(0, 5) + f.bot[0]), noche_.v]).slice(0, 420));
  const pista = await p.evaluate(async () => { await TG_CIELO.ver('calendario'); localStorage.removeItem('tgo_cielo_rojo_pista'); TG_CIELO.estado._pistaDada = false; TG_CIELO.pista(); const b_ = document.querySelector('#cielo-pista button:last-child'); if (!b_) return 'sin pista'; b_.focus(); b_.click(); const r = [!!document.getElementById('cielo-pista'), window.__f.dice(document.activeElement)]; await TG_CIELO.ver('noche'); return r; });
  ok(String(pista) === 'false,📅Calendario', 'la pista de la luz roja, que se quita al contestar: el foco, en la pestaña', JSON.stringify(pista));
  /* un paso de satelite (el primero que haya en los siete dias de los elementos que lleva la app): media hora antes «Llévame» no es todavia el suyo; tres minutos antes, si */
  const pone = async ms => { await p.clock.setFixedTime(new Date(ms)); };
  await pone(await p.evaluate(() => new Date(Math.max(...TG_CIELO.estado.sat.datos.sat.map(s => s.epocaMs))).setUTCHours(15, 0, 0, 0)));      // la tarde del dia de los elementos
  const pasos_ = await p.evaluate(() => TG_CIELO.pasosProximos().map(x => ({ t: x.max.t.getTime(), s: x.s.clave, des: x.s.nombre })));
  /* cada paso de la lista, abierto desde «Calendario → Satélites» con esta noche elegida (lo encontro Jerome con el Hubble del 22-12-2026 a las
     18:55: la carta lo pintaba, el selector decia «Esta noche» y «›» retrocedia al 21). El selector dice la noche de su cabecera en la lista; «›» va a
     la siguiente, y «‹» vuelve. La noche, calculada aqui aparte: la del dia o, de madrugada, la de la vispera */
  const abiertos = await p.evaluate(async n => {
    const S = TG_CIELO.estado, out = [], lee = () => document.querySelector('.cielo-fecha-txt').textContent, pulsa = i => document.querySelectorAll('.cielo-fecha button')[i].click();
    for (let i = 0; i < n; i++) {
      S.fecha = null; S.fechaElegida = false; S.cal = 'satelites'; TG_CIELO.cerrar(); await TG_CIELO.ver('calendario');
      const filas = []; let cab = ''; [...document.getElementById('cielo-cuerpo').children].forEach(x => { if (x.classList.contains('cielo-mes-cab')) cab = x.textContent; x.querySelectorAll('button').forEach(y => { if (/Ver en el mapa/.test(y.textContent)) filas.push([cab, y]); }); });
      filas[i][1].click(); const x = { cab: filas[i][0], carta: document.querySelector('.cielo-mapa-hora').textContent, sel: lee() }; pulsa(1); x.sig = lee(); pulsa(0); x.ant = lee(); out.push(x);
    }
    S.cal = 'todo'; return out;
  }, pasos_.length);
  const de18 = (ms, o) => new Intl.DateTimeFormat('es-ES', { timeZone: 'Atlantic/Canary', ...o }).format(new Date(ms));
  const rotN = (ms, mas) => { const f = ms + (mas * 24 - (+de18(ms, { hour: '2-digit', hourCycle: 'h23' }) < 12 ? 24 : 0)) * 3600000; return 'Noche del ' + de18(f, { weekday: 'short' }) + ', ' + de18(f, { day: 'numeric' }) + ' ' + de18(f, { month: 'short' }); };
  const hoyN = rotN(await p.evaluate(() => Date.now()), 0), suya = (ms, mas) => { const x = rotN(ms, mas); return x === hoyN ? 'Esta noche' : x; };
  const malS = abiertos.filter((x, i) => x.cab !== rotN(pasos_[i].t, 0) || x.sel !== suya(pasos_[i].t, 0) || x.sig !== suya(pasos_[i].t, 1) || x.ant !== x.sel);
  ok(!malS.length, abiertos.length ? 'cada paso de «Satélites», abierto en la carta (' + abiertos.length + '; el ultimo, ' + abiertos[abiertos.length - 1].carta + '): el selector dice su noche, «›» va a la siguiente y «‹» vuelve' : 'los pasos de «Satélites» en la carta: en los siete dias de estos elementos no hay ninguno', JSON.stringify(malS.slice(0, 2)));
  /* la parada tiene que ser ese paso: su satelite y la hora de su maximo. El 24-12-2026, media hora antes del Hubble de las
     19:26, pasaba la Tiangong (18:55 a 18:59): la guia la daba a ella, con «Llévame» a secas, y hacia bien. */
  let sat = null;
  for (const q of pasos_) {
    const mira = async min => { await pone(q.t - min * 60000); return p.evaluate(async ([des, h]) => { const S = TG_CIELO.estado; TG_CIELO.cerrarVista(); S.fecha = null; S.fechaElegida = false; TG_CIELO.cerrar(); await TG_CIELO.ver('noche'); const f = [...document.querySelectorAll('#cielo-guia .cielo-parada')].find(x => /🛰️/.test(x.querySelector('.cielo-item-ico').textContent)); if (!f || !f.querySelector('.cielo-item-nom').textContent.endsWith(des) || ![...f.querySelectorAll('.cielo-item-sub')].some(x => x.textContent.startsWith(h + ': '))) return null; const b_ = f.querySelector('.cielo-vivo'), out = [b_.textContent]; b_.click(); out.push(document.querySelector('.cv-plan').hidden); TG_CIELO.cerrarVista(); return out; }, [q.des, de18(q.t, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })]); };
    const antes30 = await mira(30), antes3 = antes30 && await mira(3); if (antes30 && antes3) { sat = { antes30, antes3, s: q.s, t: new Date(q.t).toISOString() }; break; }
  }
  /* hay semanas en que todos caen nada mas oscurecer, antes de que empiece la guia: entonces no hay que mirar */
  ok(!sat || (sat.antes30.join() === '🧭 Llévame · en directo,false' && sat.antes3.join() === '🧭 Llévame,true'), sat ? 'un paso de satelite (' + sat.s + ', ' + sat.t + '): media hora antes, «en directo» y el aviso; tres minutos antes, «🧭 Llévame» a secas' : 'un paso de satelite: de los ' + pasos_.length + ' de estos elementos, ninguno sale en la guia media hora antes', JSON.stringify(sat));
  /* los once idiomas: cada texto cita los botones como se llaman, y el aviso cabe sin tapar el circulo a 320 px */
  await p.clock.setFixedTime(new Date('2026-12-20T14:05:00Z')); await p.setViewportSize({ width: 320, height: 568 }); const malT = [], avisos_ = {};
  for (const l of IDI) {
    const r = await p.evaluate(async l => {
      setLang(l); await TG_CIELO.ver('noche', '2027-06-21'); const g = document.getElementById('cielo-guia'), out = { intro: g.querySelector('.cielo-p').textContent, mapa: tx('cieloVerEnMapa'), lleva: tx('cieloGuiaLlevame'), bot: [...g.querySelector('.cielo-parada').querySelectorAll('button')].map(x => x.textContent), ancho: g.scrollWidth <= g.clientWidth + 1 };
      g.querySelector('.cielo-vivo').click(); await window.__f.espera(120); const q = s => document.querySelector('#cielo-vista ' + s).getBoundingClientRect(), k = document.querySelector('.cv-plan'); out.plan = k.innerText.replace(/\s+/g, ' '); out.obj = q('.cv-objetivo').bottom; out.arriba = q('.cv-plan').top; out.abajo = q('.cv-plan').bottom; out.mira = q('.cv-mira').top; out.cabe = k.scrollWidth <= k.clientWidth + 1 && q('.cv-plan').right <= 320 && q('.cv-plan').left >= 0; TG_CIELO.cerrarVista(); return out;
    }, l);
    avisos_[l] = r.plan;
    if (!r.intro.includes(r.mapa) || !r.intro.includes(r.lleva) || !/23:09/.test(r.intro) || !/2027/.test(r.intro) || /\{|undefined/.test(r.intro + r.plan)) malT.push(l + ': la guia');
    if (!/2027/.test(r.plan) || !/23:09/.test(r.plan) || r.bot[1] !== '🧭 ' + r.lleva + ' · ' + await p.evaluate(() => tx('cieloEnDirecto'))) malT.push(l + ': el aviso o el boton');
    if (!r.cabe || !r.ancho || r.arriba < r.obj - 1 || r.abajo > r.mira) malT.push(l + ': a 320 px, de ' + Math.round(r.arriba) + ' a ' + Math.round(r.abajo) + ', y el circulo en ' + Math.round(r.mira));
    if (l !== 'es' && avisos_[l] === avisos_.es) malT.push(l + ': en castellano');
  }
  ok(!malT.length, 'y en los ' + IDI.length + ' idiomas: la guia cita los dos botones como se llaman, y el aviso cabe a 320 px entre el objetivo y el circulo', malT.slice(0, 5).join(' · '));
  await p.setViewportSize({ width: 390, height: 844 });

  /* ── «+ 1 mes» y «− 1 mes» ── */
  const meses = await p.evaluate(async () => {
    setLang('es'); const S = TG_CIELO.estado, hora = () => new Intl.DateTimeFormat('es-ES', { timeZone: 'Atlantic/Canary', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(S.sis.t)), out = {};
    const b = re => [...document.querySelectorAll('.cielo-sis-chips button')].find(x => re.test(x.textContent)), dice = () => document.querySelector('.cielo-sis-fecha').textContent;
    const anda = async (f, pasos) => { S.sis.t = null; S.sis.mes = null; await TG_CIELO.ver('noche', f); const L = [dice()], H = [hora()]; for (const x of pasos) { if (x === 'p') await window.__cuadros(() => b(/^(▶|⏸)$/), 5); else b(x === '+' ? /^\+ 1/ : x === '-' ? /^− 1/ : /^Hoy$/).click(); L.push(dice()); H.push(hora()); } return { L: L.join(' → '), H: [...new Set(H)].join(), t: S.sis.t }; };
    out.ene = await anda('2027-01-31', '++++----'); out.mar = await anda('2027-03-31', '---+++'); out.bis = await anda('2028-01-31', '+'); out.dic = await anda('2027-12-31', '+++'); out.ver = await anda('2027-06-21', '+-');
    out.ago = await anda('2027-08-31', '+-'); out.suelto = await anda('2027-01-31', '+h++'); out.corre = await anda('2027-01-31', '+p+'); return out;
  });
  ok(meses.ene.L === '31 ene 2027 → 28 feb 2027 → 31 mar 2027 → 30 abr 2027 → 31 may 2027 → 30 abr 2027 → 31 mar 2027 → 28 feb 2027 → 31 ene 2027' && meses.mar.L === '31 mar 2027 → 28 feb 2027 → 31 ene 2027 → 31 dic 2026 → 31 ene 2027 → 28 feb 2027 → 31 mar 2027' &&
     meses.bis.L === '31 ene 2028 → 29 feb 2028' && meses.dic.L === '31 dic 2027 → 31 ene 2028 → 29 feb 2028 → 31 mar 2028' && meses.ver.L === '21 jun 2027 → 21 jul 2027 → 21 jun 2027' && meses.ago.L === '31 ago 2027 → 30 sept 2027 → 31 ago 2027',
     '«+ 1 mes» y «− 1 mes», meses del calendario: ' + meses.ene.L + '; desde el 31 de marzo hacia atras, 28 de febrero; en 2028, el 29; y siempre se vuelve al de partida', JSON.stringify(Object.fromEntries(Object.entries(meses).map(([k, v]) => [k, v.L]))).slice(0, 420));
  ok([meses.ene, meses.mar, meses.dic, meses.ver, meses.corre].every(x => x.H.split(',').length === 1) && /→ 28 feb 2027 → 20 dic 2026 → 20 ene 2027 → 20 feb 2027$/.test(meses.suelto.L) && /→ 28 feb 2027 → 12 mar 2027 → 12 abr 2027$/.test(meses.corre.L),
     'a la misma hora de Canarias, tambien al cruzar el cambio de hora (' + meses.ene.H + ', ' + meses.mar.H + '); y al tocar «Hoy» o «▶» el dia de partida es el nuevo', JSON.stringify([meses.ene.H, meses.mar.H, meses.suelto.L, meses.corre.L]));
  await p.clock.setSystemTime(new Date());
  /* y «📍 Ver en el mapa», en «Dónde ir», que cierra el panel */
  await p.evaluate(async () => { await TG_CIELO.ver('donde'); [...document.querySelectorAll('#cielo-cuerpo button')].find(x => /^📍 Ver en el mapa/.test(x.textContent)).focus(); }); await p.keyboard.press('Enter'); await p.waitForTimeout(250);
  const sitio = [await foco(), await p.evaluate(() => TG_CIELO.estado.abierto)];
  ok(/^Cielo de Tenerife: /.test(sitio[0].en) && !sitio[1], '«📍 Ver en el mapa» de «Dónde ir», con Intro: cierra el panel, y el foco vuelve a 🔭', di(sitio[0]));
  ok(!err.length, 'sin errores de pagina', err.slice(0, 3).join(' · '));
  await ctx.close();
}
