// TGOBridgeViewController.swift — Tenerife Go, la app de iPhone (1 de diciembre de 2026).
//
// La vista de Capacitor de siempre (CAPBridgeViewController), mas el plugin de la ruta del «Pase de
// viaje» con la pantalla apagada (PaseRuta.swift). Desde Capacitor 8.5 la vista la crea
// SceneDelegate.swift en codigo, y aplicar.sh le cambia «CAPBridgeViewController()» por
// «TGOBridgeViewController()» (en una plantilla sin SceneDelegate, la clase de Main.storyboard). Asi lo
// pide Capacitor para el codigo propio de una app: capacitorjs.com/docs/ios/custom-code y
// capacitorjs.com/docs/updating/8-5.

import UIKit
import Capacitor

class TGOBridgeViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        super.capacitorDidLoad()
        /* sin los modos de segundo plano en el Info.plist no se registra: la pagina no lo ve y hace la
           ruta como en la web, con la pantalla encendida */
        if PaseRutaPlugin.puedeSeguirConLaPantallaApagada {
            bridge?.registerPluginInstance(PaseRutaPlugin())
        }
    }
}
