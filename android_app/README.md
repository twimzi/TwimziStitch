# Twimzi Android (Stitch UI prototype)

This is a standalone Android WebView app that packages the Twimzi Stitch HTML screens. It is intentionally **not connected to Supabase, Firebase, or any remote business API** yet.

## Open and run

Open the `android_app` folder in Android Studio. Use JDK 17 and install Android SDK Platform 34. Then sync Gradle and run the app.

Command-line build:

```powershell
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-17.0.21.10002-hotspot"
$env:Path = "$env:JAVA_HOME\bin;$env:Path"
.\gradlew.bat --stop
.\gradlew.bat clean
.\gradlew.bat :app:assembleDebug
```

The debug APK is generated at `app/build/outputs/apk/debug/app-debug.apk`.

## Included screens

Home, Businesses, Business Profile, Products, Services, Offers & Deals, Offer Detail, Community, Post Detail, Notifications, Saved Hub, Business Dashboard, My Profile, My Products, My Services, My Offers, My Posts, My Stories, Create Post, Create Product, Create Service, Create Story, Publish Offer, Account Security, Settings, and Help & Support.

The navigation drawer exposes the primary screens. Links inside the Stitch HTML pages are intercepted and routed to the corresponding packaged screen.

## Local-only behaviour

- Screen inputs and selections are persisted in WebView local storage on this device.
- Creating posts, products, services, offers, stories, support tickets, and profile edits stores local demo records where the screen provides the corresponding action.
- Local demo records can be reviewed on related listing screens and remain separate from server data.
- Password values are never stored by the local demo layer. Selected image previews remain in the current screen session only.
- These local records are not synced, backed up, or shared with another device. Clearing app data removes them.
- Screens that contain sample content continue to display sample content. Local mode does not create real accounts, publish content for other users, send messages, or update business records.

## Network and offline notes

The original Stitch pages load Tailwind CSS and Poppins/Material Symbols fonts from public CDNs. The app therefore needs internet access for the complete original styling and typography. The app has no backend dependency, but it is not yet a fully offline visual bundle.

Some Stitch pages refer to image numbers beyond the nine packaged drawables. Those paths are mapped to available local images as a fallback so the page does not show broken-image icons; the fallback image may not match the original design image.

## Build verification

GitHub Actions runs the navigation/asset audit, frontend HTML and inline-JavaScript checks, and Android debug build. A successful workflow is required before treating the APK as build-verified. Device/emulator testing is still required for WebView rendering, navigation, form flows, Android back behaviour, and different screen sizes.

## Project configuration

- Application ID: `com.twimzi.app`
- Minimum SDK: 21
- Compile SDK: 34
- Target SDK: 33
- Android Gradle Plugin: 8.1.4
- Gradle wrapper: 8.4
- Java source compatibility: 8 (build runs on JDK 17)
