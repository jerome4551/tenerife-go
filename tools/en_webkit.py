#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""La app en WebKit, el motor de Safari, sin iPhone (nota 154, 24-12-2026).

Todos los controles de tools/ abren Chromium. Este abre la app en WebKitGTK, que es el mismo motor que el de Safari en
su version de Linux: pasa por las pantallas, dice los errores de cada una y deja una captura de todas. NO es un iPhone:
no hay toque, ni GPS, ni camara, ni la barra de Safari, ni las zonas seguras del marco. Lo que enseña son los fallos del
motor: el 24-12-2026 enseño que el panel del cielo, con su fondo al 97 %, dejaba leer lo de debajo, porque ahi el
desenfoque no se pinta, y en Chromium no se veia.

No va en auditar.sh: necesita paquetes del sistema (en Ubuntu o Debian) y el Python del sistema, que es el que los ve:
    apt-get install -y --no-install-recommends webkit2gtk-driver xvfb gir1.2-webkit2-4.1 python3-gi python3-gi-cairo

Con la app servida en PUERTO (python3 -m http.server PUERTO):
    GDK_SCALE=2 LIBGL_ALWAYS_SOFTWARE=1 xvfb-run -a -s "-screen 0 1200x2000x24" \\
        /usr/bin/python3.12 tools/en_webkit.py PUERTO [--modo aventura|oro|jerome|no] [--idioma es] [--pantallas a,b]
        [--ancho 390] [--alto 844] [--salida CARPETA] [--espera 2] [--sin-red]
