import Foundation
import WatchKit

/// Guarda el partido, el historial para deshacer y las opciones.
/// Todo se persiste en UserDefaults, así que el marcador no se pierde
/// aunque se cierre la app o el reloj la suspenda.
@MainActor
final class MatchViewModel: ObservableObject {
    @Published private(set) var match: PadelMatch { didSet { save() } }
    @Published private(set) var history: [PadelMatch] = [] { didSet { save() } }
    /// Opciones que se usarán en el próximo partido.
    @Published var settings: MatchSettings { didSet { save() } }

    private let storageKey = "padel.savedState.v1"
    private let maxHistory = 300

    private struct SavedState: Codable {
        var match: PadelMatch
        var history: [PadelMatch]
        var settings: MatchSettings
    }

    init() {
        if let data = UserDefaults.standard.data(forKey: storageKey),
           let saved = try? JSONDecoder().decode(SavedState.self, from: data) {
            match = saved.match
            history = saved.history
            settings = saved.settings
        } else {
            let defaults = MatchSettings()
            match = PadelMatch(settings: defaults)
            settings = defaults
        }
    }

    var canUndo: Bool { !history.isEmpty }

    func score(_ team: Team) {
        var updated = match
        let outcome = updated.addPoint(to: team)
        guard outcome != .ignored else { return }
        history.append(match)
        if history.count > maxHistory { history.removeFirst() }
        match = updated
        playHaptic(for: outcome)
    }

    func undo() {
        guard let previous = history.popLast() else { return }
        match = previous
        WKInterfaceDevice.current().play(.directionDown)
    }

    func newMatch() {
        history = []
        match = PadelMatch(settings: settings)
        WKInterfaceDevice.current().play(.start)
    }

    private func playHaptic(for outcome: PointOutcome) {
        let device = WKInterfaceDevice.current()
        switch outcome {
        case .point: device.play(.click)
        case .game: device.play(.notification)
        case .set, .match: device.play(.success)
        case .ignored: break
        }
    }

    private func save() {
        let state = SavedState(match: match, history: history, settings: settings)
        if let data = try? JSONEncoder().encode(state) {
            UserDefaults.standard.set(data, forKey: storageKey)
        }
    }
}
