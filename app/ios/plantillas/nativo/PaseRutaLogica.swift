// PaseRutaLogica.swift — Tenerife Go, la app de iPhone (1 de diciembre de 2026).
//
// La logica de una ruta del «Pase de viaje», la MISMA que la de modulos/pase.js (alPosMarcha(),
// alErrorMarcha(), llegar(), siguienteEn(), siguienteDe(), aquiMarcha(), saltar(), acabar()),
// sin ubicacion, sin voz y sin Capacitor: recibe posiciones y toques, y dice a que parada se ha
// llegado y cual es la siguiente. PaseRuta.swift la usa con el GPS y la voz del iPhone, tambien con
// la pantalla apagada. tools/probar_pase_ruta/main.swift la prueba con los casos de
// tools/pase_ruta_casos.json, que salen de la de la web (tools/probar_pase.js lo comprueba): si
// alguien cambia la de la web, esa prueba se pone en rojo hasta que esta diga lo mismo.
//
// En los dos sentidos y en cualquier orden (nota 85):
//   · cada parada sin contar se cuenta al llegar a ella, en el orden en que se pase;
//   · el sentido sale de las dos ultimas contadas, o de la punta por la que se empieza; antes de
//     contar ninguna, de la punta mas cercana (la primera posicion), y si la primera contada es una
//     de en medio, ese supuesto puede cambiar;
//   · la proxima es la siguiente sin contar en ese sentido, y la ruta acaba al contar la ultima en
//     ese sentido; las que quedan sin contar salen saltadas;
//   · «Estoy aquí» cuenta la de la pantalla, y «Saltar» pasa a la siguiente: antes de contar
//     ninguna solo mueve la de la pantalla.

import Foundation

struct PaseParada {
    let lat: Double
    let lng: Double
}

/// M.est[k] de modulos/pase.js: null (pendiente), 'hecha' o 'saltada'
enum PaseEstadoParada: String {
    case pendiente = ""
    case hecha = "hecha"
    case saltada = "saltada"
}

/// Una llegada: la parada que se cuenta y la siguiente (-1: era la ultima y la ruta acaba)
struct PaseLlegada {
    let parada: Int
    let siguiente: Int
}

final class PaseRutaLogica {
    let paradas: [PaseParada]
    /// RADIO_PARADA de modulos/pase.js: a cuantos metros de una parada se cuenta
    let radio: Double
    /// lo que se suma del margen del GPS, como mucho (Math.min(pos.acc, 100))
    let margenMaximo: Double
    /// con mas margen que este no se decide nada (pos.acc <= 200)
    let precisionMaxima: Double

    /// M.est
    private(set) var estados: [PaseEstadoParada]
    /// M.i: la de la pantalla, la proxima (-1: aun ninguna, o la ruta acabo)
    private(set) var actual: Int = -1
    /// M.dir: 1 (de la primera a la ultima), -1 (al reves), 0 (aun no se sabe)
    private(set) var sentido: Int = 0
    /// M.seguro: el sentido ya no es un supuesto
    private(set) var seguro: Bool = false
    /// M.ult: la ultima contada (-1: ninguna)
    private(set) var ultima: Int = -1
    /// M.fin
    private(set) var acabada: Bool = false

    init(paradas: [PaseParada], radio: Double = 350, margenMaximo: Double = 100, precisionMaxima: Double = 200) {
        self.paradas = paradas
        self.radio = radio
        self.margenMaximo = margenMaximo
        self.precisionMaxima = precisionMaxima
        self.estados = Array(repeating: PaseEstadoParada.pendiente, count: paradas.count)
    }

    /// distGC() de modulos/pase.js: haversine con el radio medio de la Tierra (6371008,8 m)
    static func distancia(_ lat1: Double, _ lng1: Double, _ lat2: Double, _ lng2: Double) -> Double {
        let rad = Double.pi / 180
        let dLat = (lat2 - lat1) * rad
        let dLng = (lng2 - lng1) * rad
        let x = sin(dLat / 2) * sin(dLat / 2) + cos(lat1 * rad) * cos(lat2 * rad) * sin(dLng / 2) * sin(dLng / 2)
        return 2 * 6371008.8 * asin(min(1, x.squareRoot()))
    }

