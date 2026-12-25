# GuitarKing Android app

Real bundled Android app (Capacitor), not a PWA/TWA wrapper: the GuitarKing
static export is built in CI from `pvwvuow/guitarking` and bundled inside the
APK. No browser bar; native icon/splash; `RECORD_AUDIO` for the tuner mic.

- Package: `ir.gitarking.app`, version 1.0.0
- Offline: catalogue, chords, search, tuner
- Online: audio streaming, account login, Yektanet ads (WebView ad counting
  may differ from the website — verify in the Yektanet panel)
- App nav (app-mode.js, injected at build): Home, Search, Tuner, Library,
  More — Blog/Writer/Contact/About/Privacy/theme/language live on More.
  The website nav is unchanged.

## Signing
CI builds a debug-signed test APK. Release signing must reuse the existing
keystore (kept by Mohammad, never in this repo): add it as GitHub Actions
secrets only with his explicit approval, then build `assembleRelease`.
