# tools/entrenador — Jérôme, el entrenador

El vídeo de cada ejercicio de «Su cuerpo». No son archivos de vídeo: Jérôme es un dibujo
vectorial que se mueve dentro de la app. Aquí están sus fuentes; lo que la app carga es
`modulos/entrenador.js` (el motor y las coreografías del bloque 1) y, al abrir una ficha, el trozo de
`modulos/entrenador/` con las coreografías de su grupo. Todo sale de juntar estas fuentes (ver «Por trozos»).

    python3 tools/entrenador/construir.py              # src/ → modulos/entrenador.js y modulos/entrenador/<grupo>.<huella>.js
    python3 tools/entrenador/construir.py --comprobar  # ¿el módulo y sus trozos son los de sus fuentes?
    python3 tools/entrenador/muestra.py                # los datos para las páginas de prueba
    node tools/auditar_entrenador.js 8766              # con python3 -m http.server 8766 en la raíz (tarda unos minutos)
    node tools/auditar_entrenador.js 8766 74           # mientras se hace un bloque: cuadro a cuadro, solo los vídeos de src/74-*.js (pase parcial),
                                                       # y con Samsung Internet (el canvas), todos esos y no tres de muestra

## Qué hay

| fichero | qué hace |
|---|---|
| `src/00-nucleo.js` | vectores, giros (bases y cuaterniones), curvas de tiempo |
| `src/10-esqueleto.js` | las medidas de Jérôme (en cm), la postura escrita → huesos, la mezcla por arcos, clavar un pie o una mano |
| `src/20-figura.js` | la cámara y el cuerpo, dibujado por masas a tres tintas: torso, brazos y piernas, manos con dedos, zapatillas que se doblan, el brillo de los músculos |
| `src/30-cabeza.js` | la cabeza, con volumen: gira de verdad (ya no son tres dibujos). Las caras, la mirada y el tupé, que va un instante detrás |
| `src/40-escenario.js` | la escena: el orden de pintado, la sombra, los tres decorados (fuera, calistenia, gimnasio; día y noche) |
| `src/50-material.js` | barra (y la barra Z), mancuernas, pesa rusa, banco, banco predicador, soporte, barra de dominadas, escalón, pared, polea, toallas, banda elástica, poste, las máquinas y el multipower, el fitball, el disco, el balón medicinal, la cinta de suspensión, las anillas, la rueda, la pista (el suelo que pasa bajo quien corre sin moverse del sitio), la escalera, (bloque 21) la silla de casa y (bloque 25) la mochila, las bolsas de la compra y el cubo de arroz… |
| `src/55-vida.js` | lo que le da vida: respira, llega por partes (y qué partes no, si la coreografía lo dice: `sobreManos`, `columnaSinDemora`), cabecea al frenar, reparte el peso, acompaña con la mano al hablar |
| `src/60-director.js` | interpreta una coreografía: repetición, secuencias, lo clavado, la estela, los avisos, el encuadre; y los gestos del presentador |
| `src/70-coreografias.js` | **las coreografías**, una por ejercicio: el bloque 1 (los 40 más conocidos de los 12 grupos) y las ayudas comunes (`tabla`, `bajaSube`, `aLosLados`, las manos; y las de cualquier bloque: `conAgarre`, `estirado`, `inclinado`, `colgando`, `anteTronco`, `cuelga`/`activo`, `barraD`, `manoHacia`, `deTalon`, `enPunta`, `enSuMuslo`, `pieSobreSuelo`, y los brazos cruzados sobre el pecho, uno por delante del otro: `cruzadosEnPecho`, `cruzandoEnPecho`…) |
| `src/71-pecho.js` | las coreografías del bloque 2: **pecho** (35), por familias (tumbado en un banco, las poleas, las flexiones, los fondos, los estiramientos) Y 3 del bloque 20 (las flexiones con despegue de manos, a una pierna y en T en ocho tiempos: `enSuelo`, `enAire`, `enT`). |
| `src/72-dorsal.js` | las coreografías del bloque 3: **dorsal** (35), por familias (colgado de la barra, el front lever, los jalones, los remos, la polea a una mano, los estiramientos) |
| `src/73-espalda-alta.js` | las coreografías del bloque 4: **espalda alta** (30), por familias (los encogimientos, el remo sentado en polea, los remos libres, los omóplatos, tumbado boca abajo, los estiramientos del cuello) Y 9 del bloque 20 (tumbado boca abajo: `tendida`, `brazoDe`; los remos sin peso; las dos retracciones cervicales, con la cabeza que se desliza: `METE`). |
| `src/74-hombros.js` | las coreografías del bloque 5: **hombros** (34), por familias (los press, las elevaciones, la polea a una mano, el deltoides posterior, entre dos poleas, los rotadores, la pica y el pino, la movilidad y los estiramientos) Y 4 del bloque 20 (los dos apoyos escapulares: `conManos`, `adelanta`; el deslizamiento de antebrazos y la extensión isométrica en la pared). |
| `src/75-biceps.js` | las coreografías del bloque 6: **bíceps** (36), por familias (de pie con barra, con mancuernas y con pesa rusa; en un banco; el banco predicador y la araña; las poleas; la barra fija; el estiramiento) |
| `src/76-triceps.js` | las coreografías del bloque 7: **tríceps** (37), por familias (tumbado: el press francés y sus variantes; por encima de la cabeza; las patadas; las poleas; los press en banco; los fondos y las flexiones; el estiramiento) |
| `src/77-antebrazo-pantorrilla.js` | las coreografías del bloque 8: **antebrazo** (16) y **pantorrilla** (19), por familias (los curls de muñeca; la muñeca, de pie; los paseos con carga; la dominada con toallas; las flexiones sobre las yemas; los estiramientos de la muñeca · las elevaciones de talón de pie, en escalón, con barra y sentado; el tibial; los saltos; los estiramientos) Y 8 del bloque 20, en su propia función (abrir y cerrar las manos, el tirón de dedos, el equilibrio de puntillas y talones, el saltador sin salto y los saltos en el sitio: `dePie2`, `enAire`, `planta`, `salto`) Y 2 del bloque 21, del abdomen, que saltan con eso (el salto con cuarto de giro y la rodilla al pecho de un pie a otro). |
| `src/78-cuadriceps.js` | las coreografías del bloque 9: **cuádriceps** (31), por familias (las sentadillas sobre los dos pies: con mancuernas, con barra, con apoyo, en la pared, la hindú; sentarse y levantarse; los escalones; a una pierna; de rodillas; en el suelo; los estiramientos de pie y tumbado de lado; los saltos) |
| `src/79-gluteos.js` | las coreografías del bloque 10: **glúteos** (43; y 4 del bloque 19: `conRodilla`, las zancadas laterales encadenadas y la recogida de pierna), por familias (tumbado de lado; de lado sobre el antebrazo y las planchas de Copenhague; a cuatro patas y boca abajo; de pie con las manos en la pared; el puente y el hip thrust; las poleas, con la tobillera y con la cuerda; la pesa rusa; las zancadas: en el sitio, al frente, atrás, andando, cruzada y de lado, sin peso, con mancuernas y con barra; la búlgara; el escalón de lado; el peso muerto sumo; los estiramientos; los saltos) |
| `src/7a-isquiotibiales.js` | las coreografías del bloque 11: **isquiotibiales** (22), por familias (la bisagra de cadera sobre los dos pies: el peso muerto rumano en polea, los buenos días y los pesos muertos con las piernas rígidas y con apoyo escalonado; el peso muerto a una pierna: sin peso, con pesa rusa, con mancuerna, en polea y con salto; los curls: de pie, en polea, deslizando los talones sobre una toalla y el nórdico; boca abajo en el banco; el balanceo de pierna; los estiramientos y el isométrico sentado) |
| `src/7b-abdomen.js` | las coreografías del bloque 12: **abdomen y lumbares** (40), por familias (las planchas sobre las manos: alta, con toque de hombro, arriba y abajo y con rotación; el gateo del oso; a cuatro patas: el perro-pájaro, el gato-vaca y la postura del niño; las planchas laterales; boca arriba: los toques de talón, el abdominal completo, la bicicleta, el crunch inverso, las patadas alternas, la elevación de piernas en banco, la retracción, la posición hueca y los estiramientos; boca abajo: el superman y la cobra; sentado: el giro ruso y los tres L-sit; en banco con rodillos: el crunch declinado y la hiperextensión lumbar; colgado: las piernas rectas, los pies a la barra y el limpiaparabrisas; de pie: el crunch lateral, la flexión lateral con mancuerna y el paseo de maleta; y con polea o barra anclada: el press Pallof, el leñador, el crunch de rodillas y la rotación con landmine) |
| `src/7c-banda.js` | las coreografías del bloque 13: **con banda elástica** (38, de todos los grupos), por cómo se lleva la banda (de pie, pisándola: la sentadilla, la elevación de talones, los cuatro curls, la elevación lateral y las aperturas de abajo arriba; atada a un poste: el curl femoral, las aperturas, el face pull, el remo, los pájaros, la rotación externa, la retracción escapular, el peso muerto a una pierna, la extensión de rodilla y el leñador inverso; por la espalda: el press de pecho; de rodillas: el press Pallof y la apertura inversa; en el suelo y con la minibanda: la abducción sentado, el puente, la almeja, la patada de glúteo y los pasos lateral y de monstruo; sentado: el remo y las flexiones dorsal y plantar del tobillo; colgado: las dominadas asistidas; entre las manos: la separación, la rotación externa y la extensión de tríceps; y con el antebrazo en el banco: la extensión y la flexión de muñeca, la desviación radial y cubital y la pronación y supinación) |
| `src/7d-maquinas.js` | las coreografías del bloque 14: **en máquina y en multipower** (41, de todos los grupos), por máquina (sentado, con las piernas: la extensión de cuádriceps, el curl femoral sentado y la abducción y la aducción de cadera; la prensa: con los pies separados, juntos, a una pierna y la elevación de talones; la hack: la sentadilla y la elevación de talones; la sentadilla con cinturón; tumbado y de pie: el curl femoral tumbado, a una pierna y de pie, y la elevación glúteo-isquio; las pantorrillas, de pie y sentado; el tronco: el crunch y la silla romana; el hip thrust; sentado, con los brazos: los press de pecho, inclinado, declinado y de hombros, los fondos, los remos sentado y alto, a dos manos y a una, el contractor y el contractor inverso, las elevaciones laterales y el curl; las dominadas asistidas, con las palmas hacia delante y hacia él; y el multipower: la sentadilla, los press de banca, inclinado, con agarre cerrado y de hombros y el remo para el deltoides posterior) |
| `src/7e-accesorios.js` | las coreografías del bloque 15: **con cinta de suspensión, fitball, disco, balón medicinal, anillas y rueda** (37, de todos los grupos), por material (el disco: la sentadilla, la elevación frontal, el curl invertido, la pinza y la sissy; el balón medicinal: los dos lanzamientos y la rotación sentado; el fitball: el puente, los dos curls femorales, el crunch, la extensión lumbar, el encogimiento de rodillas, la pica, las dos flexiones y el curl sentado; la flexión sobre balón y la lastrada; las dominadas lastradas; la rueda y los dos rollouts con barra; las anillas: los fondos y el soporte; y la cinta de suspensión: de cara al anclaje, los remos, los cuatro curls y la sentadilla, y de espaldas, el press, la extensión de tríceps, los fondos y la flexión con los pies en los estribos) |
| `src/7f-estiramientos.js` | las coreografías del bloque 16: **estiramientos sin material** (30, de cuello, espalda alta, hombros, pecho, dorsal y brazos), por cómo se colocan (de pie: el pecho con las manos a la espalda, los brazos arriba, el costado, los codos con las manos en la nuca, la espalda alta, el giro de cabeza, los omóplatos, las tijeras, los círculos de codos y de muñecas, las letras T-L e Y-W, la marcha de dedos, la oración invertida y los giros de muñeca; en el suelo: los dos perros boca abajo, los antebrazos a cuatro patas, enhebrar la aguja, la rotación con la mano en la nuca y la postura del niño hacia un lado; en la pared: subir las manos, la espalda con las manos en la pared, los hombros de espaldas a ella, el durmiente y el barrido circular; tumbado y sentado: el libro abierto, la rotación de hombros, el abrazo y la zancada baja con rotación) |
| `src/7g-estiramientos-piernas.js` | las coreografías del bloque 17: **estiramientos sin material de tronco, cadera y piernas** (41; y las 2 marchas del bloque 19), por cómo se colocan (de pie, el tronco: de puntillas con los brazos arriba, la extensión con las manos en las caderas, las dos inclinaciones laterales, el desplazamiento lateral, la rotación con los brazos cruzados, los círculos de cadera, la flexión y alcance, el molino y las dos rotaciones con un pie atrás; de pie, las piernas: los isquiotibiales con el talón adelantado y desde cuclillas, la patada al frente, el flexor de la cadera y las zancadas con giro, lateral y lateral con rotación; con una pared o un escalón: la banda iliotibial, los aductores y el gemelo; de rodillas: el tobillo y la cadera con giro; boca arriba: el flexor de la cadera, la rodilla al lado, la mariposa, la báscula pélvica, las dos torsiones y los isquiotibiales con el talón en la pared; en el suelo: el glúteo sentado, el 90/90, la paloma, la plancha con la cadera abajo y arriba y el perro con una pierna elevada; y caminando: abrazando la rodilla, con el tobillo y la rodilla al pecho, estirando el cuádriceps, abrir y cerrar la puerta y la patada con la pierna recta) |
| `src/7h-piernas-sin-material.js` | las coreografías del bloque 18: **sin material, cuádriceps e isquiotibiales** (33; y 8 del bloque 19: `cuestaArriba`, `manosEnMuslos`, `rodillaFuera`, el cangrejo en la escalera, `dadaLaVuelta`), por cómo se hacen (corriendo o andando sin moverse del sitio, con el suelo pasando por debajo: la carrera continua, el sprint largo, cuesta abajo, los progresivos, el trote con arrancada, el fartlek, la carrera lanzada, por sendero, la marcha en el sitio, el skipping B y la marcha B, la salida por caída, el sprint corto, las aceleraciones, de espaldas, el sprint de ida y vuelta tocando el suelo, agachado, y andar sobre obstáculos; de pie: las tres sentadillas —con alcance al suelo y subida de puntillas, con flexión de tronco y con los brazos en Y—, los toques de talón, el curl femoral con curl de brazos, el guerrero I, el saltador alto y los saltos en diagonal; el escalón: la subida con elevación de rodilla y el impulso a una pierna; la escalera: subir y bajar con la barandilla, el sprint, de dos en dos y el salto desde el primer escalón; y en la arena, el cangrejo) Y 7 del bloque 20, de la pantorrilla (`paseo`: sale de parado, anda y se para donde salió; `enTalones`, `rodea`, los saltitos, el pogo avanzando y los dos skipping) Y 2 del bloque 21, del abdomen (las carreras con los brazos al frente y con las manos a la espalda: `brazosPuestos`, `carreraEnDosTramos`). |
| `src/7i-gluteos-sin-material.js` | las coreografías del bloque 19: **sin material, glúteos y cadera** (21 de sus 35), por cómo se hacen (boca arriba sobre las manos o los antebrazos: la mesa invertida y las dos planchas invertidas; los equilibrios sobre una pierna: con las yemas en la pared, con los brazos cruzados y la cigüeña, que acaba con los ojos cerrados; un paso y los brazos: atrás con elevación frontal, lateral con elevación lateral y el péndulo de pierna; alcanzar lejos sobre una pierna: la estrella, los alcances en reloj y recoger una pelota del suelo; de lado, andando de verdad y con vuelta: caminar de lado, el desplazamiento lateral y el de la media vuelta, el paso cruzado, las dos cariocas, las rodillas altas laterales y el skipping lateral con cruce; y el giro y zancada con alcance al suelo). Las otras 14 van en el trozo cuyas herramientas usan: 8 en `7h` (las tres cuestas, las rodillas altas al trote, el skipping con la rodilla hacia fuera, el cangrejo bajando escaleras, el patinador en la arena y el skipping de potencia), 4 en `79` (las dos zancadas caminando con la rodilla arriba, las laterales encadenadas y la recogida tumbado de lado) y 2 en `7g` (las marchas de equilibrio con pausa y con alcance al pie) Y 3 del bloque 20, de la pantorrilla (los equilibrios con los ojos cerrados y el tándem: `mece`). |
| `src/7j-abdomen-sin-material.js` | las coreografías del bloque 21: **sin material, abdomen y lumbares** (27 de sus 31), por cómo se hacen (las planchas sobre las manos: las tres subidas rápidas de cadera, el escalador, la rodilla al codo contrario, el gusano y el gateo Spiderman; sobre los antebrazos: la arcoíris y la V invertida; sobre los antebrazos y las rodillas: con presión y con brazo o pierna en el aire; de lado: sobre la mano, con el brazo arriba, y de pie contra la pared; boca arriba: el giro de piernas en el aire, los dos V-up, el remero, el crunch con los pies en la pared y las cuatro presiones de mano contra rodilla; sentado, reclinado sobre las manos: las dos recogidas de piernas con giro; de pie: la rodilla arriba y el leñador; y en un banco: el encogimiento de rodillas). Con sus ayudas: `encaja` (una postura que depende de varios números a la vez), `apoyadaYLibre` (la mano que deja de estar apoyada), `uve`, `enVcodos`, `reclinado`, `manoEnRodilla`. Las otras 4 van en el trozo cuyas herramientas usan: 2 en `7h` (las carreras) y 2 en `77` (los saltos). |
| `src/80-reproductor.js` | el vídeo: cabecera, un tramo por paso, cierre; los mandos; la voz (y qué voz); sus textos (11 idiomas) |
| `src/85-lienzo.js` | Samsung Internet: el dibujo en un canvas que copia el SVG, porque su modo oscuro repinta los SVG (el mismo arreglo que el del tour, en `modulos/guia.js`; 12 de noviembre de 2026) |
| `src/90-huellas.js` | lo escribe `construir.py`: la huella de los pasos con los que se hizo cada coreografía (todas; al motor van las del bloque 1 y a cada trozo, las suyas) |
| `src/95-trozos.js` | las coreografías, por trozos: qué fichero tiene cada ejercicio, y pedirlo cuando hace falta (`pedir`, `todo`, `_trozo`) |
| `src/99-salida.js` | `window.TG_ENTRENADOR` |
| `pruebas/` | hojas de contacto, un ejercicio desde varios lados (`vistas.html`), el repaso paso a paso contra la ficha (`repaso.py`), las medidas de una postura (`mide.js`), el camino de una postura a otra (`camino.js`: dónde una zapatilla baja del suelo), los contactos (`contactos.js`: el suelo, las paredes, la mano que se apoya y las manos en los muslos, de todas o de una; lo usa la auditoría), el movimiento (`movimiento.js`), la mano contra la cabeza (`manocabeza.js`), los tirones (`tirones.js`, con lo apuntado en `tirones-apuntados.json`: nota 142), la muñeca de la mano apoyada (`muneca.js`: solo mide; nota 143), las manos de las posturas reflejadas (`espejos.js`), las posturas giradas, dadas la vuelta o corridas (`rotada.js`), desde dónde ve la cámara a Jérôme (`camara.js`: quién se da la vuelta y queda de espaldas), los gestos fotograma a fotograma, el reproductor suelto, las capturas y la grabación a MP4 |
| `muestra/` | la página de muestra (un solo fichero, para enseñarla en el móvil) |

## Por trozos (16 de noviembre de 2026)

Hasta el bloque 8 todo iba en `modulos/entrenador.js`: 729 kB con 282 ejercicios, y a ese paso 2,2 MB con los 958.
Ahora el módulo va partido:

- **`modulos/entrenador.js`**: el motor (`00` a `60`, `80`, `85`, `95`, `99`) y `70-coreografias.js`, que son las ayudas
  de todas las coreografías y las 40 del bloque 1. Es lo que el service worker precarga. Ya no crece con cada bloque
  (solo la lista de qué ejercicio va en qué trozo: unos 25 bytes por ejercicio).
- **`modulos/entrenador/<grupo>.<huella>.js`**: un fichero por cada fuente `src/7N-<grupo>.js` con N de 1 en adelante
  (`71-pecho.js` → `pecho.<huella>.js`; después del `79`, `7a`, `7b`…). `<huella>` son los 8 primeros caracteres del sha256
  del fichero: si cambia una coma, cambia el nombre, y los que ya no salen de ningún fuente se borran al construir.

**Cómo se piden.** `TG_ENTRENADOR.pedir(id)` devuelve una promesa: trae el trozo de ese ejercicio si no está (una
etiqueta `<script>` junto al motor) y dice si tiene coreografía; falla si el trozo no llega. Hasta entonces `tiene(id)`
dice que no, y `montar` no monta. `ids()` los da todos, hayan llegado o no. `todo()` los trae todos. «Su cuerpo»
(`modulos/cuerpo.js`, `videoEj`) llama a `pedir` antes de `tiene`; si falla, la ficha queda sin vídeo y sin botón, y la
siguiente lo vuelve a intentar.

**Por qué la huella en el nombre.** Un motor pide siempre los trozos con los que se construyó y se auditó: nunca se
junta con otros. Y el service worker no necesita ninguna regla: un fichero que no cambia nunca se guarda con lo de por
defecto («cache primero», como las mallas del 3D), así que **`sw.js` no se toca**.

**Sin conexión.** El motor va en la precarga. Los trozos, no (crecen con cada bloque): los guarda «Su cuerpo»
(`guardarVideos`, en `modulos/cuerpo.js`) de uno en uno y sin prisa, la primera vez que se cargan los ejercicios con
conexión (al abrir la lista de un grupo, el plan o una sesión: es cuando se guardan también sus datos) y cada vez que
llega un motor nuevo. Los nombres los lee de la cabecera del motor. Al acabar quita de la cache los trozos que el motor
guardado ya no nombra. No lo hace si el móvil pide ahorrar datos (`saveData`), ni por una conexión 2g, ni sin service
worker. Y es aparte: nada de lo que le pase llega a la carga de los ejercicios ni a la del motor (va entero en un
`try`; la auditoría lo prueba con un navegador en el que leer `navigator.serviceWorker` lanza un error). Dentro de la
app de las tiendas no hay service worker: `tools/app_preparar.js` mete todos los trozos en el paquete.

**Qué es un trozo.** Una función que el motor llama una vez: recibe lo que usa de él (`N`), define sus `COREO` y
devuelve las huellas de sus pasos. `construir.py` saca solo lo que cada trozo importa (todo nombre del nivel de arriba
del motor que aparezca en su texto). Dos reglas para escribir un fuente `7N`:

1. **Va encerrado en su función** (`(function () { … })();`), sin nada declarado fuera: lo que quiera compartir con
   otros trozos va en `70-coreografias.js`.
2. **Del motor solo usa lo que no cambia** después de declararse (funciones y constantes). `construir.py` se para si no.

Los nombres se buscan en todo el texto del trozo, comentarios incluidos, y se cortan como los corta JavaScript: una
letra con tilde no es letra de nombre, así que «cruzándose» en un comentario cuenta como usar `cruz` (la auditoría lo
lee así; desde el bloque 10 `construir.py` también, y lo importa: antes no, y la auditoría decía «usa cruz y no lo recibe»).

**Las herramientas.** En Node, `pruebas/motor.js` carga el motor y todos sus trozos (`contactos.js`, `camino.js`,
`mide.js` y la auditoría lo usan). Las páginas de `pruebas/` llevan `todo.js` detrás del motor, que trae todos los
trozos antes de seguir; `pruebas/trozos.html` es la única que carga el motor solo, y con ella la auditoría mira qué se
pide y cuándo. La página de muestra los lleva todos pegados. `tools/fuente.js` y `.py` leen los trozos de la cabecera
del motor (`CARGA-PEREZOSA`), así que las herramientas que barren el fuente los siguen viendo.

## La regla

Cada coreografía sale de los pasos verificados de la ficha del ejercicio
(`datos/cuerpo/ejercicios-es.json`) y **no añade técnica que la ficha no diga**. Lo que se lee
en el vídeo es el texto de la ficha, tal cual. Si la ficha no nombra la respiración, Jérôme no
«sopla»; si no dice dónde van los brazos, van donde menos digan.

`construir.py` apunta la huella de esos pasos. Si alguien cambia un paso de una ficha,
`auditar_entrenador.js` se pone en rojo hasta que la coreografía se revise y se vuelva a construir.
Y `TG_ENTRENADOR.tiene(id, n)` solo dice que sí cuando la ficha trae los mismos `n` pasos.

## El mundo

Centímetros. Jérôme mira hacia **+Z**, **+Y** es arriba y **+X** es **su** izquierda. La cadera, de
pie, está a 86; el hombro, a 129,5. La cámara: `rumbo` 0 lo mira de frente, 90 desde su izquierda,
180 por la espalda.

## Una postura

Se escribe para el lado izquierdo; lo compartido (`b`, `m`, `p`, `t`) se refleja para el derecho.
Con `bi`/`bd`, `mi`/`md`, `pi`/`pd`, `ti`/`td` se da cada lado por separado.

| clave | qué es |
|---|---|
| `pel: [x, y, z]` | dónde está la pelvis (de pie: `[0, 86, 0]`) |
| `giro: [rumbo, cabeceo, alabeo]` | el tronco entero: cabeceo + se inclina hacia delante; −90, tumbado boca arriba |
| `col: [flexión, lado, torsión]` | la columna |
| `cab: [cabeceo, rumbo, alabeo, adelante, arriba]` | la cabeza (cabeceo − mira arriba). Los dos últimos (bloque 20, opcionales): la cabeza **se desliza** sin inclinarse, tantos cm adelante (negativo, atrás: la retracción cervical, «meter la barbilla») y arriba, en los ejes del tórax |
| `hom: [sube, adelanta]` | los hombros (encogerlos, juntar omóplatos: adelanta −) |
| `b: { e, z, g, c }` | el brazo por ángulos: `e` cuánto se levanta (0 cuelga, 90 horizontal), `z` hacia dónde (0 al frente, 90 al lado), `g` giro del húmero, `c` el codo |
| `b: { a: [x, y, z], polo: [...], en: 'torax' \| 'pelvis' }` | el brazo por destino: la muñeca va a ese punto (del mundo, o del tórax o la pelvis) y el codo tira hacia `polo` |
| `b: { cuelga: [dx, dz], largo, gira }` | el brazo colgando a plomo del hombro (peso muerto); `gira`: los grados que giran sobre la vertical ese `[dx, dz]` y su `polo` (lo pone `rotada`) |
| `m: { tipo, prono, mun, lat }` | la mano: `puno`, `abierta`, `plana`, `suelta`, `indice`, `pulgar`, `separados` (abierta, con los dedos bien separados) y `yemas` (esa misma en tienda: apoyada solo en las yemas y el pulgar, o en garra sobre algo ancho); un gesto pasa a otro poco a poco: los dedos se cierran, no saltan. `prono` 90 palma abajo o atrás, −90 arriba o adelante; `mun`, cuánto se dobla la muñeca (+ hacia la palma, − hacia el dorso); `lat`, cuánto se ladea (+ hacia el pulgar en la mano izquierda; no se refleja en la derecha) |
| `m: { tipo, barra: [x, y, z], palma: [x, y, z] }` | la mano que **agarra algo**: se dice, en el mundo, a lo largo de qué va lo que agarra (`barra`) y hacia dónde mira la palma (`palma`; con `barra`, solo de qué lado queda), y el antebrazo gira lo que haga falta, esté el codo donde esté. `EN_BARRA` (la palma hacia delante: una dominada, un press tumbado), `EN_BARRA_SUP` (hacia él). Con `prono` solo, el puño gira con el codo y acaba atravesado en la barra |
| `m: { tipo, palma: [x, y, z], dedos: [x, y, z] }` | la mano que **se apoya de plano** en algo: se dice, en el mundo, hacia dónde mira la palma y hacia dónde van los dedos, y la mano se queda así haga lo que haga el antebrazo (sin `dedos`, los dedos siguen la línea del antebrazo y la mano se inclina con él: las yemas se hunden o el talón de la mano se levanta). `apoyada(dedos, palma, tipo)` la escribe; `EN_SUELO` (la palma abajo, los dedos al frente) y `PLANA_PARED` (la palma hacia la pared de delante, los dedos arriba). La muñeca de una mano apoyada va a **`ALTO_MUN` (2,7 cm)** de su superficie; de canto (el meñique abajo), a `ALTO_CANTO` (5,1) Con `peso` (bloque 20; de 0 a 1, por omisión 1) la mano va así de plano pero **en el aire**: con menos de 1 las cuentas no la toman por una mano apoyada (la mano que se despega del suelo en una flexión: `peso: 0.97`) |
| `p: { suelo: [x, z], abre, talon, alto, polo }` | el pie plantado: dónde cae el tobillo, cuánto apunta hacia fuera (`abre`, positivo hacia fuera **también en el pie derecho**: `pd: { suelo: [-10, 0], abre: 4 }`), cuánto sube el talón, sobre qué altura pisa |
| `p: { a: [x, y, z], polo }` · `p: { e, z, g, c }` | la pierna por destino del tobillo, o por ángulos (colgado, tumbado) |
| `t: { punta, arriba, flex }` · `t: { tob }` | el pie a mano (vectores del mundo; `flex`, cuánto se dobla la zapatilla por la bola del pie) o el ángulo del tobillo |

Ayudas: `sobre(base, cambios)`, `refleja(postura)`, `tabla(ángulo, extra)` (en plancha sobre las
puntas), `aLosLados(codo)`, `PUNO`, `PRONO`, `SUPINO`, `SUELTA`, `PALMA_ABAJO`, `EN_BARRA`, `EN_BARRA_SUP`, `COLGADO`,
`bajaSube`, `subeBaja`. Y, desde la nota 81 (`60-director.js`), para lo que se hace de un lado y después del otro junto a algo que
no se mueve (una pared, una silla, una barandilla): `rotada(postura, grados, [x, z])` (la misma postura girada sobre la vertical
en torno a ese punto: gira `pel`, `giro`, y todo lo dicho en el mundo —manos, pies, `polo`, `suelo`, `rumbo`, lo que `cuelga`—) y
`deVuelta(postura, z0)` (su reflejo de través, en el plano Z = z0: reflejada y con media vuelta; queda donde estaba, mirando al
otro lado y con el otro costado hacia lo mismo). No valen para las posturas dichas con `base` (dan error).

La rodilla de un pie plantado se dobla hacia delante de la pelvis; con el tronco muy inclinado (una bisagra de cadera:
más de 50°) va hacia donde apunta el pie, que es por donde se dobla de verdad. Si hace falta otra cosa, `polo`.

Una pierna dicha por ángulos se dobla hacia atrás de donde se levanta: con `z: 180` (el muslo hacia atrás) la rodilla
se doblaría al revés. La pierna que queda atrás (el pie que acaba de dejar el suelo, la que se recoge en un salto) se
dice por su tobillo (`a`), con `polo` hacia delante. Y tumbado de lado con la pierna casi recta, igual: por su tobillo
y con `polo` hacia el frente del cuerpo; si no, el plano en que se dobla queda al azar y el pie apunta al suelo.

## Una coreografía

```js
COREO['sentadilla-peso-corporal'] = {
  vista: [42, 90],                 // la cámara, y la de «Girar» (un rumbo, o [rumbo, picado] si esa se mira desde otra altura)
  rastro: 'pel',                   // qué punto deja estela (PUNTOS, en 60-director.js)
  esfuerzo: [2],                   // en qué tramos de la repetición aprieta (la cara, el brillo)
  clavos: ['ti', 'td'],            // lo que no se mueve: tobillos (ti, td), manos (mi, md)
  posturas: { a: {...}, b: {...} },
  rep: bajaSube('b', 'a'),         // [[postura, segundos, curva, clavos del tramo], …]
  pasos: ['a', 'rep', 'rep', 'rep']   // UNO POR PASO DE LA FICHA
};
```

En `pasos`, cada paso de la ficha es: una postura (`'a'`), la repetición (`'rep'`, o `{ rep: 2.1 }`
para entrar en ese segundo del ciclo), una secuencia que se toca una vez
(`{ sec: [['arr', 0.9, 'suave'], …], desde: 'sop' }`) o `'nota'` (un consejo: Jérôme lo dice de cerca).

Más claves: `material: [['barra', {…}], …]`, `inicio`, `encuadra: [...]` (posturas que también tienen
que caber), `isometrico: 'c'`, `reposo: ['a0']` (el material espera en su sitio), `sinClavos: ['f']`
(posturas en las que ya se ha soltado), `clavosEn: { s: ['ti', 'td'] }` (lo que va clavado mientras se mantiene esa
postura, si no es lo de `clavos`: una mano solo se clava donde agarra o apoya; la que cuelga suelta mientras espera, no:
clavada en el aire, el cuerpo, que respira y se balancea, se le echa encima), `tensos: ['ti', 'td']` (de lo clavado, lo que
llega a su sitio tan estirado como en las posturas: abajo, «Lo tenso»), `enBola: ['ti', 'td']` (de los pies clavados, los que
giran sobre su bola: de puntillas o con el talón bajo, el tobillo va por el arco y no por la recta) y
`sobreCanto: { c: [z, y], s, r }` (el cuerpo gira sobre el canto de un banco en el que apoya la espalda; los dos, en «Lo que salió
en la nota 169»), `picado` (16 para los ejercicios de suelo), `zoom`, `plano: 'medio'` (nota 173: el encuadre, de la cadera
para arriba, sin las piernas ni el suelo, para lo que es solo de manos; abajo, en «La muñeca y las vistas»), `corre: [dx, dy]` (el
encuadre, corrido eso en las dos vistas, en px de los 400 del dibujo: en un pino, la cabeza y las manos caen justo
bajo los rótulos de los músculos, y con `corre: [50, 0]` quedan a su derecha), `sobreManos: true` (anda sobre las
manos: el tronco no va un instante detrás de la cadera, que es lo que hace «la vida» en los demás; con los brazos
estirados y las manos clavadas, esa demora las dejaba fuera de alcance. Lo lleva el pino contra la pared), `sinDemora: true`
(lo mismo, dicho por lo que hace: lo llevan las carreras con pasos cortos y giros, donde esa demora giraba las piernas que
no van clavadas), `columnaSinDemora: true` (bloque 21: tampoco la columna va detrás —«la vida» la lleva 0,08 s después—; lo llevan las planchas en las que la espalda se arquea y se endereza deprisa con las manos clavadas y los codos estirados, donde esa demora dejaba los hombros hasta 3 cm fuera de alcance de las manos) y `sinCuenta: true` (no se cuentan repeticiones: en una carrera continua, cada vuelta de la repetición es
una zancada). Y `ojosCerrados: ['o', 'o2']` (bloque 19): las posturas en las que Jérôme cierra los ojos, al llegar a ellas y
mientras las mantiene (la cigüeña; lo obedecen `60-director.js` y `Cabeza.cerrar`, en `30-cabeza.js`). Desde el bloque 20, de una de
esas posturas a otra no los abre: así puede mecerse con los ojos cerrados (dos posturas casi iguales entre las que va y viene).

**Cuando cambia de lado, cambia la cámara** (nota 81; Jérôme: «de espalda no se verá correctamente. Cuando cambia de lado,
cambia la cámara o el ángulo de vista»). Lo que se hace de un lado y después del otro dándose la vuelta lleva un segundo juego
de vistas: `vistaB: [[-168, 10], [-128, 12]]` (tantas como `vista`; con «Girar» se cambia de vista dentro del juego del lado en
que esté), `ladoB: { postura: 1, … }` (de qué lado es cada postura: 1, del segundo; entre 0 y 1, las de paso mientras se da la
vuelta: la cámara va de un juego al otro con ese peso, por el camino corto; las que no están, 0) y `encuadraB: [...]` (las
posturas del segundo lado que tienen que caber en su juego, como `encuadra` en el primero). Los rumbos de `vistaB` se escriben
«seguidos» de los de `vista` (de −12 a −168 se va por −90, no por +90: por donde él da la cara mientras gira). Y `aguanta:
['bB']`: las posturas que una secuencia mantiene (un tramo de esa postura a ella misma) enseñando el esfuerzo, como la
`isometrico` cuando el paso entero es mantener; hace falta para el segundo lado, que se mantiene dentro de una secuencia.
Y `escalaPropia: true` (nota 173): cada vista se queda con su escala, en vez de igualarse las de los dos juegos; es para cuando el
segundo juego no es «el otro lado» sino otra manera de mirar lo mismo (el paso de las manos de la flexión diamante, desde arriba).
`auditar_entrenador.js` comprueba las cuatro claves. Y `rastroB: 'md'` (nota 129): el punto que deja estela en el segundo lado,
cuando el que trabaja ya no es el de `rastro` (lo que se hace con un brazo y después con el otro); la estela pasa a él cuando la
cámara está ya más cerca del segundo juego de vistas que del primero, y empieza de nuevo. **La cámara cambia de lado a paso
constante** (nota 129): el peso de cada postura va por el tiempo de los tramos en que algo se mueve (las pausas no cuentan) y,
dentro de cada tramo, por su tiempo y no por su curva. En `dosLados`, `o.por` puede ser uno por vista (`por: [0, 180]`: la de
entrada, de perfil, pasa por delante de él; la de «Girar», que lo ve por detrás, por detrás, que es su camino corto).

**Los que van y vuelven por un camino** (nota 84; Jerome: «Sí, cambia la cámara»). Quien recorre un tramo, da media vuelta, vuelve
y da otra media vuelta para repetir lleva ese mismo segundo juego de vistas, y se lo pone `idaYVuelta(co, [de1, a1], [de2, a2], o)`
(`70-coreografias.js`): de `de1` a `a1` es la primera media vuelta (la cámara pasa al segundo juego repartida por el tiempo de esos
tramos), de `a1` a `de2` la vuelta, y de `de2` a `a2` la segunda media vuelta (la cámara deshace el camino). Las busca en la repetición
y en cada secuencia; sin la segunda pareja, el vídeo acaba donde volvió. Para quien gira poco a poco, con muchas posturas (las
carreras que salen de un estilo), `o.porRumbo`: cada postura es del segundo lado en la medida en que su pecho ha girado. Y
`o.reparte` (nota 129), para quien da la media vuelta en menos de un segundo: la cámara empieza a cambiar de lado unos tramos antes
y acaba unos tramos después (`reparte: [4, 2]`, o un par por media vuelta: `[[4, 2], [3, 1]]`; con `porRumbo`, en segundos:
`reparte: 0.45`). Los tramos de espera que coja tienen que llegar a una postura con otro nombre (un alias de la misma). **Las dos
medias vueltas se dan de cara al lado por el que pasa la cámara**: la cámara va de una vista a su reflejo por el camino corto y
vuelve por el mismo, así que la segunda media vuelta **deshace** la primera (si él siguiera girando hacia el mismo lado, en la
segunda se le vería la espalda). `pruebas/camara.js video <ids>` lo mide, en el vídeo y en una vuelta entera de la repetición.

Los clavos: `'ti'` (el tobillo, donde esté), `'mi@0:28'` (la mano al agarre del material 0, a 28 cm
del centro), `'mi=x,y,z'` (a un punto).

