# B7 · Los textos en los once idiomas

**Para quién**: una sesión que pase a los once idiomas los textos de un bloque ya cerrado en castellano (`B1`, `B3`,
`B4`, `B5` o `B6`; el `B2` solo trae las frases de población). **Léase antes** [`00-COMUN.md`](00-COMUN.md) y el bloque
cuyos textos se traducen. Las reglas son las de `JUEGOS-PROYECTO.md` (apartado 2.2), aquí en corto.

**Va antes de la app**: ningún texto entra en un parche solo en castellano «para después».

## 1 · Los once

Los de `SUPPORTED_LANGS` en `index.html`: castellano (`es`), inglés (`en`), francés (`fr`), alemán (`de`), italiano
(`it`), neerlandés (`nl`), chino simplificado (`zh`), chino tradicional (`zht`), búlgaro (`bg`), polaco (`pl`) y rumano
(`ro`).

## 2 · Las reglas

1. **A mano**, sin traductores automáticos, con las palabras que la app ya usa en cada idioma (para el rumano, los
   glosarios de `RUMANO-PLAN.md`), la ortografía mirada contra un diccionario cuando lo hay, y cada texto releído contra
   su castellano. Si no lo ha leído un nativo, la entrega lo dice.
2. **De usted** en los once, como toda la app.
3. **Lo que no se toca**: las fechas, las cifras, los nombres y lo que dice cada fuente. Una leyenda sigue siendo
   leyenda en cada idioma («cuenta la leyenda», «según la tradición»), y una duda sigue siendo duda.
4. **Los nombres propios, como ya los escribe la app**: los sitios, en castellano; en chino, con los nombres del mapa
   (`MAPA_NOMBRES_ZH`); en búlgaro, en cirílico, como en sus fichas.
5. **Los números y las fechas, con el formato de cada idioma**; los plurales, con sus formas (en polaco, tres; en rumano,
   «de» desde 20; en chino, ninguna).
6. **Las trampas ya vistas**: en italiano, «ad» delante de vocal; en búlgaro, «във» delante de «в» o «ф»; en polaco, «w
   Aronie»; en alemán, «von 1062 Orten».
7. **El chino, dos veces** (`zh` y `zht`), con las mismas filas. Se escriben con `\uXXXX` o con un fichero creado con la
   herramienta de escribir, nunca con heredoc. Ni una comilla doble ASCII dentro de un texto que vaya a JavaScript. Nada
   de espacio detrás de un signo chino.
8. **Las palabras largas** (alemán, neerlandés, búlgaro): la cinta de la historia es estrecha; cada parte, corta.
9. **«Para pensar»**: una pregunta natural en cada idioma, no una traducción palabra a palabra.

## 3 · Dónde van

En el JSON de cada puzzle, cada texto pasa de una cadena a un objeto con los once:

```json
"titulo": {"es": "El primer gran hotel", "en": "…", "fr": "…", "de": "…", "it": "…", "nl": "…",
           "zh": "…", "zht": "…", "bg": "…", "pl": "…", "ro": "…"}
```

Y lo mismo en `partes[].texto` y en `pensar`. El crédito de cada foto también, si lleva palabras («Foto», «modificada»).

## 4 · Lo que entrega este bloque

- Los JSON del bloque, con los once idiomas, en su carpeta de `antes-y-ahora/entregas/`.
- Un `IDIOMAS.md` en esa carpeta: quién ha releído qué, lo que no ha leído un nativo y las dudas.
- Cuando entren en la app, Code pasa los controles de idiomas en verde (`barrido_idiomas.js`, `barrido_pantallas.js`,
  `castellano_suelto.js`, `auditar_sin_traducir.js`, `auditar_letras.js`, `auditar_escrituras.js`, `auditar_claves_tx.js`,
  `auditar_registro.js`).
