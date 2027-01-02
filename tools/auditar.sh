#!/usr/bin/env bash
# Auditoria completa. Levanta el servidor, pasa todo y termina.
#     bash tools/auditar.sh
set -u
# Cada control suma a $fallos con su PROPIO estado. Si hay que recortar la
# salida, se guarda primero y se filtra despues: "herramienta | tail" devuelve
# el estado de tail, y entonces el control no puede ponerse rojo nunca.
cd "$(dirname "$0")/.."
PUERTO=${1:-8766}
python3 -m http.server "$PUERTO" --bind 127.0.0.1 >/dev/null 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null' EXIT
sleep 2
fallos=0
rotos=0
# Los nombres de lo que falla, no solo cuantos. El 11 de octubre el resumen
# dijo «1 bloque(s) con fallo» y hubo que buscarlo a mano entre 40 bloques:
# era una cifra de AUDITORIA-FINAL.md que coteja auditar_web.js.
fallidos=""
falla() { fallos=$((fallos+1)); fallidos="$fallidos $1"; echo "  *** $1: EN ROJO ***"; }
# UN CONTROL QUE NO ARRANCA NO ES UN CONTROL QUE ENCUENTRA ALGO.
# Los dos salen con estado != 0, asi que si se cuentan en el mismo sitio un
# `pip install` que falta se lee exactamente igual que un hallazgo. Paso: en un
# contenedor nuevo faltaban pmtiles y mapbox_vector_tile, auditar_ubicacion.py y
# auditar_en_el_mar.py reventaban con un Traceback, y el resumen dijo «3
# bloque(s) con fallo» durante dos dias como si hubiera tres cosas que mirar.
# Ahora se cuentan aparte y se dicen aparte. Un control roto es PEOR que uno en
# rojo: el rojo enseña algo, el roto no enseña nada y lo parece.
# Lo que delata a un control que no ha llegado a mirar nada.
reventado() {
  printf '%s' "$1" | grep -qE "^Traceback \(most recent call last\)|^ModuleNotFoundError|Cannot find module|^ +at .*:[0-9]+:[0-9]+\)?$"
}
roto() { echo "  *** $1 NO SE PUDO EJECUTAR: le falta algo. No es un hallazgo. ***"; rotos=$((rotos+1)); }
control() {
  local nombre="$1"; shift
  local salida rc
  salida=$("$@" 2>&1); rc=$?
  printf '%s\n' "$salida"
  if reventado "$salida"; then roto "$nombre"; else
    [ "$rc" = 0 ] || falla "$nombre"
  fi
}
echo "════════ sintaxis ════════"
python3 tools/extract_js.py >/dev/null 2>&1
mal=0; for f in chk/*.js; do node --check "$f" >/dev/null 2>&1 || { mal=$((mal+1)); echo "  FALLO $f"; }; done
echo "  scripts en linea: $(ls chk/*.js 2>/dev/null | wc -l), con fallo: $mal"
# datos/titsa.js: la red de guaguas, fuera de index.html desde el 9 de octubre
# de 2026. extract_js.py solo saca los bloques en linea, asi que va aqui.
# Y modulos/cielo.js, el panel del cielo, que se carga al abrirlo (17 de
# octubre de 2026). Y modulos/avatares.js y modulos/perfil.js, el catalogo y
# la pantalla del perfil (22 de octubre de 2026), modulos/emergencias.js, el
# panel SOS (22 de octubre de 2026), y modulos/cuerpo.js, «Su cuerpo» (31 de
# octubre de 2026).
# Y modulos/isla3d.js, «La isla en 3D» (31 de octubre de 2026).
# Y modulos/guia.js, Jérôme y sus tours (10 de noviembre de 2026).
# Y modulos/antes.js y modulos/micoche.js, «Antes de salir» y «Mi coche y mi posición» (20 de noviembre de 2026).
# Y modulos/pase.js y modulos/horizonte.js, el «Pase de viaje» y «¿Qué estoy viendo?» (21 de noviembre de 2026).
# Y modulos/entrenador.js, el vídeo de cada ejercicio de «Su cuerpo» (12 de noviembre de 2026), y sus trozos, las
# coreografías por grupos de modulos/entrenador/ (16 de noviembre de 2026; cada una lleva en el nombre la huella de su contenido).
for f in sw.js enviar-notificacion.js datos/titsa.js modulos/cielo.js modulos/avatares.js modulos/perfil.js modulos/emergencias.js modulos/cuerpo.js modulos/isla3d.js modulos/guia.js modulos/antes.js modulos/micoche.js modulos/pase.js modulos/horizonte.js modulos/entrenador.js modulos/entrenador/*.js modulos/modos.js modulos/modos-dia.js modulos/modos-hoy.js modulos/modos-sos.js modulos/modos-viaje.js modulos/modos-cuenta.js modulos/modos-cuerpo.js modulos/modos-cielo.js; do
  if node --check "$f"; then echo "  $f ok"; else mal=$((mal+1)); fi
done
[ "$mal" != 0 ] && falla sintaxis
echo; echo "════════ red ════════"
salida=$(node tools/verificar_red.js 2>&1); rc=$?
printf '%s\n' "$salida" | grep -E "^\s+(OK|FALLO)|lineas |controles" | sed 's/·.*paradas ->.*//' | cut -c1-120
if reventado "$salida"; then printf '%s\n' "$salida" | tail -5; roto verificar_red.js
else [ "$rc" = 0 ] || falla verificar_red.js; fi
echo; echo "════════ datos ════════"
control auditar_datos.js node tools/auditar_datos.js
# Las cifras de la red que dice la documentacion (README.md y AUDITORIA-FINAL.md), al dia con datos/titsa.js: las pone el
# robot de los horarios cuando rehace los recorridos (17 de diciembre de 2026). Sus controles, con copias, y las de hoy.
control cifras_red.js-probar node tools/cifras_red.js --probar
control cifras_red.js node tools/cifras_red.js --comprobar
# Las fichas que se juntaron con otra o se quitaron (17 de noviembre de 2026): ninguna sigue siendo ficha, y
# sus favoritos se descartan al leerlos, sin quedar a medias en los idiomas, lo verificado o las tablas.
control probar_retirados.js node tools/probar_retirados.js
echo; echo "════════ seguridad y codificacion ════════"
control auditar_seguridad.py python3 tools/auditar_seguridad.py
# Los robots de .github/workflows/ (6 de diciembre de 2026; auditoria del 4-12, B1): en el flujo del semaforo,
# «npm install» corria en el paso que lleva la service_role de Supabase y la VAPID privada, y nada leia los flujos.
# Ningun paso con secretos instala; web-push, de package-lock.json, con «npm ci --ignore-scripts». Sin red.
control auditar_flujos.py python3 tools/auditar_flujos.py
echo; echo "════════ regresion XSS ════════"
control auditar_xss.js node tools/auditar_xss.js "$PUERTO"
echo; echo "════════ service worker · mapa sin conexion ════════"
control auditar_sw.js node tools/auditar_sw.js "$PUERTO"
# El manifiesto (6 de diciembre de 2026; auditoria del 4-12, D6): la identidad de la app instalada («id») y su
# ambito («scope»), escritos con los valores que ya tenian; los iconos; y lo que dice Chromium al leerlo.
control auditar_manifiesto.js node tools/auditar_manifiesto.js "$PUERTO"
echo; echo "════════ ubicacion ════════"
control auditar_ubicacion.py python3 tools/auditar_ubicacion.py
echo; echo "════════ lugares en el mar ════════"
control auditar_en_el_mar.py python3 tools/auditar_en_el_mar.py

