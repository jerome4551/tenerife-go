#!/usr/bin/env python3
"""La frase de población de cada municipio (B2) y los créditos de las fotos, en los once idiomas.

Escribe datos/poblacion-idiomas.json y datos/creditos-idiomas.json.
Los nombres en chino son los de MAPA_NOMBRES_ZH de index.html (y, si faltan, los que la app ya usa en sus
fichas); en búlgaro, los de las fichas en idiomas/bg.json.
"""
import json, os

AQUI = os.path.dirname(os.path.abspath(__file__))
DATOS = os.path.join(AQUI, '..', 'datos')
POB = json.load(open(os.path.join(DATOS, 'poblacion-ine.json'), encoding='utf-8'))

ZH = {  # municipio: (zh, zht)
    'Adeje': ('阿德赫', '阿德赫'), 'Arafo': ('阿拉福', '阿拉福'), 'Arico': ('阿里科', '阿里科'),
    'Arona': ('阿罗纳', '阿羅納'), 'Buenavista del Norte': ('布埃纳维斯塔', '布埃納維斯塔'),
    'Candelaria': ('坎德拉里亚', '坎德拉里亞'), 'El Rosario': ('埃尔罗萨里奥', '埃爾羅薩里奧'),
    'El Sauzal': ('埃尔绍萨尔', '埃爾紹薩爾'), 'El Tanque': ('埃尔坦克', '埃爾坦克'), 'Fasnia': ('法斯尼亚', '法斯尼亞'),
    'Garachico': ('加拉奇科', '加拉奇科'), 'Granadilla de Abona': ('格拉纳迪利亚', '格拉納迪利亞'),
    'Guía de Isora': ('圭亚德伊索拉', '圭亞德伊索拉'), 'Güímar': ('圭马尔', '圭馬爾'), 'Icod de los Vinos': ('伊科德', '伊科德'),
    'La Guancha': ('拉关查', '拉關查'), 'La Matanza de Acentejo': ('拉马坦萨', '拉馬坦薩'),
    'La Orotava': ('拉奥罗塔瓦', '拉奧羅塔瓦'), 'La Victoria de Acentejo': ('维多利亚德阿森特霍', '維多利亞德阿森特霍'),
    'Los Realejos': ('洛斯雷亚莱霍斯', '洛斯雷亞萊霍斯'), 'Los Silos': ('洛斯西洛斯', '洛斯西洛斯'),
    'Puerto de la Cruz': ('克鲁斯港', '克魯斯港'), 'San Cristóbal de La Laguna': ('拉拉古纳', '拉拉古納'),
    'San Juan de la Rambla': ('圣胡安德拉兰布拉', '聖胡安德拉蘭布拉'), 'San Miguel de Abona': ('圣米格尔德阿博纳', '聖米格爾德阿博納'),
    'Santa Cruz de Tenerife': ('圣克鲁斯', '聖克魯斯'), 'Santa Úrsula': ('圣乌苏拉', '聖烏蘇拉'),
    'Santiago del Teide': ('圣地亚哥德尔泰德', '聖地亞哥德爾泰德'), 'Tacoronte': ('塔科龙特', '塔科龍特'),
    'Tegueste': ('特格斯特', '特格斯特'), 'Vilaflor de Chasna': ('比拉弗洛尔', '比拉弗洛爾'),
}
BG = {
    'Adeje': 'Адехе', 'Arafo': 'Арафо', 'Arico': 'Арико', 'Arona': 'Арона', 'Buenavista del Norte': 'Буенависта дел Норте',
    'Candelaria': 'Канделария', 'El Rosario': 'Ел Росарио', 'El Sauzal': 'Ел Саусал', 'El Tanque': 'Ел Танке',
    'Fasnia': 'Фасния', 'Garachico': 'Гарачико', 'Granadilla de Abona': 'Гранадиля де Абона', 'Guía de Isora': 'Гия де Исора',
    'Güímar': 'Гуимар', 'Icod de los Vinos': 'Икод де лос Винос', 'La Guancha': 'Ла Гуанча',
    'La Matanza de Acentejo': 'Ла Матанса де Асентехо', 'La Orotava': 'Ла Оротава',
    'La Victoria de Acentejo': 'Ла Виктория де Асентехо', 'Los Realejos': 'Лос Реалехос', 'Los Silos': 'Лос Силос',
    'Puerto de la Cruz': 'Пуерто де ла Крус', 'San Cristóbal de La Laguna': 'Сан Кристобал де ла Лагуна',
    'San Juan de la Rambla': 'Сан Хуан де ла Рамбла', 'San Miguel de Abona': 'Сан Мигел де Абона',
    'Santa Cruz de Tenerife': 'Санта Крус де Тенерифе', 'Santa Úrsula': 'Санта Урсула', 'Santiago del Teide': 'Сантяго дел Тейде',
    'Tacoronte': 'Такоронте', 'Tegueste': 'Тегесте', 'Vilaflor de Chasna': 'Вилафлор де Часна',
}
NB = ' '


