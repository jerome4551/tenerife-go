# «Antes y ahora»: lo común a todos los bloques (léase antes de cualquiera)

Tenerife Go, 4-12-2026. Lo que tiene que saber cualquier sesión que trabaje en el puzzle de fotos, para no empezar de
cero. Cada bloque (`B1` a `B8`) dice solo lo suyo y remite aquí.

## 1 · El juego, tal como lo aprobó Jerome

**Lo que quiere Jerome, con sus palabras** (2-12-2026):

> «Quiero un puzzle con cada municipio . […] Cuando termina el puzzle . Unos fin facte de cada lugar . Historia
> hitsoricas ! Aprender que es cada municipio pero haciendo puzzle Fácil , instructivo, adictivo!»

> «Mejor para no hacer su foto en puzzle es tener fotos antiguas y recién en el juego y formando las fotos salen las
> leyendas . Y abajo un modo ejemplo quiere hacer puzzle con tu foto ? Coge un foto de un lugar de Tenerife ! Y te hacemos
> un puzzle y contamos su historia ( si tenemos historia sobre el lugar )»

Y el 4-12-2026: los datos curiosos, los hechos históricos y las leyendas, «si se puede en adecuación con la foto para
dejar algo que pensar a los jugadores».

**Cómo es** (el prototipo, aprobado el 3-12-2026 con un «Perfecto»):

- El juego trae sus fotos, antiguas y de hoy. **Uno por municipio, los 31**, y uno por núcleo o monumento donde haya
  fotos y datos («Municipio y más»: en Arona, Los Cristianos, Las Américas, Las Galletas…).
- Se forma la foto en piezas de puzzle de verdad (12, 24 o 48). **Mientras se forma, su historia sale por partes** en
  una cinta encima del tablero; al acabar, la historia entera, con su fuente y el crédito de la foto.
- **Antes y ahora**: si hay pareja (la antigua y la de hoy desde el mismo sitio), una cortina que se desliza las compara.
- **Para pensar** (nuevo, 4-12): al final de cada historia, una pregunta que hace mirar la foto o pensar en el cambio.
- Abajo, **«¿Quiere hacer un puzzle con su foto?»**: el jugador hace o elige una foto, se corta en piezas y, si tenemos
  la historia de ese sitio, se la contamos. La foto no sale de su móvil.
- Luminoso de día (fondo salvia claro, tarjetas crema, la mesa en verde suave), modo noche con los oscuros de la app,
  sonido con campanas y confeti. Todo en el prototipo privado «Puzzle Antes y ahora».

Los documentos del proyecto «Aplication mapa de Tenerife» que lo cuentan todo: `JUEGOS-PROYECTO.md` (las reglas y las
etapas), `PLAN-JUEGOS.md` (las decisiones), `JUEGOS-PUZZLE-PROTOTIPO.md` (el prototipo y sus historias),
`JUEGOS-FOTOS-INVENTARIO.md` y `JUEGOS-FOTOS-POSTALES.md` (todas las fotos antiguas miradas, una a una) y
`JUEGOS-FOTOS-PERMISOS.md` (los permisos pedidos). Si la sesión no puede leer el proyecto, lo necesario está en estos
bloques.

## 2 · De dónde salen las fotos

**Solo de las fuentes autorizadas de [`../fotos-autorizaciones/README.md`](../fotos-autorizaciones/README.md)**, por el
camino que dice cada una:

| Fuente | Qué | Cómo |
|---|---|---|
| CNIG, Fototeca Digital | Fotos aéreas: vuelos de 1982 a 2002 y el PNOA de 2005 a 2024 | Su visor, `fototeca.cnig.es` |
| BVPB (copias de la FEDAC) | Fotos antiguas de 1864 a 1945 que pasan la regla | La ficha de la BVPB y su PDF: las baja el `B0` (`B0-DESCARGA.md`), y `B3` a `B6` las toman de `entregas/B0/` |
| Biblioteca Nacional (BNE Digital, antes BDH) | Cuatro registros de 1905 | Su visor, `bnedigital.bne.es` (la BDH se integró en BNE Digital: `../fotos-autorizaciones/README.md`, 1.3): también las baja el `B0` |
| Jerome | Las fotos de hoy de Los Cristianos (y las que vaya haciendo) | Las manda él |