**Cuánto dura un paso.** Lo que se tarda en leer su texto (`80-reproductor.js`: 4,4 s como poco, y 0,058 s por letra,
o 0,16 por carácter en chino), **no lo que dure su acción**. La repetición da las vueltas que quepan; pero una
secuencia (`sec`) más larga que su paso se queda a medias cuando entra el siguiente, y «vuelva despacio» no llega a
verse. Así que cada secuencia tiene que caber en su paso **en el idioma en que el texto es más corto** (lo que sobre
tras la última postura, si es quedarse quieto en ella, no cuenta: mantener sí puede pasar de largo). Y si el paso es
el primero, o el que sigue a un consejo, su acción arranca 0,25 s después (la cortinilla del cambio de plano).
`auditar_entrenador.js` lo mira en los once idiomas y dice cuál va más justa.

**Cuando lo que hay que enseñar no cabe en lo que se tarda en leerlo** (nota 55): el paso lo dice con `dura`
(`{ sec: […], desde: 'b', dura: 9 }`) y dura eso como poco, en todos los idiomas; el texto se queda en pantalla
mientras tanto. Es para lo que no se puede abreviar sin dejar de entenderse: en la patada de glúteo en polea, «al
terminar, cambie de pierna» se lee en 4,4 s, y volver, agacharse, pasar la tobillera al otro tobillo, levantarse y dar
la patada con la otra pierna son 8,7. La auditoría hace la misma cuenta (`durPaso`) y la coteja con el reproductor.

**A cámara lenta («½×»)** el Director va a la mitad (0,5: lo que pone el botón; hasta la nota 170 iba a 0,45) mientras se ve
un ejercicio, y el reloj del reproductor va a la velocidad de lo que se está viendo (`tm`, en `80-reproductor.js`): el paso de
un ejercicio dura el doble de lo suyo
y se ve lo mismo que a velocidad normal, más despacio (la secuencia entera y, al acabar el paso, la repetición por el
mismo punto). Lo que cabe a velocidad normal cabe a cámara lenta. El texto y la voz van a su ritmo (`tt`, el tiempo de
verdad). De cerca (la cabecera, un consejo, el cierre) no hay ejercicio que mirar despacio: el gesto del presentador
va a su velocidad y el tramo dura lo mismo. La cortinilla de un cambio de plano va con lo que tapa: al dejar un
ejercicio, despacio (el ejercicio avanza debajo lo mismo que a velocidad normal, y por eso ese tramo de cerca dura
0,3 s más); al dejar un plano de cerca, a su velocidad. Hasta el 14-11-2026 cada paso duraba lo mismo con «½×» y el
movimiento se quedaba a medias en más de la mitad de los vídeos.

**El cierre no se lleva una repetición que aún no se ha visto entera** (nota 170; `vueltaAMedias`, en `80-reproductor.js`). La
repetición «da las vueltas que quepan», y a veces no cabe ni una: el curl alterno tarda 8,4 s en hacer los dos brazos y su último
paso se lee en 5,5; la elevación de rodilla de pie, 10,4 s y 4,6. Cuando el tiempo de un paso de repeticiones se acaba y lo que
viene es un plano de cerca (el cierre o un consejo), si la repetición se cuenta (no lleva `sinCuenta`) y la tanda no ha dado
todavía una vuelta entera:

1. si a la vuelta le faltan `ESPERA_VUELTA` segundos del ejercicio o menos (6,5; en una repetición sin ninguna pausa, que es una
   marcha o una carrera, `ESPERA_GESTO`: 4,5), el paso espera a que se cierre, y un cuarto de segundo más (`ESPERA_CUENTA`) para
   que el «× 1» del contador llegue a verse antes de la cortinilla;
2. si le falta más (un paseo de zancadas de 17 s), que al menos no corte el gesto en curso: espera a la primera pausa de la
   repetición (un tramo de una postura a ella misma), si está a `ESPERA_GESTO` o menos; en una pausa, se va ya.

El texto sigue en pantalla. Se decide una vez por paso, al acabarse su tiempo (lo más que se alarga un paso son 6,75 s), y lo
que ha esperado queda en `tramo.mas`. La vuelta que se entra a medias (`{ rep: 2.1 }`) viene de una secuencia que ya enseñó lo
anterior: cerrarla es haberla visto entera. **Al escribir una repetición más larga que eso** (un paseo, unas zancadas que van y
vuelven): una pausa (`['a', 0.3]`) después de cada gesto que deba verse entero, para que el paso tenga dónde irse.

**En pausa** (nota 168) se mira con calma. Con los mandos, parado, cada paso enseña lo suyo: el texto entero y la postura a la que ese paso
lleva. Esa postura no se escribe: la busca `poses()`, en `60-director.js`, con lo que dice el paso («baje», «suba», «vuelva») y con lo que se
mueve cada punto del cuerpo (de una postura mantenida, ella misma; de una repetición, el punto más lejano del camino que ese verbo describe; de
una secuencia, su final, o lo más lejos de donde salió si vuelve al principio). Cuando la cuenta no acierta —se ha mirado paso a paso en los
859— el nombre de la postura va a mano en `ENSENA`, una tabla corta: `'id': { paso: 'postura' }`. **Al hacer una coreografía, pásela parada, paso
a paso: si un paso no enseña lo que dice, añada su línea a esa tabla.** Lo demás, parado: `mirar()` mueve solo la cámara (por eso «Girar» gira
en pausa); la **lupa** acerca el encuadre a lo que nombra el paso, y no sale si no nombra nada (`conLupa`); y la **barra** lleva a Jérôme por el
movimiento con el dedo (`posar(tau)`: un instante de la repetición, de la secuencia o del gesto, con todo ya en su sitio). Al reanudar, el paso
empieza por su principio, detrás de la cortinilla. El botón grande del centro sale solo al empezar y al acabar, donde no tapa ni la cara ni el
nombre (`colocar`). Lo mide `pausa()`, en `pruebas/auditoria.html`, con todos los vídeos; y en la app, `tools/probar_cuerpo.js` (168).

La repetición no vuelve a empezar de un paso `'rep'` al siguiente: sigue por donde iba. `{ rep: 2.1 }` solo cuenta
cuando se llega a ese paso desde una postura o una secuencia (o saltando a él con los mandos).

**La repetición sale de la postura de `inicio`, y tiene que acabar en ella.** Al repetirse, el primer tramo parte de
`inicio`: si la última postura de `rep` es otra y no está donde ella, en cada vuelta hay un cuadro en que Jérôme salta de
la una a la otra. Cuando el vídeo empieza en otra postura (sentado, antes de levantar la cadera; de pie, antes de echar a
andar), esa va en el primer paso (`pasos: ['sen', { sec: […], desde: 'sen' }, 'rep']`) y en `encuadra`, e `inicio` sigue
siendo la de la repetición. Lo mide `pruebas/movimiento.js` (bloque 18: abajo).

**Un vídeo hecho solo de secuencias** (sin `rep`) se encuadra con la postura de `inicio` y nada más: las demás hay que
decírselas con `encuadra` (en `7h`, `unasCuantas(P)`: una de cada tres).

## Los bloques

Los ejercicios se hacen por bloques, y cada bloque nuevo va en su trozo `7x` (salvo los vídeos que continúan una familia de otro trozo y usan sus herramientas, que van con ella: bloque 19; `construir.py` apunta la huella de los
pasos de cada ejercicio y saca cada `7N`, de `71` en adelante, a su fichero de `modulos/entrenador/`: ver «Por trozos»). Los bloques 1 a 15 reparten los 533 ejercicios que el
catálogo tenía hasta el 13-11-2026, y las cuentas de la tabla («quedan N») son sobre esos 533. Desde ese día el catálogo
crece con ejercicios para casa y fuera (950 fichas el 13-11, 958 el 14-11): los que pasan de aquellas 533 (botellas, silla,
mochila, toalla, mesa, aparatos biosaludables…) van en los bloques 16 en adelante; los primeros, los que no piden
material (16 a 21).

| bloque | trozo | qué |
|---|---|---|
| 1 | `70-coreografias.js` | los 40 más conocidos, de los 12 grupos |
| 2 | `71-pecho.js` | pecho: 35 (todo lo que no pide banda, máquina, cinta de suspensión, fitball ni disco) |
| 3 | `72-dorsal.js` | dorsal: 35 (quedan 5: las dominadas asistidas con banda y en máquina, las lastradas con disco y el lanzamiento de balón medicinal) |
| 4 | `73-espalda-alta.js` | espalda alta: 30 (con los 3 del bloque 1, 33 de 44; quedan 11: 5 con banda, 4 en máquina y 2 con cinta de suspensión) |
| 5 | `74-hombros.js` | hombros: 34 (con los 3 del bloque 1, 37 de 47; quedan 10: 4 con banda, 3 en máquina, 2 en multipower y 1 con disco). El 14-11-2026 (nota 47) el pino contra la pared pasó de tres pasos a cuatro: su ficha dice ahora cómo se sube y cómo se baja, y el vídeo lo hace. El 17-11-2026 (nota 52) su paso 2 acaba en «o hasta donde le resulte cómodo» (Trainwell): la coreografía es la misma; el paso dura más, lo que su texto, y Jérôme se queda ese rato arriba |
| 6 | `75-biceps.js` | bíceps: 36 (con los 3 del bloque 1, 39 de 50; quedan 11: 4 con banda, 4 con cinta de suspensión, 1 en máquina, 1 con disco y 1 con fitball) |
| 7 | `76-triceps.js` | tríceps: 37 (con los 3 del bloque 1, 40 de 47; quedan 7: 2 con cinta de suspensión, 2 con anillas, 1 en multipower, 1 en máquina y 1 con banda) |
| 8 | `77-antebrazo-pantorrilla.js` | antebrazo: 16 (con el del bloque 1, 17 de 22; quedan 5: 4 con banda y 1 con disco) y pantorrilla: 19 (con los 4 del bloque 1, 23 de 30; quedan 7: 4 en máquina y 3 con banda) |
| 9 | `78-cuadriceps.js` | cuádriceps: 31 (con los 6 del bloque 1, 37 de 50; quedan 13: 6 en máquina, 2 con disco, 2 con banda (uno, además, con polea), 1 con cinta de suspensión, 1 en multipower y 1 con balón medicinal) |
| 10 | `79-gluteos.js` | glúteos: 43 (con los 4 del bloque 1, 47 de 57; quedan 10: 6 con banda, 3 en máquina y 1 con fitball) |
| 11 | `7a-isquiotibiales.js` | isquiotibiales: 22 (con los 4 del bloque 1, 26 de 35; quedan 9: 5 en máquina, 2 con banda y 2 con fitball) |
| 12 | `7b-abdomen.js` | abdomen y lumbares: 40 (con los 4 del bloque 1, 44 de 56; quedan 12: 2 con banda, 2 en máquina y 8 con fitball, balón medicinal, barra o rueda) |
| 13 | `7c-banda.js` | con banda elástica, de todos los grupos: 38 (los 37 que quedaban «con banda» en las filas de arriba y la rotación externa con bufanda, que es de las fichas nuevas). Con él, 456 con vídeo; de las 533 primeras quedan 78: las 41 de máquina y multipower (bloque 14) y las 37 de cinta de suspensión, fitball, disco, balón, anillas y rueda (bloque 15) |
| 14 | `7d-maquinas.js` | en máquina y en multipower, de todos los grupos: 41 (las 35 «en máquina» y las 6 «en multipower» que quedaban en las filas de arriba). Con él, 497 con vídeo; de las 533 primeras quedan 37: las de cinta de suspensión, fitball, disco, balón, anillas y rueda (bloque 15) |
| 15 | `7e-accesorios.js` | con cinta de suspensión (11), fitball (10), disco (7), balón medicinal (4), anillas (2) y rueda o barra que rueda (3), de todos los grupos: 37. Con él, **534 con vídeo: las 533 primeras, todas** (y la rotación externa con bufanda, de las nuevas) |
| 16 | `7f-estiramientos.js` | estiramientos sin material (o con una pared), de las fichas nuevas: 30 (cuello, espalda alta, hombros, pecho, dorsal y brazos). Con él, **564 con vídeo** |
| 17 | `7g-estiramientos-piernas.js` | estiramientos sin material (o con una pared, un escalón, una esterilla o un cojín) de tronco, cadera y piernas, de las fichas nuevas: 41. Con él, **605 con vídeo** |
| 18 | `7h-piernas-sin-material.js` | sin material (o con un escalón, una escalera o unas cajas de zapatos), de las fichas nuevas: cuádriceps (28) e isquiotibiales (5), 33. Con él, **638 con vídeo** |
| 19 | `7i-gluteos-sin-material.js` (21) y `7h` (8), `79` (4), `7g` (2) | sin material (o con una pared o una escalera), de las fichas nuevas: glúteos y cadera, 35. Con él, **673 con vídeo** |
| 20 | `73` (9), `77` (8), `7h` (7), `74` (4), `71` (3), `7i` (3) | sin material (o con una pared), de las fichas nuevas: pantorrilla (16), espalda alta (9), hombros (4), pecho (3) y antebrazo (2), 34. Con él, **707 con vídeo** |
| 21 | `7j-abdomen-sin-material.js` (27) y `7h` (2), `77` (2) | sin material (o con una pared o un banco del parque), de las fichas nuevas: abdomen y lumbares, 31. Con él, **738 con vídeo**: todas las fichas que no piden material |
| 22 | `75` (14), `76` (7), `77` (9) | con botellas o garrafas, de las fichas nuevas: bíceps (14), tríceps (7) y antebrazo (9), 30. Cada uno, junto a su gemelo de mancuernas, con sus herramientas. Con él, **768 con vídeo** |

En un trozo de bloque, los ejercicios van **por familias**, con una función por familia (en `71-pecho.js`:
`tumbado(inclinación)`, `brazo(inclinación, desde el hombro)`, `pressMancuernas`, `pressBarra`, `aperturas`, `cruce`,
`plancha`…; en `72-dorsal.js`: `cuelga`/`activo`/`arriba` (colgado), `palanca(cabeceo, ángulo de los brazos)` (el front
lever), `sentado` + `arribaJ`/`abajoJ` (los jalones), `inclinado(ángulo)` + `colgando`/`anteTronco` (los remos),
`arrodillado`…; en `73-espalda-alta.js`: `remoSentado(manos, mano, {…})` (en la máquina de remo), `bocaAbajo` +
`brazoEn(postura, ángulo, altura)` + `elevacionProna` (la Y, la T, la I), `aUnBrazo(postura, muñeca, …)` (el cuerpo, a
un brazo estirado justo de una mano apoyada: las flexiones escapulares)…; en `74-hombros.js`: `sentadoEnRespaldo(grados)` y
`sentadoAlBorde(inclinación)` (en un banco), `poleaLado(alto)` + `alAsa(alto)` (la polea a una mano: se gira hasta que la
mano llega al asa), `enCruz` y `cuelgan` (los pájaros), `enBancoAlto` (boca abajo, con los brazos colgando), `planas(postura)`
(las manos, planas en el suelo con los dedos hacia delante, llegue el antebrazo como llegue), `picaEn(muñecas, alto)` (la
pica: `arriba(beta)`, con los brazos estirados, y `abajo(beta, y)`, con la frente a «y» del suelo; con beta −20 es una
plancha y con 34 la V invertida, así que de una a otra solo sube la cadera) y `pino(cabeceo, muñecas, zHombros, extra,
yHombros)` (cabeza abajo sobre las manos)…; en `75-biceps.js`: `codoDe(postura, adelante, fuera)` + `doblado(postura, codo, grados)`
(el curl: el codo se fija en su sitio y el antebrazo gira sobre él; con una barra, `codoHacia` y `abre`, para que las manos no
cambien de sitio en ella), `curlBarra({…})`, `alterno({…})`, `PRED` (el banco predicador: el cuerpo sentado, dónde va el cojín
para ese cuerpo, el codo sobre él)…; en `76-triceps.js`: `alzado(postura, hacia dónde, hacia dónde se dobla, grados, G)` (el
brazo casi estirado desde el hombro: devuelve el codo, que ya no se mueve, y el puño de arriba), `frances({…})` (tumbado en
cualquier banco: el brazo quieto y el antebrazo que baja hacia la cabeza), `dosManosArriba({…})` (una mancuerna entre las dos
manos por encima de la cabeza: para subirla, rodea la cabeza), `patada(postura, brazo, antebrazo, lado)`, `empujon({…})` (ante
la polea alta, con el codo en el costado), `pressCodos({…})` (los press con los codos pegados) y `plana(postura, dedos)` (la
mano abierta, plana en el suelo o en el banco, llegue el antebrazo como llegue)…; en `77-antebrazo-pantorrilla.js`: `enMuslos` + `curlMunecaBarra({…})` (sentado, con los antebrazos a lo
largo de los muslos y las muñecas pasadas las rodillas), `arrodillado(atrás, cabeceo)` + `anteBanco` (de rodillas ante un banco
atravesado, con los antebrazos encima y las manos por fuera del borde), `paseo(base)` (andar de verdad: `tramo`, las posturas y la
secuencia de cuatro pasos; `vuelta`, la media vuelta; `enMarco`, del marco de quien anda al mundo), `aCoger(base, agarre)` (agacharse
a por lo que espera en el suelo), `estiraMuneca({…})`, `enBorde(x, talón)` (el pie en el borde de un escalón), `pieEnBloque` +
`sentadoEn` / `pieBajo` + `sentadoBajo` (sentado con los pies en un bloque, o en un banco bajo con los pies en el suelo) y
`enTalon(lado, [x, z], grados)` + `piesEnTalon` (el pie apoyado solo en el talón, con la punta levantada: el tibial)…; en
`78-cuadriceps.js`: `agachado(pies, y, z, inclinación, extra)` (en sentadilla sobre los dos pies: la cadera a esa altura y a esa
distancia por detrás de los tobillos, el tronco inclinado eso y la cabeza mirando al frente), `altoCon(dx)` (lo más alto que puede
ir la cadera con un tobillo a `dx` de su vertical: de pie con los pies muy abiertos), `abrirPies(posturas, prefijo, base, de, a, fin,
segundos)` (abrir los pies de uno en uno y por el aire: añade sus posturas y devuelve los tramos), `alAire(grados, caída)` (un pie
en el aire, girado y con la punta algo caída), `ESPALDA` + `A_LA_BARRA` + `enBarra(n)` (la barra sobre los hombros: el material,
los brazos y los clavos), `subidaBanco(carga, clavos)` (subir a un banco y bajar, primero una pierna y después la otra, y la
siguiente vez al revés: las posturas, la repetición y por dónde va el pie para no atravesar el canto), `DE_RODILLAS` + `K_ROD`
(de rodillas: con `porArco`, la cadera gira sobre las rodillas) y, tumbado de lado con la cabeza en la mano, el codo que se
apoya donde le toca (a un brazo del hombro y a un antebrazo y una mano de la cabeza) y `medio(lado)` (a medio rodar de un lado
al otro sobre la espalda: la orientación se da por sus ejes, con `base: baseEjes(…)`)…; en `79-gluteos.js`: `deLado` + `almohada` +
`piernaAbajo`/`piernaArriba`/`piernaCon` (tumbado de lado, con la cabeza sobre el brazo de abajo: la pierna de abajo descansa donde la
zapatilla no se hunde y la de arriba gira sobre su cadera) y `darLaVuelta(posturas, prefijo, de, dobladas)` (cambiar de lado rodando
sobre la espalda: añade sus posturas y devuelve los tramos), `recostado` + `enLinea(grados, hombro)` + `antebrazoEn` (de lado sobre el
antebrazo: con la cadera en el suelo o en línea, sin que el hombro de abajo se mueva de encima del codo), `aCuatro` (a cuatro patas),
`aLaPared` + `piernaRecta(postura, fuera, atrás)` (de pie con las manos en la pared), `enPuente(grados)` y `enBanco(alto de la cadera)`
(el puente y el hip thrust: los hombros no se mueven de su sitio) con `enIngle(postura, radio)` (dónde descansa lo que se lleva en el
pliegue de la cadera: la barra con su almohadilla, las mancuernas), `zancadas(x, carga, xa)` (todas las posturas de una zancada, dichas
por dónde pisa el pie de delante: `pie`, `alta`, `baja`; el paso al frente, `va` y `talon`, y su vuelta, `empuja` y `vuelve`; el paso
atrás, `atras` y `sube`; y andando, `alza` y `pasa`), `conMancuernas` y `conBarra` (la carga: vale con el cuerpo mirando a cualquier
lado), `andando(x, carga, juntando)` (las zancadas caminando: ida, media vuelta y regreso, con `enMarco`, como los paseos del bloque 8),
`lateral(carga, inclinación)` (el paso de lado y la bajada, con la espinilla a plomo: se busca hacia dónde va la rodilla), `bulgara(carga)`
(el pie de atrás sube al banco por el aire, sin cortar su canto), `corre(f)` + `corriendo(izquierdo, derecho)` (los brazos, como al
correr: los del bloque 9) y `abrirPies`, `altoCon` y `alAire` (las del bloque 9, que cada trozo guarda las suyas); en `7a-isquiotibiales.js`: `dePie` + `despegado` + `enUna(grados, extra, tobillo)` (el peso muerto a una pierna, escrito con el apoyo en la izquierda: el pie libre se despega primero un poco, plano, y después va atrás en línea con el tronco; el otro lado, con `refleja`), `cuelgaD(postura, x, dz)` (el puño derecho colgando del hombro con el brazo estirado), `talonAlGluteo(postura, grados)` (el curl de pie, con el muslo a plomo), `enBanco()` + `colgada(postura, x, muslo, rodilla)` (boca abajo en el banco, con la cadera en su borde y las piernas colgando en diagonal), `sobreElTalon(caída, fuera)` (el pie apoyado en el talón con la punta hacia arriba: sus vectores y a qué altura queda el tobillo) y `DE_RODILLAS_F` (de rodillas para caer hacia delante: el tobillo, justo a una pierna de la rodilla); en `7b-abdomen.js`: `tablaR(grados, giro)` (la tabla girada sobre su eje largo, con `base`) y `espejo(postura)` (la del otro lado cuando lleva `base`), `aCuatroEn(muñecas)` (a cuatro patas con las manos donde ya estaban: para doblar la espalda sin moverlas), `recostadoEn(hombro, cadera)` + `plancha(baja)` + `vueltaRecta` (de lado sobre el antebrazo: el hombro y el tobillo de abajo no se mueven al subir la cadera), `enrollado(postura, grados)` (boca arriba, la pelvis gira hacia las costillas y los hombros se quedan en el suelo), `sentadoL(inclinación, curva, …)` + `tendidas` (los L-sit), `plegado` + `aLaBarra` (colgado, con las piernas arriba), `tramo` + `alReves` (andar hacia delante y hacia atrás), `aPlomo` (el brazo que cuelga con peso) y `enMarco` + `vuelta` (la media vuelta, del bloque 8); en `7c-banda.js`: `atada(dónde, alto, tiras)` (la banda con su lazo en el poste), `alAire(pie, x, z, alto)` (el pie a medio paso), `arrodillado(rumbo, extra)` (de rodillas y derecho, mirando hacia donde se diga: la media vuelta del press Pallof), `agachado(alto, inclinación, x, z, pie izquierdo, pie derecho)` + `enSuelo(x, z, abre)` (la media sentadilla y el cuarto de sentadilla de los pasos con minibanda, con cada pie donde se diga), `ASIENTO(postura)` (a qué altura queda la cadera sentado en el suelo), `pieA(grados)` + `sentadoUna(inclinación, grados, extra)` (sentado con una pierna estirada y el talón descansando en el suelo sea cual sea el ángulo del tobillo) y `enElBanco(mano, dónde)` (de rodillas, con el antebrazo en el banco y la otra mano con la banda por debajo, por encima o al lado); en `7d-maquinas.js`: `sentado(alto, recostado)` + `silla(alto, recostado, o)` (el cuerpo sentado en una máquina y las piezas de su asiento y su respaldo, hechas para ese cuerpo), `rodillaDe` + `pierna(rodilla, grados)` (la pierna que gira sobre una rodilla que no se mueve: el eje de la máquina va en ella), `deCadera(dentro, …)` (la abductora y la aductora: cada muslo gira sobre su cadera y lleva su palanca), `PR` + `enPrensa` + `piePrensa` / `puntaPrensa` + `prensa(dónde espera la plataforma, cuánto corre)` (la prensa a 45°: el cuerpo, el pie plano o apoyado solo en su parte delantera, y la máquina), `HK` + `enHack` + `hack(…)` (la máquina hack), `CFT` (el curl femoral tumbado), `palanca(lado, eje, asa, o)` (una palanca con su asa: los press, los fondos, los remos y el curl), `pressPecho(o)` (el eje sale de dónde empieza y dónde acaba el asa), `remoMaquina(alto)`, `contractor(hombro, radio, …)`, `asistidas(manos, mano, más)` (las dominadas en la máquina) y `multipower(z, y0, o)` + `pressMultipower(o)` + `enBarraM(G)` (las guías, la barra que solo sube y baja y las manos clavadas a ella)…) y cada ejercicio es esa función con sus números. **Cada ejercicio se coteja con su ficha paso a paso**:
si el paso 2 dice «suba las mancuernas», en el paso 2 suben; si dice «las palmas enfrentadas», se miran.

Las ayudas que valen para cualquier bloque están en `70-coreografias.js` (nacieron en el bloque 3 y el 4 las subió
allí; cada trozo es una función cerrada y no ve las de otro): `conAgarre(postura, punto, polo, lado)` (el centro del
puño cae en ese punto del mundo: una barra que va al ombligo, una mancuerna junto a la cadera), `estirado(postura,
hacia, lado)` (el brazo, estirado desde el hombro hacia un punto: la polea), `inclinado(ángulo, extra)` (la bisagra de
cadera), `colgando(postura, manos, delante)` (los brazos a plomo), `anteTronco(postura, arriba, fuera, x)` (un punto
ante el tronco: el ombligo, el pecho), `cuelga`/`activo`/`clavosB`/`barraD` (colgado de la barra), `une`, `busca(f, meta,
lo, hi)` (el valor con el que algo mide lo que tiene que medir: cuánto hay que inclinarse para llegar a un asa),
`aUnBrazo(postura, muñeca, lo, hi)` (el cuerpo, a un brazo estirado justo de una mano apoyada) y, sentado en un banco,
`silla5(grados)` + `sentadoEnRespaldo(grados)` y `BANCO_DETRAS` + `sentadoAlBorde(inclinación)` (nacieron en el bloque 5 y el 6
las subió allí); tumbado boca arriba, `bancoDe(grados)` + `tumbadoEn(grados, extra)` (0, plano; 45, inclinado; −15, declinado: las
mismas medidas que las del bloque 2, que guarda las suyas); y, para el codo que no se mueve, `flexion(postura, codo, grados,
hacia)` y `flexionG(postura, codo, grados, hacia, G)` (el antebrazo gira sobre un codo fijo; con G, el puño no cambia de sitio
en su barra) con `dirFlex` y `abre` (nacieron en el bloque 6 y el 7 las subió allí); la mano dicha en el mundo, `manoHacia(postura, lado,
dedos, palma, tipo)` (hacia dónde van los dedos y hacia dónde mira la palma: devuelve el `prono`, el `mun` y el `lat` que hacen
falta con el brazo tal como queda); de puntillas, `deTalon(grados)` (cuánto se adelanta y sube el tobillo: la cadera va con él) y
`enPunta(x, talón)` (el pie apoyado solo en la punta: por ahí se despega y se posa); sobre un muslo, `puntoEnMuslo(postura, s, h,
lado)` (un punto sobre el muslo tal como queda: lo que se lleva encima sube y baja con la rodilla) y `enSuMuslo(postura, lado)` +
`enSusMuslos(postura)` (la mano que descansa en el muslo de su lado, plana y sobre su cara de arriba, no dentro de él) (nacieron en
el bloque 8, donde se llamaban `manoA`, `sobreMuslo`, `manoEnMuslo` y `manosEnMuslos`, y el 9 las subió allí con nombres que no
tiene ningún otro trozo: un nombre del motor que aparece en un trozo se importa en él, y su fichero cambia de nombre); y, tumbado
de lado, `pieSobreSuelo(postura, lado)` (el tobillo de abajo sube lo justo para que la zapatilla, que es más ancha que él, no se
hunda; nació en el bloque 5 y el 9 la subió allí). Lo que se
coge más tarde (el agarre de la polea, la barra T en el suelo, unas mancuernas) espera en su sitio: `reposo` en el
material y en la coreografía. Y si dos cosas se cogen en momentos distintos (el asa de una polea y después la de la
otra), cada una trae su lista: `reposoEn: ['s', 'g1']`, en su material (espera mientras la postura de la que se sale
esté en esa lista).

Lo que casi no se mueve (encoger los hombros, juntar los omóplatos, los círculos de hombros) se escribe con `hom:
[sube, adelanta]`, en centímetros: 6 de subida es «lo más alto que pueda»; −3 de adelanto, los omóplatos juntos.

**El codo que no se mueve** («sin mover los codos», «sin despegar el brazo»): las dos posturas dan el mismo codo (un punto
del mundo, a un brazo justo del hombro) y la muñeca a un antebrazo justo de él, con `polo` hacia el codo. Entre una y otra el
brazo no cambia y el antebrazo va por su arco: el codo se queda donde está (medido: 0 cm). Y con el brazo casi estirado, que el
antebrazo se doble solo hacia delante respecto del brazo, nunca hacia dentro: si no, la mano (que se orienta por la bisagra del
codo) no sabe hacia dónde mira. Por eso con una barra el codo va en la línea del hombro al puño (`codoHacia`, `alzado`); y donde
el antebrazo tiene que ir hacia dentro (el codo en el costado y las manos juntas en la barra en V de la polea), o el brazo
cuelga estirado, la mano se dice en el mundo (`palma: […]`, y `barra: […]` si agarra una barra).

**Los saltos** (bloques 1, 8, 9, 10 y 11). En el aire no hay nada clavado (`[]` en ese tramo). Se despega por las puntas y se cae sobre
la parte delantera del pie, que rueda hasta el talón mientras la cadera baja. Con el tobillo clavado, pasar de pisar de plano a
estar de puntillas en un solo tramo hunde la zapatilla (el tobillo va en línea recta y el pie gira sobre su bola: 1,1 cm con 48°):
entre agachado y despegando va una postura de **medio empuje**, con el talón a medio levantar y la cadera a medio camino. En un
salto que cambia de sitio (el horizontal) las posturas de la vuelta son las de la ida giradas media vuelta, y la cámara encuadra
todo el recorrido. Y un brazo que sube de golpe (del costado a por encima de la cabeza) también se reparte entre las posturas del
impulso: en un solo tramo de una décima, la mano iría a más de medio metro por cuadro.

**El pie libre que viaja lejos, clavado a su camino** (bloque 11). En el peso muerto a una pierna el pie libre va de estar despegado
junto al otro a quedar atrás, con la pierna recta y en línea con el tronco. Suelto, de una postura a otra la rodilla se estira antes de
que el muslo haya girado, y la zapatilla corta el suelo (hasta 6 cm). Con su tobillo en los clavos de esos tramos va en línea recta de
una postura a la siguiente, y la pierna se dobla lo que haga falta. Mientras se mantiene la postura (`clavosEn`) solo se clava el pie
de apoyo. Y **de rodillas, con la pierna casi recta** (el curl nórdico, al caer hacia delante), el tobillo tiene que quedar justo a
una pierna (38 cm) de la rodilla: con medio centímetro de menos, la rodilla salía 3 cm por debajo de su sitio (`DE_RODILLAS_F`).

**Lo que enseñó el bloque 12.**
- **`refleja()` no refleja `base`** (la postura dicha con los ejes del tronco) **ni los pies dichos en el mundo para los dos a la vez
  (`t`)**: la postura del otro lado sale con el tronco sin reflejar y la mano de apoyo se queda en el aire. En `7b-abdomen.js`,
  `espejo()`. Boca abajo (cabeceo 90) el rumbo y el alabeo de `giro` giran lo mismo: el giro sobre el eje largo del cuerpo va con `base`.
- **Las posturas de la repetición cuentan como quietas** para `pruebas/contactos.js`: una mano abierta con la palma hacia abajo a
  menos de 6 cm del suelo es un «hueco», y una mano dicha en el mundo con sus dedos tiene que tocar algo. La mano que va por el aire
  a medio tramo: más alta, o dicha con `prono`/`mun` (la muñeca doblada hacia atrás, `mun` negativo, para que los dedos no caigan).
- **La mano que cambia de sitio va clavada** (`K4` en ese tramo): suelta, al bajar el hombro se hunde en el suelo antes de despegarse.
- **De lado sobre el antebrazo, el cuerpo recto no cabe entre el hombro y el pie de tumbado**: tumbado, el tronco va doblado y la
  cadera queda 4 cm más cerca del hombro. Si se dejan fijos el hombro y el tobillo de tumbado, la cadera se queda baja (148° en
  vez de recta). Se hace al revés: primero la plancha recta (de ahí sale el tobillo) y después el recostado que deja la cadera a
  una pierna de ese tobillo (`recostadoEn`).
- **Los L-sit en el suelo, con el tronco derecho** (rehechos el 18-11: Jerome vio que 4 cm con el tronco inclinado era poco). La
  pelvis no es una bola: derecha, toca el suelo con su centro a 9,7 cm; inclinada 13°, a 11,8. Sentado derecho, el hombro queda justo
  a un brazo estirado del suelo (con la palma plana), así que lo que despega la cadera es bajar los hombros (`hom`): con −6 sube
  5,6 cm y los talones quedan a 9 del suelo. Inclinar y redondear el tronco para «ganar sitio», como iba antes, no es una L (67° entre
  tronco y piernas) y encima sube menos (4,3 cm). La altura de sentado se busca con `troncoAPlano`; no se da por sabida.
- **Las manos detrás de la cabeza no bajan los codos**: con la muñeca en la nuca el codo queda siempre a la altura de la cabeza.
  En el abdominal completo los codos se quedan a 17 cm de las rodillas; más cerca no llegan sin doblar el tronco más de lo que da.
- **Un paso que no cabe en su lectura** (el cambio de lado de las planchas laterales, el cambio de mano del paseo de maleta) lleva
  `dura`, como el cambio de pierna de la patada de glúteo en polea.
- **Colgado, lo que gira es la cadera: el tórax no se mueve.** En el limpiaparabrisas, girar la pelvis y deshacer el giro con la
  columna (`col`) inclinaba el tórax: un hombro bajaba 13 cm y la mano de ese lado se soltaba 3 cm de la barra (lo dijo la auditoría:
  «lo clavado se mueve»; los brazos van casi estirados, con 0,3 cm de holgura). Se hace al revés: el tórax de la postura de arriba se
  deja como está y se calcula la pelvis que lo deja ahí con ese giro de columna (Bp = Bt · Rᵀ, con R el tórax que da `col` visto
  desde una pelvis sin girar). Los dos hombros no se mueven y la pelvis gira casi sobre sí misma. Y la barra, más ancha (`ancho: 84`):
  los pies barren 72 cm a cada lado.

**Lo que enseñó el bloque 13.**
- **`rumbo` positivo es la cámara hacia SU izquierda** (+X): de frente, su izquierda cae a la derecha de la imagen. Con el signo
  cambiado, el brazo o la pierna que trabaja queda del lado de lejos y el lazo de la banda no se ve. La primera vista, del lado
  de lo que trabaja (o de frente, si son los dos).
- **Lo clavado de un tramo es lo de la coreografía (`clavos`) o lo que diga el tramo; `clavosEn` solo vale mientras mantiene la
  postura.** Un pie que va por el aire y está clavado (`T2`) hace el camino en línea recta; sin clavar, lo hace girando las
  articulaciones (un arco) y, si la cadera baja a la vez, corta el suelo (el pie libre del peso muerto a una pierna: −2,9 cm). Se
  deja sin clavar solo lo que tiene que hacer un arco de verdad (la pierna que se estira desde la rodilla: el muslo no se mueve).
- **Con la punta del pie hacia arriba, lo más bajo de la zapatilla es el contrafuerte del talón**, y `bajoZapa` (la suela) no lo
  ve: el talón apoyado se busca con `zapaAPlano`, que es lo que mide `contactos.js`. Y la altura del tobillo cambia con el ángulo
  del pie (de 9,9 cm con la punta estirada 40° a 6 con los dedos hacia la espinilla): se busca en cada postura.
- **`{ e, z, g, c }`: con `g: 0` el codo se dobla hacia arriba**; para doblarlo en horizontal (los brazos en cruz que se abren),
  `g: 90`. Un codo «un poco flexionado» con `g: 0` sube el puño 6 cm.
- **Una tira que va de un lado a otro del cuerpo lo atraviesa** si no se le dice por dónde pasa: `rodea` (la elipse del tronco:
  solo la rodea si en línea recta la cruza; con `siempre`, también cuando no: la que va por la espalda), o un punto `por` (la
  banda de la patada de glúteo pasa por dentro de la rodilla de apoyo). Y una tira es un trazo por tramo, con una sola
  profundidad: larga y pegada al cuerpo, se parte con `por` o con `rodea` para que cada trozo quede delante o detrás de lo suyo.
- **La banda que cuelga de la barra no pasa por delante de la cara**: en las dominadas asistidas va entre la cabeza y la mano.
- **El banco, a un lado.** Con las muñecas por fuera del borde de delante del banco, la otra mano no llega a ponerse debajo de
  la que trabaja (65 cm desde el hombro, y el banco en medio). El banco termina a 8 cm del antebrazo que se apoya y el otro
  brazo pasa por ese hueco. Y se mira desde su derecha y desde arriba: desde la izquierda el banco tapa las manos.

**Lo que enseñó el bloque 14.**
- **Una palanca gira hasta donde está la mano (o la pierna) que la mueve, y la mano va clavada a su asa** (`'mi@0:1'`): es la mano la
  que sigue el arco de la máquina. Así el asa queda siempre a la misma distancia del eje y la palanca no se estira. Donde el eje de
  la máquina pasa por una articulación (la rodilla en la extensión y en los curls; el codo en el curl; el hombro en el contractor y en
  las elevaciones laterales; la cadera en la abductora), el miembro y la palanca giran juntos y no hace falta clavar nada.
- **`lim` va con el signo del giro**: girar sobre +X *baja* el ángulo de perfil (lo que apunta hacia delante baja; lo que apunta hacia
  arriba va hacia delante). Con el límite al revés la palanca se queda en su tope, y la mano, clavada a ella, tira del cuerpo: en el
  curl los antebrazos no subían, en el crunch el tronco se doblaba el doble y en los remos las manos se quedaban a medio camino. Se ve
  en la hoja de repaso; ninguna medida lo dice (lo clavado no se mueve: 0,000).
- **`refleja()` no refleja lo compartido** (`p`, `t`: se reflejan solos al resolver la postura). Para dar a mano la pierna derecha con
  la receta de la izquierda, `reflejo(receta)`: con `refleja({ p: … }).p` el pie derecho iba al sitio del izquierdo.
- **Los discos, donde no tapen lo que trabaja**: en la prensa, por detrás de la plataforma; en la hack, por detrás de los raíles; en el
  hip thrust, al pie de la máquina y no junto a la cadera. En el multipower, discos de 17 cm y ninguna vista de perfil (de lado, el
  disco de cerca queda justo delante del tronco): de tres cuartos por delante y por detrás, y los press tumbado, desde arriba.
