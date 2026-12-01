// tools/probar_pase_ruta/main.swift — la logica nativa de la ruta del «Pase de viaje»
// (app/ios/plantillas/nativo/PaseRutaLogica.swift) con los casos de tools/pase_ruta_casos.json, que
// salen de la de la web (modulos/pase.js): tools/probar_pase.js comprueba que la web da exactamente lo
// que dice el fichero, y esto, que la app de iPhone da lo mismo, paso a paso. Si las dos coinciden, la
// app cuenta las paradas igual con la pantalla apagada que la web con la pantalla encendida.
//
// Swift solo esta en un Mac: lo pasa la maquina macOS del flujo «App Store» antes de compilar la app
// (.github/workflows/app-store.yml), y si algo no coincide, para ahi y no sube nada.
//
//   swiftc -O app/ios/plantillas/nativo/PaseRutaLogica.swift tools/probar_pase_ruta/main.swift -o /tmp/probar_pase_ruta
//   /tmp/probar_pase_ruta tools/pase_ruta_casos.json

import Foundation

func fallar(_ mensaje: String) -> Never {
    print("MAL " + mensaje)
    exit(1)
}

func numero(_ v: Any?) -> Double? {
    return (v as? NSNumber)?.doubleValue
}

func entero(_ v: Any?) -> Int? {
    return (v as? NSNumber)?.intValue
}

func logico(_ v: Any?) -> Bool? {
    return (v as? NSNumber)?.boolValue
}

/// El estado tras un paso, escrito igual para las dos: «i=… dir=… seguro=… ult=… fin=… est=[…] dice=…»
func traza(_ l: PaseRutaLogica, _ dice: String) -> String {
    let est = l.estados.map { $0.rawValue }.joined(separator: ",")
    return "i=\(l.actual) dir=\(l.sentido) seguro=\(l.seguro) ult=\(l.ultima) fin=\(l.acabada) est=[\(est)] dice=\(dice)"
}

func esperado(_ e: [String: Any]) -> String {
    let est = ((e["est"] as? [Any]) ?? []).map { ($0 as? String) ?? "" }.joined(separator: ",")
    let i = entero(e["i"]) ?? -99
    let dir = entero(e["dir"]) ?? -99
    let seguro = logico(e["seguro"]) ?? false
    let ult = entero(e["ult"]) ?? -99
    let fin = logico(e["fin"]) ?? false
    let dice = (e["dice"] as? String) ?? ""
    return "i=\(i) dir=\(dir) seguro=\(seguro) ult=\(ult) fin=\(fin) est=[\(est)] dice=\(dice)"
}

let fichero = CommandLine.arguments.count > 1 ? CommandLine.arguments[1] : "tools/pase_ruta_casos.json"
guard let bytes = FileManager.default.contents(atPath: fichero) else {
    fallar("no se puede leer " + fichero)
}
guard let raiz = (try? JSONSerialization.jsonObject(with: bytes, options: [])) as? [String: Any],
      let casos = raiz["casos"] as? [[String: Any]], !casos.isEmpty else {
    fallar(fichero + ": no tiene casos")
}
let radio = numero(raiz["radio"]) ?? 350
let margenMaximo = numero(raiz["margenMaximo"]) ?? 100
let precisionMaxima = numero(raiz["precisionMaxima"]) ?? 200

var hechos = 0
var fallos = 0
for caso in casos {
    let nombre = (caso["nombre"] as? String) ?? "?"
    guard let lista = caso["paradas"] as? [[Any]], let pasos = caso["pasos"] as? [[String: Any]],
          let tras = caso["tras"] as? [[String: Any]], pasos.count == tras.count, lista.count >= 2 else {
        fallar(nombre + ": el caso esta mal escrito")
    }
    var paradas: [PaseParada] = []
    for p in lista {
        guard p.count >= 2, let lat = numero(p[0]), let lng = numero(p[1]) else { fallar(nombre + ": una parada mal escrita") }
        paradas.append(PaseParada(lat: lat, lng: lng))
    }
    let logica = PaseRutaLogica(paradas: paradas, radio: radio, margenMaximo: margenMaximo, precisionMaxima: precisionMaxima)
    var bien = true
    for (n, paso) in pasos.enumerated() {
        var dice = ""
        if let pos = paso["pos"] as? [Any] {
            guard pos.count >= 3, let lat = numero(pos[0]), let lng = numero(pos[1]), let acc = numero(pos[2]) else {
                fallar(nombre + ": la posicion del paso \(n + 1) esta mal escrita")
            }
            if let llegada = logica.posicion(lat: lat, lng: lng, precision: acc) {
                dice = "llega \(llegada.parada) sigue \(llegada.siguiente)"
            }
        } else if paso["aqui"] != nil {
            if let llegada = logica.aqui() {
                dice = "llega \(llegada.parada) sigue \(llegada.siguiente)"
            }
        } else if paso["saltar"] != nil {
            if let sig = logica.saltar() {
                dice = "salta sigue \(sig)"
            }
        } else if paso["sinPermiso"] != nil {
            logica.sinPermiso()
        } else {
            fallar(nombre + ": el paso \(n + 1) no se entiende")
        }
        let da = traza(logica, dice)
        let debe = esperado(tras[n])
        hechos += 1
        if da != debe {
            bien = false
            fallos += 1
            print("MAL \(nombre), paso \(n + 1)\n      la web: \(debe)\n      la app: \(da)")
        }
    }
    if bien { print("  OK  \(nombre) (\(pasos.count) pasos)") }
}
print("\(hechos - fallos)/\(hechos) pasos iguales que en la web" + (fallos > 0 ? "; \(fallos) MAL" : ""))
exit(fallos > 0 ? 1 : 0)
