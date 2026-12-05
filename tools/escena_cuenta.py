#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""La escena de la pagina de la cuenta (nota 105, 5 de diciembre de 2026): el Teide de noche sobre el mar de nubes,
con la luna baja junto a la ultima luz. El mundo del emblema de la bienvenida, dibujado en vectores: no pide nada
a la red y pesa unos 14 KB.

    python3 tools/escena_cuenta.py              la escribe en index.html, entre sus dos marcas
    python3 tools/escena_cuenta.py --comprobar  solo comprueba que index.html lleva la que sale de aqui (auditar.sh)

No se edita a mano en index.html: se cambia aqui y se vuelve a pasar.

COMO ESTA HECHA
  Siete capas, una encima de otra. Las seis que son SVG ocupan el ancho de la escena y llevan el mismo dibujo de
  390 x 560 unidades, anclado abajo y en el centro (viewBox y preserveAspectRatio):
    ac-fondo          el cielo y la ultima luz (quieta)
    ac-estrellas      el campo de estrellas (aparece al abrir la pagina)
    ac-titilan        ocho estrellas que titilan: son <i>, no SVG, y el navegador las apaga y las enciende sin
                      repintar nada. Su caja es la de esas 390 x 560 unidades, y van puestas en tantos por ciento
    ac-luna           la luna creciente (sube al abrir)
    ac-nubes-atras    el mar de nubes de detras del monte (deriva)
    ac-monte          el Teide, con Pico Viejo a su izquierda (quieto)
    ac-nubes-delante  el mar de nubes de delante (deriva)
  Lo que se mueve va en su propia capa para que moverlo no obligue a repintar las demas: el desenfoque de las
  nubes se calcula una vez. Los movimientos y el tamaño estan en la hoja de estilo de index.html («LA CUENTA, UNA
  PÁGINA»): el alto de las 560 unidades es --ac-h, que sale del alto que tenga la escena.
  El dibujo mide 390 x 560, pero se dibuja mas alla por los lados (de X0 a X1) y por arriba (el cielo y las
  estrellas empiezan en -140 y siguen por encima): en una pantalla mas ancha que el dibujo, o con el dibujo
  encogido, lo que sobra se rellena con ese dibujo de mas.
  Cada SVG lleva sus propias definiciones (degradados, filtros, mascaras): ninguna capa depende de otra.
  Cada SVG recorta en su caja y solo es tan alto como lo que lleva (su viewBox empieza donde empieza lo suyo y
  acaba, como todos, en 560; --alto se lo dice a la hoja de estilo): la capa de la luna o la de unas nubes es una
  franja, no la escena entera, y al navegador le cuesta poca memoria componerlas.
  Las estrellas salen de un generador con semilla fija (solo se le pide random(), que da lo mismo en todas las
  versiones de Python): el cielo es el mismo en cada pasada.