- **Una máquina alta achica a Jérôme** (el encuadre mete todo el material): `encuadre: [puntos]` en la máquina dice qué tiene que
  caber; en los press tumbado del multipower, hasta 152 cm (178 en el inclinado): las guías se salen del cuadro por arriba.
- **De pie y agarrado arriba, los brazos no van estirados del todo**: de pie, «la vida» pasa el peso de un pie al otro y la mano
  clavada queda un pelo fuera de alcance (0,07 cm: la auditoría lo ve). En las dominadas asistidas, el hombro a 58,3 de la mano.
- **`esfuerzo` solo vale con `rep`**: una coreografía hecha de secuencias (el curl femoral de pie, la elevación glúteo-isquio) no lo lleva.
- **Las asas de junto a la cadera, a 29,5 cm del centro** cuando el muslo de ese lado baja hacia el suelo (la prensa a una pierna): a
  27, la mano, que va clavada, queda dentro del muslo.
- **La cabeza y las barras no las mide ningún control** (`contactos.js` mira el suelo, las paredes y la tapa de los bancos planos: ni
  el cuerpo contra las piezas de una máquina, ni la cabeza contra una barra). En las dominadas asistidas, con el tronco a plomo, la
  barra le cruzaba la cara al subir y el tubo que bajaba de la viga le quedaba delante de los ojos; en la hoja de repaso pasó por «la
  barra, delante de la cara». Ahora va como en las dominadas del bloque 1 (arriba, el tronco 9° atrás: la cabeza pasa por detrás de
  la barra) y la viga acaba por delante de las asas. Se midió aparte, pieza a pieza: lo que pinta el material (cada cilindro) contra
  el pelo, la nariz, el mentón y el tupé, en cada instante. ~~Falta hacer de eso un control~~ **Hecho el 20-11-2026 (nota 63):**
  - *El control.* `cabezaACilindro` (30-cabeza.js) mide lo que le falta a la cabeza para tocar un cilindro, y `contactos.js` se lo
    pasa a todo cilindro que pinta el material, espiando `Cilindro.pon` (lo que se mide es lo que se dibuja: la barra de dominadas,
    la de pesas, los tubos y las asas de una máquina, un mango, los ramales de una cuerda). Dos medidas: `cabeza-barra` (cada
    tramo en 25 instantes y cada postura mantenida; límite, 2,5 cm) y `cabeza-barra-vida` (el vídeo cuadro a cuadro, con la demora
    del tronco y de la cabeza; 3,5). Los cojines, las placas y los discos no son cilindros: eso sigue sin control (se mide a mano,
    como en el bloque 14).
  - *Los doce vídeos corregidos.* Cada uno, por lo suyo, y las cuatro maneras sirven para lo que venga:
    1. **Colgar un poco más atrás** (`masAtras`, en 72-dorsal.js). En una dominada la cabeza se echa atrás con el tronco; si sale de
       justo debajo de la barra, a media subida el pelo se le mete. Con la cadera 2,5–4,5 cm más atrás al colgar, pasa.
    2. **Una postura intermedia** cuando el camino recto entre dos posturas atraviesa algo (el push press: la barra sale de los
       hombros y tiene que rodear la cara; las dominadas comando: la cabeza tiene que apartarse ANTES de llegar a la barra). Para
       que no se note la costura, el primer tramo va en `lineal` y el segundo en `sale` (que arranca al doble de su velocidad
       media): con t2 = 2 · t1 · d2 / d1 la velocidad no cambia en la postura intermedia. Al bajar, `lineal` y `lineal` con los
       tiempos en proporción a los caminos. Y `esfuerzo` lleva los índices de los tramos nuevos.
    3. **La cabeza se aparta, como con una barra de verdad.** En los press la barra sube recta por delante de la cara: abajo
       descansa en lo alto del pecho con la cabeza echada atrás (cab −15), y arriba la cabeza vuelve. Con la cabeza quieta habría
       que sacar la barra 20 cm por delante del pecho (la nariz de Jérôme llega a 15,7 cm del eje del cuello).
    4. **La mano, dicha en la cabeza** (el crunch en polea: «junto a las sienes»). Un punto fijo del tórax no sigue a la cabeza
       cuando gira: el punto se dice en la cabeza y se pasa al marco del tórax con `giroX(cab)`.
  - *Lo que hay que mirar al mover una postura de arriba:* el codo. Subir o adelantar el puño puede dejarlo fuera de alcance: el
    brazo queda bloqueado (2,3°, el tope del cálculo) y la ficha dice «sin bloquear los codos». Se compara el ángulo de antes.
  - *Las vistas.* `vista: [22, 78]` son DOS vistas (la segunda, con «Girar»): de frente una barra por delante de la frente parece
    bien aunque le cruce la cabeza; de lado se ve. Mirar siempre las dos.
- **El pie que no se mueve, no se va** (control `pie-deriva`, 20-11-2026): el tobillo que acaba un tramo donde lo empezó no puede
  apartarse más de 2 cm por el camino. Si salta, falta clavarlo en ese tramo (el cuarto elemento del tramo, o `clavos`).
- **Lo que apoya en una pieza de la máquina se clava, como en el suelo.** En la hack los pies iban al mismo sitio en cada postura, pero
  sin clavar, y a media repetición el tobillo se iba 4 cm y la zapatilla se hundía en la plataforma. Tampoco lo dice ningún control
  (`contactos.js` no mira la plataforma, y lo clavado solo se mide si se clava): se midió aparte lo que acaba donde empezó y entre
  medias se mueve. En las máquinas, `clavos` lleva las manos **y los pies** (`M2.concat(T2)`) siempre que los pies no se muevan.

**Lo que enseñó el bloque 15.**
- **Una pelota se mide como se dibuja** (`piezaAEsfera`, 20-figura.js; `huecoPelota` y `pelotaContra`, 50-material.js): lo que le
  falta a cada pieza del cuerpo (la zapatilla, la pierna, el muslo, el tronco, la mano…) para tocar la esfera. Con eso se hace todo
  lo demás: `posada(P, piezas, C, dir)` corre la cadera lo justo para que el tronco descanse en el fitball sin hundirse; la muñeca
  de la mano que se apoya en una pelota o coge un balón queda a la distancia a la que la mano lo toca (se busca: `conBalon`,
  `alCuerpo`); y el fitball que rueda se pone donde lo pisan.
- **El fitball que rueda, de tres maneras**, según lo que lleve encima:
  1. *Boca arriba, con los talones o las plantas encima* (los curls femorales): `sigue: { que: 'pierna' }`. En cada cuadro la pelota
     llega rodando desde más allá de los pies hasta tocar la zapatilla o la pierna, tal como se dibujan. Sale exacto y sin números a
     mano, y es continuo porque por debajo la pierna es convexa (talón, pantorrilla, planta).
  2. *Boca abajo, con las piernas encima* (el encogimiento de rodillas): ahí «el primer sitio donde toca» da saltos (una espinilla
     tendida toca la pelota por cualquier sitio) y hasta la manda hacia atrás. Va con `mapa`: la pelota avanza la mitad de lo que
     avanzan las rodillas (rueda sin resbalar: lo que se apoya en ella pasa de la rodilla a la espinilla), y son las POSTURAS las
     que se construyen posadas en ella (`busca` la altura de la rodilla con la que las piernas la tocan). La cadera sube deprisa
     al principio (el tronco y los muslos son una bisagra que se cierra): hacen falta dos posturas de paso, o a medio camino las
     piernas se hunden 2,7 cm.
  3. *Con las puntas de los pies encima* (la pica): va bajo lo más bajo de la zapatilla (`sigue: { que: 'dedosPie', dz }`) y los
     tobillos van clavados a su altura todo el camino.
  Y si los pies no se mueven (la flexión con los pies encima, el puente), la pelota no rueda: se queda donde la tocan las piernas
  en la postura en la que más bajan. Puesta a seguirlas cuadro a cuadro daba saltos de 36 cm.
- **El pie que descansa en algo se dice en el mundo** (`t: { punta, arriba }`), no con el ángulo del tobillo (`tob`): el pie
  suelto sigue a la espinilla, y con la rodilla un poco doblada a media repetición el pie giraba: en la flexión con los pies en
  los estribos la cinta se alargaba 9 cm.
- **Las manos en un balón van dichas en el mundo** (la palma y los dedos, como la mano que se apoya en el suelo): con el giro del
  antebrazo de cada postura, a medio camino se cerraban sobre el balón. Y `contactos.js` las cuenta como apoyadas: tienen que tocar.
- **El balón que vuela** (`suelta`, en `balon_medicinal`): el material sabe en qué tramo va y por dónde anda (`ctx.de`, `ctx.a` y
  `ctx.u`, que le da el Director): deja las manos en `u0`, llega a su sitio (la pared, el suelo) en `u1` y vuelve a ellas al acabar.
- **Por encima de la cabeza no hay sitio.** Jérôme tiene la cabeza grande (38 cm de barbilla a coronilla, y el tupé llega a 45) y
  los brazos cortos (59): un balón sostenido con los brazos estirados le queda a dos dedos del tupé. En el lanzamiento contra el
  suelo el balón sube por su arco alrededor de los hombros (tres posturas de paso: derecho de una a otra le cruzaba el tupé) y él
  lo mira: la cabeza, echada atrás 28–36°. En la pica, con la cadera sobre los hombros, la cabeza cuelga a medio metro del suelo:
  sigue mirando al suelo entre las manos (cab −50); recta, el tupé lo rozaba.
- **Tumbado con la cadera arriba, la cabeza sigue en el suelo** (`puente`): la base del cuello queda 9 cm más allá de los hombros,
  así que al levantar el tronco baja; el cuello se dobla lo que haga falta (se busca) para que la cabeza no se hunda.
- **La cinta de suspensión no se estira, y sus asas no se mueven**: cuando alguien tira de ellas con el peso del cuerpo se quedan
  donde están, como una barra fija, y es el cuerpo el que va y viene, recto, girando sobre los pies. Cada ejercicio dice dónde
  tiene los puños al final (en el tórax) y de ahí sale dónde están las asas; la otra postura es la que deja los brazos estirados
  hasta ellas (`tiron`, `alAsa`). Medido: la cinta varía menos de 2 cm en todos (0 en la flexión con los pies en los estribos).
  - De cara al anclaje, la segunda vista es **desde atrás** (`vista: [70, 150]`): de frente, un poste del pórtico le cruza el cuerpo.
  - De espaldas al anclaje las cintas le pasan por encima de los hombros y a cada lado de la cabeza: las manos van abiertas (23 cm
    del centro en la extensión de tríceps, 30 en el press) o le cruzarían la cabeza (lo mide `cabeza-barra`) o los brazos.
  - En los fondos el anclaje queda detrás y los codos se abren a los lados: hacia atrás se cruzarían con las cintas.
- **Las anillas cuelgan de dos anclajes más separados que las manos** (96 cm): con las cintas a plomo le cruzaban los antebrazos.
- **El disco, de color** (rojo): negro, sobre la camiseta negra, no se ve. Y las cadenas del cinturón de lastre bajan por delante,
  entre los muslos, no desde los costados (los atravesaban).
- **Lo que rueda por el suelo lleva las manos a la altura de su radio** (`rodando`): en cada postura el puño queda a un brazo justo
  del hombro y a esa altura; de una a otra va clavado. El camino se da con una función (`camino(de, np, …)`: `de(u)` es la postura
  a «u» del camino, de 0 a 1) y se recorre por 8 tramos (14 en el rollout de pie), con el paso igualado (`porPosturas`: sale de
  parado, coge su paso, lo lleva y lo deja, sin cambiar de paso al pasar por cada postura; con «entra», «lineal» y «sale» de tres
  tramos desiguales, la rueda perdía de golpe el 40 % de su paso al pasar por la primera). **Ojo con que el puño llegue**: si el
  hombro queda a más de un brazo de la altura de la barra, `rodando` deja el puño donde alcanza y la barra se levanta del suelo
  (7 cm en el rollout de pie, a un tercio del camino, con el tronco yendo derecho de 107° a 76°: ahí la cadera aún no ha bajado).
  El tronco se echa lo que haga falta para que llegue (se busca), y se mide (`herramientas/rueda_alto.js`).
- **Lo tenso** (`tensos: ['ti', 'td']`, y en `60-director.js`): de una postura a otra la cadera va derecha, por la cuerda, y si el
  cuerpo gira sobre los pies clavados (una flexión, un remo colgado de la cinta) o va con las manos clavadas a lo que rueda, lo suyo
  es el arco. Por la cuerda queda más cerca, y la rodilla o el codo, que en las dos posturas van rectos, **se doblaban de paso**: de
  8 a 16° las rodillas en las flexiones y en los de la cinta, 19° los codos en la rueda, 33° en el rollout de pie y 35° en la
  sentadilla asistida (casi estirado, medio centímetro de menos son 16°). El brazo o la pierna que la coreografía dice tenso, de lo
  que lleva clavado, llega a su sitio tan estirado como en las posturas (lo que mide del hombro a la muñeca, o de la cadera al
  tobillo, va de lo que mide en una a lo que mide en la otra), y es la cadera, con el cuerpo entero, la que se aparta. Solo donde
  se pide: el motor no cambia para nadie más (medido: las 497 de antes, con el esqueleto en el mismo sitio).
  - Las piernas, en lo que gira sobre los pies con las piernas rectas (las flexiones, los remos, los curls, el press y la extensión
    con la cinta); los brazos, en lo que cuelga de ellos o rueda con ellos estirados (la sentadilla asistida, la rueda, el rollout
    de rodillas, el encogimiento de rodillas); las dos cosas, en el rollout de pie y en la pica.
  - **Con piernas y brazos tensos y casi paralelos** (el principio del rollout de pie: la cadera pasa por encima de los pies con
    los brazos a plomo), lo poco que el tronco se aparta de su camino entre dos posturas mueve mucho la cadera a lo largo: hacen
    falta más posturas (14 tramos) para que no se note.
  - No vale donde el brazo o la pierna se doblan de verdad por el camino y no en línea recta (el brazo que dobla en una flexión
    no se dice tenso: se dicen las piernas).
  - Se mide con `bulto.js` (lo que una rodilla o un codo pasa, a medio tramo, de lo que tiene en sus dos puntas; va en el zip de
    la nota 63, en `herramientas/`). En los 37 queda uno, y es de verdad: el codo en el lanzamiento contra el suelo (recoge el
    balón doblando los brazos). **En los 497 de antes lo hay** (las flexiones de los bloques 1 y 2, de 11 a 24° las rodillas; los
    pesos muertos a una pierna): no se han tocado.
- **La pierna recta del todo no tiene lado** (`CASI_RECTAS`, en `7e-accesorios.js`). Con el pie clavado, en cada cuadro la pierna
  se vuelve a resolver «hacia donde ya se doblaba» (`clavar`, en 10-esqueleto.js: el lado lo da dónde cae la rodilla mezclada
  respecto a la línea de la cadera al tobillo). Con `p: { e: 0, z: 0, c: 0 }` (la `tabla` de siempre) la rodilla cae justo en la
  línea: en la primera mitad del tramo queda un pelo a un lado y en la segunda al otro, y **a medio tramo la rodilla cambia de
  lado de golpe**: con los 14° que se doblaba de paso, un salto de 7 a 12 cm en un solo cuadro en las cinco flexiones del bloque
  (se ve la pierna doblada hacia el suelo y, de pronto, hacia arriba, que es al revés de como dobla una rodilla). Con las piernas
  tensas el salto quedaba en 2 cm; con las rodillas 6° dobladas hacia el suelo en las dos posturas (`{ e: 2.9, z: 0, c: 6 }`: se
  apartan 2 cm de la línea y no se ve), no hay salto. Lo mismo vale para un brazo casi recto: en las dominadas comando, con el
  codo de atrás ya girado del todo en la postura intermedia, al acabar de bajar cambiaba de lado (11 cm en un cuadro): gira a la
  par que sube.
  - Se mide con `salto.js` (el punto que en un cuadro se mueve mucho más que en el de antes y en el de después). En los 37 quedan
    dos que no lo son (la mano al soltar el balón, y un codo al que la mano apartada del muslo mueve 2,6 cm).
  - **En los 497 de antes lo hay, y más**: la rodilla salta de 10 a 18 cm en un cuadro, a media repetición, en catorce: `flexion`
    (12), `flexion-deficit` (18), `flexion-explosiva`, `flexion-inclinada`, `flexion-declinada`, `flexion-diamante`,
    `flexion-codos-pegados`, `flexion-manos-escalonadas`, `flexiones-yemas-dedos`, `remo-invertido` (15),
    `remo-invertido-supino`, `remo-renegado`, `curl-biceps-peso-corporal` y, al ponerse, `plancha-alta`. No se han tocado: el
    arreglo es el de aquí (lo tenso y las rodillas con lado), vídeo a vídeo, con su repaso.
- **El paso, por posturas de paso** (`porPosturas`). «entra», «lineal» y «sale» solo empalman sin tirón si los tramos andan lo que
  les toca: el primero y el último, la mitad que los de en medio por unidad de tiempo. Con tres tramos puestos a ojo, la rueda
  perdía de golpe el 40 % de su paso al pasar por la primera postura; el encogimiento de rodillas, la mitad (la cadera, de 74 a
  37 cm/s); y la sissy lo doblaba a medio camino (de 27 a 62). `porPosturas(ida, vuelta, quieto, nombres, s)` reparte el tiempo
  por lo que anda («s») lo que más se mueve: lo que rueda, en la rueda y los rollouts; la cadera, en la sissy y en el
  encogimiento (donde además las posturas de paso van más juntas al principio, que es cuando la cadera sube deprisa). Se mide con
  `paso.js` (la velocidad de la cadera, los hombros y los puños, cuadro a cuadro) y `tiron.js` (los cambios de paso en marcha).
- **De puntillas, el tobillo sube por un arco**: clavado de una postura a otra va derecho, y a medio camino la punta del pie se
  hunde (1,5 cm en la sissy, con los talones a 56°). Una postura de paso a mitad de camino lo deja en 0,4.
- **Dos controles nuevos** en la auditoría (son 83): nada del cuerpo se hunde más de 1,5 cm en una pelota (las manos que la
  sujetan, ni 3), y el fitball no se queda en el aire (siempre hay algo posado en él a menos de 1,5 cm). Y la mano apoyada de plano
  también puede estarlo en una pelota. Siguen sin control los discos, los cojines y las placas (se miden aparte, como en el 14).

### Lo que salió en el bloque 16 (22 de noviembre de 2026)

- **La mano que se despega de su apoyo (o se posa en él)** (`posada`, `conPosadas`, `enPared`, `antePared`, en `7f-estiramientos.js`).
  De una mano apoyada (dicha en el mundo: la palma y los dedos) a otra al aire (dicha con su giro y su muñeca: `manoHacia`), cada
  parte se mezcla por su lado, y a medio camino la mano se ladea y se hunde en el suelo o da la vuelta ante la pared. La apoyada
  tiene que llevar también el giro y la muñeca que le tocan en su postura (`posada(P, k, dedos, palma)`), y entre el aire y el
  apoyo va una postura con la mano ya de plano (levantada del suelo, o a un palmo de la pared).
- **La cabeza de Jérôme es grande** (33,5 cm del cuello a la coronilla, y el tupé por delante). Boca abajo en V (el perro), con
  los hombros a 45 cm del suelo, colgando lo tocaría: queda entre los brazos, algo levantada. Con las manos en una pared y los
  brazos estirados llega a la pared antes que las manos: la cabeza va caída entre los brazos y los hombros, hacia las orejas, y
  las manos se apoyan con el tronco ya casi paralelo al suelo. Mídase siempre `cabeza-suelo` y `cabeza-pared`.
- **En las posturas de paso, los brazos apoyados van algo flojos.** La vida retrasa la base un instante (0,04 s): con el brazo
  estirado del todo y la mano clavada, un cambio brusco de giro del tronco deja el hombro un centímetro más lejos o más cerca, y
  cerca del tope el codo da un salto (`pico`). En las posturas en las que solo se pasa (el cambio de pierna de la zancada baja),
  el hombro va a 2 cm menos que el brazo estirado.
- **El pie que da un paso a ras de suelo va clavado a su camino** (la zancada baja, el cruce de piernas): suelto, la pierna se
  mezcla hueso a hueso y el pie se hunde a medio camino. Y la cadera sube lo que haga falta para que la rodilla no toque.
- **La pierna de atrás, estirada, manda dónde puede estar la cadera** (`cadera(y)`, en la zancada baja): si la cadera sube sin
  irse hacia ese pie, el pie se levanta del suelo.
- **Una mano abierta que cuelga junto a una pared la medida la toma por un hueco** (mira a la pared, cerca y sin tocar). O el
  vídeo empieza ya colocado (el durmiente), o la mano roza la pared de verdad (el barrido: los dedos, con la muñeca algo doblada
  hacia el dorso, porque el antebrazo es más grueso que la mano).
- **La mano que descansa sobre la otra no es un hueco** (`contactos.js`): la medida «hueco: suelo» deja pasar la mano abierta que
  queda sobre la otra cuando esa sí está en el suelo (el libro abierto: palma con palma, tumbado de lado).
- **«Sentado», sin material**: en el suelo, con las piernas tendidas y las manos en los muslos (el abrazo).
- **De una postura a otra, una mano puede cruzar la cara.** Entre dos posturas el brazo se mezcla hueso a hueso: de los brazos en
  cruz a un abrazo, las manos subían a la altura de la cabeza y pasaban por la boca (8,7 cm dentro). Se arregla con una postura
  de paso (los brazos por delante, a la altura del pecho). **`node tools/entrenador/pruebas/manocabeza.js`** (nuevo; un minuto
  con todos) lo mide en el vídeo: la mano y el antebrazo contra la cabeza, cuadro a cuadro, y lista los que se le meten más de
  4,5 cm. No es un control: la mano en la nuca, en la cabeza o junto a la oreja se mete adrede (hoy salen nueve, todos así:
  los abdominales con las manos en la nuca, los estiramientos del cuello, la dominada comando con la cabeza junto a los
  antebrazos). Hay que mirar los que salgan nuevos, y sobre todo los que salgan «de paso».
- **Las manos en los hombros y el codo dando vueltas** (los círculos de codos): con la muñeca quieta, el codo solo puede andar
  por un círculo (los puntos a un brazo del hombro y a un antebrazo de la muñeca), y con la muñeca junto al cuello ese círculo
  pasaba pegado a la cabeza y los antebrazos se cruzaban delante del pecho. Se dice el codo (hacia dónde apunta el brazo en
  cada punto del círculo) y de él sale la muñeca, a 12 cm del hombro; la mano, doblada hacia el hombro con su giro y su muñeca
  (`prono: -90`, `mun: 60`), sin decirla en el mundo: así no se da la vuelta en ningún punto.
- **Antes de la auditoría entera, `node tools/entrenador/pruebas/movimiento.js`** (nuevo; 40 segundos con todos): lo clavado no se
  mueve de su sitio (0,02 cm), el cuerpo no da un salto (14 cm en un cuadro) ni una mano o un pie (36 cm). Es lo que la auditoría
  mide en el reproductor, y `contactos.js` no lo miraba: se le pasaron una mano que subía 52 cm en un cuadro (el despegue de la
  sentadilla con salto: los brazos, que ya vayan por delante al despegar, y el vuelo, de 0,2 s), una postura de paso a la que el
  brazo clavado no llegaba (la dominada comando: el Director arregla hasta unos 5 cm; con 6,4, la mano se quedaba a 1,5 de la
  barra) y los brazos estirados justo hasta su apoyo, que con la respiración se quedan cortos (a medio centímetro de estirarse,
  no al milímetro). **Y una secuencia tiene que caber en el paso más corto** (4,40 s menos lo que tarde en llegar): lo mide la
  auditoría («cada secuencia cabe en su paso»).

### Lo que salió en el bloque 17 (23 de noviembre de 2026)

- **Lo que se ladea la muñeca también se refleja** (`10-esqueleto.js`, `reflejo`). `lat` gira la mano sobre la palma sin signo
  de lado (`manoDe`), así que en el otro lado es el giro contrario; `reflejo` no lo cambiaba, y la mano de una postura
  reflejada (`refleja(P)`, o la derecha de un `m` dicho para las dos) quedaba ladeada al revés. Se notaba en las posturas «del
  otro lado» con las manos dichas con `manoHacia`: en nueve vídeos de antes las yemas quedaban de 4 a 28 cm de su reflejo (el
  flexor de la cadera de rodillas, la zancada baja con rotación, enhebrar la aguja, la rotación a cuatro patas, los
  isquiotibiales en silla, la extensión de rodilla sentado, el isométrico de isquios, el libro abierto y el cuádriceps tumbado).
  Ninguna medida lo veía, porque la mano no se metía en nada. **`node tools/entrenador/pruebas/espejos.js`** (nuevo; un minuto
  con todos) lo mide: de cada pareja de posturas de un vídeo cuyo esqueleto es el reflejo una de otra, lo que se apartan las
  yemas de serlo; sale con 1 si alguna pasa de 0,3 cm. Hoy, de las 2914 parejas de los 605 vídeos, ninguna. También lista las
  posturas simétricas en que una mano no es el reflejo de la otra: hoy, los dos que lo hacen adrede (la desviación radial y
  cubital con peso y los círculos de muñecas con los dedos entrelazados).
- **Y al quedar bien la mano, un camino que antes pasaba dejó de pasar** (el flexor de la cadera de rodillas, del segundo lado):
  del pie en el aire a las manos en el muslo de un tirón, el codo rodeaba el muslo por detrás y saltaba 26 cm en un cuadro. Del
  otro lado se hace ahora como del primero: llega el pie con los brazos sueltos y después se posan las manos. Lo cazaron `lado`
  y `pico`: **tras un cambio en el motor hay que volver a pasar `contactos.js` por todos**, aunque el esqueleto no se mueva.
- **Caminando** (`caminata`, en `7g-estiramientos-piernas.js`). Cada paso se escribe una vez, en el marco del paso (apoya el
  pie derecho, con el tobillo en z = 0, y el gesto lo hace la pierna izquierda) y se lleva a su sitio con `enPaso(k, postura)`:
  los pares, reflejados. Entre gesto y gesto, el doble apoyo (el pie de delante, plano; el de atrás, ya de puntillas) y el pie
  que va a pisar, por delante y en el aire. El pie que pisa va clavado. **La pierna que viene de atrás se dice por su tobillo**
  (por ángulos, con el muslo más atrás que el costado, la rodilla se dobla al revés) **y pasa recogida junto a la otra** antes
  de lanzarse (de puntillas atrás a estirada al frente de un tirón, la punta barre el suelo). El último paso de la ficha
  («repita con la otra pierna») enseña dos o tres pasos más, con `dura`, y acaba de pie.
- **Un brazo que sube por encima de la cabeza hacia el otro lado va por el costado** (la banda iliotibial): de colgar a arriba y
  al otro lado, el camino más corto pasa por detrás de la espalda, y el antebrazo cruzaba la cabeza (12 cm dentro). Con una
  postura de en medio (el brazo en cruz y algo arriba) sube por fuera. Lo dijo `manocabeza.js`: hay que pasarlo siempre.
- **La mano que va a coger algo a su espalda** (el tobillo, en el cuádriceps caminando): con el brazo estirado del todo la mano
  no sabe hacia dónde mira (la palma sale de la bisagra del codo) y al llegar gira de golpe; además, con la rodilla a menos de
  140° el puño no llega. La postura en que coge lleva el codo doblado (30° o más) y el tronco algo vuelto hacia esa mano, y la
  de antes, el brazo ya hacia atrás con la misma `polo`. Y un brazo dicho por ángulos que va hacia atrás lleva `g` igual a su
  `z` (con `g: 90`, la bisagra queda mirando al frente y la palma, también).
- **Junto a una pared o un escalón, el otro lado es la misma postura reflejada y dada la vuelta** (`girada`, `otroLado`): todo
  lo dicho en el mundo gira 180° sobre la vertical, y el material no se mueve. La media vuelta se ve (`mediaVuelta`).
- **Los círculos de cadera**: la pelvis recorre un círculo y se inclina hacia su centro (`base`); la columna lo deshace (buscado)
  para que los hombros no se muevan, que es lo que pide la ficha.
- **Boca arriba, lo que se levanta del suelo se levanta de verdad antes de moverse**: la mano que está en el suelo y va a una
  rodilla, o el pie que resbala para estirar la pierna, pasan por una postura a un dedo del suelo (o van clavados a su camino);
  de un tirón se hunden a medio camino (`mano-suelo`, `zapa-suelo`).
- **El material** (abajo): un cojín es una `esterilla` gruesa y corta; y la `pared` puede verse de canto (`grueso`, `alto`) y
  tapar de verdad lo que tiene detrás (`tapa: true`): la esquina de un muro, con una pierna a cada lado.

### Lo que salió en el bloque 18 (28 de noviembre de 2026)

- **Correr sin moverse del sitio** (`7h-piernas-sin-material.js`). Jérôme no cruza la pantalla: corre o anda en el sitio y lo que
  pasa es el suelo (el material `pista`, abajo: piedrecillas, sus huellas, unas rayas, una cuesta, unas cajas). Las posturas no
  se escriben: salen de una cuenta.
  - **Un estilo** es una lista de números: la velocidad (`v`), dónde cae el pie por delante de la cadera (`a`) y de dónde
    despega por detrás (`b`), el vuelo (`tf`; negativo, los dos pies en el suelo: andar), cuánto cede la rodilla al caer, a medio
    apoyo y al despegar (`kL`, `kM`, `kO`), el talón (`thL`, `thM`, `thO`), por dónde pasa el pie en el aire (`w1`… `yf`), la
    inclinación (`lean`), los brazos (`aF`, `aB`, `cF`, `cB`), hacia dónde mira (`rum`)… De un estilo a otro se pasa mezclando
    los números (`estilo(base, cambios)`, `entreEstilos`): `TROTE`, `RAPIDO`, `SUAVE`, `VIVO`, `ANDA`, `FRENA`, `QUIETO`,
    `ARRANCA`, `EN_SITIO`, `ATRAS`, `AGACHADO`, `DE_LADO`…
  - **`ritmo(claves)`** reparte los pasos en el tiempo: `claves` es `[[segundo, estilo], …]`, y una carrera que cambia de
    ritmo es una lista de claves. **`carrera(plan)`** saca una postura cada 0,05 s: el pie que pisa va clavado a su huella, que
    retrocede con el suelo; la cadera, a la altura que deja la pierna de apoyo (en el aire, la de un salto; y nunca más alta de
    lo que da de sí una pierna estirada, pise o vaya por el aire); el pie libre, por los puntos de su estilo; los brazos, con la
    zancada.
  - **`vuelta(claves)`**: una repetición que se repite. Con una sola clave, dos o cuatro zancadas iguales (la carrera
    continua, la marcha en el sitio); con varias, una historia (trotar, arrancar, frenar, andar…) que tiene que acabar en el
    estilo en que empieza. **`tramo(o)`**: de parado a parado, o desde una postura con los pies ya plantados (`pies`): las
    salidas, los sprints, el ir y volver (`sentido: -1`, `origen`), con su paso atrás si hace falta (`atras`).
  - **Tres maneras de montar el vídeo.** Una repetición larga (la carrera continua y las historias), con
    `pasos: [{ rep: 0 }, { rep: 8.4 }]` y **cada parte de la historia durando lo que su texto en castellano**: de un paso `rep`
    al siguiente la repetición sigue por donde iba, y si la parte dura otra cosa, el texto habla de lo que ya pasó (la carrera
    lanzada: 9,5 s de carrerilla, 7,2 s lanzado y 4,4 s para frenar y andar). O secuencias que empiezan y acaban en una postura
    quieta (de pie, en la salida, con la mano en el suelo), cada una con su `dura`. O una repetición que va de parado a parado
    (la salida por caída).
  - **Lo que hubo que afinar, y vale para la próxima.** Tras despegar, la pierna no se estira más (un punto de paso justo
    detrás del despegue); el codo se dobla hacia donde va el brazo (si no, «ala de pollo» en lo alto del braceo), y con el
    brazo por detrás el antebrazo no se mete hacia dentro; de correr a andar hay que pasar por un estilo de frenada (con el
    vuelo a cero y todavía deprisa, la rodilla da un `pico`); la zapatilla sigue doblada un instante tras despegar (plana, la
    punta barre el suelo); el primer paso desde parado va derecho al frente; al andar, la rodilla cede antes de despegar
    (`kO: 40`: si no, la cadera baja 2 cm de golpe cuando pisa el otro pie); para acabar de pie, la velocidad llega a cero
    antes del penúltimo paso y los dos últimos se quedan (`hasta: Infinity`, `queda: [x, z]`); y con pasos cortos y giros,
    `sinDemora`.
- **La repetición sale de `inicio`** (arriba, «Una coreografía»). Andar sobre obstáculos empezaba de pie (`inicio: 'de'`) y su
  repetición acababa a medio paso: en cada vuelta, un cuadro con los pies juntos, de 35 cm en un tobillo. No lo veía nada: el
  límite de un pie es 36 cm por cuadro, y eran dos cuadros seguidos (ida y vuelta), así que tampoco era un `pico`.
  **`pruebas/movimiento.js` mide ahora lo que hay de la última postura de la repetición a la de inicio** (1,5 cm como mucho) y
  sale con 1 si se pasa. De las 638, ninguna.
- **Las manos «casi reflejadas»** (`pruebas/espejos.js`). Una carrera hecha con cuentas trae cientos de posturas que son casi
  el reflejo de otras (dos instantes de una zancada, con el ritmo cambiando): el esqueleto casa a menos de 0,35 cm y por eso
  contaban como pareja, pero las yemas quedaban a 0,4 cm sin que la mano estuviera mal, y el control salía en rojo. A lo que se
  apartan las yemas se le descuenta ahora 2,5 veces lo que no casa el esqueleto; en las parejas escritas a mano, que casan del
  todo, la medida es la de siempre.
- **Una escalera de verdad** (el material `escalera`, abajo). Aquí sí va de abajo arriba: no pasa el suelo, pasa él. Las
  posturas se dicen en el marco de quien anda (`andando(cara, q)`: `f`, hacia delante; `cara`, 1 si sube y −1 si baja de cara a
  la bajada) y cada pie va clavado a su camino. Subiendo (`subirAndando`), el pie se levanta a plomo antes de avanzar (la punta
  queda a 3 cm de la contrahuella: si saliera hacia delante, daría en ella), pasa por encima del canto y pisa; bajando
  (`bajarAndando`), cruza el canto con la punta hacia abajo y pisa el peldaño de abajo por su parte de delante, mientras la
  pierna de apoyo cede; corriendo o de dos en dos (`zancadasArriba`), cae sobre la parte de delante del pie, empuja y, de dos en
  dos, vuela. Arriba y abajo, la media vuelta en el sitio (`mediaGiro`). **Ningún control sabe dónde están los peldaños** (solo
  el suelo de cada pie plantado, `alto`): que ningún pie atraviese uno se mide aparte, cuadro a cuadro, con la cuenta
  `peldanos.js` de las herramientas de la nota 69 (abajo, «Los pies y lo que pisan»).
- **La mano en la barandilla** (`m.barra`): el antebrazo tiene que **cruzar** la barra. Si va a lo largo de ella (el seno del
  ángulo entre los dos, por debajo de 0,2), la mano deja de seguirla y gira de golpe (39° en un cuadro, bajando con la mano 22 cm
  por delante). Se coge cerca del cuerpo (8 cm por delante de la cadera) y con el codo detrás.
- **Unas cajas en la pista** (andar sobre obstáculos): pasan con el suelo, una entre cada dos huellas; el paso es más largo
  (58 cm: caben la caja y el pie) y el pie sube pronto, pasa alto y baja tarde. Que no pise ninguna se mide con `cajas.js`
  (herramientas): lo más cerca, 3,5 cm por encima.
- **El brazo casi estirado y la mano que da tirones.** La palma sale de la bisagra del codo; con el codo a menos de unos 10°
  (y la respiración quita otros tantos) no sabe hacia dónde mira y gira de golpe. Al balancear los brazos en un salto, el codo
  va doblado 14° o más; en reposo, `aLosLados`; y los brazos que suben por delante hasta arriba (el guerrero I) llevan el mismo
  codo (`polo`) de una postura a otra y el giro del antebrazo cerca del de la anterior (`cerca`, en `manoHacia`). Lo enseña el
  freno de la mano (`freno.js`, herramientas): hay que pasarlo.
- **Un vídeo de secuencias no se encuadra solo** (arriba): los sprints se veían bien de lado y, al girar, sin cabeza.
- **Los pies y lo que pisan: el escalón, el cajón, la escalera, el banco.** `contactos.js` mide las zapatillas contra el suelo y
  las paredes, y nada más: de un escalón solo sabe la altura a la que pisa el pie plantado (`alto`). Un pie que va del suelo al
  escalón **de una postura a la otra, de un tirón**, corta la esquina por dentro, y eso no lo veía ningún control; en imagen se ve
  poco (la zapatilla se pinta por delante). La cuenta `peldanos.js` (herramientas de la nota 69) lee del material los bultos
  (`escalon`, `escalera` y, con `BANCOS=1`, el asiento de los bancos planos) y mide, en el vídeo cuadro a cuadro, lo que se mete
  cada zapatilla. Pasada por los 638, salieron once vídeos de bloques anteriores con la punta entre 3 y 15 cm dentro (la subida
  al escalón del bloque 1, el salto al cajón, las dominadas negativas, las elevaciones de talón en escalón y en bloque, dos
  estiramientos en escalón, las subidas al banco, la Copenhague), uno más en el límite (el impulso alterno, 1 cm) y tres de
  este bloque. Están todos arreglados, y la receta es siempre la misma:
  - **el pie que sube se levanta primero, casi a plomo, por delante del canto** (una postura de paso con el tobillo dicho en el
    aire: `pi: { a: [x, y, z] }` y `ti` con la punta y el empeine), **y solo después avanza**; el que baja, al revés;
  - **con los dos tobillos clavados** en esos tramos (`['ti', 'td']`): clavado, el tobillo va en línea recta de una postura a
    la siguiente; suelto, va por donde lo lleven los ángulos de la pierna, que suele ser primero hacia delante;
  - la punta queda unos 17 cm por delante del tobillo: la postura de paso se pone con el tobillo a 18 o 19 cm del bulto;
  - al despegar de un escalón, el tobillo del pie que empuja sigue clavado a su camino (suelto, se va primero hacia atrás y la
    punta se arrastra por dentro de la tapa).
  Hoy ninguna zapatilla se mete más de 1 cm en un escalón, un cajón, una escalera o el asiento de un banco plano (22 vídeos con
  escalón o escalera; 101 con los bancos). **No es un control del repositorio**: es una cuenta que hay que pasar cuando un
  bloque trae algo a lo que subirse.
- **La mezcla al entrar en una repetición o en una secuencia.** Al pasar de una postura quieta a una repetición, el Director
  tarda 0,6 s en mezclar lo que había con lo que viene (0,45 s si es una secuencia). Si en ese rato la repetición ya hace algo
  que pide un camino exacto (levantar un pie y llevarlo a un escalón, despegar de un peldaño), el pie mezclado va por otro
  sitio: a medio camino entre donde estaba y donde debería. **El primer tramo tiene que ser una línea recta desde la postura
  de la que se viene y durar al menos lo que la mezcla** (o ser una pausa): en la subida al escalón el primer pie tarda 0,6 s
  en levantarse, y en el salto desde el primer escalón se queda agachado 0,65 s antes de saltar (`{ rep: 0.7 }` entra ahí).
