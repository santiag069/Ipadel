import SwiftUI

struct SettingsView: View {
    @EnvironmentObject private var viewModel: MatchViewModel
    @Environment(\.dismiss) private var dismiss
    @State private var confirmNewMatch = false

    var body: some View {
        List {
            Section {
                Toggle("Punto de oro", isOn: $viewModel.settings.goldenPoint)

                Picker("Partido", selection: $viewModel.settings.setsToWin) {
                    Text("A 1 set").tag(1)
                    Text("Mejor de 3").tag(2)
                }

                Picker("Saca primero", selection: $viewModel.settings.firstServer) {
                    Text("Nosotros").tag(Team.us)
                    Text("Ellos").tag(Team.them)
                }
            } header: {
                Text("Próximo partido")
            } footer: {
                Text("Los cambios se aplican al empezar un partido nuevo.")
            }

            Section {
                Button(role: .destructive) {
                    confirmNewMatch = true
                } label: {
                    Label("Nuevo partido", systemImage: "arrow.counterclockwise")
                }
            }
        }
        .navigationTitle("Ajustes")
        .confirmationDialog("¿Empezar un partido nuevo? Se borrará el marcador actual.",
                            isPresented: $confirmNewMatch,
                            titleVisibility: .visible) {
            Button("Empezar", role: .destructive) {
                viewModel.newMatch()
                dismiss()
            }
            Button("Cancelar", role: .cancel) {}
        }
    }
}
