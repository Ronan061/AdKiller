// Lanternreach as an iPhone app: the game's own files, packed inside, shown on the whole screen. Nothing of the game is fetched from the internet.
import AVFoundation
import SwiftUI
import WebKit

@main
struct LanternreachApp: App {
    var body: some Scene {
        WindowGroup {
            GameView()
                .ignoresSafeArea()
                .background(Color(red: 0.05, green: 0.10, blue: 0.07).ignoresSafeArea())
                .statusBarHidden()
                .persistentSystemOverlays(.hidden)
                .defersSystemGestures(on: .all) // a swipe near the edge belongs to the game first
        }
    }
}

struct GameView: UIViewRepresentable {
    func makeCoordinator() -> Game { Game() }
    func makeUIView(context: Context) -> WKWebView { context.coordinator.start() }
    func updateUIView(_ view: WKWebView, context: Context) {}
}

@MainActor
final class Game: NSObject, WKNavigationDelegate, WKScriptMessageHandler {
    private let heroes = HeroFile()
    private let scripts = WKUserContentController()
    private let home = URL(string: "lanternreach://game/lanternreach.html")!

    func start() -> WKWebView {
        // plays beside your own music, and the phone's silent switch counts
        try? AVAudioSession.sharedInstance().setCategory(.ambient)
        UIApplication.shared.isIdleTimerDisabled = true // the screen stays on while you play

        let setup = WKWebViewConfiguration()
        setup.setURLSchemeHandler(GameFiles(), forURLScheme: "lanternreach")
        setup.allowsInlineMediaPlayback = true
        setup.mediaTypesRequiringUserActionForPlayback = []
        setup.userContentController = scripts
        scripts.add(self, name: "lr")
        tellGame()

        let view = WKWebView(frame: .zero, configuration: setup)
        view.navigationDelegate = self
        view.isOpaque = false
        view.backgroundColor = .clear
        view.allowsLinkPreview = false
        view.scrollView.isScrollEnabled = false
        view.scrollView.bounces = false
        view.scrollView.contentInsetAdjustmentBehavior = .never
        #if DEBUG
        view.isInspectable = true
        if ProcessInfo.processInfo.arguments.contains("-trial") { Task { await trial(view) } }
        #endif
        view.load(URLRequest(url: home))
        return view
    }

    // what the game finds when it starts: that it is an app, and the heroes kept on this phone
    private func tellGame() {
        scripts.removeAllUserScripts()
        let about: [String: Any] = [
            "version": Bundle.main.infoDictionary?["CFBundleShortVersionString"] as? String ?? "",
            "save": heroes.read() ?? "",
        ]
        guard let data = try? JSONSerialization.data(withJSONObject: about), let text = String(data: data, encoding: .utf8) else { return }
        scripts.addUserScript(WKUserScript(source: "window.__LRAPP=\(text);", injectionTime: .atDocumentStart, forMainFrameOnly: true))
    }

    // what the game asks for: keep the heroes, or copy a text
    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, let ask = message.body as? [String: Any] else { return }
        if let save = ask["save"] as? String { heroes.write(save) }
        if let text = ask["copy"] as? String { UIPasteboard.general.string = text }
    }

    #if DEBUG
    // test builds only: plays a little by itself and writes down what it found (see ci/iphone.yml)
    private func trial(_ view: WKWebView) async {
        let steps = """
        const w = ms => new Promise(r => setTimeout(r, ms)), t0 = performance.now();
        while (!window.lanternreach || document.getElementById('title').hidden) { if (performance.now() - t0 > 90000) return JSON.stringify({ stuck: document.body.innerText.slice(0, 200) }); await w(200); }
        const o = { ready: Math.round(performance.now()), app: __LRAPP.version }, kept = __LRAPP.save ? JSON.parse(__LRAPP.save) : null;
        o.kept = kept && [kept.lvl, kept.gold]; await document.fonts.ready; o.fonts = [...document.fonts].map(f => f.family + ' ' + f.status);
        o.code = typeof CompressionStream; o.friends = typeof RTCPeerConnection; o.size = [innerWidth, innerHeight, devicePixelRatio];
        const g = document.createElement('canvas').getContext('webgl2'); o.webgl2 = !!g;
        lanternreach.startAs('bram'); await w(3000); o.started = [lanternreach.S.lvl, lanternreach.S.gold];
        if (!kept) { lanternreach.S.lvl = 9; lanternreach.S.gold = 4321; } lanternreach.persist();
        let n = 0; const t1 = performance.now(); while (performance.now() - t1 < 8000) { await new Promise(requestAnimationFrame); n++; }
        o.pictures = Math.round(n / (performance.now() - t1) * 10000) / 10; return JSON.stringify(o);
        """
        var said = ""
        do { said = try await view.callAsyncJavaScript(steps, arguments: [:], in: nil, contentWorld: .page) as? String ?? "nothing" } catch { said = "failed: \(error)" }
        try? said.write(to: FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0].appendingPathComponent("trial.txt"), atomically: true, encoding: .utf8)
    }
    #endif

    // only the game itself is shown here
    func webView(_ view: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping @MainActor (WKNavigationActionPolicy) -> Void) {
        decisionHandler(action.request.url?.scheme == "lanternreach" ? .allow : .cancel)
    }

    // the phone may stop the game to free memory: start again where you were
    func webViewWebContentProcessDidTerminate(_ view: WKWebView) {
        tellGame()
        view.load(URLRequest(url: home))
    }
}

/// Hands the game its own files out of the app.
final class GameFiles: NSObject, WKURLSchemeHandler {
    private let kinds = ["html": "text/html; charset=utf-8", "js": "text/javascript; charset=utf-8", "css": "text/css; charset=utf-8", "ttf": "font/ttf"]

    func webView(_ view: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url, let root = Bundle.main.resourceURL else { return task.didFailWithError(URLError(.badURL)) }
        let parts = url.path.split(separator: "/").map(String.init)
        let file = parts.reduce(root) { $0.appendingPathComponent($1) }
        guard !parts.isEmpty, !parts.contains(".."), let kind = kinds[file.pathExtension], let data = try? Data(contentsOf: file, options: .mappedIfSafe),
              let answer = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: ["Content-Type": kind, "Content-Length": String(data.count)])
        else { return task.didFailWithError(URLError(.fileDoesNotExist)) }
        task.didReceive(answer)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ view: WKWebView, stop task: WKURLSchemeTask) {}
}

/// The heroes, in a file of the app's own. It is part of the phone's backup. The one from before today is kept beside it.
final class HeroFile {
    private let folder = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
    private var file: URL { folder.appendingPathComponent("heroes.json") }
    private var before: URL { folder.appendingPathComponent("heroes-before.json") }
    private var kept = false

    private func good(_ data: Data) -> Bool { (try? JSONSerialization.jsonObject(with: data)) is [String: Any] }

    func read() -> String? {
        for place in [file, before] { if let data = try? Data(contentsOf: place), good(data) { return String(data: data, encoding: .utf8) } }
        return nil
    }

    func write(_ save: String) {
        guard let data = save.data(using: .utf8), data.count < 5_000_000, good(data) else { return }
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        if !kept, let old = try? Data(contentsOf: file), good(old) { try? old.write(to: before, options: .atomic) } // once each time the app is opened
        kept = true
        try? data.write(to: file, options: .atomic)
    }
}