# Inventario, no puerta: lista lo impreciso, no lo suspende.
echo; echo "════════ coordenadas provisionales (informativo) ════════"
python3 tools/auditar_redondeo.py
echo; echo "════════ el municipio, contra el poligono del Cabildo ════════"
control municipio.py python3 tools/municipio.py
control municipio.py python3 tools/municipio.py --calibrar
echo "════════ Norte o Sur de cada lugar, por el poligono de su municipio ════════"
# Desde el 13 de octubre de 2026: «Organiza tu día» deja elegir Norte, Sur o
# «Me da igual», y la zona de cada lugar la escribe tools/zonas_lugares.py. Un
# lugar dado de alta sin pasarlo no saldria ni en el Norte ni en el Sur.
control zonas_lugares.py python3 tools/zonas_lugares.py --comprobar
echo; echo "════════ las gasolineras del registro ════════"
control auditar_gasolineras.js node tools/auditar_gasolineras.js
echo "════════ cada gasolinera, contra el registro, campo a campo ════════"
control revisar_gasolineras.py python3 tools/revisar_gasolineras.py
echo "════════ los precios de las gasolineras (las mas baratas de cada municipio, y la de cada una) ════════"
control auditar_precios_gasolineras.py python3 tools/auditar_precios_gasolineras.py
# Desde el 9 de diciembre de 2026 el Ministerio no contesta a los servidores de GitHub, y a un móvil sí. Los robots piden
# los precios por una función del Supabase de Tenerife Go, en Irlanda: quién entra, a dónde sale y qué pasa si falla.
control probar_puente_gasolineras.mjs node tools/probar_puente_gasolineras.mjs
echo "════════ el boton «la gasolinera mas barata cerca de mi», en los once idiomas ════════"
control auditar_gas_cerca.js node tools/auditar_gas_cerca.js "$PUERTO"
echo; echo "════════ el municipio que dice cada ficha ════════"
control auditar_municipio.js node tools/auditar_municipio.js
# REVISION-LUGARES.md lo escribe informe_lugares.js y se quedaba viejo sin que
# nadie lo viera: el 17 de octubre de 2026 decia «787 de 787» con 977 lugares.
# Desde entonces cada cifra se cuenta al generarlo, y esto para si el fichero
# no es lo que saldria ahora (la fecha aparte).
echo; echo "════════ REVISION-LUGARES.md, al dia y con cada cifra contada ════════"
control informe_lugares.js node tools/informe_lugares.js --comprobar
# El README tambien decia cifras de memoria: 42 categorias, 137 claves, cinco
# tablas, el aviso diario «cuatro veces cada mañana», 19 lineas sin precio.
# Desde el 17 de octubre de 2026 cada cifra que dice del estado de hoy se
# coteja con lo que hay, y si la frase cambia tambien se pone en rojo.
echo; echo "════════ las cifras del README ════════"
control auditar_readme.js node tools/auditar_readme.js
echo; echo "════════ lo que se sale de la pantalla, y el popup ════════"
control auditar_desborde.js node tools/auditar_desborde.js "$PUERTO"
echo; echo "════════ las fichas de gasolinera, en pantalla, en los once idiomas ════════"
control verificar_fichas_app.js node tools/verificar_fichas_app.js "$PUERTO"
echo; echo "════════ lo que la app lanza por dentro y se calla: ningun nombre que no existe, ni dentro de un try ════════"
# Desde el 6 de diciembre de 2026 (auditoria del 4-12, D1): «Parking cercano» llamaba a PARKINGS y a
# fetchParkingTeresitas(), que no existen, dentro de un try vacio; cada ficha que se abria lanzaba un ReferenceError
# que no veia nadie. Con el depurador de Chromium parado en cada excepcion, atrapada o no: al arrancar, al cambiar
# de idioma y al abrir la ficha de un lugar de cada categoria.
control probar_errores_callados.js node tools/probar_errores_callados.js "$PUERTO"
echo; echo "════════ texto de reserva en castellano ════════"
control auditar_reservas.py python3 tools/auditar_reservas.py
echo; echo "════════ el horario de los socorristas ════════"
# (16 de noviembre de 2026) SOCORRISTAS de index.html: lo renovado con el visor oficial del Gobierno de
# Canarias, su periodo (desde/hasta) y lo que caduca solo. Sin navegador.
control probar_socorristas.js node tools/probar_socorristas.js
echo; echo "════════ mapa sin conexion ════════"
# El mapa base es un recorte del detallado (31 de octubre de 2026, tarde): tiene que ser el que
# sale de mapa/tenerife-osm.pmtiles tal como esta, o los dos mapas dirian costas distintas.
control mapa_base.py python3 tools/mapa_base.py --comprobar
# Los nombres del mapa con los que «A→B» sugiere mientras se escribe (4 de diciembre de 2026, nota 102):
# datos/localidades.json tiene que ser el que sale del mapa base tal como esta.
control localidades.py python3 tools/localidades.py --comprobar
# En chino, los pueblos del mapa con el nombre de las fichas: la tabla de index.html la escribe
# tools/nombres_chinos_mapa.py y tiene que estar al dia (Jerome, 31 de octubre de 2026).
control nombres_chinos_mapa.py python3 tools/nombres_chinos_mapa.py --comprobar
control auditar_mapa.js node tools/auditar_mapa.js "$PUERTO"
echo; echo "════════ los filtros del mapa: una sola regla para lo que se ve, lo que se cuenta y a donde se va ════════"
# Desde el 21 de diciembre de 2026 (nota 149). Jerome: con «Accesible en bus (500 m)» el mapa pasaba de 157 marcas a 46
# y el contador del panel de categorias seguia en 1.147. Tambien el panel con el teclado.
control probar_filtros_mapa.js node tools/probar_filtros_mapa.js "$PUERTO"
# La lupa encuentra lo que se escribe como lo escribe la gente (nota 167, 26-12-2026): «playa teresitas», «siam park » con el espacio del
# teclado o «farmacias» daban «No se encontraron lugares». Todos los lugares por su nombre, y los rotulos del menu en los once idiomas.
# Y el buscador de «Guaguas», con las lineas y las paradas: «puerto cruz» o «playa teresitas» daban «Sin resultados».
control probar_lupa.js node tools/probar_lupa.js "$PUERTO"
# El globo de un lugar del borde de la isla, abierto con su enlace (3 de diciembre de 2026): con keepInView, en
# escritorio, Benijo o el faro de Anaga chocaban con maxBounds hasta «Maximum call stack size exceeded». Los tres
# lugares mas cerca de cada lado del limite, en escritorio y en el movil: su globo, sin errores y el mapa quieto.
control probar_globo_borde.js node tools/probar_globo_borde.js "$PUERTO"
# El globo abierto antes de que lleguen los textos de su idioma (8 de diciembre de 2026): visto en la web publicada,
# un enlace #lugar= en chino tradicional salia en castellano y se quedaba asi. En los diez idiomas, con el fichero de
# textos de lugares retrasado: al llegar, el globo abierto se pone en su idioma.
control probar_globo_idioma.js node tools/probar_globo_idioma.js "$PUERTO"
echo; echo "════════ idiomas, arranque y rendimiento ════════"
control auditar_web.js node tools/auditar_web.js "$PUERTO"
echo; echo "════════ filas de idioma en todo el fuente ════════"
# La lista de idiomas sale del fuente, no escrita aqui: a mano se quedo en nueve y el idioma decimo no pasaba por
# «cada idioma, uno por uno». Y este barrido decia «bg» a mano y en «bg» se quedo: el polaco y el rumano no
# pasaban por aqui, y en rumano daba 40 huecos que no lo eran (nota 104, 4 de diciembre de 2026). Ahora pasa en cada
# idioma que entro despues de los ocho de base; a esos ocho los mira en cada pasada («a las que les falta un
# idioma base»).
IDIOMAS=$(sed -n "s/.*SUPPORTED_LANGS *= *\[\([^]]*\)\].*/\1/p" index.html | head -1 | tr -d "'\" " | tr ',' ' ')
[ -n "$IDIOMAS" ] || { echo "  FALLO: no encuentro SUPPORTED_LANGS en index.html"; falla SUPPORTED_LANGS; }
barridos=0
for L in $IDIOMAS; do
  case " es en fr de it nl zh zht " in *" $L "*) continue;; esac
  control "barrido_idiomas.js $L" node tools/barrido_idiomas.js "$L"
  barridos=$((barridos+1))
