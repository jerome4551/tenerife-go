# Lo que falta bajar del CNIG (B1 y B2)

Para una sesión con internet (Claude Code, o un chat con el acceso de los programas a internet encendido). Autorización:
`../../../fotos-autorizaciones/README.md`, 1.1 (CNIG, 3-12-2026). Formato y pasos: `../../00-COMUN.md`, 3.

## Por cada fila, dos fotos

1. **Antes**: el fotograma del vuelo de la columna que cubre el punto (si ya está, ese). Apuntar en el JSON su ruta
   (`antigua.fotograma`) y su año (`antigua.año`), el que dé el visor.
2. **Hoy**: el PNOA de 2024 del mismo sitio.
3. **Los originales, fuera del repositorio** (pesan cientos de megas), con su nombre, tamaño y sha256 en
   `antigua.original` y `hoy.original`.
4. **El mismo encuadre** en las dos, centrado en el punto, con el pueblo entero si cabe. Los fotogramas antiguos no
   están ortorrectificados: alinear a mano con tres o cuatro puntos fijos (el muelle, una iglesia, un cruce).
5. **Copia de trabajo**: JPEG, lado largo 2000 px, calidad 90, sin metadatos (comprobarlo), y una miniatura de 400 px; en
   `fotos/<id>-antigua.jpg` y `fotos/<id>-hoy.jpg` de su bloque, con su sha256 en `fichero` y `sha256`.
6. **Crédito**: el del Interministerial y el del PNOA 2024 ya están; para Costas, Nacional o Quinquenal, el tipo 3 de su
   fila en `scne.es/productos.php`, copiado tal cual.
7. Si el año del fotograma no es de 1980 a 1986, cambiar la frase de población al censo más cercano (`B2`, apartado 4).

Los enlaces del visor llevan el punto en coordenadas EPSG:3857 (zoom 15); si el visor no los abre, buscar por las
coordenadas de la columna.

