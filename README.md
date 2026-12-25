# WatchApps — M5Stack StopWatch apps site

Promotional website for the M5Stack StopWatch (C152) custom apps:
**NFC Card · Sensors · ToF 90 · Theremin · Metronome · Tuner · Wi-Fi Test**

Live: **https://m5stopwatch-apps.web.app** · GitHub Pages mirror: **https://stefpappas.github.io/m5stopwatch-apps-site/**

## What is here

Site files live at the repository root (served as-is by GitHub Pages and Firebase Hosting):

- `index.html` — landing page with the 7 app cards and the article list
- `apps/*.html` — one page per app (features, hardware notes, install/flash commands, screenshots, GitHub link)
- `articles/` — 4 engineering articles:
  - `ntag215-forensics` — everything an NTAG215 tells you (UID, GET_VERSION, memory, NDEF, counters, signature, CFG)
  - `live-sensors-server` — the ESP32-S3 live sensor dashboard (RAM/socket traps, port-81 audio stream, Web Audio)
  - `theremin-imu` — gesture synth on the BMI270
  - `stuttering-mic-stream` — five causes of choppy mic audio and the fixes
- `llms.txt` and `llms-full.txt` — llmstxt.org-style index + full text for LLMs
- `style.css`, `assets/icons/*.png`, `assets/shots/*.png` — theme, app icons, watch screenshots
- `firebase.json`, `.firebaserc` — Firebase Hosting config (project `m5stopwatch-apps`, cleanUrls, llms.txt headers, 404 page)

Links are relative so the same files work under the `/m5stopwatch-apps-site/` sub-path on GitHub Pages
and at the domain root on Firebase Hosting. `404.html` and `.nojekyll` are included.

## Deploy to Firebase

```bash
npm install -g firebase-tools
firebase login
firebase deploy --only hosting --project m5stopwatch-apps
```

(Or `firebase hosting:channel:deploy preview` for a preview URL.)

## Apps on GitHub

- https://github.com/stefpappas/m5stopwatch-app-nfc
- https://github.com/stefpappas/m5stopwatch-app-sensors
- https://github.com/stefpappas/m5stopwatch-app-tof
- https://github.com/stefpappas/m5stopwatch-app-theremin
- https://github.com/stefpappas/m5stopwatch-app-metronome
- https://github.com/stefpappas/m5stopwatch-app-tuner
- https://github.com/stefpappas/m5stopwatch-app-wifitest

## License

MIT — see `LICENSE` (Copyright (c) 2026 stefpappas and M5Stack Technology CO LTD).