done
# sin ningun idioma de mas, el barrido pasa igual: sus cifras tienen que ser las de AUDITORIA-FINAL.md
[ "$barridos" -gt 0 ] || control barrido_idiomas.js node tools/barrido_idiomas.js
echo; echo "════════ el polaco por bloques, contra pl.json ════════"
control auditar_fuente_pl.js node tools/auditar_fuente_pl.js
echo; echo "════════ el rumano, contra su fuente ════════"
# Cada texto rumano tiene su fuente en idiomas/ro-fuente/, con el castellano que traduce, y cada clase de fuente,
# su herramienta. Se pasaban a mano, nota a nota y solo sobre el fichero que tocaba cada una: la palabra de la
# bienvenida estuvo en rojo desde que se encendio el rumano («1 problema, el de siempre») y el revisor daba
# cinco errores en las fichas que se anotaban como «de la herramienta» y se dejaban (notas 92 y 95). La nota 104
# (4 de diciembre de 2026) lo dejo todo en cero. auditar_fuente_ro.py las pasa todas, y
# probar_revisar_rumano.py mira que el revisor siga diciendo lo que tiene que decir.
control auditar_fuente_ro.py python3 tools/auditar_fuente_ro.py
control probar_revisar_rumano.py python3 tools/probar_revisar_rumano.py
echo; echo "════════ los idiomas que viven fuera de index.html ════════"
control auditar_idiomas_fuera.js node tools/auditar_idiomas_fuera.js "$PUERTO"
echo; echo "════════ cada idioma, uno por uno ════════"
# La lista, $IDIOMAS, sale del fuente y se saca mas arriba, en «filas de idioma en todo el fuente».
# Con `| head -4` el estado que llegaba era el de head: este bloque no podia
# ponerse rojo, y un idioma sin fila en ESCRITURA reventaba en silencio.
for L in $IDIOMAS; do
  salida=$(node tools/auditar_idioma.js "$L" 2>&1); rc=$?
  printf '%s\n' "$salida" | head -4
  if reventado "$salida"; then roto "auditar_idioma.js $L"
  elif [ "$rc" != 0 ]; then falla "auditar_idioma.js $L"; fi
