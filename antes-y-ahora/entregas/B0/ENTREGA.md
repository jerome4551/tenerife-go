# B0 · Entrega: todavía sin fotos

Tenerife Go, 4-12-2026, hacia las 21:55 (hora de Canarias). La sesión que debía bajar las 100 fotos de
[`B0-fotos.csv`](../../B0-fotos.csv) como dice [`B0-DESCARGA.md`](../../B0-DESCARGA.md).

**Estado: no se ha bajado ninguna.** No hay índice, ni copias, ni miniaturas, ni zip. Hasta que los haya, `B3` a `B6`
no tienen fotos en esta carpeta.

## 1 · Por qué

La sesión tenía salida a internet hacia las dos bibliotecas, pero las dos rechazan a los programas que se conectan desde
un servidor:

| Sitio | Respuesta | Qué se probó |
|---|---|---|
| `bvpb.mcu.es` | `429 Too Many Requests` («The user has sent too many requests in a given amount of time») | La portada, la ficha 495055 y `robots.txt`, con pausas entre peticiones: el 429 sale desde la primera, y otra vez 25 minutos después. El lector web de Anthropic tampoco entra («robots_disallowed») |
| `bdh-rd.bne.es` | `403` con la comprobación de persona de Cloudflare | La portada y el visor de 0000160606 |

No se buscó otra entrada. Saltarse un bloqueo antirrobots (otras direcciones, un programa que se haga pasar por
navegador, pasar la comprobación de persona) no se hace, y bajar de Europeana o de copias en otras webs lo prohíben
[`00-COMUN.md`](../../00-COMUN.md) y [`fotos-autorizaciones/README.md`](../../../fotos-autorizaciones/README.md). El
Chrome de Jerome no estaba conectado: escribía desde el móvil.

## 2 · Lo que se hizo (lo decidió Jerome el 4-12)

Dos correos desde `tenerife.go.app@gmail.com`, el 4-12-2026 a las 21:49. Los originales están en ese buzón.

- **BVPB**, a `bvpb@cultura.gob.es`, el buzón que dan sus preguntas frecuentes para pedir copias de alta calidad. Pide
  los ficheros de las 96 fotos (el PDF de la ficha o la imagen) con la mejor calidad, o la forma permitida de bajarlas
  (un ritmo, un horario o un acceso). Lleva adjunta la lista: número de la FEDAC, signatura, registro previsto, título,
  fecha y autor o editor.
- **BNE**, a `bibliotecadigital@bne.es` (Área de Colecciones Digitales, en el directorio de la BNE). Pide las imágenes
  de los 4 registros a la mayor resolución (en los dos juegos, todas las postales), o la forma permitida de bajarlas.

## 3 · Lo siguiente

- **Con el Chrome de Jerome** (lo prevé `B0-DESCARGA.md`), cuando esté en el ordenador: Chrome abierto con la extensión
  de Claude y la sesión iniciada, y el chat abierto en la app de escritorio de Claude con la carpeta de descargas añadida
  («Add folder», en el menú +), para traer los archivos a la sesión. Entonces, todo como dice `B0-DESCARGA.md`, con una
  petición cada pocos segundos. Si sale una comprobación de persona, la hace Jerome.
- **Si contestan la BVPB o la BNE**, por el camino que digan. Lo que manden se trata igual: el sha256 del original tal
  como llega, la mirada, el recorte, la copia sin metadatos, la miniatura y su fila en el índice.
- Este `ENTREGA.md` se rehace entero cuando estén las fotos.
