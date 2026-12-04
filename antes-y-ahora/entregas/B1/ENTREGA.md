# B1 · Los Cristianos y Arona — entrega

Sesión del chat del 4-12-2026 (la que hizo todos los bloques, `B1` a `B8`). Rama `fotos-autorizaciones`.

## Estado

**Hecho**: las 11 historias de Los Cristianos y Arona, leídas en sus fuentes y en los once idiomas; los 3 puzzles con
las fotos de Jerome (sus ficheros en `fotos/`, con su sha256); los 7 puzzles aéreos preparados (punto, vuelo, fotograma
cuando se sabe, enlace al visor, crédito); «su foto» con sus dos zonas (Los Cristianos y el Teide).

**Falta**: bajar las fotos aéreas del CNIG (esta sesión no tiene internet para programas: lista en
`../B2/DESCARGAS-CNIG.md`), los originales de Jerome para la copia de 2000 px y tres decisiones de Jerome (abajo).

## Los puzzles

| Puzzle | Sitio (ficha) | Foto | Historia |
|---|---|---|---|
| `aa-arona-aire` | Arona (`ciudad-arona`) | por bajar (CNIG) · Interministerial | «Los Cristianos y Arona» (hecho histórico) |
| `aa-las-americas-aire` | Playa de las Américas (`playa-americas`) | por bajar (CNIG) · Interministerial | «El despegue del sur» (hecho histórico) |
| `aa-las-galletas-aire` | Las Galletas (`nucleo-las-galletas`) | por bajar (CNIG) · Interministerial | «Galletas que no son de comer» (dato curioso) |
| `aa-los-cristianos-aire-1982` | Los Cristianos (`nucleo-los-cristianos`) | por bajar (CNIG) · Interministerial 1982 | «El temporal de 1979» (hecho histórico) |
| `aa-los-cristianos-aire-1984` | Los Cristianos (`nucleo-los-cristianos`) | por bajar (CNIG) · Nacional 1984 | «Los suecos que vinieron al sol» (dato curioso) |
| `aa-los-cristianos-aire-1989` | Los Cristianos (`nucleo-los-cristianos`) | por bajar (CNIG) · Costas 1989 | «De caserío a ciudad» (hecho histórico) |
| `aa-los-cristianos-aire-2002` | Los Cristianos (`nucleo-los-cristianos`) | por bajar (CNIG) · Quinquenal 2002 | «Piratas en el puerto» (leyenda) |
| `aa-los-cristianos-bahia-hoy` | Los Cristianos (`puerto-los-cristianos`) | lista (foto de Jerome, fotos/aa-los-cristianos-bahia-hoy.jpg) | «El puerto de las islas» (hecho histórico) |
| `aa-los-cristianos-cardones-hoy` | Los Cristianos (`nucleo-los-cristianos`) | lista (foto de Jerome, fotos/aa-los-cristianos-cardones-hoy.jpg) | «Cardones y tuneras» (dato curioso) |
| `aa-los-cristianos-playa-hoy` | Los Cristianos (`nucleo-los-cristianos`) | lista (foto de Jerome, fotos/aa-los-cristianos-playa-hoy.jpg) | «Por qué se llama Los Cristianos» (hecho histórico) |

«Su foto» (`aa-su-foto`): la foto no sale del móvil; si está a menos de 1,5 km del centro de Los Cristianos se cuenta
«Por qué se llama Los Cristianos»; a menos de 9 km del Teide, «Guayota, el demonio del Teide»; si no, «Aún no tenemos la historia de este sitio».

## Las historias

