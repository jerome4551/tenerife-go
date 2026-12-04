# B7 · Los once idiomas — quién ha leído qué

Sesión del chat del 4-12-2026. Rama `fotos-autorizaciones`.

## Quién lo ha hecho

- **Traducido a mano por el chat** (Claude), sin traductores automáticos, texto a texto, releyendo cada uno contra su
  castellano. Son 309 textos: los títulos, las partes y el «Para pensar» de las 48 historias, las 31 frases de
  población y cuatro textos comunes (el «Para pensar» de las parejas aéreas, la nota del censo, «Aún no tenemos la
  historia de este sitio» y los créditos).
- **Ningún nativo lo ha leído todavía**, en ningún idioma. Antes de publicar, conviene que lo lea alguien de cada idioma
  (al menos el alemán, el inglés y el francés, que son los visitantes que más llegan).
- **El vocabulario, el de la app**: los nombres y las palabras se han mirado en `idiomas/<idioma>.json`, en `index.html` y
  en `MAPA_NOMBRES_ZH`. `RUMANO-PLAN.md` (los glosarios del rumano) no está en el repositorio y esta sesión no lo pudo
  leer: el rumano sigue las palabras de `idiomas/ro.json`.

## Lo que se ha decidido

- **Los nombres de los sitios**, en castellano (Puerto de la Cruz, La Orotava…); en chino, los de `MAPA_NOMBRES_ZH`
  (los que faltan, como ya los escribe la app en sus fichas: 阿里科 Arico, 埃尔罗萨里奥 El Rosario, 埃尔坦克 El Tanque,
  比拉弗洛尔 Vilaflor, 奇内罗 Chinyero, 特诺 Teno); en búlgaro, en cirílico como en sus fichas (Лас Гайетас, Чинйеро,
  Тревехо, Ечейде, Хилядолетното драконово дърво, Ермано Педро).
- **Cuando la historia depende de lo que quiere decir un nombre en castellano**, se dice entre comillas en cada idioma:
  Los Cristianos («los cristianos»), La Matanza («la matanza»), La Victoria, El Sauzal («el sauzal»), Malpaís, el
  tanque, los silos, Buenavista, Guía, Las Galletas y «calheta», El Tigre, el Lago, el Drago Milenario y el Hermano
  Pedro. Es la traducción del nombre, no un dato nuevo.
- **Las cifras**, como la app en cada idioma: punto en castellano, alemán, italiano, neerlandés y rumano (21.235); coma
  en inglés (21,235); espacio duro en francés y búlgaro (21 235) y en polaco desde las cinco cifras; en chino sin
  separador (21235), y con 万 donde el castellano redondea (1.100.000 → 110万).
- **Las fechas**, con el formato de cada idioma (22 December 1890, 22. Dezember 1890, 1890年12月22日, 22 декември
  1890 г.…).
- **Los plurales**: en polaco, tres formas, y el verbo concuerda (naliczono 3609 osób; mieszkają tam dziś 9452 osoby);
  en rumano, «de» desde 20 (6.098 de persoane, pero 3.609 persoane); en chino, ninguno.
- **Las trampas ya vistas**: en italiano, «ad» delante de un nombre que empieza por vocal (ad Arafo, ad Icod, ad El
  Médano); en búlgaro, «във» delante de В o Ф (във Вилафлор, във Фасния); en polaco, «w gminie Arona» para no tener que
  declinar los nombres en castellano (y «Arony» donde la app ya lo declina).
- **El chino, dos veces**: `zh` y `zht` con las mismas filas y las mismas cifras (comprobado); el tradicional con 公尺
  para los metros y 牠 para los animales; comillas 「」; nada de espacio detrás de un signo chino. Escrito con la
  herramienta de escribir ficheros, nunca con heredoc.
- **Ni una comilla ASCII** (ni doble ni simple) en ningún texto: se usan “ ”, « », „ “, ‘ ’ y ’ (comprobado).
- **De usted** en los once; en polaco, sin «Pan/Pani», con frases impersonales como la app («Warto…», «Czy…?»).
- **«Para pensar»**, una pregunta natural en cada idioma, no palabra a palabra.
- **Los créditos**: el del CNIG, igual en los once, porque es la fórmula exacta que pide su licencia («Obra derivada de
  … CC-BY 4.0 scne.es»; si Jerome prefiere traducir «Obra derivada de», se cambia en `generar.py`); el de Jerome, con
  «Foto» en cada idioma; el de la BVPB, con «modificada» en cada idioma y el nombre de la biblioteca en castellano.

## Las dudas para un nativo