**Nunca**: la web de la FEDAC (`fotosantiguascanarias.org`, «Todos los derechos reservados»), Europeana para bajar
(solo para buscar), Wikimedia Commons para las fotos de hoy, ni las 3 fotos antiguas de internet del 2-12 (solo el
prototipo privado). Cuando llegue una autorización nueva, se apunta en `fotos-autorizaciones/` con su prueba antes de
bajar nada de esa fuente.

**La regla de la foto antigua** (una lectura prudente de la ley, no un consejo legal): con autor, que muriera antes de
1946; sin autor, que se publicara antes de 1946 (postales e imágenes impresas); sin autor y sin publicar, solo si es de
antes de 1876 y está verificada; los autores sin muerte conocida no pasan. Las fotos que pasan ya están elegidas en cada
bloque, con su número.

## 3 · Cómo se prepara cada foto

1. **Bajarla** de su fuente. Apuntar en su JSON la ficha o el fotograma, el día y la frase de su licencia tal como sale.
2. **El original, fuera del repositorio** (los fotogramas del CNIG pesan cientos de megas): se guarda donde diga Jerome, y
   en el JSON van su nombre, su tamaño y su sha256.
3. **Mirarla**: que sea la foto que dice la ficha, del sitio que dice, y que se vea bien. Si se ve mal, no entra
   (`PLAN-JUEGOS.md`). En las postales e impresas sin autor, que no lleven el nombre de un fotógrafo.
4. **El recorte del puzzle**: lo que se ve, sin el marco ni el reverso de la postal. En las parejas, **el mismo encuadre
   en las dos**: si el fotograma no está georreferenciado, se alinea a mano con tres o cuatro puntos fijos (el muelle,
   una iglesia, un cruce).
5. **La copia de trabajo** (propuesta; la J1 puede cambiarla al medir el peso): JPEG, lado largo 2000 px, calidad 90, sin
   metadatos (comprobado en el fichero), y una miniatura de 400 px. Su sha256, en el JSON.
6. **Sin colorear ni «restaurar»**: las postales coloreadas de entonces van como son (`JUEGOS-DISENO.md`, 3.1).
7. **El crédito**, el exacto de cada fuente, visible junto a la foto:
   - CNIG: el tipo 3 de su fila en `scne.es/productos.php` («Obra derivada de … CC-BY 4.0 scne.es»), porque el puzzle
     recorta y corta en piezas;
   - BVPB: el autor si se sabe, la fuente («Biblioteca Virtual de Patrimonio Bibliográfico»), «CC BY 4.0» con su enlace
     y que está modificada (recortada, en piezas);
   - BNE: «Imágenes procedentes de los fondos de la Biblioteca Nacional de España».

## 4 · Cómo se escribe la historia de cada puzzle

**Las tres clases** (lo que pidió Jerome), y se dice cuál es:
- **Dato curioso**: algo sorprendente y comprobado («el Drago no tiene anillos»).
- **Hecho histórico**: lo que pasó, con su fecha.
- **Leyenda**: lo que se cuenta. **Siempre dicha como leyenda** («cuenta la leyenda», «según la tradición»), con la
  fuente que documenta que se cuenta, y, si la hay, lo que dice la investigación.

**La forma**:
- Un título corto y **de 3 a 4 partes**: cada parte, una frase corta (salen en la cinta mientras se forma la foto).
- **Cada frase, con su fuente publicada, leída entera en la fuente** (no en un resumen del buscador), y escrita con
  palabras propias. Si dos fuentes no casan (fechas, cifras), se dice solo lo que casa o se dice la duda.
- **«Para pensar»**: una pregunta al final, que **hace mirar la pareja de fotos o pensar en el cambio**. De usted. Sin
  trampa ni respuesta inventada; si tiene respuesta, está en la historia o en la foto.
- **De usted**, frases cortas, sin adjetivos de folleto.

