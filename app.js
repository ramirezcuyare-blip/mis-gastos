'use strict';
/* Mis gastos — registro personal de gastos e ingresos.
   Todo se guarda solo en este teléfono (IndexedDB). Sin servidores ni cuentas. */

/* ================= Íconos de línea ================= */
const IC = {
  inicio: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v11h5v-6h4v6h5V9"/>',
  lista: '<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
  grafica: '<path d="M3 20h18"/><path d="M7 16v-4M12 16V6M17 16V9"/>',
  ajustes: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  mas: '<path d="M12 5v14M5 12h14"/>',
  buscar: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  izq: '<path d="m15 18-6-6 6-6"/>',
  der: '<path d="m9 18 6-6-6-6"/>',
  cerrar: '<path d="M6 6l12 12M18 6 6 18"/>',
  basura: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  descargar: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  subir: '<path d="M12 16V5M7 10l5-5 5 5M5 20h14"/>',
  tabla: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 10v10"/>',
  ingreso: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  gasto: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  alerta: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  filtro: '<path d="M4 5h16l-6 8v6l-4-2v-4L4 5z"/>',
  escudo: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3z"/><path d="m9 12 2 2 4-4"/>',
  compartir: '<path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  lapiz: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="m13.5 6.5 4 4"/>',
  recibo: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  arribaC: '<path d="m18 15-6-6-6 6"/>',
  ojo: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  ojoNo: '<path d="M3 3l18 18"/><path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7c1.9 0 3.5-.6 4.9-1.4"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="m9 15 2 2 4-4"/>',
  abajoC: '<path d="m6 9 6 6 6-6"/>',
  meta: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3"/>',
  // Categorías
  comida: '<path d="M6 3v7a2 2 0 0 0 4 0V3M8 10v11"/><path d="M17 21V3c-2 1.5-3 4-3 7v3h3"/>',
  mercado: '<circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/><path d="M2 3h3l2.6 12.2a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 7H6"/>',
  cafe: '<path d="M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8z"/><path d="M17 9h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2M12 3v2"/>',
  transporte: '<rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16M8 17v3M16 17v3M8 14h.01M16 14h.01"/>',
  casa: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v11h14V9"/><path d="M10 20v-6h4v6"/>',
  servicios: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
  celular: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  salud: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/><path d="M12 10v4M10 12h4"/>',
  educacion: '<path d="M2 9l10-5 10 5-10 5-10-5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',
  ropa: '<path d="M8 3 3 6l2 4 2-1v12h10V9l2 1 2-4-5-3c0 2-1.5 3-4 3S8 5 8 3z"/>',
  belleza: '<path d="M9 3h6v4H9zM7 7h10v14H7z"/><path d="M7 12h10"/>',
  ocio: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5-6-3.5z"/>',
  deporte: '<path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/>',
  viaje: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  familia: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5a3 3 0 0 1 0 6M21 20c0-2.6-1.6-4.8-4-5.6"/>',
  mascota: '<circle cx="5" cy="10" r="1.8"/><circle cx="9" cy="5.5" r="1.8"/><circle cx="15" cy="5.5" r="1.8"/><circle cx="19" cy="10" r="1.8"/><path d="M12 11c-3 0-6 4.5-6 7 0 1.7 1.5 2.5 3 2l3-1 3 1c1.5.5 3-.3 3-2 0-2.5-3-7-6-7z"/>',
  regalo: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12"/><path d="M12 8C10 4 7 4 7 6s3 2 5 2zM12 8c2-4 5-4 5-2s-3 2-5 2z"/>',
  tarjeta: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
  ahorro: '<circle cx="12" cy="12" r="9"/><path d="M12 6.5v11M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5"/>',
  maletin: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18"/>',
  tienda: '<path d="M4 10v10h16V10"/><path d="M3 4h18l1 4a3 3 0 0 1-5 1.5 3 3 0 0 1-5 0 3 3 0 0 1-5 0A3 3 0 0 1 2 8l1-4z"/><path d="M10 20v-5h4v5"/>',
  etiqueta: '<path d="M3 12V4h8l10 10-8 8L3 12z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
  otros: '<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>',
};
const ICONOS_CAT = ['comida', 'mercado', 'cafe', 'transporte', 'casa', 'servicios', 'celular', 'salud', 'educacion', 'ropa', 'belleza', 'ocio',
  'deporte', 'viaje', 'familia', 'mascota', 'regalo', 'tarjeta', 'ahorro', 'maletin', 'tienda', 'etiqueta', 'otros', 'escudo'];
const COLORES = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647', '#0f766e', '#64748b', '#8a8a8a', '#a0522d'];

function ic(nombre, clase = '') {
  return `<svg class="ic ${clase}" viewBox="0 0 24 24" aria-hidden="true">${IC[nombre] || IC.otros}</svg>`;
}

/* ================= Utilidades ================= */
const $ = (s, el = document) => el.querySelector(s);
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MESES_C = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const miles = n => String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const pesos = n => (n < 0 ? '-' : '') + '$' + miles(n);
function pesosCortos(n) {
  const a = Math.abs(n), s = n < 0 ? '-' : '';
  if (a >= 1e6) return s + '$' + (a / 1e6).toFixed(a >= 1e7 ? 0 : 1).replace('.', ',').replace(',0', '') + ' M';
  if (a >= 1e3) return s + '$' + Math.round(a / 1e3) + ' mil';
  return s + '$' + a;
}
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const normal = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const dos = n => String(n).padStart(2, '0');
function isoDe(d) { return d.getFullYear() + '-' + dos(d.getMonth() + 1) + '-' + dos(d.getDate()); }
const hoyISO = () => isoDe(new Date());
function ayerISO() { const d = new Date(); d.setDate(d.getDate() - 1); return isoDe(d); }
function sumarMeses(ym, k) {
  let [y, m] = ym.split('-').map(Number);
  m += k;
  while (m > 12) { m -= 12; y++; }
  while (m < 1) { m += 12; y--; }
  return y + '-' + dos(m);
}
const nombreMes = ym => { const [y, m] = ym.split('-').map(Number); return MESES[m - 1] + ' ' + y; };
const diasDelMes = ym => { const [y, m] = ym.split('-').map(Number); return new Date(y, m, 0).getDate(); };
const finMes = ym => ym + '-' + dos(diasDelMes(ym));
function fechaLarga(f) {
  const [y, m, d] = f.split('-').map(Number);
  const dia = DIAS[new Date(y, m - 1, d).getDay()];
  return cap(dia) + ' ' + d + ' de ' + MESES[m - 1] + (y !== new Date().getFullYear() ? ' de ' + y : '');
}
function fechaCorta(f) {
  const [y, m, d] = f.split('-').map(Number);
  return d + ' ' + MESES_C[m - 1] + (y !== new Date().getFullYear() ? ' ' + y : '');
}
function etiquetaDia(f) {
  if (f === hoyISO()) return 'Hoy';
  if (f === ayerISO()) return 'Ayer';
  return fechaLarga(f);
}
const nuevoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
function tintaSobre(hex) {
  const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2] > 0.42 ? '#0b0b0b' : '#ffffff';
}
const esStandalone = () => window.navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const esIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

/* ================= Base de datos local (IndexedDB) ================= */
const DB = {
  bd: null,
  abrir() {
    return new Promise((ok, mal) => {
      const r = indexedDB.open('mis-gastos', 2);
      r.onupgradeneeded = () => {
        const b = r.result;
        if (!b.objectStoreNames.contains('movimientos')) b.createObjectStore('movimientos', { keyPath: 'id' });
        if (!b.objectStoreNames.contains('categorias')) b.createObjectStore('categorias', { keyPath: 'id' });
        if (!b.objectStoreNames.contains('ajustes')) b.createObjectStore('ajustes', { keyPath: 'clave' });
        if (!b.objectStoreNames.contains('deudas')) b.createObjectStore('deudas', { keyPath: 'id' });
      };
      r.onsuccess = () => { this.bd = r.result; this.bd.onversionchange = () => this.bd.close(); ok(); };
      r.onerror = () => mal(r.error);
    });
  },
  todos(almacen) {
    return new Promise((ok, mal) => {
      const r = this.bd.transaction(almacen).objectStore(almacen).getAll();
      r.onsuccess = () => ok(r.result);
      r.onerror = () => mal(r.error);
    });
  },
  _escribir(almacenes, fn) {
    return new Promise((ok, mal) => {
      const t = this.bd.transaction(almacenes, 'readwrite');
      fn(t);
      t.oncomplete = () => ok();
      t.onerror = () => mal(t.error);
      t.onabort = () => mal(t.error);
    });
  },
  poner(almacen, objs) {
    return this._escribir([almacen], t => { const s = t.objectStore(almacen); [].concat(objs).forEach(o => s.put(o)); });
  },
  quitar(almacen, id) {
    return this._escribir([almacen], t => t.objectStore(almacen).delete(id));
  },
  reemplazarTodo(categorias, movimientos, deudas) {
    return this._escribir(['categorias', 'movimientos', 'deudas'], t => {
      const c = t.objectStore('categorias'), m = t.objectStore('movimientos'), d = t.objectStore('deudas');
      c.clear(); m.clear(); d.clear();
      categorias.forEach(o => c.put(o));
      movimientos.forEach(o => m.put(o));
      deudas.forEach(o => d.put(o));
    });
  },
};

/* ================= Estado ================= */
const CATS_INICIALES = [
  ['gasto', 'Comida', 'comida', '#f47230'],
  ['gasto', 'Mercado', 'mercado', '#008a17'],
  ['gasto', 'Transporte', 'transporte', '#257de0'],
  ['gasto', 'Vivienda', 'casa', '#6a4ce2'],
  ['gasto', 'Servicios', 'servicios', '#f2a600'],
  ['gasto', 'Celular e internet', 'celular', '#00b894'],
  ['gasto', 'Salud', 'salud', '#ec4647'],
  ['gasto', 'Educación', 'educacion', '#0f766e'],
  ['gasto', 'Ropa', 'ropa', '#ee7fac'],
  ['gasto', 'Diversión', 'ocio', '#a0522d'],
  ['gasto', 'Deudas', 'tarjeta', '#64748b'],
  ['gasto', 'Otros gastos', 'otros', '#8a8a8a'],
  ['ingreso', 'Salario', 'maletin', '#257de0'],
  ['ingreso', 'Negocio', 'tienda', '#0f766e'],
  ['ingreso', 'Ventas', 'etiqueta', '#00b894'],
  ['ingreso', 'Otros ingresos', 'otros', '#8a8a8a'],
];

const S = {
  movs: [], cats: [], aj: {},
  vista: 'inicio',
  mes: hoyISO().slice(0, 7),
  f: { texto: '', tipo: 'todos', cat: '', desde: '', hasta: '' },
  verFiltros: false,
  limite: 150,
  est: { modo: 'mes', mes: hoyISO().slice(0, 7), anio: new Date().getFullYear(), cat: 'gasto' },
  ajTipo: 'gasto',
  ordenando: false,
  deudas: [],
  fijos: [],
  metas: [],
  comp: 'fijos',
  hayVersion: false,
};

const SIN_CAT = { id: '', nombre: 'Sin categoría', icono: 'otros', color: '#8a8a8a', tipo: 'gasto', presupuesto: 0 };
const catDe = id => S.cats.find(c => c.id === id) || SIN_CAT;
const catsDe = tipo => S.cats.filter(c => c.tipo === tipo).sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0) || a.nombre.localeCompare(b.nombre, 'es'));
const ordenarMovs = () => S.movs.sort((a, b) => b.fecha.localeCompare(a.fecha) || (b.creado || 0) - (a.creado || 0));
const movsEntre = (desde, hasta) => S.movs.filter(m => (!desde || m.fecha >= desde) && (!hasta || m.fecha <= hasta));
const movsMes = ym => S.movs.filter(m => m.fecha.startsWith(ym));
function totales(movs) {
  let ing = 0, gas = 0;
  for (const m of movs) { if (m.tipo === 'ingreso') ing += m.monto; else gas += m.monto; }
  return { ing, gas, saldo: ing - gas };
}
async function guardarAjuste(clave, valor) {
  S.aj[clave] = valor;
  await DB.poner('ajustes', { clave, valor });
}

/* ================= Piezas de interfaz ================= */
function burbuja(c, grande) {
  return `<span class="burbuja ${grande ? 'g' : ''}" style="background:${c.color};color:${tintaSobre(c.color)}">${ic(c.icono)}</span>`;
}
function filaMov(m, conFecha) {
  const c = catDe(m.categoriaId);
  const t2 = [conFecha ? fechaCorta(m.fecha) : '', m.nota].filter(Boolean).join(' · ') || (m.tipo === 'ingreso' ? 'Ingreso' : 'Gasto');
  const monto = m.tipo === 'ingreso' ? '+' + pesos(m.monto) : '-' + pesos(m.monto);
  return `<li><button class="mov" type="button" data-a="editarMov" data-id="${m.id}">
    ${burbuja(c)}
    <span class="txt"><div class="t1">${esc(c.nombre)}</div><div class="t2">${esc(t2)}</div></span>
    <span class="monto ${m.tipo === 'ingreso' ? 'ing' : ''}">${monto}</span>
  </button></li>`;
}
function navMes(ym, accion, max) {
  return `<div class="navmes">
    <button class="btn-icono" type="button" data-a="${accion}" data-k="-1" aria-label="Mes anterior">${ic('izq')}</button>
    <strong>${cap(nombreMes(ym))}</strong>
    <button class="btn-icono" type="button" data-a="${accion}" data-k="1" aria-label="Mes siguiente" ${max && ym >= max ? 'disabled' : ''}>${ic('der')}</button>
  </div>`;
}
function vacio(titulo, texto, icono = 'lista') {
  return `<div class="vacio">${ic(icono)}<b>${titulo}</b>${texto}</div>`;
}
const mesMaximo = () => { const h = hoyISO().slice(0, 7); const u = S.movs[0]?.fecha.slice(0, 7) || h; return u > h ? u : h; };

function pintarBarra() {
  const tabs = [['inicio', 'inicio', 'Inicio'], ['movimientos', 'lista', 'Movimientos'], ['estadisticas', 'grafica', 'Estadísticas'], ['compromisos', 'calendario', 'Compromisos'], ['ajustes', 'ajustes', 'Ajustes']];
  $('#barra').innerHTML = tabs.map(([v, i, t]) =>
    `<button type="button" data-a="ir" data-v="${v}" class="${S.vista === v ? 'on' : ''}" ${S.vista === v ? 'aria-current="page"' : ''}>${ic(i)}<span>${t}</span></button>`).join('');
  $('#btn-nuevo').innerHTML = ic('mas');
}

function filaPpto(c, g, ppto, extra = '', accion = '', catId = '') {
  const p = g / ppto;
  const clase = p >= 1 ? 'pasado' : p >= 0.8 ? 'medio' : '';
  const estado = p > 1 ? `${ic('alerta', 'p')} Te pasaste por ${pesos(g - ppto)}`
    : p === 1 ? 'Llegaste al límite' : `Quedan ${pesos(ppto - g)}${extra}`;
  const abrir = accion ? `data-a="${accion}"` : catId ? `data-a="editarCat" data-id="${catId}"` : '';
  return `<button class="ppto" type="button" ${abrir}>
    <div class="fila">${burbuja(c)}<span class="nom">${esc(c.nombre)}</span><span class="cnt">${pesos(g)} de ${pesos(ppto)}</span></div>
    <div class="pista" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(Math.min(p, 1) * 100)}"><span class="${clase}" style="width:${Math.min(p, 1) * 100}%"></span></div>
    <div class="estado ${p > 1 ? 'pasado' : ''}">${estado}</div>
  </button>`;
}

