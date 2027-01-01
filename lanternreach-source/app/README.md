# Lanternreach on an iPhone

The app is the same game as the website, packed inside. It needs no internet, except to play together.

## Put it on your phone
You need a Mac, a cable, and an Apple account. A free one is enough for this.

1. On the Mac, install **Xcode** from the App Store and open it once. For an iPhone Duo you need Xcode 27.1 or later, which needs macOS 26.6 or later. For other iPhones Xcode 26.3 is enough, which also runs on macOS 15.6. Let it install the iOS part when it asks.
2. Download this repository: the green **Code** button on its GitHub page, then **Download ZIP**. Unpack it. Keep the folders as they are: the app takes the game from the top folder.
3. Open `lanternreach-source/app/Lanternreach.xcodeproj`.
4. Xcode > Settings > Accounts: add your Apple account.
5. Click the blue **Lanternreach** at the top of the left list, then **Signing & Capabilities**, and choose your name under **Team**. If Xcode says the identifier is taken, add a few letters to the end of **Bundle Identifier**.
6. Plug in the phone, unlock it, and tap **Trust**.
7. On the phone: Settings > Privacy & Security > **Developer Mode** on, and restart it. The switch appears once the phone has been connected to Xcode.
8. Choose your phone at the top of Xcode and press the play button.
9. If the phone says the developer is not trusted: Settings > General > VPN & Device Management > your account > Trust.

With a free account the app stops opening after 7 days. Press the play button in Xcode again and it goes on. Do not delete the app first: your heroes are kept in it.

## Bring your heroes over
On the website: Menu > **Move my heroes** > Copy my heroes from here. In the app: the same page, paste, **Bring these heroes here**.

## For whoever works on it
`node app/make-project.mjs` writes the Xcode project, `node app/icon.mjs` draws the icon from icon.svg, `node tests/app.mjs <build>` tests the app's version of the game in Chrome.
The letterings Cinzel and Outfit are under the SIL Open Font License; the licences are packed in the app.
