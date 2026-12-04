# B2 · Desde el aire: un puzzle por municipio, los 31

**Para quién**: una sesión que baje y prepare las fotos aéreas del CNIG. **Léase antes** [`00-COMUN.md`](00-COMUN.md).

**Por qué este bloque va pronto**: es lo que cumple ya lo que pidió Jerome, «un puzzle con cada municipio». De 12 de los
31 municipios no hay ninguna foto antigua a pie de calle que pase la regla (Adeje, Arafo, Arona, Buenavista del Norte,
Candelaria, El Sauzal, El Tanque, Fasnia, La Guancha, San Miguel de Abona, Santiago del Teide y Tegueste), pero el CNIG
tiene toda la isla desde el aire, con permiso.

**Sale**: 31 parejas «antes y ahora» desde el aire (y las de los núcleos de abajo), con su crédito, en
`antes-y-ahora/entregas/B2/`. **Las historias** de cada municipio se escriben en su bloque de zona (`B3` a `B6`); este
bloque añade a cada una la cifra de población de entonces y de hoy.

## 1 · Las fotos

**La fuente**: la Fototeca Digital del CNIG ([visor](https://fototeca.cnig.es/fototeca/)). Autorizada por el CNIG el
3-12-2026 (`../fotos-autorizaciones/README.md`, 1.1): libre, citando la procedencia.

**Lo que tiene de Tenerife** (CNIG, 3-12-2026):
- el **Interministerial** (1973–1986, escala 1:18.000), el **Nacional** (1980–1986, 1:30.000) y el **Quinquenal**
  (1999–2003, 1:40.000), que cubren toda la isla;
- el de **Costas** (1989–1991, 1:5.000), el más detallado, solo de la costa;
- y el **PNOA**: 2005, 2012, 2015, 2018, 2021 y 2024;
- nada anterior al Interministerial (para eso, el CECAF, de pago y pendiente), ni fotos oblicuas.

Los años y las escalas, de la [presentación del CNIG en las JIIDE de 2013](https://www.idee.es/resources/presentaciones/JIIDE13/jueves/31_fototeca%20virtual%20del%20CNIG_presentacion.pdf).

**Cada pareja**:
1. «Antes»: el fotograma del Interministerial que cubre el punto de la tabla (en la costa, mirar también el de Costas,
   1989). Apuntar su ruta en el visor (como `/Vuelos_Historicos/Vuelo_interministerial/HUSO_28/A-0004_1102_038_0002.jp2`)
   y **su año**, el que dé el visor.
2. «Hoy»: el PNOA más reciente que cubra el mismo sitio (2024, si lo hay).
3. El mismo encuadre en las dos, centrado en el punto de la tabla, con el pueblo entero si cabe.
4. **Créditos** (tipo 3): «Obra derivada de VueloInterministerial 1976-1986 CC-BY 4.0 scne.es» y «Obra derivada de PNOA
   2024 CC-BY 4.0 scne.es»; para otro vuelo, el de su fila en `scne.es/productos.php`, copiado tal cual.
5. El fotograma original, fuera del repositorio, con su sha256 en el JSON (`00-COMUN.md`, 3).

## 2 · Los 31 municipios

Los puntos son los de las fichas de la app (`index.html`, medido en `main`, `63cb24e`). El reparto por zonas es una
propuesta del chat, siguiendo las zonas de la J5 («como los gimnasios»).

| Municipio | INE | Ficha de la app | Coordenadas | Su historia, en |
|---|---|---|---|---|
| Adeje | 38001 | `ciudad-adeje` | 28.1221, −16.7338 | `B6` |
| Arafo | 38004 | `ciudad-arafo` | 28.3402, −16.4184 | `B6` |
| Arico | 38005 | `ciudad-arico` | 28.1657, −16.5009 | `B6` |
| Arona | 38006 | `ciudad-arona` | 28.0999, −16.68 | `B1` |
| Buenavista del Norte | 38010 | `ciudad-buenavista` | 28.3718, −16.851 | `B5` |
| Candelaria | 38011 | `ciudad-candelaria` | 28.3513, −16.3694 | `B6` |
| El Rosario | 38032 | `ciudad-rosario` | 28.451, −16.3672 | `B4` |
| El Sauzal | 38041 | `ciudad-sauzal` | 28.4793, −16.4345 | `B3` |
| El Tanque | 38044 | `ciudad-tanque` | 28.3562, −16.7792 | `B5` |
| Fasnia | 38012 | `ciudad-fasnia` | 28.2366, −16.4409 | `B6` |
| Garachico | 38015 | `ciudad-garachico` | 28.3755, −16.7627 | `B5` |
| Granadilla de Abona | 38017 | `ciudad-granadilla` | 28.1218, −16.5775 | `B6` |
| Guía de Isora | 38019 | `nucleo-guia-isora` | 28.2111, −16.7788 | `B5` |
| Güímar | 38020 | `ciudad-guimar` | 28.3106, −16.4126 | `B6` |
| Icod de los Vinos | 38022 | `ciudad-icod` | 28.3671, −16.7138 | `B5` |
| La Guancha | 38018 | `ciudad-guancha` | 28.3729, −16.6534 | `B5` |
| La Matanza de Acentejo | 38025 | `ciudad-matanza` | 28.4481, −16.458 | `B3` |
| La Orotava | 38026 | `ciudad-orotava` | 28.3915, −16.5226 | `B3` |
| La Victoria de Acentejo | 38051 | `ciudad-victoria` | 28.434, −16.4709 | `B3` |
| Los Realejos | 38031 | `ciudad-realejos` | 28.3852, −16.5841 | `B3` |
| Los Silos | 38042 | `ciudad-silos` | 28.3655, −16.8169 | `B5` |
| Puerto de la Cruz | 38028 | `ciudad-puerto-cruz` | 28.416, −16.5506 | `B3` |
| San Cristóbal de La Laguna | 38023 | `ciudad-laguna` | 28.4879, −16.3159 | `B4` |
| San Juan de la Rambla | 38034 | `ciudad-san-juan-rambla` | 28.3935, −16.6492 | `B3` |
| San Miguel de Abona | 38035 | `ciudad-san-miguel` | 28.0968, −16.616 | `B6` |
| Santa Cruz de Tenerife | 38038 | `ciudad-santa-cruz` | 28.4671, −16.2472 | `B4` |
| Santa Úrsula | 38039 | `ciudad-santa-ursula` | 28.4252, −16.4915 | `B3` |
| Santiago del Teide | 38040 | `ciudad-santiago-teide` | 28.2974, −16.8155 | `B5` |
| Tacoronte | 38043 | `ciudad-tacoronte` | 28.4808, −16.4127 | `B3` |
| Tegueste | 38046 | `ciudad-tegueste` | 28.5228, −16.3379 | `B4` |
| Vilaflor de Chasna | 38052 | `ciudad-vilaflor` | 28.1589, −16.637 | `B6` |

## 3 · Y los núcleos y sitios, «municipio y más»

| Sitio | Ficha de la app | Coordenadas | Por qué |
|---|---|---|---|
| Los Cristianos | `nucleo-los-cristianos` | 28.0489, −16.7116 | La J1 (`B1`) |
| Playa de las Américas | `playa-americas` | 28.062, −16.7342 | El despegue del turismo del sur (`B1`) |
| Las Galletas | `nucleo-las-galletas` | 28.0072, −16.654 | Núcleo de Arona (`B1`) |
| El Médano | `el-medano` | 28.0443, −16.5384 | Tiene postal antigua que pasa (`B6`) |
| San Andrés | `nucleo-san-andres` | 28.50550, −16.19250 | Tiene postal del castillo (`B4`) |
| Taganana | `nucleo-taganana` | 28.5606, −16.2182 | Tiene postal (`B4`) |
| Pirámides de Güímar | `piramides-guimar` | 28.3208, −16.4138 | Su historia: mito y ciencia (`B6`) |
| Basílica de Candelaria | `candelaria` | 28.3525, −16.3700 | La plaza y la basílica, de 1982 a hoy (`B6`) |

## 4 · La cifra de población, de entonces y de hoy

A cada pareja, una frase con dos cifras: cuánta gente vivía en el municipio el año del fotograma y cuánta hoy. Es el «antes
y ahora» en una línea, y da que pensar.
- **Entonces**: el censo más cercano al año del fotograma (el de 1981, si es de 1980 a 1986). El INE publica la «población
  de hecho» de cada municipio desde 1900 hasta 1991, por provincias (la de Las Palmas es su
  [tabla 3068](https://www.ine.es/jaxiT3/files/t/en/csv/3068.csv); se busca la de Santa Cruz de Tenerife). El ISTAC tiene
  la evolución de la población de Canarias desde 1768
  ([ISTAC](https://www.gobiernodecanarias.org/istac/.content/noticias/estadistica-evolucion-historica-poblacion-canarias.html)).
- **Hoy**: las cifras oficiales del padrón del último año publicado (INE o ISTAC).
- **Ojo**: la población «de hecho» de un censo antiguo y la del padrón de hoy no se cuentan igual. Se dice en la frase
  («en el censo de 1981…»; «según el padrón de 2025…»).

**Para pensar** (propuesta, para todas las parejas): «Busque en la foto antigua dónde está hoy su hotel, su calle o su
playa. ¿Qué había allí?»

## 5 · Lo que entrega este bloque

- En `antes-y-ahora/entregas/B2/`: un JSON por pareja (`00-COMUN.md`, 5), con la ruta y el año de cada fotograma, sus dos
  créditos y la frase de población con sus dos fuentes; y las copias de trabajo de las fotos.
- Un `ENTREGA.md` con los municipios hechos, los que no (y por qué) y las parejas que necesitan otro vuelo.