function abrirPptoGeneral() {
  const actual = S.aj.presupuestoGeneral || 0;
  const sumaCats = catsDe('gasto').reduce((s, c) => s + (c.presupuesto || 0), 0);
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>Presupuesto general</h2>
      <button class="btn-icono" type="button" data-a="cerrar" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <p class="texto-ayuda" style="margin:0">Lo máximo que quieres gastar cada mes, sumando todas las categorías.${sumaCats ? ` Tus presupuestos por categoría suman ${pesos(sumaCats)}.` : ''}</p>
      <input id="pg-monto" class="entrada monto" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" aria-label="Presupuesto mensual" data-in="monto" value="${actual ? '$' + miles(actual) : ''}">
      <div class="error" id="f-error"></div>
      <div class="acciones">
        ${actual ? `<button class="btn peligro" type="button" data-a="pgQuitar">${ic('basura', 'p')} Quitar</button>` : ''}
        <button class="btn prim" type="button" data-a="pgGuardar">${ic('check', 'p')} Guardar</button>
      </div>
    </div>`);
  $('#pg-monto').focus();
}
async function guardarPptoGeneral(valor) {
  await guardarAjuste('presupuestoGeneral', valor);
  cerrarHoja();
  render();
  aviso(valor ? 'Presupuesto guardado' : 'Presupuesto quitado');
}

/* ================= Vista: Inicio ================= */
function vInicio() {
  const ms = movsMes(S.mes);
  const t = totales(ms);
  const total = totales(S.movs);
  let h = `<header class="cabecera"><div><h1>Mis gastos</h1><div class="sub">Tu contabilidad personal</div></div></header>`;

  if (!esStandalone() && !S.aj.ocultarInstalar) {
    h += `<div class="banner">${ic('celular')}<div style="flex:1"><b>Instálala en tu iPhone</b>
      En Safari toca ${ic('compartir', 'p')} Compartir y luego «Agregar a pantalla de inicio». Así abre como app y tus datos quedan bien guardados.
      <div><button class="btn sec chico" type="button" data-a="ocultarInstalar">Entendido</button></div></div></div>`;
  }
  const diasCopia = S.aj.ultimaCopia ? Math.floor((Date.now() - S.aj.ultimaCopia) / 864e5) : null;
  if (S.movs.length >= 10 && (diasCopia === null || diasCopia >= 30)) {
    h += `<div class="banner">${ic('escudo')}<div style="flex:1"><b>Guarda una copia de tus datos</b>
      Solo están en este teléfono. ${diasCopia === null ? 'Aún no has guardado ninguna copia.' : 'Tu última copia fue hace ' + diasCopia + ' días.'}
      <div><button class="btn sec chico" type="button" data-a="copia">${ic('descargar', 'p')} Guardar copia</button></div></div></div>`;
  }

  h += navMes(S.mes, 'mesInicio', mesMaximo());
  const oculto = !!S.aj.ocultarSaldo;
  const cifra = n => (oculto ? '<span class="tapado">$ •••••</span>' : pesos(n));
  let libreHtml = '';
  if (S.mes === mesHoy() && (S.fijos.length || S.metas.length)) {
    const ql = quedaLibre();
    const partes = [];
    if (ql.fijos) partes.push(oculto ? 'tus fijos por pagar' : `${pesos(ql.fijos)} en fijos por pagar`);
    if (ql.metas > 0) partes.push(oculto ? 'lo guardado en metas' : `${pesos(ql.metas)} guardados en metas`);
    const nota = partes.length ? 'Después de ' + partes.join(' y ') : 'Ya pagaste todos tus fijos del mes';
    libreHtml = `<div class="libre"><div><div class="etq">Te queda libre</div><div class="nota-libre">${nota}</div></div><b class="${!oculto && ql.libre < 0 ? 'neg' : ''}">${cifra(ql.libre)}</b></div>`;
  }
  h += `<section class="tarjeta saldo">
    <div class="etq-fila"><span class="etq">Saldo del mes</span>
      <button class="btn-icono" type="button" data-a="ocultarSaldo" aria-label="${oculto ? 'Mostrar las cifras' : 'Ocultar las cifras'}">${ic(oculto ? 'ojoNo' : 'ojo')}</button></div>
    <div class="cifra ${!oculto && t.saldo < 0 ? 'neg' : ''}">${cifra(t.saldo)}</div>
    <div class="dos">
      <div class="mini"><div class="etq"><span class="punto ing"></span>Ingresos</div><div class="val">${cifra(t.ing)}</div></div>
      <div class="mini"><div class="etq"><span class="punto gas"></span>Gastos</div><div class="val">${cifra(t.gas)}</div></div>
    </div>
    ${libreHtml}
    <div class="linea-total"><span>Saldo acumulado de todo el historial</span><b>${cifra(total.saldo)}</b></div>
  </section>`;

  // Gastos fijos que faltan por pagar este mes
  if (S.mes === mesHoy()) {
    const pend = fijosPendientes(S.mes);
    if (pend.length) {
      h += `<section class="tarjeta"><h2>Por pagar este mes <button class="enlace" type="button" data-a="irComp" data-v="fijos">Ver fijos</button></h2>
        ${pend.slice(0, 4).map(filaPendiente).join('')}
        ${pend.length > 4 ? `<p class="texto-ayuda" style="margin:8px 0 0">Y ${pend.length - 4} más en Compromisos.</p>` : ''}</section>`;
    }
  }

  // Presupuestos del mes: general y por categoría
  const general = S.aj.presupuestoGeneral || 0;
  const conPpto = catsDe('gasto').filter(c => c.presupuesto > 0);
  if (general || conPpto.length) {
    let filasHtml = '';
    if (general) {
      let extra = '';
      const hoy = hoyISO();
      if (S.mes === hoy.slice(0, 7) && general > t.gas) {
        const restan = diasDelMes(S.mes) - Number(hoy.slice(8)) + 1;
        extra = ` · unos ${pesos((general - t.gas) / restan)} por día`;
      }
      filasHtml += filaPpto({ nombre: 'General', icono: 'meta', color: '#0f766e' }, t.gas, general, extra, 'pptoGeneral');
    }
    filasHtml += conPpto.map(c => {
      const g = ms.filter(m => m.tipo === 'gasto' && m.categoriaId === c.id).reduce((s, m) => s + m.monto, 0);
      return { c, g, p: g / c.presupuesto };
    }).sort((a, b) => b.p - a.p).map(({ c, g }) => filaPpto(c, g, c.presupuesto, '', '', c.id)).join('');
    h += `<section class="tarjeta"><h2>Presupuesto del mes ${general ? '' : '<button class="enlace" type="button" data-a="pptoGeneral">Poner uno general</button>'}</h2>${filasHtml}</section>`;
  } else {
    h += `<section class="tarjeta"><h2>Presupuesto del mes</h2>
      <p class="texto-ayuda">Define cuánto quieres gastar como máximo en el mes y aquí verás cuánto te queda.</p>
      <button class="btn prim ancho" type="button" data-a="pptoGeneral">${ic('meta', 'p')} Definir presupuesto general</button>
      <button class="enlace" type="button" data-a="ir" data-v="ajustes" style="display:block;margin:8px auto 0">O ponle un límite a cada categoría en Ajustes</button></section>`;
  }

  // Movimientos del mes
  h += `<section class="tarjeta"><h2>Movimientos del mes ${ms.length > 6 ? `<button class="enlace" type="button" data-a="verMes">Ver los ${ms.length}</button>` : ''}</h2>`;
  if (ms.length) h += `<ul class="lista">${ms.slice(0, 6).map(m => filaMov(m, true)).join('')}</ul>`;
  else h += vacio(S.movs.length ? 'Sin movimientos este mes' : 'Aún no hay movimientos', S.movs.length ? 'Toca el botón + para registrar uno.' : 'Toca el botón + para registrar tu primer gasto o ingreso.', 'lista');
  h += `</section>`;
  return h;
}

/* ================= Vista: Movimientos ================= */
function filtrar() {
  const f = S.f;
  const partes = normal(f.texto.trim()).split(/\s+/).filter(Boolean);
  return S.movs.filter(m => {
    if (f.tipo !== 'todos' && m.tipo !== f.tipo) return false;
    if (f.cat && m.categoriaId !== f.cat) return false;
    if (f.desde && m.fecha < f.desde) return false;
    if (f.hasta && m.fecha > f.hasta) return false;
    if (partes.length) {
      const texto = normal(`${m.nota} ${catDe(m.categoriaId).nombre} ${m.monto} ${miles(m.monto)}`);
      if (!partes.every(p => texto.includes(p))) return false;
    }
    return true;
  });
}
const hayFiltrosExtra = () => !!(S.f.cat || S.f.desde || S.f.hasta);

function htmlResultados() {
  const lista = filtrar();
  if (!S.movs.length) return `<div class="tarjeta">${vacio('Aún no hay movimientos', 'Toca el botón + para registrar tu primer gasto o ingreso.')}</div>`;
  if (!lista.length) return `<div class="tarjeta">${vacio('No hay resultados', 'Prueba con otra palabra o quita los filtros.', 'buscar')}</div>`;
  const t = totales(lista);
  let resumen;
  if (S.f.tipo === 'gasto') resumen = `<span>${lista.length} ${lista.length === 1 ? 'gasto' : 'gastos'}</span><b>${pesos(t.gas)}</b>`;
  else if (S.f.tipo === 'ingreso') resumen = `<span>${lista.length} ${lista.length === 1 ? 'ingreso' : 'ingresos'}</span><b>${pesos(t.ing)}</b>`;
  else resumen = `<span>${lista.length} movimientos · saldo</span><b>${pesos(t.saldo)}</b>`;
  let h = `<div class="total-filtro">${resumen}</div>`;
  const visibles = lista.slice(0, S.limite);
  const grupos = [];
  for (const m of visibles) {
    const g = grupos[grupos.length - 1];
    if (g && g.fecha === m.fecha) g.items.push(m); else grupos.push({ fecha: m.fecha, items: [m] });
  }
  for (const g of grupos) {
    const tg = totales(g.items);
    h += `<div class="grupo-dia"><b>${etiquetaDia(g.fecha)}</b><span>${tg.saldo > 0 ? '+' : ''}${pesos(tg.saldo)}</span></div>
      <div class="tarjeta" style="padding:4px 14px;margin-bottom:6px"><ul class="lista">${g.items.map(m => filaMov(m, false)).join('')}</ul></div>`;
  }
  if (lista.length > visibles.length) h += `<button class="btn sec ancho" type="button" data-a="masMovs" style="margin-top:10px">Mostrar más (${lista.length - visibles.length} restantes)</button>`;
  return h;
}

function vMovimientos() {
  const f = S.f;
  let h = `<header class="cabecera"><h1>Movimientos</h1></header>
    <label class="buscador">${ic('buscar')}<input type="search" data-in="buscar" value="${esc(f.texto)}" placeholder="Buscar por nota, categoría o monto" enterkeyhint="search" autocomplete="off"></label>
    <div class="chips">
      ${[['todos', 'Todos'], ['gasto', 'Gastos'], ['ingreso', 'Ingresos']].map(([v, t]) => `<button class="chip ${f.tipo === v ? 'on' : ''}" type="button" data-a="tipoF" data-v="${v}">${t}</button>`).join('')}
      <button class="chip ${S.verFiltros || hayFiltrosExtra() ? 'on' : ''}" type="button" data-a="verFiltros">${ic('filtro', 'p')} Filtros${hayFiltrosExtra() ? ' (activos)' : ''}</button>
    </div>`;
  if (S.verFiltros) {
    const opciones = tipo => catsDe(tipo).map(c => `<option value="${c.id}" ${f.cat === c.id ? 'selected' : ''}>${esc(c.nombre)}</option>`).join('');
    const mes = hoyISO().slice(0, 7), mesAnt = sumarMeses(mes, -1), anio = hoyISO().slice(0, 4);
    const rapidos = [
      ['Este mes', mes + '-01', finMes(mes)],
      ['Mes pasado', mesAnt + '-01', finMes(mesAnt)],
      ['Este año', anio + '-01-01', anio + '-12-31'],
    ];
    h += `<div class="tarjeta filtros">
      <label class="campo"><span>Categoría</span><select class="entrada" data-ch="cat">
        <option value="">Todas las categorías</option>
        <optgroup label="Gastos">${opciones('gasto')}</optgroup>
        <optgroup label="Ingresos">${opciones('ingreso')}</optgroup>
      </select></label>
      <div class="chips" style="margin:0">${rapidos.map(([t, d, ha]) => `<button class="chip ${f.desde === d && f.hasta === ha ? 'on' : ''}" type="button" data-a="rango" data-d="${d}" data-h="${ha}">${t}</button>`).join('')}</div>
      <div class="dos">
        <label class="campo"><span>Desde</span><input class="entrada" type="date" data-ch="desde" value="${f.desde}"></label>
        <label class="campo"><span>Hasta</span><input class="entrada" type="date" data-ch="hasta" value="${f.hasta}"></label>
      </div>
      <button class="btn sec chico" type="button" data-a="limpiarFiltros" ${hayFiltrosExtra() ? '' : 'disabled'}>Quitar filtros</button>
    </div>`;
  }
  h += `<div id="resultados">${htmlResultados()}</div>`;
  return h;
}

/* ================= Vista: Estadísticas ================= */
let GRAF = {};

function niceMax(v) {
  if (v <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(v));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}
const r1 = n => Math.round(n * 10) / 10;
function barraPath(x, y, w, h, r) {
  if (h <= 0.5) return '';
  r = Math.min(r, w / 2, h);
  return `M${r1(x)},${r1(y + h)}V${r1(y + r)}Q${r1(x)},${r1(y)} ${r1(x + r)},${r1(y)}H${r1(x + w - r)}Q${r1(x + w)},${r1(y)} ${r1(x + w)},${r1(y + r)}V${r1(y + h)}Z`;
}

function graficaBarras(id, meses) {
  const W = 340, H = 200, L = 50, R = 4, T = 8, B = 22;
  const pw = W - L - R, ph = H - T - B, n = meses.length;
  const max = niceMax(Math.max(1, ...meses.map(m => Math.max(m.ing, m.gas))));
  const y = v => T + ph - (v / max) * ph;
  const gw = pw / n, bw = Math.max(3, Math.min(12, (gw - 6) / 2));
  const paso = Math.ceil(n / 12);
  let s = '';
  [0, 0.5, 1].forEach(k => {
    const yy = r1(y(max * k));
    s += `<line class="${k === 0 ? 'base' : 'rej'}" x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}"/>`;
    s += `<text x="${L - 6}" y="${yy + 4}" text-anchor="end">${pesosCortos(max * k)}</text>`;
  });
  const tips = [], xs = [], ys = [];
  meses.forEach((m, i) => {
    const cx = L + gw * i + gw / 2;
    s += `<rect class="zona" data-g="${id}" data-i="${i}" x="${r1(L + gw * i)}" y="${T}" width="${r1(gw)}" height="${ph}" rx="4"/>`;
    s += `<path d="${barraPath(cx - bw - 1, y(m.ing), bw, T + ph - y(m.ing), 3)}" fill="var(--ingreso)" pointer-events="none"/>`;
    s += `<path d="${barraPath(cx + 1, y(m.gas), bw, T + ph - y(m.gas), 3)}" fill="var(--gasto)" pointer-events="none"/>`;
    if (i % paso === 0 || i === n - 1 && n <= 12) s += `<text x="${r1(cx)}" y="${H - 6}" text-anchor="middle">${MESES_C[Number(m.ym.slice(5)) - 1]}</text>`;
    tips.push(`<b>${cap(nombreMes(m.ym))}</b><div class="fila"><span class="punto ing"></span>Ingresos ${pesos(m.ing)}</div><div class="fila"><span class="punto gas"></span>Gastos ${pesos(m.gas)}</div><div class="fila">Saldo ${pesos(m.ing - m.gas)}</div>`);
    xs.push(cx); ys.push(Math.min(y(m.ing), y(m.gas)));
  });
  GRAF[id] = { tips, xs, ys, W };
  return `<div class="grafica" data-graf="${id}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Ingresos y gastos por mes">${s}</svg><div class="globo"></div></div>`;
}

