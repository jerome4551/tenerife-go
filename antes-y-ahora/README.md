# «Antes y ahora»: el trabajo por bloques

Tenerife Go, 4-12-2026. El puzzle de fotos de Tenerife Go, preparado en bloques para que cada sesión empiece sabiendo lo
que hay que saber: qué quiere Jerome, de dónde salen las fotos (ya elegidas, con su número), y para cada foto, los datos
curiosos, los hechos y las leyendas, con su fuente y con una pregunta «para pensar». Lo pidió Jerome el 4-12-2026: «quiero
que me prepara el trabajo por bloque para que no siempre empiecen de zero».

**Se empieza siempre por [`00-COMUN.md`](00-COMUN.md)** (el juego, las fuentes, cómo se prepara una foto, cómo se escribe
una historia y cómo se entrega), y luego el bloque que toque.

## Las cinco reglas de oro

1. Fotos solo de las fuentes autorizadas: [`../fotos-autorizaciones/README.md`](../fotos-autorizaciones/README.md).
2. Ni un dato inventado: cada frase, con su fuente leída entera.
3. Una leyenda se cuenta como leyenda, y con lo que dice la investigación.
4. Es un juego para todas las edades, en once idiomas y de usted.
5. Nada a `main`: se trabaja en la rama `fotos-autorizaciones`, y sube Code cuando Jerome diga «sube».

## Los bloques, y en qué orden

| Orden | Bloque | Qué | Ya preparado |
|---|---|---|---|
| 1 | [`B0-DESCARGA.md`](B0-DESCARGA.md) | Las fotos antiguas, todas de una vez: un zip para Jerome y las copias de trabajo en la rama | La lista: 96 fotos de la BVPB y 4 registros de la BNE |
| 1 | [`B1-LOS-CRISTIANOS.md`](B1-LOS-CRISTIANOS.md) | Los Cristianos y Arona, para la J1 | 9 puzzles; 7 historias escritas y 3 candidatas |
| 1 | [`B2-DESDE-EL-AIRE.md`](B2-DESDE-EL-AIRE.md) | Un puzzle por municipio desde el aire (CNIG), los 31, y 8 núcleos | Los 31 puntos, los vuelos y los créditos |
| 2 | [`B7-ONCE-IDIOMAS.md`](B7-ONCE-IDIOMAS.md) | Los textos de `B1` y `B2` en los once idiomas | Las reglas |
| 3 | [`B8-LA-APP.md`](B8-LA-APP.md) | Meterlo en la app (la J1) | Lo decidido y lo nuevo |
| 4 | [`B3-NORTE.md`](B3-NORTE.md) | Del Puerto de la Cruz a Tacoronte (9 municipios) | 10 fichas con foto; 10 historias (1 escrita, 8 candidatas y 1 a medias) |
| 4 | [`B4-METROPOLITANA.md`](B4-METROPOLITANA.md) | Santa Cruz, La Laguna, El Rosario y Tegueste | 7 fichas con foto y 7 historias candidatas |
| 4 | [`B5-NOROESTE-Y-OESTE.md`](B5-NOROESTE-Y-OESTE.md) | De La Guancha a Guía de Isora (8 municipios) | 2 fichas con foto y 2 historias candidatas |
| 4 | [`B6-SUR-Y-ESTE.md`](B6-SUR-Y-ESTE.md) | De Adeje a Candelaria (9 municipios) | 5 fichas y 4 historias candidatas |
| 5 | `B7` otra vez | Los textos de cada bloque de zona en los once idiomas | — |

Los del mismo número pueden ir a la vez, en sesiones distintas. Los bloques `B3` a `B6` son para la J5 (el resto de la
isla, por zonas); **con qué entra la J1 lo decide Jerome** (propuesta: `B1` y las 31 parejas aéreas de `B2`).

**`B0`, `B1` y `B2` necesitan salir a internet** (la BVPB, la BNE y el CNIG). El 4-12-2026, los chats de la cuenta de
Jerome solo salían hacia GitHub: antes de abrirlos, se activa el acceso a internet del código en los ajustes de Claude y
se abre un chat nuevo (`B0-DESCARGA.md`, al principio). **`B3` a `B6` van después de `B0`**: toman sus fotos de
`entregas/B0/`, y no les hace falta.

## Cómo se abre cada sesión

Se pega esto, cambiando el bloque:

```
«Antes y ahora», bloque B3. En la rama fotos-autorizaciones de jerome4551/tenerife-go, lee antes-y-ahora/00-COMUN.md y
antes-y-ahora/B3-NORTE.md, y haz el bloque. Las fuentes autorizadas, en fotos-autorizaciones/README.md. Entrega en
antes-y-ahora/entregas/B3/. Nada a main.
```

Para el `B0`:

```
«Antes y ahora», bloque B0. En la rama fotos-autorizaciones de jerome4551/tenerife-go, lee antes-y-ahora/00-COMUN.md y
antes-y-ahora/B0-DESCARGA.md, y baja todas las fotos de la lista. Entrega en antes-y-ahora/entregas/B0/ y mándame el
zip. Nada a main.
```

## Cómo trabajan varias sesiones a la vez

- Cada sesión escribe solo en su carpeta, `antes-y-ahora/entregas/<bloque>/`, y no toca los ficheros de las demás.
- Antes de subir, trae lo último de la rama (`git pull --rebase`). Nada a `main`.
- **El estado de cada bloque está en su `entregas/<bloque>/ENTREGA.md`**: lo hecho, lo que no se pudo y las dudas. Este
  `README.md` no se toca, para que dos sesiones no choquen.
- Si llega una autorización nueva, se apunta primero en `fotos-autorizaciones/`, con su prueba, y después se usa.

## Después, y más

- **Las fotos de hoy de Jerome**: cada ficha de los bloques dice desde dónde hacerla; con ellas, Jerome puede hacer su
  ruta por zonas, empezando por el norte (donde más antiguas hay).
- **Los permisos que faltan** (`fotos-autorizaciones/README.md`, apartado 2): la Autoridad Portuaria, el CECAF (de pago:
  decide Jerome), el Catastro (las fotos de 1956, cuando se lean sus condiciones), el Ayuntamiento de Arona, la FEDAC y los
  demás. Cuando llegue uno, su prueba a `fotos-autorizaciones/` y sus fotos a un bloque nuevo.
- **El plan B** (recreaciones hechas con IA): solo si Jerome lo decide, con sus reglas (`JUEGOS-FOTOS-PERMISOS.md`,
  apartado 4).
- **Ideas para Jerome**, sin decidir: Los Cristianos «año a año» con los vuelos de 1982 a 2024 (`B1`); con las mismas
  fotos, «¿Dónde y cuándo?» (adivinar el sitio y la época: `JUEGOS-DISENO.md`, apartado 3); los monumentos, según lleguen
  las fotos.