    private func distancia(_ lat: Double, _ lng: Double, _ k: Int) -> Double {
        return PaseRutaLogica.distancia(lat, lng, paradas[k].lat, paradas[k].lng)
    }

    /// siguienteEn(): la primera sin contar despues de 'desde' en el sentido 'paso' (-1 si no queda ninguna)
    func siguienteEn(_ desde: Int, _ paso: Int) -> Int {
        var j = desde + paso
        while j >= 0 && j < paradas.count {
            if estados[j] == .pendiente { return j }
            j += paso
        }
        return -1
    }

    /// siguienteDe(): la siguiente desde k en el sentido de la marcha; si el sentido aun es un supuesto
    /// y por ahi no queda ninguna, el otro
    private func siguienteDe(_ k: Int) -> Int {
        let paso = sentido != 0 ? sentido : 1
        var sig = siguienteEn(k, paso)
        if sig < 0 && !seguro {
            let otra = siguienteEn(k, -paso)
            if otra >= 0 {
                sentido = -paso
                sig = otra
            }
        }
        return sig
    }

    /// alPosMarcha(): con la primera posicion, el sentido supuesto (hacia la punta mas cercana); con un
    /// margen de hasta precisionMaxima, la parada sin contar mas cercana dentro del radio se cuenta
    func posicion(lat: Double, lng: Double, precision: Double) -> PaseLlegada? {
        if acabada || paradas.count < 2 { return nil }
        if sentido == 0 {
            sentido = distancia(lat, lng, 0) <= distancia(lat, lng, paradas.count - 1) ? 1 : -1
            actual = siguienteEn(sentido > 0 ? -1 : paradas.count, sentido)
        }
        if !(precision <= precisionMaxima) { return nil }
        var k = -1
        var dk = Double.infinity
        for j in 0..<paradas.count where estados[j] == .pendiente {
            let dj = distancia(lat, lng, j)
            if dj <= radio + min(precision, margenMaximo) && dj < dk {
                k = j
                dk = dj
            }
        }
        if k < 0 { return nil }
        return llegar(k)
    }

    /// alErrorMarcha() con el permiso de ubicacion negado: en el orden de la lista
    func sinPermiso() {
        if sentido == 0 && !acabada {
            sentido = 1
            actual = siguienteEn(-1, 1)
        }
    }

    /// llegar(): se cuenta k; el sentido, de las dos ultimas contadas (o de la punta); la siguiente
    private func llegar(_ k: Int) -> PaseLlegada {
        let n = paradas.count
        if ultima < 0 {
            if k == 0 {
                sentido = 1
                seguro = true
            } else if k == n - 1 {
                sentido = -1
                seguro = true
            }
        } else {
            sentido = k > ultima ? 1 : -1
            seguro = true
        }
        estados[k] = .hecha
        ultima = k
        let sig = siguienteDe(k)
        actual = sig
        if sig < 0 { acabar() }
        return PaseLlegada(parada: k, siguiente: sig)
    }

    /// aquiMarcha(): «Estoy aquí» cuenta la de la pantalla, como si la ubicacion la hubiera visto
    func aqui() -> PaseLlegada? {
        if acabada || actual < 0 { return nil }
        return llegar(actual)
    }

    /// saltar(): «Saltar». La nueva de la pantalla (-1: la ruta acaba), o nil si no habia nada que saltar.
    /// Antes de contar ninguna, solo mueve la de la pantalla
    func saltar() -> Int? {
        if acabada || actual < 0 { return nil }
        let k = actual
        let paso = sentido != 0 ? sentido : 1
        if ultima >= 0 { estados[k] = .saltada }
        var sig = siguienteEn(k, paso)
        if sig < 0 && ultima >= 0 && !seguro {
            let otra = siguienteEn(k, -paso)
            if otra >= 0 {
                sentido = -paso
                sig = otra
            }
        }
        actual = sig
        if sig < 0 { acabar() }
        return sig
    }

    /// acabar(): las que quedan sin contar salen saltadas
    func acabar() {
        acabada = true
        actual = -1
        for k in 0..<estados.count where estados[k] == .pendiente {
            estados[k] = .saltada
        }
    }
}
