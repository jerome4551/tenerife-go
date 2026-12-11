# B0 · Las fotos antiguas: todas de una vez, en un archivo

**Para quién**: una sesión **con salida a internet** hacia `bvpb.mcu.es` y `bdh-rd.bne.es`, o Claude con el Chrome de
Jerome. **Léase antes** [`00-COMUN.md`](00-COMUN.md).

**Lo pidió Jerome** el 4-12-2026: «Puedes descargar todas las fotos que necesitamos y juntarlas en un archivo?». Desde el
chat no se pudo: ese día, los chats de su cuenta solo salían a internet hacia GitHub, y la BVPB, la BNE y el CNIG
rechazaban la conexión. **Antes de abrir esta sesión**, Jerome activa el acceso a internet del código en los ajustes de
Claude (Capacidades, «Allow network egress»; si deja poner dominios, `bvpb.mcu.es` y `bdh-rd.bne.es`) y abre un chat
nuevo: en un chat ya abierto, el cambio puede no valer. Lo mismo necesitan `B1` y `B2`, que bajan del CNIG
(`fototeca.cnig.es` y `centrodedescargas.cnig.es`).

**Por qué va primero**: con las fotos bajadas, miradas y recortadas en la rama, los bloques `B3` a `B6` no tienen que
salir a internet: escriben las historias con las fotos ya listas.

**Sale**:
1. **Para Jerome, un solo archivo**, `fotos-antes-y-ahora.zip`: los originales tal como vienen (el PDF de cada ficha y la
   imagen sacada de él), el `indice.csv` y el `ENTREGA.md`. Si es demasiado grande para mandarlo, uno por bloque.
2. **En la rama**, `antes-y-ahora/entregas/B0/`: el `indice.csv`, las copias de trabajo (`fotos/<id>.jpg`), sus
   miniaturas (`fotos/miniaturas/<id>.jpg`) y el `ENTREGA.md`. Los originales no van al repositorio (`00-COMUN.md`, 3).

**Las aéreas del CNIG no van aquí**: cada fotograma pesa cientos de megas y se recorta junto con su pareja. Las bajan
`B1` y `B2`.

**La lista**: 100 entradas (96 fotos de la BVPB y 4 registros de la Biblioteca Nacional), en el apartado 5 y, para
leerla con un programa, en [`B0-fotos.csv`](B0-fotos.csv). Son las que nombran `B3` a `B6`: la foto de cada puzzle y las
otras que citan, para elegir o para más puzzles. Salen de `JUEGOS-FOTOS-INVENTARIO.md` y `JUEGOS-FOTOS-POSTALES.md`
(proyecto «Aplication mapa de Tenerife»), donde está, de cada una, qué se ve y desde dónde. No se repiten las que son la
misma imagen (1458, 1468, 1722 y 2084). Tampoco van las del Taoro que `B3` cita sin título leído (7536 y otras) ni la
1355, que `B3` da por floja.

## 1 · Foto a foto, en la BVPB

1. **Abrir su registro**: `https://bvpb.mcu.es/es/consulta/registro.do?id=<registro>`, con el de la tabla. Comprobar que
   **la signatura y el título** son los de la tabla.
   - Si no lo son: ir a registro + (signatura buscada − signatura leída), hasta dar con ella. Con «entre X y Y», empezar
     por X; con «hacia X» o «X o Y», por X.
   - La signatura de la BVPB es el «Número» de la ficha de la FEDAC: casi siempre el número de la tabla; en las de 7548
     en adelante, a veces ese número + 1 (la nota lo dice cuando ya se sabe).
2. **La licencia**: copiar la frase tal como sale en la ficha («La copia digital se distribuye bajo licencia Attribution
   4.0 International (CC BY 4.0)») y el día. Si dice otra cosa, no se baja: se anota.
3. **Bajar el PDF** de la copia digital y **sacar la imagen sin recomprimirla** (`pdfimages -all`; si trae varias, la de
   la foto). Los dos, con sus bytes y su sha256.
4. **Mirarla**: que sea la foto del título y que se vea bien. En las postales e impresas sin autor, que no lleven el nombre
   de un fotógrafo: si lo llevan, fuera, y se anota. En las **[REVISAR]**, se responde a la pregunta de su nota, sin
   decidir si entra.
