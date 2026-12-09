# Savior 30 – Escape from Tarkov

App minimalista (fondo negro y texto blanco) para seguir la ruta del final **Savior** en 30 días: 20 días de progreso y 10 de runs de Terminal.

- Al abrirla sale la configuración: puedes **probarla en modo prueba** (con un simulador de días) o pulsar el botón grande **INICIAR 30 DÍAS**, que te pide confirmación.
- El contador cuenta desde el día en que lo iniciaste, aunque cierres la app.
- Marca las tareas de cada día. Si te adelantas, pulsa **«Ya lo he hecho»** en un día futuro y elige qué día lo terminaste: el resto del calendario se reorganiza y ganas días de Terminal. Si vas tarde, lo pendiente se va moviendo y verás cuántos días de Terminal te quedan.
- Funciona sin conexión y se puede instalar en el móvil.
- El progreso se guarda en el móvil (en el navegador). En **Ajustes** tienes una copia de seguridad para exportarlo e importarlo.

## Subirla a GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `savior30`). Puede ser público.
2. Sube todos los archivos de esta carpeta a la raíz del repositorio (botón **Add file → Upload files**, arrastras la carpeta entera y **Commit changes**).
3. Ve a **Settings → Pages**. En **Source** elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
4. En uno o dos minutos tendrás la app en `https://TU-USUARIO.github.io/savior30/`.

## Instalarla en el móvil

- **Android (Chrome):** abre la URL → menú ⋮ → **Instalar aplicación** o **Añadir a pantalla de inicio**.
- **iPhone (Safari):** abre la URL → botón Compartir → **Añadir a pantalla de inicio**.

## Actualizarla

Si cambias algún archivo, sube también `sw.js` con la versión cambiada (`savior30-v1` → `savior30-v2`) para que el móvil coja los cambios. Los datos guardados no se pierden.

## Archivos

- `data.js`: el plan (tareas de cada día, evidencias y timers). Puedes editarlo.
- `app.js`: la lógica (contador, marcado y reorganización).
- `style.css`, `index.html`, `manifest.webmanifest`, `sw.js`, `icons/`.
