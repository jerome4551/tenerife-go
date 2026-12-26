// El puente de los precios de las gasolineras. Qué hace, por qué y quién puede llamarlo: logica.mjs.
import { atender } from './logica.mjs';

Deno.serve((req: Request) => atender(req));