"""
import os
import random
import sys

X0, X1 = -500, 890            # hasta donde se dibuja, a cada lado de la caja (0..390)
ANCHO = X1 - X0
MARCA_A = '    <!-- LA ESCENA: la escribe tools/escena_cuenta.py. No se edita a mano: se cambia allí y se vuelve a pasar. -->\n'
MARCA_Z = '    <!-- /LA ESCENA -->\n'

# El monte. De izquierda a derecha: la falda larga, el hombro de Pico Viejo, la ladera, La Rambleta, el Piton y la
# cima; y lo mismo, mas corto, al bajar. Las dos faldas siguen por debajo del mar de nubes, fuera de la caja.
MONTE = ('M -70 527 C -30 522, 0 517, 30 511 C 80 500, 118 487, 150 471 C 162 465, 170 460, 178 456.5 '
         'C 185 453.5, 192 453.5, 198 450 C 207 444, 215 435, 222 427.5 C 224.5 425, 226.5 424, 228.5 422.8 '
         'C 231.5 420.6, 233.5 417.4, 236.5 416.4 C 238.5 415.7, 241.5 415.7, 243.5 416.4 C 246.5 417.4, 248.5 420.6, 251.5 422.8 '
         'C 253.5 424, 255.5 425.2, 258 427.5 C 268 438.5, 282 451, 300 463 C 324 478.5, 356 493, 400 505.5 '
         'C 440 515, 480 521, 530 526 L 530 600 L -70 600 Z')
# El filo de luz de la ladera que mira a la ultima luz, de la falda a la cima
FILO = ('M 118 487 C 131 481, 141 475.5, 150 471 C 162 465, 170 460, 178 456.5 C 185 453.5, 192 453.5, 198 450 '
        'C 207 444, 215 435, 222 427.5 C 224.5 425, 226.5 424, 228.5 422.8 C 231.5 420.6, 233.5 417.4, 236.5 416.4')
# Las que titilan: sitios elegidos, lejos de la luna (62, 438) y por encima del monte. x, y, radio, brillo
TITILAN = [(41, 262, 1.0, .9), (118, 318, .8, .8), (171, 226, 1.1, .95), (226, 342, .8, .85),
           (289, 276, 1.0, .9), (341, 356, .9, .8), (318, 178, 1.1, .9), (92, 152, .9, .85)]


def n(v):
    """un numero, corto"""
    s = ('%.1f' % v).rstrip('0').rstrip('.')
    return '0' if s in ('-0', '') else s


def escena():
    """el trozo de index.html, con sus dos marcas"""
    rnd = random.Random(1909)     # 1909: la ultima erupcion de Tenerife (el Chinyero)

    def entre(a, b):
        return a + (b - a) * rnd.random()

    def uno(lista):
        return lista[int(rnd.random() * len(lista))]

    # las estrellas: una tesela de 390 x 470 que se repite
    estrellas = []
    for _ in range(88):
        x, y = entre(3, 387), entre(3, 467)
        r = uno([0.5, 0.55, 0.6, 0.65, 0.7, 0.8, 0.9, 1, 1.2])
        o = entre(0.35, 0.95)
        color = uno(['#FFFFFF', '#FFFFFF', '#FFFFFF', '#F3EBDD', '#F5C76B', '#DCE6FF'])
        estrellas.append('<circle cx="%s" cy="%s" r="%s" fill="%s" opacity="%s"/>' % (n(x), n(y), r, color, ('%.2f' % o).lstrip('0')))

    titilan = []
    for x, y, r, o in TITILAN:
        titilan.append('<i style="left:%s%%;top:%s%%;--r:%s;--o:%s;animation-delay:-%ss"></i>' % (
            n(x / 390 * 100), n(y / 560 * 100), r, ('%.2f' % o).lstrip('0'), n(entre(0, 4.4))))

    # las nubes: dos bandas de elipses, de lado a lado
    def banda(cy, rx, ry, paso, vaiven):
        out, x = [], X0 - 20
        while x < X1 + 60:
            out.append('<ellipse cx="%s" cy="%s" rx="%s" ry="%s"/>' % (
                n(x), n(cy + entre(-vaiven, vaiven)), n(rx + entre(-14, 14)), n(ry + entre(-2.5, 2.5))))
            x += paso + entre(-10, 10)
        return ''.join(out)

    atras = banda(501, 88, 16, 96, 3)
    delante = banda(533, 104, 23, 102, 4)

    def svg(clase, desde, defs, dentro):
        # de «desde» a 560, que es donde acaban todas. Cada capa lleva sus propias definiciones (degradados,
        # filtros, mascaras): ninguna depende de otra
        return ('<svg class="auth-capa %s" viewBox="0 %d 390 %d" preserveAspectRatio="xMidYMax meet" style="--alto:%d" focusable="false"><defs>%s</defs>%s</svg>'
                % (clase, desde, 560 - desde, 560 - desde, defs, dentro))

    def suave(nombre):
        return ('<filter id="%s" filterUnits="userSpaceOnUse" x="%s" y="460" width="%s" height="130"><feGaussianBlur stdDeviation="3.4"/></filter>'
                % (nombre, X0 - 40, ANCHO + 80))

    capas = [
        svg('ac-fondo', -140,
            '<linearGradient id="ac-cielo" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="560"><stop offset="0" stop-color="#04060B"/><stop offset=".55" stop-color="#0A0F1E"/><stop offset=".84" stop-color="#171B33"/><stop offset="1" stop-color="#2B2333"/></linearGradient>'
            '<radialGradient id="ac-luz" gradientUnits="userSpaceOnUse" cx="58" cy="508" r="210"><stop offset="0" stop-color="#FFB45A" stop-opacity=".66"/><stop offset=".34" stop-color="#FF9E3D" stop-opacity=".24"/><stop offset="1" stop-color="#FF9E3D" stop-opacity="0"/></radialGradient>',
            '<rect x="%s" y="-600" width="%s" height="1160" fill="url(#ac-cielo)"/>'
            '<rect x="-160" y="290" width="440" height="270" fill="url(#ac-luz)"/>' % (X0, ANCHO)),
        svg('ac-estrellas', -140,
            '<pattern id="ac-campo" patternUnits="userSpaceOnUse" width="390" height="470">%s</pattern>'
            '<linearGradient id="ac-horizonte" gradientUnits="userSpaceOnUse" x1="0" y1="340" x2="0" y2="470"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>'
            '<mask id="ac-apaga" maskUnits="userSpaceOnUse" x="%s" y="-470" width="%s" height="940"><rect x="%s" y="-470" width="%s" height="940" fill="url(#ac-horizonte)"/></mask>'
            % (''.join(estrellas), X0, ANCHO, X0, ANCHO),
            '<rect x="%s" y="-470" width="%s" height="940" fill="url(#ac-campo)" mask="url(#ac-apaga)"/>' % (X0, ANCHO)),
        '<div class="auth-capa ac-titilan">' + ''.join(titilan) + '</div>',
        svg('ac-luna', 372,
            '<filter id="ac-halo" filterUnits="userSpaceOnUse" x="2" y="378" width="120" height="120"><feGaussianBlur stdDeviation="9"/></filter>'
            '<mask id="ac-creciente" maskUnits="userSpaceOnUse" x="32" y="408" width="60" height="60"><circle cx="62" cy="438" r="12" fill="#fff"/><circle cx="68" cy="434.2" r="10.8" fill="#000"/></mask>',
            '<circle cx="62" cy="438" r="19" fill="#F5C76B" opacity=".26" filter="url(#ac-halo)"/>'
            '<rect x="32" y="408" width="60" height="60" fill="#F7D07A" mask="url(#ac-creciente)"/>'),
        svg('ac-nubes-atras', 460,
            '<linearGradient id="ac-nube-a" gradientUnits="userSpaceOnUse" x1="0" y1="484" x2="0" y2="524"><stop offset="0" stop-color="#D2B48F" stop-opacity=".6"/><stop offset="1" stop-color="#232A42" stop-opacity=".88"/></linearGradient>'
            + suave('ac-suave-a'),
            '<g fill="url(#ac-nube-a)" filter="url(#ac-suave-a)">' + atras + '</g>'),
        svg('ac-monte', 408,
            '<linearGradient id="ac-monte" gradientUnits="userSpaceOnUse" x1="0" y1="416" x2="0" y2="560"><stop offset="0" stop-color="#1C2339"/><stop offset="1" stop-color="#0A0E19"/></linearGradient>'
            '<linearGradient id="ac-monte-luz" gradientUnits="userSpaceOnUse" x1="96" y1="0" x2="262" y2="0"><stop offset="0" stop-color="#FFB45A" stop-opacity=".36"/><stop offset=".42" stop-color="#FFB45A" stop-opacity=".17"/><stop offset=".72" stop-color="#FFB45A" stop-opacity=".05"/><stop offset="1" stop-color="#FFB45A" stop-opacity="0"/></linearGradient>'
            '<linearGradient id="ac-filo" gradientUnits="userSpaceOnUse" x1="118" y1="487" x2="236" y2="416"><stop offset="0" stop-color="#F5C76B" stop-opacity="0"/><stop offset=".3" stop-color="#F5C76B" stop-opacity=".95"/><stop offset="1" stop-color="#F5C76B" stop-opacity=".22"/></linearGradient>',
            '<path d="%s" fill="url(#ac-monte)"/><path d="%s" fill="url(#ac-monte-luz)"/>'
            '<path d="%s" fill="none" stroke="url(#ac-filo)" stroke-width="1.3" stroke-linecap="round"/>' % (MONTE, MONTE, FILO)),
        svg('ac-nubes-delante', 484,
            '<linearGradient id="ac-nube-b" gradientUnits="userSpaceOnUse" x1="0" y1="506" x2="0" y2="560"><stop offset="0" stop-color="#9A9DB6" stop-opacity=".72"/><stop offset=".48" stop-color="#1B2134" stop-opacity=".97"/><stop offset="1" stop-color="#0F121B"/></linearGradient>'
            + suave('ac-suave-b'),
            '<g fill="url(#ac-nube-b)" filter="url(#ac-suave-b)">' + delante + '</g>'),
    ]
    return (MARCA_A +
            '    <div class="auth-escena" id="auth-escena" aria-hidden="true">\n'
            '      ' + '\n      '.join(capas) + '\n'
            '      <div class="auth-marca" data-sin-traducir="marca">Tenerife Go</div>\n'
            '    </div>\n' +
            MARCA_Z)


def main():
    raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    ruta = os.path.join(raiz, 'index.html')
    with open(ruta, encoding='utf-8', newline='') as f:
        html = f.read()
    if html.count(MARCA_A) != 1 or html.count(MARCA_Z) != 1 or html.index(MARCA_Z) < html.index(MARCA_A):
        print('*** escena_cuenta.py: index.html no tiene las dos marcas de la escena (una vez cada una, y en su orden) ***')
        return 1
    a, z = html.index(MARCA_A), html.index(MARCA_Z) + len(MARCA_Z)
    nueva = escena()
    capas = nueva.count('class="auth-capa ')
    if html[a:z] == nueva:
        print('escena de la cuenta: index.html lleva la que sale de aqui (%d capas, %d bytes)' % (capas, len(nueva.encode('utf-8'))))
        return 0
    if '--comprobar' in sys.argv[1:]:
        print('*** escena_cuenta.py: la escena de index.html no es la que sale de aqui. O se toco a mano, o se cambio '
              'esta herramienta y falta pasarla: python3 tools/escena_cuenta.py ***')
        return 1
    with open(ruta, 'w', encoding='utf-8', newline='') as f:
        f.write(html[:a] + nueva + html[z:])
    print('escena de la cuenta: escrita en index.html (%d capas, %d bytes)' % (capas, len(nueva.encode('utf-8'))))
    return 0


if __name__ == '__main__':
    sys.exit(main())