5. **Recortarla**: lo que se ve, sin el marco ni el reverso de la postal. Las estereoscopías (las de 1864–1868) son dos
   fotos casi iguales, una al lado de la otra: se toma la de la izquierda.
6. **La copia de trabajo** (`00-COMUN.md`, 3): JPEG, lado largo 2000 px (o el suyo, si es menor), calidad 90, sin
   metadatos (comprobado en el fichero), y la miniatura de 400 px. Sin colorear ni «restaurar».
7. **Su fila en `indice.csv`** (apartado 3).

- Una petición cada pocos segundos: es un servidor público.
- **Nunca de la web de la FEDAC** (`fotosantiguascanarias.org`): allí dice «Todos los derechos reservados».

## 2 · La Biblioteca Nacional

- Cada registro, en BNE Digital: la BDH se integró allí (los enlaces nuevos, en `../fotos-autorizaciones/README.md`,
  1.3; el `http://bdh-rd.bne.es/viewer.vm?id=<registro>&page=1` de antes redirige). Mirar que su ficha no diga otra
  licencia que la de su aviso legal (`../fotos-autorizaciones/README.md`, 1.3).
- Bajar cada postal a la mayor resolución que dé el visor. En los dos juegos de postales, una fila por postal, y en cada
  una, que no lleve el nombre de un fotógrafo.
- La 0000164552 no se baja: no pasa la regla.
- El crédito: «Imágenes procedentes de los fondos de la Biblioteca Nacional de España».

## 3 · `indice.csv`

Una fila por foto bajada (UTF-8, separado por comas), con estas columnas:

`id, n, bloque, municipio, ficha_app, uso, fuente, numero, signatura_leida, registro, url_ficha, titulo, fecha, autor,
regla, licencia_texto, licencia_leida, original, original_bytes, original_sha256, imagen, imagen_sha256, copia,
copia_sha256, ancho, alto, credito, mirada, nota`

- `id`: `fedac-<número>` en la BVPB; `bne-<registro>` en la BNE, y `bne-<registro>-<postal>` en los juegos. Es también
  el nombre de la copia (`fotos/<id>.jpg`).
- `n`: el número de la entrada en la lista (apartado 5).
- `credito` (propuesta; lo fija el chat al revisar cada foto): con autor, «Carl Norman, 1893 · Biblioteca Virtual de
  Patrimonio Bibliográfico · CC BY 4.0 · modificada» (`00-COMUN.md`, 5); sin autor, «Postal, <editor si lo hay>,
  <fecha>» y lo mismo detrás.
- `mirada`: lo que se ve, en una frase; en las [REVISAR], la respuesta a su pregunta.

## 4 · Lo que se entrega

- **`ENTREGA.md`**: cuántas se bajaron; las que no, y por qué (registro no encontrado, otra licencia, el nombre de un
  fotógrafo, se ve mal); las [REVISAR], con lo visto; y el tamaño del zip.
- A la rama, con `git pull --rebase` antes de subir. **Nada a `main`.**
- El zip, a Jerome.

## 5 · La lista

**Uso**: «principal», la foto del puzzle en su bloque (la nota da la ficha: N1, M1…); «otra», para elegir o para más
puzzles; «[REVISAR]», se baja y se responde a la pregunta de su nota. **Registro BVPB**: «(abierta)», ya leída; un
número, el previsto por la signatura; «entre», «hacia» u «o», aproximado. La regla de cada foto, en `B0-fotos.csv`.

### B3 · El norte (48)