def miles(n, sep, cuatro=True):
    s = str(n)
    if len(s) <= 3 or (len(s) == 4 and not cuatro):
        return s
    out = []
    while len(s) > 3:
        out.insert(0, s[-3:])
        s = s[:-3]
    out.insert(0, s)
    return sep.join(out)


def num(n, l):
    if l in ('es', 'de', 'it', 'nl', 'ro'):
        return miles(n, '.')
    if l == 'en':
        return miles(n, ',')
    if l in ('fr', 'bg'):
        return miles(n, NB)
    if l == 'pl':
        return miles(n, NB, cuatro=False)
    return str(n)  # zh, zht


def pl_forma(n):
    few = n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14)
    return ('osoby', 'mieszkają') if few else ('osób', 'mieszka')


def ro_de(n):
    return 'de ' if (n % 100 == 0 or n % 100 >= 20) else ''


def frase(m, a, n0, n1):
    it_prep = 'ad' if m[0] in 'AEIOUÁÉÍÓÚ' else 'a'
    bg = BG[m]
    bg_prep = 'във' if bg[0] in 'ВвФф' else 'в'
    p0, _ = pl_forma(n0)
    p1, v1 = pl_forma(n1)
    zh, zht = ZH[m]
    return {
        'es': 'En el censo de %s se contaron en %s %s personas; según el padrón de 2026, hoy viven %s.' % (a, m, num(n0, 'es'), num(n1, 'es')),
        'en': 'The %s census counted %s people in %s; according to the 2026 municipal register, %s live there today.' % (a, num(n0, 'en'), m, num(n1, 'en')),
        'fr': 'Le recensement de %s a compté %s personnes à %s ; selon le registre municipal de 2026, %s y vivent aujourd’hui.' % (a, num(n0, 'fr'), m, num(n1, 'fr')),
        'de': 'Bei der Volkszählung von %s wurden in %s %s Menschen gezählt; laut Melderegister von 2026 leben dort heute %s.' % (a, m, num(n0, 'de'), num(n1, 'de')),
        'it': 'Nel censimento del %s %s %s si contarono %s persone; secondo l’anagrafe del 2026, oggi ci vivono %s.' % (a, it_prep, m, num(n0, 'it'), num(n1, 'it')),
        'nl': 'Bij de volkstelling van %s werden in %s %s mensen geteld; volgens het bevolkingsregister van 2026 wonen er nu %s.' % (a, m, num(n0, 'nl'), num(n1, 'nl')),
        'zh': '%s年人口普查时，%s共统计到%s人；据2026年户籍登记，如今这里有%s位居民。' % (a, zh, n0, n1),
        'zht': '%s年人口普查時，%s共統計到%s人；據2026年戶籍登記，如今這裡有%s位居民。' % (a, zht, n0, n1),
        'bg': 'При преброяването от %s г. %s %s са преброени %s души; според регистъра на населението от 2026 г. днес там живеят %s души.' % (a, bg_prep, bg, num(n0, 'bg'), num(n1, 'bg')),
        'pl': 'W spisie ludności z %s roku w gminie %s naliczono %s %s; według rejestru mieszkańców z 2026 roku %s tam dziś %s %s.' % (a, m, num(n0, 'pl'), p0, v1, num(n1, 'pl'), p1),
        'ro': 'La recensământul din %s, în %s au fost numărate %s %spersoane; potrivit registrului populației din 2026, astăzi locuiesc acolo %s %spersoane.' % (a, m, num(n0, 'ro'), ro_de(n0), num(n1, 'ro'), ro_de(n1)),
    }


