# B7 · Los once idiomas — entrega

Sesión del chat del 4-12-2026 (la que hizo todos los bloques). Rama `fotos-autorizaciones`.

## Estado

**Hecho**: todos los textos de `B1` a `B6` en los once idiomas (`es`, `en`, `fr`, `de`, `it`, `nl`, `zh`, `zht`, `bg`,
`pl`, `ro`), ya dentro de cada JSON de puzzle: el título, cada parte y el «Para pensar» de las 48 historias, las 31
frases de población, la nota del censo, el «Para pensar» de las parejas aéreas, «Aún no tenemos la historia de este
sitio» y los créditos de las fotos (y las fechas que salen en ellos). Cada texto es un objeto con los once
(`B7-ONCE-IDIOMAS.md`, apartado 3).

**Falta**: que lo lea un nativo de cada idioma (`IDIOMAS.md`, con las dudas). Los controles de idiomas de la app se
pasaron al entrar (`B8`, 4-12-2026) y pidieron tres cambios, ya hechos (`IDIOMAS.md`, «Lo que se comprueba solo»).

## Dónde está todo

`fuente/` es lo que genera los JSON de `B1` a `B6`, para que otra sesión no empiece de cero:

- `fuente/datos/historias-es.json`: las 48 historias en castellano, con la clave de sus fuentes, su clase, su estado
  y sus notas (lo que no casa entre fuentes y lo que se dejó fuera).
- `fuente/datos/fuentes.json`: las 85 fuentes (nombre y enlace).
- `fuente/datos/idiomas-b1.json`, `idiomas-b3.json` a `idiomas-b6.json`: las traducciones, por bloque.
- `fuente/datos/poblacion-ine.json`: las cifras del INE (censos de 1960 a 1991, tabla 3071; padrón de 2025 y 2026,
  tabla 2892), leídas el 4-12-2026.
- `fuente/datos/creditos-idiomas.json`: «Foto», «modificada» y las fechas de las postales, en los once.
- `fuente/notas-historias.md`: lo leído en cada fuente, frase a frase.
- `fuente/gen/`: los programas, en este orden:
  1. `poblacion_idiomas.py`: las frases de población y los créditos en los once.
  2. `fusionar_idiomas.py`: junta y comprueba las traducciones (`IDIOMAS.md`, «Lo que se comprueba solo»).
  3. `generar.py <entregas> [<fotos de Jerome>]`: escribe los JSON de `B1` a `B6` (y copia las fotos de Jerome).
  4. `entregas_md.py <entregas>`: escribe los `ENTREGA.md` de `B1` a `B6` y `B2/DESCARGAS-CNIG.md`.

**Para cambiar un texto**: se cambia el castellano en `historias-es.json` y su traducción en el `idiomas-bN.json` de su
bloque, y se vuelve a correr 1, 2 y 3. Si solo se cambia el castellano, `fusionar_idiomas.py` no deja seguir hasta que
estén los once.

```sh
cd antes-y-ahora/entregas/B7/fuente
python3 gen/poblacion_idiomas.py && python3 gen/fusionar_idiomas.py
python3 gen/generar.py ../.. && python3 gen/entregas_md.py ../..
```