- **Las piernas cruzadas.** En la carrera agachado, la vuelta acababa con un número par de pasos y los dos últimos caían
  cambiados: de lado ante la raya, con el pie izquierdo donde tocaba el derecho y las piernas una dentro de otra. Tampoco lo
  veía nada, y a tamaño de móvil parecía una postura abierta. Con un tramo que acaba de lado (`finales`), **el último paso es
  el del pie que queda del lado hacia el que va**: el número de pasos (`n`) tiene que salir con ese pie. Lo mide `cruzadas.js`
  (herramientas): en los 638, solo cruzan las piernas los que lo hacen adrede (la zancada cruzada, la paloma, la banda
  iliotibial de pie…).
- **La mano abierta junto al suelo** (`hueco`, en `contactos.js`, y es un control de la auditoría): una mano abierta, con la
  palma hacia abajo, a menos de 6 cm del suelo y sin tocarlo, en una postura de la repetición o mantenida. La mano que va por
  el aire en el paso del cangrejo sube 7,5 cm por eso. `mide.sh` (herramientas) lo lista.
- **Las dos patadas con la pierna recta, del bloque 17, corregidas** (`7g-estiramientos-piernas.js`): caminando, el tronco va
  erguido y es el brazo el que va hacia la punta del pie (antes se doblaba 36° por la columna para tocarla); de pie, la ficha
  dice «se inclina desde la cintura», y eso hace, con la espalda recta (antes, 40° de columna: encorvado).
- **El material** (abajo): la `pista` y la `escalera`.

### Lo que salió en el bloque 19 (28 de noviembre de 2026)

- **Dónde va cada uno.** El bloque (35: glúteos y cadera, sin material) no cabe entero en un trozo nuevo sin copiar las
  herramientas de otros: un trozo es una función cerrada. Van en `7i-gluteos-sin-material.js` los hechos a mano (21) y, con su
  familia, los que la continúan: en `7h`, lo que corre con la cuenta de la carrera o usa `sobreUna` y la `escalera` (8); en
  `79`, las zancadas y lo de tumbado de lado (4); en `7g`, las caminatas (2).
- **Cuesta arriba** (`7h`: `cuestaArriba(grados, alto)`). La misma cuenta con la cuesta negativa. La rampa se dibuja entera:
  su pie tiene que quedar detrás, fuera del cuadro (`rampa: [−(alto − 0,6)/tan, 250]`; con 13°, `alto: 52`). **Subiendo, el
  pie cae con la rodilla ya doblada** (`kL` ≈ `kM`: 54) **y el vuelo es corto** (`tf: 0.05`, `grav: 0.5`): cayendo con la pierna
  casi recta en un suelo más alto, la cadera tenía que subir 5 cm en 0,08 s de vuelo y daba un `pico`. Andando cuesta arriba,
  igual: `kL: 38, kM: 30, kO: 20`. `pruebas/contactos.js` lo ve (`pico`); para mirar la curva, la altura de la cadera postura a
  postura.
- **Retocar una carrera ya hecha.** `vuelta()` devuelve las posturas; `cadaPostura(W, f)` las recorre con su instante
  (`W.T` es el periodo, no la lista de instantes). `manosEnMuslos(W, t0, t1, dt)` pone las manos en la parte baja de los muslos
  en un tramo de la historia (entran y salen en `dt`): cada mano, en su muslo, por delante (`L.frenteMuslo`) y a 24 cm de la
  cadera mientras llega; con la pierna atrás el brazo se estira del todo y la mano resbala muslo arriba. Hace falta que el
  estilo eche el tronco muy adelante (`lean: 44`): de pie derecho el brazo de Jérôme no llega ahí. `rodillaFuera(W, peso(t))`
  abre hacia el lado la rodilla de la pierna que va por el aire, tanto más cuanto más sube.
- **De lado** (`7i`: `lateral(o)`). Anda de verdad (la cámara no lo sigue: el cuadro abarca el tramo entero) y vuelve.
  `mueve(k, hasta, q)` lleva un pie de donde está a otro sitio por el aire (la postura de en medio y la de llegada, con los dos
  tobillos clavados a su camino); la cadera, entre los dos pies y nunca más alta de lo que dejan las piernas. **Los pies
  siguen el giro de la cadera salvo que se diga `rumbo: 0`** (en una carioca la cadera gira y los pies miran al frente; la
  cintura deshace el giro y los hombros no se mueven). **El pie que cruza por delante pasa por encima de la punta del otro, y
  el que sale de detrás de un pie cruzado necesita puntos de paso** (`q.antes`: primero atrás, después de lado, después
  arriba): en línea recta la puntera se metía en el talón del otro, o la espinilla en su pantorrilla. Para verlo, las dos
  espinillas y las dos zapatillas, cuadro a cuadro (no hay control en el repositorio: las piernas cruzadas se tocan adrede).
  Sin nada en el suelo no se ve que avance: `arena(x0, x1)` pone unas piedrecillas quietas (la `pista` sin `av`). Y si el
  tramo es largo (más de un metro), la primera vista va de tres cuartos (rumbo −36): de frente, Jérôme queda pequeño.
- **Ir y volver mirando al otro lado.** La vuelta son las mismas posturas giradas 180° sobre el centro del tramo
  (`girada(P, cx)`, y `dadaLaVuelta(P, cz)` en `7h`): todo lo dicho en el mundo gira; lo dicho en el tórax o por ángulos, no. Las
  manos se dicen mirando al frente y se giran después: `manoHacia` con el cuerpo ya girado y direcciones del mundo retuerce
  la muñeca (50° en un cuadro). La media vuelta, `mediaGiro` / `vueltaEn` (dos posturas de en medio, a 60° y 120°).
- **Una mano plana en el peldaño de arriba, con el hombro por delante y más abajo** (el cangrejo bajando escaleras): con los
  dedos hacia delante la muñeca tendría que doblarse 108°, y al soltarla giraba de golpe (`pico` de 24 cm). Los dedos, hacia
  fuera. Y la pierna que se adelanta no llega a un escalón 28 cm más allá y 17 más abajo si la cadera no va tras ella: al
  bajar la primera mano y el primer pie el cuerpo baja casi el peldaño entero. `pruebas/contactos.js` conoce ahora los peldaños
  (`tapas`): una mano apoyada en uno ya no cuenta como «en el aire».
- **Sobre una pierna.** Antes de subir, el pie rueda sobre la punta (una postura con el talón arriba, y los dos tobillos
  clavados en ese tramo): de plano al aire de un tirón, la zapatilla corta el suelo 3 cm. Mientras se mantiene, solo va clavado
  el pie de apoyo (`clavosEn`). El pie que gira sobre su bola (el giro y zancada) lleva también una postura de en medio.
- **Lo que se coge del suelo** (recoger un objeto): el balón con `reposo` espera hasta el 97 % del tramo que llega a él; las
  posturas de antes van en `reposoEn`. Solo en pasos de secuencia (en la repetición no hay reposo).
- **Los ojos cerrados** (`ojosCerrados`, arriba). Las herramientas de Node llevan una cabeza de pega: si el Director le pide
  algo nuevo, hay que dárselo también a ella (`pruebas/contactos.js`, `pruebas/movimiento.js`).
- **Andando, los codos algo doblados** (`ANDA_CODOS`, en `7h`). Con el brazo casi estirado (el estilo `ANDA`: de 12° a 22°),
  al acabar el braceo hacia atrás el codo se queda en 2° durante un par de cuadros y la palma da un giro de 22° a 27° en un
  cuadro, que el Director frena (20° por cuadro): no pasa ningún límite, pero es un tirón en cada paso. Salió al medir las
  aceleraciones en cuesta con la cuenta del freno de la mano (190 veces) y lo tenían tres del bloque 18: el fartlek (66), la
  carrera lanzada (42) y andar sobre obstáculos (32). Los cuatro andan ahora con el codo entre 24° y 34°: cero. Es lo mismo
  que «el brazo casi estirado y la mano que da tirones» del bloque 18, visto andando.
- **El tupé y las medias vueltas.** Quien se desplaza deprisa de lado y da media vuelta sin frenar cambia de golpe hacia dónde
  le tira el pelo: el muelle del tupé se pasaba (11,3°; el límite de la auditoría es 11). La media vuelta del desplazamiento
  lateral con giro dura 0,56 s (duraba 0,42): 10,1°.
- **Un paso corto en chino.** Una secuencia tiene que caber en su paso en los once idiomas, y en chino un paso dura mucho
  menos (0,16 s por carácter): tres secuencias de este bloque no cabían y llevan su `dura` (la carioca despacio, los
  alcances del reloj y las zancadas laterales). El pase parcial de la auditoría lo dice.

### Lo que salió en el bloque 20 (29 de noviembre de 2026)

- **Dónde va cada uno.** El bloque (34: pantorrilla y tren superior, sin material) va repartido por los trozos de sus músculos
  y de sus herramientas: `73` (9), `77` (8, en una función propia), `74` (4), `71` (3), y los de pantorrilla que andan o se
  equilibran, en `7h` (7) y `7i` (3). Ojo al añadir a un trozo: es una función cerrada y una `function` nueva con el nombre de
  otra que ya había **la pisa sin avisar** (pasó con `andando`, de `7h`: rompía la subida de escaleras; ahora es `cuantoAnda`).
- **La cabeza que se desliza** (`10-esqueleto.js`: `cab[3]`, `cab[4]`). La retracción cervical no es inclinar la cabeza: es
  llevarla atrás sin bajar ni subir la barbilla. La cabeza se corre en los ejes del tórax (4,6 cm atrás y 4 mm arriba: `METE`),
  y el rastro va en la barbilla. `55-vida.js` y `refleja` lo respetan.
- **La mano de plano y en el aire** (`peso`). Una mano con `palma` y `dedos` es, para las cuentas, una mano apoyada: tiene que
  estar a 1 cm de algo. La que se despega del suelo en una flexión sigue plana, pero ya no se apoya: `peso: 0.97`.
- **Un paseo que sale de parado y acaba parado** (`7h`: `paseo(estilo, segundos)`). Quieto, anda y se para donde salió, y de ahí
  repite. Los pasos son los que caen mientras anda **y uno más, el que cierra**: el último de verdad cae al empezar a frenar, a
  un paso de donde se para, y el que cierra llega ya parado. Con menos, los dos que se quedan plantados caían a medio metro de
  donde tenían que acabar (la cadera bajaba 20 cm para alcanzarlos).
- **De puntillas y sobre los talones.** De puntillas es un estilo más (el talón, a 30°, 34° y 42°: no baja nunca). Sobre los
  talones no: el generador apoya el pie en su bola. Anda con el pie plano y después cada pie, pise o vaya por el aire, se gira
  17° sobre el punto de su talón (`enTalones`): el talón no se mueve de donde estaba.
- **Talón-punta.** Los dos pies pisan la misma línea y el paso mide lo que una zapatilla (24 cm) y 4 mm: `EN_LINEA`. El pie que va
  por el aire rodea al que pisa por su lado (`rodea`: 10,8 cm, que sube en el primer quinto del vuelo y baja en el último sexto, cuando
  el pie aún no avanza o ya ha llegado).
- **El pogo que avanza.** A mano, como el del bloque 1, con el suelo pasando: su `pista` propia (lo corrido en cada postura, las
  huellas de dos en dos). El vuelo va en cuatro tramos iguales y en línea: con `sale` y `entra`, el suelo frenaba en lo alto de
  cada saltito. La repetición son doce saltitos: con uno solo pasaban siempre las mismas piedras.
- **Los ojos cerrados que no se abren.** Ver `ojosCerrados`, arriba. Los tres equilibrios se mecen con ellos cerrados (`mece`).
- **Un antebrazo no atraviesa al otro.** Al cambiar de pierna con los brazos cruzados (el equilibrio del bloque 19) se reflejaba
  la postura entera, también los brazos, y en 0,4 s pasaba a ir encima el otro: uno atravesaba al otro. Con la otra pierna los
  brazos siguen como estaban. Buscado en todos, salieron cinco más de bloques anteriores (el hombro con el brazo cruzado, el
  abrazo y la marcha de dedos, al soltar o al llevar las manos a la espalda; los pájaros en polea sentado, donde eran las
  muñecas, al ir de un asa a la otra; y el estiramiento de oración, al juntar las manos): se sueltan por orden, vuelven por
  donde vinieron, van uno por detrás del otro, pasa primero una mano y después la otra o llegan ya de canto a juntarse. En el
  pullover las dos manos van una sobre otra en la mancuerna (así desde el bloque 3) y no se ha tocado. Los brazos cruzados en X sobre el pecho de los primeros bloques van los dos en un mismo plano
  y no se han tocado: en sus dos vistas el mismo antebrazo queda siempre delante (2,6 cm lo que menos) y el orden no cambia.
- **La mano que gira de golpe, otra vez.** Tres causas, las tres medidas con el freno de la mano: la muñeca que sube pegada al
  hombro (el codo se dobla del todo y la palma gira 67° en un cuadro: las manos suben por delante, a más de un palmo del
  hombro); la mano sin `palma` dicha que cuelga de un brazo casi estirado y se va a una postura que sí la dice (hasta 98° en un
  cuadro a medio camino: de pie, las palmas van dichas, hacia dentro); y la `palma` dicha a lo largo del antebrazo (55°: se dice
  de través). En los 34, cero.
- **La pierna recogida «con el pie bajo la cadera».** Es eso: la rodilla, algo adelante (34°), y el pie, a plomo bajo la cadera.
  Con el muslo a plomo y la rodilla a 90° el pie queda detrás, no debajo.

### Lo que salió en el bloque 21 (29 de noviembre de 2026)

- **Dónde va cada uno.** El bloque (31: abdomen y lumbares, sin material) estrena trozo, `7j` (27), y deja en el trozo de sus
  herramientas los que corren (`7h`, 2) y los que saltan (`77`, 2). Con él tienen vídeo **todas las fichas que no piden
  material** (738 de 958).
- **Un antebrazo no atraviesa al otro: ahora lo mide la auditoría** (`anteEnAnte`, en `20-figura.js`; `antebrazo-pasa` y
  `antebrazos-dentro`, en `contactos.js`). Los ejes de los dos antebrazos y el radio de la sección que se dibuja: mientras se
  cruzan en X (lejos de codos y muñecas: las manos juntas no son un cruce), ni uno pasa al otro lado del otro ni se mete en él
  más de 2,5 cm. Pasada a todos, salieron 18 de bloques anteriores, y están arreglados. **Los brazos cruzados sobre el pecho**
  tienen receta común (`cruzadosEnPecho`, en `70-coreografias.js`): cada mano en el hombro contrario y el antebrazo izquierdo
  por encima y por delante del derecho (los ejes, a 9 cm), dicho todo en el tórax: vale de pie, tumbado o cabeza abajo. De
  camino (`cruzandoEnPecho`) las manos llegan por delante y el brazo de abajo se coloca antes que el de arriba.
- **La silla** (`silla`, y `sillas` en la `pista`). «Una mesa o una silla, por si necesita apoyarse» es una silla: la tienen
  todos en casa, y está en lo que la app da por hecho que hay («¿Qué tiene en casa?»). Va a su lado, a mano; no la toca.
- **La columna sin demora** (`columnaSinDemora`). «La vida» lleva la columna 0,08 s detrás de la pelvis. En las subidas rápidas
  de cadera la espalda pasa de arqueada a recta en menos de medio segundo con las manos clavadas y los codos estirados, y con
  esa demora los hombros quedaban hasta 3 cm fuera de alcance de las manos (se soltaban del suelo). Con la clave, no hay demora.
- **Encajar varios números a la vez** (`encaja`, en `7j`). `busca` halla un número; cuando son varios y dependen unos de otros
  —la cadera que gira en la plancha arcoíris con los codos y las puntas de los pies en su sitio: dónde va la pelvis, cuánto
  gira y cuánto se dobla la columna, nueve números— se da la lista de errores (el hombro, a un brazo del codo; los dos a la
  misma altura; las piernas, estiradas…) y se encaja por mínimos cuadrados, cada etapa desde la anterior (de golpe se va a
  otra solución).
- **Lo que no se puede con los pies y las manos quietos.** Con los codos y las puntas de los pies clavados, la cadera no baja
  sin más: el cuerpo ya es una recta. En la arcoíris baja porque los hombros se van 2 cm hacia los pies (el brazo gira sobre
  el codo). Y en la V invertida sobre los antebrazos, sin andar con los pies, la cadera sube hasta medio metro y no más: más
  cerrada, los hombros se hunden detrás de los codos y la cabeza da en el suelo.
- **La mano que deja de estar apoyada** (`apoyadaYLibre`). De una mano apoyada (dicha en el mundo: la palma y los dedos) a
  otra suelta, el motor mezcla las dos maneras de decirla; si la suelta de partida mira al revés que la apoyada, a media
  mezcla pasa por cero y la mano se da la vuelta en un cuadro (las yemas, 25 cm). La apoyada lleva además el giro de
  antebrazo y la muñeca que la dejan casi igual estando suelta (se encajan). Y que el codo doble hacia donde pide la mano:
  con los dedos hacia la cabeza, hacia los pies.
- **El motor saca la mano del muslo, y eso puede dar un tirón.** Si de camino la muñeca corta el tronco o roza un muslo, el
  Director la aparta, y al acabar de apartarla el brazo se estira o salta de golpe (el codo, 14 cm en un cuadro; las yemas,
  30). No se arregla en el destino sino en el camino: una postura de paso que rodee (la mano va a la rodilla por fuera del
  muslo; de la espalda al costado, rodeando la cintura: `brazosPuestos`, con una curva).
- **El codo que cambia de lado sin que nadie lo vea.** De un brazo doblado a otro doblado, si en medio los dos huesos se
  alinean, el codo sale por el otro lado: la postura de paso tiene que doblar ya hacia donde doblará la siguiente.
- **Correr con los brazos puestos** (`7h`: `brazosPuestos`). La vuelta de la carrera es la misma, y en cada postura los brazos
  van de como los lleva el generador a donde se dice (al frente con las manos juntas, a la espalda) según un peso que cambia
  con el tiempo: la repetición son los dos tramos seguidos. **`{ rep: t }` no corta una repetición que ya va**: entre dos pasos
  seguidos que son la repetición, sigue dando vueltas; así que los brazos se sueltan cuando acaba el texto en castellano, y en
  los demás idiomas un poco antes o después (como las dos pasadas del skipping hacia atrás).
- **El gusano** (`uve`). De doblado con las manos en el suelo a la plancha manda el ángulo de la cadera, que se abre con lo
  que avanzan las manos (de 30° a 180°); el cuerpo entero gira sobre el tobillo hasta dejar estirado el brazo que más pide.
  Con los pies, lo mismo al revés: manda el pie de atrás de los que pisan, y la pierna que adelanta se dobla.
- **El gateo Spiderman.** La rodilla llega a su mano con el pie junto a la cadera (la cadera va a 30 cm del suelo: el muslo
  sale hacia delante y la espinilla vuelve hacia atrás). Con la mano y el pie quietos mientras el cuerpo pasa, el paso sale
  de ahí: 36 cm, que es lo que la mano que pisa delante tarda en quedar bajo su hombro.
- **Las manos juntas con los brazos estirados, y desde dónde se mira** (el leñador sin peso). Con las manos juntas, los dos
  brazos solo llegan estirados si las manos van en el plano medio del tórax (a 48 cm de los hombros, los codos a 163°): a un
  lado de él, uno llega recto y el otro doblado 50°, y arriba el antebrazo le rozaba la frente (1,6 cm dentro: lo dice
  `pruebas/manocabeza.js`, que hay que pasar a cada bloque). Adónde apuntan lo pone el giro del tronco. Y la cámara, del lado
  contrario al que suben las manos: desde el suyo, arriba los brazos le tapan la cara. Como hace las dos diagonales, lleva una
  vista desde cada lado: cada una enseña limpia una de las dos.
- **De un lado y después del otro** (Jerome, 29-11-2026, por la posición tándem: «que si no solo trabaja un lado»). Lo que se
  hace de un lado se enseña también del otro, lo diga o no la ficha: el tándem cambia de pie y el leñador hace las dos
  diagonales (baja, cambia de lado por abajo y sube hacia el otro). Quedaba de un solo lado la plancha lateral contra la pared:
  para apoyar el otro antebrazo tiene que darse la vuelta, y desde sus dos cámaras se le veía de espaldas (nota 81: se da la
  vuelta y la cámara pasa con él al otro lado).
- **Las piernas juntas son las zapatillas tocándose** (unos 10,8 cm de eje a eje; las espinillas, 12). En el encogimiento en el
  banco iban cerradas 4,5° y una zapatilla se metía 3,7 cm en la otra: desde las dos vistas del vídeo no se veía (una tapa a la
  otra), y lo dijo la cuenta de las piernas (`piernas.js`, herramientas), que también hay que pasar a cada bloque.
- **Lo que queda sin tocar.** En el salto con la rodilla al pecho, cada mano cambia de sitio dos veces en medio segundo y
  quiere girar de 21° a 27° en un cuadro (el motor reparte lo que pasa de 20°): con las palmas dichas giraba más (46°).

### Lo que salió en la nota 81 (29 de noviembre de 2026)

Sin vídeos nuevos (siguen 738): lo que Jerome decidió al ver la nota 80.

- **Cuando cambia de lado, cambia la cámara** (Jerome: «de espalda no se verá correctamente. Cuando cambia de lado, cambia la
  cámara o el ángulo de vista»). Quien hace un lado y después el otro dándose la vuelta quedaba de espaldas en el segundo. Ahora
  la coreografía lleva un segundo juego de vistas (`vistaB`, `ladoB`, `encuadraB`: arriba, en «Una coreografía») y el Director
  pasa de uno a otro mientras él se da la vuelta. Los dos juegos van **a la misma escala** (la menor): al pasar de lado no se
  acerca ni se aleja. `dosLados(co, de, a, o)` (`70-coreografias.js`) se lo pone a una coreografía ya hecha sin tocar sus
  posturas: el segundo juego es el primero en un espejo (el plano que lleva el frente del pecho de un lado al del otro). Lo
  llevan veinte de antes (al final de cada trozo): los doce tumbados de lado o en plancha lateral (se dan la vuelta por boca
  arriba: la cámara pasa por los pies o por la cabeza), el cuádriceps y el libro abierto tumbados, los cuatro de pie junto a
  una pared o un escalón, los dos Pallof, enhebrar la aguja y la zancada baja con rotación.
- **La media vuelta, de cara a la cámara.** La cámara va de una vista a su reflejo por el camino corto; si él gira por el otro
  lado, a media vuelta se le ve la espalda. En la plancha lateral contra la pared gira por −X; en los dos estiramientos con la
  mano en la pared (`mediaVuelta(…, −1)`), de espaldas a la pared, y antes baja el brazo (y no apoya la otra mano hasta haber
  girado): con una mano yendo o viniendo de la pared mientras gira, se metía en ella. En los dos Pallof gira de cara a la polea
  (por el otro lado el cable se le enrollaría) y se le ve la espalda medio segundo, solo mientras gira.
- **De un lado y después del otro, junto a algo que no se mueve**: `deVuelta(postura)` (el otro lado, donde estaba) y
  `rotada(postura, grados, [x, z])` (las posturas de la vuelta); `movida(postura, [dx, dz])` la corre por el suelo. Las prueba
  `pruebas/rotada.js` con todas las posturas de todos los vídeos. Una mano que no dice hacia dónde mira no gira con el cuerpo:
  quien gire una postura así tiene que decir la mano. Y `refleja` no cambia el `rumbo` de un pie plantado (hay coreografías
  que cuentan con eso): `deVuelta` sí.
- **Mantener dentro de una secuencia** (`aguanta`): el segundo lado de una isométrica se mantiene en una secuencia, y sin eso
  no enseñaba el esfuerzo. La postura tiene que mantenerse de verdad: un tramo de ella a ella misma.
- **El gateo, sobre la pista** (Jerome: «busca la mejor manera de enseñar el ejercicio»). Lo que recorre un camino con las
  manos en el suelo también va sobre la pista: se escribe «de viaje» y cada postura se lleva a su sitio con `movida`, corrida lo
  que lleva andado (`av`). Sobre la pista los tramos son **lineales**: el suelo pasa a paso constante (la pista va con el
  tiempo del tramo, no con su curva) y lo apoyado tiene que ir con él. La media vuelta sobre manos y pies se hace con `rotada`:
  la mano y el pie contrarios, por el aire, y el cuerpo siempre a medio camino de lo apoyado. Las piedras de la pista, por
  fuera de donde pisan las manos (`marcas` dichas una a una).
- **Los apoyos que nombra la ficha se dibujan** (Jerome: «si es necesario usar la pared o barandilla tiene que aparecer en el
  vídeo y en buena calidad»). La `barandilla` (material nuevo) y la de la pista (`baranda`), la `silla` y la `pared`, del lado
  de lejos de la cámara y a mano; no los toca si la ficha dice «si lo necesita». Una pared a la espalda («si se balancea,
  apóyese») queda a un par de dedos. Y **una pared delante de él no se puede ver de frente** (queda entre él y la cámara, y una
  pared no tapa a Jérôme): el paso que la nombra se ve desde detrás, con las yemas en ella (el paso cruzado lateral: `vistaB` y
  la pared con `soloDeCara`), y las manos clavadas a su camino: sueltas, entre postura y postura se metían en la pared.
- **La ficha que cambia.** `equilibrio-puntillas-talones` dice ya «junto a una silla firme» en los once idiomas (y en
  `idiomas/ro-fuente/`): es lo que el vídeo enseñaba. Al cambiar un paso en castellano cambia su huella (`src/90-huellas.js`,
  sola al construir) y el trozo que la lleva.

### Lo que salió en el bloque 22 (30 de noviembre de 2026)

- **Dónde va cada uno.** El bloque (30: bíceps, tríceps y antebrazo «con botellas o garrafas») no estrena trozo: cada vídeo va junto
  a su gemelo de mancuernas, en `75`, `76` y `77`, y usa sus herramientas (el codo que no se mueve, la patada, el brazo en alto,
  de rodillas ante el banco, el paseo). Donde la ficha dice lo mismo que la de mancuernas, la postura es la misma; cambia lo que
  lleva en la mano y lo que la ficha diga de más (los pies, la silla, el banco del parque, la mesa).
- **Una botella no es una mancuerna: mide 25 cm y se coge por un lado.** Del puño hacia el tapón quedan 17 cm, y el tapón va del
  lado del pulgar: en cada postura hay que mirar hacia dónde apunta. En el martillo cruzado apuntaba al cuello (ahora la palma
  mira al pecho, dicha en el mundo, y la botella queda de pie ante él); en el Zottman, con las palmas hacia atrás, al muslo (el
  antebrazo, más adelantado); en el curl concentrado, a la espinilla (va `alReves`). Y con las palmas hacia delante o hacia
  atrás va cruzada ante el muslo: el brazo, un poco más abierto que con una mancuerna (`conBotellas`).
- **Una sola botella con las dos manos, por encima de la cabeza**: probadas tres maneras. Como una barra corta (un puño junto al
  otro), sus puntas daban en los antebrazos en cuanto se abrían los codos. Entre las palmas a lo largo de los pulgares (como se
  coge para beber), el tapón pasaba por la cara al subirla. Queda **atravesada entre las dos palmas, una en su fondo y otra en
  su tapón**: nada de ella apunta a la cara y los codos pueden abrirse. Sube por delante de la frente y por encima de ella
  mirándola (con la cabeza algo hacia atrás, el tupé le deja paso) y no hace falta rodear la cabeza, como con la mancuerna.
- **La garrafa a dos manos va tumbada sobre las palmas** («con las palmas hacia el techo», «con el tapón bien cerrado»): las
  manos no cambian de sitio bajo ella y el antebrazo gira en un cono, como con una barra. «Meta un poco la pelvis»: la pelvis
  gira 6° hacia atrás y la zona lumbar se aplana lo mismo.
- **El curl concentrado con garrafa**: sentado, con el codo en el muslo, el puño queda a un palmo del suelo y una garrafa que
  cuelga no cabe: abajo el antebrazo se queda adelantado lo justo para que no lo toque, hacia delante, entre los pies.
- **Las latas a la altura de los ojos**: Jérôme tiene la cabeza grande (los ojos, a 28 cm de los hombros), y con los brazos en
  ángulo recto las latas le quedan ahí. Arriba, como en los tríceps: los brazos, algo hacia atrás.
- **De un lado y después del otro** (Jerome), en los ocho que trabajan un brazo, lo diga o no su ficha: los dos concentrados, la
  extensión a una mano y la patada pasan la botella a la otra mano a la vista y la cámara cambia de lado (`dosLados`; en la
  extensión pasa por delante, `por: 0`, que es donde se hace el cambio); en la patada, además, cambia el pie de delante en dos
  pasos. **Los cuatro de la mesa**: sentado en un taburete junto a ella, con el antebrazo encima; acabado el primer lado pasa el
  peso a la otra mano en el regazo, gira media vuelta en el taburete alejándose de la mesa, con los pies en el aire, y queda
  con la mesa al otro lado: mide de fondo lo que dos antebrazos (47 cm), así que su otro borde le queda donde le quedaba el
  primero. Las posturas del segundo lado son las del primero, reflejadas y vueltas (`rotada(refleja(P), 180)`).
- **De espaldas, ni al darse la vuelta** («de espaldas no se verá correctamente», Jerome). En la mesa la cámara se puso primero
  del lado de la mesa, con el brazo que trabaja por delante: al girar en el taburete (alejándose de la mesa, o sea de la cámara)
  se le veía la espalda 0,8 s, y con la mesa tapándolo. Va **del lado contrario** (`vista: [[-52, 20], [-18, 34]]`, `por: -90`):
  la mesa queda detrás de él, el antebrazo se ve encima de ella y la media vuelta es hacia la cámara. En el paseo con garrafas,
  lo mismo: la media vuelta es hacia su izquierda, así que la cámara va a su izquierda (su gemelo con mancuernas la tiene a la
  derecha). `pruebas/camara.js video <ids>` dice lo más de espaldas que se ve cada vista y cuántos segundos pasa de 100°: en la
  vista de entrada de estos cinco, 0,0 s. La regla, para cualquier vídeo que se dé la vuelta: **la cámara, del lado hacia el que
  gira**.
- **El brazo, a la mesa, por arriba**: del regazo al tablero de un tirón, el codo atravesaba su canto. Va por dos posturas de
  paso: con el codo por delante y fuera del tablero, y 9 cm por encima de donde descansa.
- **El paseo con garrafas**: a la vuelta la cámara cambia de lado y lo ve venir, como a la ida; no da la segunda media vuelta
  (la ficha acaba en «vuelva al punto de partida»). Su segunda vista es la de detrás, como la de su gemelo.
- **Las tres extensiones de tríceps por encima de la cabeza llevan las vistas al revés que sus gemelas con mancuerna**, que
  entran en diagonal desde detrás (112° y 118°) y tienen la de delante de segunda. Con la botella, desde delante y de lado (58°
  y 60°) se le ve la cara, la botella se ve igual bajar por detrás de la cabeza, la mano que sujeta el brazo se ve (a una mano)
  y el respaldo del banco no le tapa la espalda (sentado). La de detrás queda de segunda, como en las patadas (el brazo se
  estira hacia atrás) y en el talón al glúteo (el talón sube por detrás). **En los 30, la vista de entrada es de frente o de
  lado** (lo más, 80° del frente: `auditoria/la-camara-y-la-espalda.txt` de la nota 83).
- **La auditoría ve las botellas**: `contactos.js` espía `Torneado.pon` como espía `Cilindro.pon` (cada tramo, un cilindro con
  su radio mayor), así que «la cabeza y las barras» las mide. Y el tablero de la mesa y el asiento del banco del parque son
  tapas donde una mano de plano puede apoyarse.
- **Lo que no mide la auditoría y se midió aparte** (herramientas de la nota 83, fuera del repositorio): cada botella, lata o
  garrafa contra cada pieza del cuerpo, contra la otra, contra el suelo y contra los muebles, en el vídeo cuadro a cuadro
  (bolas inscritas a lo largo de su eje y los aros de sus cantos); si salta de una mano a otra; y lo que el antebrazo se hunde
  en el tablero donde descansa. Así salió que el peso volvía de golpe a la primera mano en dos tramos de paso (faltaban en
  `cambia`).

### Lo que salió en la nota 84 (11 de diciembre de 2026)

Sin vídeos nuevos (siguen 768): lo que Jerome decidió el 30-11 al ver las notas 81 y 83.

- **Los que van y vuelven por un camino** (Jerome: «Sí, cambia la cámara»). A la vuelta se les veía de espaldas, o de perfil pasado.
  Son doce: los tres paseos del granjero con mancuernas (`paseo-granjero`, `-toalla` y `paseo-mancuerna-por-extremo`), las dos
  zancadas caminando, `salto-horizontal`, `salto-lateral-un-pie` y los cinco de la arena y la pista (`patinador-adelante-arena`,
  `skipping-potencia`, `carioca-elevacion-rodilla`, `desplazamiento-lateral-con-giro` y `carrera-de-espaldas`). Llevan el segundo
  juego de vistas de la nota 81, puesto por `idaYVuelta` (`70-coreografias.js`: arriba, en «Una coreografía»): a la vuelta la cámara
  está del otro lado y lo ve como a la ida. Once van y vuelven **dentro de la repetición** (dos medias vueltas por vuelta): `dosLados`
  no los cogía, y el Director no ha hecho falta tocarlo (la cámara sale de las dos posturas entre las que está, sin memoria).
- **Las dos medias vueltas, de cara a la cámara.** Hasta ahora seguían girando hacia el mismo lado (de 0 a 180 y de 180 a 360), y
  en una de las dos se le veía la espalda. La cámara va de una vista a su reflejo por el camino corto y vuelve por el mismo: la
  segunda media vuelta **deshace** la primera. Con la cámara a su izquierda (las zancadas y el salto horizontal) la primera no
  cambia y la segunda va de 180 a 0 por 90; con la cámara a su derecha (el salto lateral, los de la arena, la carrera de espaldas)
  es la primera la que cambia: de 0 a −180 por −90. Los paseos con mancuernas dan la primera hacia su derecha (`vuelta(base, pre, derecha)`: la misma,
  en un espejo) y la segunda hacia su izquierda. Cada uno de los doce cambia así **una** de sus dos medias vueltas; lo demás
  (los pasos, los saltos, los tiempos) es lo que era.
- **`paseo-granjero` ya no da la segunda media vuelta**: acaba donde empezó, mirando hacia donde vuelve, como dice su ficha
  («regrese al punto de partida») y como su gemelo con garrafas del bloque 22.
- **Quien gira poco a poco** (`carrera-de-espaldas` sale de un estilo: más de cuatrocientas posturas): `idaYVuelta(…, { porRumbo:
  true })` da a cada postura lo que su pecho ha girado, entre 15° y 165° (lo que el tronco se mece al correr no mueve la cámara).
- **`pruebas/camara.js` sin argumentos no veía el paseo del granjero**: mira las posturas principales, y ese iba y volvía dentro
  de una secuencia que acababa mirando hacia donde empezó. Por eso las notas 81 y 83 contaban once y son doce. `camara.js video`
  mide ahora también **una vuelta entera de la repetición** (en castellano hay vídeos que no llegan a dar la vuelta en lo que
  duran, y en un idioma de textos más largos sí).
- **Las dos vistas, del mismo lado.** `salto-lateral-un-pie` tenía la de entrada a su izquierda (18°) y la de «Girar» a su
  derecha (−64°): cada una pasa al otro lado por el suyo, y girase hacia donde girase, en una de las dos se le veía la espalda
  medio segundo en cada media vuelta. La de entrada pasa a −18° (de frente igual, un poco desde su derecha, que es hacia donde
  salta). En los paseos la segunda vista es la de detrás, adrede, a la ida y a la vuelta.
- **En `desplazamiento-lateral-con-giro` y `carrera-de-espaldas` la media vuelta es parte del ejercicio**, no solo la manera de
  volver. La cámara va con él igual (es lo que se mandó): se le ve girar de frente, y el fondo es lo que dice que se ha dado la
  vuelta.
- **Tres fichas dicen «una silla firme o un apoyo estable»** (Jerome), que es lo que su vídeo enseña desde la nota 81:
  `curl-femoral-de-pie-sin-peso` (paso 1), `peso-muerto-una-pierna` (paso 3) y `extension-rodilla-pie-banda` (paso 4), en los once
  idiomas y en `idiomas/ro-fuente/`. Cambian sus huellas (`src/90-huellas.js`, solas al construir) y lo que duran esos pasos
  (el texto es más largo).
- **`sentarse-levantarse-pie-adelantado`: la silla** (Jerome: «si dice silla ponle silla»). La ficha dice «una silla firme apoyada
  contra la pared» y el vídeo enseñaba un banco con respaldo: ahora es la silla de casa (`silla`), con lo alto del respaldo tocando
  la pared. Jérôme se sienta donde se sentaba.
- **Las seis extensiones de tríceps por encima de la cabeza de antes del bloque 22 entran por la vista de delante** (Jerome:
  «Extensiones de tríceps dale la vuelta»): 58° o 60°, y la de detrás (112° o 118°), de segunda. Las tres con mancuerna, la de la
  barra, la de la polea baja a un brazo y la de la banda. El cuerpo hace lo mismo cuadro a cuadro.

### Lo que salió en la nota 129 (12 de diciembre de 2026)

**La cámara giraba deprisa** (Jerome, sobre el desplazamiento lateral con media vuelta y la carioca: «Verifícalo y arreglarlo»).

- **Medido en el reproductor de verdad**, cuadro a cuadro (`camara_en_el_reproductor.py`, herramientas de la nota), en los 44 vídeos
  que tenían entonces un segundo juego de vistas: catorce barrían a más de 125° por segundo. Lo peor, con «Girar»: el desplazamiento
  lateral, 343°/s; la carioca, 327; el skipping de potencia, 236. Ahora, ninguno pasa de 120.
- **La cámara arrancaba y frenaba con cada giro del cuerpo**: el peso de cada postura iba por la curva de su tramo. Va por el
  tiempo (`60-director.js`), siempre: barre lo mismo en el mismo tiempo, a paso constante, y las puntas (hasta el doble del paso
  medio) desaparecen. En `dosLados`, además, las pausas de dentro del cambio (las manos juntas, al pasarse la botella) ya no
  cuentan: la cámara no puede avanzar en ellas, y lo que no avanzaba lo corría en el tramo siguiente (hasta 151°/s).
- **Quien da la media vuelta en medio segundo** (el desplazamiento, la carioca, el patinador, el skipping): 180° de cámara no caben
  ahí despacio. `idaYVuelta(…, { reparte: [4, 2] })` empieza el cambio unos tramos antes y lo acaba unos después: la cámara sale
  cuando él aún va de lado y llega cuando ya vuelve. En la carrera de espaldas, que gira poco a poco, `reparte: 0.45` (segundos).
  Los dos de `ladoB` escrito a mano (`paso-cruzado-lateral` y `plancha-lateral-pared`), repartidos igual; en el primero, la pared
  (que solo se pinta desde su cara) ya se ve cuando las manos la tocan.
  Sus dos posturas de `encuadraB` (los extremos del recorrido con las manos en la pared), que con el reparto son de paso, van
  además con otro nombre y del segundo lado del todo (`q2e` y `q9e`): `encuadraB` solo admite esas, y el encuadre no cambia.
