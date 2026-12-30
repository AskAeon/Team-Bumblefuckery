# Bumbletown — offline phone edition
## Goal
Install a normal app on an iPhone or Android phone; all four original HTML game assets are bundled inside the installation. No remote site, account, network connection, ads, telemetry, paid currencies, or microtransactions required. The Native WebView shell uses the existing touch-first Canvas/JavaScript games and keeps the local saves in the app's storage. Do not turn this into a server-dependent app.
## Already supplied
- Capacitor native-container configuration targeting app ID `com.askaeon.bumbletown` and bundled `www/`, with no remote server URL.
- Deterministic, allowlisted staging tool with relative HTML navigation checks, network-dependency checks, and SHA-256 asset receipts. It stages only Bumbletown, Fishery, Goldworks and Lane Lab; not the original prototypes or public catalog.
- Package scripts for adding/synchronizing/opening iOS and Android projects.
- An explicit next-builder handoff below. **This is packaging source, not a signed APK or IPA.** Real-device verification and native SDK builds remain required.
## Build
Use Node 22+ and an installed Android SDK/Android Studio for Android, or Xcode with supported SDKs on macOS for iOS. The Capacitor 8 dependency range is deliberate; resolve the compatible release and commit its exact lockfile with the first successful native build. See the official [setup](https://capacitorjs.com/docs/v8/getting-started/environment-setup) and [installation](https://capacitorjs.com/docs/getting-started) documentation.
```sh
cd mobile
npm install
npm run prepare:assets
# One-time native projects:
npm run android:add
# On a Mac:
npm run ios:add
# Subsequent changes:
npm run android:sync
npm run ios:sync  # Mac
npm run android:open
npm run ios:open # Mac
```
Android: build a debug APK for physical-device QA, then a signed release as desired. iOS: configure the user's signing identity/provisioning in Xcode, build for the actual phone, and use an authorized installation or distribution route. Do not put private signing credentials in Git. Consult current platform documentation; do not promise arbitrary iPhone sideloading. No account credentials, signing key, SDK or native binary was available in the initial build workspace.
## Acceptance gates for Codex
1. Reproduce the four existing Node test harnesses, then stage the four offline assets. Verify the manifest.
2. Install dependencies with the appropriate trusted registry and lock versions. Generate the native projects; keep stable configuration/source tracked where appropriate but never generated secrets, keystores, build caches or large binaries. Use CI build artifacts rather than commits for binaries.
3. Add an original app icon, launch screen and portrait orientation; preserve the device safe areas and back navigation. Use local assets only.
4. Build and run the Android app in an emulator or on device. Test with network disabled from first launch: Bumbletown map, all three entrances, return buttons, at least one actual full level in each game, save across kill/relaunch, touch and drag controls, screen rotation/backgrounding and frame rate.
5. Build on macOS for iOS and repeat equivalent tests on a real iPhone when signing/device are available. The cloud runner may prepare the source and Android binaries; macOS/Xcode and authorized signing are still needed for iOS.
6. Harden persistence: existing browser localStorage is the current implementation. If device QA reveals data eviction or lifecycle loss, introduce an adapter backed by durable native preferences/files; version/migrate existing saves, add optional local-only export/import, avoid deleting user progress on upgrades. Save on background/resume, test interrupted writes and migration.
7. Remove outbound networking permissions where appropriate and verify no runtime network traffic, no tracking, no accounts. Test every screen in airplane mode. Keep optional future multiplayer separate; don't add it silently.
8. Deliver installable binaries with build/test receipts, hashes, exact commit and installation instructions; distinguish what was tested on real hardware, emulator, or simulation. Never publish credentials or private information.
## Next design slice
Expand Lane Lab into a one-thumb automatic-fire arcade mode with fictional robot/monster waves, increasingly interesting enemy patterns, earned upgrades, and a boss encounter every few waves. Boss circle: horizontal drag becomes orbit angle; automated stylized projectiles continue, telegraphed hazard arcs invite repositioning, and pickups appear along safe paths. Generous regular waves deliver relaxed gameplay, occasional boss waves create meaningful risk; failure restarts the level without paid rescue or arbitrary lost time. Keep the existing Lane Lab as a separate valid prototype. New bosses, art and levels must be original. 
