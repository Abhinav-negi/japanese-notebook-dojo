# 日本語 Dojo · Japanese Notebook Dojo

An installable, offline-first Progressive Web App for learning Japanese alongside a paper notebook.

**▶ Open it now: [abhinav-negi.github.io/japanese-notebook-dojo](https://abhinav-negi.github.io/japanese-notebook-dojo/)**

![Today on a laptop](screenshots/today-wide.png)

## What's inside

- **Today**: a four-step daily session (review, new material, sentence frame, listen and shadow) with a progress ring, plus the notebook page to copy out.
- **Kana**: hiragana, katakana, voiced and combo charts. Each kana is coloured by how well you've done in drills. There's also a multiple-choice drill and the 20-kana speed gate.
- **Words**: the core 100 words in a Leitner review box (boxes count study days, not calendar days). You can add your own words.
- **Frames**: 25 sentence frames to build tile by tile, plus space to write three sentences of your own.
- **Particles**: は が を に で の と から まで か も, each explained with a Hindi comparison.
- **Listen**: shadowing with the device's Japanese voice, a repeat player, speed control and links to native recordings.
- **Finished**: a permanent record of each study day.
- **Plan**: five phases, each ending in a gate test, plus the practice page template and your data controls.

## PWA features

- **Install** to the home screen (Android, iOS, desktop Chrome or Edge). It opens full screen with its own icon and app shortcuts.
- **Works offline**: a service worker caches the whole app. Fonts are cached the first time they load.
- **Your progress stays on your device** in local storage, and the app asks the browser for persistent storage.
- **Backups**: use *Copy my progress*, *Download backup* or *Import* (Plan › Your data) to move progress between devices. This also works between this app and the claude.ai version.
- **Updates**: when a new version is deployed, an *Update ready* button appears in the top bar.

> The AI **Tutor** tab and the *Ask Claude to check* button use Claude, so they only work in the claude.ai version of the Dojo. Everything else works here, including offline.

## Install it

| Device | How |
| --- | --- |
| Android (Chrome) | Open the site and tap **Install app** in the top bar, or use ⋮ › *Install app* |
| iPhone / iPad (Safari) | Tap Share, then **Add to Home Screen** |
| Desktop (Chrome / Edge) | Click the install icon in the address bar, or **Install app** in the top bar |

For spoken Japanese, install a Japanese text-to-speech voice:
- iPhone: Settings › Accessibility › Spoken Content › Voices › Japanese
- Android: Settings › Text-to-speech › Google › Install voice data › Japanese

## Run locally

Service workers need `http://localhost` or HTTPS, so opening `index.html` from disk won't work. Serve the folder instead:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

This is a static site with no build step. Every path is relative, so it works from a sub-path such as GitHub Pages (`https://<user>.github.io/japanese-notebook-dojo/`).

GitHub Pages: Settings › Pages › *Deploy from a branch* › `main` / `(root)`.

When you change any app file, bump `VERSION` in `sw.js` so installed copies download the update.

## Files

```
index.html             the whole app (HTML, CSS, JS)
sw.js                  service worker: offline cache and updates
manifest.webmanifest   name, icons, shortcuts and screenshots for install
icons/                 app icons (any + maskable), apple-touch-icon, favicon
screenshots/           images shown in the install dialog
```