- **El cuerpo hace lo mismo**: en los 768 vídeos de antes el esqueleto sale idéntico cuadro a cuadro (`videos_iguales.js`).
  `pruebas/camara.js video`: en la vista de entrada, los segundos a más de 100° del frente bajan de 10,1 a 9,6 entre todos;
  `press-pallof-banda-rodillas` pasa de 0,6 a 0,7 s (la cámara tarda una décima más en llegar).
- **`pruebas/camara.js` sin argumentos** (la cuenta rápida, por posturas) mide ya las posturas de paso desde donde la cámara las
  ve al llegar a ellas: entre los dos juegos de vistas, tanto como diga su `ladoB`. Las medía desde el primer lado, y con el cambio
  de lado repartido daba por vistos de espaldas a los cuatro del reparto (22 vídeos donde eran 18). Con la cuenta nueva, 17 en
  `main` y 17 ahora, los mismos: tampoco sale ya la carrera de espaldas, a la que la cámara no ve de espaldas en ningún cuadro
  (`camara.js video`, que es la medida buena: el vídeo entero, con el Director de verdad).
- **El encuadre** es el mismo, número a número, en 39 de los 44; en los cinco del reparto (el desplazamiento, la carioca, el
  patinador, el skipping y la carrera de espaldas) Jérôme sale algo más pequeño: lo más, un 5 % en el desplazamiento lateral con
  «Girar»; en los otros, menos de un 3 %. Las posturas de junto a la media vuelta, que ahora son de paso, se encuadran con el primer
  lado (`encuadrar`, en `60-director.js`, solo da al segundo las que lo son del todo). `herramientas/vistas.js` lo compara.
- **La estela, en la mano que trabaja** (`rastroB`): en lo que se hace con un brazo o una pierna y después con el otro, la estela
  se quedaba en el primero, que en el segundo lado ya no se mueve. La llevan los siete de un brazo del bloque 23 y doce de antes
  (los dos curl concentrados, la extensión de tríceps a una mano, la patada, los cuatro de muñeca en la mesa, la recogida de
  pierna tumbado de lado, las dos almejas y la zancada del corredor con rotación). Los que en el segundo lado solo se dan la
  vuelta (la abducción y la aducción tumbado de lado, el libro abierto) no la necesitan.

**El bloque 23** (31 vídeos: hombros, espalda y pecho «con botellas o garrafas»; 799 de 958). Cada uno va junto a su gemelo:
3 en `71`, 7 en `72`, 6 en `73` y 15 en `74`.

- **Los cuatro remos a una mano, apoyado en algo** (la pared, la mesa, el banco del parque, la silla), **de un brazo y después del
  otro** (Jerome): tira de un lado; se endereza y se pasa la botella por delante, a la vista; cambia el apoyo y tira del otro,
  que es el primero en un espejo. La vista de entrada, de perfil, cambia de costado por delante de él; «Girar»,
  que le ve la espalda (es un remo), por detrás (`por: [0, 180]`: 90° en vez de 270). La mano que va a la pared lleva una postura
  de paso tendida hacia ella y va clavada a su camino (suelta, la atravesaba 2,5 cm); la cámara llega al otro costado antes que
  la mano: cuando toca la pared, la pared ya se ve. En la silla, la rodilla sube al asiento por encima de su canto (una postura
  con la rodilla en alto) y su pie no se hunde al despegar del suelo (la punta hacia abajo y el tobillo clavado a su camino).
- **En el banco del parque, una garrafa pequeña**: con la mano en el asiento (44 cm) y el cuerpo en diagonal, la de cinco litros
  colgando no cabe entre el puño y el suelo. La ficha dice «una garrafa de plástico con asa», sin tamaño. Espera en el suelo
  (`reposo`) hasta que la coge, en el paso 2; al cambiar de lado se la pasa por delante, como en los otros tres.
- **En el press de suelo los codos no se hunden**: con el brazo en el suelo el codo va a 4,8 cm (`Y_CODO_SUELO`); y van
  pegados al cuerpo («sin abrirlos hacia los lados», dice la ficha), los antebrazos a plomo y
  las palmas enfrentadas.
- **El press sobre la cabeza con la garrafa a dos manos**: la garrafa, de pie entre las dos palmas (`entreManos`), sube por
  delante de la cara y queda sobre la cabeza sin tocar el tupé. Con las manos escritas como apoyadas (`palma` y `dedos`) la
  auditoría las medía contra el suelo: van sueltas, con la palma dicha en el mundo.
- **Una mano no puede cambiar de manera de decirse entre dos posturas** (de `barra` a `prono`, de decir la palma a no decirla):
  la mezcla se queda con lo dicho y elige de qué lado queda la palma cuadro a cuadro, y en algún cuadro cambia de lado: la mano
  giraba de golpe (hasta 176° en un cuadro, que el freno reparte en ocho). Al hacerlos salió en los dos remos al mentón y en la
  elevación con los codos doblados (158°): van con la palma dicha en el mundo en todas las posturas, y con una postura de paso
  donde la botella pasaba por la cadera. Y con `herramientas/freno.js`, al auditar, en ocho más. Arreglados los cinco de 90° o
  más: en el remo con la rodilla en la silla, en el press a una mano y en la rotación externa, las manos de las posturas de
  paso dichas en el mundo tal como salen (`manosDichas`, en `72` y `74`: su palma y el eje de su agarre); en el remo de la
  pared, la mano que cuelga dice ya su palma; y **en el press con rotación, de un lado al otro pasa por el centro**:
  de un tirón la botella gira 100°, y la mezcla, que toma la barra por el lado corto (vale para una mancuerna, que es igual por
  sus dos puntas), le daba media vuelta. Quedan cuatro con un cuadro de 22° a 43° (el press de suelo y los remos de la pared, la
  mesa y el banco, al soltar y al coger el apoyo): es lo que la auditoría deja pasar dentro de una repetición (45°).
- **La mano va siempre en la línea del antebrazo**: `barra` y `palma` solo dicen cuánto gira sobre él. Una botella de pie en el
  suelo no se puede coger tumbado de lado sin que dé un cuarto de vuelta al despegar (el antebrazo le llega desde arriba): en
  la rotación externa espera **tumbada** (`ejeReposo`), a lo largo del cuerpo y con el tapón hacia la cabeza, como la va a llevar;
  el puño llega 2 cm por encima de su eje (rodeándola, los nudillos quedarían bajo el suelo) y, al cerrarlo, la botella sube a
  la mano. `herramientas/botella_salto.js` mide lo que se mueve y lo que gira cada botella de un cuadro al siguiente.
- **La rotación externa tumbado de lado, con la toalla**: la coge del suelo, la deja sobre el costado (que mira hacia arriba) y
  apoya el codo encima; coge la botella, que esperaba tumbada ante el pecho. Para el otro lado se incorpora empujando con la mano de abajo, se
  sienta de cara a la cámara, saca la toalla de un costado y la pone en el otro cogida por su canto, se pasa la botella y se
  tumba sobre el otro lado con la cabeza hacia donde tenía los pies (el espejo es el plano de su cadera: sigue de cara a la
  cámara). Al incorporarse y al tumbarse, los tobillos y la mano que empuja van clavados a su camino: sueltos, bajaban de paso
  por debajo del suelo. La toalla (`sigue`) no da saltos: las manos van a donde está (`sitio(E)`); de un costado al otro, la mano
  rodea el vientre (derecha, la muñeca lo atravesaba 4 cm: lo vio `herramientas/brazo_tronco.js`, que no es un control).
- **Los ochos con el brazo, tumbado**: las posturas salen de una lemniscata en tres tamaños; el segundo brazo los hace con una
  botella pequeña que esperaba en el suelo. Las manos que descansan en el suelo van de plano (sueltas, quedaban 6 cm por debajo).
- **Sentado, las botellas no caben por dentro**: en los pájaros en el banco del parque los brazos cuelgan por fuera de las piernas,
  algo abiertos, y las rodillas van a la anchura de la cadera; en las elevaciones laterales en el banco, a los lados de la
  cadera, por encima del asiento.
- **Lo que no mide la auditoría y se midió aparte** (herramientas de la nota, fuera del repositorio): cada botella contra cada
  pieza del cuerpo, contra la otra y contra el suelo, cuadro a cuadro (`botella_cuerpo.js`: los 61 vídeos con botellas); si una
  botella o la toalla dan saltos (`botella_salto.js`, `toalla_salto.js`); si un brazo se mete en el tronco (`brazo_tronco.js`);
  qué miembro trabaja en cada lado (`rastro_lado.js`); y la cámara, en el reproductor.

### Lo que salió en la nota 138 (13 de diciembre de 2026)

**La toalla, enrollada** (Jerome, sobre la rotación externa tumbado de lado: «enrollada, que se ve más»).

- **El rulo sigue a quien lo lleva** (`50-material.js`): `rollo: [largo, radio]` admite ya `sigue`, `alto`, `fuera` y `cogeCanto`,
  como la doblada. En su sitio va tumbado a lo largo (el eje Z); en la mano, colgando bajo el puño con ese mismo eje; en el
  costado, a lo largo del tronco, entre el codo y las costillas; cogido por delante, igual, con el puño `cogeCanto` cm por delante
  de él. `sitio(E)` dice su centro y su eje. `franja: [margen, ancho]` dice dónde va cada franja de color (en un rulo corto, las
  de siempre se juntarían en el medio). Sin `sigue`, el rulo es el de siempre (el del isométrico de cuádriceps): el mismo dibujo.
- **El rulo de la rotación externa** mide 16 cm de largo y 7 de grueso (la doblada medía 3,5): con el codo encima, el brazo se
  abre 17° y el codo queda 26,9 cm fuera del eje del tronco. Va 2 cm más abajo de donde cae el codo, que descansa en su tercio
  de arriba: más arriba, el brazo, que se acerca al tronco camino del hombro, se hundía en él.
- **El rulo rodea el cuerpo; la doblada pasaba rozándolo.** Tumbado, del suelo al costado, sube por delante del vientre y entra
  por encima del costado (`kp`): derecho de un sitio al otro, pasaba por la cadera de arriba (4,8 cm dentro). Sentado, de un
  costado al otro, sale hacia delante y algo hacia arriba, cruza por delante del vientre y entra en el otro costado (`sa`, `sb`),
  con la muñeca clavada a su camino: por el camino corto cortaba la esquina del vientre (4 cm) y rozaba los muslos (1,3). Al
  dejarlo en su costado, el codo de esa mano va hacia fuera: hacia atrás, el antebrazo quedaba metido en el rulo recién dejado
  (4,3 cm) y lo barría al bajar a su sitio.
- **Las manos se juntan más cerradas** al pasarse la botella: con los codos sobre el rulo, más abiertos, quedaban a un palmo y
  la botella saltaba 9 cm de una a otra. Los antebrazos cierran 43° (antes, 34) y la botella va con el eje perpendicular a los
  dos antebrazos, el mismo en una mano que en la otra (dicha a lo largo del tronco, giraba 23° en un cuadro al cambiar de mano).
- **Lo que no mide la auditoría y se midió aparte** (herramientas de la nota, fuera del repositorio): el rulo contra el suelo,
  el tronco, la cabeza, los muslos, las piernas, los brazos, los antebrazos y la botella, cuadro a cuadro y tramo a tramo
  (`toalla_cuerpo.js`); y que el dibujo de los otros tres vídeos con toalla no cambia en ninguna parada, en sus dos vistas, en
  el reproductor de verdad (`dibujo_igual.py`).

### Lo que salió en la nota 141 (16 de diciembre de 2026)

**Arrancar y frenar como un cuerpo, y el cuello en línea** (Jerome: «busca cómo hacerlo lo mejor posible, sin fallo»). Sin
vídeos y sin compras: con lo que está medido y publicado sobre cómo se mueve una persona. Las posturas de las coreografías no
se tocan (salvo el cuello de 48 y los codos de una); cambia cómo se va de una a otra.

- **De parado no se arranca lanzado, ni se llega lanzado a quedarse quieto** (`00-nucleo.js`: `curvaConParadas`;
  `60-director.js`: `paradasDe`). «empuje» arrancaba a 2,4 veces la velocidad media del tramo, «freno» a 0,55 y «lineal» a 1:
  en el primer cuadro, de cero a eso. Al cargar una coreografía (y cada secuencia), el Director mira cada tramo de esas tres
  curvas: si antes (o después) hay una postura mantenida, no hay nada, o el tramo de al lado es la vuelta exacta por el mismo
  camino (A→B y B→A), ahí hay una PARADA y la curva sale de (o llega a) velocidad cero. Donde el movimiento pasa de largo por
  una postura, nada cambia: los empalmes de «entra», «lineal» y «sale» de `porPosturas` quedan como estaban.
  - `lineal` con una sola parada enlaza por la otra punta EXACTAMENTE a la velocidad de antes (sube a 1,2 y vuelve a 1): si
    no, al tramo de al lado se le añadía un escalón del 11 %.
  - `empuje` de parado era `1 − (1 − t²)^3,38` (desde la nota 143 el exponente es 2,8, y 3,38 solo en las coreografías con la
    letra `e`: abajo): punta de 1,79 veces la media al 42 % del tiempo. Medida (nota 142) contra 22
    subidas de 7 personas (13 de sentadilla y 9 de agacharse y levantar; capturas libres de CMU, sujetos 02, 13, 14, 23, 26,
    74 y 86: la altura de la cadera, de parado a parado): se aparta de ellas un 7,2 % del recorrido; la de antes, un 18,7 %;
    «suave», un 7,7 %. El mejor exponente es 3,0 (6,9 %), pero probando en la persona que no entra en el ajuste sale peor
    (7,7 %) que 3,38: se queda. (La nota 141 decía «un 2,7 %»: eran cinco subidas de tres personas, elegidas a mano.)
  - «sale», «entra», «rebote», «suave» y «muySuave» no se tocan.
- **El rodeo del muslo entra y sale sin salto** (`rodear`, `rodeoDe`: `q.d0`, `q.d1`, `marcoRodeo`). Con la vida, donde el
  rodeo empieza o acaba la muñeca saltaba de «donde la trae el brazo» a «donde dice el rodeo» (de milímetros a 1 cm), y con el
  brazo casi estirado eso le mueve el codo 2 o 3 cm (el curl cruzado con banda: 2,3 cm en un cuadro). Estaba ya; con las
  paradas redondeadas, `pico` lo ve (antes lo tapaba el movimiento de alrededor). Sin la vida el camino no cambia. Solo en
  las puntas limpias (donde el rodeo no ha tenido que abrirse): donde la mano sale de encima del muslo o llega a él, un
  milímetro cambia lo que después aparta `despejar` (el estiramiento de cuádriceps tumbado: el codo cambiaba de lado), y ahí
  no se toca.
- **El cuello, en línea con la espalda** (`cuelloEnLinea`, en `70-coreografias.js`; la lista de cada trozo, en su última
  línea). En 48 flexiones, planchas, apoyos a cuatro patas y ruedas la cabeza iba 16° levantada arriba y de 20° a 30° abajo.
  Ahora va recta, o levantada lo justo para que el tupé quede a 2 cm del suelo. Quedan fuera, adrede: estiramientos y yoga,
  gateos, las picas (la cabeza va entre los brazos) y lo que su ficha dice de otra manera («con la mirada al frente»).
- **La flexión diamante, con los codos más cerca** (`polo` de `juntas`): el brazo se abría 38° respecto al cuerpo; ahora, 18°
  (entre los 5° de la de codos pegados y los 25° de la normal). *(La nota 142 lo cambió: 25°, lo mismo que la normal, por regla.)*
- **El crunch en polea, con margen**: los ramales de la cuerda pasaban la prueba `cabeza-barra-vida` según pillara la
  respiración (en 57 repeticiones seguidas, 19 pasaban de 1,5 cm). El puño, 1,5 cm más arriba y 1 cm más atrás: ninguna.
- **Lo que no mide la auditoría y se midió aparte** (herramientas de la nota, fuera del repositorio): el mayor cambio de
  velocidad de un cuadro al siguiente, como vector, de pelvis, cabeza, muñecas, tobillos, codos y rodillas, en la repetición
  y en las secuencias de las 799 (`tirones3.js`); cada postura, antes y después (`posturas_volcado.js`); el cable contra la
  cabeza en muchas repeticiones (`cable_largo.js`).
- **Lo que queda** (no es de esta nota): `despejar` entra de golpe (hasta 1,9 cm en un cuadro en el peso muerto con barra,
  donde las manos rozan los muslos); el rodeo se une al camino del brazo en esquina cuando acaba a media carrera; y el marco
  del muslo (`frenteMuslo`) gira deprisa con la rodilla casi recta (la extensión de rodilla sentado: de 14° a 21° de rodilla el
  frente gira 23°, y la mano que rodea ese muslo se mueve 5 cm en el primer 2 % del tramo).

### Lo que salió en la nota 142 (18 de diciembre de 2026)

**Lo que la nota 141 dejó sin rematar** (Jerome, al leer su lista de «lo que no sale perfecto»: «Lo que no sale perfecto debe
salir perfecto. Ya»). Cinco cosas. Las posturas no cambian (salvo los codos de la flexión diamante y la cadera de partida de la
elevación de piernas colgado); los tiempos y las curvas escritas, tampoco.

- **Los tirones se miden bien, y ya hay prueba** (`pruebas/tirones.js`, `pruebas/tirones-apuntados.json`). La nota 141 medía el
  mayor cambio de velocidad de un cuadro al siguiente con una sola fase y dijo «14 empeoran». Esa medida depende del instante en
  que cae cada cuadro: una esquina del camino cae entre dos cuadros y se reparte entre ellos, y la MISMA coreografía con el MISMO
  motor cambia un 46 % (la mediana de las 799) solo por empezar un cuarto de cuadro más tarde. Ahora todo se mide cuatro veces
  (0, ¼, ½ y ¾ de cuadro) y de cada medida se toma la mayor; y se mide de un cuadro al siguiente y en dos cuadros. Una medida
  está peor si pasa a la otra en más de 2 cm/s y en más de un 5 %. Así medido, de antes de la nota 141 a la nota 141 empeoraban
  8 coreografías (no 14: el peso muerto con barra, la más citada, no empeoraba) y mejoraban 442; con esta nota no empeora
  ninguna y mejoran 488. `tirones.js` compara lo que da el módulo con lo apuntado y sale con 1 si alguna empeora; `--apuntar` apunta.
- **Los ajustes finos, por coreografía** (`FINO`, en `60-director.js`). Los tirones que quedaban son de cuando una mano esquiva
  un muslo: el rodeo se une en esquina al camino del brazo, y `despejar` aparta la mano de golpe. Cuatro arreglos; ninguno vale
  para todas (cada uno quita tirones en unas y los pone en otras: junto al muslo, un centímetro cambia lo que hace `despejar`),
  así que cada coreografía lleva solo los que, MEDIDOS, la mejoran sin empeorarle nada, ni en tirones ni en la batería de
  contactos:
  - `p`, **el peso** (`suave`, paso 2): lo que `despejar` aparta una mano ya no cambia de velocidad de golpe; el brazo sigue al
    despejado como algo con peso, sin meterse en el muslo más de una décima de centímetro que él;
  - `r`, **el rodeo liso** (`cilRodeo`, `rodeoDe`: `q.t0`, `q.t1`): el rodeo entra y sale con la pendiente que trae el camino;
  - `s`, **la salida seguida** (`fueraDeRodeo`, `rodeoDe`: `q.g1`, `q.g2`): al salir del rodeo (y antes de entrar) la mano
    conserva su velocidad y la cambia a ritmo constante durante 0,16 s; se aparta del camino del brazo uno o dos centímetros;
  - `a`, **el rodeo ancho** (`RODEO_ANCHO`): el rodeo empieza y acaba a 9 cm del muslo en vez de a 5.
  Llevan alguno 103 coreografías (`p`: 80; `r`: 7; `ps`: 5; `pr`: 4; `a`: 3; `s`: 2; `sa`: 2). Las otras 696 se mueven
  exactamente como con la nota 141, salvo las dos que cambian de postura (la flexión diamante y la elevación de piernas
  colgado). La tabla la escribe `tirones.js --elegir`, con las reglas que trae en su cabecera: no se
  toca a mano. Si cambia una coreografía, el cuerpo (`20-figura.js`) o el Director, `tirones.js` dice si algo ha empeorado; si
  lo ha hecho, se vuelve a elegir, se construye y se apunta.
- **La curva de «empuje», medida contra más gente** (`00-nucleo.js`). La nota 141 decía «un 2,7 %»: eran cinco subidas de
  sentadilla de tres personas, elegidas a mano. Buscadas con un programa en las capturas libres de CMU (la cadera sube de parado
  a parado, con los pies plantados): 22 subidas de 7 personas (13 de sentadilla y 9 de agacharse y levantar). La curva se aparta
  de ellas un 7,2 % del recorrido; la de antes, un 18,7 %; «suave», un 7,7 %. El exponente que mejor ajusta es 3,0 (6,9 %), pero
  ajustando con seis personas y probando en la séptima sale un 7,7 %: los datos no distinguen 3,0 de 3,38, y no se cambia.
  Levantarse de una silla es otro movimiento (12 subidas de 4 personas: 19 %; «suave», 12,6 %). No hay en esa base un empuje de
  brazos limpio (con las manos quietas) con el que medir los brazos. (Nota 143: sí los hay, y con ellos el exponente cambia.)
- **Los codos de la flexión diamante, por regla** (`70-coreografias.js`: `abreCodo`, `MANOS_FLEXION`, el `polo` de `juntas`). La
  nota 141 los cerró a 18° «entre los 5° de la de codos pegados y los 25° de la normal»: un número elegido. La ficha no dice nada
  de los codos, y la regla de este motor es que lo que la ficha calla va donde menos diga: donde van en la flexión normal de la
  app, cuya ficha tampoco los nombra. Ahora el polo se busca al cargar para que, abajo, el brazo se abra lo mismo que en
  `COREO.flexion` (25,4°). Lo que piden los entrenadores para este ejercicio es no dejar que se abran (antes de la nota 141 se
  abrían 38°, más que en la normal), y con las manos juntas tienden a abrirse (Contreras y otros, Strength and Conditioning
  Journal 34(5), 2012).
- **El cuello en línea: lo que dicen las fichas.** Repasadas una a una las 48 con `cuelloEnLinea`: 17 fichas lo piden con sus
  palabras, 31 no dicen nada de la cabeza, el cuello ni la mirada (la regla: donde menos diga) y ninguna dice otra cosa. La
  cara se ve casi igual: en la primera vista, entre la cara y la cámara había 97° de mediana (0°, de frente; 90°, de perfil) y
  ahora hay 101°; en 47 de las 48 ya se veía de perfil.
- **La elevación de piernas colgado, bien colgada** (`7b-abdomen.js`). Era la única con una medida de tirones peor que antes de
  la nota 141: el codo, en la secuencia de entrada, 19 cm/s de un cuadro al siguiente donde había 15. No era cosa del Director:
  en `COLGADO` la cadera va a 121 cm, escritos a mano, y con ella la muñeca queda pedida 0,8 cm más lejos de lo que da el brazo
  (`dosHuesos` lo deja en su tope, recto, y la mano no llega a su sitio en la barra por esos 8 mm). Al subir las piernas el
  hombro se acerca a la barra, el brazo deja el tope y el codo sale de recto de golpe. Ahora su postura de partida lleva la
  cadera a la altura que deja los brazos estirados (122,1 cm), con la misma cuenta que `plegado()`: el codo queda en 5,5 (y en
  la repetición pasa de 13,8 a 3,2). Con esto ninguna coreografía tiene ninguna medida de tirones peor que antes de la nota 141.
  Las otras dos que parten de `COLGADO` (`pies-a-la-barra` y `limpiaparabrisas-colgado`) se quedan como están: medido, a la
  primera no le cambia nada y a la segunda le sube una medida del cuerpo (19,4 → 22,2).
- **Lo que queda.** Un brazo en su tope con la mano clavada (lo que se pide no se alcanza) lo hay en alguna postura de 34
  coreografías: las dominadas, los front lever, la elevación de rodillas colgado… Al dejar esa postura el codo sale de recto de
  golpe, igual que antes de estas notas; ninguna está peor que entonces. Arreglarlo de raíz es que `dosHuesos` llegue a su tope
  poco a poco, y eso toca a las 799. Y lo que los ajustes no arreglan: en `sentadilla-mancuernas` y `peso-muerto-una-pierna-salto` el peso quita el tirón del codo pero la mano
  da un giro (`mano-gira-rep`), y se quedan sin él; quedan 97 repeticiones con algún tirón de más de 100 cm/s en las puntas
  (antes de la nota 141 eran 200): saltos, lanzamientos y rodeos largos, que no son de esta nota.

### Lo que salió en la nota 143 (19 de diciembre de 2026)

**Las cuatro cosas que la nota 142 dejó apuntadas como «sin ser perfectas»** (Jerome, al leerlas, el 19-12: «Arréglalo ya»). La
nota 142 no llegó a aplicarse: esta la lleva dentro y la sustituye. Ninguna coreografía cambia de texto: ni posturas, ni tiempos,
ni curvas escritas. Lo nuevo del Director va detrás de la tabla FINO, por coreografía y solo donde, medido, mejora y no empeora.

- **El codo que salía de recto de golpe: el tope blando (`t`)** (`10-esqueleto.js`: `topeBlando`; `60-director.js`: `arrimar`,
  `Director.prototype.clavar`). Qué pasaba: `dosHuesos` pone el codo a 5,04·√x cm de la línea hombro–muñeca, siendo x lo que
  le falta al brazo para estar recto (6,24·√x en la pierna). Es una raíz: a 1 mm del tope el codo está todavía a 1,6 cm, y
  cuanto más cerca, más corre. Y el tope era seco. Con una mano clavada a algo que no se mueve (una barra, el suelo), el brazo
  llegaba al tope en una postura y al dejarla el codo salía de recto de golpe: los 34 ejercicios que apuntó la nota 142
  (dominadas, front lever, pies a la barra…).
  Ahora, en las coreografías que llevan `t`, al brazo clavado a algo fijo (un material con `agarreFijo` —la barra de dominadas,
  las paralelas— o un clavo con punto propio, `en`) el largo se le acaba poco a poco: hasta 0,3 cm del tope es lo que pide; de
  ahí en adelante se acerca al tope con una exponencial de 0,28 cm, que empalma con la misma pendiente (`topeBlando`). Lo que
  falta lo pone el cuerpo, arrimándose, y se arrima con el desplazamiento MÁS CORTO que cumple todos los clavos a la vez
  (`arrimar`), en vez de «el peor primero, cuatro vueltas», que con clavos enfrentados iba y venía. Solo brazos: de pie la
  pierna está justo en su tope (la pelvis a 86 = 78 + 8), y ablandarlo cambiaba todas las posturas de pie.
  Cambia algún cuadro en 216 coreografías; se queda en 51 (las demás, igual o peor con él).
  De los 34 que apuntó la nota 142, 17 la llevan: el tirón del codo junto al tope baja de 37,0 a 23,1 cm/s de mediana (el
  salto de la doblez, de 34,2 a 14,6) y ninguno sube respecto al motor de la 142. Es cosa de la `t` y no de la curva nueva:
  con este motor y la tabla sin la `t`, las medianas son las de la 142 (37,0 y 34,2); la `t` sola baja el tirón junto al tope
  en 16 de los 17 y lo sube en 1 (las dominadas de siempre: 11,8 → 11,9; lo que bajan desde la 142, 14,0, es de la curva).
  Dominadas escapulares, 14,6 → 0,6; pies a la barra, 24,4 → 1,7;
  limpiaparabrisas colgado, 27,4 → 1,6; dominadas parciales, 72,2 → 16,3; dominadas lastradas, 96,3 → 31,5; dominadas con
  arquero, 93,1 → 33,5; remo invertido, 52,6 → 21,3. De los otros 17: en 9 el brazo no está clavado a algo fijo y el tope
  blando no les cambia ningún cuadro; en 7 cambia menos de lo que `tirones.js` pide para poner un ajuste; en 1 (remo
  invertido supino) empeoraba una medida. En las 799 (1 198 repeticiones y secuencias), el salto de la doblez junto al tope
  baja en 62 y no sube en ninguna. NO está arreglado del todo: el tope de la PIERNA sigue seco (es lo que hace que la rodilla
  llegue de golpe a recta al acabar de subir), y el del brazo que no está clavado a algo fijo, también.
- **Las dos que no llevaban «el peso»: la bisagra recordada (`h`)** (`10-esqueleto.js`: `clavar`, `manoDe`, `armar`;
  `60-director.js`: `suave`). La mano se orienta según la bisagra del codo (perpendicular al brazo y al antebrazo). Con el brazo
  casi recto la bisagra no se ve (su tamaño cae por debajo de 0,05) y `manoDe` usaba otra de repuesto: de una a otra, la palma
  giraba de golpe. En la sentadilla con mancuernas el brazo cuelga con doblez 0,22; al apartar la mano del muslo (hasta 3,7 cm)
  el brazo se vuelve a resolver hacia un punto, queda en su tope (doblez 0,04) y la palma giraba de golpe: 44,8° en la medida
  de la batería (`mano-gira-rep`, límite 45), y con «el peso» (`p`), 150°: por eso la nota 142 la dejó sin él. En el peso
  muerto a una pierna con salto, con `p`, 45,2° (justo fuera).
  Ahora, en las coreografías que llevan `h`: (1) el brazo que se vuelve a resolver hacia un punto (`clavar`, en el esqueleto) se
  acuerda de hacia dónde se doblaba antes de moverlo (`h`, en el marco del tronco) si la postura no traía ya una referencia; (2)
  el brazo que se ve tras «el peso» orienta la mano con la bisagra del brazo sin retrasar (`bis`), y con esa misma mano se
  comprueba que no se mete en el muslo.
  Cambia algún cuadro en 192 coreografías; se queda en 17. Con `ph`: en la sentadilla con mancuernas, `mano-gira-rep` 44,8° → 0
  y `mano-gira` 20° → 9,7°, y el mayor tirón de codo o rodilla, 96,7 → 64,5 cm/s; en el peso muerto a una pierna con salto,
  `mano-gira-rep` 8,7° (como sin «el peso»), y en su secuencia las manos pasan de 22,2 a 10,1 cm/s.
- **La curva de «empuje», medida también en brazos, y cambiada** (`00-nucleo.js`: `EXP_EMPUJE`; la letra `e`). La nota 142 la
  midió en 22 subidas de cadera de 7 personas y dejó dicho que no había encontrado un empuje de brazos limpio. Los hay, buscando
  otra cosa: el brazo que se estira (distancia hombro–muñeca) con la mano FIJA y el cuerpo moviéndose sobre ella, la mano por
  debajo del hombro. En 93 capturas libres de CMU (las 37 de antes y 56 más: levantarse del suelo, parques de barras, acrobacias,
  empujar y tirar de cosas), 9 brazos de 5 personas: levantarse del suelo, boca abajo (sujetos 139 y 140, 5 brazos) o medio
  tumbado boca arriba (111, 1 brazo); encaramarse a un aparato de parque, con el cuerpo echado sobre las manos y los pies
  apoyados más abajo (01, 2 brazos); y estirar los brazos haciendo el pino (88, 1 brazo). Solo en el pino llevan los brazos todo
  el peso: en los demás apoyan también las rodillas, los pies o la cadera. Subir una escalera de mano (2 brazos) se dejó aparte,
  a mano: suben las piernas y el brazo acompaña; y los gestos sin carga (remar o levantar pesas de mentira, de un actor), fuera.
  Lo que se cuente no cambia el resultado: sin el parque, sin el pino, sin el que se incorpora, solo con los del suelo boca
  abajo o añadiendo la escalera, el exponente que menos se aparta queda entre 2,5 y 2,6 (cada persona igual) y entre 2,7 y 2,9
  (cada subida), y 2,8 se aparta siempre menos que 3,38.
  Lo medido: brazos y piernas hacen la misma forma (al 10, 20, 30, 50 y 70 % del tiempo llevan hecho el 5, 14, 27, 57 y 80 % del
  recorrido los brazos y el 5, 16, 30, 58 y 82 % las piernas). Con las doce personas, contando igual a cada una, el exponente
  que menos se aparta es 2,5 (entre 2,3 y 3,1 el 95 % de las veces, al remuestrear las personas: el 3,38 caía fuera); contando
  cada subida, 2,8. Se pone **2,8** (se aparta un 7,1 % del recorrido donde 3,38 se apartaba un 8,6 %; mejor en 10 de las 12
  personas): la punta, 1,68 veces la media al 47 % del tiempo.
  Lo que cuesta: con 2,8 se llega más deprisa al final (al 90 % del tiempo, a 0,25 veces la velocidad media; con 3,38, a 0,12;
  las personas medidas, a 0,49), y donde la postura final deja una pierna o un brazo recto del todo, la rodilla o el codo dan un
  tirón mayor al llegar (es la misma raíz de `dosHuesos`). Por eso la letra `e`: la coreografía que la lleva se queda con 3,38.
  `tirones.js --elegir` mide la app (todas con `e` y sin más ajustes: es, medida a medida, la nota 141) y deja `e` solo donde
  con la curva nueva alguna medida quedaba peor que en la app o que en lo apuntado: 9 coreografías. Con `e`: flexión con
  despegue de manos, flexión con codos pegados, press de banca con agarre cerrado, press JM, fondos en anillas, lanzamiento de
  balón a la pared y remo renegado; con `pe`: patada de tríceps con dos botellas y pinza con discos. Las otras 790 llevan la
  curva nueva.
- **La muñeca apoyada, medida** (`pruebas/muneca.js`, nueva; solo mide). La nota 142 decía «en la flexión normal, 97°; en la
  diamante, 127°; un antebrazo gira unos 80° o 90°». Esa cuenta deshacía el doblez de la muñeca «por el camino más corto» y le
  apuntaba al antebrazo parte de lo que es ladeo de la muñeca. La prueba nueva da la extensión, el ladeo y la pronación con las
  dos cuentas que tienen sentido (con los ejes que recomienda la Sociedad Internacional de Biomecánica, y con todo el ladeo en
  la muñeca: lo real está entre las dos), y las compara con la pronación medida a 674 personas por los CDC (82,0° las mujeres y
  76,9° los hombres de 20 a 44 años, de media). Lo que da
  (`node tools/entrenador/pruebas/muneca.js`): de las 799, 84 apoyan la palma y 75 lo hacen con el codo doblado. Con la cuenta
  más favorable, el antebrazo tendría que girar más que la media de los hombres (76,9°) en 27, más de 90° en 7 y más de 100°
  en 4: el giro de piernas flexionadas tumbado (180°: el codo dobla al revés de como mira la palma), la plancha alta con
  rotación (146°: la mano apoyada no gira con el cuerpo), la flexión diamante (117°) y la almeja en plancha lateral (103°).
  La flexión normal, 86° (108° con los ejes ISB) y 29° de ladeo; la de codos pegados, 89° (93°). En la diamante no hay dónde
  poner el codo para que baje de 113°: con la mano plana y los dedos 35° hacia dentro, el giro lo pone la mano.
  No se ha cambiado ninguna postura por esto: lo que haría falta (girar los dedos hacia fuera, separar más las manos, o no
  bajar tanto) es técnica que las fichas no dicen o dicen al revés («con los dedos hacia delante», «a la anchura de los
  hombros», «que pulgares e índices formen un triángulo», «hasta que el pecho o la barbilla toquen el suelo»).
- **`tirones.js`**: una medida más, `tt` (el tirón del codo o la rodilla JUNTO AL TOPE: el miembro clavado a menos de 0,35 cm
  de recto); los ajustes `t` y `h` se prueban solo donde cambian algún cuadro (lo mira antes, con y sin ellos); la regla 1 ya
  no tiene excepción (un ajuste no puede dejar ninguna medida peor que sin ajustes: con la excepción de la nota 142, el giro y
  zancada quedó mejor que antes de la 141 y peor que la app en una medida); un ajuste de esta nota solo se añade a otro si gana
  2 cm/s más; y la tercera parte, la de la letra `e` (arriba). Todo, en su cabecera.
  Con todo (`tirones.js`, cuatro fases): respecto a ANTES de la 141, 0 coreografías con alguna medida peor y 496 con alguna
  mejor (488 con la 142); respecto a la app, que ya lleva la 141, 0 peor y 172 mejor (con la 142: 1 y 103); respecto a la 142,
  87 mejor y 1 con medidas peores: el giro y zancada pierde el ajuste de la 142, que le bajaba cinco medidas y le subía una por
  encima de la app, y se queda como en la app. La mediana del tirón de las puntas en la repetición: 79,1 antes, 4,5 en la app, 3,8 ahora.

### Lo que salió en la nota 156 (25 de diciembre de 2026)

**El bloque 24** (27 vídeos: piernas, glúteos y abdomen «con botellas o garrafas»; 826 de 958). Cada uno va junto a su gemelo:
8 en `78`, 10 en `79` (todas las zancadas, con `zancadas()`), 3 en `7a`, 5 en `77` (los talones, el paseo de maleta y los ochos,
que andan con `tramo` y `paseo`) y 1 en `7b`.

- **Una pierna y después la otra** (Jerome: «tienen que hacerlo de un lado y después del otro», y «cuando cambia de lado, cambia
  la cámara»). Como en el bloque 23: el último paso vuelve, cambia de pierna y lo hace una vez con la otra, que es la primera en
  un espejo, y dura lo que eso tarda (`dura`); la cámara pasa al otro costado mientras tanto (`dosLados`, `por: [0, 180]`). Así
  van las seis zancadas, las dos de la toalla, pasar el pie por encima de las botellas, la búlgara y los dos pesos muertos a una
  pierna. **Las posturas del cambio llevan nombre propio aunque repitan otra**: la cámara reparte su camino por nombres, y una
  postura que sale antes y después del barrido necesita dos (`a2` al llegar, `a2f` al volver; si no, el barrido acaba de golpe
  en la primera vez que sale). El barrido se reparte hasta la bajada del segundo lado: de 30° a 62° por segundo.
- **Las botellas cuelgan con la palma dicha en el mundo** (`conBotellasAPlomo`, en `79`; `{ tipo: 'puno', palma: [-1, 0, 0] }`).
  Con `prono`, que se mide desde la bisagra del codo, y el brazo casi estirado, la botella (25 cm, cogida por abajo) quedaba
  atravesada y se metía 7 cm en el muslo, y la mano quería girar de golpe (hasta 141° en un cuadro). Con mancuernas no se nota.
- **`brazoCurl(Q, flex, ade, fuera)`** (en `70-coreografias.js`, para todos los trozos): un brazo que se dobla como una bisagra
  con el codo colgando del hombro, dicho en el mundo. Sirve agachado (la sentadilla con curl alterno, la zancada con curl): con
  el brazo dicho en el tórax, al agacharse las manos atravesaban los muslos y el Director las apartaba (el codo, de 9° a 21°, y
  la mano, 62° en un cuadro). Abajo los brazos cuelgan por fuera de las rodillas: 22° abiertos.
- **`lateral()` (en `79`) deja la postura de abajo sin brazos**: cada coreografía se los pone. Sin ellos salen los de por
  defecto, dichos en el tronco, que con la cadera atrás atraviesan los muslos (y el Director los aparta: 124° en un cuadro).