function graficaLinea(id, puntos) {
  const W = 340, H = 180, L = 50, R = 8, T = 10, B = 22;
  const pw = W - L - R, ph = H - T - B, n = puntos.length;
  const vals = puntos.map(p => p.v);
  let lo = Math.min(0, ...vals), hi = Math.max(0, ...vals);
  if (hi === lo) hi = lo + 1;
  if (hi > 0) hi = niceMax(hi); if (lo < 0) lo = -niceMax(-lo);
  const y = v => T + ph - ((v - lo) / (hi - lo)) * ph;
  const x = i => L + (n === 1 ? pw / 2 : (pw * i) / (n - 1));
  const paso = Math.ceil(n / 12);
  let s = '';
  const niveles = lo < 0 && hi > 0 ? [lo, 0, hi] : [lo, (lo + hi) / 2, hi];
  niveles.forEach(v => {
    const yy = r1(y(v));
    s += `<line class="${v === 0 ? 'base' : 'rej'}" x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}"/>`;
    s += `<text x="${L - 6}" y="${yy + 4}" text-anchor="end">${pesosCortos(v)}</text>`;
  });
  const d = puntos.map((p, i) => `${i ? 'L' : 'M'}${r1(x(i))},${r1(y(p.v))}`).join('');
  const y0 = r1(y(Math.max(lo, Math.min(0, hi))));
  s += `<path d="${d}L${r1(x(n - 1))},${y0}L${r1(x(0))},${y0}Z" fill="var(--acento)" opacity=".08"/>`;
  s += `<path d="${d}" fill="none" stroke="var(--acento)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
  const tips = [], xs = [], ys = [], gw = pw / Math.max(1, n - 1);
  puntos.forEach((p, i) => {
    s += `<rect class="zona" data-g="${id}" data-i="${i}" x="${r1(Math.max(L - 4, x(i) - gw / 2))}" y="${T}" width="${r1(Math.min(gw, W))}" height="${ph}" rx="4"/>`;
    if (i % paso === 0 || i === n - 1 && n <= 12) s += `<text x="${r1(x(i))}" y="${H - 6}" text-anchor="middle">${MESES_C[Number(p.ym.slice(5)) - 1]}</text>`;
    tips.push(`<b>${cap(nombreMes(p.ym))}</b><div class="fila">Saldo acumulado ${pesos(p.v)}</div>`);
    xs.push(x(i)); ys.push(y(p.v));
  });
  const ult = puntos[n - 1];
  s += `<circle cx="${r1(x(n - 1))}" cy="${r1(y(ult.v))}" r="4.5" fill="var(--acento)" stroke="#fff" stroke-width="2" pointer-events="none"/>`;
  s += `<circle class="marca" cx="0" cy="0" r="4.5" fill="var(--acento)" stroke="#fff" stroke-width="2" pointer-events="none" style="display:none"/>`;
  GRAF[id] = { tips, xs, ys, W, linea: true };
  return `<div class="grafica" data-graf="${id}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Tendencia del saldo acumulado">${s}</svg><div class="globo"></div></div>`;
}

function dona(items, total) {
  const r = 54, C = 2 * Math.PI * r;
  let s = `<circle cx="70" cy="70" r="${r}" fill="none" stroke="var(--linea)" stroke-width="18"/>`;
  let off = 0;
  if (total > 0) for (const it of items) {
    const len = (it.valor / total) * C;
    const vis = items.length > 1 ? Math.max(len - 2, 0.6) : len;
    s += `<circle cx="70" cy="70" r="${r}" fill="none" stroke="${it.color}" stroke-width="18" stroke-dasharray="${r1(vis)} ${r1(C)}" stroke-dashoffset="${r1(-off)}" transform="rotate(-90 70 70)"/>`;
    off += len;
  }
  s += `<text x="70" y="66" text-anchor="middle" class="centro-etq">Total</text><text x="70" y="84" text-anchor="middle" class="centro-val">${pesosCortos(total)}</text>`;
  return `<svg viewBox="0 0 140 140" role="img" aria-label="Distribución por categoría">${s}</svg>`;
}

function periodoEst() {
  const e = S.est;
  if (e.modo === 'mes') return { desde: e.mes + '-01', hasta: finMes(e.mes) };
  if (e.modo === 'anio') return { desde: e.anio + '-01-01', hasta: e.anio + '-12-31' };
  return { desde: '', hasta: '' };
}
function mesesVentana() {
  const e = S.est, actual = hoyISO().slice(0, 7);
  if (e.modo === 'mes') return Array.from({ length: 12 }, (_, i) => sumarMeses(e.mes, i - 11));
  if (e.modo === 'anio') return Array.from({ length: 12 }, (_, i) => e.anio + '-' + dos(i + 1));
  const primero = S.movs.length ? S.movs[S.movs.length - 1].fecha.slice(0, 7) : actual;
  const fin = mesMaximo();
  let ini = sumarMeses(fin, -11);
  if (primero < ini) ini = primero < sumarMeses(fin, -35) ? sumarMeses(fin, -35) : primero;
  const out = [];
  for (let m = ini; m <= fin; m = sumarMeses(m, 1)) out.push(m);
  return out;
}

function vEstadisticas() {
  GRAF = {};
  const e = S.est;
  let h = `<header class="cabecera"><h1>Estadísticas</h1></header>
    <div class="segmento tres" style="margin-bottom:12px">
      ${[['mes', 'Mes'], ['anio', 'Año'], ['todo', 'Todo']].map(([v, t]) => `<button type="button" class="${e.modo === v ? 'on' : ''}" data-a="estModo" data-v="${v}">${t}</button>`).join('')}
    </div>`;
  if (e.modo === 'mes') h += navMes(e.mes, 'mesEst', mesMaximo());
  if (e.modo === 'anio') h += `<div class="navmes">
      <button class="btn-icono" type="button" data-a="anioEst" data-k="-1" aria-label="Año anterior">${ic('izq')}</button>
      <strong>${e.anio}</strong>
      <button class="btn-icono" type="button" data-a="anioEst" data-k="1" aria-label="Año siguiente" ${e.anio >= Number(mesMaximo().slice(0, 4)) ? 'disabled' : ''}>${ic('der')}</button></div>`;

  if (!S.movs.length) return h + `<div class="tarjeta">${vacio('Todavía no hay datos', 'Cuando registres gastos e ingresos verás aquí tus estadísticas.', 'grafica')}</div>`;

  const per = periodoEst();
  const ms = movsEntre(per.desde, per.hasta);
  const t = totales(ms);
  const ventana = mesesVentana();
  const porMes = ventana.map(ym => ({ ym, ...totales(movsMes(ym)) }));
  const mesesConDatos = porMes.filter(m => m.ing || m.gas);

  // Indicadores
  let extraGasto = '';
  if (e.modo === 'mes') {
    // Si el mes va en curso, se compara con los mismos días del mes anterior.
    const mesAnt = sumarMeses(e.mes, -1), nomAnt = MESES[Number(mesAnt.slice(5)) - 1];
    const enCurso = e.mes === hoyISO().slice(0, 7);
    const tope = enCurso ? mesAnt + '-' + dos(Math.min(Number(hoyISO().slice(8)), diasDelMes(mesAnt))) : finMes(mesAnt);
    const ant = totales(movsEntre(mesAnt + '-01', tope)).gas;
    if (ant > 0 && t.gas > 0) {
      const d = Math.round(((t.gas - ant) / ant) * 100);
      const cuando = enCurso ? 'a esta altura de ' + nomAnt : 'en ' + nomAnt;
      extraGasto = d === 0 ? `Igual que ${cuando}` : `${Math.abs(d)} % ${d > 0 ? 'más' : 'menos'} que ${cuando}`;
    }
  } else {
    const conGasto = (e.modo === 'anio' ? porMes : mesesConDatos).filter(m => m.ing || m.gas);
    if (conGasto.length) extraGasto = 'Promedio: ' + pesos(conGasto.reduce((s, m) => s + m.gas, 0) / conGasto.length) + ' al mes';
  }
  const ahorro = t.ing > 0 ? Math.round((t.saldo / t.ing) * 100) : null;
  h += `<div class="kpis">
    <div class="kpi"><div class="etq"><span class="punto ing"></span>Ingresos</div><div class="val">${pesos(t.ing)}</div></div>
    <div class="kpi"><div class="etq"><span class="punto gas"></span>Gastos</div><div class="val">${pesos(t.gas)}</div>${extraGasto ? `<div class="extra">${extraGasto}</div>` : ''}</div>
    <div class="kpi"><div class="etq">Saldo</div><div class="val ${t.saldo < 0 ? 'neg' : ''}">${pesos(t.saldo)}</div></div>
    <div class="kpi"><div class="etq">Ahorraste</div><div class="val ${ahorro !== null && ahorro < 0 ? 'neg' : ''}">${ahorro === null ? '—' : ahorro + ' %'}</div><div class="extra">de lo que ganaste</div></div>
  </div>`;

  // Por categoría
  const tipoCat = e.cat;
  const delTipo = ms.filter(m => m.tipo === tipoCat);
  const totalTipo = delTipo.reduce((s, m) => s + m.monto, 0);
  const mapa = new Map();
  for (const m of delTipo) {
    const x = mapa.get(m.categoriaId) || { c: catDe(m.categoriaId), valor: 0, n: 0 };
    x.valor += m.monto; x.n++;
    mapa.set(m.categoriaId, x);
  }
  const filas = [...mapa.values()].sort((a, b) => b.valor - a.valor);
  h += `<section class="tarjeta"><h2>${tipoCat === 'gasto' ? 'Gastos' : 'Ingresos'} por categoría</h2>
    <div class="segmento" style="margin-bottom:14px">
      <button type="button" class="${tipoCat === 'gasto' ? 'on' : ''}" data-a="estCat" data-v="gasto">Gastos</button>
      <button type="button" class="${tipoCat === 'ingreso' ? 'on' : ''}" data-a="estCat" data-v="ingreso">Ingresos</button>
    </div>`;
  if (!filas.length) {
    h += vacio(tipoCat === 'gasto' ? 'Sin gastos en este periodo' : 'Sin ingresos en este periodo', '', 'grafica');
  } else {
    const top = filas.slice(0, 5).map(f => ({ nombre: f.c.nombre, color: f.c.color, valor: f.valor }));
    if (filas.length > 5) top.push({ nombre: 'Las demás', color: '#c2c2c2', valor: filas.slice(5).reduce((s, f) => s + f.valor, 0) });
    h += `<div class="dona">${dona(top, totalTipo)}<div class="top-cats">${top.map(tc => `<div><span class="punto" style="background:${tc.color}"></span><span class="n">${esc(tc.nombre)}</span><span class="p">${Math.round((tc.valor / totalTipo) * 100)} %</span></div>`).join('')}</div></div>`;
    const maxV = filas[0].valor;
    h += filas.map(f => {
      const ppto = e.modo === 'mes' && tipoCat === 'gasto' && f.c.presupuesto > 0 ? ` · presupuesto ${pesos(f.c.presupuesto)}` : '';
      return `<button class="barra-cat" type="button" data-a="verCat" data-id="${f.c.id}" style="display:block;width:100%;background:none;border-left:0;border-right:0;border-bottom:0;text-align:left;padding-left:0;padding-right:0">
        <div class="fila">${burbuja(f.c)}<span class="nom">${esc(f.c.nombre)}</span><span class="cnt">${pesos(f.valor)}</span></div>
        <div class="pista"><span style="width:${(f.valor / maxV) * 100}%;background:${f.c.color}"></span></div>
        <div class="det">${Math.round((f.valor / totalTipo) * 100)} % del total · ${f.n} ${f.n === 1 ? 'movimiento' : 'movimientos'}${ppto}</div>
      </button>`;
    }).join('');
  }
  h += `</section>`;

  // Por mes
  const tituloMes = e.modo === 'anio' ? `Mes a mes en ${e.anio}` : e.modo === 'mes' ? 'Últimos 12 meses' : 'Mes a mes';
  h += `<section class="tarjeta"><h2>Ingresos y gastos</h2><p class="sub-tarjeta">${tituloMes}</p>
    <div class="leyenda"><span><span class="punto ing"></span>Ingresos</span><span><span class="punto gas"></span>Gastos</span></div>
    ${graficaBarras('barras', porMes)}
    <details class="tabla"><summary>Ver como tabla</summary>
      <table class="datos-tabla"><thead><tr><th>Mes</th><th>Ingresos</th><th>Gastos</th><th>Saldo</th></tr></thead><tbody>
      ${porMes.slice().reverse().map(m => `<tr><td>${cap(MESES_C[Number(m.ym.slice(5)) - 1])} ${m.ym.slice(2, 4)}</td><td>${pesos(m.ing)}</td><td>${pesos(m.gas)}</td><td>${pesos(m.ing - m.gas)}</td></tr>`).join('')}
      </tbody></table></details>
  </section>`;

  // Tendencia del saldo acumulado
  const antes = totales(S.movs.filter(m => m.fecha < ventana[0] + '-01')).saldo;
  let acum = antes;
  const puntos = porMes.map(m => { acum += m.ing - m.gas; return { ym: m.ym, v: acum }; });
  h += `<section class="tarjeta"><h2>Tendencia de tu saldo</h2><p class="sub-tarjeta">Saldo acumulado al final de cada mes</p>
    ${graficaLinea('linea', puntos)}</section>`;

  // Datos curiosos
  const gastos = ms.filter(m => m.tipo === 'gasto');
  if (gastos.length) {
    const mayor = gastos.reduce((a, b) => (b.monto > a.monto ? b : a));
    const filasG = tipoCat === 'gasto' ? filas : null;
    let principal = filasG?.[0];
    if (!principal) {
      const mp = new Map();
      gastos.forEach(m => mp.set(m.categoriaId, (mp.get(m.categoriaId) || 0) + m.monto));
      const [id, valor] = [...mp.entries()].sort((a, b) => b[1] - a[1])[0];
      principal = { c: catDe(id), valor };
    }
    let dias;
    if (e.modo === 'mes') {
      const hoy = hoyISO();
      dias = e.mes === hoy.slice(0, 7) ? Number(hoy.slice(8)) : diasDelMes(e.mes);
    } else {
      const f0 = gastos[gastos.length - 1].fecha, f1 = e.modo === 'anio' && String(e.anio) !== hoyISO().slice(0, 4) ? e.anio + '-12-31' : hoyISO();
      const ini = e.modo === 'anio' ? e.anio + '-01-01' : f0;
      dias = Math.max(1, Math.round((new Date(f1) - new Date(ini)) / 864e5) + 1);
    }
    h += `<section class="tarjeta"><h2>Datos del periodo</h2>
      <div class="opcion" style="border-top:0;padding-top:2px">${burbuja(principal.c)}<div class="txt"><div class="t2">Donde más gastaste</div><div class="t1">${esc(principal.c.nombre)} · ${pesos(principal.valor)}</div></div></div>
      <div class="opcion">${burbuja(catDe(mayor.categoriaId))}<div class="txt"><div class="t2">Gasto más grande</div><div class="t1">${pesos(mayor.monto)} · ${esc(mayor.nota || catDe(mayor.categoriaId).nombre)} (${fechaCorta(mayor.fecha)})</div></div></div>
      <div class="opcion"><span class="burbuja" style="background:var(--fondo);color:var(--tinta)">${ic('gasto')}</span><div class="txt"><div class="t2">Gasto promedio por día</div><div class="t1">${pesos(t.gas / dias)}</div></div></div>
    </section>`;
  }
  return h;
}

/* ================= Compromisos: fijos, deudas y metas ================= */
const mesHoy = () => hoyISO().slice(0, 7);
const diasEntre = (a, b) => Math.round((new Date(b + 'T00:00') - new Date(a + 'T00:00')) / 864e5);
const venceEn = (f, ym) => ym + '-' + dos(Math.min(f.dia, diasDelMes(ym)));
const pagoDeFijo = (f, ym) => S.movs.find(m => m.fijoId === f.id && m.fecha.startsWith(ym)) || null;
const fijoPagado = (f, ym) => !!pagoDeFijo(f, ym) || (f.omitidos || []).includes(ym);
const fijosOrdenados = () => S.fijos.slice().sort((a, b) => a.dia - b.dia || a.nombre.localeCompare(b.nombre, 'es'));
const fijosPendientes = ym => fijosOrdenados().filter(f => !fijoPagado(f, ym));
function textoVence(f, ym) {
  if (ym !== mesHoy()) return 'Día ' + f.dia;
  const d = diasEntre(hoyISO(), venceEn(f, ym));
  if (d === 0) return 'Vence hoy';
  if (d === 1) return 'Vence mañana';
  if (d > 1) return `Vence en ${d} días (${fechaCorta(venceEn(f, ym))})`;
  return `Venció hace ${-d} ${d === -1 ? 'día' : 'días'}`;
}
const ahorradoDe = m => (m.aportes || []).reduce((s, a) => s + (a.tipo === 'retiro' ? -a.monto : a.monto), 0);
const faltaMeta = m => Math.max(0, m.objetivo - ahorradoDe(m));
const guardadoEnMes = (m, ym) => (m.aportes || []).filter(a => !a.inicial && a.fecha.startsWith(ym)).reduce((s, a) => s + (a.tipo === 'retiro' ? -a.monto : a.monto), 0);
function sugerenciaMeta(m) {
  const falta = faltaMeta(m);
  if (!falta) return 'Meta cumplida';
  if (!m.fecha) return `Te faltan ${pesos(falta)}`;
  const [y, mo] = m.fecha.split('-').map(Number);
  const [y0, m0] = hoyISO().split('-').map(Number);
  const meses = (y - y0) * 12 + (mo - m0);
  if (m.fecha < hoyISO()) return `Te faltan ${pesos(falta)} · la fecha ya pasó`;
  return `Guarda unos ${pesos(falta / Math.max(1, meses))} al mes para llegar en ${MESES[mo - 1]} de ${y}`;
}
// Lo que queda libre este mes: saldo menos fijos por pagar y menos lo guardado en metas.
function quedaLibre() {
  const ym = mesHoy();
  const t = totales(movsMes(ym));
  const fijos = fijosPendientes(ym).reduce((s, f) => s + f.monto, 0);
  const metas = S.metas.reduce((s, m) => s + guardadoEnMes(m, ym), 0);
  return { libre: t.saldo - fijos - metas, fijos, metas };
}
const guardarFijos = () => guardarAjuste('fijos', S.fijos);
const guardarMetas = () => guardarAjuste('metas', S.metas);

function vCompromisos() {
  const sec = S.comp;
  const sub = { fijos: 'Lo que pagas cada mes', deudas: 'Lo que debes y lo que has abonado', metas: 'Lo que estás ahorrando' }[sec];
  const h = `<header class="cabecera"><div><h1>Compromisos</h1><div class="sub">${sub}</div></div></header>
    <div class="segmento tres" style="margin-bottom:14px">${[['fijos', 'Fijos'], ['deudas', 'Deudas'], ['metas', 'Metas']].map(([v, t]) =>
      `<button type="button" class="${sec === v ? 'on' : ''}" data-a="irComp" data-v="${v}">${t}</button>`).join('')}</div>`;
  return h + (sec === 'fijos' ? htmlFijos() : sec === 'metas' ? htmlMetas() : htmlDeudas());
}

/* ----- Gastos fijos ----- */
function filaPendiente(f) {
  const ym = mesHoy();
  const vencido = diasEntre(hoyISO(), venceEn(f, ym)) < 0;
  return `<div class="pendiente">
    <button class="pend-info" type="button" data-a="verFijo" data-id="${f.id}">${burbuja(catDe(f.categoriaId))}
      <span class="txt"><div class="t1">${esc(f.nombre)}</div><div class="t2 ${vencido ? 'vencido' : ''}">${vencido ? ic('alerta', 'p') + ' ' : ''}${textoVence(f, ym)} · ${pesos(f.monto)}</div></span></button>
    <button class="btn sec chico" type="button" data-a="pagarFijo" data-id="${f.id}">Pagado</button>
  </div>`;
}
function filaFijo(f, ym) {
  const pago = pagoDeFijo(f, ym), pagado = fijoPagado(f, ym);
  const vencido = !pagado && diasEntre(hoyISO(), venceEn(f, ym)) < 0;
  const t2 = pagado ? (pago ? `Pagado el ${fechaCorta(pago.fecha)}` : 'Marcado como pagado') : textoVence(f, ym);
  return `<button class="opcion" type="button" data-a="verFijo" data-id="${f.id}">${burbuja(catDe(f.categoriaId))}
    <span class="txt"><div class="t1">${esc(f.nombre)}</div><div class="t2 ${vencido ? 'vencido' : ''} ${pagado ? 'ok' : ''}">${pagado ? ic('check', 'p') + ' ' : vencido ? ic('alerta', 'p') + ' ' : ''}${t2}</div></span>
    <span class="monto">${pesos(pago ? pago.monto : f.monto)}</span></button>`;
}
function htmlFijos() {
  const ym = mesHoy(), nomMes = MESES[Number(ym.slice(5)) - 1];
  const boton = `<button class="btn prim ancho" type="button" data-a="nuevoFijo">${ic('mas', 'p')} Nuevo gasto fijo</button>`;
  if (!S.fijos.length) {
    return `<div class="tarjeta">${vacio('No tienes gastos fijos', 'Agrega lo que pagas todos los meses: arriendo, servicios, celular, suscripciones. En Inicio verás cuándo vence cada uno.', 'calendario')}${boton}</div>`;
  }
  const total = S.fijos.reduce((s, f) => s + f.monto, 0);
  const pagados = S.fijos.filter(f => fijoPagado(f, ym)).length;
  const falta = fijosPendientes(ym).reduce((s, f) => s + f.monto, 0);
  return `<section class="tarjeta saldo"><div class="etq">Gastos fijos al mes</div><div class="cifra">${pesos(total)}</div>
      <div class="pista" style="margin:0 0 6px"><span style="width:${total ? ((total - falta) / total) * 100 : 0}%"></span></div>
      <div class="estado-deuda">${falta ? `Pagaste ${pagados} de ${S.fijos.length} en ${nomMes} · faltan ${pesos(falta)}` : `${ic('check', 'p')} Pagaste todos los de ${nomMes}`}</div>
    </section>
    <div style="margin-bottom:14px">${boton}</div>
    <section class="tarjeta"><h2>${cap(nomMes)}</h2>${fijosOrdenados().map(f => filaFijo(f, ym)).join('')}</section>`;
}
function abrirFijo(id) {
  const f = S.fijos.find(x => x.id === id);
  if (!f) { cerrarHoja(); return; }
  const ym = mesHoy(), nomMes = MESES[Number(ym.slice(5)) - 1];
  const c = catDe(f.categoriaId);
  const pago = pagoDeFijo(f, ym), marcado = !pago && (f.omitidos || []).includes(ym);
  const pagos = S.movs.filter(m => m.fijoId === f.id).slice(0, 6);
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>${esc(f.nombre)}</h2>
      <button class="btn-icono" type="button" data-a="cerrar" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <div style="display:flex;gap:12px;align-items:center">${burbuja(c, true)}
        <div><div class="t-grande">${pesos(f.monto)}</div><div class="texto-ayuda" style="margin:0">Cada mes, el día ${f.dia} · ${esc(c.nombre)}</div></div></div>
      ${pago ? `<p class="estado-deuda" style="margin:0">${ic('check', 'p')} Pagado el ${fechaCorta(pago.fecha)} por ${pesos(pago.monto)}</p>`
        : marcado ? `<p class="estado-deuda" style="margin:0">${ic('check', 'p')} Marcado como pagado en ${nomMes} <button class="enlace" type="button" data-a="desmarcarFijo" data-id="${f.id}">Desmarcar</button></p>`
        : `<button class="btn prim ancho" type="button" data-a="pagarFijo" data-id="${f.id}">${ic('check', 'p')} Registrar el pago de ${nomMes}</button>
           <button class="enlace" type="button" data-a="omitirFijo" data-id="${f.id}" style="display:block;margin:-8px auto 0">Ya lo había pagado (sin registrar gasto)</button>`}
      <div class="campo"><span>Últimos pagos</span>
        ${pagos.length ? `<ul class="lista">${pagos.map(m => filaMov(m, true)).join('')}</ul>` : '<p class="texto-ayuda" style="margin:0">Aún no hay pagos registrados.</p>'}</div>
      <div class="acciones">
        <button class="btn sec" type="button" data-a="editarFijo" data-id="${f.id}">${ic('lapiz', 'p')} Editar</button>
        <button class="btn peligro" type="button" data-a="eliminarFijo" data-id="${f.id}">${ic('basura', 'p')} Eliminar</button>
      </div>
    </div>`);
}
function abrirPagoFijo(id) {
  const f = S.fijos.find(x => x.id === id);
  if (!f) return;
  F = { id: null, tipo: 'gasto', monto: f.monto, fecha: hoyISO(), categoriaId: f.categoriaId, nota: f.nombre, fijoId: f.id };
  pintarFormMov();
}
let FF = null;
function abrirFormFijo(f) {
  FF = f ? { ...f } : { id: null, nombre: '', monto: 0, dia: Number(hoyISO().slice(8)), categoriaId: '', omitidos: [] };
  const html = `<div class="agarre"></div>
    <div class="hoja-cab"><h2>${FF.id ? 'Editar gasto fijo' : 'Nuevo gasto fijo'}</h2>
      <button class="btn-icono" type="button" data-a="${FF.id ? 'verFijo' : 'cerrar'}" data-id="${FF.id || ''}" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <label class="campo"><span>Nombre</span><input id="ff-nombre" class="entrada" type="text" maxlength="40" placeholder="Ej.: arriendo, luz, Netflix" value="${esc(FF.nombre)}"></label>
      <label class="campo"><span>Valor aproximado cada mes</span><input id="ff-monto" class="entrada monto" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" data-in="monto" value="${FF.monto ? '$' + miles(FF.monto) : ''}"></label>
      <label class="campo"><span>Día del mes en que lo pagas</span><select id="ff-dia" class="entrada">${Array.from({ length: 31 }, (_, i) => i + 1).map(d =>
        `<option value="${d}" ${FF.dia === d ? 'selected' : ''}>Día ${d}${d === 31 ? ' (o el último del mes)' : ''}</option>`).join('')}</select></label>
      <div class="campo"><span>Categoría</span>
        <div class="rejilla-cat">${catsDe('gasto').map(c => `<button type="button" class="opc-cat ${FF.categoriaId === c.id ? 'on' : ''}" data-a="ffCat" data-id="${c.id}">${burbuja(c)}<span>${esc(c.nombre)}</span></button>`).join('')}</div></div>
      ${FF.id ? '' : `<label class="casilla"><input id="ff-pagado" type="checkbox"><span><b>Este mes ya lo pagué</b>No se registra como gasto; solo deja de aparecer como pendiente.</span></label>`}
      <div class="error" id="f-error"></div>
      <button class="btn prim ancho" type="button" data-a="guardarFijo">${ic('check', 'p')} Guardar</button>
    </div>`;
  abrirHoja(html);
  if (!FF.id) $('#ff-nombre').focus();
}
async function guardarFijo() {
  const err = $('#f-error');
  const nombre = $('#ff-nombre').value.trim();
  const monto = Number($('#ff-monto').value.replace(/\D/g, '')) || 0;
  const dia = Number($('#ff-dia').value) || 1;
  if (!nombre) { err.textContent = 'Escribe el nombre.'; return; }
  if (!monto) { err.textContent = 'Escribe el valor.'; return; }
  if (!FF.categoriaId) { err.textContent = 'Elige una categoría.'; return; }
  const f = { id: FF.id || nuevoId(), nombre, monto, dia, categoriaId: FF.categoriaId, omitidos: FF.omitidos || [], creado: FF.creado || Date.now() };
  if (!FF.id && $('#ff-pagado')?.checked) f.omitidos = [mesHoy()];
  const i = S.fijos.findIndex(x => x.id === f.id);
  if (i >= 0) S.fijos[i] = f; else S.fijos.push(f);
  await guardarFijos();
  render();
  if (FF.id) { abrirFijo(f.id); aviso('Gasto fijo actualizado'); } else { cerrarHoja(); aviso('Gasto fijo agregado'); }
}
async function eliminarFijo(id) {
  const f = S.fijos.find(x => x.id === id);
  const ok = await confirmar({ titulo: `¿Eliminar «${esc(f.nombre)}»?`, texto: 'Dejará de aparecer en tus pagos del mes. Los pagos que ya registraste se conservan en tus movimientos.', boton: 'Eliminar', peligro: true });
  if (!ok) { abrirFijo(id); return; }
  S.fijos = S.fijos.filter(x => x.id !== id);
  await guardarFijos();
  render();
  aviso('Gasto fijo eliminado');
}
async function marcarFijo(id, pagado) {
  const ym = mesHoy();
  S.fijos = S.fijos.map(f => (f.id !== id ? f : { ...f, omitidos: pagado ? [...new Set([...(f.omitidos || []), ym])] : (f.omitidos || []).filter(x => x !== ym) }));
  await guardarFijos();
  render();
  abrirFijo(id);
}

