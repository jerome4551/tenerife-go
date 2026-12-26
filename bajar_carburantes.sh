#!/usr/bin/env bash
# bajar_carburantes.sh AMBITO SALIDA — baja los precios oficiales del Ministerio para los robots de las gasolineras.
#
#   bash tools/bajar_carburantes.sh 38 precios.json      la provincia de Santa Cruz de Tenerife (precios-gasolineras.yml)
#   bash tools/bajar_carburantes.sh 05 registro.json     Canarias entera (registro-gasolineras.yml)
#
# DESDE EL 26 DE DICIEMBRE DE 2026 (Jérôme: «Quiero un arreglo no un parche temporal»). El Ministerio dejó de contestar
# a los servidores de GitHub el 9 de diciembre, y a un móvil le contesta. Los dos robots lo pedían desde GitHub, cada
# uno con su copia de estas líneas. Ahora los dos pasan por aquí, y se pide primero desde Europa:
#
#   1. El puente: la función precios-carburantes del proyecto de Supabase de Tenerife Go, fijada en Irlanda (x-region:
#      eu-west-1). Se entra con el pase que GitHub firma en cada pasada (OIDC, «id-token: write» en el flujo): no hay
#      ninguna clave guardada. Probado antes de ponerlo: 10 de 10.
#   2. Si el puente falla, el Ministerio directamente, como siempre, en sus dos dominios.
#
# Escribe SALIDA solo si ha llegado algo entero; si no, sale con 1 y no la toca. Que los datos sean buenos (fecha de hoy,
# gasolineras de la app) lo mira después tools/precios_gasolineras.py. Lo prueba tools/probar_puente_gasolineras.mjs.
set -uo pipefail
AMBITO="${1:-}"; SALIDA="${2:-}"
case "$AMBITO" in
  38) RUTA="PreciosCarburantes/EstacionesTerrestres/FiltroProvincia/38" ;;
  05) RUTA="PreciosCarburantes/EstacionesTerrestres/FiltroCCAA/05" ;;
  *) echo "Uso: bajar_carburantes.sh 38|05 SALIDA" >&2; exit 2 ;;
esac
[ -n "$SALIDA" ] || { echo "Uso: bajar_carburantes.sh 38|05 SALIDA" >&2; exit 2; }
PUENTE="https://aupjvdrubjytryzqirdn.supabase.co/functions/v1/precios-carburantes"
PARA="precios-carburantes.tenerifego.app"
PAUSA="${CARBURANTES_PAUSA:-15}"
TMP=$(mktemp -d); trap 'rm -rf "${TMP:?}"' EXIT

llegado() { mv "$TMP/cuerpo" "$SALIDA" && echo "Descargado de: $1"; exit; }

if [ -n "${ACTIONS_ID_TOKEN_REQUEST_URL:-}" ] && [ -n "${ACTIONS_ID_TOKEN_REQUEST_TOKEN:-}" ]; then
  for i in 1 2 3; do
    [ "$i" = 1 ] || sleep "$PAUSA"
    # un pase nuevo en cada intento: duran minutos
    PASE=$(curl -sS --fail --max-time 20 -H "Authorization: bearer $ACTIONS_ID_TOKEN_REQUEST_TOKEN" \
             "$ACTIONS_ID_TOKEN_REQUEST_URL&audience=$PARA" |
           python3 -c 'import json,sys; print(json.load(sys.stdin)["value"])' 2>/dev/null) || PASE=""
    [ -n "$PASE" ] || { echo "Puente, intento $i: GitHub no ha dado el pase"; continue; }
    echo "::add-mask::$PASE"
    COD=$(curl -sS --max-time 140 -o "$TMP/cuerpo" -w '%{http_code}' -H "Authorization: Bearer $PASE" \
            -H "x-region: eu-west-1" "$PUENTE?ambito=$AMBITO") || COD="sin respuesta ($COD)"
    if [ "$COD" = 200 ] && [ -s "$TMP/cuerpo" ]; then llegado "el puente de Supabase, en Irlanda"; fi
    echo "Puente, intento $i: $COD $(head -c 300 "$TMP/cuerpo" 2>/dev/null | tr '\r\n' '  ')"
  done
else
  echo "Puente: aquí no hay pase de GitHub (falta «id-token: write», o no es GitHub)"
fi

for BASE in "https://energia.serviciosmin.gob.es/ServiciosRestCarburantes" \
            "https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes"; do
  if curl -sS --fail --retry 1 --retry-delay "$PAUSA" --connect-timeout 20 --max-time 60 \
       -H "Accept: application/json" -o "$TMP/cuerpo" "$BASE/$RUTA" && [ -s "$TMP/cuerpo" ]; then
    llegado "$BASE"
  fi
done
echo "::error::No se pudo descargar el registro: ni por el puente ni desde los dos dominios del Ministerio"
exit 1