- **La toalla bajo un pie** (`50-material.js`: `bajoPie: { <postura>: 'i' | 'd' }`). Va con ese pie en los tramos que salen de
  esas posturas y se queda en su sitio (`en`) en los demás: para cambiar de pie, él da un paso de lado (`cambioDeToalla`) y la
  pisa con el otro; el segundo lado va corrido lo que separa los pies. **El pie que desliza se adelanta a la cadera**: de un
  tirón, de pie a abajo, la rodilla se doblaba 53° a mitad de camino para volver a estirarse (`dobla-rep-viaja`, 29,5 con un
  límite de 20); con una postura a medio camino (`m`: el pie, más de la mitad; la cadera, un tercio), 13.
- **Lo que no se coge nunca** (dos botellas en el suelo: pasar el pie por encima, los ochos): `siempreEnReposo: true`, en el
  material. La lista `reposo` de la coreografía es para lo que se va a coger: se suelta al final de cada tramo y no vale en la
  repetición (la botella saltaba a la mano: 79 cm en un cuadro).
- **El hip thrust con garrafa**: la garrafa va de pie sobre la cadera, entre las palmas (`entreManos`). Tumbada y con las manos
  encima no puede ser: la palma miraría a lo largo del antebrazo, y la mano solo gira sobre él (107° y 179° en un cuadro, según
  cómo se dijera). Dónde descansa está en su comentario (el fondo, un disco entre dos planos).
- **La subida al banco del parque** baja al revés que sus gemelos (`subidaBanco(carga, K, { otraBaja: true })`: «lleve hacia
  atrás la otra hasta el suelo y después baje la primera»), y se ve de lado (76°): desde más adelante el respaldo tapa las piernas.
- **Los ochos** (`caminar-haciendo-ochos`): los pasos de `tramo`, puestos sobre una curva (dos círculos de 55 cm de radio, uno
  alrededor de cada botella): cada pie cae a su lado del camino, con su `rumbo`, y la cadera gira con él. El ocho se anda entero
  una vez, dure lo que dure el texto (`dura`): con la repetición, el paso siguiente lo cortaría donde le pillase.
- **El paseo de maleta con garrafa**: dos recorridos (el segundo, con la otra mano: sus posturas llevan «w») y tres medias
  vueltas; la cámara cambia de lado según hacia dónde mira cada postura (`idaYVuelta`, `porRumbo`). Las medias vueltas van un
  15 % más despacio que con mancuernas (la garrafa cuelga más lejos del eje: 8,1 cm en un cuadro; ahora, menos de 8), y al
  pasarse la garrafa las manos van dichas en el mundo tal como salen (`enMundo`: de una mano dicha por su giro a otra dicha por
  su barra giraba 26° en un cuadro).
- **Los ajustes finos** (`FINO`, en `60-director.js`) de los 27 se eligieron solo para ellos, en un árbol aparte
  (`TG_SOLO=… tirones.js --elegir`, que deja la tabla solo con esos), y lo elegido se añadió a la tabla con su mismo formato: los
  de las 799 no se tocan. Solo uno se queda con ajuste: `sentadilla-curl-alterno-botellas`, con la curva de empuje de antes (`e`);
  los de la nota 143 (`t`, `h`) cambian algo en 5 y en 7, y no mejoran ninguno. Después, `construir.py` y `tirones.js --apuntar`.
- **Lo que ya estaba y se ha visto de paso**: `paseo-granjero-garrafas` mueve la garrafa 8,1 cm en un cuadro en su media vuelta
  (el límite de la cuenta es 8), y en los paseos con media vuelta las zapatillas llegan a tocarse (0,0 cm) al juntar los pies.
  No se han tocado.

### Lo que salió en la nota 160 (25 de diciembre de 2026)

**Seis arreglos de la cola de animación**, cada uno en su coreografía (el motor no cambia: solo una entrada de `FINO` que entra y
otra que sale). Lo que enseñan, para las siguientes:

- **Dónde cae un tirón.** `tirones.js` da el mayor de cada coreografía, no dónde. Con las cuentas de `herramientas/` de la nota
  (`donde_tiron.js`: el instante, el tramo y el punto; `tramos.js`: lo que recorre cada punto en cada tramo y con qué velocidad
  entra y sale de él) se ve de qué es. Casi siempre es una de estas tres cosas:
  1. **Dos tramos que no casan.** «entra» acaba al doble de la velocidad media de su tramo y «sale» empieza al doble de la del suyo:
     si lo que recorre un punto en cada uno no es proporcional a lo que duran, en el empalme cambia de velocidad de golpe. Se casa
     con los tiempos (T1 : T2 como d1 : d2; con un «lineal» en medio, 2·d1 : d2 : 2·d3) o poniendo la postura de paso a mitad de
     camino de verdad (la plancha con rotación: la mano hacía 53 cm en el primer tramo y 94 en el segundo).
  2. **Una esquina.** Si en la postura de paso el punto cambia de rumbo (el pie que pasa por encima del otro, la mano que sube y
     después empuja hacia la pared), casar las velocidades no basta: se tuerce a toda velocidad. O la postura de paso se pone en
     el camino (el arco del brazo: `arco()` de la dirección del brazo en el tronco, que es como el motor lleva los huesos), o se
     llega parado a ella («suave» y «suave»: dos gestos, cada uno en su tiempo). Lo segundo se ve como una pausa: vale donde una
     persona también la haría (despegar el talón y, después, levantar el pie; subir las manos y, después, apoyarlas).
  3. **Un miembro clavado que llega a su tope.** El hombro se aparta de la mano clavada más de lo que da el brazo: la mano resbala
     y el codo llega a recto de golpe (`tt`). Se arregla en la postura, no en el tiempo (el giro de piernas tumbado: la columna se
     inclina para que los hombros no se vayan con la pelvis).
- **Clavar y soltar no sale gratis.** Una mano suelta va donde la lleva la postura con la vida puesta (respira, se mece), y clavada,
  donde dice el clavo: al pasar de una cosa a otra en una postura quieta salta lo que las separe (en la plancha con rotación, 1 cm
  la muñeca y 1,8 el codo en un cuadro). Por eso la mano que llega a una pared llega ya clavada (va en línea recta: el equilibrio a
  una pierna), y por eso la plancha con rotación sigue con ese salto al soltar y al posar la mano: es del motor, y está en la cola.
- **Lo que midió en pantalla la auditoría V13 de los vídeos** (nota 170, 27 de diciembre de 2026): ocho tirones, repetidos aquí
  con sus mismas cifras (el vídeo entero a 60 por segundo: `herramientas/tirones_pantalla.js` de la nota). Uno era de su
  coreografía y está arreglado: **el estiramiento del flexor de la cadera de rodillas** tenía el mayor tirón apuntado de las 826
  (1.660 cm/s; ahora, 131), y su vuelta del primer lado va en dos gestos, como la del segundo (la explicación, en
  `78-cuadriceps.js`). De los otros siete, la nota 170 dijo que eran esto mismo (clavar y soltar) porque caen en el primer
  cuadro o en el último de un tramo en el que cambia lo clavado. **No era eso** (nota 173): mirados uno a uno, seis eran de su
  coreografía (una esquina, dos tramos que no casan o un «sale» que arranca lanzado) y están arreglados; el séptimo, la plancha
  con rotación, no es un tirón que destaque (59 cm/s). Están en «Un gesto con esquina se da muestreado», más abajo.
- **La mano clavada va en línea recta; la suelta, por arcos.** Para un brazo tendido que barre (la plancha con rotación), suelta.
  Para llegar a algo fijo sin atravesarlo (la pared), clavada.
- **Medir una sola coreografía**: `TG_SOLO=id node tools/entrenador/pruebas/tirones.js id` (sin `TG_SOLO` mide las 859 en sus
  cuatro fases aunque se le dé un id). Y los tirones cambian con la fase: lo que no sale empezando en el cuadro 0 puede salir
  empezando un cuarto de cuadro más tarde (`donde_tiron.js <repo> <id> <cuántos> <fase>`).
- **La flexión diamante**: el triángulo se mide en las bolas de la mano dibujada (`bolasMano`, las de los contactos), que es un
  12 % mayor que la del esqueleto y tiene grueso: `herramientas/triangulo.js`.

### Lo que salió en la nota 165 (26 de diciembre de 2026)

**El bloque 25** (33 vídeos «con mochila o bolsas de la compra», y los dos del cubo de arroz; 859 de 958). Cada uno va junto a su
gemelo: 6 en `78`, 6 en `79`, 3 en `7a`, 6 en `77`, 4 en `72`, 5 en `74` y 1 en `71`, en `73` y en `75`. Y, de paso, once vídeos
que ya estaban: seis de antes y cinco del bloque 24 (`herramientas/escritas_distinto.js` da la lista; los demás salen iguales
cuadro a cuadro, `herramientas/videos_iguales.js`).

- **Tres dibujos nuevos** (`50-material.js`): la mochila, las bolsas de la compra y el cubo de arroz. Los tres se hacen con
  `Bulto` (un cuerpo convexo dicho por anillos: su silueta es la envolvente de sus puntos, con su sombra). Las bolsas y el cubo
  se traslucen: en las bolsas se ve lo que llevan (`dentro: ['botella', 'lata'…]`) y en el cubo, la mano dentro del arroz (se
  pinta en dos capas, una por detrás de la mano y otra por delante).
- **El arroz, sin `<pattern>`.** Los granos del cubo eran un `<pattern>`, y el canvas de Samsung Internet (`85-lienzo.js`) no los
  copia: allí el arroz habría salido liso. Lo dio la auditoría entera («el dibujo… está hecho solo de lo que el canvas de
  Samsung Internet copia»). Ahora van en dos trazados, grano a grano, con el mismo dibujo (en Chromium se ve igual: cambia el
  0,03 % de los píxeles de una hoja, los granos del borde, que antes salían cortados y ahora van enteros o no van).
- **La mochila, según cómo se lleve** (`a`): `'espalda'` (puesta, con sus correas), `'pecho'` (abrazada, atravesada: a lo alto no
  cabe entre el pecho y los muslos al agacharse), `'pelvis'` (sobre la cadera, en el hip thrust: en el hueco entre el abdomen y
  los muslos, que se cierra al bajar), `'muslos'` (sentado) y `'manos'`. En las manos, `agarre: 'lados'` (una palma en cada
  extremo: de plano, como una bandeja, para el press; o con `conLasManos`, que va con los dedos, para remar: abajo cuelga de
  canto y arriba queda de plano sobre los muslos) o `agarre: 'costado'` (cuelga a plomo de los dos puños, como una barra corta:
  el curl, el peso muerto rumano, la elevación frontal; o, con `lado`, de un puño solo, como una maleta: el remo en el banco).
- **Lo que cuelga se mide** (`herramientas/bulto_cuerpo.js`): la mochila y las bolsas contra el tronco, la cabeza, los muslos,
  las piernas, los brazos, el suelo y los muebles, cuadro a cuadro (`BULTO_TRAZA=muslo` dice en qué cuadro). Lo que por su sitio
  tiene que tocar (la espalda, el pecho abrazado, las manos que la cogen) no se mira o lleva más holgura.
- **Los muebles se miden pieza a pieza** (`herramientas/muebles.js`): a cada mueble se le pide que se pinte una vez con `Caja.pon`
  y `Cilindro.pon` enganchados, y quedan apuntadas sus cajas y sus barras (el tablero, el faldón y las patas de la mesa; los
  listones, el respaldo y los hierros del banco del parque; la silla, el escalón, la barandilla). Contra ellas se miden los
  bultos (`bulto_cuerpo.js`), las botellas (`botella_cuerpo.js`) y el cuerpo (`cuerpo_mueble.js`: brazos, antebrazos, manos,
  muslos, piernas, pies y tronco). El control de contactos del repositorio solo mira la mano apoyada: que un brazo atraviese
  una mesa no lo veía nadie. Lo que tiene que tocar sale con su cifra y hay que saber leerlo: sentado, el muslo da de 2 a 3 cm;
  un pie apoyado, 3,0; la muñeca de la mano apoyada, 1,1.
- **El remo apoyado en la mesa** (`remo-una-mano-de-pie-apoyado-mesa`, publicado, y el de la bolsa, que sale de él): el hombro
  quedaba encima del canto del tablero y el brazo que cuelga lo atravesaba (el antebrazo, 5,2 cm; la botella, 5,3; y la bolsa
  con ellos). La mesa va ahora 11 cm más lejos (su canto, a 45 cm de los tobillos), de pie se inclina 33° para alcanzarla y,
  al adelantar el pie, la pelvis queda 6 cm más atrás: el brazo cuelga 15 cm por delante del canto. Para cambiar de mano el
  brazo sube a su lado mientras se endereza (`em`) y lleva la botella al centro ya erguido; con la bolsa, que es más ancha, la
  sube con el codo doblado y apartada del muslo. El último paso dura medio segundo más.
- **El remo apoyado en el banco del parque, de pie, con garrafa** (publicado): al enderezarse para cambiar de mano, el brazo de la
  garrafa sigue colgando, a plomo del hombro; iba derecho a delante del pecho y la mano y la garrafa atravesaban el canto del
  asiento (3,5 y 7,4 cm).
- **Las manos van al respaldo por encima** (la media sentadilla con mochila): un punto de paso 14 cm por encima y 16 antes;
  derechas desde los costados atravesaban el listón de arriba de la silla (3,3 cm).
- **Las dos búlgaras del banco del parque** (con garrafa, del bloque 24, y con mochila): el banco va 7 cm más atrás. Al bajar la
  rodilla de atrás, la espinilla cruzaba el canto del asiento (6,4 cm, medida con su radio); ahora el tobillo queda sobre el
  canto y el empeine, en el asiento (1,9: apoyada).
- **El último paso de las subidas empieza donde acaba el anterior** (`tArriba`, en `subidaBanco`; 1,9 s en la del escalón): recién
  subido, antes de la pausa de arriba. Empezándolo al acabar la pausa, el Director mezcla 0,6 s la postura quieta de arriba con
  la repetición, que ya baja, y el pie que baja se hundía 1 cm en el asiento o en el escalón. Va en las tres subidas de los
  bloques 24 y 25; las dos del gimnasio (`subida-banco-mancuernas` y `-barra`) siguen con `tBaja`.
- **Una mano dicha sola no se refleja.** `m: { palma: [-1, 0, 0] }` vale para las dos manos (la derecha, en un espejo); `md: {…}`
  va tal cual, en el mundo: con `[-1, 0, 0]` la derecha queda con la palma hacia fuera, el puño del revés, y al subir el brazo
  se da la vuelta de golpe (180° en un cuadro: la elevación lateral con bolsa). `herramientas/palma_fuera.js` las busca.
- **Una palma dicha en el mundo no gira con el cuerpo.** En los paseos, que dan media vuelta, las manos van dichas por su giro
  (`{ tipo: 'puno', prono: 0 }`), como en sus gemelos: con `palma: [-1, 0, 0]`, a la vuelta miraban hacia fuera. Al cogerlas del
  suelo sí van en el mundo, y al ponerse de pie se dice en el mundo la mano tal como queda (de una manera de decirla a la otra,
  el puño giraba por el camino y la bolsa, que va con él, se metía 1,9 cm en el muslo).
- **La mano en el cubo va dicha en el mundo** (`enCubo(s, tipo, mun, gira)`, en `77`): la palma hacia dentro, y lo que gira. Dicha
  por el giro del antebrazo saltaba: con el brazo estirado del todo, en el fondo del cubo, el codo no dice hacia dónde mira la
  mano (65° en un cuadro), y de una manera de decirla a otra giraba de golpe (hasta 90°).
- **Pasarse algo de una mano a otra, a la altura de la cadera.** Con los puños de canto y los brazos casi estirados (el paseo de
  maleta, la elevación lateral, el remo en el banco). Más arriba, con los antebrazos tendidos, la palma que agarra «de delante
  atrás» tiene que darse la vuelta a mitad de camino (179° en un cuadro).
- **El cambio de mano de los remos de pie a una mano** (`cambioSinGolpe(em, t)`, en `72`): la mano que lleva la botella (o la
  bolsa) va dicha en el mundo de camino y al juntarse con la otra; la que la recibe, que viene de estar apoyada y solo dice su
  palma, la dice ya como la dejará la barra al juntarse. Sin eso giraba de golpe dos veces (de 31° a 41° en un cuadro). Va en el
  remo apoyado en la mesa (y en el de la bolsa, que es el mismo) y en el del banco del parque de pie; el de la pared sigue como
  estaba (la mano que deja la pared gira 30° en un cuadro con arreglo y sin él: es del motor).
- **El remo con la rodilla en el banco del parque, con mochila**: la lleva como una maleta, de un puño. Para cambiar de lado da
  media vuelta sobre sus pies, hacia fuera del banco, y a mitad del giro (de espaldas al banco) junta las dos manos en ella,
  delante y algo alta; acaba de girar con ella en la otra mano y la baja a su lado por delante y por fuera del muslo. Más baja o
  más tarde, el muslo que da el paso se metía en ella (de 5 a 7,5 cm). La mano del banco va apoyada de plano y dicha en el
  mundo (`apoyada`): dicha por su giro, con el brazo casi estirado, giraba a saltos (de 22° a 27° en un cuadro, seis veces).
  **La rodilla va de verdad encima del asiento**: su centro, a 6 cm de los listones (como en la silla del bloque 23), con el
  muslo echado adelante (la rodilla, 19 cm por delante de la cadera: el pie de apoyo no deja subir más la pelvis) y la
  espinilla tendida; con el muslo a plomo, como en el gemelo del gimnasio, quedaba a 1 cm, hundida en la madera. Sube en tres
  tiempos (el pie atrás, la rodilla arriba con la espinilla ya tendida, y la posa desde arriba): entrando por debajo, la pierna
  atravesaba el canto del asiento (6,7 cm). La mano apoya con los dedos hacia el respaldo: con los dedos hacia delante quedaba
  debajo del brazo de hierro del banco y lo atravesaba al ir a posarse (3,4). Y el banco va 8 cm más apartado: de pie junto a
  él, la rodilla se metía en el listón de delante. La mano que va al banco se dice en el mundo desde el tiempo de antes (`k1`):
  de suelta a dicha, la mezcla le ponía de golpe la orientación de llegada (34° en un cuadro).
- **Los codos pegados se miden** (`herramientas/aire_codo.js`: el aire entre el brazo y el costado, en el vídeo entero). «Pegados»
  es el codo hacia atrás, no hacia fuera: en el remo inclinado con bolsas, arriba queda pegado al costado, por detrás de la
  espalda (con el codo hacia fuera, a 12 cm); en el de la mochila, a 3,5 (18,8); en la flexión con mochila, a 1,7 (5,7), con el
  `polo` de la flexión de codos pegados.
- **El remo inclinado con mochila**: va atravesada, una palma en cada extremo (ACE: «laterally»), y con las manos. A 58° de tronco,
  como sus gemelos: abajo llega al arranque de las espinillas y arriba queda sobre los muslos y contra el vientre, a la altura
  del ombligo. Con el tronco más tendido bajaría más, pero arriba ya no cabría ahí (la cuenta está en su comentario). Sube por
  un punto de paso puesto en la recta entre abajo y arriba (los brazos van por arcos y, sin él, la mochila se metía 2,2 cm en
  los muslos), con los tiempos en proporción a lo que recorre cada trozo.
- **La media vuelta de los paseos** (`vuelta()`, en `77`; `Z_VUELTA`): el pie que se abre va 19 cm atrás (antes, 12) y el otro
  cae 6 cm por delante (antes, 1). Con las medidas de antes, al caer el segundo pie su punta quedaba encima de la zapatilla del
  primero, que sigue de través: la nota 156 lo apuntó como «llegan a tocarse (0,0 cm)», y es que los ejes de las dos
  zapatillas se cruzaban. Ahora quedan a 8,5 cm. Cambia en los siete paseos que la dan (los tres del granjero con mancuernas,
  los dos con garrafas y los dos con bolsas) y, con sus medidas, en el giro del remo en el banco.
- **Tres vídeos del bloque 24, con los codos como piden sus fichas**: la goblet y la búlgara con garrafa («los codos cerca de /
  pegados a las costillas»: iban abiertos hacia los lados, a 10,7 y 10,9 cm del costado; ahora van junto a él, algo por detrás
  de las manos: a 1,2 y 1,7) y la sentadilla con curl alterno («los codos pegados al cuerpo»: de pie, a 3,2 cm y no a 6,4, y el
  brazo que hace el curl, a 4,1 y no a 9,5; el que cuelga se abre a medio bajar, por una postura de paso, para que su botella
  pase por fuera del muslo: abajo sigue a 9,5).
- **Lo que la ficha no dice**, y sus fuentes tampoco (se han mirado una a una): con la mochila a la espalda, los brazos van como
  en el gemelo sin peso; la mochila abrazada va atravesada; en el hip thrust, sobre la cadera y cogida por sus extremos; en el
  curl, el peso muerto rumano y la elevación frontal, colgada de los puños por un costado; el cubo, en el suelo, y él de
  rodillas (la ficha solo nombra el cubo); la flexión, sobre las rodillas (lo primero que dice la ficha); en la subida al
  escalón baja primero el pie de atrás, como su gemelo; y los dos remos a una mano se hacen de un lado y después del otro.
- **Los ajustes finos** (`FINO`): elegidos solo para los 33 y los retocados, en un árbol aparte (`TG_SOLO=… tirones.js --elegir`), y
  añadidos a la tabla con `herramientas/fino_pon.py`. Se quedan con ajuste cinco: `sentadilla-banco-parque-mochila`,
  `sentadilla-mochila-espalda` y `peso-muerto-bolsa` (`p`), `elevacion-lateral-una-mano-bolsa` (`ph`) y `paseo-granjero` (`a`:
  antes no llevaba ninguno, y su media vuelta ha cambiado). `sentadilla-curl-alterno-botellas` pierde el suyo (`e`, la curva de
  empuje de antes): con la postura de paso ya no lo elige. Es el único que queda por encima de lo apuntado en la nota 156, y en
  las manos (t, de 3,2 a 10,7 cm/s; ta, de 25,6 a 29,2); el cuerpo va más suave (tc, de 2,8 a 1,9). Es el precio de abrir pronto
  el brazo que cuelga. Los nueve que se retocaron después, al medirlos contra los muebles (los cuatro remos apoyados, las tres
  subidas, la media sentadilla y los buenos días), se volvieron a pasar por `--elegir`: ninguno pide ajuste, y ninguno queda
  peor que lo apuntado (en el remo de la mesa, publicado, por eso se alargaron los tramos del cambio de mano).
- **Lo que ya estaba y se ha visto de paso, sin tocar**: de los 45 vídeos cuya ficha habla de llevar los codos pegados, junto o
  cerca (del cuerpo, de los costados, de las costillas), `aire_codo.js` da más de 5 cm de aire en algún momento en 17 de los de
  antes (en unos, solo al colocarse; en otros, en la repetición: los dos press declinados, el jalón supino, el press JM, el remo
  inclinado supino con botellas…): hay que mirarlos uno a uno contra su ficha. Y el freno de la mano (`herramientas/freno.js`)
  salta en vídeos de antes: `paseo-granjero` (al ponerse de pie con las mancuernas, 151° en cuatro cuadros, y al andar, 54°),
  `paseo-granjero-toalla` (11 veces, hasta 55°), `paseo-maleta` (18 veces, hasta 71°) y `remo-botella-apoyo-pared` (6 veces, hasta 38°).
  **Y contra los muebles** (`cuerpo_mueble.js` y `botella_cuerpo.js`, en los 72 vídeos que tienen silla, mesa, banco del parque,
  escalón, escalera o barandilla; las salidas enteras van en `auditoria/`). Quitando lo que es contacto debido (un pie apoyado da
  3,0, los 3 cm de su radio; sentado, el muslo da de 1,9 a 2,8), queda:
  - **el pie, en el canto de lo que pisa**, de 2,5 a 4,3 cm de verdad: las cuatro elevaciones de talones en el escalón (6,9 medido),
    las tres sentado, con el taco bajo las puntas (6,4), `impulso-alterno-escalon` (7,3), `impulso-una-pierna-escalon` (7,1) y, en
    las escaleras, `sprint-escaleras` (6,9), `subir-escaleras-de-dos-en-dos` (7,2), `salto-desde-primer-escalon` (6,0) y
    `subir-bajar-escaleras` (5,5). Menos de 1 cm en `bajada-escalon`, `estiramiento-aductores-escalon` y
    `estiramiento-gemelo-escalon`;
  - **sentado más hundido que los demás**: `elevacion-frontal-sentado-botellas` (el muslo, 5,0), `sentarse-levantarse-pie-adelantado`
    (4,9, al sentarse), `press-hombros-sentado-banco-parque-botellas` y `curl-sentado-botellas-banco-parque` (4,1);
  - **el brazo que pasa por el tablero** al sentarse a la mesa: el antebrazo, 2,7 cm (`curl-muneca-botella-mesa`,
    `desviacion-radial-cubital-botella-mesa`, `pronacion-supinacion-botella-mesa`) y 1,4 (`curl-muneca-inverso-lata-mesa`);
  - **la mano** que atraviesa el respaldo de la silla al cambiar de lado en `remo-botella-rodilla-en-silla` (3,2) y el asiento en
    `elevaciones-laterales-sentado-banco-parque` (3,5), donde además la botella pasa por el brazo de hierro del banco (4,7); y la
    botella que roza el asiento en `pajaros-sentado-banco-parque-botellas` (2,3);
  - **las escaleras**: el antebrazo y la mano en la barandilla de `subir-bajar-escaleras` (3,6 y 4,3, donde se agarra), y
    `cangrejo-bajando-escaleras`, que va sentado por los peldaños (la pierna, 6,0): los dos, por leer con calma;
  - y, **tumbado con la espalda alta en el banco** (los dos hip thrust del banco del parque, colocados como los cuatro del
    gimnasio), el tronco, que medido como una barra de 10 cm de radio entra en el canto del asiento (9,0 y 8,8), y el brazo (4,7 y
    4,1).

  El banco del gimnasio (111 vídeos) está medido y sin leer: ahí casi todo es contacto debido. Su salida va también en `auditoria/`.

### Lo que salió en la nota 169 (27 de diciembre de 2026)

Ningún vídeo nuevo (siguen siendo 859 de 958). Son **35 vídeos de antes** (`herramientas/escritas_distinto.js` da la lista; los demás
salen iguales cuadro a cuadro, `herramientas/videos_iguales.js`): los dos de la nota 165 que no habían quedado perfectos y los que la
medida contra los muebles encontraba metidos en uno. Jerome, al leer la 165: «Arréglalo que yo quiero perfecto».

- **El remo inclinado con mochila** (`72`): las manos van **clavadas** (`clavos: ['ti', 'td', 'mi', 'md']`), que entre dos posturas es
  ir por la recta, y sin postura de paso. Con la mochila cogida por sus extremos, el codo se dobla a su aire y la mano hacía un codo
  al subir (su camino torcía 18° de un cuadro al siguiente; ahora, 0,9°). Abajo los brazos cuelgan con 1 cm de holgura y el codo
  mirando atrás (`estirado(…, 'b', 1, CODO_ATRAS)`).
- **La sentadilla con curl alterno** (`78`): vuelve a un tramo por bajada y por subida (los tiempos de la nota 156). Los codos siguen
  pegados: de pie, `pel: altoCon(7)` y el brazo que cuelga a 9° (`brazoCurl(de, 16, 4, 9)`: a 8° la mano rozaba el pantalón y el
  Director la apartaba de golpe); abajo, el que cuelga se abre a 26°, que es lo que pide la rodilla. Sale mejor que lo publicado en
  todas las medidas (la muñeca, t de 3,2 a 2,7 cm/s; ta, de 25,6 a 5,1). **Un fallo de la nota 165 que se arregla aquí**: con la
  repetición partida en doce tramos, `esfuerzo: [2, 6]` (que cuenta tramos) caía en la pausa de abajo y en media bajada.
- **La medida contra los muebles estaba mal en dos cosas** (`herramientas/cuerpo_mueble.js`), y lo que decía la nota 165 con ella
  no vale tal cual:
  - **El pie** se contaba como una fila recta del talón a la punta. De puntillas, esa punta «recta» se metía en el suelo aunque la
    zapatilla dibujada se dobla por la bola: los «6,9 cm» de las elevaciones de talones eran eso. Ahora el pie se mide como se
    dibuja (dos filas pegadas a la suela, doblado por la bola, más la puntera): apoyado da 0,0 y sale lo que la suela se hunde de
    verdad (en esas elevaciones, de 0,5 a 1,0 cm; en el estiramiento del gemelo, 1,1).
  - **Los dedos del puño** se contaban estirados (8 cm más allá del agarre). A quien deja colgar los puños junto a la cadera,
    sentado en un banco ancho, le daba «la mano, 3,5 cm dentro del asiento»; y al que apoya el puño en el respaldo de la silla,
    «3,2». Ahora los dedos cuentan lo que estén estirados. `remo-botella-rodilla-en-silla` no tenía nada (0,6: la mano apoyada).
  - Y mide una cosa más: **la bolsa pequeña que cuelga del puño** (la lata dentro de la bolsa), contra los muebles.
- **El motor: dos cosas nuevas, que solo cambian los vídeos que las piden** (`60-director.js`; la auditoría comprueba que estén
  bien escritas):
  - **`enBola: ['ti', 'td']`: el pie clavado gira sobre su bola.** Un pie clavado iba de una postura a otra con el tobillo por la
    recta; cuando lo que cambia es el talón (de puntillas, o con el talón por debajo del escalón), el tobillo gira alrededor de la
    bola, y por la recta la bola se hunde a medio camino (hasta 1,1 cm con 24° de talón). Con `enBola`, si la bola del pie no se
    mueve de una postura a la otra (medio centímetro), el tobillo va por el arco; y la cadera lo acompaña lo que la pierna vaya de
    recta (con la rodilla doblada más de 40°, nada: la pierna lo absorbe). También en el fundido de un paso al siguiente.
  - **`sobreCanto: { c: [z, y], s, r }`: el cuerpo gira sobre un canto.** Para quien apoya la espalda en el canto de un banco
    (el hip thrust): `c`, el canto; `s`, a cuánto de la cadera, tronco arriba, apoya; `r`, lo que hay del eje del tronco a la
    espalda. Si las dos posturas del tramo tienen ese punto de la espalda en el canto, en medio también: la cadera va por donde
    haga falta (`Director.enCanto`). Por la recta, la espalda se metía 8 o 9 cm en el banco a media subida.
- **Las elevaciones de talones** (cuatro en el escalón, `70` y `77`; tres sentado con un taco bajo los pies, `77`) y **el
  estiramiento del gemelo en el escalón** (`7g`): `enBola`, y el canto del escalón (o del taco) a 1 cm de la bola del pie (estaba a
  3 o 4: con el talón bajo, la suela se metía en el canto). La suela queda a 0,1 cm o menos. En el estiramiento, los tramos del
  cambio de pie duran 0,35 s (0,3): con el pie 3 cm más atrás iban más deprisa.
- **Los seis hip thrust** (`70`, `79`: en el banco del gimnasio, con barra, con mancuernas y a una pierna; en el del parque, con
  garrafa y con mochila): `sobreCanto`, con la espalda apoyada a 36 cm de la cadera (`S_HT`) y a 10,1 de su eje (`R_HT`).
  **`R_HT` está medido en el dibujo**: con 10,1 el tronco toca el canto (0,0 cm en los seis); con 11,5, que es el semifondo de esa
  sección (`SECC`) sin contar que su centro va adelantado, la espalda se quedaba a 1,4 cm, sin tocarlo. `enBanco(y)` da la postura
  con la cadera a esa altura y la espalda en el canto. Arriba sube a 50,1 (`ARRIBA_HT`; antes, 49): es donde las rodillas, la
  cadera y los hombros quedan en línea con la espalda así apoyada. Los pies van 5 cm más cerca del banco (z = 55), para seguir bajo
  las rodillas. Antes de empujar hay una pausa corta donde el tramo anterior no acababa parado (con barra, 0,2 s; a una pierna,
  0,25, y otra de 0,15 al acabar la bajada, antes de posar el pie). A una pierna, el pie libre sube más (iba a meterse en el
  suelo). En el del banco sin peso, las manos esperan sueltas junto a la cadera (al suelo ya no llegan) y con el codo hacia fuera:
  con el codo atrás, al llevarlas a la cintura daba un rodeo de 11 cm por detrás. Con barra, los codos van hacia fuera y apenas
  hacia delante (pasan a 3,5 cm del canto), y **la barra rueda en dos gestos**, hasta las rodillas y hasta la cadera (t, de 77,4 a
  14,3 cm/s; ta, de 73,2 a 22,3). Con garrafa, esta descansa 0,7 cm más fuera (a media bajada entraba 0,5 en el vientre: se vio al
  volver a medir todas las botellas).
- **Cuatro sentados más hundidos que los demás**: `elevacion-frontal-sentado-botellas` y `sentarse-levantarse-pie-adelantado` (la
  silla, a 42; la cadera, a 52) y los dos que se apoyan en el respaldo del banco del parque (`press-hombros-sentado-…-botellas` y
  `curl-sentado-botellas-banco-parque`: el asiento, a 41; la cadera, a 52). El muslo entraba de 4,1 a 5,0 cm en el asiento;
  ahora, de 1,7 a 2,6, como los demás sentados (de 1,9 a 2,8). En `sentarse-levantarse-pie-adelantado`, además, **dos pausas de
  0,1 s despegado del asiento**: al empezar a levantarse el cuerpo pasaba de 0 a 57 cm/s en un cuadro («empuje» detrás de «suave»
  arranca lanzado: ver abajo, «Los empalmes lanzados»), y al sentarse «freno» llegaba lanzado. Sus tirones bajan de 56,6 a 9,9
  cm/s (t) y de 57,1 a 7,4 (ta).
- **Los cuatro de la mesa** (`juntoAMesa`, `77`): el codo, colgando, queda a la altura del tablero y a 2 cm de su canto, y abriendo
  el brazo sin más pasa por el canto mismo (está a 28 cm del hombro y el brazo mide 27). Ahora **levanta el brazo por delante** (el
  codo adelantado y pegado al costado, 11 cm por encima del tablero) **y después lo abre y lo apoya**: dos gestos, «suave» y
  «suave». El brazo queda a 0,6 cm del tablero (entraba 2,3, y el antebrazo, 2,7). **La media vuelta en el taburete arranca y
  frena**: un cuarto de vuelta «entra» y otro «sale» (antes, tres tramos de 60° a paso fijo: echaba a girar de golpe), y la cámara
  cambia de lado solo mientras gira (`dosLados` de `tl` a `tl2`). El último paso dura 0,3 s más. Los tirones de las secuencias
  bajan de 132,7 a 15,1 cm/s (t) y de 122,7 a 12,3 (ta).
- **La barandilla** (`subir-bajar-escaleras`, `7h`): la mano sigue al antebrazo, y el antebrazo iba casi a lo largo de la
  barandilla: el puño la cogía «de punta» y la muñeca quedaba dentro del tubo (el antebrazo, 3,6 cm al subir, en el codo de la
  barandilla, y 3,1 en toda la bajada). Ahora la mano se ladea 30° hacia ella (`lat`; con `conPuno`, que deja el puño en su sitio
  aunque no esté en la línea del antebrazo) y, al subir, el codo va recogido: 0,1 y 0,3. La mano da 4,3: es el agarre.
- **El banco del parque** (`50-material.js`): `sinBrazos: true` lo pinta con respaldo y sin los dos brazos de hierro. Lo llevan las
  **elevaciones laterales sentado** (`74`): los brazos van a 59 cm del centro y a 20 del asiento, y el brazo que sube en cruz pasa
  por ahí con la mano (la mano entraba 2,7 cm en el hierro, y la botella, 4,7). En los **pájaros sentado**, las manos esperan 4 cm
  más adelante (el culo de la botella entraba 2,3 en el listón de delante).
- **El cangrejo bajando escaleras** (`7h`): las manos y los pies, cerca del canto de su peldaño (la muñeca, a 11 cm; el tobillo, a
  13: la bola pisa el canto y la punta asoma, como se baja una escalera), y el cuerpo entero, esos 7 cm más adelante. Con el pie
  pegado a la contrahuella, la espinilla cruzaba el canto del peldaño de arriba (1,6 cm sentado; 6,0 la pierna que acaba de
  bajar, que además iba recta del todo). La cadera baja y avanza algo más al bajar cada pie, para que la rodilla quede doblada
  hacia arriba. La mano y el pie que van por el aire suben algo más (10 y 9 cm) y lo hacen en dos gestos (levanta, posa). Y al
  sentarse, las manos se levantan de los muslos antes de ir atrás. Queda solo la muñeca apoyada (0,8). Tirones: de 145,6 a 10,9.
- **Los pies en el canto de un peldaño**: `enBola` en siete (`subir-bajar-escaleras`, `sprint-escaleras`,
  `subir-escaleras-de-dos-en-dos`, `impulso-una-pierna-escalon`, `impulso-alterno-escalon`, `salto-desde-primer-escalon`,
  `bajada-escalon`): al empujar o al ceder sobre la bola, la suela entraba de 0,4 a 0,8 cm en el canto durante unos cuadros; queda
  en 0,2 o menos. En la bajada andando (`bajarAndando`), el pie que deja el último peldaño pasa 3 cm más alto. El **impulso
  alterno** no decía `clavos` (solo sus tramos): mientras esperaba, los pies se mecían con el cuerpo medio centímetro, y `enBola`
  no podía sujetar el fundido de entrada a la repetición; ahora los lleva (`clavos: T2`). Y el **estiramiento de aductores en el
  escalón** (`7g`): el pie sube y baja en dos gestos y 3 cm más alto (t, de 324,5 a 36,3).

- **La tabla `FINO` no cambia.** `tirones.js --elegir` con los 35 deja con el mismo ajuste a los cuatro que tenían uno
  (`elevacion-talones-sentado-mancuernas`, `a`; `hip-thrust-banco`, `hip-thrust-mancuernas` y `salto-desde-primer-escalon`, `p`) y
  sin ninguno a los demás. Ninguno queda peor que lo apuntado en ninguna medida.

Lo que enseña, para las siguientes:

- **Una esquina en una postura de paso se quita con dos gestos.** «entra» y «sale» seguidos por una postura de paso donde el
  camino tuerce (subir y bajar, ir atrás y apoyar) dan el mayor tirón del vídeo; «suave» y «suave» (levanta y, después, posa) lo
  dejan en nada, y se ve como lo haría una persona. Aquí: la mesa (132,7 → 15,1), el cangrejo (145,6 → 10,9) y los aductores
  (324,5 → 36,3). «suave» frena más seco que «sale»: si una pierna clavada llega a recta al acabar, darle una décima más.
- **Una medida tiene que medir lo que se dibuja.** La fila recta del pie y los dedos estirados del puño dieron cifras que no
  eran: antes de arreglar un vídeo por una medida, mirar de qué es la cifra (`--traza`, y la lámina).
- **Lo que comparte ayudante, se vuelve a medir entero.** Al mover los hip thrust, la garrafa de uno entró medio centímetro en el
  vientre: lo vio la pasada de todas las botellas, no la del vídeo.

Visto y sin tocar aquí (es lo siguiente; sus salidas, en `auditoria/medidas/`):