/* ----- Metas de ahorro ----- */
function filaMeta(m) {
  const ah = ahorradoDe(m), p = m.objetivo ? Math.min(1, Math.max(0, ah / m.objetivo)) : 1;
  return `<button class="ppto" type="button" data-a="verMeta" data-id="${m.id}">
    <div class="fila"><span class="burbuja" style="background:#0f766e;color:#fff">${ic(faltaMeta(m) ? 'meta' : 'check')}</span>
      <span class="nom">${esc(m.nombre)}</span><span class="cnt" style="color:var(--tinta);font-weight:600;font-size:15px">${pesos(ah)}</span></div>
    <div class="pista"><span style="width:${p * 100}%"></span></div>
    <div class="estado">${faltaMeta(m) ? `De ${pesos(m.objetivo)} · ${sugerenciaMeta(m)}` : `Meta cumplida: ${pesos(m.objetivo)}`}</div>
  </button>`;
}
function htmlMetas() {
  const boton = `<button class="btn prim ancho" type="button" data-a="nuevaMeta">${ic('mas', 'p')} Nueva meta</button>`;
  if (!S.metas.length) {
    return `<div class="tarjeta">${vacio('No tienes metas de ahorro', 'Crea una meta (fondo de emergencia, un viaje, una compra) y abónale cada vez que puedas. Te diremos cuánto guardar al mes para llegar a tiempo.', 'meta')}${boton}</div>`;
  }
  const ym = mesHoy();
  const total = S.metas.reduce((s, m) => s + ahorradoDe(m), 0);
  const mes = S.metas.reduce((s, m) => s + guardadoEnMes(m, ym), 0);
  const activas = S.metas.filter(m => faltaMeta(m) > 0), cumplidas = S.metas.filter(m => faltaMeta(m) <= 0);
  let h = `<section class="tarjeta saldo"><div class="etq">Tienes ahorrado</div><div class="cifra">${pesos(total)}</div>
      <div class="linea-total"><span>Guardado en ${MESES[Number(ym.slice(5)) - 1]}</span><b>${pesos(mes)}</b></div></section>
    <div style="margin-bottom:14px">${boton}</div>`;
  if (activas.length) h += `<section class="tarjeta"><h2>En progreso <span class="nota">${activas.length}</span></h2>${activas.map(filaMeta).join('')}</section>`;
  if (cumplidas.length) h += `<section class="tarjeta"><h2>Cumplidas <span class="nota">${cumplidas.length}</span></h2>${cumplidas.map(filaMeta).join('')}</section>`;
  return h;
}
function abrirMeta(id) {
  const m = S.metas.find(x => x.id === id);
  if (!m) { cerrarHoja(); return; }
  const ah = ahorradoDe(m), p = m.objetivo ? Math.min(1, Math.max(0, ah / m.objetivo)) : 1;
  const aportes = (m.aportes || []).slice().sort((a, b) => b.fecha.localeCompare(a.fecha) || (b.creado || 0) - (a.creado || 0));
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>${esc(m.nombre)}</h2>
      <button class="btn-icono" type="button" data-a="cerrar" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <div class="saldo">
        <div class="etq">Llevas ahorrado</div>
        <div class="cifra" style="margin-bottom:8px">${pesos(ah)}</div>
        <div class="pista" style="margin:0 0 6px"><span style="width:${p * 100}%"></span></div>
        <div class="estado-deuda">${Math.round(p * 100)} % de ${pesos(m.objetivo)}${m.fecha ? ' · para el ' + fechaCorta(m.fecha) : ''}</div>
        <p class="texto-ayuda" style="margin:8px 0 0">${sugerenciaMeta(m)}</p>
      </div>
      <div class="acciones">
        <button class="btn prim" type="button" data-a="abonoMeta" data-id="${m.id}" data-t="abono">${ic('mas', 'p')} Abonar</button>
        ${ah > 0 ? `<button class="btn sec" type="button" data-a="abonoMeta" data-id="${m.id}" data-t="retiro">${ic('gasto', 'p')} Retirar</button>` : ''}
      </div>
      <div class="campo"><span>Historial</span>
        ${aportes.length ? `<ul class="lista">${aportes.map(a => `<li><button class="mov" type="button" data-a="editarAbono" data-id="${m.id}" data-ap="${a.id}">
          <span class="burbuja" style="background:${a.tipo === 'retiro' ? 'var(--fondo)' : '#e8f5ea'};color:${a.tipo === 'retiro' ? 'var(--tinta)' : 'var(--texto-ingreso)'}">${ic(a.tipo === 'retiro' ? 'gasto' : 'ingreso')}</span>
          <span class="txt"><div class="t1">${a.tipo === 'retiro' ? 'Retiro' : 'Abono'}</div><div class="t2">${esc([fechaCorta(a.fecha), a.nota].filter(Boolean).join(' · '))}</div></span>
          <span class="monto ${a.tipo === 'retiro' ? '' : 'ing'}">${a.tipo === 'retiro' ? '-' : '+'}${pesos(a.monto)}</span></button></li>`).join('')}</ul>`
          : '<p class="texto-ayuda" style="margin:0">Aún no has abonado a esta meta.</p>'}
      </div>
      <div class="acciones">
        <button class="btn sec" type="button" data-a="editarMeta" data-id="${m.id}">${ic('lapiz', 'p')} Editar</button>
        <button class="btn peligro" type="button" data-a="eliminarMeta" data-id="${m.id}">${ic('basura', 'p')} Eliminar</button>
      </div>
    </div>`);
}
let FMe = null;
function abrirFormMeta(m) {
  FMe = m ? { ...m } : { id: null, nombre: '', objetivo: 0, fecha: '', aportes: [] };
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>${FMe.id ? 'Editar meta' : 'Nueva meta'}</h2>
      <button class="btn-icono" type="button" data-a="${FMe.id ? 'verMeta' : 'cerrar'}" data-id="${FMe.id || ''}" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <label class="campo"><span>¿Para qué estás ahorrando?</span><input id="me-nombre" class="entrada" type="text" maxlength="40" placeholder="Ej.: fondo de emergencia, viaje, moto" value="${esc(FMe.nombre)}"></label>
      <label class="campo"><span>¿Cuánto quieres reunir?</span><input id="me-objetivo" class="entrada monto" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" data-in="monto" value="${FMe.objetivo ? '$' + miles(FMe.objetivo) : ''}"></label>
      <label class="campo"><span>¿Para cuándo? (opcional)</span><input id="me-fecha" class="entrada" type="date" value="${FMe.fecha || ''}"></label>
      ${FMe.id ? '' : `<label class="campo"><span>¿Ya tienes algo ahorrado? (opcional)</span><input id="me-inicial" class="entrada" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" data-in="monto"></label>`}
      <div class="error" id="f-error"></div>
      <button class="btn prim ancho" type="button" data-a="guardarMeta">${ic('check', 'p')} Guardar</button>
    </div>`);
  if (!FMe.id) $('#me-nombre').focus();
}
async function guardarMeta() {
  const err = $('#f-error');
  const nombre = $('#me-nombre').value.trim();
  const objetivo = Number($('#me-objetivo').value.replace(/\D/g, '')) || 0;
  const fecha = $('#me-fecha').value || '';
  const inicial = $('#me-inicial') ? Number($('#me-inicial').value.replace(/\D/g, '')) || 0 : 0;
  if (!nombre) { err.textContent = 'Escribe para qué estás ahorrando.'; return; }
  if (!objetivo) { err.textContent = 'Escribe cuánto quieres reunir.'; return; }
  const m = { id: FMe.id || nuevoId(), nombre, objetivo, fecha, creado: FMe.creado || Date.now(), aportes: FMe.aportes || [] };
  if (!FMe.id && inicial) m.aportes = [{ id: nuevoId(), tipo: 'abono', monto: inicial, fecha: hoyISO(), nota: 'Ahorrado antes de crear la meta', creado: Date.now(), inicial: true }];
  const i = S.metas.findIndex(x => x.id === m.id);
  if (i >= 0) S.metas[i] = m; else S.metas.push(m);
  await guardarMetas();
  render();
  if (FMe.id) { abrirMeta(m.id); aviso('Meta actualizada'); } else { cerrarHoja(); aviso('Meta creada'); }
}
async function eliminarMeta(id) {
  const m = S.metas.find(x => x.id === id);
  const ok = await confirmar({ titulo: `¿Eliminar «${esc(m.nombre)}»?`, texto: 'Se borrará la meta y su historial. Tus gastos e ingresos no cambian. No se puede deshacer.', boton: 'Eliminar', peligro: true });
  if (!ok) { abrirMeta(id); return; }
  S.metas = S.metas.filter(x => x.id !== id);
  await guardarMetas();
  render();
  aviso('Meta eliminada');
}
let FAb = null;
function abrirFormAbono(metaId, tipo, apId) {
  const m = S.metas.find(x => x.id === metaId);
  if (!m) return;
  const a = apId ? (m.aportes || []).find(x => x.id === apId) : null;
  FAb = a ? { ...a, metaId } : { id: null, metaId, tipo, monto: 0, fecha: hoyISO(), nota: '' };
  pintarFormAbono();
  if (!a) $('#ab-monto').focus();
}
function pintarFormAbono() {
  const m = S.metas.find(x => x.id === FAb.metaId);
  const viejo = FAb.id ? m.aportes.find(x => x.id === FAb.id) : null;
  const ah = ahorradoDe(m) - (viejo ? (viejo.tipo === 'retiro' ? -viejo.monto : viejo.monto) : 0);
  const retiro = FAb.tipo === 'retiro';
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>${FAb.id ? (retiro ? 'Editar retiro' : 'Editar abono') : retiro ? 'Retirar de la meta' : 'Abonar a la meta'}</h2>
      <button class="btn-icono" type="button" data-a="verMeta" data-id="${m.id}" aria-label="Volver">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <p class="texto-ayuda" style="margin:0">«${esc(m.nombre)}» · llevas ${pesos(ah)} de ${pesos(m.objetivo)}</p>
      <div class="segmento">
        <button type="button" class="${retiro ? '' : 'on'}" data-a="tipoAbono" data-v="abono">${ic('ingreso', 'p')} Abonar</button>
        <button type="button" class="${retiro ? 'on' : ''}" data-a="tipoAbono" data-v="retiro">${ic('gasto', 'p')} Retirar</button>
      </div>
      <input id="ab-monto" class="entrada monto" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" aria-label="Monto" data-in="monto" value="${FAb.monto ? '$' + miles(FAb.monto) : ''}">
      <label class="campo"><span>Fecha</span><input id="ab-fecha" class="entrada" type="date" value="${FAb.fecha}"></label>
      <label class="campo"><span>Nota (opcional)</span><input id="ab-nota" class="entrada" type="text" maxlength="80" placeholder="${retiro ? 'Ej.: arreglo del celular' : 'Ej.: parte de la prima'}" value="${esc(FAb.nota)}"></label>
      <p class="texto-ayuda" style="margin:0">${retiro ? 'Retirar no cuenta como gasto. Si usas esa plata para comprar algo, registra la compra como un gasto normal.' : 'Abonar no cuenta como gasto: es plata que apartas. Se descuenta de lo que te queda libre en el mes.'}</p>
      <div class="error" id="f-error"></div>
      <div class="acciones">
        ${FAb.id ? `<button class="btn peligro" type="button" data-a="eliminarAbono">${ic('basura', 'p')} Eliminar</button>` : ''}
        <button class="btn prim" type="button" data-a="guardarAbono">${ic('check', 'p')} Guardar</button>
      </div>
    </div>`);
}
function leerFormAbono() {
  FAb.monto = Number(($('#ab-monto')?.value || '').replace(/\D/g, '')) || 0;
  FAb.fecha = $('#ab-fecha')?.value || FAb.fecha;
  FAb.nota = ($('#ab-nota')?.value || '').trim();
}
async function guardarAbono() {
  leerFormAbono();
  const err = $('#f-error');
  const m = S.metas.find(x => x.id === FAb.metaId);
  const viejo = FAb.id ? m.aportes.find(x => x.id === FAb.id) : null;
  const ah = ahorradoDe(m) - (viejo ? (viejo.tipo === 'retiro' ? -viejo.monto : viejo.monto) : 0);
  if (!FAb.monto) { err.textContent = 'Escribe el monto.'; return; }
  if (FAb.tipo === 'retiro' && FAb.monto > ah) { err.textContent = `Solo tienes ${pesos(ah)} en esta meta.`; return; }
  const a = { id: FAb.id || nuevoId(), tipo: FAb.tipo, monto: FAb.monto, fecha: FAb.fecha || hoyISO(), nota: FAb.nota, creado: FAb.creado || Date.now(), ...(FAb.inicial ? { inicial: true } : {}) };
  const m2 = { ...m, aportes: FAb.id ? m.aportes.map(x => (x.id === a.id ? a : x)) : [...(m.aportes || []), a] };
  S.metas = S.metas.map(x => (x.id === m2.id ? m2 : x));
  await guardarMetas();
  render();
  abrirMeta(m2.id);
  aviso(!faltaMeta(m2) && faltaMeta(m) ? '¡Cumpliste tu meta!' : a.tipo === 'retiro' ? 'Retiro guardado' : 'Abono guardado');
}
async function eliminarAbono() {
  const m = S.metas.find(x => x.id === FAb.metaId);
  const a = m.aportes.find(x => x.id === FAb.id);
  const ok = await confirmar({ titulo: `¿Eliminar este ${a.tipo === 'retiro' ? 'retiro' : 'abono'}?`, texto: `${pesos(a.monto)} del ${fechaCorta(a.fecha)}. No se puede deshacer.`, boton: 'Eliminar', peligro: true });
  if (!ok) { abrirFormAbono(m.id, a.tipo, a.id); return; }
  const m2 = { ...m, aportes: m.aportes.filter(x => x.id !== a.id) };
  S.metas = S.metas.map(x => (x.id === m2.id ? m2 : x));
  await guardarMetas();
  render();
  abrirMeta(m2.id);
  aviso('Eliminado');
}

