# 🎾 Pádel Score — Apple Watch

App sencilla para **apuntar los puntos de un partido de pádel desde el Apple Watch**.
Hecha en SwiftUI, funciona sola en el reloj (no necesita app en el iPhone).

## Cómo se usa

| Acción | Qué hace |
| --- | --- |
| Tocar el botón **azul (Nosotros)** | Suma un punto a tu pareja |
| Tocar el botón **naranja (Ellos)** | Suma un punto a los rivales |
| Botón ↩︎ (abajo a la izquierda) | Deshace el último punto (todas las veces que quieras) |
| Botón ⚙︎ (abajo a la derecha) | Ajustes y **Nuevo partido** |

En pantalla ves:

- Los puntos del juego: `0 · 15 · 30 · 40 · AD`
- Juegos y sets de cada pareja, y los sets terminados arriba a la derecha (p. ej. `6-4 3-6`)
- 🎾 La pelota amarilla indica **quién saca**
- Avisos: *Punto de oro*, *Iguales*, *Tie-break* y la pantalla de ganador 🏆
- Vibración distinta al ganar punto, juego, set o partido

## Reglas que aplica

- Puntos 0-15-30-40.
- En 40-40: **punto de oro** (el siguiente punto gana) o **ventajas**, según el ajuste.
- Set a 6 juegos con 2 de diferencia; en **6-6 se juega tie-break** a 7 puntos con 2 de diferencia.
- Partido **al mejor de 3 sets** o **a 1 set** (ajustable).
- El saque cambia cada juego; en el tie-break cambia tras el primer punto y luego cada 2 puntos.

El marcador se guarda automáticamente: si bajas la muñeca o se cierra la app, al volver
sigue el partido donde estaba.

## Instalarla en tu Apple Watch

Necesitas un Mac con **Xcode 15 o superior** (watchOS 10+).

### Opción A — con XcodeGen (rápida)

```bash
brew install xcodegen
cd PadelWatch
xcodegen generate
open PadelScore.xcodeproj
```

### Opción B — a mano en Xcode

1. Xcode → *File → New → Project* → pestaña **watchOS** → **App**.
2. Nombre: `PadelScore`, interfaz **SwiftUI**, *Watch-only App*.
3. Borra los `.swift` que crea Xcode en la carpeta *PadelScore Watch App* y arrastra los
   de esta carpeta: `PadelScoreApp.swift`, `ContentView.swift`, `SettingsView.swift`,
   `PadelMatch.swift`, `MatchViewModel.swift`.

### Ejecutar

1. En *Signing & Capabilities* elige tu **Team** (vale tu Apple ID gratuito) y cambia el
   *Bundle Identifier* por uno tuyo (p. ej. `com.tunombre.padelscore.watchkitapp`).
2. Elige como destino un simulador de Apple Watch o **tu reloj** (emparejado con el iPhone
   conectado al Mac, con el *modo desarrollador* activado en el reloj).
3. Pulsa ▶︎ Run.

> Consejo: para que el reloj no vuelva a la esfera durante el partido, en el Watch ve a
> *Ajustes → General → Volver al reloj* y pon **Después de 1 hora** para esta app.

## Archivos

```
PadelWatch/
├── project.yml                 # Proyecto para XcodeGen
└── PadelScore Watch App/
    ├── PadelScoreApp.swift     # Punto de entrada
    ├── ContentView.swift       # Marcador (pantalla principal)
    ├── SettingsView.swift      # Ajustes y nuevo partido
    ├── PadelMatch.swift        # Reglas del pádel (lógica del marcador)
    ├── MatchViewModel.swift    # Deshacer, guardado y vibraciones
    └── Assets.xcassets         # Icono y color
```