- **El banco del gimnasio** (`cuerpo_mueble.js --muebles banco`, 111 vídeos de los primeros bloques). Los cuatro hip thrust van
  arreglados aquí. Lo demás hay que leerlo uno a uno, porque lo debido (el muslo del sentado, el tronco del tumbado, el antebrazo
  apoyado) da de 0,4 a 2,9: los tumbados boca abajo o apoyados de pecho, con los muslos a los lados del banco (`pajaros-tumbado-banco`,
  `pajaro-tumbado-un-brazo`, `remo-pecho-apoyado-mancuernas`, `curl-arana-mancuernas`, `patada-triceps-banco-inclinado`); las tres
  búlgaras (la espinilla de atrás, 6,3); la rodilla apoyada del remo a una mano (6,2); los dos curl concentrados y el curl en el
  banco inclinado de pie (el antebrazo, de 3,6 a 7,2 al colocarse); `media-sentadilla-apoyo` (la mano, 5,6 de paso; un pie, 2,2 en
  la pata del banco); `elevacion-piernas-banco` (la mano que agarra el canto, 4,8); `crunch-declinado` (la espinilla, 8,5) y seis
  sentados algo más hundidos (de 3,3 a 4,0). **Dos de esos seis están entre los 35 de esta nota** (`elevacion-talones-sentado-barra`
  y `elevacion-talon-sentado-una-pierna`: aquí se les arregló el taco bajo los pies; en el banco siguen como estaban, 3,9 y 4,0).
  En el dibujo no se nota; la medida lo da.
- **El paso al andar por los peldaños** (`subirAndando`, `bajarAndando`, `zancadasArriba`): el pie tuerce a toda velocidad en cada
  postura de paso (en `subir-bajar-escaleras`, el tobillo cambia 325 cm/s en un cuadro). Ya era así; es de la cola del motor.
- **Los empalmes lanzados** (`herramientas/arranques_sin_parada.js`): `paradasDe` solo redondea la curva de un «empuje», un
  «lineal» o un «freno» detrás (o delante) de una pausa, al principio o al final de la lista, o en una media vuelta. Detrás de un
  tramo que acaba parado sin ser una pausa («suave», «muySuave», «sale», «empuje»), arrancan lanzados: de cero a su velocidad en un
  cuadro («empuje», a 2,4 veces la media del tramo). Y un «lineal» o un «freno» llegan lanzados a un «suave», un «muySuave» o un
  «entra». Hay **212 empalmes así en 85 coreografías** (166 arrancan lanzados; 46 llegan). Aquí se ha quitado en
  `sentarse-levantarse-pie-adelantado` y en dos hip thrust, con una pausa corta; lo que toca es que `paradasDe` lo cuente como
  parada, y eso cambia 85 vídeos: va con su `--elegir` y su auditoría, en una nota del motor.
- **Un tramo curvo** (pasar cerca de una postura sin parar en ella) quitaría la pausa de los dos gestos: pide tocar `clavar` (lo
  tenso se mide sobre la mezcla recta). No se ha hecho.
- **Los tirones, en el catálogo entero** (`tirones-apuntados.json`, «ahora»): 264 de los 859 vídeos tienen alguno de más de 100
  cm/s en las puntas o en codos y rodillas (366, de más de 50). Los mayores, tras `estiramiento-flexor-cadera-rodillas` (1.660;
  lo lleva la nota 170), son saltos, carreras y escaleras: una rodilla que sale de recta de golpe al caer
  (`impulso-una-pierna-escalon`, 1.499 cm/s; `subir-escaleras-de-dos-en-dos`, 892) y pisadas. Otros son esquinas en posturas de
  paso (el pie que cambia de sitio con «entra» y «sale») y empalmes lanzados. De los 35 de esta nota siguen por encima de 50 los
  siete de escaleras y saltos (`impulso-una-pierna-escalon`, `impulso-alterno-escalon`, `sprint-escaleras`,
  `subir-escaleras-de-dos-en-dos`, `subir-bajar-escaleras`, `salto-desde-primer-escalon`, `bajada-escalon`) y el cambio de pie o
  la colocación de cinco (`estiramiento-gemelo-escalon`, las dos elevaciones de talón a una pierna en el escalón,
  `elevacion-talones-sentado-barra` y `elevacion-talon-sentado-una-pierna`). Ninguno ha empeorado; no se han tocado aquí. En el
  impulso a una pierna se probó a caer con la rodilla algo doblada y con los tiempos de una caída libre: la rodilla y el cuerpo
  mejoran (tt, de 1.348 a 72; tc, de 165 a 89) y los pies empeoran (t, de 705 a 1.183). Un salto hay que rehacerlo entero (la
  postura de caída, los tiempos y el camino de pies y manos a la vez): es trabajo de la cola del motor.

## El material (`50-material.js`)

`barra` (con discos; `z: true`, la barra Z; `una: 'i'`, la lleva una mano por el centro; `almohadilla: true`, con un rulo de goma
de 40 cm en el centro: el hip thrust), `mancuernas` (una en cada mano, en
una sola, o una entre las dos; `reposo: { i: [x, y, z], d: […] }`, dónde esperan hasta que se cogen, y `ejeReposo`, a lo largo
de qué; con `lado: 'i', otra: 'd', reposo: {}`, mientras espera la lleva la otra mano: se la pasa; con `dos: true`, una sola
entre las dos manos: a lo largo de la mano izquierda, de `ejeDos` (en el marco del tórax) o, con `medio: true`, de la media de
las dos manos; `corre`, cuántos centímetros se corre a lo largo de su eje (las manos, bajo un disco); `une: true`, si las
manos se separan se queda con la de `lado`: la otra la suelta un momento y vuelve a cogerla; `extremo: true`, cogida por un extremo y
no por el asa: la mano, en garra sobre el disco de arriba, y la mancuerna a plomo bajo ella; `toalla: true`, una toalla en el asa: mientras
espera, monta abierta sobre el asa, y se enrolla cuando la mano que llega a ella se cierra), `kettlebell` (`cuelga: true`,
a plomo de su asa: en un curl), `banco`, `predicador` (el banco Scott), `soporte` (el de la barra), `barra_dominadas`,
`paralelas`, `escalon` (con `madera: true`, un cajón), `esterilla`, `pared`, `polea`, `landmine` (la barra T), `toalla` (algo blando: doblada o,
con `rollo: [largo, radio]`, enrollada: un rulo tumbado, con su contorno y una franja de color cerca de cada punta, porque sobre la arena
una toalla clara apenas se ve; doblada, con `franjas: true` lleva dos franjas de color, una cerca de cada canto, con `bajo: 'talones'`
va con los pies, deslizándose por el suelo: el curl de isquios deslizando los talones; y con `sigue: { postura: 'mi' | 'md' | 'ci' | 'cd' | 'ei' | 'ed' }`
(bloque 23) va, en los tramos que salen de esa postura, en una mano (tendida bajo el puño), sobre un costado (entre el codo y las costillas) o en una mano cogida
por su canto de delante: `sitio(E)` dice dónde está; el rulo sigue igual desde la nota 138, a lo largo del tronco en el costado, y con `franja: [margen, ancho]` se dice dónde van sus franjas), `toallas` (una toalla cogida a lo largo, que hace de correa), `banda` (la banda elástica: tiras y lazos), `poste` (un poste de hierro clavado en la arena: donde se ata la banda) y `maquina` (cualquier máquina, y el multipower: se dice por piezas).

- `esterilla`: `en: [x, z]`, `rumbo` y `med: [ancho, grueso, largo]` (62 × 1,6 × 180 si no se dice). Descansa en el suelo sea
  cual sea su grueso: **un cojín** es una esterilla de 48 × 5 × 30 bajo la rodilla.
- `pared`: `x` y `z` (por dónde pasa su cara), `normal` (hacia el lado libre), `ancho`, `alto` (215) y `grueso` (8: lo que se ve
  de su canto). Va siempre detrás de Jérôme. Con `tapa: true` (y la normal a lo largo de un eje) **tapa de verdad lo que queda
  detrás de su bulto**: el extremo de un muro visto de canto (`ancho: 18, grueso: 70, alto: 132`), junto al que se tumba con una
  pierna a cada lado.
  (Nota 81) `soloDeCara: true`: vista por detrás no se pinta ni su canto (la pared que queda entre Jérôme y la cámara).
- `banco`: `respaldo: 45` lo inclina; `85`, casi vertical (una silla); **negativo, declinado**. Con el respaldo
  levantado va con `rumbo: 180` (el respaldo sale hacia −Z, donde queda la cabeza de quien se tumba). `tapa: true`: el
  respaldo tapa de verdad lo que tiene detrás (para quien se pone de pie al otro lado, con un brazo por encima).
  `rodillos: [[z, y, sesgo], …]` (en el marco del banco) pone los rulos tapizados que sujetan los pies o las rodillas, cada uno a
  lo ancho y sobre su poste: el banco declinado (uno bajo las rodillas y otro ante los empeines) y el de hiperextensiones (un banco
  corto y alto, con el rodillo sobre los tobillos).
- `mancuernas`, con `lado: 'd'` y `cambia: { i: ['x', 'a2', …] }`: **pasa de una mano a la otra a la vista**. En los tramos que
  salen de esas posturas la lleva la otra mano; con las manos a menos de 11 cm va entre las dos y se va con la que la lleva según
  se separan. El cambio se hace en una postura con los dos puños juntos en el asa (`x`): así no da un salto.
- `barra` con `z: true`: corta (120) y con su W en el centro. Se agarra por las rampas de fuera (las manos a 45 cm:
  22,5 a cada lado) o por las de dentro (a 19: 9,5), con la muñeca a medio girar (`prono: -65`); las dos suben hacia lados
  contrarios, así que con el agarre estrecho la W queda al revés. El plano de la W lo dan las manos; mientras espera
  (`reposo`), `w` (hacia dónde sube el extremo de fuera de cada puño: `planoZ(postura)`, en `75-biceps.js`).
- `predicador`: el cojín (un prisma con su cara inclinada y su cara vertical) sobre su poste, el asiento y, con
  `ganchos: [y, z]`, los dos soportes donde espera la barra. `en` y `alto` son el canto de arriba del cojín, por el lado
  del pecho; con `rumbo: 180` se usa desde el otro lado (la araña). El cojín **tapa de verdad** (`taparConCaras`): lo que
  queda del lado de fuera de una cara que la cámara ve va por delante, y lo demás, por detrás.
- `polea`: `rumbo` gira la columna (`180`, detrás de Jérôme; `90` y `−90`, una a cada lado mirando al centro: el
  cruce de poleas); `a`, a qué va el cable (`'manos'`, `'i'`, `'d'`…; `'tobillo-i'` y `'tobillo-d'`, a un tobillo: con
  `tobillera: true` se ve la tobillera, una banda justo encima del tobillo, y el cable se engancha en el lado de ella que mira a la
  polea; y con `pasa: { manos: ['g'], 'tobillo-d': ['g2', 'a2', …] }` la tobillera **cambia de tobillo a la vista**: en los tramos
  que salen de esas posturas el cable va a donde diga la clave. En `manos` viaja entre los dos puños, así que en la postura de
  salida y en la de llegada tienen que estar uno a cada lado de la tobillera de ese tobillo, o daría un salto); `encuadre`, hasta qué altura cuenta para el encuadre (tumbado entre dos poleas, lo que importa está abajo).
  La **máquina de jalón** es la polea con `brazo` (cuánto sale de la columna el brazo de arriba: la polea va en su
  punta), `asiento: [a cuánto de la columna, alto]` y `rodillo: [a cuánto, alto]`. `agarre`: `'barra'`, `'cuerda'`,
  `'asa'` (a una mano), `'v'` (el triángulo) o `'barra_v'` (la barra en V de los tríceps: dos mangos que bajan del centro
  hacia fuera, por donde va cada mano). `reposo: [x, y, z]`: dónde cuelga el agarre mientras nadie lo ha cogido.
  La **máquina de remo sentado** es la polea baja con `apoyo: [a cuánto de la columna, alto, grados]` (la chapa
  inclinada donde van los pies) y un `banco` corto delante.
- `barra_dominadas`: `paralelos: 23` le pone dos agarres cortos que salen hacia delante (las palmas enfrentadas; el
  clavo `'mi@0:23'` va entonces a la mitad del agarre); `voladizo: 104` la convierte en una torre (los postes, detrás,
  y la barra colgando de dos brazos: de lado, nada se cruza por delante de quien cuelga en horizontal).
- `landmine`: la barra T. `pivote: [x, z]` (el anclaje), `a` (quién la lleva: `'manos'`, `'i'`, `'d'`), `asas`
  (`'v'`, dos agarres estrechos bajo la barra; `'ancha'`, un travesaño), `sobra` (cuánto sigue la barra más allá de
  las manos; ahí van los discos) o `dentro` (si se coge por la punta: a cuánto quedan los discos, hacia el anclaje),
  `reposo`. La mano va siempre a la misma distancia del anclaje: el agarre sube por un arco (`enArco`).
- `paralelas`: tienen `agarre` (`'mi@0:27'`, `'md@0:-27'`): la mano va a la barra de su lado.
- `soporte`: `z` y `alto` son donde descansa la barra: el agarre de la postura que la coge tiene que caer ahí. Con
  `haciaAtras: true` los ganchos miran hacia −Z: el soporte queda delante de quien saca la barra, que al retroceder se
  aleja de los postes.
- `toallas`: tiras de tela, cada una de un punto a una mano. `ancho` y `tiras: [{ de, a, cola, reposo, sobre, en }]`: `de`, de
  dónde sale (un punto del mundo: lo alto de una barra; `'pie-i'` o `'pie-d'`: pasa por la planta de ese pie, bajo la bola;
  `'mano-i'` o `'mano-d'`: tendida entre las dos manos); `a`, la mano que la coge (`'i'`, `'d'`); `cola`, lo que sobra pasada la
  mano; `reposo`, hasta dónde cuelga mientras nadie la ha cogido; `sobre`, un punto de aquello sobre lo que monta (su doblez
  se pinta por encima); `en: [posturas]`, solo se ve en los tramos que salen de una de esas posturas (así una toalla pasa
  de un pie al otro). Con `agarreY` (y `agarreZ`) tiene `agarre`: `'mi@1:22'` clava la mano a ella.

- `poste`: `{ en: [x, z], alto, r }`. Un tubo con su pie; no tiene agarre: la mano que se sujeta a él va con su postura.
- `barandilla` (nota 81): un pasamanos cromado sobre postes de hierro con su pie, y un larguero más fino abajo. `{ de: [x, z],
  a: [x, z] (por dónde va, en el suelo), alto (90), postes (2: en las puntas), bajo (46; 0, sin larguero), vuelo (8: lo que el
  pasamanos sobresale de los postes) }`. El pasamanos va en tramos cortos, cada uno a su fondo. `pasamanos()` da los dos
  extremos de su eje, para quien le ponga la mano.
- `banda`: `{ tiras: [...], lazos: [...], color }`. Una **tira** va de un punto a otro (`de`, `a`) pasando por los que se digan
  (`por`), y es más fina cuanto más se estira (`largo0`, lo que mide sin estirar). Un punto es: del mundo (`[x, y, z]`); una mano
  (`'mano-i'`, o `'manos'`, entre las dos); un pie que la pisa (`'pie-i'`, bajo el arco; `'bola-i'`, bajo la parte de delante: sale
  por el canto que mira al punto siguiente, o por el que se diga, `'pie-i:fuera'`; lo que va bajo la zapatilla se pinta detrás
  de ella); la planta de un pie en el aire (`'arco-i'`, `'planta-i'`, y sus cantos, `'canto-i:fuera'`, `'canto-i:dentro:planta'`,
  por donde la tira dobla hacia la planta: se pinta delante o detrás de la zapatilla según mire la suela); `'empeine-i'`; un punto
  pegado al cuerpo (`{ en: 'torax' | 'pelvis', a: [...] }`) o a una articulación (`{ de: 'i', p: 'rod', mas: [...] }`); o el
  enganche de un lazo (`'lazo:0'`, por el lado que mira al otro punto). Con `asas`, un mango en la mano; con `ve: [posturas]`,
  solo se ve en los tramos que salen de ellas (la banda que cambia de mano o de pie); con `rodea: { en, c, a, b, sentido,
  siempre }` no atraviesa el tronco: lo rodea por el lado que se diga. Un **lazo** es la banda rodeando algo: las dos piernas
  (`'muslos'`, `'pantorrillas'`, `'tobillos'`: la minibanda, con sus dos tramos entre ellas), un miembro (`'muslo-i'`,
  `'pantorrilla-i'`, `'tobillo-i'`, `'brazo-i'`, `'mano-i'`, `'pie-i'`; con `a`, a cuántos cm de la articulación) o un punto del
  mundo con su `eje` y su radio (el poste, la barra). No tiene agarre: las manos van con su postura y la banda las sigue.

- `maquina`: `{ fijo: [pieza, …], mec: [mecanismo, …], agarres: { i, d }, encuadre, reposo }`. Se dice por piezas, en centímetros:
  `['tubo', A, B, radio, color]`, `['rulo', A, B, radio]` (un rodillo tapizado), `['asa', A, B]`, `['cojin', centro, [ancho, grueso,
  largo], a lo largo de qué va, hacia dónde mira]`, `['placa', …]` (lo mismo, de chapa), `['disco', centro, eje, radio]` y `['pila',
  [x, y, z], alto, { mec, gana }]` (la torre de placas: las de arriba suben con el mecanismo). Un **mecanismo** es lo que se mueve, con
  sus piezas: `gira: [punto del eje, dirección]` (una palanca), `corre: dirección` (un carro: la plataforma de la prensa, el respaldo de
  la hack, la barra del multipower) o `lleva: true` (va con un punto del cuerpo sin girar: el cinturón); `sigue`, el punto del cuerpo
  con el que va (`'manos'`, `'mano-i'`, `'tobillos'`, `'bolas'`, `'rodillas'`, `'hombros'`, `'codo-i'`, `{ en: 'torax', a }`…; con `max`,
  de un par manda el que más empuja); `ref`, dónde está ese punto con la máquina en reposo; `lim`, hasta dónde llega (grados o cm);
  `quieto`, dónde espera mientras nadie la ha cogido (las posturas de `reposo` de la coreografía, con `reposo: true` en la máquina); y
  sus asas: `agarres: { i, d }` (`'mi@0:1'`, `'md@0:-1'`) o `barra: [centro, eje]` (un agarre corrido: `'mi@0:22'`, a 22 cm del centro).
  El material se coloca antes de clavar las manos: la palanca gira hasta donde iba la mano y la mano se clava a su asa.

El material sabe **de qué postura sale** lo que Jérôme está haciendo (`ctx.de`, que le da `60-director.js`): con eso las
`toallas` saben en qué pie van y la `banda`, qué tiras y qué lazos se ven (`ve`). Y `ctx.reposo` / `ctx.enLista([...])`, si lo que espera sigue esperando.
Desde el bloque 15, también **a qué postura va** (`ctx.a`) y **por dónde anda el tramo** (`ctx.u`, de 0 a 1; 1 en una postura
mantenida): con eso vuela el balón.

**De qué se dibuja.** El material, como todo lo demás, solo con `path`, `circle`, `ellipse` y `rect` (en grupos `g`,
con sus degradados y sus recortes): es lo que `src/85-lienzo.js` sabe copiar al canvas con Samsung Internet. Un
`line`, un `polygon`, un `text`, un `use`, un `pattern`, una máscara o un filtro, en ese navegador no se verían, y en
Chromium nadie lo notaría: `auditar_entrenador.js` lo mira en cada vídeo y se pone en rojo. (Un dibujo que se repite, como
los granos del cubo de arroz, se hace con un trazado que lleva todas sus piezas: bloque 25.)

El material del bloque 15:

- `fitball`: `{ radio (30), en: [x, z] }`, quieto; o `sigue: { … }`, rodando con lo que lleva encima: `que: 'pierna'` (va donde lo
  pisan o descansan en él las piernas: llega desde más allá de los pies —`desde: 1`, los pies hacia +z; `−1`, hacia −z— hasta tocar
  la zapatilla o la pierna, y el muslo con `muslo: true`), `que` + `mapa: [[z del punto, z del centro], …]` (a su paso) o `que` +
  `dz` (debajo de ese punto del cuerpo).
- `disco`: `{ radio, grosor, color, doble, a: 'manos' | 'i' | 'd' | 'torax' | 'pelvis', punto, eje, ejeMundo, corre, cinturon }`.
- `balon_medicinal`: `{ radio, en: [x, z] }` (quieto en el suelo), o entre las dos manos (con `reposo: [x, z]` espera en el suelo hasta que lo cogen, mientras dure el `reposo` de la coreografía o su `reposoEn: [posturas]`, como las mancuernas: bloque 19); `suelta: [{ de, a, en, u, va, vuelve }]`,
  un lanzamiento.
- `suspension`: `{ ancla: [x, y, z], cuello, a: 'manos' | 'i' | 'd' | 'pies' }`: el mosquetón, el cuello, los dos ramales y las
  asas (en los pies, los estribos). Cuelga de una `barra_dominadas` puesta de pórtico.
- `anillas`: `{ alto, sep, z }`: cada aro, en su puño, y su cinta hasta su anclaje.
- `rueda`: `{ radio }`: entre los dos puños, con su eje de mango.

El material del bloque 18:

- `pista`: el suelo que pasa bajo quien corre sin moverse del sitio. `{ av: { postura: [cm, s] } (lo andado y el tiempo en
  cada postura: lo da la carrera), ciclo: [cm, s] (lo que mide una vuelta de la repetición), huellas: [[s, cm, x, ángulo], …]
  (cada huella aparece cuando se pisa; las de las vueltas anteriores, siempre), rayas: [{ en, ancho, largo }], marcas: n |
  [[cm, x, radio, 'piedra' | 'raiz'], …] (piedrecillas, que se repiten cada `periodo`), cuesta (grados: una rampa cuesta abajo,
  con `alto`), cajas: [[cm, x, largo, ancho, alto], …] (unos obstáculos que pasan con el suelo y tapan lo que les queda
  detrás), sillas: [[cm, x, rumbo], …] (bloque 21: unas sillas que pasan con el suelo, una por vuelta; lejos por detrás se
  desvanecen, que si no se verían flotando sobre el mar del fondo) }`. No guarda nada de un cuadro a otro: dónde está el suelo
  sale de entre qué dos posturas va. Sin `av` se queda quieta: vale para pintar una raya en la arena (el cangrejo).
  (Nota 81) `baranda: { x, alto, cada, bajo, de, a }`: una barandilla a lo largo del camino, a ese lado (x); el pasamanos no pasa
  y los postes sí, con el suelo, uno cada `cada` cm (150). Y vale también para lo que anda con las manos (el gateo).
- `silla` (bloque 21): una silla de casa, de madera (el asiento, dos listones de respaldo y cuatro patas). `{ en: [x, z],
  rumbo (hacia dónde mira el asiento), alto (45: el del asiento), ancho (40), fondo (40), respaldo (88: hasta dónde llega) }`.
  Es el apoyo «por si hace falta» de los equilibrios y de los paseos de pantorrilla: va a su lado, a mano, y no la toca.
  Con `sinRespaldo: true` (bloque 22) es un taburete («una silla sin respaldo»): las cuatro patas llegan solo al asiento. Para
  sentarse en ella va con `sesgo: -20` (detrás de quien se sienta).
- `botellas` (bloque 22): el peso que hay en casa. `forma`: `'botella'` (de litro: 25 cm de alto y 7,6 de ancho), `'pequena'` (de
  medio litro), `'lata'` (de conserva), `'garrafa'` (de cinco litros, con su cinta de asa) o `'garrafita'` («una garrafa pequeña»,
  de dos litros). Cada una es un **cuerpo torneado** (`Torneado`: tramos a lo largo de su eje, cada uno con el radio de sus dos
  puntas y su color, pintados del más lejano al más cercano en un solo grupo: de cada uno, la tapa de detrás, el costado y la de
  delante). La botella y la lata van en el puño como una mancuerna, a lo largo de su eje y **con el tapón del lado del pulgar**
  (`alReves: true`, del lado del meñique), cogidas por debajo de la etiqueta; se pintan en tres trozos (lo que queda por debajo
  del puño, lo que va dentro y lo que asoma), cada uno con su fondo, para que el puño tape lo que agarra y no lo que asoma hacia
  la cámara. **La garrafa cuelga de su asa, a plomo; y si así se metiera en su antebrazo (la mano por encima del codo), se aparta
  de él lo justo para quedar apoyada** (`cuelgaDe`: mide el antebrazo, con su grueso, contra el perfil de la garrafa).
  `lado: 'i' | 'd'`, una sola (si no, una en cada mano); `cambia: { d: [posturas] }`, pasa de una mano a otra a la vista (como en
  `mancuernas`: **en la lista tienen que estar todas las posturas de las que sale un tramo con la otra mano, también las de
  paso**; si falta una, en ese tramo vuelve a la primera mano de golpe); `dos: true`, una sola entre las dos manos (a lo largo
  de los pulgares, o de `ejeDos`); con `entrePalmas: true`, atravesada, con una palma en su fondo y otra en su tapón; con
  `tumbada: true`, la garrafa tumbada sobre las dos palmas; con `entreManos: true` (bloque 23), la garrafa de pie entre las dos
  palmas, una a cada lado de su cuerpo (el press sobre la cabeza a dos manos); `bolsa: true`, dentro de una bolsa que cuelga del puño (la bolsa mira
  siempre a la cámara); `reposo: { i: [x, y, z], d }`, dónde espera su base, de pie (o tumbada a lo largo de `ejeReposo`, bloque 23:
  el punto es entonces el centro de su fondo, a su radio del suelo).
- `mesa` (bloque 22): una mesa de casa, de madera. `{ en: [x, z] (el centro del tablero), rumbo, alto (73), ancho (90, a lo largo
  de x), fondo (46) }`. El tablero lleva su fondo en lo más lejano de él (lo que descansa encima se pinta después) y **las patas
  y el faldón van siempre antes que él** (la cámara mira desde arriba: si no, el faldón se veía a través del tablero).
- `banco_parque` (bloque 22): listones de madera sobre dos pies de hierro. `{ en: [x, z] (el centro del asiento), rumbo, largo
  (150), alto (44), fondo (40), respaldo: true, sinBrazos: true }`. Con respaldo lleva dos brazos de hierro (a 59 cm del centro y a
  20 del asiento); `sinBrazos` los quita (nota 169: quien, sentado en medio, sube los brazos en cruz pasa la mano por ahí).
  Quien se sienta mira a +Z. El asiento va detrás de quien se sienta; **el
  respaldo y los pies, con su fondo de verdad**: visto desde detrás, el respaldo tapa. `sentadoEnParque(apoyado, inc)` y
  `bancoParque(apoyado)` (`70-coreografias.js`) sientan a Jérôme en él, con la espalda en el respaldo o sin tocarlo. Sin
  respaldo es el banco ante el que se arrodilla (los antebrazos lo cruzan).
- `escalera`: unos peldaños macizos, el último más hondo (el rellano). `{ en: [x, z] (su pie: por donde empieza el primer
  peldaño), sentido (1: sube hacia +z; −1, hacia −z), n (cuántos, con el rellano), huella (28), contra (17), ancho (110),
  rellano (80), baranda (−1 | 1: a qué lado, en x), altoBaranda (86, por encima de la línea de los cantos), madera }`. Cada
  peldaño tapa lo que le queda detrás, como el escalón: `tapa` es aquí una lista (`40-escenario.js`). El pie plantado en un
  peldaño lleva su `alto`.
- `mochila` (bloque 25): 38 cm de alto, 28 de ancho y 14 de fondo, con su bolsillo, su asa y, puesta, sus dos correas. `{ a:
  'espalda' | 'pecho' | 'pelvis' | 'muslos' (`donde`: a cuánto de la cadera, de 0 a 1) | 'manos', agarre: 'lados' (entre las dos
  palmas, por sus extremos: de plano, como una bandeja; con `conLasManos: true`, su ancho va a lo largo de los dedos) | 'costado'
  (cuelga a plomo de los dos puños; con `lado: 'i' | 'd'`, de ese puño solo, como una maleta, y con `cambia: { i: [posturas] }`
  pasa de una mano a otra al juntarse las dos), cuelga (de los puños a ese costado: 2,5), en: [x, y, z] (lo que se corre, en su
  base) }`. `marcoMochila(E, o, lleva)` da dónde queda (para poner las manos en ella) y `bultos(E)`, sus puntos (para medirla).
- `bolsas` (bloque 25): una bolsa de la compra en cada mano, o en una (`lado`), o una entre las dos (`dos: true`): cuelga a
  plomo del puño, con su ancho (26 cm) a lo largo de él, y se trasluce lo que lleva (`dentro: ['botella', 'lata'…]`). `cambia`,
  como la mochila; `reposo: { i | d: [x, z] }`, dónde espera de pie en el suelo en las posturas que la coreografía diga en
  `reposo`, y `rumboReposo`, hacia dónde mira su ancho mientras espera.
- `cubo` (bloque 25): un cubo que se trasluce, con arroz dentro. `{ en: [x, z], arroz (hasta dónde llega: 19 cm), cae: { i | d:
  [posturas] } }`: mientras esa mano está quieta en una de esas posturas, de ella cae un hilo de arroz. Se pinta en dos capas,
  una por detrás de la mano y otra por delante. `medidas()` da su boca, su fondo y su alto. Los granos son un dibujo que se
  repite (cinco cada 11 × 9, anclado al pie del cubo), pero no un `<pattern>`: la cara de arriba y el velo de delante llevan
  cada uno un trazado con los granos que caben enteros dentro, y solo se rehace cuando la cámara se mueve.

## Cómo se hace una

1. Leer los pasos de la ficha en castellano. Contarlos.
2. Escribir las posturas clave y probarlas en la hoja de contacto, desde las dos vistas:
   `python3 tools/entrenador/pruebas/foto.py "file://$PWD/tools/entrenador/pruebas/hoja.html?id=<id>&medio=0" salida.png 1200 800 700`
   Y **elegir la vista mirándola**, con los músculos encendidos: `pruebas/vistas.html?id=<id>&filas=vistas` (sus dos vistas,
   cinco momentos de la repetición) o `pruebas/vistas.html?id=<id>&rumbos=20,45,70,110&ts=0,1.5&picado=26` (candidatas).
   La primera vista tiene que enseñar lo que el ejercicio trabaja: que la mano o el antebrazo no tapen el hombro y el
   pecho (en el press de banca, de pies a cabeza y desde arriba, no de lado).
   Los números, medidos y no a ojo: `node tools/entrenador/pruebas/mide.js <id> a,b agarre,codo,palma` dice dónde quedan
   los puños, la barbilla o el pecho de cada postura, cuánto se dobla el codo y hacia dónde mira la palma.
   Los rótulos de los músculos tapan la esquina de abajo a la izquierda del vídeo: lo que pasa a ras de suelo (una
   barra que sube desde el suelo, unas mancuernas) tiene que quedar a la derecha (un rumbo negativo: mira hacia la
   derecha de la pantalla). Y la cabeza, lejos de la esquina de arriba a la izquierda, donde va «Paso 1 de 4» (`zoom`).
   En un pino, lo que importa (la cabeza y las manos) está abajo y en el centro: `corre: [50, 0]` lo aparta de los rótulos.
   Jérôme tiene que caber entero en el cuadro en las dos vistas, a 4 px o más del borde (de los 400 del dibujo): la
   auditoría lo mide y dice cuáles se arriman más. Si uno toca el borde, `zoom: 0.92` (o menos) en su coreografía.
3. Verla en el reproductor de verdad, paso a paso, **con el texto de cada paso al lado**:
   `python3 tools/entrenador/pruebas/repaso.py carpeta "id1,id2,…"` (una hoja por ejercicio: una fila por paso, y la
   vista de «Girar»). Y un tramo, instante a instante y desde donde haga falta: `pruebas/vistas.html?id=<id>&rumbos=90,20&ts=0,0.5,1`
   (segundos de la repetición) o `…&paso=2&ts=0.3,0.6,0.9` (segundos de la secuencia de ese paso). Para un momento concreto: `python3 tools/entrenador/pruebas/tira.py salida.png <id> "p1+2,p2+1.5,p3+2,c+2"`
   (o varios de golpe, dos fotogramas por paso: `pruebas/flujo.py salida.png "id1,id2,…"`).
4. **El camino de una postura a otra**: `TODO=1 node tools/entrenador/pruebas/camino.js <id>` dice en qué tramos una
   zapatilla baja del suelo. Un pie clavado va en línea recta de un tobillo al otro: si entre tanto gira (de plano a de
   puntillas, o media vuelta sobre el sitio), corta por debajo del suelo; y un pie suelto que cruza con la punta caída, lo
   roza. Se arregla con una postura intermedia: el pie a medio rodar sobre la punta (`enPunta(x, 28)`), o en el aire y ya
   mirando de lado (la media vuelta de los paseos). La auditoría mira las posturas clave, no lo que pasa entre ellas.
5. **Lo que se toca, medido.** Una mano en la pared, en el muslo o en el suelo se coloca con su medida, no a ojo: la pared va
   donde llegan las yemas (de perfil exacto, `pruebas/vistas.html?id=<id>&rumbos=90&picado=0&pos=a`, se ve si la mano se queda
   en el aire delante de ella); la mano que descansa en un muslo va sobre su cara de arriba (`manoEnMuslo`); y las yemas, en el
   suelo y no por debajo. Desde las dos vistas del vídeo un hueco de 7 cm puede no verse; de perfil, sí. Y contra una pared,
   también las rodillas: con el pecho hacia ella se doblan hacia la pared, y junto a ella no caben (el centro de la rodilla
   tiene que quedar a 7 cm o más, que es lo que mide con su rótula). En el pino contra la pared el cuerpo se dobla por la
   cadera, que se aleja de la pared, y las rodillas se abren un poco hacia fuera.
   **Y se comprueba**: `node tools/entrenador/pruebas/contactos.js <id>` da, de ese ejercicio, lo más hundido de cada
   cosa en el suelo y en cada pared, a cuánto queda de su superficie la mano que se apoya, y lo que una mano se mete en un
   muslo (en cada tramo, en cada postura mantenida y en el vídeo cuadro a cuadro, con Jérôme respirando). Sin argumentos,
   las repasa todas y dice cuáles se salen de los límites (`LIMITES`, en ese fichero): una zapatilla o una mano, 1 cm en el
   suelo o en una pared; la mano apoyada, a menos de 1 cm; una mano en un muslo, 1 cm quieta y 2 de paso. La auditoría lo
   pasa entero (sección 1).
6. `python3 tools/entrenador/construir.py` y `node tools/auditar_entrenador.js 8766`.

Para grabar un MP4 (1080 × 1920, 30 cuadros por segundo): `python3 tools/entrenador/pruebas/graba.py salida.mp4 <id> [idioma] [--lento]`
(`--lento`: a cámara lenta, con «½×»).

## Lo que salta, lo que se dobla y lo que gira de golpe (22 de noviembre de 2026)

Las medidas de antes miraban dónde está cada cosa en un instante (una mano en el suelo, la cabeza y una barra). Ninguna miraba
cómo se llega de un cuadro al siguiente, y el vídeo se ve seguido. Mirándolo entero, cuadro a cuadro y con la vida puesta
(`pruebas/contactos.js`, `video()`), salió lo que no se ve en ninguna postura: rodillas que doblaban hacia atrás un instante
(33 vídeos), rodillas y codos que cambiaban de lado de un cuadro al siguiente (30), manos que daban media vuelta de golpe (83),
piernas y brazos rectos y clavados que se doblaban de paso (66) y tramos que no enlazaban con el siguiente (8).

**En el motor** (vale para todos los vídeos, los que hay y los que vengan):

- **Lo tenso** (`60-director.js`, `clavar`). La pierna o el brazo que van clavados y casi rectos en las dos posturas de un tramo
  siguen casi rectos por el camino: la cadera se aparta lo justo (hasta 8 cm) para que el miembro no tenga que doblarse. Se
  mide en la mezcla limpia de las dos posturas (sin la vida), así que en las dos puntas no cambia nada. Antes había que
  pedirlo en cada coreografía (`tensos`); ahora es lo normal para lo clavado a su sitio, a un punto dicho o a un agarre que
  no se mueve (`agarreFijo`: la barra de dominadas, las paralelas). `tensos: false` lo quita; `tensos: [...]` lo fuerza.
- **La rodilla, hacia delante** (`10-esqueleto.js`, `clavar` y `frenteDePierna`). Al volver a resolver una pierna clavada y casi
  recta, la pista de hacia dónde dobla la rodilla podía caer detrás de la línea de la pierna, y la rodilla doblaba al revés
  un cuadro o dos. Ahora, si la pierna está casi recta, la pista se refleja hacia el frente de la pierna.
- **La mano no gira de golpe** (`60-director.js`, `sinGolpe`). Hacia dónde mira la palma sale de la bisagra del codo, del prono
  y de lo que la postura diga en el mundo, y hay instantes en que eso cambia de un cuadro al siguiente. En lo que se ve, la
  mano gira sobre su antebrazo como mucho 600° por segundo (20° por cuadro). Las manos quietas no cambian ni un grado.

**En los datos** (lo que el motor no puede adivinar; al hacer una coreografía, mírese):

- **La palma dicha tiene que decir de qué lado de la barra queda la mano en todo el camino.** Con `barra` y `palma`, la palma
  sale perpendicular a la barra y al antebrazo, y `palma` solo elige cuál de las dos caras. Si en algún momento del tramo la
  palma dicha queda de canto (ni de un lado ni del otro), la mano da media vuelta. Remedios: una `palma` con algo de la otra
  dirección (la dominada con toallas: hacia dentro *y* algo hacia delante), el sentido de `barra` elegido para que la palma
  quede del mismo lado en las dos posturas (la elevación lateral en polea, el press Arnold), o decir cada mano con su barra
  (`mi`, `md`: dicha una vez para las dos, la derecha la lleva reflejada). `node tools/entrenador/pruebas/rama.js <id> <de> <a>`
  sigue la cara que continúa sin soltar y dice dónde la palma dicha deja de mandar.
- **Lo que gira media vuelta, que lo diga una postura de en medio** (el press Arnold): de «hacia él» a «hacia delante» de un
  tirón, la palma pasa por no mirar a ningún sitio.
- **Un brazo que se estira del todo hacia donde no llega no dice hacia dónde mira la mano** (el giro ruso): el objetivo, a
  donde llegue con el codo aún algo doblado.
- **La mano que va de colgar a apoyarse de plano en algo más alto (o al revés) pasa por una postura con la mano aún suelta**
  (el estiramiento de cuádriceps en la pared): de los dedos hacia abajo a los dedos hacia arriba, de un tirón, se dan la vuelta.
- **Las posturas de en medio no pueden tener una mano dentro de un muslo** (el flexor de la cadera, de rodillas): se la aparta
  hacia un lado al llegar y hacia otro al salir, y salta.
- **Lo que se coge del suelo a los lados**: `aCoger(base, g, polo, k)` da la postura a medio agacharse, con las manos ya por
  fuera de los muslos (los paseos del granjero). Y la postura nueva tiene que entrar en `reposo`, o lo que espera en el
  suelo salta a las manos antes de tiempo (no lo mide nadie: se ve).
