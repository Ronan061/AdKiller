// plays the app the way a person does: by pressing what is on the screen. Pictures are kept in the test's report
import XCTest

final class PlayTests: XCTestCase {
    private let app = XCUIApplication()

    override func setUp() {
        continueAfterFailure = false
        XCUIDevice.shared.orientation = .portrait
    }

    private func picture(_ name: String) {
        let shot = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
        shot.name = name
        shot.lifetime = .keepAlways
        add(shot)
    }

    private func button(_ name: String, wait: TimeInterval = 60) -> XCUIElement {
        let found = app.webViews.buttons[name].firstMatch
        XCTAssertTrue(found.waitForExistence(timeout: wait), "no button \(name)")
        return found
    }

    /// on the screen, and not under the camera, the clock or the line at the bottom
    private func reachable(_ names: [String], _ when: String) {
        let screen = app.windows.firstMatch.frame
        for name in names {
            let b = button(name)
            XCTAssertTrue(screen.contains(b.frame.insetBy(dx: 2, dy: 2)), "\(name) is off the screen \(when): \(b.frame) of \(screen)")
            XCTAssertTrue(b.isHittable, "\(name) cannot be pressed \(when)")
        }
    }

    func testPlay() {
        app.launch()
        let start = button("Create your hero", wait: 180)
        picture("1 title")
        start.tap()
        button("Suggest").tap()
        picture("2 new hero")
        let name = app.webViews.textFields.firstMatch.value as? String ?? ""
        XCTAssertFalse(name.isEmpty)
        button("Create hero").tap()
        let hud = ["Jump", "Menu"]
        reachable(hud, "upright")
        picture("3 playing")

        // walk: a thumb on the left side, pushed up and held
        let left = app.coordinate(withNormalizedOffset: CGVector(dx: 0.2, dy: 0.75))
        left.press(forDuration: 0.3, thenDragTo: app.coordinate(withNormalizedOffset: CGVector(dx: 0.2, dy: 0.62)), withVelocity: .slow, thenHoldForDuration: 3)
        button("Jump").tap()
        picture("4 walked")

        // turn the phone
        XCUIDevice.shared.orientation = .landscapeLeft
        sleep(5)
        reachable(hud, "sideways")
        picture("5 sideways")
        XCUIDevice.shared.orientation = .portrait
        sleep(5)
        reachable(hud, "upright again")

        // the menu, which has no way back to a website here
        button("Menu").tap()
        _ = button("Move my heroes")
        XCTAssertFalse(app.webViews.buttons["Back to Ad killer"].exists)
        picture("6 menu")
        button("Keep playing").tap()

        // out to the home screen and back
        XCUIDevice.shared.press(.home)
        sleep(4)
        app.activate()
        reachable(hud, "after coming back")
        picture("7 back")

        // closed altogether: the hero is still there
        sleep(6)
        app.terminate()
        app.launch()
        button("Choose your hero", wait: 180).tap()
        picture("8 heroes")
        let hero = app.webViews.buttons.matching(NSPredicate(format: "label ENDSWITH %@", "as " + name)).firstMatch // "Start as" or "Play as"
        XCTAssertTrue(hero.waitForExistence(timeout: 20), "\(name) is gone")
        hero.tap()
        reachable(hud, "the second time")
    }
}