done
echo; echo "════════ castellano que se queda dentro de cada idioma, y frases que faltan ════════"
# Desde el 10 de octubre de 2026: palabras castellanas sueltas («fincas»,
# «monteverde», «Malpaís»), frases del castellano que la traduccion no tiene
# y fichas resumidas. Los diez de una vez: lo aceptado «para todos» solo se
# puede dar por sobrante si se han mirado todos.
control castellano_suelto.js node tools/castellano_suelto.js
echo; echo "════════ el trato de usted, en los once idiomas ════════"
# Jerome, 21 de octubre de 2026: «Usted en toda la app. Son usuarios no
# amigos». Cada idioma pasado a usted (HECHOS en el control) sale a cero; los
# demas se cuentan como pendientes.
control auditar_registro.js node tools/auditar_registro.js "$PUERTO"
echo; echo "════════ palabras escritas sin sus letras (waehle, carre avec fleche) ════════"
control auditar_letras.js node tools/auditar_letras.js
echo; echo "════════ la frase diaria, en los once idiomas ════════"
control auditar_frases.js node tools/auditar_frases.js
echo; echo "════════ la notificacion diaria llega a cada movil en su idioma, y lo sigue si se cambia ════════"
# Desde el 21 de octubre de 2026: al cambiar de idioma no se le decia al
# servidor, y la frase seguia llegando en el idioma con que se activo.
control probar_notificacion_idioma.js node tools/probar_notificacion_idioma.js "$PUERTO"
echo; echo "════════ el envio diario, solo a los servicios de avisos de los navegadores y con plazo ════════"
# Desde el 20 de noviembre de 2026 (prueba de los dos moviles, bloque 5): guardar_push_sub() daba de alta cualquier
# https:// (supabase/push-servicios.sql lo cierra en la base de datos) y el envio mandaba a todas, sin plazo. Ahora
# solo a FCM, Mozilla, *.push.apple.com y *.notify.windows.com, con timeout de 10 s, y sin escribir ninguna direccion.
control probar_push_servicios.js node tools/probar_push_servicios.js
echo; echo "════════ filas que el codigo pide con tx() y no existen ════════"
# Desde el 12 de octubre de 2026: tx() devuelve '' sin avisar si falta la fila.
control auditar_claves_tx.js node tools/auditar_claves_tx.js
echo; echo "════════ etiquetas del globo ════════"
control auditar_etiquetas.js node tools/auditar_etiquetas.js
echo; echo "════════ base de conocimiento del asistente ════════"
control auditar_faq.js node tools/auditar_faq.js
echo; echo "════════ preguntas de prueba al asistente ════════"
salida=$(node tools/probar_faq.js 2>&1); rc=$?
printf '%s\n' "$salida" | tail -3
if reventado "$salida"; then roto probar_faq.js
else [ "$rc" = 0 ] || falla probar_faq.js; fi
echo; echo "════════ el asistente en un movil de verdad, en su idioma ════════"
control probar_movil.js node tools/probar_movil.js "$PUERTO"
echo; echo "════════ el «atras» del movil en los paneles del mapa ════════"
# Desde el 20 de noviembre de 2026 (prueba de los dos moviles, bloque 2): con la ficha, las categorias, las guaguas,
# el asistente… abiertos, «atras» sacaba de la app (en la de Android, la cerraba). Cada panel del mapa pone su entrada
# en el historial y «atras» cierra el de arriba, tambien con el perfil o la cuenta encima o debajo.
control probar_atras.js node tools/probar_atras.js "$PUERTO"
echo; echo "════════ los tres modos: el interruptor, los seis cambios, anchos, idiomas y contraste ════════"
# nota 154 (24 de diciembre de 2026). Apagados para todos mientras index.html diga MODOS_PUBLICO = false
# Un color nuevo escrito a mano se quedaria igual en los tres modos (texto blanco sobre el fondo claro de «Jérôme le guía»)
control modos_colores.js node tools/modos_colores.js --pendientes
control probar_modos.js node tools/probar_modos.js "$PUERTO"
# nota 155 (25 de diciembre de 2026): Mi día, guaguas y de A a B. Las horas de cada parada se leen aparte de
# datos/titsa-horarios.json y tienen que ser las mismas; y la isla de «¿Qué zona de la isla?», la del polígono oficial
control modos_isla.py python3 tools/modos_isla.py --comprobar
control probar_modos_dia.js node tools/probar_modos_dia.js "$PUERTO"
# nota 157 (25 de diciembre de 2026): el tiempo, el mar, los avisos, las fiestas, la gasolina y el coche. La isla de los
# avisos, en las tres zonas de AEMET y con sus municipios; y cada pagina, contra los datos de los que sale
control modos_avisos.py python3 tools/modos_avisos.py --comprobar
control probar_modos_hoy.js node tools/probar_modos_hoy.js "$PUERTO"
# nota 162 (26 de diciembre de 2026): el SOS de los tres modos. Las 25 guias, palabra por palabra las del panel de siempre; el 112 a un
# toque en todas las paginas; la posicion, la voz, la señal y el ritmo, contra la cuenta hecha aparte
control probar_modos_sos.js node tools/probar_modos_sos.js "$PUERTO"
# nota 163 (26 de diciembre de 2026): el pase, «Mi viaje» y la cuenta de los tres modos. Las ocho rutas, con lo que miden por la
# carretera; la voz, el tesoro y el paisaje, contra la cuenta hecha aparte; y la cuenta, contra un Supabase de mentira en la red
control probar_modos_viaje.js node tools/probar_modos_viaje.js "$PUERTO"
control probar_modos_cuenta.js node tools/probar_modos_cuenta.js "$PUERTO"
# nota 163 (26 de diciembre de 2026): un favorito quitado (sin conexion, o en otro movil) no vuelve, y los avisos se apagan desde
# la app. La cuenta, contra un Supabase de mentira en la red
control probar_favoritos_nube.js node tools/probar_favoritos_nube.js "$PUERTO"
# nota 174 (1 de enero de 2027): el cielo en los tres modos. Las treinta páginas; la noche, la misma en todas; los dibujos (eclipses, figuras, lunas
# de Júpiter), contra el motor; los permisos, al tocar; el calendario y la imagen, con y sin lugar; sin red; la visita; cuatro anchos en once idiomas
control probar_modos_cielo.js node tools/probar_modos_cielo.js "$PUERTO"
# nota 168 (26 de diciembre de 2026): «Su cuerpo» en los tres modos. La portada y las nueve páginas, por dentro la pantalla de siempre; el
# botón «atrás», la abra quien la abra; las series y las comidas, las mismas; cinco anchos en once idiomas y el contraste
control probar_modos_cuerpo.js node tools/probar_modos_cuerpo.js "$PUERTO"
echo; echo "════════ el juego «Tenerife Go a través del tiempo»: la tarjeta de la bienvenida, la del Inicio de los tres modos y el cuadro de «Más» ════════"
# Desde el 1 de enero de 2027 (nota 175). El boton del juego estaba en «Cuenta», y con un modo puesto, en el movil, no
# salia en ningun sitio: «Cuenta» ya no se abre alli, y ningun control lo veia (el de probar_perfil.js lo miraba sin modo).
# Sus tres puertas, en los once idiomas y de 320 x 568 a 1280 x 800: que caben, que abren el juego, que sin conexion no
# sacan de la app y lo dicen, y que en la app de las tiendas no sale ninguna
control probar_juego.js node tools/probar_juego.js "$PUERTO"
echo; echo "════════ lo que queda encima de cada panel del mapa, en un iPhone y en un Android ════════"
# Desde el 20 de noviembre de 2026 (prueba de los dos moviles, bloque 3): la Leyenda, el 🏆, la ⓘ y los enlaces de
# abajo se pintaban encima del panel de guaguas, y en el iPhone el panel subia por debajo de la barra de arriba, con
# su ✕ sin poder tocarse. Diez paneles en los dos moviles: nada encima, su borde de arriba a la vista y su ✕ tocable.
control probar_superposiciones.js node tools/probar_superposiciones.js "$PUERTO"
# El cartel de «sin conexión» no tapa ningun boton (nota 155): cada pantalla sin red, en el movil, en pantalla grande y con
# cada modo; y con la hora del telefono encima de la pagina.
control probar_cartel.js node tools/probar_cartel.js "$PUERTO"
echo; echo "════════ el mapa del arranque sin teselas: a la isla ════════"
# Desde el 20 de noviembre de 2026 (prueba de los dos moviles, bloque 4): con cobertura mala o un wifi sin internet, el
# movil dice que hay red y las teselas de OSM no llegan; el mapa se quedaba gris. Sin teselas, a la isla sola; con
# ellas, en las calles; si falla una de cada tres, tambien en las calles.
control probar_sin_teselas.js node tools/probar_sin_teselas.js "$PUERTO"
echo; echo "════════ detalles de pantalla en un iPhone y un Android: el buscador, el asistente, los avisos ════════"
# Desde el 20 de noviembre de 2026 (prueba de los dos moviles, bloque 7): el contador del buscador encima de la lista,
# el aro dorado dentro de la pildora, la caja del asistente dentro de la barra de inicio del iPhone, «Abriendo el mapa
# de la isla…» en rojo y los alert() del navegador, que en el iPhone salen como ventana del sistema.
control probar_detalles_movil.js node tools/probar_detalles_movil.js "$PUERTO"
echo; echo "════════ los numeros de los grupos del mapa se leen ════════"
# Desde el 20 de noviembre de 2026 (prueba de los dos moviles, bloque 6; Jerome: «Con el negro se nota mas los
# numeros»): la cifra dorada sobre un circulo dorado casi transparente se leia a 1,24:1 sobre tierra. Con el circulo
# oscuro, 4,5:1 o mas con blanco debajo (lo peor que puede haber) y con negro, en los tres tamanos.
control probar_contraste_grupos.js node tools/probar_contraste_grupos.js "$PUERTO"
echo; echo "════════ cada lugar por su nombre y cada categoria por su rotulo, preguntados al asistente en los once idiomas ════════"
# Desde el 20 de octubre de 2026: en castellano no encontraba 170 de los 980
# lugares por su nombre, y en chino 638. Ningun control se lo preguntaba.
# Y cada categoria del menu por su rotulo: tres no las conocia.
control probar_nombres.js node tools/probar_nombres.js "$PUERTO"
echo; echo "════════ avisos de AEMET: el lector, con copias reales de AEMET ════════"
# Desde el 12 de octubre de 2026. La pildora de avisos estuvo meses sin salir
# nunca y nadie lo vio: «no hay avisos» y «no funciona» se pintaban igual.
control probar_avisos_aemet.py python3 tools/probar_avisos_aemet.py
echo; echo "════════ avisos de AEMET en la app, en los once idiomas ════════"
# Desde el 21 de octubre de 2026 van en el boton del mar 🌊, y un costero quita
# de «Báñese hoy aquí» las playas de su zona (contorno oficial de AEMET).
control probar_avisos.js node tools/probar_avisos.js "$PUERTO"
echo; echo "════════ el panel del mar: la advertencia de la bandera, siempre, y cada dato con su hora ════════"
# Desde el 24 de diciembre de 2026 (nota 153). Con la prevision por costas caida, el panel recomendaba tres playas y
# perdia la advertencia de la bandera y el socorrista; y las playas «de ahora» podian ser de cinco horas antes.
# Tambien, que salga entero al abrirlo con mala cobertura y que lo caducado se quite al desbloquear el movil. Y desde
# el 25 (Jerome: «quítalo»), que de noche no recomiende ninguna playa ni mande a nadie al agua, y que
# las playas se pidan al abrir el 🌊 y no en cada arranque: eran 192 consultas de las 10.000 que Open-Meteo da al dia por conexion.
control probar_mar.js node tools/probar_mar.js "$PUERTO"
echo; echo "════════ rutas: guaguas a hora fija y lo que se ve al usarlas, en los once idiomas ════════"
# Desde el 12 de octubre de 2026. Ningun control pedia una ruta: de noche
# «A→B» decia que no habia guagua entre La Laguna y el Puerto de la Cruz, con
# la frase de la guagua del Teide, y varios textos salian en castellano.
control probar_rutas.js node tools/probar_rutas.js "$PUERTO"
echo; echo "════════ la direccion de «A→B»: sugiere la app, y a Nominatim solo se le pregunta cuando se pide ════════"
# Desde el 4 de diciembre de 2026 (nota 102; auditoria del 4-12, A3). La caja preguntaba a Nominatim a cada
# pausa al escribir, y su politica de uso lo prohibe. Con un Nominatim de mentira: ni una peticion mientras se
# escribe, una por busqueda pedida, 1 s entre dos, nada dos veces, el interruptor, sin conexion y los once idiomas.
control probar_direcciones.js node tools/probar_direcciones.js "$PUERTO"
echo; echo "════════ las guaguas: cada línea en su sentido, dónde subir y bajar, los globos, el teclado y «Cómo moverse» ════════"
# Desde el 7 de diciembre de 2026 (nota 121, la lectura de las guaguas). El planificador iba hacia atrás en las
# circulares; la tarjeta de A→B no decía dónde subir ni dónde bajar, y al cambiar de idioma se quedaba en «Calculando…»;
# los globos cerrados, en el idioma de antes; sin teclado; sin datos/titsa.js, «no hay paradas»; una parada del
# buscador sin marcador; «Paradas cerca» de las secuencias, con paradas y líneas de menos; y en «Cómo moverse», un
# teléfono que no sale en ninguna fuente.
control probar_guaguas.js node tools/probar_guaguas.js "$PUERTO"
echo; echo "════════ Las fiestas: el orden del año, todo su mes las que solo tienen mes, y el teclado ════════"
# Desde el 24 de diciembre de 2026 (nota 151): ese día, la Navidad salía la última de la lista, y Intro y Espacio no
# hacían nada en ninguna fila.
control probar_fiestas.js node tools/probar_fiestas.js "$PUERTO"
echo; echo "════════ A→B: la carretera cortada de Teno, las líneas fuera de servicio, el resultado viejo y las estaciones ════════"
# Desde el 19 de diciembre de 2026. Un informe sobre la web publicada: de Buenavista al Faro de Teno, 28 min en coche
# por la TF-445, cortada desde el 29 de octubre, y la 369, fuera de servicio; al cambiar el destino, el resultado de
# antes; y «Estación de Guaguas de Costa Adeje», nada. Con un OSRM y un Nominatim de mentira, en los once idiomas.
control probar_ab.js node tools/probar_ab.js "$PUERTO"
# De A a B con dos transbordos (nota 155, 25-12-2026): cada viaje entre los pueblos de la app, guagua a guagua, contra el
# fichero de TITSA; la tarjeta en los once idiomas; y que un fallo ahi no quite el plan de siempre.
control probar_dos_transbordos.js node tools/probar_dos_transbordos.js "$PUERTO"
# Lo que hace falta saber antes de ir (nota 164, 26-12-2026; Jerome, sobre la web publicada): las fichas de lo cerrado
# seguian con «Cómo llegar en coche», directo a Punta de Teno, y A→B no decia que en la 355 de las 10:50 suben primero los
# de la entrada al barranco de Masca. Todas las fichas, una a una; al reabrir; los cuatro estilos; A→B en coche hasta donde
# se deja; y cada salida de la 355 y la 462, la 673, que pide reserva, y la unica vuelta de la 342 y la 348.
control probar_llegar.js node tools/probar_llegar.js "$PUERTO"
echo; echo "════════ «He olvidado mi contraseña»: pedir el enlace, volver del correo y poner la nueva ════════"
# Desde el 4 de diciembre de 2026 (nota 105; auditoria del 4-12, A4). Quien olvidaba la contraseña perdia la
# cuenta. Con un Supabase de mentira: lo que se le pide y con que direccion de vuelta, lo que se dice despues,
# la sesion fuera de la barra de direcciones, la contraseña nueva con sus reglas, el enlace caducado, la pagina
# recargada a medias, los once idiomas y la frase de la politica de privacidad.
control probar_recuperar.js node tools/probar_recuperar.js "$PUERTO"
echo; echo "════════ La página de la cuenta: la escena, la hoja y la entrada de la bienvenida ════════"
# Desde el 5 de diciembre de 2026 (nota 105; Jerome: «la página debe estar más guapa»). La cuenta es una página:
# arriba la escena, que escribe tools/escena_cuenta.py (aquí se mira que index.html lleva la suya); abajo, la
# hoja. En el navegador: cada pantalla con su título, sus pestañas y su botón; el dibujo, que cabe y no pisa el
# nombre en ningún tamaño, tampoco en un iPhone con lo que le tapa el teléfono (la barra de arriba y la raya de
# abajo) ni, sin conexión, con el cartel de la app encima; la ✕; el ojo de las contraseñas; los once idiomas a
# 320 px; el contraste; lo que se mueve y lo que no cuando se pide menos movimiento; y la entrada de la bienvenida.
control escena_cuenta.py python3 tools/escena_cuenta.py --comprobar
control probar_cuenta.js node tools/probar_cuenta.js "$PUERTO"
echo; echo "════════ «Organice su día» entero, en los once idiomas, con los tramos calculados ════════"
# Desde el 13 de octubre de 2026: el tiempo entre paradas era un rotulo fijo
# («En guagua ~25 min» para cualquier tramo) y varios titulos salian sin traducir.
control probar_organiza.js node tools/probar_organiza.js "$PUERTO"
# Desde el 7 de diciembre de 2026 (la lectura del planificador linea por linea, tanda L2): sus botones con el dedo, con
# el teclado y con un lector de pantalla. «📍 Ver mapa» dejaba el panel de Rutas encima del mapa, «⭐+» no subia los
# favoritos a la cuenta y «🔄 Otro» sin otro no decia nada.
control probar_organiza_botones.js node tools/probar_organiza_botones.js "$PUERTO"
echo; echo "════════ el estado de los lugares: lo cerrado, ni en el planificador ni en ninguna sugerencia ════════"
# Desde el 30 de octubre de 2026 (Jerome: «Regla general, sin excepciones por
# nombre»): estado, fuente y verificado en la ficha de cada lugar.
control probar_estado.js node tools/probar_estado.js "$PUERTO"
echo; echo "════════ instalar la app: el banner y sus pasos, en Safari y en el navegador de otra app ════════"
# Desde el 31 de octubre de 2026. Jerome, desde Instagram en el iPhone: «no
# podemos instalar nada», y el banner no se iba al pulsar «Instalar».
control probar_instalar.js node tools/probar_instalar.js "$PUERTO"

