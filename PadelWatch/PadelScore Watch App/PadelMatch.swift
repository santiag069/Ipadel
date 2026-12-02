import Foundation

/// Las dos parejas del partido.
enum Team: Int, Codable, CaseIterable, Hashable {
    case us = 0
    case them = 1

    var opponent: Team { self == .us ? .them : .us }

    var name: String { self == .us ? "Nosotros" : "Ellos" }
}

/// Resultado de un set ya terminado (por ejemplo 6-4).
struct SetResult: Codable, Equatable {
    var us: Int
    var them: Int
}

/// Opciones del partido.
struct MatchSettings: Codable, Equatable {
    /// Punto de oro: en 40-40 el siguiente punto gana el juego (sin ventajas).
    var goldenPoint: Bool = true
    /// Sets necesarios para ganar: 1 (a un set) o 2 (al mejor de 3).
    var setsToWin: Int = 2
    /// Pareja que saca en el primer juego.
    var firstServer: Team = .us
}

/// Qué ha pasado al sumar un punto (sirve para la vibración).
enum PointOutcome {
    case ignored, point, game, set, match
}

/// Marcador de un partido de pádel con las reglas oficiales:
/// 0-15-30-40, iguales/ventaja o punto de oro, juegos a 6 con
/// diferencia de 2 y tie-break a 7 (diferencia de 2) en 6-6.
struct PadelMatch: Codable, Equatable {
    var settings: MatchSettings

    private(set) var points: [Int] = [0, 0]
    private(set) var games: [Int] = [0, 0]
    private(set) var setsWon: [Int] = [0, 0]
    private(set) var finishedSets: [SetResult] = []
    private(set) var isTiebreak = false
    /// Pareja que saca en el juego actual (en el tie-break: la que saca el primer punto).
    private(set) var server: Team
    private(set) var winner: Team?

    init(settings: MatchSettings = MatchSettings()) {
        self.settings = settings
        self.server = settings.firstServer
    }

    // MARK: - Consultas

    func points(for team: Team) -> Int { points[team.rawValue] }
    func games(for team: Team) -> Int { games[team.rawValue] }
    func sets(for team: Team) -> Int { setsWon[team.rawValue] }

    var isFinished: Bool { winner != nil }

    /// Quién saca el punto actual. En el tie-break el saque cambia
    /// tras el primer punto y después cada dos puntos.
    var currentServer: Team {
        guard isTiebreak else { return server }
        let played = points[0] + points[1]
        return ((played + 1) / 2) % 2 == 0 ? server : server.opponent
    }

    /// Texto del marcador del juego actual para una pareja ("0", "15", "30", "40", "AD").
    func pointLabel(for team: Team) -> String {
        let mine = points[team.rawValue]
        let theirs = points[team.opponent.rawValue]
        if isTiebreak { return "\(mine)" }
        if mine >= 3 && theirs >= 3 {
            if mine == theirs { return "40" }
            return mine > theirs ? "AD" : "40"
        }
        return ["0", "15", "30", "40"][min(mine, 3)]
    }

    /// Mensaje de estado para mostrar encima del marcador.
    var statusText: String {
        if let winner { return "¡Ganan \(winner.name)!" }
        if isTiebreak { return "Tie-break" }
        if points[0] >= 3 && points[1] >= 3 && points[0] == points[1] {
            return settings.goldenPoint ? "Punto de oro" : "Iguales"
        }
        return "Set \(finishedSets.count + 1)"
    }

    // MARK: - Acciones

    @discardableResult
    mutating func addPoint(to team: Team) -> PointOutcome {
        guard winner == nil else { return .ignored }
        let t = team.rawValue
        let o = team.opponent.rawValue
        points[t] += 1

        if isTiebreak {
            if points[t] >= 7 && points[t] - points[o] >= 2 { return winGame(team) }
            return .point
        }

        if settings.goldenPoint {
            // Con punto de oro el juego se gana siempre al llegar al 4º punto.
            if points[t] >= 4 { return winGame(team) }
        } else {
            if points[t] >= 4 && points[t] - points[o] >= 2 { return winGame(team) }
            // Ventaja perdida: volvemos a iguales (40-40).
            if points[t] == 4 && points[o] == 4 { points = [3, 3] }
        }
        return .point
    }

    private mutating func winGame(_ team: Team) -> PointOutcome {
        let t = team.rawValue
        let o = team.opponent.rawValue
        let wasTiebreak = isTiebreak
        games[t] += 1
        points = [0, 0]
        // Cambio de saque. Tras un tie-break saca primero quien restó el primer punto.
        server = server.opponent

        if wasTiebreak || (games[t] >= 6 && games[t] - games[o] >= 2) {
            return winSet(team)
        }
        if games[t] == 6 && games[o] == 6 { isTiebreak = true }
        return .game
    }

    private mutating func winSet(_ team: Team) -> PointOutcome {
        finishedSets.append(SetResult(us: games[0], them: games[1]))
        setsWon[team.rawValue] += 1
        games = [0, 0]
        isTiebreak = false
        if setsWon[team.rawValue] >= settings.setsToWin {
            winner = team
            return .match
        }
        return .set
    }
}