| # | Municipio | Ficha de la app | Uso | FEDAC | Título | Fecha | Autor o editor | Registro BVPB | Nota |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Puerto de la Cruz | `park-taoro` | principal | 1605 | «HOTEL TAORO Y JARDINES» | 1893 | Carl Norman (1861–1936) | 495055 | N1 |
| 2 | Puerto de la Cruz | `park-taoro` | otra | 563 | «HOTEL TAORO» | 1890–1895 | Rodrigo de la Puerta y Vila (1853–1931) | entre 494156 y 494180 |  |
| 3 | Puerto de la Cruz | `park-taoro` | otra | 1436 | «HOTEL TAORO» | década de 1890 | Carl Norman (1861–1936) | entre 494886 y 495053 | postal; la 1458 la repite |
| 4 | Puerto de la Cruz | `park-taoro` | otra | 1603 | «HOTEL TAORO Y JARDINES» | década de 1890 | Carl Norman (1861–1936) | 495053 | postal |
| 5 | Puerto de la Cruz | `park-taoro` | otra | 1614 | «JARDINES DEL HOTEL TAORO» | década de 1890 | Carl Norman (1861–1936) | 495064 | postal |
| 6 | Puerto de la Cruz | `park-taoro` | otra | 1721 | «HOTEL TAORO Y JARDINES» | década de 1890 | Carl Norman (1861–1936) | 495171 | postal; la 1722 la repite |
| 7 | Puerto de la Cruz | `jardin-botanico-puerto-cruz` | principal | 1704 | «JARDÍN BOTÁNICO» | 1893 | Carl Norman (1861–1936) | 495154 | N2 |
| 8 | Puerto de la Cruz | `jardin-botanico-puerto-cruz` | otra | 7907 | «Fuente del Jardín Botánico» | 1893 | Carl Norman (1861–1936) | 512261 o 512260 |  |
| 9 | Puerto de la Cruz | `jardin-botanico-puerto-cruz` | otra | 8347 | «Fuente del Jardín Botánico» | 1893 | Carl Norman (1861–1936) | 512701 o 512700 |  |
| 10 | Puerto de la Cruz | `lago-martianez` | principal | 1659 | «MARTIÁNEZ» | 1893 | Carl Norman (1861–1936) | 495109 | N3 |
| 11 | Puerto de la Cruz | `lago-martianez` | otra | 1703 | «RISCO Y BAHÍA MARTIANEZ» | antes de 1914 | Marcos Baeza Carrillo (1858–1914) | 495153 |  |
| 12 | Puerto de la Cruz | `lago-martianez` | otra | 1648 | «PLAYA DE MARTIÁNEZ» | década de 1900 | postal; editor: Wildpret Hnos. | 495098 |  |
| 13 | Puerto de la Cruz | `lago-martianez` | otra | 3598 | «Playa Martiánez» | 1934 | impresa | 497048 | comprobar en la ficha que es impresa («imagen fotomecánica») |
| 14 | Puerto de la Cruz | `ermita-san-telmo` | principal | 1609 | «SAN TELMO, EL TAORO Y TEIDE» | 1893 | Carl Norman (1861–1936) | 495059 | N4 |
| 15 | Puerto de la Cruz | `ermita-san-telmo` | otra | 1669 | «PASEO Y ERMITA DE SAN TELMO» | década de 1890 | postal; editor: Nobrega's English Bazar | 495119 |  |
| 16 | Puerto de la Cruz | `ciudad-puerto-cruz` | otra | 703 | «PANORÁMICA DESDE EL RISCO DE LA ALTURA» | 1893 | Carl Norman (1861–1936) | entre 494296 y 494320 |  |
| 17 | Puerto de la Cruz | `ciudad-puerto-cruz` | otra | 1449 | «PUERTO DE LA CRUZ, REBOSO EN EL MUELLE» | 1893 | Carl Norman (1861–1936) | entre 494899 y 495066 |  |
| 18 | Puerto de la Cruz | `ciudad-puerto-cruz` | otra | 1681 | «PALACIO THERMAL» | 1905–1910 | postal | 495131 (abierta) |  |
| 19 | La Orotava | `ciudad-orotava` | principal | 562 | «VALLE DE LA OROTAVA» | 1890–1895 | Rodrigo de la Puerta y Vila (1853–1931) | 494155 (abierta) | N5 |
| 20 | La Orotava | `ciudad-orotava` | otra | 1466 | «VALLE DE LA OROTAVA» | 1893 | Carl Norman (1861–1936) | 494916 | la 1468 la repite |
| 21 | La Orotava | `ciudad-orotava` | otra | 1473 | «VALLE DE LA OROTAVA» | década de 1890 | Carl Norman (1861–1936) | 494923 | postal |
| 22 | La Orotava | `ciudad-orotava` | principal | 1452 | «ALFOMBRA DE FLORES EN LA OROTAVA» | 1905 | postal | 494902 (abierta) | N6 |
| 23 | La Orotava | `ciudad-orotava` | otra | 1509 | «LA OROTAVA, ALFOMBRA DE FLORES» | 1900 | Marcos Baeza Carrillo (1858–1914) | 494959 |  |
| 24 | La Orotava | `caldeira-canadas` | principal | 1561 | «EL TEIDE» | hacia 1900 | postal; editor: Maison Alexandre | 495011 | N7 (una de las tres) |
| 25 | La Orotava | `caldeira-canadas` | principal | 1566 | «EL TEIDE» | hacia 1900 | postal; editor: Nobrega's English Bazar | 495016 | N7 (una de las tres) |
| 26 | La Orotava | `caldeira-canadas` | principal | 1565 | «EL TEIDE» | hacia 1900 | postal | 495015 | N7 (una de las tres) |
| 27 | La Orotava | `caldeira-canadas` | otra | 1551 | «CRÁTER DEL TEIDE» | década de 1900 | postal | 495001 |  |
| 28 | La Orotava | `caldeira-canadas` | otra | 1554 | «EL TEIDE, CUEVA DEL HIELO» | década de 1900 | postal | 495004 |  |
| 29 | La Orotava | `caldeira-canadas` | otra | 1550 | «LAS CAÑADAS, OBSERVATORIO METEOROLÓGICO» | 1900–1910 | postal | 495000 |  |
| 30 | La Orotava | `caldeira-canadas` | otra | 1555 | «LAS CAÑADAS, OBSERVATORIO Y TEIDE» | 1905–1910 | postal | 495005 |  |
| 31 | La Orotava | `caldeira-canadas` | otra | 1547 | «ROQUE DEL PERAL. LAS CAÑADAS DEL TEIDE» | antes de 1914 | Marcos Baeza Carrillo (1858–1914) | 494997 |  |
| 32 | La Orotava | `iglesia-orotava` | otra | 1495 | «IGLESIA DE LA OROTAVA» | 1910–1915 | postal | 494945 |  |
| 33 | La Orotava | `iglesia-orotava` | otra | 7561 | «IGLESIA DE LA CONCEPCIÓN» | 1864–1868 | Juan González Méndez (1824–1907) | 511916 | en la BVPB, signatura 7562; estereoscopía |
| 34 | La Orotava | `casa-balcones` | [REVISAR] | 1485 | «CASA DE BALCONES» | 1900–1905 | postal | 494935 | ¿es la casa de los Balcones? |
| 35 | La Orotava | `casa-balcones` | [REVISAR] | 1455 | «CASA DE LOS BALCONES» | 1925–1930 | postal | 494905 | ¿qué casa es? |
| 36 | La Orotava | `casa-balcones` | [REVISAR] | 1477 | «CASA DE LOS BALCONES» | 1925–1930 | postal | 494927 | ¿qué casa es? |
| 37 | Los Realejos | `ciudad-realejos` | principal | 2416 | «LOS REALEJOS» | 1893 | Carl Norman (1861–1936) | 495866 | N8 |
| 38 | Los Realejos | `ciudad-realejos` | principal | 7548 | «VISTA DEL REALEJO BAJO» | 1864–1868 | sin autor | 511903 | N8 (la otra); en la BVPB, signatura 7549; estereoscopía |
| 39 | Los Realejos | `ciudad-realejos` | otra | 1775 | «DRAGO DEL REALEJO» | 1890–1895 | postal; editor: Maison Alexandre | 495225 (abierta) |  |
| 40 | Los Realejos | `mir-rambla-castro` | otra | 1765 | «RAMBLA DE CASTRO» | antes de 1914 | Marcos Baeza Carrillo (1858–1914) | 495215 |  |
| 41 | La Matanza de Acentejo | `ciudad-matanza` | principal | 1587 | «PANORÁMICA DEL TEIDE DESDE LA MATANZA» | 1893 | Carl Norman (1861–1936) | 495037 | N9 |
| 42 | La Matanza de Acentejo | `ciudad-matanza` | otra | 7735 | «LA MATANZA» | 1893 | Carl Norman (1861–1936) | 512089 o 512088 |  |
| 43 | La Matanza de Acentejo | `ciudad-matanza` | otra | 1589 | «LLEGANDO A LA MATANZA» | 1893 | Carl Norman (1861–1936) | 495039 | la 1587 en postal coloreada |
| 44 | Tacoronte | `ciudad-tacoronte` | principal | 2451 | «CARRETERA DE TACORONTE Y TRANVÍA» | 1915–1920 | postal | 495901 | N10 |
| 45 | Tacoronte | `ciudad-tacoronte` | otra | 1570 | «CASAS PAJIZAS EN LA CARRETERA A TACORONTE» | 1900–1905 | postal; editor: Wildpret Hermanas | 495020 |  |
| 46 | San Juan de la Rambla | `ciudad-san-juan-rambla` | principal | 1769 | «SAN JUAN DE LAS RAMBLAS. PANORÁMICA» | 1893 | Carl Norman (1861–1936) | 495219 |  |
| 47 | San Juan de la Rambla | `ciudad-san-juan-rambla` | otra | 1770 | «LAS AGUAS DE SAN JUAN» | 1900–1905 | postal | 495220 |  |
| 48 | Santa Úrsula | `ciudad-santa-ursula` | principal | 1751 | «SANTA ÚRSULA» | 1895–1900 | postal; editor: Wildpret Bros. | 495201 |  |

