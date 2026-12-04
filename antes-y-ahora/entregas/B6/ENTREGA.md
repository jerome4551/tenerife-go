# B6 · Sur y este — entrega

Sesión del chat del 4-12-2026. Rama `fotos-autorizaciones`.

## Estado

**Hecho**: las 9 historias de la zona, leídas en sus fuentes y en los once idiomas; un JSON por cada foto antigua
elegida (4), con su ficha de la BVPB, su regla, su licencia y su crédito propuesto. Las historias de los municipios sin
foto antigua van en su pareja aérea (`B2`).

**Falta**: **las fotos**. La BVPB no deja que un programa lea sus fichas (su robots.txt lo prohíbe, y no se le da la
vuelta): las baja Jerome desde el móvil (lista abajo). Y la foto de hoy de cada sitio, que hace Jerome desde el mismo
punto. Estos puzzles son de la J5 (`B8`).

## Los puzzles

| Puzzle | Foto | Ficha | Historia |
|---|---|---|---|
| `aa-arico-iglesia-1905` | 1575 «IGLESIA DE ARICO», 1905–1910 | `ciudad-arico` | — (sin historia) |
| `aa-el-medano-1890` | 1785 «EL MÉDANO», 1890–1895 | `el-medano` | «Camellos en Tenerife» (dato curioso) |
| `aa-guimar-1893` | 7911 «PANORÁMICA DE GÜÍMAR», 1893 | `ciudad-guimar` | «¿Pirámides?» (dato curioso) |
| `aa-vilaflor-1914` | 1828 «VILAFLOR. PANORÁMICA», antes de 1914 | `ciudad-vilaflor` | «El pastor que se hizo santo» (hecho histórico) |

## Lo que baja Jerome (desde el móvil)

Por cada una: abrir la ficha, comprobar que la signatura y el título son los de la lista, que la licencia dice
«Attribution 4.0 International (CC BY 4.0)», bajar el PDF y pasárselo a la sesión que prepare las fotos. Si la ficha no
es esa, buscar por la signatura en la BVPB.

- [ ] **1575** «IGLESIA DE ARICO», 1905–1910 → `aa-arico-iglesia-1905`. Ficha: https://bvpb.mcu.es/es/consulta/registro.do?id=495025 (495025 (prevista)). Regla: sin autor, publicada antes de 1946 (postal o impresa).
- [ ] **1785** «EL MÉDANO», 1890–1895 → `aa-el-medano-1890`. Ficha: https://bvpb.mcu.es/es/consulta/registro.do?id=495235 (495235 (prevista)). Regla: sin autor, publicada antes de 1946 (postal o impresa).
- [ ] **7911** «PANORÁMICA DE GÜÍMAR», 1893, Carl Norman (1861–1936) → `aa-guimar-1893`. Ficha: registro 512265 o 512264 (prevista); si no es, buscar por la signatura. Regla: autor muerto antes de 1946.
- [ ] **1828** «VILAFLOR. PANORÁMICA», antes de 1914, Marcos Baeza Carrillo (1858–1914) → `aa-vilaflor-1914`. Ficha: https://bvpb.mcu.es/es/consulta/registro.do?id=495278 (495278 (prevista)). Regla: autor muerto antes de 1946.

## Las historias

- **Camellos en Tenerife** (`h-camellos`, dato curioso): Sin «única raza de camélido reconocida en Europa»: el PDF de Agropalca no se pudo abrir y el informe de 2008 solo dice «candidata».
- **El pastor que se hizo santo** (`h-hermano-pedro`, hecho histórico): El día de su nacimiento no casa (19 o 21 de marzo): solo el año.
- **¿Pirámides?** (`h-piramides`, dato curioso): sin dudas abiertas.
- **La Virgen de la playa** (`h-candelaria`, leyenda): sin dudas abiertas.
- **El hospital que nunca se usó** (`h-abades`, hecho histórico): Para todas las edades: sin detalles de la enfermedad. Las ruinas son peligrosas (munición y alambre, según la fuente): el juego no invita a entrar.
- **Cuatro volcanes en año y medio** (`h-fasnia`, hecho histórico): Verificación 4-12-2026: decía «semanas después»; Siete Fuentes empezó el 31-12-1704 y Fasnia el 5-1-1705 (Smithsonian GVP, Volkiblog). «Poco después» vale para las dos cronologías. Corregido en los 11 idiomas.
- **La lava que separó dos pueblos** (`h-arafo`, hecho histórico): Con calma, como historia: la fuente habla de víctimas por el pánico; no se cuenta.
- **El pueblo que nació de una ermita** (`h-san-miguel`, hecho histórico): sin dudas abiertas.
- **Una casa con castillo** (`h-casa-fuerte`, hecho histórico): sin dudas abiertas.

## Lo que no se pudo, y las dudas

**Arico**: la postal 1575 «IGLESIA DE ARICO» está (`aa-arico-iglesia-1905`), sin historia de la iglesia; la historia de
Arico, el hospital de Abades, va en su pareja aérea (`B2`).
**S3 y S5** (las pirámides y Candelaria desde el aire) están en `B2`.
**Las erupciones** (Fasnia, Arafo), con calma y sin víctimas contadas. **El Hermano Pedro**: el día de su nacimiento no
casa (19 o 21 de marzo): solo el año. **Los camellos**: sin «única raza de camélido reconocida en Europa» (no
verificado).

## Cómo se ha hecho

- Cada frase de cada historia sale de su fuente leída entera el 4-12-2026 (las de Los Cristianos del prototipo, el
  2-12-2026), escrita con palabras propias; las fuentes van en cada parte del JSON (nombre y enlace) y lo leído, frase a
  frase, en `../B7/fuente/notas-historias.md`.
- Los once idiomas ya están dentro de cada JSON (`B7`): traducidos a mano por el chat, sin leer por un nativo
  (`../B7/IDIOMAS.md`).
- «Para pensar» es una propuesta: **Jerome lo ve antes de que entre en la app** (`B8`, apartado 2).
- Los JSON se generan con `../B7/fuente/gen/generar.py` a partir de `../B7/fuente/datos/`: para cambiar un texto, se
  cambia ahí y se vuelve a generar (así el castellano y los otros diez idiomas no se separan).