echo "════════ lo que pide Google Play (LANZAMIENTO-PLAY.md, Fase 1), en un navegador ════════"
# Desde el 16 de octubre de 2026: la tienda fuera de la vista y el boton de
# administrador en la cuenta, y lo que vaya entrando de la Fase 1.
control probar_play.js node tools/probar_play.js "$PUERTO"
echo "════════ la contraseña al crear la cuenta: 8 caracteres y no filtrada (Have I Been Pwned) ════════"
# Desde el 10 de noviembre de 2026 (Jerome, «B»): el plan gratuito de Supabase no trae la comprobación de
# contraseñas filtradas, así que la hace la app, por k-anonimato: solo salen 5 caracteres de la huella.
control probar_contrasena.js node tools/probar_contrasena.js "$PUERTO"
echo "════════ borrar-cuenta.html, al dia con sus textos y con los botones de la app ════════"
# La pagina que pide Google Play (1.2) cita los botones de la app en cada
# idioma; si uno cambia de nombre y no se vuelve a generar, para aqui.
control generar_borrar_cuenta.py python3 tools/generar_borrar_cuenta.py --comprobar
echo "════════ la politica de privacidad: el panel y privacidad.html, al dia y de la misma pasada ════════"
# 1.3: los dos salen de idiomas/privacidad y citan botones y etiquetas de la
# app; si alguno cambia y no se vuelve a generar, para aqui.
control generar_privacidad.py python3 tools/generar_privacidad.py --comprobar
# 4b de la nota 48 (16-11-2026): la página de los enlaces rotos, desde idiomas/404
control generar_404.py python3 tools/generar_404.py --comprobar
echo "════════ la politica de seguridad de contenido (CSP): la de la app y la de sus tres paginas fijas ════════"
# Desde el 6 de diciembre de 2026 (auditoria del 4-12, B3 y B4). La de index.html dejaba hablar con el proyecto
# de Supabase de cualquiera («*.supabase.co»), y 404.html, borrar-cuenta.html y privacidad.html no llevaban
# ninguna. En los ficheros y en un navegador: cada pagina funciona con su politica, y la politica manda.
control probar_csp.js node tools/probar_csp.js "$PUERTO"