/* ================= Vista: Deudas ================= */
const pagadoDe = d => (d.aportes || []).reduce((s, a) => s + a.monto, 0);
const pendienteDe = d => Math.max(0, d.monto - pagadoDe(d));
const ultimaFechaDe = d => (d.aportes || []).reduce((f, a) => (a.fecha > f ? a.fecha : f), d.fecha);

function filaDeuda(d) {
  const pag = pagadoDe(d), pend = pendienteDe(d), p = d.monto ? Math.min(1, pag / d.monto) : 1;
  const n = (d.aportes || []).length;
  return `<button class="ppto" type="button" data-a="verDeuda" data-id="${d.id}">
    <div class="fila"><span class="burbuja" style="background:${pend ? '#64748b' : '#e8f5ea'};color:${pend ? '#fff' : 'var(--texto-ingreso)'}">${ic(pend ? 'recibo' : 'check')}</span>
      <span class="nom">${esc(d.nombre)}</span><span class="cnt" style="color:var(--tinta);font-weight:600;font-size:15px">${pend ? pesos(pend) : 'Pagada'}</span></div>
    <div class="pista"><span style="width:${p * 100}%"></span></div>
    <div class="estado">${pend ? `Pagado ${pesos(pag)} de ${pesos(d.monto)}` : `Pagaste ${pesos(d.monto)}`}${n ? ' · ' + n + (n === 1 ? ' aporte' : ' aportes') : ''}</div>
  </button>`;
}

function htmlDeudas() {
  const activas = S.deudas.filter(d => pendienteDe(d) > 0).sort((a, b) => pendienteDe(b) - pendienteDe(a));
  const pagadas = S.deudas.filter(d => pendienteDe(d) <= 0).sort((a, b) => ultimaFechaDe(b).localeCompare(ultimaFechaDe(a)));
  let h = '';
  if (!S.deudas.length) {
    return h + `<div class="tarjeta">${vacio('No tienes deudas registradas', 'Agrega lo que debes y, cada vez que abones, registra el aporte. Así sabrás siempre cuánto te falta.', 'recibo')}
      <button class="btn prim ancho" type="button" data-a="nuevaDeuda">${ic('mas', 'p')} Nueva deuda</button></div>`;
  }
  const debe = activas.reduce((s, d) => s + pendienteDe(d), 0);
  const original = activas.reduce((s, d) => s + d.monto, 0);
  const pagado = activas.reduce((s, d) => s + pagadoDe(d), 0);
  const mesActual = hoyISO().slice(0, 7);
  const abonadoMes = S.deudas.reduce((s, d) => s + (d.aportes || []).filter(a => !a.inicial && a.fecha.startsWith(mesActual)).reduce((x, a) => x + a.monto, 0), 0);
  h += `<section class="tarjeta saldo"><div class="etq">Debes en total</div><div class="cifra">${pesos(debe)}</div>
    ${original ? `<div class="pista" style="margin:0 0 6px"><span style="width:${(pagado / original) * 100}%"></span></div>
      <div class="estado-deuda">Has pagado ${pesos(pagado)} de ${pesos(original)} (${Math.round((pagado / original) * 100)} %)</div>`
      : `<div class="estado-deuda">${ic('check', 'p')} Estás al día: no debes nada.</div>`}
    <div class="linea-total"><span>Abonado en ${MESES[Number(mesActual.slice(5)) - 1]}</span><b>${pesos(abonadoMes)}</b></div>
  </section>
  <button class="btn prim ancho" type="button" data-a="nuevaDeuda" style="margin-bottom:14px">${ic('mas', 'p')} Nueva deuda</button>`;
  if (activas.length) h += `<section class="tarjeta"><h2>Pendientes <span class="nota">${activas.length}</span></h2>${activas.map(filaDeuda).join('')}</section>`;
  if (pagadas.length) h += `<section class="tarjeta"><h2>Pagadas <span class="nota">${pagadas.length}</span></h2>${pagadas.map(filaDeuda).join('')}</section>`;
  return h;
}

