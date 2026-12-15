/* El analizador de JavaScript (acorn), donde lo tenga el entorno de las pruebas.
   El de octubre de 2026 lo traia dentro de eslint
   (/opt/node22/lib/node_modules/eslint/node_modules/acorn); el que se renovo el
   30 de octubre ya no, y lo tiene en /opt/node-tools/node_modules/acorn. Las
   herramientas lo pedian por la primera ruta y, sin el, unas no corrian y otras
   se saltaban sin decirlo lo que lo necesita. Aqui se busca en las dos y, si no
   esta en ninguna, el require normal, que falla diciendo que falta.

   Desde el 15 de diciembre de 2026, primero el de este repositorio
   (tools/vendor/acorn.js, acorn 8.18.0, licencia MIT en
   tools/vendor/LICENSE-acorn.txt): el robot de los horarios corre
   tools/verificar_red.js en GitHub, donde no hay ninguna de las dos rutas, y
   sin acorn no podia rehacer los recorridos (nota 136). Es el dist/acorn.js
   del paquete de npm, letra por letra (sha512 del paquete, el de npm; el
   fichero, igual que el de /opt/node-tools), y no pide nada de fuera. La app no
   lo carga, y no va en la de las tiendas (tools/ no entra en app/www/). */
const fs = require('fs');
const path = require('path');
const SITIOS = [
  path.join(__dirname, 'vendor', 'acorn.js'),
  '/opt/node22/lib/node_modules/eslint/node_modules/acorn',
  '/opt/node-tools/node_modules/acorn',
];
module.exports = require(SITIOS.find(p => fs.existsSync(p)) || 'acorn');
