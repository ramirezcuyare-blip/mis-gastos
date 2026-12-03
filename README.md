# Mis gastos

App personal para registrar gastos e ingresos y ver estadísticas. Es una app web instalable (PWA): se abre en Safari y se agrega a la pantalla de inicio del iPhone.

- Los datos se guardan **solo en el teléfono** (IndexedDB). No hay servidor ni cuentas.
- Para no perderlos: Ajustes → Guardar copia (archivo `.json`) y Restaurar una copia.
- Exporta todos los movimientos a CSV para abrirlos en Excel.

## Qué hace

- **Inicio:** saldo del mes, «Hasta tu próximo pago» (con ingresos fijos), lo que vence antes del pago, tus cuentas, lo que falta por pagar, resumen del mes anterior (primera semana del mes), aviso suave si llevas 2 días sin anotar y aviso del tope de renta (desde el 80 %).
- **Movimientos:** búsqueda y filtros (categoría, fechas, cuenta).
- **Estadísticas:** por categoría, regla 50/30/20, gastos hormiga, proyección del mes en curso, mes a mes, tendencia y, en la vista Año, el tope para declarar renta (1.400 UVT).
- **Compromisos:** gastos e ingresos fijos, deudas (cuota y día de pago) y «Me deben», metas y fondo de emergencia.
- **Ajustes:** cuentas (efectivo, Nequi, banco, tarjeta de crédito con corte y pago), favoritos, clasificación 50/30/20, límite de gastos hormiga, valor de la UVT, categorías, copias y CSV.

## Datos

IndexedDB `mis-gastos` **versión 2** (almacenes `movimientos`, `categorias`, `ajustes`, `deudas`). **No subir la versión de la base**: las versiones anteriores no podrían abrirla. Lo nuevo se guarda en `ajustes` (fijos, metas, ingresosFijos, prestamos, cuentas, transferencias, favoritos, uvt, umbralHormiga…) o como campos nuevos (`cuentaId`, `fijoId`, `deudaId` en movimientos; `grupo` en categorías). Todo dato nuevo debe ir en la copia de seguridad y en «Borrar todo».

Marcas para volver atrás: `version-2` … `version-6`.

## Archivos

- `index.html`, `styles.css`, `app.js`: la app.
- `sw.js`: permite abrirla sin internet. **Al cambiar cualquier archivo, sube `VERSION` en `sw.js`** para que el iPhone descargue la versión nueva.
- `manifest.webmanifest` e `icons/`: nombre e ícono de la app instalada.
- `herramientas/servidor.mjs`: servidor local para probar en el PC (`node herramientas/servidor.mjs` → http://localhost:5181).

## Publicación

GitHub Pages desde la rama `main`. Cada `git push` publica la versión nueva.