function abrirDeuda(id) {
  const d = S.deudas.find(x => x.id === id);
  if (!d) { cerrarHoja(); return; }
  const pag = pagadoDe(d), pend = pendienteDe(d), p = d.monto ? Math.min(1, pag / d.monto) : 1;
  const aportes = (d.aportes || []).slice().sort((a, b) => b.fecha.localeCompare(a.fecha) || (b.creado || 0) - (a.creado || 0));
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>${esc(d.nombre)}</h2>
      <button class="btn-icono" type="button" data-a="cerrar" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <div class="saldo">
        <div class="etq">${pend ? 'Te falta pagar' : 'Deuda pagada'}</div>
        <div class="cifra" style="margin-bottom:8px">${pesos(pend)}</div>
        <div class="pista" style="margin:0 0 6px"><span style="width:${p * 100}%"></span></div>
        <div class="estado-deuda">Pagado ${pesos(pag)} de ${pesos(d.monto)} · desde el ${fechaCorta(d.fecha)}</div>
        ${d.nota ? `<p class="texto-ayuda" style="margin:8px 0 0">${esc(d.nota)}</p>` : ''}
      </div>
      ${pend ? `<button class="btn prim ancho" type="button" data-a="nuevoAporte" data-id="${d.id}">${ic('mas', 'p')} Agregar aporte</button>` : ''}
      <div class="campo"><span>Aportes</span>
        ${aportes.length ? `<ul class="lista">${aportes.map(a => `<li><button class="mov" type="button" data-a="editarAporte" data-id="${d.id}" data-ap="${a.id}">
          <span class="burbuja" style="background:#e8f5ea;color:var(--texto-ingreso)">${ic('check')}</span>
          <span class="txt"><div class="t1">${pesos(a.monto)}</div><div class="t2">${esc([fechaCorta(a.fecha), a.nota, a.movId ? 'también en gastos' : ''].filter(Boolean).join(' · '))}</div></span>${ic('der')}</button></li>`).join('')}</ul>`
          : '<p class="texto-ayuda" style="margin:0">Aún no has registrado aportes.</p>'}
      </div>
      <div class="acciones">
        <button class="btn sec" type="button" data-a="editarDeuda" data-id="${d.id}">${ic('lapiz', 'p')} Editar</button>
        <button class="btn peligro" type="button" data-a="eliminarDeuda" data-id="${d.id}">${ic('basura', 'p')} Eliminar</button>
      </div>
    </div>`);
}

let FD = null;
function abrirFormDeuda(d) {
  FD = d ? { ...d } : { id: null, nombre: '', monto: 0, fecha: hoyISO(), nota: '', aportes: [] };
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>${FD.id ? 'Editar deuda' : 'Nueva deuda'}</h2>
      <button class="btn-icono" type="button" data-a="${FD.id ? 'volverDeuda' : 'cerrar'}" data-id="${FD.id || ''}" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <label class="campo"><span>¿A quién o qué le debes?</span><input id="d-nombre" class="entrada" type="text" maxlength="50" placeholder="Ej.: préstamo del banco, tarjeta, Juan" value="${esc(FD.nombre)}"></label>
      <label class="campo"><span>Monto total que debes</span><input id="d-monto" class="entrada monto" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" data-in="monto" value="${FD.monto ? '$' + miles(FD.monto) : ''}"></label>
      ${FD.id ? '' : `<label class="campo"><span>¿Ya has pagado una parte? (opcional)</span><input id="d-pagado" class="entrada" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" data-in="monto"></label>`}
      <label class="campo"><span>Fecha de la deuda</span><input id="d-fecha" class="entrada" type="date" value="${FD.fecha}"></label>
      <label class="campo"><span>Nota (opcional)</span><input id="d-nota" class="entrada" type="text" maxlength="120" placeholder="Ej.: cuotas de $200.000 cada mes" value="${esc(FD.nota)}"></label>
      <div class="error" id="f-error"></div>
      <button class="btn prim ancho" type="button" data-a="guardarDeuda">${ic('check', 'p')} Guardar</button>
    </div>`);
  if (!FD.id) $('#d-nombre').focus();
}
async function guardarDeuda() {
  const err = $('#f-error');
  const nombre = $('#d-nombre').value.trim();
  const monto = Number($('#d-monto').value.replace(/\D/g, '')) || 0;
  const yaPagado = $('#d-pagado') ? Number($('#d-pagado').value.replace(/\D/g, '')) || 0 : 0;
  const fecha = $('#d-fecha').value || hoyISO();
  const nota = $('#d-nota').value.trim();
  if (!nombre) { err.textContent = 'Escribe a quién o qué le debes.'; return; }
  if (!monto) { err.textContent = 'Escribe el monto que debes.'; return; }
  const pagado = FD.id ? pagadoDe(FD) : yaPagado;
  if (pagado > monto) { err.textContent = `El monto no puede ser menor a lo que ya pagaste (${pesos(pagado)}).`; return; }
  const d = { id: FD.id || nuevoId(), nombre, monto, fecha, nota, creado: FD.creado || Date.now(), aportes: FD.aportes || [] };
  if (!FD.id && yaPagado) d.aportes = [{ id: nuevoId(), monto: yaPagado, fecha, nota: 'Pagado antes de registrarla', creado: Date.now(), movId: '', inicial: true }];
  await DB.poner('deudas', d);
  const i = S.deudas.findIndex(x => x.id === d.id);
  if (i >= 0) S.deudas[i] = d; else S.deudas.push(d);
  render();
  if (FD.id) { abrirDeuda(d.id); aviso('Deuda actualizada'); } else { cerrarHoja(); aviso('Deuda agregada'); }
}
async function eliminarDeuda(id) {
  const d = S.deudas.find(x => x.id === id);
  const n = (d.aportes || []).length;
  const ok = await confirmar({
    titulo: `¿Eliminar «${esc(d.nombre)}»?`,
    texto: `Se borrará la deuda${n ? ` y sus ${n} ${n === 1 ? 'aporte' : 'aportes'}` : ''}. Los gastos que ya registraste por esos aportes se conservan en tus movimientos. No se puede deshacer.`,
    boton: 'Eliminar', peligro: true,
  });
  if (!ok) { abrirDeuda(id); return; }
  await DB.quitar('deudas', id);
  S.deudas = S.deudas.filter(x => x.id !== id);
  const ligados = S.movs.filter(m => m.deudaId === id).map(m => { const c = { ...m }; delete c.deudaId; return c; });
  if (ligados.length) {
    await DB.poner('movimientos', ligados);
    S.movs = S.movs.map(m => ligados.find(l => l.id === m.id) || m);
  }
  render();
  aviso('Deuda eliminada');
}

function catDeudas() {
  return catsDe('gasto').find(c => normal(c.nombre) === 'deudas') || catsDe('gasto').find(c => c.icono === 'tarjeta') || null;
}
async function asegurarCatDeudas() {
  let c = catDeudas();
  if (c) return c;
  c = { id: nuevoId(), tipo: 'gasto', nombre: 'Deudas', icono: 'tarjeta', color: '#64748b', presupuesto: 0, orden: Math.max(0, ...S.cats.map(x => x.orden ?? 0)) + 1 };
  await DB.poner('categorias', c);
  S.cats.push(c);
  return c;
}
const notaAporte = (d, nota) => 'Aporte a ' + d.nombre + (nota ? ' · ' + nota : '');

let FA = null;
function abrirFormAporte(deudaId, aporteId) {
  const d = S.deudas.find(x => x.id === deudaId);
  if (!d) return;
  const a = aporteId ? (d.aportes || []).find(x => x.id === aporteId) : null;
  FA = a ? { ...a, deudaId } : { id: null, deudaId, monto: 0, fecha: hoyISO(), nota: '', movId: '' };
  const tope = pendienteDe(d) + (a ? a.monto : 0);
  const cat = catDeudas();
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>${a ? 'Editar aporte' : 'Nuevo aporte'}</h2>
      <button class="btn-icono" type="button" data-a="volverDeuda" data-id="${d.id}" aria-label="Volver">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <p class="texto-ayuda" style="margin:0">A «${esc(d.nombre)}» · ${a ? 'máximo' : 'te falta pagar'} ${pesos(tope)}</p>
      <input id="a-monto" class="entrada monto" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" aria-label="Monto del aporte" data-in="monto" value="${FA.monto ? '$' + miles(FA.monto) : ''}">
      <div class="chips" style="margin:-6px 0 0"><button class="chip" type="button" data-a="aporteTodo" data-v="${tope}">Pagar todo (${pesos(tope)})</button></div>
      <label class="campo"><span>Fecha</span><input id="a-fecha" class="entrada" type="date" value="${FA.fecha}"></label>
      <label class="campo"><span>Nota (opcional)</span><input id="a-nota" class="entrada" type="text" maxlength="80" placeholder="Ej.: cuota de diciembre" value="${esc(FA.nota)}"></label>
      ${a ? (a.movId ? '<p class="texto-ayuda" style="margin:0">Este aporte también está en tus gastos; se actualizará allá.</p>' : '')
        : `<label class="casilla"><input id="a-gasto" type="checkbox" checked><span><b>Registrarlo también como gasto</b>Se suma a tus gastos del mes en la categoría «${esc(cat ? cat.nombre : 'Deudas')}».</span></label>`}
      <div class="error" id="f-error"></div>
      <div class="acciones">
        ${a ? `<button class="btn peligro" type="button" data-a="eliminarAporte">${ic('basura', 'p')} Eliminar</button>` : ''}
        <button class="btn prim" type="button" data-a="guardarAporte">${ic('check', 'p')} Guardar</button>
      </div>
    </div>`);
  if (!a) $('#a-monto').focus();
}
async function guardarAporte() {
  const err = $('#f-error');
  const d = S.deudas.find(x => x.id === FA.deudaId);
  const viejo = FA.id ? (d.aportes || []).find(x => x.id === FA.id) : null;
  const tope = pendienteDe(d) + (viejo ? viejo.monto : 0);
  const monto = Number($('#a-monto').value.replace(/\D/g, '')) || 0;
  const fecha = $('#a-fecha').value || hoyISO();
  const nota = $('#a-nota').value.trim();
  if (!monto) { err.textContent = 'Escribe el monto del aporte.'; return; }
  if (monto > tope) { err.textContent = `Es más de lo que debes (${pesos(tope)}).`; return; }
  const ap = { id: FA.id || nuevoId(), monto, fecha, nota, creado: FA.creado || Date.now(), movId: FA.movId || '' };
  if (!FA.id && $('#a-gasto')?.checked) {
    const cat = await asegurarCatDeudas();
    const m = { id: nuevoId(), tipo: 'gasto', monto, fecha, categoriaId: cat.id, nota: notaAporte(d, nota), creado: Date.now(), deudaId: d.id };
    await DB.poner('movimientos', m);
    S.movs.push(m);
    ap.movId = m.id;
  } else if (FA.id && ap.movId) {
    const m = S.movs.find(x => x.id === ap.movId);
    if (m) {
      const m2 = { ...m, monto, fecha, nota: notaAporte(d, nota) };
      await DB.poner('movimientos', m2);
      S.movs = S.movs.map(x => (x.id === m2.id ? m2 : x));
    }
  }
  ordenarMovs();
  const d2 = { ...d, aportes: FA.id ? d.aportes.map(x => (x.id === ap.id ? ap : x)) : [...(d.aportes || []), ap] };
  await DB.poner('deudas', d2);
  S.deudas = S.deudas.map(x => (x.id === d2.id ? d2 : x));
  render();
  abrirDeuda(d2.id);
  aviso(pendienteDe(d2) <= 0 ? '¡Terminaste de pagar esta deuda!' : 'Aporte guardado');
}
async function eliminarAporte() {
  const d = S.deudas.find(x => x.id === FA.deudaId);
  const a = d.aportes.find(x => x.id === FA.id);
  const ligado = a.movId && S.movs.some(m => m.id === a.movId);
  const ok = await confirmar({ titulo: '¿Eliminar este aporte?', texto: `${pesos(a.monto)} del ${fechaCorta(a.fecha)}.${ligado ? ' También se borrará el gasto que se registró con él.' : ''} No se puede deshacer.`, boton: 'Eliminar', peligro: true });
  if (!ok) { abrirFormAporte(d.id, a.id); return; }
  if (ligado) { await DB.quitar('movimientos', a.movId); S.movs = S.movs.filter(m => m.id !== a.movId); }
  const d2 = { ...d, aportes: d.aportes.filter(x => x.id !== a.id) };
  await DB.poner('deudas', d2);
  S.deudas = S.deudas.map(x => (x.id === d2.id ? d2 : x));
  render();
  abrirDeuda(d2.id);
  aviso('Aporte eliminado');
}

/* ================= Vista: Ajustes ================= */
function vAjustes() {
  const tipo = S.ajTipo;
  const ultima = S.aj.ultimaCopia ? new Date(S.aj.ultimaCopia) : null;
  const general = S.aj.presupuestoGeneral || 0;
  const lista = catsDe(tipo);
  const filasCat = S.ordenando
    ? lista.map((c, i) => `<div class="opcion" ${i === 0 ? 'style="border-top:0"' : ''}>${burbuja(c)}
        <span class="txt"><div class="t1">${esc(c.nombre)}</div></span>
        <button class="btn-icono" type="button" data-a="moverCat" data-id="${c.id}" data-k="-1" aria-label="Subir ${esc(c.nombre)}" ${i === 0 ? 'disabled' : ''}>${ic('arribaC')}</button>
        <button class="btn-icono" type="button" data-a="moverCat" data-id="${c.id}" data-k="1" aria-label="Bajar ${esc(c.nombre)}" ${i === lista.length - 1 ? 'disabled' : ''}>${ic('abajoC')}</button></div>`).join('')
    : lista.map(c => `<button class="opcion" type="button" data-a="editarCat" data-id="${c.id}">${burbuja(c)}
        <span class="txt"><div class="t1">${esc(c.nombre)}</div>${tipo === 'gasto' ? `<div class="t2">${c.presupuesto > 0 ? 'Presupuesto: ' + pesos(c.presupuesto) + ' al mes' : 'Sin presupuesto'}</div>` : ''}</span>${ic('der')}</button>`).join('');
  let h = `<header class="cabecera"><h1>Ajustes</h1></header>
  <section class="tarjeta"><h2>Presupuesto general</h2>
    <button class="opcion" type="button" data-a="pptoGeneral"><span class="burbuja" style="background:#0f766e;color:#fff">${ic('meta')}</span>
      <span class="txt"><div class="t1">Presupuesto del mes</div><div class="t2">${general ? pesos(general) + ' al mes, sumando todas las categorías' : 'Sin definir'}</div></span>${ic('der')}</button>
  </section>
  <section class="tarjeta"><h2>Categorías y presupuestos <button class="enlace" type="button" data-a="ordenar">${S.ordenando ? 'Listo' : 'Ordenar'}</button></h2>
    <div class="segmento" style="margin-bottom:10px">
      <button type="button" class="${tipo === 'gasto' ? 'on' : ''}" data-a="ajTipo" data-v="gasto">Gastos</button>
      <button type="button" class="${tipo === 'ingreso' ? 'on' : ''}" data-a="ajTipo" data-v="ingreso">Ingresos</button>
    </div>
    ${S.ordenando ? '<p class="texto-ayuda">Usa las flechas para subir o bajar cada categoría. Este orden se usa al registrar un gasto. Toca «Listo» al terminar.</p>' : ''}
    ${filasCat}
    ${S.ordenando ? `<button class="btn prim ancho" type="button" data-a="ordenar" style="margin-top:10px">${ic('check', 'p')} Listo</button>`
      : `<button class="btn sec ancho" type="button" data-a="nuevaCat" style="margin-top:10px">${ic('mas', 'p')} Nueva categoría</button>`}
  </section>

  <section class="tarjeta"><h2>Copia de seguridad</h2>
    <p class="texto-ayuda">Tus datos están guardados solo en este teléfono. Guarda una copia de vez en cuando (en Archivos, iCloud Drive o enviándotela por correo) para no perderlos si cambias de celular.</p>
    <button class="opcion" type="button" data-a="copia"><span class="burbuja" style="background:var(--acento-suave);color:var(--acento)">${ic('descargar')}</span>
      <span class="txt"><div class="t1">Guardar copia</div><div class="t2">${ultima ? 'Última copia: ' + ultima.getDate() + ' de ' + MESES[ultima.getMonth()] + ' de ' + ultima.getFullYear() : 'Aún no has guardado ninguna'}</div></span>${ic('der')}</button>
    <button class="opcion" type="button" data-a="restaurar"><span class="burbuja" style="background:var(--acento-suave);color:var(--acento)">${ic('subir')}</span>
      <span class="txt"><div class="t1">Restaurar una copia</div><div class="t2">Reemplaza los datos de este teléfono por los de un archivo</div></span>${ic('der')}</button>
    <button class="opcion" type="button" data-a="csv"><span class="burbuja" style="background:var(--acento-suave);color:var(--acento)">${ic('tabla')}</span>
      <span class="txt"><div class="t1">Exportar a Excel (CSV)</div><div class="t2">Todos los movimientos en un archivo .csv</div></span>${ic('der')}</button>
  </section>`;

  if (!esStandalone()) {
    h += `<section class="tarjeta"><h2>Instalar en el iPhone</h2>
      <ol class="pasos">
        <li>Abre esta página en <b>Safari</b>.</li>
        <li>Toca el botón ${ic('compartir', 'p')} <b>Compartir</b> (abajo en el centro).</li>
        <li>Elige <b>Agregar a pantalla de inicio</b> y luego <b>Agregar</b>.</li>
        <li>Abre «Mis gastos» desde el ícono nuevo.</li>
      </ol>
      <p class="texto-ayuda" style="margin:10px 0 0">Importante: lo que registres en Safari y lo que registres en la app instalada se guardan por separado. Úsala siempre desde el ícono.</p>
    </section>`;
  }

  h += `<section class="tarjeta"><h2>Datos</h2>
    <p class="texto-ayuda">${S.movs.length} movimientos, ${S.deudas.length} deudas y ${S.cats.length} categorías guardados en este teléfono.</p>
    <button class="opcion peligro" type="button" data-a="borrarTodo"><span class="burbuja" style="background:var(--peligro-suave);color:#b42324">${ic('basura')}</span>
      <span class="txt"><div class="t1">Borrar todos los datos</div><div class="t2">Elimina movimientos, compromisos y categorías de este teléfono</div></span></button>
  </section>
  <p class="texto-ayuda" style="text-align:center">Mis gastos · versión 1.0</p>`;
  return h;
}

/* ================= Render general ================= */
const VISTAS = { inicio: vInicio, movimientos: vMovimientos, estadisticas: vEstadisticas, compromisos: vCompromisos, ajustes: vAjustes };
function render(arriba) {
  const version = S.hayVersion ? `<div class="banner">${ic('info')}<div style="flex:1"><b>Hay una versión nueva de la app</b>Toca «Actualizar» para usarla. Tus datos no cambian.
    <div><button class="btn prim chico" type="button" data-a="recargar">Actualizar</button></div></div></div>` : '';
  $('#vista').innerHTML = version + VISTAS[S.vista]();
  pintarBarra();
  if (arriba) window.scrollTo(0, 0);
}

/* ================= Ventanas propias (hoja inferior y diálogos) ================= */
let resolverDialogo = null;
function abrirHoja(html, centro) {
  const capa = $('#capa');
  $('#hoja').innerHTML = html;
  capa.classList.toggle('centro', !!centro);
  capa.hidden = false;
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => capa.classList.add('on'));
}
function cerrarHoja() {
  const capa = $('#capa');
  capa.classList.remove('on');
  document.body.style.overflow = '';
  if (resolverDialogo) { const r = resolverDialogo; resolverDialogo = null; r(false); }
  setTimeout(() => { if (!capa.classList.contains('on')) { capa.hidden = true; $('#hoja').innerHTML = ''; } }, 200);
}
function confirmar({ titulo, texto, boton = 'Aceptar', peligro = false }) {
  return new Promise(ok => {
    if (resolverDialogo) resolverDialogo(false);
    abrirHoja(`<div class="dialogo"><h2>${titulo}</h2><p>${texto}</p>
      <div class="acciones"><button class="btn sec" type="button" data-a="dlgNo">Cancelar</button>
      <button class="btn ${peligro ? 'peligro lleno' : 'prim'}" type="button" data-a="dlgSi">${boton}</button></div></div>`, true);
    resolverDialogo = ok;
  });
}
function responderDialogo(si) {
  const r = resolverDialogo;
  resolverDialogo = null;
  cerrarHoja();
  if (r) r(si);
}
let temporizadorAviso;
function aviso(texto) {
  const a = $('#aviso');
  a.innerHTML = ic('check', 'p') + '<span>' + esc(texto) + '</span>';
  a.classList.add('on');
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => a.classList.remove('on'), 2200);
}