echo "════════ la app para las tiendas (App Store): app/www/ montado, el modo nativo en un navegador y la ficha ════════"
# Desde el 21 de octubre de 2026 («P4»): la misma PWA dentro de Capacitor.
# app_preparar.js monta app/www/ y coteja que lleva todo lo que la app pide
# y que las plantillas de iOS (permisos en los once idiomas, privacidad,
# icono, arranque) son las de hoy; probar_app.js abre app/www/ con la marca
# TGO_NATIVO en Chromium (sin service worker, sin banner, sin push, datos
# vivos primero y los de dentro sin red) y la raiz sin ella (nada cambia);
# auditar_app_store.js coteja la ficha de la tienda con los limites de Apple
# y con las cifras de hoy. probar_app.js sirve app/www/ en PUERTO+1.
control app_preparar.js node tools/app_preparar.js --comprobar
control probar_app.js node tools/probar_app.js "$PUERTO"
control auditar_app_store.js node tools/auditar_app_store.js
# La ficha en el formato de `fastlane deliver` (la App Store sin Mac): las once
# localizaciones, cada fichero dentro de su limite, las capturas si las hay.
control app_store_metadata.js node tools/app_store_metadata.js --comprobar
# La ficha de Google Play (desde el 30 de octubre de 2026): la de la App Store
# sin la frase de los patrocinados (en Play, «sin anuncios» mientras no haya
# ninguno), la breve del texto promocional y los limites de Play.
control google_play_ficha.js node tools/google_play_ficha.js