- **La repetición que sale de una pausa empieza por la pausa** si lo primero que hace es pasar una mano por encima de un muslo
  (el giro ruso): al llegar a ella desde el paso anterior, el Director mezcla un instante lo que hacía con lo que toca.
- **Colgado de una barra, la cabeza no queda justo debajo**: con los brazos estirados, las púas del tupé llegan a su altura.
  `miraBarra(P, dz, cab)` (70-coreografias.js) lo cuelga unos centímetros por detrás, con los brazos igual de estirados, y
  mirando a la barra.
- **Rodar por el suelo, a paso constante**: lo que tarda en arrancar y en frenar (`entra`, `sale`) tiene que dejar la misma
  velocidad que los tramos de en medio (`lineal`), o los pies, que van un instante detrás de la cadera, dan un salto.

**Las medidas y sus límites** (`LIMITES`, en `contactos.js`; la auditoría las pasa todas):

| Medida | Qué | Límite |
|---|---|---|
| `rodilla-reves`, `rodilla-reves-vida` | lo que la rodilla cae por detrás de la línea de su pierna | 1 cm |
| `lado` | lo que una rodilla o un codo saltan al cambiar de lado de un cuadro al siguiente, de más sobre lo que viaja su miembro | 1,5 cm |
| `pico` | un punto que en un cuadro se mueve más de dos veces y media lo que en el de antes y en el de después, y 2 cm | ninguno |
| `mano-gira` | lo que gira la mano, en lo que se ve, de un cuadro al siguiente | 21° |
| `mano-gira-rep` | dentro de la repetición, lo que el Director tiene que frenar la mano | 45° |
| `dobla-clavado` | lo que se dobla de paso un miembro clavado que va recto en las dos puntas | 6° |
| `dobla-rep-viaja`, `dobla-rep-libre` | lo mismo en la repetición, clavado que viaja (un paso) y libre | 20° y 30° |
| `dobla-rep` | en la repetición, lo que cualquier rodilla o codo se doblan de paso de más sobre sus dos puntas | 45° |
| `enlace` | lo que se aparta el final de un tramo del principio del siguiente (o de la postura en la que se queda) | 1,5 cm |
| `cabeza-barra`, `cabeza-barra-vida` | lo que una barra, un tubo o un cable se meten en la cabeza (antes, 2,5 y 3,5) | 1,5 cm |
| `antebrazo-pasa` (bloque 21) | las veces que, con los dos antebrazos cruzados en X, uno pasa al otro lado del otro de un cuadro al siguiente | ninguna |
| `antebrazos-dentro` (bloque 21) | cruzados en X, lo que un antebrazo se mete en el otro (los ejes de los dos y el radio de la sección que se dibuja: `anteEnAnte`, en `20-figura.js`) | 2,5 cm |

## Un gesto con esquina se da muestreado: los tirones de la auditoría V13 (nota 173, 27 de diciembre de 2026)

La auditoría V13 de los vídeos localizó en pantalla ocho tirones (el vídeo entero en el reproductor, a 60 cuadros por segundo: lo
que cambia la velocidad de un punto de un cuadro al siguiente). El mayor lo arregló la nota 170. Estos son los otros siete, con
lo que eran. Las cifras «en pantalla» son las de `tirones_pantalla.js` (va con la nota), en cm/s; las de «dentro», las de
`pruebas/tirones.js`, la mayor de la repetición y las secuencias (`t`, lo más que cambia la velocidad de una mano, un pie o la
cabeza; `ta`, la de un codo o una rodilla; `tt`, junto al tope de un miembro clavado). Todas las medidas de dentro están en
`pruebas/tirones-apuntados.json`: ninguna de las 859 coreografías queda peor que antes en ninguna, y siete quedan mejor.

| Vídeo | Qué era | Qué se ha hecho | En pantalla | Dentro (`t` · `ta` · `tt`) |
|---|---|---|---|---|
| `impulso-una-pierna-escalon` (424) | El salto iba de postura en postura con «sale» y «entra»: en cada empalme, dos velocidades (la rodilla, 19 cm en un cuadro al aterrizar) | El salto entero con una sola velocidad en cada empalme: las posturas de paso se calculan de las de los extremos y los tiempos se reparten como los recorridos. Aterriza primero el pie del escalón y el de abajo se posa cuando la cadera para | 1.499 → 142 | 705 · 1.499 · 1.348 → 160 · 168 · 0 |
| `subir-escaleras-de-dos-en-dos` (783) | La zancada era la del sprint con el doble de peldaño: al pasar del vuelo a la caída, la rodilla cambiaba de rumbo de golpe (5 y 8 cm en dos cuadros seguidos, casi en sentidos opuestos) | Zancada propia (`zancadasDeDos`), muestreada: la cadera hace el vuelo de un cuerpo que salta y el pie va por una curva. El sprint (`zancadasArriba`) no se toca | 746 → 267 en los escalones | 316 · 892 · 789 → 235 · 395 · 0 |
| `flexion-en-t-ocho-tiempos` (369) | Los pies salían atrás por una postura de paso con esquina, llegaban a toda velocidad y paraban en seco (la rodilla, 7,5 cm en un cuadro y nada en el siguiente) | El lanzamiento de piernas y la recogida, en diez posturas seguidas que arrancan y llegan sin golpe. Con `sobreManos` y `columnaSinDemora`: sin ellas el tronco, con su demora, dejaba los hombros hasta 4 cm fuera del alcance de las manos | 448 → 118 | 352 · 669 · 705 → 77 · 164 · 166 |
| `muscle-up` (461) | Las dos dominadas explosivas y el paso por encima de la barra iban con «sale»: arrancaban a toda velocidad desde colgado | «empuje», y una espera de 0,2 s antes de la primera para que arranque de parado | 486 → 89 | 214 · 485 · 418 → 30 · 90 · 79 |
| `gusano` (413) | Cada paso de mano o de pie era un solo tramo: el pie iba derecho de un sitio al otro y la rodilla, casi recta, se doblaba y se estiraba de golpe (6,5 cm en un cuadro y 0,7 en el siguiente) | Cada paso, en seis posturas, con lo que se aparta la rodilla (o el codo) repartido a lo largo del paso y la mano o el pie que avanza, sueltos | 356 → 129 en los pasos | 170 · 356 · 390 → 170 · 175 · 50 |
| `subida-banco-parque-garrafas` (779) y su gemelo `subida-banco-parque-mochila` | Cinco esquinas: el pie que sube y el que baja, ante el canto (257 y 261); el pie de atrás, dos veces (126 y 122); y el empuje, que arrancaba lanzado (la rodilla de atrás, 222) | `subidaBancoLisa` (`78-cuadriceps.js`): la subida entera como cuatro gestos seguidos, muestreados. El pie tarda 1,2 s en subir y 1,1 en bajar (0,9 y 0,95): la ficha dice «suba despacio un pie al asiento». En el de la mochila, los brazos 3° más abiertos (la mano rozaba el muslo) | 261 → 47 | 261 · 222 · 165 → 52 · 47 · 39 |
| `plancha-alta-rotacion` (528) | 59 cm/s: la rodilla, al pasar por la postura de en medio. No destaca (de las 859, 261 tienen dentro más de 100) | Nada. El salto de la mano al soltarla y al posarla es el de «clavar y soltar no sale gratis» (nota 160): del motor | 59 | sin cambio |

**Lo que queda en esos mismos vídeos, que ya estaba y no se ha tocado:** en el del escalón, el cambio de pie andando (142); en
el de las escaleras, el trote con el que llega, en el paso 1 (331 en cada pisada: es ahora lo mayor del vídeo); en el gusano, el
primer paso, de pie a las manos en el suelo (175: la postura de en medio, `h`, tiene la cadera en su punto más atrasado y el
tronco a toda velocidad; se arregla como los demás, muestreándolo).

**Y lo que no es de esta lista.** La V13 localizó ocho; el propio paquete dice que no son «ocho errores», sino ocho medidas. Con
la medida de dentro, después de esta nota **quedan 98 coreografías de las 859 con más de 250 cm/s y 29 con más de 500** (antes,
104 y 32). Las mayores son saltos y carreras (`skipping-lateral-cruzado`, 938; `salto-rodillas-pecho`, 861), donde el golpe del
pie es parte de lo que se enseña, pero no todas: `extension-triceps-polea-baja-un-brazo` (772), `suspension-barra` (731). La
lista entera sale de `pruebas/tirones-apuntados.json`.

Lo que ha enseñado, para la siguiente:

- **Detrás del mayor hay más.** El banco tenía apuntado 261; al mirar la lista entera (`tirones_pantalla.js <puerto> <id> 30`)
  eran cinco esquinas de más de 120. Arreglar la mayor habría dejado el vídeo en 222.
- **Una esquina no se arregla con tiempos.** Si el punto cambia de rumbo en la postura de paso (el pie que sube a plomo y
  después va hacia delante), o se para en ella o tuerce de golpe. El gesto se escribe como una función del tiempo y se da ya
  muestreado: una postura cada 0,06 s, en tramos «lineal». Entre dos posturas el motor solo sabe ir derecho.
- **Cada 0,06 s y no cada 0,05.** A 60 cuadros por segundo, 0,05 s son tres cuadros justos y el pequeño escalón de cada postura
  cae entero en un cuadro; con 0,06 se reparte entre dos. Medido en el banco: 47 con 0,06 y 50 con 0,05.
- **La pierna (o el brazo) que sale de estar recta, o llega a estarlo.** Lo que se aparta la rodilla va con la raíz de lo que se
  acorta la pierna: si el tobillo va a paso constante, la rodilla arranca de golpe. Tres cosas, las tres en `subidaBancoLisa`:
  el tobillo arranca con la cuarta potencia del tiempo (`s7`); el pie que se mueve va **suelto** (fuera de los clavos del
  tramo), y entonces la pierna va de un ángulo al otro y la rodilla, a paso constante; y el primer tramo se da con «entra» (y el
  último con «sale»), que con el pie suelto es una rodilla con aceleración constante.
- **El pie suelto y la demora del tronco no se llevan.** Las piernas se guardan respecto al tronco, y el tronco va 0,04 s por
  detrás de la cadera: mientras el tronco se inclina, el pie suelto queda hasta 0,7 cm fuera de su sitio y vuelve de golpe al
  clavarse. La coreografía que suelta un pie dice `sinDemora: true` (la columna y la cabeza siguen con la suya).
- **«empuje» solo arranca de parado detrás de una espera.** `paradasDe` no ve una parada al final de un tramo «suave» o «sale»,
  aunque acabe a velocidad cero: el «empuje» que le sigue sale lanzado (2,4 veces su velocidad media en el primer cuadro). O una
  espera corta delante, o el gesto entero muestreado con su propia ley (en el banco, 1 − (1 − t²)^2,8, la de la nota 143).
- **Lo que apoya y no se mueve, clavado.** El pie de atrás del banco va clavado mientras sigue en el suelo y suelto en el aire.
- **La mano que cuelga junto al muslo.** A 5° del cuerpo (`aLosLados`) queda a menos de 5 cm del muslo y el rodeo la mueve cada
  vez que el muslo pasa a su lado (el codo iba y venía 1 cm en cinco cuadros). Donde una pierna sube y baja, 8° o más.
- **Si cambia la postura a la que lleva un paso, su línea en `ENSENA`** (nota 168: lo que cada paso enseña parado). En el salto
  del escalón el fondo del aterrizaje tiene ahora su postura («q»; «c» es solo la flexión de antes de saltar) y el paso 3
  («aterrice suave…») enseñaba, parado, la de antes del salto: `ENSENA` dice ahora «q». Los otros cinco vídeos rehechos
  enseñan, parados, lo mismo que antes, paso a paso (`hoja_pausa.js`).
- **Cuánto cuesta.** El banco pasa de 20 tramos a 166 (158 posturas) y de 10,3 a 11,2 s la vuelta: montar cada uno de los dos
  vídeos, de unos 13 ms a unos 26–35 en el equipo de pruebas; preparar el trozo de cuádriceps, unos 3 ms más (un 7 %); pintar
  cada cuadro, lo mismo que antes.

## La muñeca y las vistas de la auditoría V13 (nota 173, 27 de diciembre de 2026)

Las marcas G y D (el antebrazo girado de más) y A y B (el brazo de este lado tapándose a sí mismo) de la auditoría V13. La nota
170 las dejó sin tocar; Jerome pidió el 27-12 que quedaran hechas.

**La muñeca.** Se mide con `pruebas/muneca.js`: el giro del antebrazo de una mano clavada palma abajo, con el codo doblado 20° o
más (un antebrazo de verdad gira unos 77–82° hacia cada lado).

| vídeo | antes | ahora | qué era |
|---|---|---|---|
| 409 `giro-piernas-flexionadas-tumbado` | de −131,4° a −174,6° | de −18,0° a 16,9° | los brazos en cruz, con el codo hacia arriba |
| 085 `crunch-inverso` (y, con los mismos brazos, `rotacion-rodillas-tumbado` y `torsion-figura-cuatro-tumbado`) | de −154,9° a −157,7° | de 3,8° a 5,3° | lo mismo |
| 528 `plancha-alta-rotacion` | 145,7° | el brazo de apoyo va estirado toda la vuelta: no queda giro que medir | un error de postura |
| 367 `flexion-diamante` | 116,3° | igual | es la técnica |
| 017, 536, 531 y 530 (planchas sobre el antebrazo) | de 90,3° a 102,9° | igual | es la mano plana |
| 187 y 191 (marca D) | −82,1° y −35,7° | igual | solo salen en la prueba aislada, y la V13 pide no corregir a partir de esos dos datos |

- **Tumbado boca arriba, con los brazos abiertos y las palmas en el suelo, el codo mira a la cabeza y va pegado al suelo**
  (`ABIERTOS`, en `7b` y en `7g`: `polo: [0, 0.1, -1]`; `EN_CRUZ`, en `7j`: `polo: [0, 0.15, -1]`). Con el codo hacia arriba
  (`[0, 0.3, 1]`, `[0, 0.5, 1]`) el antebrazo tenía que dar casi media vuelta para dejar la palma en el suelo. Más bajo no: a
  ras, el antebrazo se hunde (`contactos.js`: cuerpo-suelo, de −1,1 a −2,1; así, −0,7, con el codo a 3,6–4,4 cm del suelo).
  **Y la mano sigue al antebrazo** (los dedos, `apoyada([0.61, 0, 0.79])` y `apoyada([0.94, 0, 0.34])`): con el codo cambiado y
  la mano como estaba, la muñeca quedaba ladeada 32° (antes de la nota, de −22° a −25°); ahora, 0° en el crunch inverso y
  entre −13° y 5° en el giro de piernas.
- **Una rotación sobre una mano gira alrededor del hombro de apoyo, no de la mano** (528). El eje del giro pasaba por la mano de
  apoyo: arriba, el hombro de ese lado bajaba de 53 a 12 cm y Jérôme quedaba tumbado de lado en la arena, con el brazo «de
  apoyo» acostado (el tronco, a 5,9 cm del suelo). Ahora el eje va de los pies al hombro de apoyo, que no se mueve: una T de
  verdad sobre un brazo vertical y estirado (el tronco, a 27,7 cm; la mano de arriba, a 136). Y `sobreManos: true`: con la
  demora del tronco el codo de apoyo bailaba (de 13° a 21°). Dentro cuesta algo de fluidez (`tirones.js`, `tt` de la
  repetición: de 40,7 a 50,3); en pantalla lo mayor baja de 59 a 55 cm/s.
- **La diamante se queda** (367). Probadas siete direcciones del codo en el fondo: de 113° a 129°, ninguna por debajo de 113°.
  Con las manos en triángulo bajo el pecho y el pecho bajando hasta ellas, la mano plana del modelo obliga a ese giro; la
  flexión normal (358), con el mismo camino del codo, da 86°. La V13: «las cifras describen el modelo, no son una medida de
  carga articular humana». Cambiar la técnica para bajar la cifra sería peor.
- **Las planchas sobre el antebrazo se quedan.** 90° sale de cómo están hechas (la palma plana, el antebrazo en el suelo y el
  brazo vertical); la 017 llega a 103° cuando el brazo se inclina 12,5°. La mano plana es regla del dibujo.

**Las vistas.** La marca dice: «en esa vista, el antebrazo de este lado tapa su brazo, con el hombro tras la mano, más del 20 %
de la repetición». Es la lista «para mirar a ojo» de `auditar_entrenador.js`, no una nota de calidad: se enciende y se apaga
con muy poco (la sentadilla hack: 51 % desde 66° y 0 % desde 70°; abrir y cerrar las manos: 100 % desde 14° y 0 % desde 0° y
desde 30°; en 26 de los 35 vídeos pasa de 20 % o más a 0 % con 10° de rumbo) y no ve ni el material ni la cara. Se han mirado
los 35 uno a uno, en sus dos vistas y desde otros ángulos:

- **Las 31 con señal solo en la vista de entrada**: probada la de «Girar» como entrada, no mejora ninguna. En 19 es la espalda;
  en 4, un perfil con los discos o las mancuernas delante de la cara; en cinco press tumbado, la vista desde los pies (el
  cuerpo en escorzo, la cara tapada) y en el de multipower, desde detrás de la cabeza; en el press inclinado con mancuernas,
  de frente, donde no se ve la inclinación del banco; y en abrir y cerrar las manos, las manos de canto.
- **Las 4 con señal en las dos** (589, 597, 598 y 631), con un tercer ángulo: se quedan. En los press con barra, entre 50° y
  60° el disco de este lado tapa el hombro y la barbilla; de frente no se ve por dónde sube la barra. En el press con
  mancuernas juntas, la vista desde los pies es la que enseña que van juntas. En el remo alto a una mano, a 25° la almohadilla
  tapa el brazo y a 80° se pierde la cara.
- **Abrir y cerrar las manos (006) va en plano medio** (`plano: 'medio'`, nuevo: `encuadrar`, en `60-director.js`). La vista de
  entrada es la buena (las palmas dan a la cámara), pero todo el ejercicio está en los dedos y de cuerpo entero una mano
  medía 35 px de los 400 del cuadro. En plano medio cabe lo que hay de la cadera para arriba (la cabeza, los hombros, los
  codos y las manos de todas las posturas que se usan), sin las piernas ni el suelo, hasta la escala del primer plano del
  presentador (3,5): aquí, de 1,92 a 2,89, y la mano, 52 px. Las piernas quedan cortadas por abajo a propósito; la auditoría
  lo sabe (en un plano medio, lo de abajo no cuenta como salirse del cuadro; por arriba y por los lados, sí).
- **Caminar haciendo ochos (051)** conserva la vista del recorrido. El detalle del pie, no: el paso es caminar el ocho, y de
  cerca se pierde el camino.
- **La flexión diamante (367) enseña las manos desde arriba.** La V13: «conservar la vista de perfil de la diamante y usar la
  elevada para presentar las manos». El paso 1 es el de las manos («junte las manos en el suelo, de modo que pulgares e
  índices formen un triángulo») y de perfil una mano tapa la otra: ese paso se mira ahora desde arriba y por delante (la vista
  que ya tenía en «Girar», a su misma escala: 2,6), y los pasos 2 y 3 siguen de perfil. Va con lo que ya había para los
  ejercicios que se dan la vuelta (`vistaB`, `ladoB`): la postura del paso 1 lleva otro nombre («m») y la cámara la mira desde
  el segundo juego. Y `escalaPropia: true` (nuevo): cada vista se queda con su escala, en vez de igualarse las dos. En pausa
  la cámara llega de una vez a la vista de cada paso (lo hace la pausa de la nota 168, `posar`): medido en los cuatro
  ejercicios que se dan la vuelta y en la diamante, 23 pasos de 23, se llegue por donde se llegue (`cam_pausa.js`).

Cómo se ha mirado: `hoja_vistas.js` (las dos vistas de cada vídeo, con lo que se ve del pecho), `hoja_rumbos.js` (el mismo
instante desde varios rumbos) y `barrido_rumbos.js` (la marca de la auditoría desde cada rumbo, de 10 en 10); van con la nota.

## Las manos y los muslos (`60-director.js`, `20-figura.js`)

Una mano no se mete en un muslo. Lo cuida el Director, no cada coreografía:

- **Cada postura clave se resuelve con las manos fuera** (`clave`): la mano que la coreografía deja dentro de un muslo sale
  hacia fuera de su eje hasta no tocarlo (menos las clavadas en esa postura: esas van donde se les dice).
- **En cada cuadro, lo que roza se aparta** (`despejar`, con `apartaMano`): la mano entera, como se dibuja, contra la piel
  y la pernera de los dos muslos.
- **La mano que iba a cruzar un muslo por dentro lo rodea** (`rodeoDe`, `rodear`): entre dos posturas la mano va por donde
  la lleva el brazo, y ese camino a veces atraviesa un muslo. De cada tramo se mira una vez; si se mete hondo, el trozo que
  pasa cerca del muslo se cambia por otro que gira alrededor de él, abierto lo justo para que pase la mano entera.
- **Lo apartado no da tirones** (`suave`): de un cuadro al siguiente cambia como mucho 90 cm/s.
- **El rodeo entra y sale sin salto** (nota 141): en su primer y su último doceavo se le suma lo que la vida aparta la muñeca
  de donde iría sin ella, entero en la punta y nada al acabar el doceavo.
- **Los ajustes finos** (nota 142; `FINO`): cuatro arreglos más de cómo se aparta y cómo rodea (el peso, el rodeo liso, la
  salida seguida y el rodeo ancho), cada uno solo en las coreografías donde, medido, mejora y no empeora nada. La tabla la
  escribe `pruebas/tirones.js --elegir`; lo que mide y sus reglas, en su cabecera y en «Lo que salió en la nota 142». La nota
  143 añade tres letras a la misma tabla: el tope blando (`t`), la bisagra recordada (`h`) y la curva de empuje de antes (`e`).

Lo que sí toca a la coreografía: las manos «en la cadera» van **en la cintura** (`{ a: [16, 13, 6], en: 'pelvis', polo:
[1, 0, -0.3] }`), por encima del pliegue de la cadera, porque más abajo el muslo se les echa encima en cuanto se dobla la
cadera; las manos que agarran el borde de un banco junto a la cadera, a 29 cm del centro (la mano entera, con su pulgar,
fuera del muslo); una barra que sube pegada a las piernas se agarra por fuera de ellas (27 cm); y una mano que cuelga no
se clava (`clavosEn`).

## El dibujo

Cada pieza del cuerpo (brazo, antebrazo, muslo, pierna, las tres del torso, la mano, cada falange, la zapatilla) es una
o varias **masas**: secciones elípticas a lo largo de un hueso. En cada cuadro se proyectan sus puntos y se traza su
**envolvente convexa**; dentro, tres tintas planas (sombra, medio y luz, con la luz arriba a la izquierda) y, por fuera,
una línea de contorno del color de la pieza, más oscuro. La bola de una articulación es de la pieza que se pinta
primero; la otra llega «con la boca abierta» (sin contorno por ese lado), y así el codo y la rodilla no enseñan una
costura. Todo es SVG y números: sin filtros, sin degradados por pieza, sin imágenes.

**El tronco** no es una envolvente: son nueve secciones (`SECC`), con otra entre cada dos por una curva suave, y su
contorno es la **unión** de las envolventes de cada tres seguidas. Así vale desde cualquier lado, también tumbado y
visto de pies a cabeza (lo que asoma entonces es el pecho entero y la tapa de los hombros), y no pierde la cintura.

**Los músculos que trabajan** son elipsoides pegados al cuerpo (`PARCHES` en el tronco, `CALCOS` en los miembros), que
se proyectan: de frente, la mancha entera; de canto, un bulto de luz en el borde. El del hombro va **por encima de la
manga** (debajo, la manga lo tapaba y solo asomaba un cerco). El estampado de la camiseta o se ve o no se ve: de canto
no se queda a medio borrar.

**El aviso** de lo que nombra un paso (la rodilla, el hombro…) son dos ondas que se abren desde el punto y se apagan,
como al tocar un mapa: dura dos segundos (`MARCA_DUR`) y no se queda encima del cuerpo mientras trabaja.

## La cabeza (`30-cabeza.js`)

Está hecha como el cuerpo y **gira de verdad**: antes eran tres dibujos planos (de frente, de perfil y de espaldas)
entre los que se saltaba, y de tres cuartos salía el de frente con los rasgos corridos.

- El cráneo, la quijada y el mentón son elipsoides; el pelo, el cráneo un punto más gordo por encima de **la línea del
  pelo** (un plano que baja de la frente a la nuca). Se pinta la cabeza entera en el color del pelo y, encima, la piel
  que se ve desde donde mira la cámara (por detrás es al revés: el pelo de la nuca va sobre la piel).
- La nariz y las orejas son bultos: de perfil, asoman. El tupé son púas (conos) y la cinta, un aro con su nudo.
- Los rasgos (ojos, cejas, boca, colorete, gotas de sudor) van **pegados a la cara, cada uno en su plano** (`PL`): al
  girar se estrechan y se esconden solos. La boca son dos mitades, una a cada lado, para que de perfil se le vea la
  comisura. Las gafas son un plano rígido, con su canto y sus patillas.
- Las bocas (`BOCAS`), las caras (`EMO`) y los párpados son los del presentador de `modulos/guia.js`, en sus medidas:
  una unidad de aquel dibujo son 0,195 cm (`U_CARA`). `K_CAB` agranda la cabeza entera (1,13).
- Las medidas van en centímetros desde `E.cab`, que es **la base de la cabeza (la barbilla)**, no su centro.

Para verla desde varios lados: `pruebas/galeria.html?pose=de%20pie&tam=5&cams=0,35,90,125,180`.

## La vida (`55-vida.js`)

Se aplica a cada cuadro **antes de clavar** pies y manos, así que no cambia ninguna postura de la ficha: lo clavado se
vuelve a clavar después (y si el aire o el peso lo dejan un pelo fuera de alcance, es el cuerpo el que se arrima).

- **Respira**, a su ritmo: no se acompasa con la repetición (no le dice a nadie cuándo coger aire). Más hondo cuando viene de trabajar.
- **La demora**: la cadera manda; el tronco la sigue 0,04 s después; la columna, 0,08; la cabeza, 0,13.
- **Los muelles**: al frenar, la cabeza cabecea (2,6° como mucho en un ejercicio; 6° de cerca) y los brazos sueltos se balancean. El tupé va detrás de la cabeza.
- **El peso**: de pie y quieto, pasa de un pie al otro, despacio. Tumbado, sentado o en una isometría, no.
- **Al hablar de cerca**, la mano levantada marca el compás y la cabeza asiente.

Con «reducir movimiento» del sistema, nada de esto se mueve.

## Los gestos del presentador (`60-director.js`)

`PRESENTA` son sus posturas clave y `GESTOS`, las secuencias: antes del gesto lo recoge, llega pasándose un poco y se
asienta. Cada ejercicio tiene el suyo, siempre el mismo (sale de su `id`), para que los vídeos no sean todos iguales:

| momento | gestos |
|---|---|
| cabecera | se asoma por un lado (así espera en la portada), entra, y: `saludo` (saluda con la mano), `visera` (la mano a la ceja) o `vamos` (sube el puño) |
| consejo (`'nota'`) | `consejo` (el índice en alto, y lo menea) si es corto; `explica` (la palma abierta) si es largo |
| cierre | `pulgar`, `dos` (los dos pulgares) o `fuerza` (saca bíceps) |

Para verlos fotograma a fotograma: `pruebas/busto.html?g=saludo,visera&n=8` (y un ejercicio en marcha:
`pruebas/busto.html?id=<id>&rep=1&n=8&t1=3.6`).

## El reproductor: los mandos, la cámara lenta y el cierre (nota 170, 27 de diciembre de 2026)

De contrastar con el código la auditoría V13 de los vídeos (un paquete de fuera: 826 vídeos, 2.561 pasos, las dos vistas).
Todo lo que dice se reprodujo en `main`; esta nota arregla lo que no llevaba ya otra (la pausa y el giro, de la V12, van en la
nota 168; los muebles, en la 169).

- **Los mandos dicen lo que hacen** (`rotulos`, en `80-reproductor.js`). El icono y el nombre de cada mando (el que oye un lector
  de pantalla y el del rótulo) salen del estado, en un solo sitio, y se ponen al arrancar, al parar y al entrar en cada tramo. La
  zona del centro nacía diciendo «Pausa» con el vídeo parado; al volver atrás desde el final, el botón grande decía «Ver otra vez»
  con el icono de reproducir; y el rótulo del botón de abajo se quedaba en «Reproducir» con el vídeo en marcha.
- **El botón grande no tapa el ejercicio.** Se ve en la portada (la cabecera) y al acabar. En pausa dentro de un paso, no: caía
  sobre el tronco, las manos o lo que lleva en ellas. Se quita con la clase `tgv-libre` de la escena, **no con `hidden`**, que
  sigue queriendo decir «en marcha» (lo leen `auditar_entrenador.js` y `probar_cuerpo.js`).
- **«½×» es la mitad**: 0,5 (era 0,45).
- **El cierre no se lleva una repetición que aún no se ha visto entera** («Cuánto dura un paso», arriba). En castellano eran 30
  vídeos con cuenta que se iban al cierre sin haber dado una vuelta (la marca T de la V13; sus dos ejemplos, el curl alterno con
  garrafas y la elevación de rodilla de pie, se iban con el segundo lado a medias); en chino, que es donde los textos son más
  cortos, 44 y 45; en alguno de los once idiomas, 49. Ahora, en castellano, 29 dan la vuelta entera antes de irse, con el
  contador en «× 1» (esperan 2,1 s de media; el que más, 6,5), y el otro, un paseo de zancadas de 17 s, acaba su gesto.
  `pruebas/auditoria.html` lo mide en cada pase (`entero`: `sal`) y lo que un paso espera se suma a lo que tiene que durar.
- **Dos controles nuevos** en `auditar_entrenador.js` (sección 2): los mandos, con sus botones de verdad, en cada vídeo (en
  castellano y rotando por los otros diez idiomas), y el cierre que no se lleva una repetición sin haberla enseñado entera, en
  los dos pases de cada vídeo.

## El cronómetro de lo que se mantiene (nota 173, 27 de diciembre de 2026)

La auditoría V13 marcó 41 pasos (la marca H) que piden mantener una postura mucho más de lo que dura su paso en el vídeo: «mantenga
al menos 30 segundos», y el paso dura 4,4 s. No es un fallo (un vídeo enseña el gesto; el paso dura lo que se tarda en leerlo),
pero quien quiere hacerlo de verdad se queda sin nadie que le cuente los segundos. La V13 proponía «un temporizador separado y
acciones de pausa y cambio de lado». Jerome, el 27-12: «verifica que es la mejor solución y aplícala».

**Por qué esta y no otra.** Alargar los pasos a lo que piden (hasta 60 s, y por dos lados) convertiría la demostración en dos
minutos de Jérôme quieto para todo el mundo. Un rótulo que diga «es una muestra» no ayuda a hacerlo. Un temporizador en la ficha,
fuera del vídeo, cuenta pero no enseña la postura (y `modulos/cuerpo.js` lo tiene otra nota entre manos). **Un cronómetro aparte
dentro del propio vídeo** deja la demostración como está y, para practicar, pone a Jérôme en la postura y cuenta con él. Y
casa con la posición del ACSM de 2011 (Garber et al., Med Sci Sports Exerc; la app ya la cita como fuente): un estiramiento
estático se mantiene de 10 a 30 s (de 30 a 60 en personas mayores) y se repite de 2 a 4 veces. Lo que cuenta es el tiempo
mantenido, que es justo lo que un vídeo de muestra no da. (Comprobado el 27-12-2026 contra el resumen de la Universidad de
Nuevo México y la página del ACSM sobre sus pautas de flexibilidad.)

**Qué pasos lo llevan**: los que piden mantener **10 s o más** (59 pasos de 56 vídeos; con sus dos lados, 89 veces). Los de
menos («mantenga 5 segundos y baje») se cuentan como una repetición y el vídeo ya los enseña casi enteros. Van en una tabla,
`PRACTICA`, en `80-reproductor.js` (no en cada coreografía: así no se tocan los ficheros `7x`), por ejercicio:

    'estiramiento-cuello-botella': [{ p: 3, s: [30, 30], en: ['b', 'b2'] }],
    'gato-vaca': [{ p: 2, s: [10, 15], en: ['g'] }, { p: 3, s: [10, 15], en: ['v'] }],
    'letras-t-l-brazos': [{ p: 3, s: [20, 20], en: ['l', 't'], otra: 'pos' }],

- `p`, el paso; `s`, el mínimo y el máximo que dice su texto («de 20 a 30 segundos»: `[20, 30]`).
- `en`, en qué postura de la secuencia de ese paso se mantiene. Con dos, la segunda es el otro lado (con `otra: 'pos'`, la otra
  posición), y **el paso de una a otra lo enseña la propia secuencia**: Jérôme hace el cambio. Sin `en` (un paso que es una
  postura), donde se enseña el paso en pausa.
- **Al hacer un vídeo nuevo**: si un paso pide mantener 10 s o más, se apunta aquí. Si no, `auditar_entrenador.js` lo dice (en
  rojo): coteja la tabla con los textos de las fichas en los once idiomas, en los dos sentidos.

**Cómo es** (`practicar`, `avanzarPract`):

- El botón («Cronómetro · 20–30 s») sale en la tarjeta del paso, bajo el texto, **en el paso que pide mantener y en el cierre**
  («¡Su turno!»: es el momento). En los demás vídeos no sale.
- Al pulsarlo: unos segundos para colocarse (`PREPARA`, 5), con Jérôme ya en la postura; después cuenta **hacia arriba**, en una
  ficha grande arriba a la derecha (se mira desde el suelo, a un par de metros), hasta el máximo que dice el paso. Al llegar al
  mínimo («de 20 a 30»: a los 20) la ficha se pone dorada y el móvil vibra: ya vale, y se puede seguir hasta el máximo.
- Jérôme se queda en la postura **quieto pero vivo**: el reloj de su secuencia no corre (`dir.vel = 0`) y sigue respirando.
- Con otro lado u otra posición: «El otro lado», Jérôme hace el cambio (la secuencia del paso desde que deja la primera postura
  hasta que llega a la segunda; entre dos pasos, los pasos que haya entre ellos), se dejan unos segundos para asentarse
  (`ASIENTA`, 3) y vuelve a contar. Al acabar, «¡Hecho!», con el vídeo parado ahí y «Repetir».
- **Pausa y cambio de lado**: el botón de reproducir y el toque en el dibujo paran y siguen (el cronómetro con ellos); el botón de
  la tarjeta pasa ya al otro lado, o termina. Irse a otro paso lo deja, y reproducir tras «¡Hecho!» vuelve al vídeo de siempre.
- Cuenta **el tiempo de verdad** (no el de los cuadros: el vídeo, si el móvil no puede, va más despacio; el cronómetro no). Lo que
  se haya estado fuera (la pantalla apagada, otra app) no lo cuenta. Mientras cuenta, **la pantalla no se apaga** (donde el
  navegador deja pedirlo: `navigator.wakeLock`, como en el cielo y en el mirador).
- Para quien no mira: cada cambio (prepárese, los segundos que tocan, el mínimo, el otro lado, hecho) se le dice al lector de
  pantalla (`pasoL`) y, con la voz puesta, lo dice Jérôme. El botón de la tarjeta no se lee solo al cambiar (`aria-live="off"`).
- Ocho textos nuevos en `ENT_UI`, en los once idiomas, con el trato de cada uno (en italiano y en polaco los pasos van en
  infinitivo: «Prepararsi», «Przygotować się»). **Sin revisión de un nativo.**

**La tarjeta del paso ya no cambia de alto** (salió al medir lo anterior, y es de todos los vídeos). `medir` fija el alto de la
tarjeta al del paso más largo para que los mandos no se muevan, pero medía el texto de un tirón y luego se escribe palabra a
palabra: las líneas se parten de otra manera y un paso podía ocupar una línea más de la medida; y no medía ni la portada ni el
cierre. A 320 px, la tarjeta cambiaba de alto de un tramo a otro (y los mandos subían y bajaban) en 113 de los 859 vídeos en
castellano (hasta 28 px), en 56 en alemán (hasta 52) y en 499 en chino (hasta 41). Ahora se mide como se escribe (`enPalabras`),
con la portada, el cierre y el botón del cronómetro donde sale: en ninguno.

**Dos controles nuevos** en `auditar_entrenador.js` (96): la tabla contra las fichas, sin navegador (sección 1), y
`window.practica` (sección 2): el botón donde debe y solo ahí, la tarjeta que no cambia de alto, y el cronómetro entero con sus
botones de verdad, de la preparación a «¡Hecho!», con la pausa, el cambio de lado, la salida y la cámara lenta.

**Encima de la pausa de la nota 168.** El cronómetro se hizo con otra pausa debajo (la de esta misma nota, retirada al llegar
la 168) y se ha pasado a la suya: donde no hay postura dicha, mantiene donde la 168 enseña el paso parado (`vaDe`), que es el
mismo instante en las 89 veces; y con el cronómetro puesto, en pausa no salen ni la lupa, ni la barra de mover a Jérôme (lo
sacaría de la postura que se está manteniendo), ni el rótulo «En pausa» (lo que pasa lo dice su ficha).

## La voz

**La frase que ya se dijo entera no se repite al seguir tras una pausa** (nota 173; la auditoría V13: «evitar la doble lectura
de la frase»). `reproducir` volvía a decir la frase pendiente, y pendiente seguía aunque ya se hubiera dicho hasta el final.
Ahora deja de estarlo cuando acaba (`onend`, en `decir`); la que la pausa corta se sigue volviendo a decir, porque `callar` la
suelta antes de cortarla. Control: `window.vozParada`, con una voz de mentira (Chromium sin cabeza no tiene ninguna), en uno
de cada doce vídeos. Sin el arreglo falla en todos los que se prueban.


Es la del aparato (Web Speech), pero **elegida** (`vocesDe`, en `80-reproductor.js`): un iPhone enseña a las webs, lo
primero de cada idioma, las voces «Eloquence» (Eddy, Flo, Grandma, Grandpa, Reed, Rocko, Sandy, Shelley), un
sintetizador por reglas de hace más de veinte años; quedarse con «la primera del idioma» es acabar con una de esas. Aquí se puntúan
(premium, mejorada, Siri, las normales) y las robóticas y las de broma no se eligen nunca. Si el aparato no enseña
ninguna que valga y es de Apple, no se elige: se le da el idioma y pone la suya. Solo voces del dispositivo.
`TG_ENTRENADOR.voces('es')` dice qué elegiría este aparato y qué voces enseña.

## Lo que el dibujo no hace bien (todavía)

- Un brazo o un muslo que apunta hacia la cámara se ve corto y gordo: es un dibujo plano por pieza.
  Se arregla eligiendo la vista (de lado para las bisagras y las sentadillas).
- Un brazo muy doblado visto de lado se pliega sobre sí mismo: el antebrazo y la mano tapan el brazo y el hombro
  (pasaba en el press de banca). También se arregla con la vista; `auditar_entrenador.js` deja la lista de los
  ejercicios en los que pasa más de un 20 % de la repetición, para mirarlos a ojo.
- Solo el escalón tapa de verdad lo que tiene detrás; el resto del material se ordena por distancia.
- Las piezas se ordenan por distancia, enteras: cuando dos se cruzan (un brazo por delante del pecho), el cambio de
  orden es de un cuadro a otro.