/* ================= Formulario de movimiento ================= */
let F = null;
function abrirFormMov(m) {
  F = m ? { ...m } : { id: null, tipo: 'gasto', monto: 0, fecha: hoyISO(), categoriaId: '', nota: '' };
  pintarFormMov();
  if (!m) $('#f-monto')?.focus();
}
function pintarFormMov() {
  const cats = catsDe(F.tipo);
  const html = `<div class="agarre"></div>
    <div class="hoja-cab"><h2>${F.id ? 'Editar movimiento' : F.fijoId ? 'Registrar pago' : F.tipo === 'gasto' ? 'Nuevo gasto' : 'Nuevo ingreso'}</h2>
      <button class="btn-icono" type="button" data-a="cerrar" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <div class="segmento">
        <button type="button" class="${F.tipo === 'gasto' ? 'on' : ''}" data-a="fTipo" data-v="gasto">${ic('gasto', 'p')} Gasto</button>
        <button type="button" class="${F.tipo === 'ingreso' ? 'on' : ''}" data-a="fTipo" data-v="ingreso">${ic('ingreso', 'p')} Ingreso</button>
      </div>
      <input id="f-monto" class="entrada monto" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" aria-label="Monto en pesos" data-in="monto" value="${F.monto ? '$' + miles(F.monto) : ''}">
      <div class="campo"><span>Categoría</span>
        <div class="rejilla-cat">${cats.map(c => `<button type="button" class="opc-cat ${F.categoriaId === c.id ? 'on' : ''}" data-a="fCat" data-id="${c.id}">${burbuja(c)}<span>${esc(c.nombre)}</span></button>`).join('')}</div>
      </div>
      ${F.fijoId && S.fijos.some(x => x.id === F.fijoId) ? `<p class="texto-ayuda" style="margin:0">${ic('calendario', 'p')} Pago del gasto fijo «${esc(S.fijos.find(x => x.id === F.fijoId).nombre)}». Si este mes el valor cambió, corrígelo antes de guardar.</p>` : ''}
      ${F.deudaId && S.deudas.some(d => d.id === F.deudaId) ? `<p class="texto-ayuda" style="margin:0">${ic('recibo', 'p')} Es un aporte a «${esc(S.deudas.find(d => d.id === F.deudaId).nombre)}». Si cambias el monto o la fecha, el aporte también cambia.</p>` : ''}
      <label class="campo"><span>Fecha</span><input id="f-fecha" class="entrada" type="date" value="${F.fecha}" max="2100-12-31"></label>
      <label class="campo"><span>Nota (opcional)</span><input id="f-nota" class="entrada" type="text" maxlength="120" placeholder="${F.tipo === 'gasto' ? 'Ej.: almuerzo con amigos' : 'Ej.: pago de la quincena'}" value="${esc(F.nota)}" enterkeyhint="done"></label>
      <div class="error" id="f-error"></div>
      <div class="acciones">
        ${F.id ? `<button class="btn peligro" type="button" data-a="fEliminar">${ic('basura', 'p')} Eliminar</button>` : ''}
        <button class="btn prim" type="button" data-a="fGuardar">${ic('check', 'p')} Guardar</button>
      </div>
    </div>`;
  if ($('#capa').hidden || $('#capa').classList.contains('centro') || !$('#hoja .hoja-cuerpo')) abrirHoja(html);
  else $('#hoja').innerHTML = html;
}
function leerFormMov() {
  F.monto = Number(($('#f-monto')?.value || '').replace(/\D/g, '')) || 0;
  F.fecha = $('#f-fecha')?.value || F.fecha;
  F.nota = ($('#f-nota')?.value || '').trim();
}
async function guardarMov() {
  leerFormMov();
  const err = $('#f-error');
  if (!F.monto) { err.textContent = 'Escribe el monto.'; $('#f-monto').focus(); return; }
  if (!F.categoriaId) { err.textContent = 'Elige una categoría.'; return; }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(F.fecha)) { err.textContent = 'Elige una fecha válida.'; return; }
  const nuevo = !F.id;
  const m = { id: F.id || nuevoId(), tipo: F.tipo, monto: F.monto, fecha: F.fecha, categoriaId: F.categoriaId, nota: F.nota, creado: F.creado || Date.now() };
  if (F.deudaId) m.deudaId = F.deudaId;
  if (F.fijoId) m.fijoId = F.fijoId;
  try { await DB.poner('movimientos', m); } catch (e) { err.textContent = 'No se pudo guardar. Intenta de nuevo.'; return; }
  // Si es el gasto de un aporte, el aporte queda con el mismo monto y fecha.
  const deuda = m.deudaId && S.deudas.find(d => d.id === m.deudaId);
  if (deuda) {
    const d2 = { ...deuda, aportes: (deuda.aportes || []).map(a => (a.movId === m.id ? { ...a, monto: m.monto, fecha: m.fecha } : a)) };
    await DB.poner('deudas', d2);
    S.deudas = S.deudas.map(x => (x.id === d2.id ? d2 : x));
  }
  const i = S.movs.findIndex(x => x.id === m.id);
  if (i >= 0) S.movs[i] = m; else S.movs.push(m);
  ordenarMovs();
  if (nuevo && S.vista === 'inicio') S.mes = m.fecha.slice(0, 7);
  cerrarHoja();
  render();
  aviso(nuevo ? (m.tipo === 'gasto' ? 'Gasto guardado' : 'Ingreso guardado') : 'Cambios guardados');
}
async function eliminarMov() {
  const id = F.id;
  const m = S.movs.find(x => x.id === id);
  const deuda = m.deudaId && S.deudas.find(d => d.id === m.deudaId && (d.aportes || []).some(a => a.movId === m.id));
  const ok = await confirmar({ titulo: '¿Eliminar este movimiento?', texto: `${esc(catDe(m.categoriaId).nombre)} por ${pesos(m.monto)} del ${fechaCorta(m.fecha)}.${deuda ? ` También se quitará el aporte de «${esc(deuda.nombre)}».` : ''} Esta acción no se puede deshacer.`, boton: 'Eliminar', peligro: true });
  if (!ok) { abrirFormMov(m); return; }
  await DB.quitar('movimientos', id);
  if (deuda) {
    const d2 = { ...deuda, aportes: deuda.aportes.filter(a => a.movId !== m.id) };
    await DB.poner('deudas', d2);
    S.deudas = S.deudas.map(x => (x.id === d2.id ? d2 : x));
  }
  S.movs = S.movs.filter(x => x.id !== id);
  render();
  aviso('Movimiento eliminado');
}

/* ================= Formulario de categoría ================= */
let FC = null;
function abrirFormCat(c) {
  FC = c ? { ...c } : { id: null, tipo: S.ajTipo, nombre: '', icono: 'etiqueta', color: COLORES[0], presupuesto: 0 };
  pintarFormCat();
}
function pintarFormCat() {
  const html = `<div class="agarre"></div>
    <div class="hoja-cab"><h2>${FC.id ? 'Editar categoría' : 'Nueva categoría'}</h2>
      <button class="btn-icono" type="button" data-a="cerrar" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <div style="display:flex;align-items:center;gap:12px">${burbuja(FC, true)}
        <input id="c-nombre" class="entrada" type="text" maxlength="40" placeholder="Nombre de la categoría" value="${esc(FC.nombre)}" style="flex:1"></div>
      ${FC.id ? '' : `<div class="segmento">
        <button type="button" class="${FC.tipo === 'gasto' ? 'on' : ''}" data-a="cTipo" data-v="gasto">Es de gastos</button>
        <button type="button" class="${FC.tipo === 'ingreso' ? 'on' : ''}" data-a="cTipo" data-v="ingreso">Es de ingresos</button></div>`}
      ${FC.tipo === 'gasto' ? `<label class="campo"><span>Presupuesto mensual (opcional)</span>
        <input id="c-ppto" class="entrada" type="text" inputmode="numeric" placeholder="Sin presupuesto" data-in="monto" value="${FC.presupuesto ? '$' + miles(FC.presupuesto) : ''}"></label>` : ''}
      <div class="campo"><span>Ícono</span><div class="rejilla-ico">${ICONOS_CAT.map(n => `<button type="button" class="opc-ico ${FC.icono === n ? 'on' : ''}" data-a="cIcono" data-v="${n}" aria-label="${n}">${ic(n)}</button>`).join('')}</div></div>
      <div class="campo"><span>Color</span><div class="rejilla-color">${COLORES.map(col => `<button type="button" class="opc-color ${FC.color === col ? 'on' : ''}" style="background:${col}" data-a="cColor" data-v="${col}" aria-label="Color ${col}"></button>`).join('')}</div></div>
      <div class="error" id="c-error"></div>
      <div class="acciones">
        ${FC.id ? `<button class="btn peligro" type="button" data-a="cEliminar">${ic('basura', 'p')} Eliminar</button>` : ''}
        <button class="btn prim" type="button" data-a="cGuardar">${ic('check', 'p')} Guardar</button>
      </div>
    </div>`;
  if ($('#capa').hidden || $('#capa').classList.contains('centro') || !$('#hoja .hoja-cuerpo')) abrirHoja(html);
  else { const y = $('#hoja').scrollTop; $('#hoja').innerHTML = html; $('#hoja').scrollTop = y; }
}
function leerFormCat() {
  FC.nombre = ($('#c-nombre')?.value || '').trim();
  if ($('#c-ppto')) FC.presupuesto = Number($('#c-ppto').value.replace(/\D/g, '')) || 0;
}
async function guardarCat() {
  leerFormCat();
  const err = $('#c-error');
  if (!FC.nombre) { err.textContent = 'Escribe un nombre.'; return; }
  if (S.cats.some(c => c.id !== FC.id && c.tipo === FC.tipo && normal(c.nombre) === normal(FC.nombre))) { err.textContent = 'Ya existe una categoría con ese nombre.'; return; }
  const nueva = !FC.id;
  const c = { id: FC.id || nuevoId(), tipo: FC.tipo, nombre: FC.nombre, icono: FC.icono, color: FC.color, presupuesto: FC.tipo === 'gasto' ? FC.presupuesto : 0, orden: FC.orden ?? (Math.max(0, ...S.cats.map(x => x.orden ?? 0)) + 1) };
  await DB.poner('categorias', c);
  const i = S.cats.findIndex(x => x.id === c.id);
  if (i >= 0) S.cats[i] = c; else S.cats.push(c);
  S.ajTipo = c.tipo;
  cerrarHoja();
  render();
  aviso(nueva ? 'Categoría creada' : 'Categoría guardada');
}
async function eliminarCat() {
  const c = S.cats.find(x => x.id === FC.id);
  const otras = catsDe(c.tipo).filter(x => x.id !== c.id);
  if (!otras.length) { $('#c-error').textContent = 'Debe quedar al menos una categoría de ' + (c.tipo === 'gasto' ? 'gastos' : 'ingresos') + '.'; return; }
  const usados = S.movs.filter(m => m.categoriaId === c.id);
  if (!usados.length) {
    const ok = await confirmar({ titulo: `¿Eliminar «${esc(c.nombre)}»?`, texto: 'No tiene movimientos registrados.', boton: 'Eliminar', peligro: true });
    if (!ok) { abrirFormCat(c); return; }
    await DB.quitar('categorias', c.id);
    S.cats = S.cats.filter(x => x.id !== c.id);
    render();
    aviso('Categoría eliminada');
    return;
  }
  const destino = otras.find(x => /^otros/i.test(x.nombre)) || otras[otras.length - 1];
  abrirHoja(`<div class="dialogo"><h2>¿Eliminar «${esc(c.nombre)}»?</h2>
    <p>Tiene ${usados.length} ${usados.length === 1 ? 'movimiento' : 'movimientos'}. ¿A qué categoría los pasamos?</p>
    <select id="c-destino" class="entrada" style="margin-bottom:18px">${otras.map(o => `<option value="${o.id}" ${o.id === destino.id ? 'selected' : ''}>${esc(o.nombre)}</option>`).join('')}</select>
    <div class="acciones"><button class="btn sec" type="button" data-a="cCancelarEliminar">Cancelar</button>
    <button class="btn peligro lleno" type="button" data-a="cConfirmarEliminar">Eliminar</button></div></div>`, true);
}
async function confirmarEliminarCat() {
  const c = S.cats.find(x => x.id === FC.id);
  const destino = $('#c-destino').value;
  const cambiados = S.movs.filter(m => m.categoriaId === c.id).map(m => ({ ...m, categoriaId: destino }));
  await DB.poner('movimientos', cambiados);
  await DB.quitar('categorias', c.id);
  S.movs = S.movs.map(m => (m.categoriaId === c.id ? { ...m, categoriaId: destino } : m));
  S.cats = S.cats.filter(x => x.id !== c.id);
  if (S.f.cat === c.id) S.f.cat = '';
  cerrarHoja();
  render();
  aviso('Categoría eliminada');
}

