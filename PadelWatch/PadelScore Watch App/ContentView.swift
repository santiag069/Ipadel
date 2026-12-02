import SwiftUI

struct ContentView: View {
    @EnvironmentObject private var viewModel: MatchViewModel
    @State private var showSettings = false

    private var match: PadelMatch { viewModel.match }

    var body: some View {
        NavigationStack {
            ZStack {
                scoreboard
                if let winner = match.winner {
                    WinnerView(winner: winner, match: match)
                }
            }
            .toolbar {
                ToolbarItemGroup(placement: .bottomBar) {
                    Button {
                        viewModel.undo()
                    } label: {
                        Image(systemName: "arrow.uturn.backward")
                    }
                    .disabled(!viewModel.canUndo)
                    .accessibilityLabel("Deshacer punto")

                    Spacer()

                    Button {
                        showSettings = true
                    } label: {
                        Image(systemName: "gearshape")
                    }
                    .accessibilityLabel("Ajustes")
                }
            }
            .sheet(isPresented: $showSettings) {
                NavigationStack {
                    SettingsView()
                }
                .environmentObject(viewModel)
            }
        }
    }

    private var scoreboard: some View {
        VStack(spacing: 4) {
            header
            HStack(spacing: 6) {
                TeamScoreButton(team: .us, color: .blue, match: match) {
                    viewModel.score(.us)
                }
                TeamScoreButton(team: .them, color: .orange, match: match) {
                    viewModel.score(.them)
                }
            }
        }
        .padding(.horizontal, 4)
    }

    private var header: some View {
        HStack {
            Text(match.statusText)
                .font(.footnote.weight(.semibold))
                .foregroundStyle(match.isTiebreak || match.statusText == "Punto de oro" ? .yellow : .secondary)
            Spacer()
            // Sets ya terminados, por ejemplo "6-4 3-6".
            Text(match.finishedSets.map { "\($0.us)-\($0.them)" }.joined(separator: " "))
                .font(.footnote.monospacedDigit())
                .foregroundStyle(.secondary)
        }
        .lineLimit(1)
        .minimumScaleFactor(0.7)
    }
}

/// Botón grande de una pareja: tocarlo suma un punto.
struct TeamScoreButton: View {
    let team: Team
    let color: Color
    let match: PadelMatch
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            VStack(spacing: 2) {
                HStack(spacing: 3) {
                    Text(team.name.uppercased())
                        .font(.caption2.weight(.bold))
                        .lineLimit(1)
                        .minimumScaleFactor(0.6)
                    if match.currentServer == team && !match.isFinished {
                        Image(systemName: "tennisball.fill")
                            .font(.caption2)
                            .foregroundStyle(.yellow)
                            .accessibilityLabel("Saca")
                    }
                }

                Text(match.pointLabel(for: team))
                    .font(.system(size: 44, weight: .bold, design: .rounded))
                    .monospacedDigit()
                    .lineLimit(1)
                    .minimumScaleFactor(0.5)
                    .contentTransition(.numericText())

                Text("Juegos \(match.games(for: team))")
                    .font(.caption2.monospacedDigit())
                Text("Sets \(match.sets(for: team))")
                    .font(.caption2.monospacedDigit())
                    .opacity(0.8)
            }
            .foregroundStyle(.white)
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(
                RoundedRectangle(cornerRadius: 14, style: .continuous)
                    .fill(color.gradient)
            )
        }
        .buttonStyle(.plain)
        .disabled(match.isFinished)
        .animation(.snappy, value: match)
        .accessibilityLabel("Punto para \(team.name)")
    }
}

/// Pantalla de fin de partido.
struct WinnerView: View {
    @EnvironmentObject private var viewModel: MatchViewModel
    let winner: Team
    let match: PadelMatch

    var body: some View {
        ScrollView {
            VStack(spacing: 8) {
                Image(systemName: "trophy.fill")
                    .font(.largeTitle)
                    .foregroundStyle(.yellow)
                Text("¡Ganan \(winner.name)!")
                    .font(.headline)
                Text(match.finishedSets.map { "\($0.us)-\($0.them)" }.joined(separator: "  "))
                    .font(.title3.monospacedDigit())
                Button("Nuevo partido") {
                    viewModel.newMatch()
                }
                .tint(.green)
                Button("Deshacer último punto") {
                    viewModel.undo()
                }
                .font(.footnote)
            }
            .padding()
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(.black.opacity(0.92))
    }
}

#Preview {
    ContentView()
        .environmentObject(MatchViewModel())
}
