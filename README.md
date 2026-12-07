# MISSION SDE
Build skills. Build projects. Build your future.

An offline-first Progressive Web App (PWA) for a 12-month Java backend journey. Plain HTML, CSS and JavaScript with no build step, no CDN, no accounts and no cost. Fonts (Manrope, JetBrains Mono, both SIL OFL) are bundled in `fonts/`.

## Project layout
```
index.html  styles.css  app.js     the application
sw.js                              service worker (offline cache)
manifest.json                      install metadata
fonts/  icons/                     local fonts, app icons, iPhone splash images
```

## Rules built into the app
- Daily study target is 1 to 4 hours. Settings, task creation and task editing all enforce the 4-hour (240 min) ceiling. Older data above the limit is clamped to 4 h on load, and nothing else is changed.
- Completing a task without starting its timer records 0 minutes of study. Only time the timer actually ran counts.
- A timer stores its start time in IndexedDB, so it keeps correct time across page changes, refreshes and closing the app. A timer left running from a previous day is stopped automatically on the next open, and is capped at the task's planned time because the app cannot know when you really stopped.

## App lock (PIN, fingerprint, face)
Settings, App lock. Set a 4 to 8 digit PIN. The app then locks whenever it is reopened and after the time away that you choose. Where your device supports it, you can also turn on fingerprint or face unlock, which uses your phone or computer's own screen-lock sensor.
- Needs a secure page: https:// (GitHub Pages) or localhost. Biometrics also need a screen lock set up on the device.
- The PIN is stored only on this device, as a salted PBKDF2 hash. It is not included in backup files, and it is kept when you reset data or restore a backup.
- Five wrong tries trigger a temporary lockout that grows longer.
- This is a screen lock, not encryption. It keeps casual snoopers out. Someone with technical skills and access to your unlocked browser could still bypass it.
- Forgot the PIN? "Forgot PIN?" on the lock screen erases all app data on that device so you can start again, and you can then import a backup.
- Do not use private/incognito windows: data is erased when they close.

## 1. Run it locally
Service workers need http://, not file://.
```
cd mission-sde
python3 -m http.server 8080      # or: npx serve
```
Open http://localhost:8080

## 2. Publish free with GitHub Pages
1. Create a repository on github.com and upload everything in this folder, keeping `fonts/` and `icons/`.
2. Settings, Pages, Source "Deploy from a branch", branch `main`, folder `/ (root)`, Save.
3. After about a minute the app is live at `https://YOUR-USERNAME.github.io/REPO-NAME/` (HTTPS, which installation requires).
4. To ship an update, edit the files and commit. Installed copies refresh in the background and show the new version the next time you open the app. Also bump `msde-v4` to `msde-v5` in `sw.js` when you add or rename files, so the cache list is rebuilt.

## 3. Install and use offline
- **Android (Chrome):** open the URL, menu, Install app. Or Add to Home screen.
- **iPhone/iPad (Safari only):** Share, Add to Home Screen. iOS can clear storage for sites you do not open for several weeks, so export backups.
- **Windows / Mac / Linux (Chrome or Edge):** click the install icon in the address bar, or menu, Apps, Install this site as an app.
- **Offline:** open the app once while online so it caches itself, then it works with no connection. Settings shows whether the service worker is active.

## Your data
Everything lives in your browser's IndexedDB on that device. It does not sync between devices. Use Settings, Export backup to save a JSON file, and Import backup to restore it or move to another device. Clearing site data, uninstalling the browser or resetting the app erases it. The app requests persistent storage, but browsers may refuse, and Settings tells you which happened.

## Honest limits
- This is a PWA, not a native APK or iOS app.
- Browsers cannot ring alarms or run timers while the app is closed. The timer is correct when you return because it uses clock time.
- Touch drag-and-drop on the Kanban board is not supported by mobile browsers' built-in drag events. Every card has a dropdown to move it instead.

## Later: Android APK with Capacitor
`npm init -y && npm i @capacitor/core @capacitor/cli @capacitor/android`, `npx cap init`, set `webDir` to this folder, `npx cap add android`, `npx cap sync`, then build in Android Studio. The same code is reused.
