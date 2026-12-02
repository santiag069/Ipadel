import SwiftUI

@main
struct PadelScoreApp: App {
    @StateObject private var viewModel = MatchViewModel()

    var body: some Scene {
        WindowGroup {
            ContentView()
                .environmentObject(viewModel)
        }
    }
}
