# Cabildo de Tenerife · «Centros deportivos y de ocio en Tenerife» (datos abiertos)

Guardado el 1 de diciembre de 2026, a petición de Jérôme («Sí», a la propuesta de las notas 82 y 86). Es un fichero de
**datos de partida**: la app no lo lee.

## 1. Origen y licencia

- **Conjunto**: «Centros deportivos y de ocio en Tenerife», del Cabildo Insular de Tenerife, en su portal de datos
  abiertos (`datos.tenerife.es`). En el catálogo nacional, `datos.gob.es` (ficha
  `l03380011-centros-deportivos-y-de-ocio-en-tenerife`): «Relación de recursos georreferenciados relacionados con el
  deporte y ocio en la isla de Tenerife», en CSV, GeoJSON y GeoPackage, con actualización semestral.
- **Recurso** (el que cita la nota 82):
  `https://datos.tenerife.es/ckan/dataset/9778eb26-533c-438a-8528-c6302c359d42/resource/ae03c796-ca25-42fe-8a7a-d54dc015a437/download/centros-deportivos-y-de-ocio-en-tenerife.csv`
- **Licencia**: **CC BY**, «Creative Commons Attribution», con el enlace de
  `https://opendefinition.org/licenses/cc-by/`, la misma que la del GTFS de TITSA en el mismo portal. Pide reconocer
  la fuente: «Cabildo Insular de Tenerife, datos abiertos (datos.tenerife.es)».
- **Cómo llegó**: desde las sesiones de Claude el portal no deja bajarlo (sale su página de bloqueo). Lo bajó Jérôme y
  lo subió al chat el 1 de diciembre de 2026.

## 2. El fichero, tal cual

`centros-deportivos-y-de-ocio-en-tenerife.csv`, sin tocar ni un byte:

- 247.216 bytes; sha256 `9c4d0d63878f856f1ad297a9ddc229913da08ba24ae69152abecc103076c3153`.
- UTF-8 con BOM, separado por comas, fin de línea LF.
- 1.168 filas, más la cabecera, y 18 columnas: `actividad_tipo`, `nombre`, `tipo_via_codigo`, `tipo_via_descripcion`,
  `direccion_nombre_via`, `direccion_numero`, `direccion_codigo_postal`, `municipio_codigo`, `municipio_nombre`,
  `referencia`, `web`, `email`, `telefono`, `fax`, `longitud`, `latitud`, `fecha_creacion` y `fecha_actualizacion`.
- 31 municipios y 9 tipos. De tipo «parque deporte urbano» hay 64 filas: 36 «Parque calistenia», 14 «Gimnasio al aire
  libre», 1 «Gimnasio aire libre» y 13 parques con otros nombres.
- Las altas van del 9 de mayo de 2016 al 27 de septiembre de 2024, y la última actualización de una fila es del 14 de
  noviembre de 2024.

## 3. Para qué sirve

- Los **once puntos** de los parques de calistenia de los bloques 6a y 6b salen de sus filas «Parque calistenia». La
  fuente de cada uno en `datos/verificado.json` cita su fila: la dirección, la coordenada y la fecha de alta. Los
  otros cuatro son marcadores de Jérôme.
- Es la base de los bloques que siguen (del 6c al 6e).

## 4. Reglas

1. Es un fichero de trabajo. No se enlaza desde `index.html` ni entra en `sw.js`, y no viaja en la app:
   `tools/app_preparar.js` solo copia los datos de su lista.
2. Ningún lugar entra, cambia o se borra por una fila de este fichero sin mirarla y sin el OK de Jérôme. Una fila dice
   dónde está una instalación según el Cabildo, no si está abierta ni cómo es.
3. Trae la web, el correo y el teléfono de muchas instalaciones, como los publica el Cabildo. La app no los copia de
   aquí.
4. Si el portal publica una versión nueva, entra en un commit aparte, con su huella y su fecha en este fichero.
