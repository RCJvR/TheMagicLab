# WRO Mat Planner — desktop app (Windows exe)

Wraps the web planner in `../wro-mat-planner/` (Senior, Junior and Elementary
mats) in Electron, so it runs as a single portable `WRO-Mat-Planner.exe`
with no browser and no internet connection needed.

The planner's own files are **not** copied into this folder in git:
`bundle.js` copies `wro-mat-planner/` plus `assets/theme.js` and
`assets/magic-lab.css` (plus the bundled `fonts/`) into `site/` at build time. A change to the website
planner reaches the exe the next time it is built.

## Build

Download link (always the newest published build):
https://github.com/RCJvR/TheMagicLab/releases/download/wro-mat-planner/WRO-Mat-Planner.exe

On GitHub: the **Build WRO Mat Planner exe** workflow builds the exe whenever
this folder or `wro-mat-planner/` changes. Builds from `main`, and manual runs
from the Actions tab, also replace the exe in the `wro-mat-planner` release.
Builds from other branches only keep it as a run artifact.

Locally (Windows, Node 22):

    npm ci
    npm run dist        # -> dist/WRO-Mat-Planner.exe
    npm start           # run it without packaging

## Desktop differences from the website

- `window.prompt()` does not exist in Electron; `preload.js` replaces it
  with a small native dialog (`prompt.html`), used by SAVE PATH.
- "The Magic Lab" link opens themagiclab.co.za in the default browser.
- Saved robots, paths, programs and scores live in the app's own storage
  (%APPDATA%\WRO Mat Planner), separate from any browser.
- Fonts are bundled in `fonts/` (see `fonts/LICENSES.md`); `bundle.js` swaps
  the website's online font links for them, so the app needs no internet.