echo "════════ erratas al transliterar al cirilico ════════"
control auditar_cirilico.py python3 tools/auditar_cirilico.py
echo; echo "════════ texto que se queda en el idioma de arranque ════════"
control auditar_arranque.js node tools/auditar_arranque.js "$PUERTO"
echo; echo "════════ texto que no cambia al cambiar de idioma ════════"
control auditar_sin_traducir.js node tools/auditar_sin_traducir.js "$PUERTO"
echo; echo "════════ texto de un idioma en el alfabeto de otro ════════"
control auditar_escrituras.js node tools/auditar_escrituras.js "$PUERTO"
echo; echo "════════ lo que se ve en pantalla, en los once idiomas (paneles y fichas) ════════"
control barrido_pantallas.js node tools/barrido_pantallas.js "$PUERTO"
echo; echo "════════ los tours con Jérôme (el de la app, el del cielo y el de «Su cuerpo»), enteros, en los once idiomas y cuatro moviles ════════"
# Desde el 11 de octubre de 2026: el tour lo recorre de verdad, paso a paso.
# Sus textos estuvieron un mes en listas que ningun control leia.
# Desde el 10 de noviembre de 2026 son tres, con un presentador (modulos/guia.js):
# el personaje, el menu de visitas, la voz, «reducir movimiento» y sin el modulo.
# El de «Su cuerpo», ademas, no cambia de vista, no abre hojas, no pide datos y no
# escribe en lo guardado; y sin navegador se mira que cada texto pedido exista.
control auditar_tour.js node tools/auditar_tour.js "$PUERTO"
echo; echo "════════ el cielo de Tenerife: textos, catalogo, calculos contra el IMCCE y la IMO, y sin conexion ════════"
# Desde el 17 de octubre de 2026. El panel se carga al abrirlo
# (modulos/cielo.js) y todo lo que ensena se calcula en el movil: ningun otro
# control lo abre, y una hora mal calculada no da error, da una hora.
control auditar_cielo.js node tools/auditar_cielo.js "$PUERTO"
# «Dónde ir» enseña lo que avisa hoy la ficha de cada sitio (nota 161, 25-12-2026): el planetario del museo, cerrado, salia como
# el plan de las noches nubladas. Una sola frase, la de la ficha, en los once idiomas.
control probar_cielo_sitios.js node tools/probar_cielo_sitios.js "$PUERTO"
# «Ver en el mapa del cielo», las 375 filas del catalogo una a una (nota 161): 103 abrian otra ficha o una vacia, y cuatro
# variables estaban en el punto 0,0 del cielo. Todo eran numeros, y ningun control lo veia.
control probar_cielo_mapa.js node tools/probar_cielo_mapa.js "$PUERTO"
# La historia de Teide 1 (nota 161): donde esta, las cifras, que acertar la pregunta no apunte que alguien haya mirado al cielo,
# lo que se guarda (el dia, en el movil) y que nada diga que el IAC colabora con la app.
control probar_teide1.js node tools/probar_teide1.js "$PUERTO"
# La brujula de «Apunte al cielo» y de «¿Qué estoy viendo?» (nota 166, 26-12-2026): tocar y levantar el movil en medio segundo
# dejaba el cielo girado, hasta 124 grados, el rato entero y sin decirlo. Un iPhone simulado, que da los datos como WebKit.
control probar_brujula.js node tools/probar_brujula.js "$PUERTO"
# Que lo del cielo se encuentre (nota 166): la lupa de la app no sabia nada del cielo, «Esta noche» eran diez pantallas sin indice y
# los modos de «Apunte al cielo», cuatro redondos sin una palabra. Las palabras en los once idiomas, y a su sitio.
control probar_cielo_encontrar.js node tools/probar_cielo_encontrar.js "$PUERTO"
# Lo que la carta pinta, pixel a pixel (nota 166): la Via Lactea aclaraba media esfera, la de fuera, y dejaba oscuros sus bordes; y
# el suelo acababa en escalones de diez pixeles. Todo eran cuentas bien hechas, y ningun control miraba el dibujo.
control probar_cielo_pintura.js node tools/probar_cielo_pintura.js "$PUERTO"
echo; echo "════════ el perfil y los avatares ════════"
# Desde el 22 de octubre de 2026. Los avatares (235 desde el 23, con los 36
# paises de Europa, y 49 de oro) son SVG escritos a mano que la app pinta con
# innerHTML: ninguno puede llevar nada que se ejecute, y ningun otro control
# abre el catalogo. Y las filas de la pantalla (425 con los de oro), sus
# enganches con la app y lo que nunca puede hacer (sin navegador). Las
# fechas de los de oro, sin navegador: cada tipo de regla, las dos Pascuas, las
# ventanas de varios dias y la excepcion de 2027 del Carnaval. Y la pantalla
# usada de verdad: las regresiones, los de oro con la fecha cambiada, la nube
# con permiso (contra una nube de mentira que se porta como supabase/perfil.sql)
# y su tope, las visitas comprobadas en el mapa, los 284 avatares, los once
# idiomas a tres anchos y los de oro en cinco estados.
control auditar_perfil.js node tools/auditar_perfil.js
control probar_fechas_oro.js node tools/probar_fechas_oro.js modulos/avatares.js
control probar_perfil.js node tools/probar_perfil.js "$PUERTO"
echo; echo "════════ «Su cuerpo»: el dibujo y la pestaña Cuerpo del perfil, en los once idiomas ════════"
# Desde el 31 de octubre de 2026 (modulos/cuerpo.js), y desde el 1 de noviembre dentro de la
# pestaña Cuerpo del perfil. El dibujo, sin navegador: cada opcion del aspecto da un SVG sano y lo
# guardado se valida. La pestaña, de verdad: los once idiomas, anotar, el aspecto y el personaje
# en pequeño, lo guardado roto, los 533 ejercicios, las hojas con el perfil inerte, el «atras» y
# el Escape del perfil, sin el modulo, con versiones de antes, y un fichero de ejercicios
# manipulado que no ejecuta nada.
control probar_figura.js node tools/probar_figura.js
control probar_cuerpo.js node tools/probar_cuerpo.js "$PUERTO"
# (8-11-2026, bloque 5) la costa del esquema de «Cruce la isla», contra los limites municipales, y el trazado del GR 131 si lo hay
control cuerpo_isla.py python3 tools/cuerpo_isla.py --comprobar
control gr131_trazado.py python3 tools/gr131_trazado.py --comprobar
# (8-11-2026, bloque 8) el fondo del mapa de «Cruce la isla»: los dos WebP y su .json, pintados con el relieve,
# el mapa OSM, la costa y la herramienta de hoy, y en la proyeccion del modulo (solo sumas sha256: no pinta nada)
control cuerpo_isla_relieve.py python3 tools/cuerpo_isla_relieve.py --comprobar
# (12-11-2026) el video de cada ejercicio (modulos/entrenador.js: Jérôme, el entrenador; notas 32 y 33): el modulo es el
# de sus fuentes, cada coreografia con su ficha sin cambiar, cada video entero y cuadro a cuadro en dos idiomas y desde
# sus dos vistas, la voz, y en la app la ficha con video y sin el
control auditar_entrenador.js node tools/auditar_entrenador.js "$PUERTO"
# (19-12-2026, notas 142 y 143) los tirones del entrenador: medidos en cuatro fases del cuadro y comparados con lo
# apuntado (tools/entrenador/pruebas/tirones-apuntados.json); sale con 1 si alguna coreografia empeora en alguna medida
control tirones.js node tools/entrenador/pruebas/tirones.js
echo; echo "════════ la isla en 3D: el relieve, los textos y la vista de verdad en un movil emulado, sin conexion ════════"
# Desde el 31 de octubre de 2026. El relieve (mapa/tenerife-relieve*.png y
# .json) lo hace tools/relieve_construir.py desde el MDT05 del IGN
# (tools/relieve_ign.py) o, si no sale, desde el Copernicus DEM (el workflow
# generar-relieve.yml) y lo coteja --comprobar, con su huella en sw.js e
# index.html. La vista se carga al tocar «3D» (modulos/isla3d.js) y
# ningun otro control la abre: sin relieve, que el boton no sale y no se pide
# nada; con el, la vista de verdad: los gestos, la luz y las sombras, los
# idiomas, «atras», sin red, WebGL 1 y la GPU que se pierde.
control relieve_construir.py python3 tools/relieve_construir.py --comprobar
# relieve_ign.py solo corre en el workflow, que tiene red: aqui, que se puede cargar
control relieve_ign.py python3 -c "import sys; sys.path.insert(0, 'tools'); import relieve_ign"
control auditar_isla3d.js node tools/auditar_isla3d.js "$PUERTO"
echo; echo "════════ emergencias (SOS): textos, fuentes, enlaces, y el panel de verdad en los once idiomas y sin conexion ════════"
# Desde el 22 de octubre de 2026. El panel se carga al abrirlo
# (modulos/emergencias.js); el 112 vive en el armazon y tiene que llamar
# aunque el modulo no llegue. Ninguna guia sin sus fuentes.
control auditar_emergencias.js node tools/auditar_emergencias.js
control probar_emergencias.js node tools/probar_emergencias.js "$PUERTO"
# Y sus cuatro robots, apagados hasta comprobarlos (la nota PARA-CLAUDE-CODE-SOS,
# bloque 3): cada uno contra su canal de prueba, sin red. Si algo no cuadra,
# no escriben. El vigia no escribe en la app: avisa con una incidencia.
control sismos_ign.py python3 tools/sismos_ign.py --probar
control semaforo_involcan.py python3 tools/semaforo_involcan.py --probar
control alertas_canarias.py python3 tools/alertas_canarias.py --probar
control vigia_sos.py python3 tools/vigia_sos.py --probar
# El vigia de TITSA (22 de noviembre de 2026): el dia 22 de cada mes mira el GTFS oficial de las guaguas y avisa con
# una incidencia si no puede leerlo, si caduca, si cambia la licencia o si la red ya no es la de la app. Sus controles,
# sin red: cada forma de no llegar a los datos es una alarma, nunca un silencio; y el flujo, que avisa aunque se caiga.
control vigia_titsa.py python3 tools/vigia_titsa.py --probar
# El vigia de los estados (11 de diciembre de 2026, notas 97 y 99 rehechas): los lunes mira las fuentes de los lugares
# con estado (cerrado, restringido, solo con reserva o abierto con aviso) y avisa con una incidencia si cambian, si no
# se pueden leer o si llevan demasiado sin comprobarse. Sus controles, sin red: cada forma de no llegar es un aviso o
# una alarma, nunca un silencio, y lo que no es un aviso de la ficha (menus, noticias) no salta.
control vigia_estados.py python3 tools/vigia_estados.py --probar
# Los horarios de las guaguas de pocas salidas (nota 122, 8 de diciembre de 2026): el robot de todos los dias
# rehace datos/titsa-horarios.json con el GTFS de TITSA. Sus controles, sin red: con un GTFS pequeño de prueba, cada
# viaje en su sentido, los niveles (aviso, alarma), que con alarma no escribe, y su flujo.
control gtfs_horarios.py python3 tools/gtfs_horarios.py --probar
# Los recorridos de las lineas de frecuencia con sus dos sentidos (nota 128, 12 de diciembre de 2026): los rehace con el
# GTFS de TITSA tools/gtfs_recorridos.py, que no corre solo. Sus controles, sin red: con un GTFS pequeño de prueba sobre
# una copia de datos/titsa.js, cada sentido y su lista, sus tiempos, las restricciones, el catalogo, y otra vez lo mismo.
control gtfs_recorridos.py python3 tools/gtfs_recorridos.py --probar
# Y el robot que rehace los recorridos con ellas (nota 136), que no estaba aqui: sus controles, con pasos de mentira en
# una carpeta aparte (17 de diciembre de 2026: con las cifras de la documentacion, que pone al dia y deja como estaban).
control robot_recorridos.py python3 tools/robot_recorridos.py --probar
# Las lineas que TITSA tiene en su GTFS y la app no (19 de diciembre de 2026: las urbanas de Granadilla, la 464, la 487
# y la 673): las mete tools/gtfs_lineas_nuevas.py, que no corre solo. Sus controles, sin red, con un GTFS de mentira sobre
# una copia de datos/titsa.js: todos los viajes enteros, el ramal de un solo viaje, las puntas, sin horas de paso, que lo
# escrito es JavaScript, otra vez lo mismo, y lo que tiene que parar.
control gtfs_lineas_nuevas.py python3 tools/gtfs_lineas_nuevas.py --probar
echo; echo "════════ «Antes de salir» y «Mi coche y mi posición»: en los once idiomas, lo que se toca y sin conexion ════════"
# Desde el 20 de noviembre de 2026. Los dos se cargan al abrirlos (modulos/antes.js y
# modulos/micoche.js); el del coche, tambien tras arrancar si hay un coche guardado.
control probar_antes_coche.js node tools/probar_antes_coche.js "$PUERTO"
echo; echo "════════ el «Pase de viaje» (gratis por ahora): «¿Qué estoy viendo?», las rutas en coche con audio y la busqueda del tesoro ════════"
# Desde el 21 de noviembre de 2026. Se carga al abrirlo (modulos/pase.js) y «¿Qué estoy viendo?»
# al entrar en el (modulos/horizonte.js, que lee el relieve de «La isla en 3D»). Las tablas en los
# once idiomas, las cimas de las otras islas con sus reseñas del IGN, las paradas de las rutas,
# lugares de la app; y lo que se toca, en un movil emulado, con OSRM de mentira y sin conexion.
# El contorno del mapa pequeño lo comprueba este mismo control en el navegador; volver a sacarlo
# (tools/pase_contorno.py) solo hace falta si cambia el relieve.
control probar_pase.js node tools/probar_pase.js "$PUERTO"
echo; echo "════════ las cifras, rectas en toda la app (la letra de los titulos las traia de estilo antiguo) ════════"
# Desde el 21 de noviembre de 2026 (Jérôme: «Si es un sí pues si»). Una regla de index.html; el control mira que
# esta, que nada se la quita, que la letra tiene «lnum» y, en la app servida, que las cifras salen rectas.
control probar_cifras_rectas.js node tools/probar_cifras_rectas.js "$PUERTO"
echo; echo "════════ las letras de los diez idiomas, en las fuentes de la app ════════"
# Desde el 18 de diciembre de 2026 (Jérôme: «arreglos reales»). DM Sans no tiene cirilico y nadie lo miraba: el bulgaro
# salia con la letra de cada movil, y lo que cabia en la nube no cabia en un iPhone. Las letras de los textos de la
# app, en las dos familias; los ficheros de vendor/fuentes.css; y su huella en sw.js, para que una hoja nueva llegue.
control auditar_letras_fuentes.js node tools/auditar_letras_fuentes.js --todo
echo
# Los rotos van PRIMERO y con su propio nombre: son los que no han mirado nada.
[ "$rotos" = 0 ] || echo "*** $rotos control(es) QUE NO SE PUDIERON EJECUTAR (pip install -r tools/requisitos.txt) ***"
[ "$fallos" = 0 ] || echo "*** $fallos bloque(s) con fallo:$fallidos ***"
[ "$fallos" = 0 ] && [ "$rotos" = 0 ] && echo "AUDITORIA EN VERDE"
exit $((fallos + rotos))