**Lo que no se hace** (reglas del proyecto):
- Ni un dato inventado; si no se puede verificar, no entra. Lo que en estos bloques va como «candidato» está buscado,
  pero hay que leerlo entero en su fuente antes de usarlo.
- La cultura guanche, solo con fuente académica (la universidad, un libro de historia, el museo).
- Las erupciones, como historia y con calma: nunca como peligro de juego.
- Es un juego para todas las edades: sin muertes contadas con detalle, sin miedo gratuito, sin política. En las
  leyendas de fantasmas, lo que se cuenta y lo que dice la investigación; no cómo murió nadie.
- Astronomía, nunca astrología; uvas, no vino.

**Los textos van en los once idiomas** antes de entrar en la app (bloque `B7`): castellano, inglés, francés, alemán,
italiano, neerlandés, chino simplificado y tradicional, búlgaro, polaco y rumano, escritos a mano y de usted.

## 5 · El formato de cada puzzle (propuesta)

Un JSON por puzzle, en `antes-y-ahora/entregas/<bloque>/puzzles/<id>.json`. Si la J1 ya fijó otro formato, manda el de la
J1.

```json
{
  "id": "aa-puerto-taoro-1893",
  "municipio": "Puerto de la Cruz",
  "ine": "38028",
  "nucleo": null,
  "ficha_app": "park-taoro",
  "coordenadas": [28.4133, -16.5483],
  "antigua": {
    "fuente": "BVPB",
    "ficha": "https://bvpb.mcu.es/en/consulta/registro.do?id=495055",
    "signatura": "1605",
    "titulo": "HOTEL TAORO Y JARDINES",
    "fecha": "1893",
    "autor": "Carl Norman (1861–1936)",
    "regla": "autor muerto antes de 1946",
    "licencia": "CC BY 4.0",
    "licencia_texto": "La copia digital se distribuye bajo licencia Attribution 4.0 International (CC BY 4.0)",
    "licencia_leida": "AAAA-MM-DD",
    "credito": "Carl Norman, 1893 · Biblioteca Virtual de Patrimonio Bibliográfico · CC BY 4.0 · modificada",
    "original": {"nombre": "495055.pdf", "bytes": "…", "sha256": "…"},
    "fichero": "fotos/aa-puerto-taoro-1893-antigua.jpg",
    "sha256": "…"
  },
  "hoy": {
    "fuente": "pendiente: la hace Jerome desde el mismo sitio",
    "fichero": null
  },
  "historia": {
    "clase": "hecho",
    "titulo": "El primer gran hotel",
    "partes": [
      {"texto": "…", "fuentes": ["https://…"]}
    ],
    "pensar": "…",
    "estado": "candidata | leída en sus fuentes | revisada por el chat | aprobada por Jerome"
  }
}
```

## 6 · Cómo se entrega cada bloque

- En la rama `fotos-autorizaciones` de `jerome4551/tenerife-go`, carpeta `antes-y-ahora/entregas/<bloque>/`: los JSON,
  las copias de trabajo (`fotos/`) y un `ENTREGA.md` con lo hecho, lo que no se pudo y las dudas.
- **Nada a `main`**: sube Code, cuando Jerome diga «sube». Antes de subir a la rama, `git pull --rebase`.
- Cada sesión escribe solo en su carpeta de `entregas/`. El estado del bloque va en su `ENTREGA.md`, no en el `README.md`
  (así dos sesiones a la vez no chocan).
- Lo que no está comprobado se dice. Las imágenes que no se han podido mirar, también.

## 7 · Lista para dar un puzzle por bueno

- [ ] La foto, de una fuente autorizada, con su ficha, su licencia leída y su sha256.
- [ ] Mirada: es lo que dice la ficha, se ve bien y no lleva el nombre de otro fotógrafo.
- [ ] Sin metadatos (comprobado) y con el crédito exacto.
- [ ] La historia: 3 o 4 partes, cada frase con su fuente leída entera, la clase dicha y la leyenda como leyenda.
- [ ] «Para pensar» que hace mirar la foto o el cambio.
- [ ] Nada que no sea para todas las edades.
- [ ] En los once idiomas (bloque `B7`) antes de entrar en la app.