| Puzzle | Sitio | Punto | Visor | Vuelo antiguo | Nota |
|---|---|---|---|---|---|
| `aa-arona-aire` | Arona | 28.09990, -16.68000 | [visor](https://fototeca.cnig.es/fototeca?center=-1856809.1,3261574.7&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-las-americas-aire` | Playa de las Américas | 28.06200, -16.73420 | [visor](https://fototeca.cnig.es/fototeca?center=-1862842.6,3256792.8&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-las-galletas-aire` | Las Galletas | 28.00720, -16.65400 | [visor](https://fototeca.cnig.es/fototeca?center=-1853914.8,3249881.6&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor | En la costa: mirar también el de Costas (1989). |
| `aa-los-cristianos-aire-1982` | Los Cristianos | 28.04890, -16.71160 | [visor](https://fototeca.cnig.es/fototeca?center=-1860326.8,3255140.4&zoom=15&srs=EPSG:3857) | Interministerial 1982: `/Vuelos_Historicos/Vuelo_interministerial/HUSO_28/A-0004_1102_038_0002.jp2` |  |
| `aa-los-cristianos-aire-1984` | Los Cristianos | 28.04890, -16.71160 | [visor](https://fototeca.cnig.es/fototeca?center=-1860326.8,3255140.4&zoom=15&srs=EPSG:3857) | Nacional 1984: `/Vuelos_Historicos/Vuelo_Nacional/HUSO_28/A-0005_1118-1124_00L_0005_cog.tif` | Propuesta del chat: un «antes» más de Los Cristianos (lo decide Jerome). |
| `aa-los-cristianos-aire-1989` | Los Cristianos | 28.04890, -16.71160 | [visor](https://fototeca.cnig.es/fototeca?center=-1860326.8,3255140.4&zoom=15&srs=EPSG:3857) | Costas 1989: `/Vuelos_Historicos/vuelo89/1102/0110200186904.ecw y /Vuelos_Historicos/vuelo89/1102/0110200186906.ecw` | El de Costas (1:5.000) es el más detallado. Son dos fotogramas: mirar cuál cubre el pueblo entero. |
| `aa-los-cristianos-aire-2002` | Los Cristianos | 28.04890, -16.71160 | [visor](https://fototeca.cnig.es/fototeca?center=-1860326.8,3255140.4&zoom=15&srs=EPSG:3857) | Quinquenal 2002: `/Vuelos_Historicos/vuelo_quinquenal/HUSO_28/A-0007_1102_001_8996_cog.tif` | Propuesta del chat: un «antes» más de Los Cristianos (lo decide Jerome). |
| `aa-adeje-aire` | Adeje | 28.12210, -16.73380 | [visor](https://fototeca.cnig.es/fototeca?center=-1862798.1,3264376.5&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor | Cerca de la costa: mirar también el de Costas (1989). |
| `aa-arafo-aire` | Arafo | 28.34020, -16.41840 | [visor](https://fototeca.cnig.es/fototeca?center=-1827687.9,3291933.3&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-arico-aire` | Arico | 28.16570, -16.50090 | [visor](https://fototeca.cnig.es/fototeca?center=-1836871.8,3269880.9&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-buenavista-aire` | Buenavista del Norte | 28.37180, -16.85100 | [visor](https://fototeca.cnig.es/fototeca?center=-1875844.7,3295930.6&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor | Cerca de la costa: mirar también el de Costas (1989). |
| `aa-candelaria-aire` | Candelaria | 28.35130, -16.36940 | [visor](https://fototeca.cnig.es/fototeca?center=-1822233.3,3293337.3&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor | Cerca de la costa: mirar también el de Costas (1989). |
| `aa-el-medano-aire` | El Médano | 28.04430, -16.53840 | [visor](https://fototeca.cnig.es/fototeca?center=-1841046.3,3254560.2&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor | En la costa: mirar también el de Costas (1989). |
| `aa-fasnia-aire` | Fasnia | 28.23660, -16.44090 | [visor](https://fototeca.cnig.es/fototeca?center=-1830192.6,3278836.5&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-garachico-aire` | Garachico | 28.37550, -16.76270 | [visor](https://fototeca.cnig.es/fototeca?center=-1866015.2,3296398.8&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor | Cerca de la costa: mirar también el de Costas (1989). |
| `aa-granadilla-aire` | Granadilla de Abona | 28.12180, -16.57750 | [visor](https://fototeca.cnig.es/fototeca?center=-1845398.9,3264338.7&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-guancha-aire` | La Guancha | 28.37290, -16.65340 | [visor](https://fototeca.cnig.es/fototeca?center=-1853848.0,3296069.8&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-guia-isora-aire` | Guía de Isora | 28.21110, -16.77880 | [visor](https://fototeca.cnig.es/fototeca?center=-1867807.5,3275614.8&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-guimar-aire` | Güímar | 28.31060, -16.41260 | [visor](https://fototeca.cnig.es/fototeca?center=-1827042.3,3288190.1&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-icod-aire` | Icod de los Vinos | 28.36710, -16.71380 | [visor](https://fototeca.cnig.es/fototeca?center=-1860571.7,3295336.0&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-laguna-aire` | San Cristóbal de La Laguna | 28.48790, -16.31590 | [visor](https://fototeca.cnig.es/fototeca?center=-1816277.7,3310627.2&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-matanza-aire` | La Matanza de Acentejo | 28.44810, -16.45800 | [visor](https://fototeca.cnig.es/fototeca?center=-1832096.2,3305587.3&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-orotava-aire` | La Orotava | 28.39150, -16.52260 | [visor](https://fototeca.cnig.es/fototeca?center=-1839287.4,3298423.3&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-piramides-guimar-aire` | Pirámides de Güímar | 28.32080, -16.41380 | [visor](https://fototeca.cnig.es/fototeca?center=-1827175.9,3289479.9&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-puerto-cruz-aire` | Puerto de la Cruz | 28.41600, -16.55060 | [visor](https://fototeca.cnig.es/fototeca?center=-1842404.4,3301523.8&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor | Cerca de la costa: mirar también el de Costas (1989). |
| `aa-realejos-aire` | Los Realejos | 28.38520, -16.58410 | [visor](https://fototeca.cnig.es/fototeca?center=-1846133.6,3297626.1&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-rosario-aire` | El Rosario | 28.45100, -16.36720 | [visor](https://fototeca.cnig.es/fototeca?center=-1821988.4,3305954.5&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-san-andres-aire` | San Andrés | 28.50550, -16.19250 | [visor](https://fototeca.cnig.es/fototeca?center=-1802540.9,3312856.6&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor | En la costa: mirar también el de Costas (1989). |
| `aa-san-juan-rambla-aire` | San Juan de la Rambla | 28.39350, -16.64920 | [visor](https://fototeca.cnig.es/fototeca?center=-1853380.5,3298676.3&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-san-miguel-aire` | San Miguel de Abona | 28.09680, -16.61600 | [visor](https://fototeca.cnig.es/fototeca?center=-1849684.7,3261183.5&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-santa-cruz-aire` | Santa Cruz de Tenerife | 28.46710, -16.24720 | [visor](https://fototeca.cnig.es/fototeca?center=-1808630.0,3307993.1&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor | Cerca de la costa: mirar también el de Costas (1989). |
| `aa-santa-ursula-aire` | Santa Úrsula | 28.42520, -16.49150 | [visor](https://fototeca.cnig.es/fototeca?center=-1835825.4,3302688.3&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-santiago-teide-aire` | Santiago del Teide | 28.29740, -16.81550 | [visor](https://fototeca.cnig.es/fototeca?center=-1871892.9,3286521.1&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-sauzal-aire` | El Sauzal | 28.47930, -16.43450 | [visor](https://fototeca.cnig.es/fototeca?center=-1829480.2,3309538.1&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-silos-aire` | Los Silos | 28.36550, -16.81690 | [visor](https://fototeca.cnig.es/fototeca?center=-1872048.7,3295133.6&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor | Cerca de la costa: mirar también el de Costas (1989). |
| `aa-tacoronte-aire` | Tacoronte | 28.48080, -16.41270 | [visor](https://fototeca.cnig.es/fototeca?center=-1827053.4,3309728.0&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-taganana-aire` | Taganana | 28.56060, -16.21820 | [visor](https://fototeca.cnig.es/fototeca?center=-1805401.8,3319838.2&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor | En la costa: mirar también el de Costas (1989). |
| `aa-tanque-aire` | El Tanque | 28.35620, -16.77920 | [visor](https://fototeca.cnig.es/fototeca?center=-1867852.0,3293957.1&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-tegueste-aire` | Tegueste | 28.52280, -16.33790 | [visor](https://fototeca.cnig.es/fototeca?center=-1818726.7,3315048.2&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-victoria-aire` | La Victoria de Acentejo | 28.43400, -16.47090 | [visor](https://fototeca.cnig.es/fototeca?center=-1833532.2,3303802.3&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
| `aa-vilaflor-aire` | Vilaflor de Chasna | 28.15890, -16.63700 | [visor](https://fototeca.cnig.es/fototeca?center=-1852022.4,3269022.3&zoom=15&srs=EPSG:3857) | Interministerial: elegir en el visor |  |