### B4 · El área metropolitana (23)

| # | Municipio | Ficha de la app | Uso | FEDAC | Título | Fecha | Autor o editor | Registro BVPB | Nota |
|---|---|---|---|---|---|---|---|---|---|
| 49 | Santa Cruz de Tenerife | `castillo-san-cristobal` | principal | 790 | «SANTA CRUZ, PUERTO Y CASTILLO DE SAN CRISTÓBAL» | 1868 | sin autor | hacia 494407 | M1 |
| 50 | Santa Cruz de Tenerife | `castillo-san-cristobal` | principal | 2214 | «CAÑÓN TIGRE» | décadas de 1920–1930 | postal; editor: Centro de Propaganda y Fomento del Turismo | 495664 | M2 |
| 51 | Santa Cruz de Tenerife | `teatro-guimera` | principal | 737 | «VISTA PARCIAL: TEATRO Y RECOVA» | 1866 | Juan González Méndez (1824–1907) | entre 494330 y 494354 | M3 |
| 52 | Santa Cruz de Tenerife | `ciudad-santa-cruz` | principal | 2158 | «SANTA CRUZ, PLAZA DE LA CANDELARIA (DE LA CONSTITUCIÓN)» | 1890–1895 | postal | 495608 | M4 |
| 53 | Santa Cruz de Tenerife | `ciudad-santa-cruz` | otra | 2157 | «SANTA CRUZ, PLAZA DE LA CANDELARIA (DE LA CONSTITUCIÓN)» | 1895–1900 | postal | 495607 | ¿se ven el castillo de San Cristóbal o el palacio de Carta? |
| 54 | Santa Cruz de Tenerife | `ciudad-santa-cruz` | [REVISAR] | 2169 | «PLAZA DE LA CANDELARIA O DE LA REPÚBLICA» | década de 1930 | postal | 495619 | ¿se ven el castillo de San Cristóbal o el palacio de Carta? |
| 55 | Santa Cruz de Tenerife | `ciudad-santa-cruz` | [REVISAR] | 2170 | «PLAZA DE LA CANDELARIA» | década de 1900 | postal | 495620 | ¿se ven el castillo de San Cristóbal o el palacio de Carta? |
| 56 | Santa Cruz de Tenerife | `nucleo-san-andres` | principal | 1440 | «CASTILLO DE SAN ANDRÉS» | 1895–1900 | postal | entre 494890 y 495057 | M5 |
| 57 | Santa Cruz de Tenerife | `nucleo-san-andres` | otra | 2082 | «CASTILLO DE SAN ANDRÉS» | década de 1890 | postal | 495532 | la 2084 la repite |
| 58 | Santa Cruz de Tenerife | `iglesia-concepcion` | otra | 802 | «SANTA CRUZ, CASAS COLONIALES E IGLESIA DE LA CONCEPCIÓN» | 1870–1875 | sin autor | entre 494252 y 494419 |  |
| 59 | Santa Cruz de Tenerife | `iglesia-concepcion` | otra | 7550 | «LA CONCEPCIÓN» | 1864–1868 | sin autor | 511905 | en la BVPB, signatura 7551; estereoscopía |
| 60 | Santa Cruz de Tenerife | `ciudad-santa-cruz` | otra | 2089 | «PANORÁMICA DE SANTA CRUZ» | 1893 | Carl Norman (1861–1936) | 495539 |  |
| 61 | Santa Cruz de Tenerife | `ciudad-santa-cruz` | otra | 2138 | «SANTA CRUZ DESDE EL MUELLE, ENTRADA A LA CIUDAD» | 1893 | Carl Norman (1861–1936) | 495588 |  |
| 62 | Santa Cruz de Tenerife | `nucleo-taganana` | [REVISAR] | 1789 | «CAMINO DE TAGANANA» | 1900–1905 | postal | 495239 | ¿qué pueblo es? |
| 63 | San Cristóbal de La Laguna | `plaza-adelantado-laguna` | principal | 1463 | «LA LAGUNA, FUENTE DE LA PLAZA DEL ADELANTADO» | 1890–1895 | postal | 494913 | M6 |
| 64 | San Cristóbal de La Laguna | `plaza-adelantado-laguna` | otra | 2459 | «AYUNTAMIENTO Y PLAZA DEL ADELANTADO» | 1910–1915 | postal | 495909 |  |
| 65 | San Cristóbal de La Laguna | `plaza-adelantado-laguna` | otra | 2442 | «FUENTE Y PLAZA DEL ADELANTADO» | 1910–1915 | José González Rivero, «Foto Rivero» (1886–1933) | 495892 |  |
| 66 | San Cristóbal de La Laguna | `casa-lercaro` | principal | 1470 | «CASA LERCARO» | década de 1930 | postal | 494920 | M7 |
| 67 | San Cristóbal de La Laguna | `catedral-laguna` | otra | 2455 | «PLAZA DE LA CATEDRAL» | 1910–1915 | postal | 495905 |  |
| 68 | San Cristóbal de La Laguna | `ciudad-laguna` | otra | 2471 | «LA LAGUNA, DRAGO DEL SEMINARIO» | 1900–1905 | postal; editor: Bazar Francés | 495921 (abierta) |  |
| 69 | San Cristóbal de La Laguna | `palacio-nava-laguna` | otra | 2432 | «PALACIO DE NAVA» | 1910–1915 | postal | 495882 |  |
| 70 | San Cristóbal de La Laguna | `anaga` | otra | 3879 | «EN EL MONTE DE LAS MERCEDES» | 1893 | Carl Norman (1861–1936) | 497329 |  |
| 71 | El Rosario | `bosque-esperanza` | principal | 1571 | «LA ESPERANZA, BOSQUE» | 1905–1910 | postal; editor: Centro de Propaganda y Fomento del Turismo | 495021 |  |

