// The finger on the simulated iPhone. First the steps of a player in Safari: Share, Add to Home Screen, Add. Then it does what play.js wants.
// serve.js on the Mac is the website. They talk with small files in /tmp/phone.
import XCTest

final class Steps: XCTestCase {
    let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
    let board = XCUIApplication(bundleIdentifier: "com.apple.springboard")
    let web = XCUIApplication(bundleIdentifier: "com.apple.webapp")
    let dir = "/tmp/phone/"
    var count = 0

    func pause(_ s: Double) { RunLoop.current.run(until: Date().addingTimeInterval(s)) }
    func shot(_ name: String) {
        count += 1
        FileManager.default.createFile(atPath: dir + String(format: "%02d_", count) + name + ".png", contents: XCUIScreen.main.screenshot().pngRepresentation)
        print("@@SHOT \(count) \(name)")
    }
    func mark(_ name: String) { FileManager.default.createFile(atPath: dir + name, contents: Data()) }
    func unmark(_ name: String) { try? FileManager.default.removeItem(atPath: dir + name) }
    func until(_ name: String, _ seconds: Double) -> Bool {
        let end = Date().addingTimeInterval(seconds)
        while Date() < end { if FileManager.default.fileExists(atPath: dir + name) { return true }; pause(0.5) }
        return false
    }
    func tree(_ app: XCUIApplication, _ title: String) {
        let lines = app.debugDescription.split(separator: "\n").filter { l in ["Button,", "Cell,", "Switch,", "TextField,", "Icon,", "Alert,", "NavigationBar,", "StaticText,"].contains { l.contains($0) } }
        print("@@TREE \(title)"); for l in lines.prefix(130) { print("  |" + l.trimmingCharacters(in: .whitespaces).prefix(200)) }
    }
    // can it be touched? While a sheet still moves in, its buttons have no place yet, and asking XCTest then ends the whole test
    func there(_ e: XCUIElement) -> Bool {
        guard e.exists else { return false }
        let f = e.frame
        guard f.midX.isFinite && f.midY.isFinite && f.width > 1 && f.height > 1 else { return false }
        return board.frame.contains(CGPoint(x: f.midX, y: f.midY)) && e.isEnabled && e.isHittable
    }
    // the first button that has one of these names and can be touched
    func find(_ app: XCUIApplication, _ names: [String]) -> XCUIElement? {
        for n in names {
            let q = app.buttons.matching(NSPredicate(format: "label ==[c] %@ OR identifier == %@", n, n))
            for i in 0..<min(q.count, 5) { let e = q.element(boundBy: i); if there(e) { print("@@FOUND \(n): button '\(e.identifier)' '\(e.label)' \(e.frame)"); return e } }
        }
        print("@@NOT FOUND \(names)")
        return nil
    }
    // a button that comes a little later
    func later(_ app: XCUIApplication, _ names: [String], _ seconds: Double) -> XCUIElement? {
        let end = Date().addingTimeInterval(seconds)
        while Date() < end { if let e = find(app, names) { return e }; pause(1) }
        return nil
    }
    // a line of the share sheet. The page behind it can hold the same words: they do not count
    func line(_ name: String) -> XCUIElement? {
        for q in [safari.cells.staticTexts.matching(identifier: name), safari.cells.matching(identifier: name), safari.cells.buttons.matching(identifier: name), safari.sheets.staticTexts.matching(identifier: name), safari.buttons.matching(identifier: name)] {
            for i in 0..<min(q.count, 4) { let e = q.element(boundBy: i); if there(e) { print("@@LINE \(name) \(e.elementType.rawValue) \(e.frame)"); return e } }
        }
        print("@@NO LINE \(name)")
        return nil
    }