/* ================= Copias, CSV y borrado ================= */
async function entregarArchivo(nombre, contenido, mime) {
  const blob = new Blob([contenido], { type: mime });
  const tactil = matchMedia('(pointer: coarse)').matches;
  if (tactil && navigator.canShare) {
    const archivo = new File([blob], nombre, { type: mime });
    if (navigator.canShare({ files: [archivo] })) {
      try { await navigator.share({ files: [archivo], title: nombre }); return true; } catch (e) { if (e.name === 'AbortError') return false; }
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = nombre;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  return true;
}
async function guardarCopia() {
  const datos = { app: 'mis-gastos', version: 3, fecha: new Date().toISOString(), categorias: S.cats, movimientos: S.movs, deudas: S.deudas, fijos: S.fijos, metas: S.metas, presupuestoGeneral: S.aj.presupuestoGeneral || 0 };
  const ok = await entregarArchivo(`mis-gastos-copia-${hoyISO()}.json`, JSON.stringify(datos), 'application/json');
  if (ok) { await guardarAjuste('ultimaCopia', Date.now()); render(); aviso('Copia lista'); }
}
async function exportarCSV() {
  if (!S.movs.length) { aviso('No hay movimientos para exportar'); return; }
  const celda = v => { const s = String(v ?? ''); return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const filas = [['Fecha', 'Tipo', 'Categoría', 'Monto', 'Nota']];
  S.movs.slice().reverse().forEach(m => filas.push([m.fecha, m.tipo === 'ingreso' ? 'Ingreso' : 'Gasto', catDe(m.categoriaId).nombre, m.tipo === 'ingreso' ? m.monto : -m.monto, m.nota]));
  const csv = '﻿' + filas.map(f => f.map(celda).join(';')).join('\r\n');
  const ok = await entregarArchivo(`mis-gastos-${hoyISO()}.csv`, csv, 'text/csv');
  if (ok) aviso('Archivo CSV listo');
}
function elegirArchivo() {
  const inp = document.createElement('input');
  inp.type = 'file';
  inp.accept = '.json,application/json';
  inp.style.display = 'none';
  document.body.appendChild(inp);
  inp.addEventListener('change', async () => {
    const archivo = inp.files[0];
    inp.remove();
    if (archivo) await restaurarDesde(archivo);
  });
  inp.click();
}
function limpiarCopia(d) {
  if (!d || d.app !== 'mis-gastos' || !Array.isArray(d.categorias) || !Array.isArray(d.movimientos)) return null;
  const cats = d.categorias.filter(c => c && typeof c.id === 'string' && (c.tipo === 'gasto' || c.tipo === 'ingreso') && typeof c.nombre === 'string').map(c => ({
    id: c.id, tipo: c.tipo, nombre: c.nombre.slice(0, 40), icono: IC[c.icono] ? c.icono : 'etiqueta',
    color: /^#[0-9a-f]{6}$/i.test(c.color) ? c.color : '#8a8a8a', presupuesto: Math.max(0, Math.round(Number(c.presupuesto) || 0)), orden: Number(c.orden) || 0,
  }));
  const movs = d.movimientos.filter(m => m && typeof m.id === 'string' && (m.tipo === 'gasto' || m.tipo === 'ingreso') && /^\d{4}-\d{2}-\d{2}$/.test(m.fecha) && Number(m.monto) > 0).map(m => ({
    id: m.id, tipo: m.tipo, monto: Math.round(Number(m.monto)), fecha: m.fecha, categoriaId: String(m.categoriaId || ''), nota: String(m.nota || '').slice(0, 120), creado: Number(m.creado) || 0,
    ...(typeof m.deudaId === 'string' && m.deudaId ? { deudaId: m.deudaId } : {}),
    ...(typeof m.fijoId === 'string' && m.fijoId ? { fijoId: m.fijoId } : {}),
  }));
  const fechaOk = f => /^\d{4}-\d{2}-\d{2}$/.test(f);
  const deudas = (Array.isArray(d.deudas) ? d.deudas : []).filter(x => x && typeof x.id === 'string' && typeof x.nombre === 'string' && Number(x.monto) > 0).map(x => ({
    id: x.id, nombre: x.nombre.slice(0, 50), monto: Math.round(Number(x.monto)), fecha: fechaOk(x.fecha) ? x.fecha : hoyISO(), nota: String(x.nota || '').slice(0, 120), creado: Number(x.creado) || 0,
    aportes: (Array.isArray(x.aportes) ? x.aportes : []).filter(a => a && typeof a.id === 'string' && Number(a.monto) > 0 && fechaOk(a.fecha)).map(a => ({
      id: a.id, monto: Math.round(Number(a.monto)), fecha: a.fecha, nota: String(a.nota || '').slice(0, 80), creado: Number(a.creado) || 0, movId: typeof a.movId === 'string' ? a.movId : '', ...(a.inicial === true ? { inicial: true } : {}),
    })),
  }));
  const fijos = (Array.isArray(d.fijos) ? d.fijos : []).filter(x => x && typeof x.id === 'string' && typeof x.nombre === 'string' && Number(x.monto) > 0).map(x => ({
    id: x.id, nombre: x.nombre.slice(0, 40), monto: Math.round(Number(x.monto)), dia: Math.min(31, Math.max(1, Math.round(Number(x.dia) || 1))),
    categoriaId: String(x.categoriaId || ''), omitidos: (Array.isArray(x.omitidos) ? x.omitidos : []).filter(o => /^\d{4}-\d{2}$/.test(o)), creado: Number(x.creado) || 0,
  }));
  const metas = (Array.isArray(d.metas) ? d.metas : []).filter(x => x && typeof x.id === 'string' && typeof x.nombre === 'string' && Number(x.objetivo) > 0).map(x => ({
    id: x.id, nombre: x.nombre.slice(0, 40), objetivo: Math.round(Number(x.objetivo)), fecha: fechaOk(x.fecha) ? x.fecha : '', creado: Number(x.creado) || 0,
    aportes: (Array.isArray(x.aportes) ? x.aportes : []).filter(a => a && typeof a.id === 'string' && Number(a.monto) > 0 && fechaOk(a.fecha)).map(a => ({
      id: a.id, tipo: a.tipo === 'retiro' ? 'retiro' : 'abono', monto: Math.round(Number(a.monto)), fecha: a.fecha, nota: String(a.nota || '').slice(0, 80), creado: Number(a.creado) || 0, ...(a.inicial === true ? { inicial: true } : {}),
    })),
  }));
  if (!cats.some(c => c.tipo === 'gasto') || !cats.some(c => c.tipo === 'ingreso')) return null;
  return { cats, movs, deudas, fijos, metas, fecha: d.fecha, presupuestoGeneral: Math.max(0, Math.round(Number(d.presupuestoGeneral) || 0)) };
}
async function restaurarDesde(archivo) {
  let datos;
  try { datos = limpiarCopia(JSON.parse(await archivo.text())); } catch { datos = null; }
  if (!datos) {
    await confirmar({ titulo: 'Archivo no válido', texto: 'Ese archivo no es una copia de Mis gastos. Elige el archivo .json que guardaste desde esta app.', boton: 'Entendido' });
    return;
  }
  const f = datos.fecha ? new Date(datos.fecha) : null;
  const ok = await confirmar({
    titulo: '¿Restaurar esta copia?',
    texto: `La copia${f && !isNaN(f) ? ' del ' + f.getDate() + ' de ' + MESES[f.getMonth()] + ' de ' + f.getFullYear() : ''} tiene ${datos.movs.length} movimientos y ${datos.deudas.length} deudas. Reemplazará lo que hay ahora en este teléfono (${S.movs.length} movimientos y ${S.deudas.length} deudas).`,
    boton: 'Restaurar',
    peligro: S.movs.length > 0,
  });
  if (!ok) return;
  await DB.reemplazarTodo(datos.cats, datos.movs, datos.deudas);
  S.cats = datos.cats; S.movs = datos.movs; S.deudas = datos.deudas; S.fijos = datos.fijos; S.metas = datos.metas;
  await guardarAjuste('presupuestoGeneral', datos.presupuestoGeneral);
  await guardarFijos();
  await guardarMetas();
  ordenarMovs();
  render();
  aviso('Copia restaurada');
}
async function borrarTodo() {
  abrirHoja(`<div class="dialogo"><h2>¿Borrar todos los datos?</h2>
    <p>Se eliminarán ${S.movs.length} movimientos, ${S.deudas.length} deudas, tus gastos fijos, tus metas y tus categorías de este teléfono. No se puede deshacer. Si quieres conservarlos, guarda antes una copia.</p>
    <label class="campo" style="margin-bottom:18px"><span>Para confirmar escribe BORRAR</span><input id="d-borrar" class="entrada" type="text" autocomplete="off" autocapitalize="characters" data-in="confirmaBorrar"></label>
    <div class="acciones"><button class="btn sec" type="button" data-a="cerrar">Cancelar</button>
    <button id="d-borrar-si" class="btn peligro lleno" type="button" data-a="borrarSi" disabled>Borrar todo</button></div></div>`, true);
}
async function borrarSi() {
  cerrarHoja();
  const cats = categoriasIniciales();
  await DB.reemplazarTodo(cats, [], []);
  S.cats = cats; S.movs = []; S.deudas = []; S.fijos = []; S.metas = [];
  await guardarAjuste('presupuestoGeneral', 0);
  await guardarFijos();
  await guardarMetas();
  render(true);
  aviso('Datos borrados');
}
function categoriasIniciales() {
  return CATS_INICIALES.map(([tipo, nombre, icono, color], i) => ({ id: 'c' + i + '-' + nuevoId(), tipo, nombre, icono, color, presupuesto: 0, orden: i }));
}

/* ================= Gráficas: globo informativo ================= */
function mostrarGlobo(zona) {
  const g = GRAF[zona.dataset.g];
  if (!g) return;
  const caja = zona.closest('.grafica');
  const i = Number(zona.dataset.i);
  caja.querySelectorAll('.zona.on').forEach(z => z.classList.remove('on'));
  if (!g.linea) zona.classList.add('on');
  const esc_ = caja.clientWidth / g.W;
  const globo = caja.querySelector('.globo');
  globo.innerHTML = g.tips[i];
  const ancho = globo.offsetWidth;
  let x = g.xs[i] * esc_;
  x = Math.max(ancho / 2, Math.min(caja.clientWidth - ancho / 2, x));
  globo.style.left = x + 'px';
  globo.style.top = Math.max(globo.offsetHeight, g.ys[i] * esc_ - 8) + 'px';
  globo.classList.add('on');
  const marca = caja.querySelector('.marca');
  if (marca) { marca.setAttribute('cx', r1(g.xs[i])); marca.setAttribute('cy', r1(g.ys[i])); marca.style.display = ''; }
}
function ocultarGlobos(excepto) {
  document.querySelectorAll('.grafica').forEach(c => {
    if (c === excepto) return;
    c.querySelector('.globo')?.classList.remove('on');
    c.querySelectorAll('.zona.on').forEach(z => z.classList.remove('on'));
    const m = c.querySelector('.marca'); if (m) m.style.display = 'none';
  });
}
document.addEventListener('pointerdown', e => {
  const z = e.target.closest?.('.zona');
  if (z) { ocultarGlobos(z.closest('.grafica')); mostrarGlobo(z); } else ocultarGlobos();
});
document.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  const z = e.target.closest?.('.zona');
  if (z) { ocultarGlobos(z.closest('.grafica')); mostrarGlobo(z); } else if (!e.target.closest?.('.grafica')) ocultarGlobos();
});

/* ================= Acciones ================= */
const ACC = {
  ir(el) { S.vista = el.dataset.v; S.ordenando = false; if (S.vista === 'movimientos') S.limite = 150; render(true); },
  pptoGeneral() { abrirPptoGeneral(); },
  recargar() { location.reload(); },
  ocultarSaldo() { guardarAjuste('ocultarSaldo', !S.aj.ocultarSaldo).then(() => render()); },
  irComp(el) { S.comp = el.dataset.v; if (S.vista !== 'compromisos') { S.vista = 'compromisos'; render(true); } else render(); },
  nuevoFijo() { abrirFormFijo(null); },
  verFijo(el) { if (el.dataset.id) abrirFijo(el.dataset.id); else cerrarHoja(); },
  editarFijo(el) { const f = S.fijos.find(x => x.id === el.dataset.id); if (f) abrirFormFijo(f); },
  ffCat(el) {
    FF.categoriaId = el.dataset.id;
    $('#hoja').querySelectorAll('.opc-cat').forEach(b => b.classList.toggle('on', b.dataset.id === FF.categoriaId));
    $('#f-error').textContent = '';
  },
  guardarFijo() { guardarFijo(); },
  eliminarFijo(el) { eliminarFijo(el.dataset.id); },
  pagarFijo(el) { abrirPagoFijo(el.dataset.id); },
  omitirFijo(el) { marcarFijo(el.dataset.id, true); },
  desmarcarFijo(el) { marcarFijo(el.dataset.id, false); },
  nuevaMeta() { abrirFormMeta(null); },
  verMeta(el) { if (el.dataset.id) abrirMeta(el.dataset.id); else cerrarHoja(); },
  editarMeta(el) { const m = S.metas.find(x => x.id === el.dataset.id); if (m) abrirFormMeta(m); },
  guardarMeta() { guardarMeta(); },
  eliminarMeta(el) { eliminarMeta(el.dataset.id); },
  abonoMeta(el) { abrirFormAbono(el.dataset.id, el.dataset.t, null); },
  editarAbono(el) { abrirFormAbono(el.dataset.id, null, el.dataset.ap); },
  tipoAbono(el) { leerFormAbono(); FAb.tipo = el.dataset.v; pintarFormAbono(); },
  guardarAbono() { guardarAbono(); },
  eliminarAbono() { eliminarAbono(); },
  nuevaDeuda() { abrirFormDeuda(null); },
  verDeuda(el) { abrirDeuda(el.dataset.id); },
  volverDeuda(el) { if (el.dataset.id) abrirDeuda(el.dataset.id); else cerrarHoja(); },
  editarDeuda(el) { const d = S.deudas.find(x => x.id === el.dataset.id); if (d) abrirFormDeuda(d); },
  guardarDeuda() { guardarDeuda(); },
  eliminarDeuda(el) { eliminarDeuda(el.dataset.id); },
  nuevoAporte(el) { abrirFormAporte(el.dataset.id, null); },
  editarAporte(el) { abrirFormAporte(el.dataset.id, el.dataset.ap); },
  aporteTodo(el) { $('#a-monto').value = '$' + miles(Number(el.dataset.v)); $('#f-error').textContent = ''; },
  guardarAporte() { guardarAporte(); },
  eliminarAporte() { eliminarAporte(); },
  pgGuardar() {
    const v = Number($('#pg-monto').value.replace(/\D/g, '')) || 0;
    if (!v) { $('#f-error').textContent = 'Escribe el monto del presupuesto.'; return; }
    guardarPptoGeneral(v);
  },
  pgQuitar() { guardarPptoGeneral(0); },
  ordenar() { S.ordenando = !S.ordenando; render(); },
  async moverCat(el) {
    const lista = catsDe(S.ajTipo);
    const i = lista.findIndex(c => c.id === el.dataset.id), j = i + Number(el.dataset.k);
    if (i < 0 || j < 0 || j >= lista.length) return;
    [lista[i], lista[j]] = [lista[j], lista[i]];
    const cambiadas = lista.map((c, k) => ({ ...c, orden: k }));
    await DB.poner('categorias', cambiadas);
    S.cats = S.cats.filter(c => c.tipo !== S.ajTipo).concat(cambiadas);
    render();
  },
  nuevoMov() { abrirFormMov(null); },
  editarMov(el) { const m = S.movs.find(x => x.id === el.dataset.id); if (m) abrirFormMov(m); },
  cerrar() { cerrarHoja(); },
  dlgSi() { responderDialogo(true); },
  dlgNo() { responderDialogo(false); },
  mesInicio(el) { S.mes = sumarMeses(S.mes, Number(el.dataset.k)); render(); },
  verMes() {
    S.f = { texto: '', tipo: 'todos', cat: '', desde: S.mes + '-01', hasta: finMes(S.mes) };
    S.verFiltros = true; S.vista = 'movimientos'; S.limite = 150; render(true);
  },
  ocultarInstalar() { guardarAjuste('ocultarInstalar', true).then(() => render()); },
  copia() { guardarCopia(); },
  restaurar() { elegirArchivo(); },
  csv() { exportarCSV(); },
  borrarTodo() { borrarTodo(); },
  borrarSi() { borrarSi(); },
  // Movimientos: filtros
  tipoF(el) { S.f.tipo = el.dataset.v; render(); },
  verFiltros() { S.verFiltros = !S.verFiltros; render(); },
  rango(el) {
    const mismo = S.f.desde === el.dataset.d && S.f.hasta === el.dataset.h;
    S.f.desde = mismo ? '' : el.dataset.d; S.f.hasta = mismo ? '' : el.dataset.h; render();
  },
  limpiarFiltros() { S.f.cat = ''; S.f.desde = ''; S.f.hasta = ''; render(); },
  masMovs() { S.limite += 150; $('#resultados').innerHTML = htmlResultados(); },
  // Estadísticas
  estModo(el) { S.est.modo = el.dataset.v; render(); },
  mesEst(el) { S.est.mes = sumarMeses(S.est.mes, Number(el.dataset.k)); render(); },
  anioEst(el) { S.est.anio += Number(el.dataset.k); render(); },
  estCat(el) { S.est.cat = el.dataset.v; render(); },
  verCat(el) {
    const p = periodoEst();
    S.f = { texto: '', tipo: S.est.cat, cat: el.dataset.id, desde: p.desde, hasta: p.hasta };
    S.verFiltros = true; S.vista = 'movimientos'; S.limite = 150; render(true);
  },
  // Formulario de movimiento
  fTipo(el) { leerFormMov(); if (F.tipo !== el.dataset.v) { F.tipo = el.dataset.v; F.categoriaId = ''; } pintarFormMov(); },
  fCat(el) {
    F.categoriaId = el.dataset.id;
    $('#hoja').querySelectorAll('.opc-cat').forEach(b => b.classList.toggle('on', b.dataset.id === F.categoriaId));
    $('#f-error').textContent = '';
  },
  fGuardar() { guardarMov(); },
  fEliminar() { eliminarMov(); },
  // Ajustes: categorías
  ajTipo(el) { S.ajTipo = el.dataset.v; render(); },
  nuevaCat() { abrirFormCat(null); },
  editarCat(el) { const c = S.cats.find(x => x.id === el.dataset.id); if (c) abrirFormCat(c); },
  cTipo(el) { leerFormCat(); FC.tipo = el.dataset.v; pintarFormCat(); },
  cIcono(el) { leerFormCat(); FC.icono = el.dataset.v; pintarFormCat(); },
  cColor(el) { leerFormCat(); FC.color = el.dataset.v; pintarFormCat(); },
  cGuardar() { guardarCat(); },
  cEliminar() { leerFormCat(); eliminarCat(); },
  cCancelarEliminar() { pintarFormCatDesdeDialogo(); },
  cConfirmarEliminar() { confirmarEliminarCat(); },
};
function pintarFormCatDesdeDialogo() {
  $('#capa').classList.remove('centro');
  $('#hoja').innerHTML = '';
  pintarFormCat();
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]');
  if (el && !el.disabled) { ACC[el.dataset.a]?.(el, e); return; }
  if (e.target.id === 'capa') cerrarHoja();
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.in === 'monto') {
    const d = t.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 12);
    t.value = d ? '$' + miles(Number(d)) : '';
    const err = $('#f-error'); if (err) err.textContent = '';
  } else if (t.dataset.in === 'buscar') {
    S.f.texto = t.value; S.limite = 150;
    $('#resultados').innerHTML = htmlResultados();
  } else if (t.dataset.in === 'confirmaBorrar') {
    $('#d-borrar-si').disabled = t.value.trim().toUpperCase() !== 'BORRAR';
  }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (!t.dataset.ch) return;
  S.f[t.dataset.ch] = t.value;
  render();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('#capa').hidden) cerrarHoja();
  if (e.key === 'Enter' && e.target.id === 'f-nota') { e.preventDefault(); guardarMov(); }
});

/* ================= Arranque ================= */
async function iniciar() {
  try {
    await DB.abrir();
    S.cats = await DB.todos('categorias');
    if (!S.cats.length) {
      S.cats = categoriasIniciales();
      await DB.poner('categorias', S.cats);
    }
    S.movs = await DB.todos('movimientos');
    S.deudas = await DB.todos('deudas');
    (await DB.todos('ajustes')).forEach(a => { S.aj[a.clave] = a.valor; });
    S.fijos = Array.isArray(S.aj.fijos) ? S.aj.fijos : [];
    S.metas = Array.isArray(S.aj.metas) ? S.aj.metas : [];
    ordenarMovs();
    render();
  } catch (e) {
    $('#vista').innerHTML = `<div class="tarjeta" style="margin-top:40px">${vacio('No se pudo abrir la base de datos', 'Si estás en modo privado de Safari, ábrela en una pestaña normal o desde el ícono instalado.', 'alerta')}</div>`;
    pintarBarra();
    return;
  }
  if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
  if ('serviceWorker' in navigator && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    const habiaVersion = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!habiaVersion || S.hayVersion) return;
      S.hayVersion = true;
      if ($('#capa').hidden) render();
    });
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}
iniciar();