### B5 · El noroeste y el oeste (14)

| # | Municipio | Ficha de la app | Uso | FEDAC | Título | Fecha | Autor o editor | Registro BVPB | Nota |
|---|---|---|---|---|---|---|---|---|---|
| 72 | Icod de los Vinos | `icod` | principal | 7913 | «DRAGO» | 1893 | Carl Norman (1861–1936) | 512267 o 512266 | NO1 |
| 73 | Icod de los Vinos | `icod` | otra | 1726 | «DRAGO DE ICOD» | 1890–1895 | postal | 495176 |  |
| 74 | Icod de los Vinos | `icod` | otra | 1754 | «DRAGO DE ICOD» | 1895–1900 | postal | 495204 |  |
| 75 | Icod de los Vinos | `ciudad-icod` | otra | 1730 | «ICOD Y EL TEIDE NEVADO» | 1893 | Carl Norman (1861–1936) | 495180 |  |
| 76 | Icod de los Vinos | `iglesia-san-marcos-icod` | otra | 1576 | «IGLESIA, DRAGO Y PLÁTANOS» | 1915–1920 | postal | 495026 |  |
| 77 | Icod de los Vinos | `ciudad-icod` | otra | 8683 | «PLAZA DE LA PILA» | 1893 | Carl Norman (1861–1936) | 513037 o 513036 |  |
| 78 | Icod de los Vinos | `ciudad-icod` | otra | 7555 | «PALMERAS Y DRAGOS» | 1864–1868 | sin autor | 511910 | en la BVPB, signatura 7556; estereoscopía |
| 79 | Garachico | `ciudad-garachico` | principal | 7910 | «ROQUE DE GARACHICO» | 1893 | Carl Norman (1861–1936) | 512264 o 512263 | NO2 |
| 80 | Garachico | `ciudad-garachico` | otra | 536 | «CARRETERA DE LA COSTA Y ROQUE DE GARACHICO» | 1893 | Carl Norman (1861–1936) | hacia 494129 |  |
| 81 | Garachico | `ciudad-garachico` | otra | 3607 | «ROQUE DE GARACHICO» | 1937 | impresa | 497057 |  |
| 82 | Garachico | `ciudad-garachico` | otra | 709 | «GARACHICO» | 1890–1895 | Marcos Baeza Carrillo (1858–1914) | entre 494302 y 494326 |  |
| 83 | Garachico | `ciudad-garachico` | otra | 1673 | «GARACHICO» | 1890–1895 | postal; editor: English Bazar | 495123 |  |
| 84 | Los Silos | `ciudad-silos` | [REVISAR] | 1697 | «ROQUE EN ZONA NORTE DE TENERIFE» | 1910–1915 | postal; editor: Nels (Bruselas) | 495147 | ¿qué roque es? |
| 85 | Guía de Isora | `nucleo-guia-isora` | [REVISAR] | 1556 | «PANORÁMICA DEL TEIDE» | 1900–1905 | postal; editor: Bazar Francés | 495006 | ¿desde dónde está hecha? |