salida = {}
for m, d in POB['municipios'].items():
    salida['poblacion/' + m] = frase(m, '1981', d['censo_hecho']['1981'], d['padron']['2026'])
json.dump(salida, open(os.path.join(DATOS, 'poblacion-idiomas.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ---------- créditos ----------
FOTO = {'es': 'Foto', 'en': 'Photo', 'fr': 'Photo', 'de': 'Foto', 'it': 'Foto', 'nl': 'Foto', 'zh': '摄影',
        'zht': '攝影', 'bg': 'Снимка', 'pl': 'Zdjęcie', 'ro': 'Foto'}
DOS_PUNTOS = {l: ('\u00a0: ' if l == 'fr' else ('：' if l in ('zh', 'zht') else ': ')) for l in FOTO}
MODIF = {'es': 'modificada', 'en': 'modified', 'fr': 'modifiée', 'de': 'bearbeitet', 'it': 'modificata', 'nl': 'bewerkt',
         'zh': '已修改', 'zht': '已修改', 'bg': 'обработена', 'pl': 'zmodyfikowane', 'ro': 'modificată'}
FECHAS = {
    'hacia 1900': {'es': 'hacia 1900', 'en': 'c. 1900', 'fr': 'vers 1900', 'de': 'um 1900', 'it': 'verso il 1900', 'nl': 'rond 1900',
                   'zh': '约1900年', 'zht': '約1900年', 'bg': 'около 1900 г.', 'pl': 'ok. 1900', 'ro': 'în jurul anului 1900'},
    'décadas de 1920–1930': {'es': 'décadas de 1920–1930', 'en': '1920s–1930s', 'fr': 'années 1920–1930', 'de': '1920er–1930er Jahre',
                             'it': 'anni 1920–1930', 'nl': 'jaren 1920–1930', 'zh': '1920至1930年代', 'zht': '1920至1930年代',
                             'bg': '1920–1930-те години', 'pl': 'lata 1920–1930', 'ro': 'anii 1920–1930'},
    'década de 1930': {'es': 'década de 1930', 'en': '1930s', 'fr': 'années 1930', 'de': '1930er Jahre', 'it': 'anni Trenta',
                       'nl': 'jaren dertig', 'zh': '1930年代', 'zht': '1930年代', 'bg': '30-те години на XX век', 'pl': 'lata 30. XX wieku',
                       'ro': 'anii 1930'},
    'antes de 1914': {'es': 'antes de 1914', 'en': 'before 1914', 'fr': 'avant 1914', 'de': 'vor 1914', 'it': 'prima del 1914',
                      'nl': 'vóór 1914', 'zh': '1914年以前', 'zht': '1914年以前', 'bg': 'преди 1914 г.', 'pl': 'przed 1914', 'ro': 'înainte de 1914'},
}
L11 = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']


def fecha_l(f):
    if f in FECHAS:
        return FECHAS[f]
    return {l: f for l in L11}


def credito_bvpb(autor, fecha):
    fl = fecha_l(fecha)
    out = {}
    for l in L11:
        partes = []
        if autor:
            partes.append('%s, %s' % (autor, fl[l]))
        else:
            partes.append(fl[l])
        partes += ['Biblioteca Virtual de Patrimonio Bibliográfico', 'CC BY 4.0', MODIF[l]]
        out[l] = ' · '.join(partes)
    return out


def credito_jerome():
    # con espacios duros: a 320 px se cortaba «… Tenerife» / «Go» (4-12-2026); así se corta «… Bourgeois ·» /
    # «Tenerife Go»
    return {l: FOTO[l] + DOS_PUNTOS[l] + 'Jérôme Bourgeois\u00a0· Tenerife\u00a0Go' for l in L11}


def fecha_mostrar(f):
    return fecha_l(f)


json.dump({'jerome': credito_jerome(), 'modificada': MODIF, 'fechas': FECHAS},
          open(os.path.join(DATOS, 'creditos-idiomas.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('poblacion:', len(salida))
