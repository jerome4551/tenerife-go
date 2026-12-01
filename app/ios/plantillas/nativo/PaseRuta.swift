// PaseRuta.swift — Tenerife Go, la app de iPhone (1 de diciembre de 2026).
//
// «Pase de viaje» → «Rutas en coche», con la pantalla apagada. Jerome: «¿No podemos tener la app
// hablando con la pantalla apagada? Es importante para no gastar batería». En la web no se puede: con
// la pantalla apagada el navegador para la pagina, y con ella la ubicacion y la voz. En la app, este
// plugin hace lo que modulos/pase.js hace con la pantalla encendida: sigue la ubicacion, cuenta cada
// parada al llegar (PaseRutaLogica.swift: la misma logica, probada con los mismos casos) y la lee con
// la voz del iPhone, tambien con la pantalla apagada o con otra app delante, como los navegadores del
// coche. Las frases las prepara modulos/pase.js en el idioma de la app (con los km de la carretera), y
// la pagina pinta lo que este le dice: el evento «cambio» y estado().
//
// Lo que necesita (aplicar.sh lo pone en el proyecto; sin ello TGOBridgeViewController no lo registra
// y la ruta va como en la web, con la pantalla encendida):
//   · UIBackgroundModes con «location» y «audio» (Info.plist.fragmento.plist, de tools/app_preparar.js);
//   · el permiso de ubicacion «mientras se usa», el mismo de la web: la ruta se empieza con la app
//     delante y sigue en segundo plano, con el indicador de ubicacion de iOS arriba mientras dura.
// La ubicacion se usa solo mientras dura la ruta: al contar la ultima parada (despues de decirla), al
// tocar «Terminar» o, como mucho, a las diez horas, se para.
//
// La pagina lo llama asi (window.Capacitor.Plugins.PaseRuta; los nombres, los de pluginMethods):
//   empezar(datos)  datos = { ruta, paradas: [{lat, lng}], llegadas: [[{t, l}]], siguientes: [[texto]],
//                   siguientesSin: [texto], fin, intro: [{t, l}], lengua, radio, voz }
//   frases(datos)   las mismas frases en otro idioma (la app cambio de idioma)
//   estado(), aqui(), saltar(), repetir(), voz({si}), terminar()
// y todas devuelven el estado: { activa, ruta, i, dir, seguro, ult, fin, est, voz, gpsNo,
// esperaPermiso, vozLengua, pos }, con los mismos nombres que S.marcha en modulos/pase.js.

import Foundation
import UIKit
import CoreLocation
import AVFoundation
import Capacitor

/// Una frase que decir, con el codigo de su voz («es-ES», «zh-TW»…)
struct PaseFrase {
    let texto: String
    let lengua: String
}

