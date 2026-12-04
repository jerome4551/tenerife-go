#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probar_revisar_rumano.py — lo que revisar_rumano.py tiene que decir, caso a caso.

revisar_rumano.py decide si un texto rumano se entrega. Si una de sus reglas
se afloja o se rompe, nada lo dice: da verde, que es lo que da siempre. Aqui
va cada regla tocada con un texto que tiene que pasar y otro que no, para que
el dia que cambie se vea.

    python3 tools/probar_revisar_rumano.py

Sale con 1 si un caso no da lo que se espera.

LO QUE FIJA (nota 104, 4 de diciembre de 2026)
  · Las fechas van sin «de», tambien a final de frase: «…și 25 decembrie.»
    El mes llegaba con el punto pegado y se leia como un sustantivo contado.
  · La palabra de la bienvenida (WELCOME_PLACES_I18N) trae sus tres formas sin
    {n}, «loc|locuri|de locuri», porque el numero lo pone el codigo. Y tiene
    que traerlas: con «de locuri» sola, un total acabado en 01-19 sale mal.
    En cualquier otra tabla, unas formas sin {n} siguen siendo un error.
  · Lo que NO se ha aflojado, y es a proposito: «ai» se marca siempre como
    tuteo, tambien cuando es el articulo del genitivo («primii turiști ai
    insulei»), y un año delante de un verbo se lee como una cantidad («Din
    2021 face parte»). El rumano de la app evita las dos cosas cambiando la
    frase («primii turiști de pe insulă», «Face parte, din 2021, din…»): asi
    la marca no deja pasar un «ai» que si sea un tú. Si un dia se le enseña
    al revisor a distinguirlos, estos dos casos se cambian aqui con el.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import revisar_rumano as RR   # noqa: E402


def errores(tabla, es, ro):
    R = RR.Informe()
    RR.revisar(es, ro, tabla, R, RR.EXENTOS, plural_ok=(tabla in RR.PLURAL_POR_NUMERO),
               nombres_es=(tabla in RR.TOPONIMOS), palabra=(tabla in RR.PALABRA_CONTADA))
    return R.err


# (lo que se prueba, tabla, castellano, rumano, trozo del error que tiene que salir · None = ni un error)
CASOS = [
    # ── las fechas
    ('una fecha a final de frase', 'places',
     'Abre todos los días, salvo el 1 de enero y el 25 de diciembre.',
     'Deschis zilnic, cu excepția zilelor de 1 ianuarie și 25 decembrie.', None),
    ('una fecha a media frase', 'places',
     'El 25 de diciembre abre de 10:00 a 14:00.', 'Pe 25 decembrie este deschis între 10:00 și 14:00.', None),
    ('una fecha con el mes abreviado', 'places', 'Hasta el 30 de sept.', 'Până pe 30 sept.', None),
    ('una cantidad a final de frase sigue pidiendo «de»', 'places',
     'El parking tiene 25 plazas.', 'Parcarea are 25 locuri.', 'sin «de»'),
    ('una cantidad a media frase sigue pidiendo «de»', 'places',
     'Son 40 minutos a pie.', 'Sunt 40 minute de mers pe jos.', 'sin «de»'),
    ('y con su «de», pasa', 'places', 'Son 40 minutos a pie.', 'Sunt 40 de minute de mers pe jos.', None),
    ('de 2 a 19 no lleva «de»', 'places', 'Son 12 horas.', 'Sunt 12 ore.', None),
    # ── la palabra que se cuenta sola
    ('la bienvenida, con sus tres formas', 'WELCOME_PLACES_I18N', 'lugares', 'loc|locuri|de locuri', None),
    ('la bienvenida, con una sola forma', 'WELCOME_PLACES_I18N', 'lugares', 'de locuri', 'tres formas'),
    ('la bienvenida, con dos formas', 'WELCOME_PLACES_I18N', 'lugares', 'loc|locuri', 'tres formas'),
    ('la bienvenida, con «de» en la forma de 1', 'WELCOME_PLACES_I18N', 'lugares', 'de loc|locuri|de locuri',
     'empieza por «de»'),
    ('unas formas sin {n} en otra tabla', 'UI_TX', 'lugares', 'loc|locuri|de locuri', 'el rumano trae «|»'),
    ('unas formas con {n} donde se elige por el numero', 'GUIA_UI', '{n} lugares en el mapa',
     '{n} loc pe hartă|{n} locuri pe hartă|{n} de locuri pe hartă', None),
    # ── lo que no se ha aflojado
    ('«ai», aunque sea el articulo: se cambia la frase', 'places',
     'Aquí llegaron los primeros turistas de la isla.', 'Aici au venit primii turiști ai insulei.', 'tuteo: «ai»'),
    ('la misma frase, como la dice la app', 'places',
     'Aquí llegaron los primeros turistas de la isla.', 'Aici au venit primii turiști de pe insulă.', None),
    ('«ai» de tú', 'places', 'Si tiene tiempo, suba al mirador.', 'Dacă ai timp, urcă la belvedere.', 'tuteo: «ai»'),
    ('un año delante de un verbo: se cambia la frase', 'places',
     'Desde 2021 forma parte de la red.', 'Din 2021 face parte din rețea.', 'sin «de»'),
    ('la misma frase, como la dice la app', 'places',
     'Desde 2021 forma parte de la red.', 'Face parte, din 2021, din rețea.', None),
    # ── y las letras, por si acaso: la cedilla no es rumana
    ('una ş con cedilla', 'places', 'Y una iglesia.', 'Şi o biserică.', 'cedilla'),
]


def main():
    mal = 0
    for que, tabla, es, ro, esperado in CASOS:
        err = errores(tabla, es, ro)
        if esperado is None:
            bien = not err
            dice = 'pasa' if bien else 'NO PASA: ' + ' · '.join(err)
        else:
            bien = any(esperado in e for e in err)
            dice = ('lo marca' if bien else 'NO LO MARCA (esperaba «%s»): %s' % (esperado, ' · '.join(err) or 'ni un error'))
        mal += 0 if bien else 1
        print('  %s  %-52s %s' % ('OK ' if bien else 'MAL', que, dice))
    print('\n%d casos · %d bien · %d mal' % (len(CASOS), len(CASOS) - mal, mal))
    return 1 if mal else 0


if __name__ == '__main__':
    sys.exit(main())