- **Inglés**: «councillor» para regidor; «Hermano Pedro (“Brother Peter”)».
- **Francés**: «échevin» para regidor; «Fête-Dieu» para el Corpus.
- **Alemán**: «Ratsherr» para regidor; «Konteradmiral»; «Ort» o «Gemeinde» según el caso.
- **Italiano**: «ad» también delante de E («ad El Médano»); «guanci» como en la app; el título «La fonte della Guancha»
  (para no escribir «guancia», que es otra palabra).
- **Neerlandés**: «Maagd van los Remedios»; «schout-bij-nacht» para contraalmirante.
- **Chino**: el tradicional sigue el uso de Taiwán (公尺, 牠); los nombres que no estaban en la app los ha transcrito el
  chat (奇米赛 Chimisay, 阿巴德斯 Abades, 埃尔索科罗 El Socorro).
- **Búlgaro**: «Лаго» (neutro, como «езерото»); «гуанчка»; «Чимисай».
- **Polaco**: las declinaciones de nombres (La Lagunę, Bencoma, Alonsa Fernándeza de Lugo, Franchy’ego).
- **Rumano**: «guanșii» como en la app; «Preadulcelui Nume al lui Iisus»; «Fecioarei de los Remedios».

## Lo que se comprueba solo

`fuente/gen/fusionar_idiomas.py` no deja pasar un texto sin sus once idiomas, con comillas ASCII, con espacios de más,
con cifras distintas en `zh` y `zht`, con un espacio detrás de un signo chino o con «в» delante de В/Ф en búlgaro, ni
un castellano distinto del de las historias. Avisa (sin parar) si un año del castellano no sale igual en otro idioma: ya
no avisa de nada (la «década de 1860», ver abajo).

**Al entrar en la app (B8, 4-12-2026)** se pasaron los controles de idiomas de la app sobre estos textos, y pidieron tres
cambios, ya hechos:

- **Los siglos, en italiano, con números romanos**, como en las fichas de la app («nel XVI secolo», no «nel
  Cinquecento»): doce frases. `auditar_idioma.js` compara las cifras, y «Cinquecento» no lleva el 16 del «siglo XVI».
- **«La década de 1860»** con el año en todos: «Nel decennio del 1860», «1860年代», «През 1860-те години» y «Około 1860
  roku» (como el neerlandés, «Rond 1860»).
- **«Cinco millones»**, en chino, con letras: «五百万» y «五百萬» (el castellano no lo dice con cifras).

Y se declararon, con su motivo, lo que se queda igual a propósito: en `idiomas/castellano-aceptado.json`, las palabras
que las historias explican («galletas», «malpaís», «calheta», «silos», «tanque») y las que se escriben igual en otro
idioma («silos», «norias», «orientales», «puzzles»); en `tools/auditar_idioma.js`, los nombres enteros de cuatro sitios
(Vilaflor de Chasna, Pirámides de Güímar, Playa de las Américas, San Cristóbal de La Laguna) y el crédito «Foto: Jérôme
Bourgeois · Tenerife Go» en italiano, alemán, neerlandés y rumano.

**En la verificación antes de mandarlo (4-12-2026)** se cambiaron cuatro frases, en los once idiomas, porque no decían
exactamente lo que dice su fuente (el porqué, en la nota de cada historia en `historias-es.json` y en `B8/ENTREGA.md`):
`h-rosario/partes/2` (hoy es el distrito Suroeste, no «dos distritos»; en los otros idiomas, con su nombre traducido:
Southwest, Sud-Ouest, Südwest, Sud-Ovest, Zuidwest, 西南区, Югозападния район, Południowo-Zachodnia, Sud-Vest),
`h-fasnia/partes/1` («poco después», no «semanas después»), `h-san-andres/partes/2` (entró en la Lista Roja, en pasado)
y `h-los-cristianos-arona/partes/2` (centro **administrativo** del sur). Y en búlgaro, `h-nombre-los-cristianos/partes/1`
y `/2` pasan al pasado del relato («слезли», «запазило»), como el resto de la historia. En polaco, `h-victoria/partes/0` decía
«Później» («después») sin decir de qué: ahora, «Po pierwszej bitwie pod Acentejo…», como el castellano («Después de
La Matanza…»).

**El francés, sin cortes delante de «:»** (4-12-2026, visto en las capturas): `fuente/gen/fusionar_idiomas.py` pone
un espacio que no se corta (U+00A0) delante de «:», «;», «?», «!» y «»» y detrás de «« », como ya hacía con las
cifras. Los `idiomas-bN.json` siguen con espacios normales, para que se puedan editar a mano. Y el crédito de las
fotos de Jerome (`poblacion_idiomas.py`) lleva espacios duros en «Bourgeois ·» y en «Tenerife Go», para que «Go» no
se quede solo en una línea.