@objc(PaseRutaPlugin)
class PaseRutaPlugin: CAPPlugin, CAPBridgedPlugin, CLLocationManagerDelegate, AVSpeechSynthesizerDelegate {
    let identifier = "PaseRutaPlugin"
    let jsName = "PaseRuta"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "empezar", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "frases", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "estado", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "aqui", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "saltar", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "repetir", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "voz", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "terminar", returnType: CAPPluginReturnPromise)
    ]

    /// Lo que TGOBridgeViewController mira antes de registrarlo. Sin los dos modos de segundo plano en el
    /// Info.plist, iOS pararia la ruta al apagar la pantalla (y allowsBackgroundLocationUpdates = true sin
    /// «location» cierra la app): entonces no se registra y la pagina hace la ruta como en la web
    static var puedeSeguirConLaPantallaApagada: Bool {
        let modos = (Bundle.main.object(forInfoDictionaryKey: "UIBackgroundModes") as? [String]) ?? []
        return modos.contains("location") && modos.contains("audio")
    }

    /// como mucho diez horas: si nadie llega a la ultima parada ni toca «Terminar», la ubicacion se suelta sola
    static let duracionMaxima: TimeInterval = 10 * 60 * 60

    // ── la ruta ──
    private var logica: PaseRutaLogica?
    private var ruta = ""
    private var llegadas: [[PaseFrase]] = []      // por parada: el nombre, la ficha y su aviso
    private var siguientes: [[String]] = []        // [k][j]: «Próxima parada: …, a … km», al llegar a k
    private var siguientesSin: [String] = []       // [j]: «Próxima parada: …», al saltar
    private var fraseFin = ""                      // «Última parada. Fin de la ruta.»
    private var lengua = "es-ES"                   // la voz de las frases de la app
    private var vozActiva = true                   // «Pausar la voz» / «Activar la voz»
    private var ultimo: [PaseFrase] = []           // lo ultimo dicho, para «Repetir»
    private var posicion: CLLocation?
    private var sinPermiso = false
    private var esperandoPermiso = false
    private var inicio = Date()
    private var caducidad: Timer?
    private var pararAlCallar = false              // la ruta acabo: se suelta todo al acabar de hablar

    // ── la ubicacion ──
    private lazy var ubicacion: CLLocationManager = {
        let m = CLLocationManager()
        m.delegate = self
        m.desiredAccuracy = kCLLocationAccuracyNearestTenMeters
        m.distanceFilter = 25
        m.activityType = .automotiveNavigation
        m.pausesLocationUpdatesAutomatically = false
        return m
    }()
    private var siguiendo = false
    private var sesionFondo: AnyObject?            // CLBackgroundActivitySession, en iOS 17 o mas

    // ── la voz ──
    private var sintetizador = AVSpeechSynthesizer()
    private var ultimaFrase: AVSpeechUtterance?
    private var sesionAntes: (AVAudioSession.Category, AVAudioSession.Mode, AVAudioSession.CategoryOptions)?

    override func load() {
        sintetizador.delegate = self
        let centro = NotificationCenter.default
        centro.addObserver(self, selector: #selector(alVolver), name: UIApplication.didBecomeActiveNotification, object: nil)
        centro.addObserver(self, selector: #selector(alInterrumpir(_:)), name: AVAudioSession.interruptionNotification, object: AVAudioSession.sharedInstance())
    }

    // MARK: - Lo que pide la pagina

    @objc func empezar(_ call: CAPPluginCall) {
        let opciones: [AnyHashable: Any] = call.options ?? [:]
        DispatchQueue.main.async {
            guard let datos = PaseRutaPlugin.leerDatos(opciones) else {
                call.reject("Faltan datos de la ruta")
                return
            }
            self.pararTodo()
            self.logica = PaseRutaLogica(paradas: datos.paradas, radio: datos.radio)
            self.ruta = datos.ruta
            self.ponerFrases(datos)
            self.vozActiva = datos.voz
            self.inicio = Date()
            self.ultimo = datos.intro
            if self.vozActiva { self.decir(datos.intro) }
            self.arrancarUbicacion()
            self.caducidad = Timer.scheduledTimer(withTimeInterval: PaseRutaPlugin.duracionMaxima, repeats: false) { [weak self] _ in
                self?.caducar()
            }
            call.resolve(self.estadoParaJS())
        }
    }

    @objc func frases(_ call: CAPPluginCall) {
        let opciones: [AnyHashable: Any] = call.options ?? [:]
        DispatchQueue.main.async {
            guard let datos = PaseRutaPlugin.leerDatos(opciones), let l = self.logica, datos.paradas.count == l.paradas.count else {
                call.reject("Las frases no son de esta ruta")
                return
            }
            self.ponerFrases(datos)
            call.resolve(self.estadoParaJS())
        }
    }

    @objc func estado(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            call.resolve(self.estadoParaJS())
        }
    }

    @objc func aqui(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if let l = self.logica, let llegada = l.aqui() {
                self.alLlegar(llegada)
            }
            call.resolve(self.estadoParaJS())
        }
    }

    @objc func saltar(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if let l = self.logica, let sig = l.saltar() {
                let texto = (sig >= 0 && sig < self.siguientesSin.count) ? self.siguientesSin[sig] : self.fraseFin
                self.ultimo = [PaseFrase(texto: texto, lengua: self.lengua)]
                if self.vozActiva { self.decir(self.ultimo) }
                if l.acabada { self.alAcabar() }
                self.avisar()
            }
            call.resolve(self.estadoParaJS())
        }
    }

    @objc func repetir(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if self.logica != nil && !self.ultimo.isEmpty { self.decir(self.ultimo) }
            call.resolve(self.estadoParaJS())
        }
    }

    @objc func voz(_ call: CAPPluginCall) {
        let opciones: [AnyHashable: Any] = call.options ?? [:]
        let si = (opciones["si"] as? NSNumber)?.boolValue ?? true
        DispatchQueue.main.async {
            self.vozActiva = si
            if !si { self.callar() }
            call.resolve(self.estadoParaJS())
        }
    }

    @objc func terminar(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.pararTodo()
            call.resolve(self.estadoParaJS())
        }
    }

    // MARK: - Los datos de la pagina

    private struct Datos {
        let ruta: String
        let paradas: [PaseParada]
        let llegadas: [[PaseFrase]]
        let siguientes: [[String]]
        let siguientesSin: [String]
        let fin: String
        let intro: [PaseFrase]
        let lengua: String
        let radio: Double
        let voz: Bool
    }

    private static func leerNumero(_ v: Any?) -> Double? {
        guard let n = v as? NSNumber else { return nil }
        let d = n.doubleValue
        return d.isFinite ? d : nil
    }

    private static func leerFrases(_ v: Any?) -> [PaseFrase] {
        guard let lista = v as? [Any] else { return [] }
        var frases: [PaseFrase] = []
        for x in lista {
            guard let o = x as? [String: Any], let t = o["t"] as? String, !t.isEmpty else { continue }
            frases.append(PaseFrase(texto: t, lengua: (o["l"] as? String) ?? "es-ES"))
        }
        return frases
    }

    private static func leerTextos(_ v: Any?) -> [String] {
        guard let lista = v as? [Any] else { return [] }
        return lista.map { ($0 as? String) ?? "" }
    }

    private static func leerDatos(_ o: [AnyHashable: Any]) -> Datos? {
        guard let lista = o["paradas"] as? [Any] else { return nil }
        var paradas: [PaseParada] = []
        for x in lista {
            guard let p = x as? [String: Any], let lat = leerNumero(p["lat"]), let lng = leerNumero(p["lng"]) else { return nil }
            paradas.append(PaseParada(lat: lat, lng: lng))
        }
        let n = paradas.count
        let llegadas = ((o["llegadas"] as? [Any]) ?? []).map { leerFrases($0) }
        let siguientes = ((o["siguientes"] as? [Any]) ?? []).map { leerTextos($0) }
        let siguientesSin = leerTextos(o["siguientesSin"])
        guard n >= 2, llegadas.count == n, siguientes.count == n, siguientes.allSatisfy({ $0.count == n }),
              siguientesSin.count == n, let fin = o["fin"] as? String else { return nil }
        return Datos(ruta: (o["ruta"] as? String) ?? "",
                     paradas: paradas,
                     llegadas: llegadas,
                     siguientes: siguientes,
                     siguientesSin: siguientesSin,
                     fin: fin,
                     intro: leerFrases(o["intro"]),
                     lengua: (o["lengua"] as? String) ?? "es-ES",
                     radio: leerNumero(o["radio"]) ?? 350,
                     voz: (o["voz"] as? NSNumber)?.boolValue ?? true)
    }

    private func ponerFrases(_ d: Datos) {
        llegadas = d.llegadas
        siguientes = d.siguientes
        siguientesSin = d.siguientesSin
        fraseFin = d.fin
        lengua = d.lengua
    }

    /// Lo que la pagina pinta: los mismos nombres que S.marcha en modulos/pase.js
    private func estadoParaJS() -> [String: Any] {
        guard let l = logica else { return ["activa": false] }
        var est: [Any] = []
        for e in l.estados {
            if e == .pendiente {
                est.append(NSNull())
            } else {
                est.append(e.rawValue)
            }
        }
        var d: [String: Any] = [
            "activa": true,
            "ruta": ruta,
            "i": l.actual,
            "dir": l.sentido,
            "seguro": l.seguro,
            "ult": l.ultima,
            "fin": l.acabada,
            "est": est,
            "voz": vozActiva,
            "gpsNo": sinPermiso,
            "esperaPermiso": esperandoPermiso,
            "vozLengua": vozPara(lengua) != nil
        ]
        if let p = posicion {
            let acc: Double = p.horizontalAccuracy >= 0 ? p.horizontalAccuracy : 9999
            d["pos"] = ["lat": p.coordinate.latitude, "lng": p.coordinate.longitude, "acc": acc]
        } else {
            d["pos"] = NSNull()
        }
        return d
    }

    /// Con la app delante, la pagina se entera al momento; en segundo plano no se le manda nada (su
    /// pagina esta parada) y al volver se le manda todo de una vez (alVolver)
    private func avisar() {
        guard logica != nil else { return }
        if UIApplication.shared.applicationState == .active {
            notifyListeners("cambio", data: estadoParaJS())
        }
    }

    @objc func alVolver() {
        DispatchQueue.main.async {
            if self.logica != nil { self.notifyListeners("cambio", data: self.estadoParaJS()) }
        }
    }

    // MARK: - Las llegadas

    private func alLlegar(_ llegada: PaseLlegada) {
        guard let l = logica else { return }
        var frases: [PaseFrase] = llegada.parada < llegadas.count ? llegadas[llegada.parada] : []
        if llegada.siguiente >= 0 {
            var texto = ""
            if llegada.parada < siguientes.count && llegada.siguiente < siguientes[llegada.parada].count {
                texto = siguientes[llegada.parada][llegada.siguiente]
            }
            if texto.isEmpty && llegada.siguiente < siguientesSin.count {
                texto = siguientesSin[llegada.siguiente]
            }
            frases.append(PaseFrase(texto: texto, lengua: lengua))
        } else {
            frases.append(PaseFrase(texto: fraseFin, lengua: lengua))
        }
        ultimo = frases
        if vozActiva { decir(frases) }
        if l.acabada { alAcabar() }
        avisar()
    }

    /// La ruta acabo (la ultima parada, o «Saltar» en la ultima): lo que se esta diciendo se dice entero
    /// y luego se suelta la ubicacion y la voz. La pagina sigue viendo la ruta acabada hasta «Terminar»
    private func alAcabar() {
        caducidad?.invalidate()
        caducidad = nil
        if ultimaFrase == nil {
            soltarTodo()
            return
        }
        pararAlCallar = true
        /* por si la voz no avisa de que ha acabado */
        DispatchQueue.main.asyncAfter(deadline: .now() + 120) { [weak self] in
            guard let self = self, self.pararAlCallar else { return }
            self.pararAlCallar = false
            self.soltarTodo()
        }
    }

    private func soltarTodo() {
        pararUbicacion()
        soltarAudio(restaurar: true)
    }

    /// A las diez horas: como si se hubiera acabado, sin decir nada
    private func caducar() {
        guard let l = logica, !l.acabada else { return }
        l.acabar()
        callar()
        alAcabar()
        avisar()
    }

    /// «Terminar», o una ruta nueva: se para todo y se olvida la ruta
    private func pararTodo() {
        caducidad?.invalidate()
        caducidad = nil
        pararAlCallar = false
        pararUbicacion()
        callar()
        soltarAudio(restaurar: true)
        logica = nil
        ruta = ""
        ultimo = []
        posicion = nil
        sinPermiso = false
    }

    // MARK: - La ubicacion

    private func arrancarUbicacion() {
        let m = ubicacion
        switch m.authorizationStatus {
        case .notDetermined:
            esperandoPermiso = true
            m.requestWhenInUseAuthorization()
        case .denied, .restricted:
            quedarseSinPermiso()
        default:
            esperandoPermiso = false
            if !siguiendo {
                m.allowsBackgroundLocationUpdates = true
                m.showsBackgroundLocationIndicator = true
                m.startUpdatingLocation()
                siguiendo = true
            }
            /* sin ella, desde iOS 17 la app puede quedarse minutos sin posiciones con la pantalla apagada */
            if #available(iOS 17.0, *), sesionFondo == nil {
                sesionFondo = CLBackgroundActivitySession()
            }
        }
    }

    private func pararUbicacion() {
        if siguiendo {
            ubicacion.stopUpdatingLocation()
            ubicacion.allowsBackgroundLocationUpdates = false
            siguiendo = false
        }
        if #available(iOS 17.0, *) {
            (sesionFondo as? CLBackgroundActivitySession)?.invalidate()
        }
        sesionFondo = nil
        esperandoPermiso = false
    }

    private func quedarseSinPermiso() {
        guard let l = logica else { return }
        sinPermiso = true
        esperandoPermiso = false
        l.sinPermiso()
        avisar()
    }

    func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        guard let l = logica, siguiendo else { return }
        var hay = false
        for loc in locations {
            /* las de antes de «Empezar la ruta» (la cache de iOS) no cuentan */
            if loc.timestamp < inicio.addingTimeInterval(-5) { continue }
            posicion = loc
            sinPermiso = false
            hay = true
            let precision: Double = loc.horizontalAccuracy >= 0 ? loc.horizontalAccuracy : 9999
            if let llegada = l.posicion(lat: loc.coordinate.latitude, lng: loc.coordinate.longitude, precision: precision) {
                alLlegar(llegada)
            }
            if l.acabada { break }
        }
        if hay { avisar() }
        if Date().timeIntervalSince(inicio) > PaseRutaPlugin.duracionMaxima { caducar() }
    }

    func locationManager(_ manager: CLLocationManager, didFailWithError error: Error) {
        guard logica != nil else { return }
        if let e = error as? CLError, e.code == .denied { quedarseSinPermiso() }
    }

    func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        guard let l = logica, !l.acabada else { return }
        switch manager.authorizationStatus {
        case .authorizedAlways, .authorizedWhenInUse:
            if esperandoPermiso || !siguiendo {
                sinPermiso = false
                arrancarUbicacion()
                avisar()
            }
        case .denied, .restricted:
            quedarseSinPermiso()
        default:
            break
        }
    }

    // MARK: - La voz

    /// La voz instalada para un idioma: la de su codigo, o una del mismo idioma (como pickVoice() en index.html)
    private func vozPara(_ codigo: String) -> AVSpeechSynthesisVoice? {
        if let v = AVSpeechSynthesisVoice(language: codigo) { return v }
        let norma = codigo.replacingOccurrences(of: "_", with: "-").lowercased()
        let prefijo = String(norma.prefix(2))
        let voces = AVSpeechSynthesisVoice.speechVoices()
        if let v = voces.first(where: { $0.language.lowercased() == norma }) { return v }
        return voces.first(where: { $0.language.lowercased().hasPrefix(prefijo) })
    }

    /// decir() de modulos/pase.js: una frase detras de otra, cada una con la voz de su idioma; la que no
    /// tiene voz se salta. Lo que se estaba diciendo se corta (un sintetizador nuevo: el viejo, parado)
    private func decir(_ frases: [PaseFrase]) {
        if sintetizador.isSpeaking || sintetizador.isPaused {
            sintetizador.delegate = nil
            sintetizador.stopSpeaking(at: .immediate)
            sintetizador = AVSpeechSynthesizer()
            sintetizador.delegate = self
        }
        ultimaFrase = nil
        var cola: [AVSpeechUtterance] = []
        for f in frases {
            guard !f.texto.isEmpty, let v = vozPara(f.lengua) else { continue }
            let u = AVSpeechUtterance(string: f.texto)
            u.voice = v
            u.rate = AVSpeechUtteranceDefaultSpeechRate * 0.95
            u.postUtteranceDelay = 0.25
            cola.append(u)
        }
        guard let ultima = cola.last else { return }
        activarAudio()
        ultimaFrase = ultima
        for u in cola { sintetizador.speak(u) }
    }

    private func callar() {
        ultimaFrase = nil
        if sintetizador.isSpeaking || sintetizador.isPaused {
            sintetizador.stopSpeaking(at: .immediate)
        }
        soltarAudio(restaurar: false)
    }

    /// Como los navegadores del coche: la voz baja el volumen de la musica y para los podcasts mientras
    /// habla, suena con el interruptor de silencio puesto y sigue con la pantalla apagada
    private func activarAudio() {
        let s = AVAudioSession.sharedInstance()
        if sesionAntes == nil { sesionAntes = (s.category, s.mode, s.categoryOptions) }
        do {
            try s.setCategory(.playback, mode: .voicePrompt, options: [.duckOthers, .interruptSpokenAudioAndMixWithOthers])
            try s.setActive(true)
        } catch {
            CAPLog.print("⚡️  PaseRuta: no se pudo activar el audio: \(error.localizedDescription)")
        }
    }

    /// Al callar, la musica vuelve a su volumen; al acabar la ruta, el audio queda como estaba
    private func soltarAudio(restaurar: Bool) {
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.4) { [weak self] in
            guard let self = self, self.ultimaFrase == nil, !self.sintetizador.isSpeaking else { return }
            let s = AVAudioSession.sharedInstance()
            try? s.setActive(false, options: .notifyOthersOnDeactivation)
            if restaurar, let antes = self.sesionAntes {
                try? s.setCategory(antes.0, mode: antes.1, options: antes.2)
                self.sesionAntes = nil
            }
        }
    }

    private func alCallar(_ u: AVSpeechUtterance) {
        guard let ultima = ultimaFrase, u === ultima else { return }
        ultimaFrase = nil
        if pararAlCallar {
            pararAlCallar = false
            soltarTodo()
        } else {
            soltarAudio(restaurar: false)
        }
    }

    func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
        DispatchQueue.main.async { self.alCallar(utterance) }
    }

    func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didCancel utterance: AVSpeechUtterance) {
        DispatchQueue.main.async { self.alCallar(utterance) }
    }

    /// Una llamada de telefono: al colgar, la voz sigue donde iba
    @objc func alInterrumpir(_ aviso: Notification) {
        guard let info = aviso.userInfo, let valor = info[AVAudioSessionInterruptionTypeKey] as? UInt,
              let tipo = AVAudioSession.InterruptionType(rawValue: valor) else { return }
        DispatchQueue.main.async {
            if tipo == .ended && self.sintetizador.isPaused {
                self.activarAudio()
                self.sintetizador.continueSpeaking()
            }
        }
    }
}
