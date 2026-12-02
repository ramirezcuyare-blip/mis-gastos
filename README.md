# Mis gastos

App personal para registrar gastos e ingresos y ver estadísticas. Es una app web instalable (PWA): se abre en Safari y se agrega a la pantalla de inicio del iPhone.

- Los datos se guardan **solo en el teléfono** (IndexedDB). No hay servidor ni cuentas.
- Para no perderlos: Ajustes → Guardar copia (archivo `.json`) y Restaurar una copia.
- Exporta todos los movimientos a CSV para abrirlos en Excel.

## Archivos

- `index.html`, `styles.css`, `app.js`: la app.
- `sw.js`: permite abrirla sin internet. **Al cambiar cualquier archivo, sube `VERSION` en `sw.js`** para que el iPhone descargue la versión nueva.
- `manifest.webmanifest` e `icons/`: nombre e ícono de la app instalada.
- `herramientas/servidor.mjs`: servidor local para probar en el PC (`node herramientas/servidor.mjs` → http://localhost:5181).

## Publicación

GitHub Pages desde la rama `main`. Cada `git push` publica la versión nueva.