### B6 · El sur y el este (11)

| # | Municipio | Ficha de la app | Uso | FEDAC | Título | Fecha | Autor o editor | Registro BVPB | Nota |
|---|---|---|---|---|---|---|---|---|---|
| 86 | Granadilla de Abona | `el-medano` | principal | 1785 | «EL MÉDANO» | 1890–1895 | postal coloreada | 495235 | S1 |
| 87 | Granadilla de Abona | `ciudad-granadilla` | otra | 1724 | «IGLESIA DE GRANADILLA» | 1925–1930 | postal | 495174 |  |
| 88 | Vilaflor de Chasna | `ciudad-vilaflor` | principal | 1828 | «VILAFLOR. PANORÁMICA» | antes de 1914 | Marcos Baeza Carrillo (1858–1914) | 495278 | S2 |
| 89 | Vilaflor de Chasna | `ciudad-vilaflor` | otra | 1768 | «VILAFLOR» | década de 1900 | postal; editor: Nobrega's English Bazar | 495218 |  |
| 90 | Vilaflor de Chasna | `ciudad-vilaflor` | otra | 1826 | «LLEGADA A VILAFLOR» | década de 1900 | postal | 495276 |  |
| 91 | Vilaflor de Chasna | `ciudad-vilaflor` | otra | 1827 | «CARRETERA DE VILAFLOR» | década de 1920 | postal | 495277 |  |
| 92 | Arico | `ciudad-arico` | principal | 1575 | «IGLESIA DE ARICO» | 1905–1910 | postal | 495025 |  |
| 93 | Güímar | `ciudad-guimar` | principal | 7911 | «PANORÁMICA DE GÜÍMAR» | 1893 | Carl Norman (1861–1936) | 512265 o 512264 | S4 |
| 94 | Güímar | `ciudad-guimar` | otra | 8681 | «ROPA TENDIDA EN LOS LAVADEROS DE CHACAICA» | 1893 | Carl Norman (1861–1936) | 513035 o 513034 |  |
| 95 | Güímar | `ciudad-guimar` | otra | 1592 | «PATIO DEL HOTEL DEL BUEN RETIRO. GÜÍMAR» | 1900 | Marcos Baeza Carrillo (1858–1914) | 495042 |  |
| 96 | Güímar | `ciudad-guimar` | otra | 1367 | «LAVANDERAS DE CHACAICA. GÜÍMAR.» | década de 1910 | postal | entre 494817 y 494984 |  |

### La Biblioteca Nacional (4 registros)

| # | Bloque | Registro BDH | Título | Fecha | Autor o editor | Ficha de la app | Nota |
|---|---|---|---|---|---|---|---|
| 97 | B4 | 0000160606 | La Laguna (Tenerife): Paseo Alonso del Castillo | 1905 | postal; editor: Librería de Sucesor M. Curbelo | `ciudad-laguna` |  |
| 98 | B4 | 0000160557 | La Laguna de Tenerife | 1905 | «Fot. Rivero»: José González Rivero (1886–1933) | `ciudad-laguna` |  |
| 99 | B4 | 0000160559 | [Vistas Santa Cruz de Tenerife y La Laguna] | 1905 | juego de postales; editor: Centro de Propaganda y Fomento del Turismo | — | una fila por postal; que ninguna lleve otro autor |
| 100 | — | 0000160551 | [Tenerife] | 1905 | juego de postales; editor: Nobrega's English Bazar | — | una fila por postal; que ninguna lleve otro autor |