Las que empiezan por hoy_, sos_, viaje_, cuenta_, cuerpo_ o cielo_ solo existen con un modo puesto. El tiempo y el mar son de mentira (tools/tiempo_prueba.js), y lo que
traen los robots (avisos, precios…) sale con la hora de ahora; con --sin-red, ni lo uno ni lo otro.
Con la maquina cargada, --espera 2 o 3: si no, la captura coge las pantallas a medio abrir.
"""
import argparse
import json
import os
import sys

import gi
gi.require_version('Gtk', '3.0')
gi.require_version('WebKit2', '4.1')
from gi.repository import GLib, Gtk, WebKit2  # noqa: E402

# pantalla: (lo que se hace para llegar, milisegundos hasta la captura). Las que dicen MODOS solo existen con un modo puesto
PANTALLAS = {
    'bienvenida': ('', 600),
    'inicio': ('', 2200),
    'mapa': ("MAPA; setStyle('isla')", 2200),
    'playas': ("MAPA; setStyle('isla'); setCategory('playa')", 2200),
    'ficha': ("setStyle('isla'); IR('teresitas')", 4200),
    'mas': ("MODOS.ir('mas')", 700),
    'favoritos': ("['teide','el-medano','ciudad-laguna'].forEach(function (i) { favorites.add(i); }); MODOS.ir('favoritos')", 700),
    'elegir': ("MODOS.elegir()", 1100),
    'dia': ("['teide','masca'].forEach(function (i) { toggleDayTripStop(i); }); openRoutePanel(); switchRouteTab('day')", 1100),
    'a_b': ("openRoutePanel(); switchRouteTab('ab')", 1000),
    # las paginas de «Mi día», del trayecto y de las guaguas (nota 155)
    'dia_vacia': ("MODOS.dia.ponerRuta([]); openRoutePanel(); MODOS.dia.casa()", 1000),
    'dia_orden': ("MODOS.dia.ponerRuta(['roques-garcia', 'teide-teleforico', 'ciudad-orotava']); openRoutePanel(); MODOS.dia.casa(); setTimeout(function () { document.querySelector('#mo-h-dia [data-op=orden]').click(); }, 200)", 1000),
    'dia_anadir': ("openRoutePanel(); MODOS.dia.ver('anadir')", 900),
    'dia_gustos': ("dpiReset(); openRoutePanel(); MODOS.dia.ver('tiempo'); dpiSelectTime('fullday'); MODOS.dia.ver('gustos')", 900),
    'dia_zona': ("dpiReset(); openRoutePanel(); MODOS.dia.ver('tiempo'); dpiSelectTime('fullday'); document.querySelector('#dpi-zone-grid [data-zone=naturaleza]').click(); dpiConfirmZones(); MODOS.dia.ver('zona')", 1200),
    'dia_plan': ("MODOS.dia.ponerRuta(['roques-garcia', 'teide-teleforico', 'ciudad-orotava', 'ciudad-puerto-cruz']); openRoutePanel(); MODOS.dia.casa(); setTimeout(function () { document.querySelector('.route-panel').scrollTop = 420; }, 400)", 1200),
    'viaje': ("var f = function (i) { var x = places.find(function (q) { return q.id === i; }); return { id: x.id, name: nombreLugar(x), lat: x.lat, lng: x.lng, emoji: x.emoji }; }; MODOS.dia.trayecto(f('ciudad-puerto-cruz'), f('ciudad-laguna'), true)", 3000),
    'viaje_mapa': ("var f = function (i) { var x = places.find(function (q) { return q.id === i; }); return { id: x.id, name: nombreLugar(x), lat: x.lat, lng: x.lng, emoji: x.emoji }; }; MODOS.dia.trayecto(f('ciudad-arona'), f('ciudad-laguna'), true); setTimeout(function () { document.querySelector('#mo-ab-res [data-op=principal]').click(); }, 2600)", 4600),
    'cuando': ("openRoutePanel(); MODOS.dia.ver('ab'); setTimeout(function () { document.querySelector('#mo-ab-cu button').click(); }, 200)", 1100),
    'linea': ("MODOS.dia.verLinea(TITSA_LINES.find(function (l) { return l.numero === '110'; }))", 1000),
    'parada': ("MODOS.dia.verParada(TITSA_LINES.find(function (l) { return l.numero === '110'; }).paradas[0])", 1000),
    'cerca': ("showNearbyStops(28.4682, -16.2546, null)", 1000),
    'aeropuertos': ("MODOS.dia.verTra('aeropuertos', { w: 'south', ida: true })", 3500),
    'mover': ("MODOS.dia.verTra('mover')", 900),
    # las de «Hoy en la isla», las fiestas, la gasolina y el coche (nota 157)
    'hoy_tiempo': ("HOY('tiempo')", 1300),
    'hoy_horas': ("HOY('horas')", 1300),
    'hoy_zona': ("HOY('zona')", 1100),
    'hoy_sol': ("HOY('sol')", 1300),
    'hoy_sol_mapa': ("HOY('sol'); setTimeout(function () { document.querySelector('#mo-hoy [data-op=principal]').click(); }, 900)", 2600),
    'hoy_mar': ("HOY('mar', { c: 'norte' })", 1500),
    'hoy_costas': ("HOY('costas')", 1500),
    'hoy_playas': ("HOY('playas')", 2600),
    'hoy_avisos': ("HOY('avisos')", 1500),
    'hoy_aviso': ("HOY('aviso', { z: '' })", 1300),
    'hoy_alertas': ("HOY('alertas')", 2200),
    'hoy_volcan': ("HOY('volcan')", 2200),
    'hoy_antes': ("HOY('antes', { q: 'monte' })", 2200),
    'hoy_lugares': ("HOY('lugares', { q: '' })", 2200),
    'hoy_reservas': ("HOY('reservas')", 2200),
    'hoy_carreteras': ("HOY('carreteras')", 2000),
    'hoy_revisar': ("MODOS.dia.ponerRuta(['teide-teleforico', 'el-medano', 'ciudad-puerto-cruz', 'faro-teno'].filter(function (i) { return places.some(function (q) { return q.id === i; }); })); HOY('revisar')", 2200),
    'hoy_fiestas': ("HOY('fiestas', { mes: '2027-06' })", 1100),
    'hoy_todas': ("HOY('todas')", 1100),
    'hoy_tradiciones': ("HOY('tradiciones')", 1100),
    'hoy_fiesta': ("HOY('fiesta', { id: 'carnaval' })", 1100),
    'hoy_gas': ("YO; HOY('gas')", 1600),
    'hoy_precios': ("YO; HOY('precios')", 1700),
    'hoy_gasolinera': ("YO; HOY('gas'); setTimeout(function () { HOY('gasolinera', { id: MODOS.hoy.comparadas()[0].p.id }); }, 1200)", 2400),
    'hoy_sincoche': ("HOY('coche')", 2000),
    'hoy_coche': ("COCHE; HOY('coche')", 2400),
    'hoy_volver': ("COCHE; HOY('volver')", 2400),
    'hoy_singps': ("HOY('singps', { mal: true })", 2000),
    'hoy_borrar': ("COCHE; HOY('borrar')", 2400),
    'hoy_compartir': ("COCHE; HOY('compartir', { q: 'coche' })", 2400),
    # las del SOS (nota 162)
    'sos_guias': ("HOY('guias')", 1300),
    'sos_grupo': ("HOY('grupo', { g: 'mar' })", 1300),
    'sos_indice': ("HOY('indice', { q: 'medusa' })", 1500),
    'sos_guia': ("HOY('guia', { id: 'auxilios' })", 1700),
    'sos_prep': ("HOY('prep')", 1400),
    'sos_donde': ("GPS; HOY('donde')", 1700),
    'sos_enviar': ("GPS; HOY('enviar')", 1500),
    'sos_pedir': ("GPS; HOY('pedir')", 1500),
    'sos_senales': ("HOY('senales')", 1300),
    'sos_urgencias': ("GPS; HOY('urgencias')", 1700),
    'sos_telefonos': ("HOY('telefonos')", 1300),
    'sos_ritmo': ("HOY('guia', { id: 'auxilios' }); setTimeout(function () { MODOS.sos.ritmo(); }, 900)", 2600),
    'sos_senal': ("HOY('senales'); setTimeout(function () { document.querySelector('#mo-hoy [data-op=empieza]').click(); }, 700)", 1500),
    'sos_frase': ("GPS; HOY('pedir'); setTimeout(function () { document.querySelector('#mo-hoy [data-op=grande]').click(); }, 700)", 1700),
    # las del pase, el viaje y la cuenta (nota 163)
    'viaje_pase': ("HOY('pase')", 1500),
    'viaje_rutas': ("PASE HOY('rutas') FIN", 2600),
    'viaje_ruta': ("PASE HOY('ruta', { id: 'teide' }) FIN", 2600),
    'viaje_marcha': ("PASE TG_PASE.motor.empezar(TG_PASE.motor.ruta('teide'), 1); TG_PASE.motor.contar(0); HOY('marcha') FIN", 2800),
    'viaje_barra': ("PASE TG_PASE.motor.empezar(TG_PASE.motor.ruta('teide'), 1); MODOS.ir('mapa') FIN", 2800),
    'viaje_ocho': ("PASE HOY('rutas'); setTimeout(function () { document.querySelector('#mo-hoy [data-op=principal]').click(); }, 700) FIN", 3400),
    'viaje_tesoro': ("PASE HOY('tesoro') FIN", 2400),
    'viaje_pista': ("PASE HOY('pista') FIN", 2400),
    'viaje_mirar': ("HOY('mirar')", 3000),
    'viaje_mirador': ("HOY('mirador', { id: 'mirador-humboldt' })", 7000),
    'viaje_viaje': ("HOY('viaje')", 2600),
    'viaje_avatar': ("HOY('avatar')", 2600),
    'viaje_paises': ("HOY('paises')", 2600),
    'viaje_oro': ("HOY('oro')", 2600),
    'viaje_isla': ("HOY('isla')", 2200),
    'viaje_logros': ("HOY('logros')", 2400),
    'viaje_pasaporte': ("HOY('pasaporte')", 2400),
    'viaje_visitas': ("HOY('visitas')", 2400),
    'cuenta_cuenta': ("HOY('cuenta')", 1400),
    'cuenta_entrar': ("HOY('entrar')", 1400),
    'cuenta_crear': ("HOY('crear')", 1400),
    'cuenta_recuperar': ("HOY('recuperar')", 1400),
    'cuenta_caducado': ("HOY('caducado')", 1400),
    'cuenta_ajustes': ("HOY('ajustes')", 1400),
    'cuenta_datos': ("HOY('datos')", 2400),
    'cuenta_notis': ("HOY('notis')", 1500),
    'cuenta_privacidad': ("HOY('privacidad')", 1400),
    'cuenta_local': ("HOY('local')", 2400),
    'cuenta_borrar': ("HOY('borrarcuenta')", 1400),
    'cuenta_lectura': ("HOY('lectura')", 1400),
    'cuenta_grande': ("TG_LECTURA.poner({ t: 130, c: true }); HOY('lectura')", 1600),
    'cuenta_idioma': ("HOY('idioma')", 1600),
    'cuenta_permisos': ("HOY('permisos')", 1500),
    # «Su cuerpo» en los modos (nota 168): sus páginas
    'cuerpo_grupos': ("CUERPO('grupos')", 4200),
    'cuerpo_buscar': ("CUERPO('buscar')", 4200),
    'cuerpo_sesion': ("CUERPO('sesion')", 4600),
    'cuerpo_deportes': ("CUERPO('deportes')", 4200),
    'cuerpo_sellos': ("CUERPO('sellos')", 4200),
    'cuerpo_figura': ("CUERPO('figura')", 4600),
    'cuerpo_comida': ("CUERPO('comida')", 4200),
    'cuerpo_evolucion': ("CUERPO('evolucion')", 4600),
    'cuerpo_preguntar': ("CUERPO('preguntar')", 4200),
    # el cielo en los modos (nota 174): sus páginas; las fichas, con lo que se mira
    'cielo_noche': ("CIELO('cielo')", 5200),
    'cielo_fecha': ("CIELO('cinoche')", 5200),
    'cielo_nubes': ("CIELO('cinubes')", 5200),
    'cielo_sol': ("CIELO('cisol')", 5200),
    'cielo_donde': ("CIELO('cidonde')", 5200),
    'cielo_guia': ("CIELO('ciguia')", 5600),
    'cielo_apunta': ("CIELO('ciapunta')", 5200),
    'cielo_carta': ("CIELO('cicarta')", 5600),
    'cielo_guardar': ("CIELO('ciguardar')", 5600),
    'cielo_catalogo': ("CIELO('cicatalogo')", 5200),
    'cielo_luna': ("CIELO('ciluna')", 5600),
    'cielo_figura': ("CIELO('cifigura', { ab: 'Ori' })", 5600),
    'cielo_saturno': ("CIELO('cicosa', { sel: { planeta: 'Saturn' } })", 5600),
    'cielo_calendario': ("CIELO('cicalendario')", 5600),
    'cielo_satelites': ("CIELO('cisat')", 5600),
    'cielo_jupiter': ("CIELO('cicosa', { sel: { planeta: 'Jupiter' } })", 5600),
    'cielo_eclipse': ("SUCESO('cievento', 'eclipseSol')", 5800),
    'cielo_solsticio': ("SUCESO('cievento', 'estacion')", 5800),
    'cielo_lluvia': ("SUCESO('cilluvia', 'lluvia')", 5800),
    'cielo_recordar': ("SUCESO('cirecordar', 'lluvia')", 5800),
    # y el vídeo de un ejercicio, con modo y sin él: al abrir la ficha, parado en un paso con movimiento (la barra y la lupa), girado, y al acabar
    'video_inicio': ("VIDEO([])", 5200),
    'video_pausa': ("VIDEO([3, 3, 3])", 6800),
    'video_girar': ("VIDEO([3, 3, 3, 5])", 7600),
    'video_marcha': ("VIDEO([3, 3, 3, 2])", 7600),
    'video_fin': ("VIDEO([3, 3, 3, 3, 3, 3, 3])", 7600),
    'guaguas': ('toggleBusPanel()', 1100),
    'mar': ("document.getElementById('mar-btn').click()", 1500),
    'tiempo': ("document.getElementById('mc-btn').click()", 1300),
    'fiestas': ("document.getElementById('fi-btn').click()", 1200),
    'filtrar': ('MAPA; toggleCategorySheet()', 1300),
    'asistente': ('openChatPanel()', 3400),
    'perfil': ('abrirPerfil()', 3400),
    'sos': ('abrirSOS()', 2100),
    'antes': ("abrirAntes({ pest: 'hoy' })", 1900),
    'coche': ('abrirCoche()', 1900),
    'cuerpo': ('abrirCuerpo()', 4800),
    'cielo': ("document.getElementById('cielo-btn').click()", 3800),
    'pase': ('abrirPase()', 2300),
    'cuenta': ('openAuthModal()', 1000),
}

a = argparse.ArgumentParser()
a.add_argument('puerto')
a.add_argument('--modo', default='no', choices=['no', 'aventura', 'oro', 'jerome'])
a.add_argument('--idioma', default='es')
a.add_argument('--pantallas', default='')
a.add_argument('--ancho', type=int, default=390)
a.add_argument('--alto', type=int, default=844)
a.add_argument('--salida', default='')
a.add_argument('--espera', type=float, default=1, help='con la maquina cargada, 2 o 3: multiplica lo que espera antes de cada captura')
a.add_argument('--sin-red', action='store_true')
o = a.parse_args()
base = 'http://127.0.0.1:%s/' % o.puerto
piden = [x for x in o.pantallas.split(',') if x] or list(PANTALLAS)
if o.modo == 'no':
    piden = [x for x in piden if not any(y in PANTALLAS[x][0] for y in ('MODOS.', 'HOY(', 'CUERPO(', 'CIELO(', 'SUCESO('))]
if o.salida:
    os.makedirs(o.salida, exist_ok=True)

ANTES = """(function () {
  try { localStorage.clear(); localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tg_lang', %s); localStorage.setItem('tgo_cielo_guia', '1'); localStorage.setItem('tf_pwa_install_dismissed', '1');
    if (%s !== 'no') { localStorage.setItem('tenerife.modos', '1'); localStorage.setItem('tenerife.modo', JSON.stringify({ v: 1, m: %s })); } } catch (e) {}
  window.__e = [];
  addEventListener('error', function (e) { var t = e.target; if (t && t !== window && (t.src || t.href)) { if ((t.src || t.href).indexOf(location.origin) === 0 && (t.src || t.href) !== location.href) window.__e.push('no carga ' + (t.src || t.href)); } else window.__e.push(e.message + ' (' + String(e.filename).split('/').pop() + ':' + e.lineno + ')'); }, true);
  addEventListener('unhandledrejection', function (e) { window.__e.push('promesa: ' + String(e.reason && e.reason.message || e.reason).slice(0, 200)); });
  var f = window.fetch, P = (function () { var module; %s; return { tiempo: tiempo, mar: mar }; })(), ya = function () { return Math.floor(Date.now() / 1000); };
  window.fetch = function (u, q) {
    var s = String(u && u.url || u), sale = function (d) { return new Response(JSON.stringify(d), { status: 200, headers: { 'content-type': 'application/json' } }); }, m;
    if (!%s) {
      if (/^https:\\/\\/(marine-)?api\\.open-meteo\\.com/.test(s)) return Promise.resolve(sale((/marine/.test(s) ? P.mar : P.tiempo)(s, ya())));
      if ((m = /datos\\/(avisos-aemet|alertas-canarias|sismos-ign|semaforo-involcan|precios-gasolineras)\\.json/.exec(s))) return f.call(window, u, q).then(function (r) { return r.json(); }).then(function (d) { d[m[1] === 'precios-gasolineras' ? 'fecha' : 'consultado'] = new Date(Date.now() - 1200000).toISOString(); return sale(d); });
    }
    return /^https?:/.test(s) && s.indexOf(location.origin) !== 0 ? Promise.reject(new TypeError('Load failed')) : f.call(window, u, q);
  };
})();""" % (json.dumps(o.idioma), json.dumps(o.modo), json.dumps(o.modo), open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tiempo_prueba.js'), encoding='utf-8').read(), json.dumps(bool(o.sin_red)))

ctx = WebKit2.WebContext.new_ephemeral()
cont = WebKit2.UserContentManager()
cont.add_script(WebKit2.UserScript.new(ANTES, WebKit2.UserContentInjectedFrames.TOP_FRAME, WebKit2.UserScriptInjectionTime.START, None, None))
v = WebKit2.WebView(web_context=ctx, user_content_manager=cont)
v.get_settings().set_user_agent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1')
w = Gtk.Window(type=Gtk.WindowType.POPUP)
w.set_default_size(o.ancho, o.alto)
v.set_size_request(o.ancho, o.alto)
w.add(v)
w.show_all()
E = {'i': -1, 'mal': 0, 'espera': True}


def js(codigo, luego):
    def fin(x, r):
        try:
            luego(x.evaluate_javascript_finish(r).to_string())
        except Exception as e:  # noqa: BLE001
            luego('ERROR ' + str(e)[:200])
    v.evaluate_javascript('(function () { try { var r = (function () {' + codigo + '})(); return JSON.stringify(r === undefined ? null : r); } catch (e) { return "ERROR " + e.message; } })()', -1, None, None, None, fin)


def foto(n, luego):
    if not o.salida:
        return luego()

    def fin(x, r):
        x.get_snapshot_finish(r).write_to_png(os.path.join(o.salida, '%s-%s.png' % (o.modo, n)))
        luego()
    v.get_snapshot(WebKit2.SnapshotRegion.VISIBLE, WebKit2.SnapshotOptions.NONE, None, fin)


def siguiente():
    E['i'] += 1
    if E['i'] >= len(piden):
        Gtk.main_quit()
        return False
    E['espera'] = True
    v.load_uri(base + 'index.html?' + str(E['i']))
    return False


# la ficha de un ejercicio con su vídeo, por donde va la gente (el grupo, la lista), y los mandos que se tocan (1 atrás, 2 pausa, 3 siguiente, 4 ½×, 5 girar)
VIDEO = """(function (toca) {
  var d = document, espera = function (s, f, q) { var e = d.querySelector(s); if (e) return f(e); if (q > 60) throw new Error('no sale ' + s); setTimeout(function () { espera(s, f, (q || 0) + 1); }, 100); };
  Promise.resolve(abrirCuerpo({ modo: 'musculos' })).then(function () { espera('#tgc-lista button[data-g="pecho"]', function (b) { b.click(); espera('#tgc-ej-lista [data-id="flexion"]', function (f) { f.click(); espera('#tgc-ej-video .tgv-escena svg', function (v) {
    v.closest('.tgv-escena').scrollIntoView({ block: 'start' }); var i = 0; (function sigue() { if (i >= toca.length) return; d.querySelectorAll('.tgv-mandos .tgv-btn')[toca[i++] - 1].click(); setTimeout(sigue, 420); })();
  }); }); }); });
})("""


def pantalla():
    n = piden[E['i']]
    hace, ms = PANTALLAS[n]
    hace = (hace.replace('CIELO(', 'TG_MODOS.cielo.abrir(')
                .replace('SUCESO(', "(function (v, t) { TG_MODOS.cielo.abrir('cielo'); (function q() { var K = TG_MODOS.cielo.piezas(), e = K && K.S.datos && K.eventos().filter(function (x) { return x.tipo === t; })[0]; if (!e) { setTimeout(q, 120); return; } TG_MODOS.hoy.ver(v, { id: K.idEvento(e) }); })(); })(")
                .replace('CUERPO(', '(function (q) { abrirCuerpo().then(function () { TG_MODOS.cuerpo.ira(q); }); })(').replace('VIDEO(', VIDEO).replace('PASE ', 'TG_PASE_CARGAR().then(function () { ').replace(' FIN', ' })').replace('HOY(', 'MODOS.hoy.abrir(').replace('YO;', "MODOS.hoy.donde({ id: 'yo', n: '', lat: 28.0905, lng: -16.7365, puesta: false });")
                .replace('GPS;', "(function (q) { Object.defineProperty(navigator, 'geolocation', { configurable: true, value: { watchPosition: function (f) { setTimeout(function () { f(q()); }, 60); return 1; }, getCurrentPosition: function (f) { f(q()); }, clearWatch: function () {} } }); })(function () { return { coords: { latitude: 28.0905, longitude: -16.7365, accuracy: 9, altitude: null }, timestamp: Date.now() }; });")
                .replace('COCHE;', "localStorage.setItem('tenerife.coche', JSON.stringify({ v: 1, lat: 28.0786, lng: -16.7372, acc: 80, t: new Date(Date.now() - 7200000).toISOString(), nota: 'Planta 2 · Zona azul' }));")
                .replace('MAPA', "(window.TG_MODOS && TG_MODOS.modo() && TG_MODOS.ir('mapa'))").replace('MODOS.', 'TG_MODOS.')
                .replace('TG_TG_', 'TG_').replace("IR('teresitas')", "(window.TG_MODOS && TG_MODOS.modo() ? TG_MODOS.abrirLugar('teresitas') : (location.hash = '#lugar=teresitas'))"))

    def errores(ha):
        def cuenta(r):
            mal = [] if r == '[]' else (json.loads(r) if r.startswith('[') else [r])
            mal += [ha] if ha.startswith('ERROR') else []
            E['mal'] += bool(mal)
            print(('  MAL %s   -> %s' % (n, ' | '.join(mal)[:400])) if mal else '  OK  %s' % n, flush=True)
            foto(n, siguiente)
        js('return window.__e;', cuenta)

    def toca():
        js(hace, lambda ha: GLib.timeout_add(int(ms * o.espera), lambda: errores(ha) and False))
        return False

    # Los trozos de los modos se piden solos, uno detras de otro, y el ultimo es modos-cielo.js: hasta que no esta, no se toca nada
    # (20 s como mucho). Con un tiempo fijo, la maquina cargada daba un error que no era de la app (25-12-2026)
    def listo(q=0):
        js('return !!(window.TG_MODOS && TG_MODOS.hoy && TG_MODOS.sos && TG_MODOS.cuerpo && TG_MODOS.cielo);', lambda r: toca() if r == 'true' or q >= 100 else GLib.timeout_add(200, lambda: listo(q + 1)))
        return False

    def dentro(_):
        GLib.timeout_add(1400 if n != 'bienvenida' else 10, toca if n == 'bienvenida' or o.modo == 'no' else listo)
    js('' if n == 'bienvenida' else "document.getElementById('v19-welcome-start').click()", dentro)
    return False


def cargada(_, que):
    if que == WebKit2.LoadEvent.FINISHED and E['espera']:
        E['espera'] = False
        GLib.timeout_add(1500, pantalla)


def caido(*_):
    print('  MAL el proceso de WebKit se ha caido en ' + piden[E['i']])
    E['mal'] += 1
    Gtk.main_quit()


v.connect('load-changed', cargada)
v.connect('web-process-terminated', caido)
v.connect('script-dialog', lambda *_: True)
print('WebKitGTK %d.%d.%d · modo %s · %s · %d × %d' % (WebKit2.get_major_version(), WebKit2.get_minor_version(), WebKit2.get_micro_version(), o.modo, o.idioma, o.ancho, o.alto))
siguiente()
Gtk.main()
print('\n%d pantallas · %d con errores' % (len(piden), E['mal']))
sys.exit(1 if E['mal'] else 0)
