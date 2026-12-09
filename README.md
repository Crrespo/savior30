# Savior 30 – Escape from Tarkov

Minimal app (black background, white text) to follow the **Savior** ending route in 30 days: 20 progress days + 10 days of Terminal runs. Spanish and English (switch in Settings or on the start screen).

App mínima (fondo negro, texto blanco) para seguir la ruta del final **Savior** en 30 días. En español e inglés (se cambia en Ajustes o en la pantalla de inicio).

## Features / Funciones

- Start screen with **test mode** (day simulator) and a big **START 30 DAYS** button with confirmation.
- The counter goes by the day you pressed START, even if the app is closed.
- Check tasks day by day. If you get ahead, tap **«Already done»** on a future day and pick the day you finished it: the rest of the calendar is rearranged and you gain Terminal days.
- **OBS overlay** (`overlay.html`) that shows the current day.
- Works offline and installs on your phone. Backup export/import in Settings.

## OBS overlay

`overlay.html` only shows the day (DÍA X / 30). It doesn't need the app.

Muestra solo el día. No depende de la app.

1. In OBS: **Sources → + → Browser**.
2. URL: `https://<user>.github.io/savior30/overlay.html?inicio=YYYY-MM-DD` (the date of Day 1 / la fecha del Día 1). Add `&lang=en` for «DAY».
3. Width 400, height 120.

## Update the GitHub Pages site / Actualizar la web

1. Go to `https://github.com/<user>/savior30/upload/main`.
2. Drag **all files and the `icons` folder** from this folder (GitHub overwrites the ones with the same name).
3. **Commit changes** and wait 1–2 minutes.
4. On the phone, close the app completely and open it again (if you still see the old version, open it twice).

When you change files in the future, bump the version in `sw.js` (`savior30-v2` → `savior30-v3`) so phones pick up the changes. Saved progress is not lost.

## Files

- `data.js` / `data-en.js`: the plan in Spanish / English (same order in both).
- `i18n.js`: interface texts.
- `core.js`: shared logic (day counter, rearranging).
- `app.js`: the app. `overlay.html`: the OBS overlay.
- `index.html`, `style.css`, `manifest.webmanifest`, `sw.js`, `icons/`.