    func testSteps() {
        continueAfterFailure = true
        let device = XCUIDevice.shared
        turn(.portrait)
        let site = ProcessInfo.processInfo.environment["SITE"] ?? ""      // an address that is online, or nothing: then serve.js on the Mac is the website
        device.system.open(URL(string: site.isEmpty ? "http://localhost:8080/horizons/" : site)!)
        print("@@PAGE \(until("safari", 150))"); pause(4); shot("safari"); tree(safari, "safari")

        find(safari, ["xmark.circle.fill"])?.tap(); pause(1)      // a hint of iOS 26 about its new menu

        // 1. Share
        if let b = find(safari, ["ShareButton", "Share"]) { b.tap() }
        else if let m = find(safari, ["MoreMenuButton"] + (ProcessInfo.processInfo.operatingSystemVersion.majorVersion == 26 ? ["More"] : []) + ["PageFormatMenuButton", "PageMenuButton", "Page Menu", "More", "Menu"]) {      // the three dots of iOS 26 have no name of their own in its first versions
            m.tap(); pause(2); shot("menu"); tree(safari, "menu")
            find(safari, ["Share", "Share…", "Share...", "ShareButton", "Share Page"])?.tap()
        }
        pause(4); shot("share"); tree(safari, "share")

        // 2. Add to Home Screen
        var add = line("Add to Home Screen"), n = 0
        while add == nil && n < 5 {
            if n == 1, let more = line("View More") { more.tap() } else { safari.swipeUp() }
            pause(1.5); n += 1; shot("scrolled"); add = line("Add to Home Screen")
        }
        if add == nil { tree(safari, "no line") }
        shot("list"); add?.tap(); pause(3); shot("add"); tree(safari, "add")

        // 3. Add
        later(safari, ["Add"], 40)?.tap(); pause(4); shot("added")

        // 4. the game from its icon. From here play.js says what the finger does
        guard homeIcon() != nil else { shot("home"); tree(board, "home"); XCTFail("no icon"); return }
        shot("home"); mark("hand"); hand()
    }
    func hand() {
        let end = Date().addingTimeInterval(2500), device = XCUIDevice.shared
        while Date() < end {
            guard let t = try? String(contentsOfFile: dir + "do", encoding: .utf8) else { pause(0.1); continue }
            unmark("do")
            let w = t.split(separator: " ").map(String.init), n = w.dropFirst().map { Double($0) ?? 0 }
            switch w[0] {
            case "tap": place(n[0], n[1]).tap()
            case "drag": place(n[0], n[1]).press(forDuration: 0.15, thenDragTo: place(n[2], n[3]))
            case "way": way = w[1]
            case "home": device.press(.home)
            case "icon": turn(.portrait); homeIcon()?.tap(); if w.count > 1 { pause(n[0]); turn(.landscapeLeft) }      // turn the phone so many seconds later
            case "left": turn(.landscapeLeft)
            case "up": turn(.portrait)
            case "shot": shot(w[1])
            case "end": return
            default: print("@@UNKNOWN \(t)")
            }
            pause(0.1); mark("did")
        }
        XCTFail("too long")
    }
    // a place on the glass, 0 to 1, as the phone lies now. The Home Screen always tells its upright size, so the points are counted here. play.js looks which way is right
    var way = "points"
    func place(_ x: Double, _ y: Double) -> XCUICoordinate {
        if way == "web" { return web.coordinate(withNormalizedOffset: CGVector(dx: x, dy: y)) }
        let s = board.frame.size, a = min(s.width, s.height), b = max(s.width, s.height)
        let p = XCUIDevice.shared.orientation != .landscapeLeft ? CGVector(dx: x * a, dy: y * b) : way == "turned" ? CGVector(dx: (1 - y) * a, dy: x * b) : CGVector(dx: x * b, dy: y * a)
        return board.coordinate(withNormalizedOffset: CGVector(dx: 0, dy: 0)).withOffset(p)
    }
    func turn(_ o: UIDeviceOrientation) { let d = XCUIDevice.shared; if d.orientation != o && (o != .portrait || d.orientation.isLandscape) { d.orientation = o } }
    func homeIcon() -> XCUIElement? {
        XCUIDevice.shared.press(.home); pause(1.5); XCUIDevice.shared.press(.home); pause(1.5)
        for _ in 0..<5 { let e = board.icons["Horizons"]; if there(e) { return e }; board.swipeLeft(); pause(1.2) }
        return nil
    }
}
