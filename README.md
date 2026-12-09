# Savior 30 – Escape from Tarkov

Minimal app (black background, white text) to follow the **Savior** ending route in 30 days: 20 progress days + 10 days of Terminal runs. Spanish and English (switch in Settings or on the start screen).

App mínima (fondo negro, texto blanco) para seguir la ruta del final **Savior** en 30 días. En español e inglés (se cambia en Ajustes o en la pantalla de inicio).

## Features / Funciones

- Start screen with **test mode** (day simulator) and a big **START 30 DAYS** button with confirmation.
- The counter goes by the day you pressed START, even if the app is closed.
- Check tasks day by day. If you get ahead, tap **«Already done»** on a future day and pick the day you finished it: the rest of the calendar is rearranged and you gain Terminal days.
- **OBS overlay** (`overlay.html`) showing the current day, today's objectives and total objectives, synced live with the app through ntfy.sh.
- Works offline and installs on your phone. Backup export/import in Settings.

## OBS overlay

1. In the app: **Settings → OBS overlay → Turn on OBS sync**, then **Copy link**.
2. In OBS: **Sources → + → Browser**, paste the link as the URL, width 400, height 260.
3. Every checkbox you tick in the app updates the overlay within a couple of seconds.

The link contains a random code: anyone who has it can see your progress, so don't share it. **Generate a new link** creates a new one.

## Update the GitHub Pages site / Actualizar la web

1. Go to `https://github.com/<user>/savior30/upload/main`.
2. Drag **all files and the `icons` folder** from this folder (GitHub overwrites the ones with the same name).
3. **Commit changes** and wait 1–2 minutes.
4. On the phone, close the app completely and open it again (if you still see the old version, open it twice).

When you change files in the future, bump the version in `sw.js` (`savior30-v2` → `savior30-v3`) so phones pick up the changes. Saved progress is not lost.

## Files

- `data.js` / `data-en.js`: the plan in Spanish / English (same order in both).
- `i18n.js`: interface texts.
- `core.js`: shared logic (day counter, rearranging, overlay sync).
- `app.js`: the app. `overlay.html`: the OBS overlay.
- `index.html`, `style.css`, `manifest.webmanifest`, `sw.js`, `icons/`.