- **Por qué se llama Los Cristianos** (`h-nombre-los-cristianos`, hecho histórico): sin dudas abiertas.
- **El puerto de las islas** (`h-puerto-islas`, hecho histórico): La fuente no dice la frecuencia: no se dice «todos los días».
- **Cardones y tuneras** (`h-cardones`, dato curioso): sin dudas abiertas.
- **El temporal de 1979** (`h-temporal-1979`, hecho histórico): El artículo da dos fechas que no casan (agosto y enero): se dice solo el año. El «Para pensar» dice 1982: si el fotograma elegido es otro año, se cambia.
- **De caserío a ciudad** (`h-caserio-ciudad`, hecho histórico): Pendiente: la fuente primaria (el diccionario de Pedro de Olive, 1865) no se ha encontrado en línea el 4-12-2026.
- **Los Cristianos y Arona** (`h-los-cristianos-arona`, hecho histórico): Verificación 4-12-2026: la fuente dice «administrative centre of the south»; el texto decía solo «centro del sur» y ahora dice «centro administrativo del sur». La etiqueta de la fuente ya no dice «cita a Pedro de Olive»: Olive solo se cita allí para una descripción del siglo XIX, no para esta frase. Corregido en los 11 idiomas.
- **Guayota, el demonio del Teide** (`h-guayota`, leyenda): Respecto al prototipo, solo se añade «Cuenta la leyenda que» en la parte 2, para que se lea como leyenda.
- **El despegue del sur** (`h-despegue-sur`, hecho histórico): La fecha del primer hotel (el Gran Tinerfe) no casa entre los dos artículos (1972 y 1975): no se da.
- **Los suecos que vinieron al sol** (`h-suecos`, dato curioso): sin dudas abiertas.
- **Piratas en el puerto** (`h-piratas-1746`, leyenda): Una sola fuente, de un investigador de leyendas; no se ha encontrado otra de historia. El artículo no dice en qué iglesia estaban.
- **Galletas que no son de comer** (`h-las-galletas`, dato curioso): Lo de la Academia Canaria de la Lengua llega por El Día (traducido por Tenerife Weekly); el texto de la Academia no se ha leído directamente.

## Lo que decide Jerome

1. **Con qué entra la J1**: la propuesta es Los Cristianos (sus 3 fotos y «su foto») ya, y los puzzles aéreos cuando
   estén bajados.
2. **Los «antes» de más de Los Cristianos**: la de 1982 (el temporal) está; se proponen tres más, la de 1984 (los
   suecos), la de 1989 (de caserío a ciudad) y la de 2002 (los piratas), cada una contra el PNOA de 2024.
3. **Su crédito**: «Foto: Jérôme Bourgeois · Tenerife Go» (en los once idiomas en cada JSON). Si prefiere otro, se cambia
   en `../B7/fuente/datos/creditos-idiomas.json` y se genera de nuevo.

## Las fotos de Jerome

Son las copias del prototipo: 1600 × 1200, JPEG, sin metadatos (comprobado). La copia de trabajo pide 2000 px de lado
largo: hacen falta los originales (IMG_3493, IMG_3500 e IMG_3506). Si no llegan, valen las de 1600 px.

## Cambios respecto al prototipo

- Guayota: la segunda parte empieza ahora por «Cuenta la leyenda que», para que se lea como leyenda.
- El temporal de 1979: solo el año (el artículo da dos meses que no casan).
- «De caserío a ciudad»: la fuente primaria (el diccionario de Pedro de Olive, 1865) no se ha encontrado en línea; la
  frase se apoya en Wikipedia.

## Cómo se ha hecho

- Cada frase de cada historia sale de su fuente leída entera el 4-12-2026 (las de Los Cristianos del prototipo, el
  2-12-2026), escrita con palabras propias; las fuentes van en cada parte del JSON (nombre y enlace) y lo leído, frase a
  frase, en `../B7/fuente/notas-historias.md`.
- Los once idiomas ya están dentro de cada JSON (`B7`): traducidos a mano por el chat, sin leer por un nativo
  (`../B7/IDIOMAS.md`).
- «Para pensar» es una propuesta: **Jerome lo ve antes de que entre en la app** (`B8`, apartado 2).
- Los JSON se generan con `../B7/fuente/gen/generar.py` a partir de `../B7/fuente/datos/`: para cambiar un texto, se
  cambia ahí y se vuelve a generar (así el castellano y los otros diez idiomas no se separan).
