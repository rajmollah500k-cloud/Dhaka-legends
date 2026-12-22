# Dhaka Legends

**Dhaka Legends** is an original mobile open-world 3D action sandbox (HTML5/Three.js) packaged for Android via **Capacitor**.  
**Developer:** `@ITZ_Consistency` (credited in-game).  
**Original IP:** No GTA / Vice City / Rockstar trademarks, logos, or assets.

## What's included
- `www/` — complete playable game (single-page app, local assets, no CDN required).
- Mobile touch controls (joystick + action buttons), 16:9 landscape-friendly layout.
- Graphics presets (Ultra Low / Very Low / Low / Medium / Ultra HD) for low-end devices (Nokia G20 / Helio G35 class target).
- 5-star wanted system, missions, shops/jobs/hooks, minimap, save/load, settings.
- Mobile scroll helper button (for small screens / menu overlays) so bottom buttons are reachable.
- `capacitor.config.json` + `package.json` for Android packaging.
- `.github/workflows/build-apk.yml` — GitHub Actions workflow that builds a debug APK artifact.

## Play locally (quick test)
Open `www/index.html` in a modern browser. For best results use a local server:
```bash
npx serve www
```

## Build Android APK via GitHub Actions (no local Android setup)
1. Create a new GitHub repo and upload this whole folder (or push via git).
2. Make sure the default branch is `main` (or `master`).
3. Go to **Actions** tab → enable workflows if prompted.
4. Run **"Build Android APK (Dhaka Legends)"** (or push a commit).
5. When the run finishes, open the run → **Artifacts** → download `Dhaka-Legends-debug-apk`.
6. Copy the APK to your Android phone and install (allow "Install unknown apps").

## Build locally (optional)
Requirements: Node.js 20+, Android Studio/SDK + JDK 17.
```bash
npm install
npm run build
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```
APK output: `android/app/build/outputs/apk/debug/app-debug.apk`

## Replace the logo / icon
- Replace `resources/icon.png` (your custom Dhaka Legends logo, square, 1024x1024 recommended).
- Then generate platform icons (optional, requires Capacitor assets tooling) or replace the Android mipmap icons under `android/app/src/main/res/` after `npx cap add android`.

## Notes
- The game uses local `three.min.js` and `tailwind.js` (offline-friendly inside the WebView).
- For very weak devices use **Ultra Low** preset and/or 2D compatibility mode from Settings.
- This is an original prototype project. Test on your target devices before publishing.
