'use strict';
/* Mis gastos — registro personal de gastos e ingresos.
   Todo se guarda solo en este teléfono (IndexedDB). Sin servidores ni cuentas. */
const VERSION_APP = '6';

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
  billetera: '<path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V7z"/><path d="M4 7l11-3v3"/><path d="M16 13.5h.01"/>',
  banco: '<path d="M3 10 12 4l9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  flechas: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
  balanza: '<path d="M12 4v16M7 20h10M5 8h14"/><path d="m5 8-3 6a3 3 0 0 0 6 0L5 8zM19 8l-3 6a3 3 0 0 0 6 0l-3-6z"/>',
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
const cuantos = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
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
function sumarDias(f, k) { const [y, m, d] = f.split('-').map(Number); return isoDe(new Date(y, m - 1, d + k)); }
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
  f: { texto: '', tipo: 'todos', cat: '', desde: '', hasta: '', cuenta: '' },
  verFiltros: false,
  limite: 150,
  est: { modo: 'mes', mes: hoyISO().slice(0, 7), anio: new Date().getFullYear(), cat: 'gasto' },
  ajTipo: 'gasto',
  ordenando: false,
  deudas: [],
  fijos: [],
  metas: [],
  ingFijos: [],   // ingresos que llegan en fechas fijas (salario)
  prestamos: [],  // plata que te deben
  cuentas: [],    // efectivo, Nequi, banco, tarjetas de crédito
  transf: [],     // transferencias entre cuentas
  favs: [],       // favoritos: se registran con un toque
  comp: 'deudas',
  deudaVista: 'debo',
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
  const cu = S.cuentas.length > 1 ? cuentaDe(m.cuentaId) : null;
  const t2 = [conFecha ? fechaCorta(m.fecha) : '', m.nota, cu ? cu.nombre : ''].filter(Boolean).join(' · ') || (m.tipo === 'ingreso' ? 'Ingreso' : 'Gasto');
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
  const hp = S.mes === mesHoy() ? hastaPago() : null;
  const usarPago = hp && !hp.atrasados.length && hp.prox && hp.dias > 0;
  if (usarPago) {
    // Con ingresos fijos, lo libre se mide hasta el próximo pago (no por mes calendario).
    libreHtml = `<button class="libre" type="button" data-a="verPago"><div><div class="etq">Hasta tu próximo pago</div>
      <div class="nota-libre">${hp.libre > 0 ? `${hp.dias} ${hp.dias === 1 ? 'día' : 'días'} · unos ${cifra(hp.libre / hp.dias)} por día` : `${hp.dias} ${hp.dias === 1 ? 'día' : 'días'} · no alcanza para lo que vence`}</div></div>
      <b class="${!oculto && hp.libre < 0 ? 'neg' : ''}">${cifra(hp.libre)}</b>${ic('der', 'p')}</button>`;
  } else if (S.mes === mesHoy() && (S.fijos.length || S.metas.length || S.deudas.some(d => d.cuota && d.diaPago))) {
    const ql = quedaLibre();
    const partes = [];
    if (ql.pendiente) partes.push(oculto ? 'lo que tienes por pagar' : `${pesos(ql.pendiente)} por pagar este mes`);
    if (ql.metas > 0) partes.push(oculto ? 'lo guardado en metas' : `${pesos(ql.metas)} guardados en metas`);
    const nota = partes.length ? 'Después de ' + partes.join(' y ') : 'Ya pagaste todo lo del mes';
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

  if (S.mes === mesHoy()) {
    h += htmlSinAnotar();
    const antYm = sumarMeses(S.mes, -1);
    if (Number(hoyISO().slice(8)) <= 7 && S.aj.cierreVisto !== antYm) h += htmlCierre(antYm, cifra, true);
  } else if (S.mes < mesHoy()) h += htmlCierre(S.mes, cifra, false);

  if (S.mes === mesHoy()) {
    // Avisos del próximo pago (si llegó, si vence algo antes) o invitación a agregar el salario
    h += htmlPago(hp, cifra);
    h += htmlCuentas(cifra);
    // Gastos fijos y cuotas que faltan por pagar este mes
    const pend = pendientesMes(S.mes);
    if (pend.length) {
      h += `<section class="tarjeta"><h2>Por pagar este mes <button class="enlace" type="button" data-a="irComp" data-v="${pend.some(p => p.clase === 'fijo') ? 'fijos' : 'deudas'}">Ver compromisos</button></h2>
        ${pend.slice(0, 5).map(filaPendiente).join('')}
        ${pend.length > 5 ? `<p class="texto-ayuda" style="margin:8px 0 0">Y ${pend.length - 5} más en Compromisos.</p>` : ''}</section>`;
    }
    h += htmlPorCobrar();
    h += htmlRentaInicio(cifra);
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
    if (f.cuenta && m.cuentaId !== f.cuenta) return false;
    if (f.desde && m.fecha < f.desde) return false;
    if (f.hasta && m.fecha > f.hasta) return false;
    if (partes.length) {
      const texto = normal(`${m.nota} ${catDe(m.categoriaId).nombre} ${m.monto} ${miles(m.monto)}`);
      if (!partes.every(p => texto.includes(p))) return false;
    }
    return true;
  });
}
const hayFiltrosExtra = () => !!(S.f.cat || S.f.desde || S.f.hasta || S.f.cuenta);

function htmlResultados() {
  const lista = filtrar();
  if (!S.movs.length) return `<div class="tarjeta">${vacio('Aún no hay movimientos', 'Toca el botón + para registrar tu primer gasto o ingreso.')}</div>`;
  if (!lista.length) return `<div class="tarjeta">${vacio('No hay resultados', 'Prueba con otra palabra o quita los filtros.', 'buscar')}</div>`;
  const t = totales(lista);
  let resumen;
  if (S.f.tipo === 'gasto') resumen = `<span>${lista.length} ${lista.length === 1 ? 'gasto' : 'gastos'}</span><b>${pesos(t.gas)}</b>`;
  else if (S.f.tipo === 'ingreso') resumen = `<span>${lista.length} ${lista.length === 1 ? 'ingreso' : 'ingresos'}</span><b>${pesos(t.ing)}</b>`;
  else resumen = `<span>${cuantos(lista.length, 'movimiento', 'movimientos')} · saldo</span><b>${pesos(t.saldo)}</b>`;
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
      ${S.cuentas.length ? `<label class="campo"><span>Cuenta</span><select class="entrada" data-ch="cuenta">
        <option value="">Todas las cuentas</option>${cuentasOrden().map(c => `<option value="${c.id}" ${f.cuenta === c.id ? 'selected' : ''}>${esc(c.nombre)}</option>`).join('')}</select></label>` : ''}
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

/* ================= Versión 6: regla 50/30/20, favoritos, hormiga, proyección, renta y cierre ================= */
// Regla 50/30/20: cada categoría de gasto es necesidad, gusto o ahorro y deudas.
const GRUPOS = {
  necesidad: { nombre: 'Necesidades', corto: 'Necesidad', meta: 50, color: '#257de0' },
  gusto: { nombre: 'Gustos', corto: 'Gusto', meta: 30, color: '#f47230' },
  ahorro: { nombre: 'Ahorro y deudas', corto: 'Ahorro', meta: 20, color: '#008a17' },
};
const ICONOS_NECESIDAD = ['mercado', 'transporte', 'casa', 'servicios', 'celular', 'salud', 'educacion', 'familia', 'mascota', 'escudo'];
const grupoDe = c => (GRUPOS[c.grupo] ? c.grupo : c.icono === 'ahorro' || c.icono === 'tarjeta' ? 'ahorro' : ICONOS_NECESIDAD.includes(c.icono) ? 'necesidad' : 'gusto');
function regla(ms) {
  const t = totales(ms);
  const g = { necesidad: 0, gusto: 0, ahorro: 0 };
  ms.forEach(m => { if (m.tipo === 'gasto') g[m.deudaId ? 'ahorro' : grupoDe(catDe(m.categoriaId))] += m.monto; });
  const sobra = Math.max(0, t.ing - t.gas);
  g.ahorro += sobra;
  // Si gastaste más de lo que ganaste, los porcentajes se miden sobre lo gastado.
  return { g, sobra, base: Math.max(t.ing, t.gas), ing: t.ing, gas: t.gas };
}
function htmlRegla(ms) {
  const r = regla(ms);
  if (!r.gas || !r.base) return '';
  const pct = k => Math.round((r.g[k] / r.base) * 100);
  const filas = Object.entries(GRUPOS).map(([k, G]) => {
    const p = pct(k), bien = k === 'ahorro' ? p >= G.meta : p <= G.meta;
    return `<div class="regla-fila"><div class="fila"><span class="punto" style="background:${G.color}"></span><span class="nom">${G.nombre}</span>
        <span class="meta-r ${bien ? 'ok' : 'mal'}">${k === 'ahorro' ? 'mínimo' : 'máximo'} ${G.meta} %</span><b>${p} %</b></div>
      <div class="pista"><span style="width:${Math.min(100, p)}%;background:${G.color}"></span><i style="left:${G.meta}%"></i></div>
      <div class="det">${pesos(r.g[k])}${k === 'ahorro' && r.sobra ? (r.sobra === r.g.ahorro ? ' · lo que te sobró' : ` · incluye ${pesos(r.sobra)} que te sobró`) : ''}</div></div>`;
  }).join('');
  let consejo;
  if (r.gas > r.ing) consejo = r.ing ? `Gastaste ${pesos(r.gas - r.ing)} más de lo que ganaste, así que no quedó nada para ahorrar.` : 'No hay ingresos en este periodo: los porcentajes se miden sobre lo que gastaste.';
  else if (pct('gusto') > 30) consejo = `Si bajas los gustos al 30 %, te quedarían unos ${pesos(redondearMil(r.g.gusto - r.base * 0.3))} más para ahorrar.`;
  else if (pct('necesidad') > 50) consejo = 'Tus necesidades pesan más de la mitad. Revisa si puedes bajar vivienda, servicios o transporte.';
  else if (pct('ahorro') >= 20) consejo = 'Vas muy bien: cumples la regla.';
  else consejo = 'Vas cerca. Intenta guardar un poco más al recibir tu ingreso.';
  return `<section class="tarjeta"><h2>Regla 50/30/20 <button class="enlace" type="button" data-a="clasificar">Clasificar</button></h2>
    <p class="sub-tarjeta">De lo que ${r.gas > r.ing ? 'gastaste' : 'ganaste'}: la mitad para lo necesario, 30 % para gustos y 20 % para ahorrar o pagar deudas.</p>
    ${filas}<p class="texto-ayuda" style="margin:10px 0 0">${consejo}</p></section>`;
}
function abrirClasificar() {
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>Clasificar categorías</h2><button class="btn-icono" type="button" data-a="cerrar" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <p class="texto-ayuda" style="margin:0"><b>Necesidad:</b> lo que no puedes dejar de pagar. <b>Gusto:</b> lo que podrías recortar. <b>Ahorro:</b> lo que guardas. Los abonos a deudas siempre cuentan como ahorro y deudas.</p>
      ${catsDe('gasto').map(c => `<div class="clasif"><div class="fila">${burbuja(c)}<span>${esc(c.nombre)}</span></div>
        <div class="segmento tres">${Object.entries(GRUPOS).map(([k, G]) => `<button type="button" class="${grupoDe(c) === k ? 'on' : ''}" data-a="grupoCat" data-id="${c.id}" data-v="${k}">${G.corto}</button>`).join('')}</div></div>`).join('')}
      <div class="acciones"><button class="btn prim" type="button" data-a="cerrar">${ic('check', 'p')} Listo</button></div>
    </div>`);
}
async function cambiarGrupo(el) {
  const c = S.cats.find(x => x.id === el.dataset.id);
  if (!c || !GRUPOS[el.dataset.v]) return;
  c.grupo = el.dataset.v;
  await DB.poner('categorias', c);
  el.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el));
  render();
}

// Favoritos: gastos o ingresos que se repiten y se registran con un toque.
const guardarFavs = () => guardarAjuste('favoritos', S.favs);
const favsValidos = () => S.favs.filter(f => S.cats.some(c => c.id === f.categoriaId && c.tipo === f.tipo));
const nombreFav = f => f.nota || catDe(f.categoriaId).nombre;
function htmlFavsForm() {
  const lista = favsValidos();
  if (!lista.length) return '';
  return `<div class="campo"><span>Favoritos · un toque y queda guardado</span><div class="chips favs">${lista.map(f => {
    const c = catDe(f.categoriaId);
    return `<button class="chip" type="button" data-a="usarFav" data-id="${f.id}"><span class="mini-b" style="background:${c.color};color:${tintaSobre(c.color)}">${ic(c.icono, 'p')}</span>${esc(nombreFav(f))} <b>${f.tipo === 'ingreso' ? '+' : ''}${pesos(f.monto)}</b></button>`;
  }).join('')}</div></div>`;
}
async function usarFav(id) {
  const f = S.favs.find(x => x.id === id);
  if (!f) return;
  const fecha = /^\d{4}-\d{2}-\d{2}$/.test($('#f-fecha')?.value || '') ? $('#f-fecha').value : hoyISO();
  const c0 = cuentaDe(f.cuentaId);
  const cuenta = !S.cuentas.length ? '' : c0 && !(f.tipo === 'ingreso' && esCredito(c0)) ? c0.id : cuentaPorDefecto(f.tipo === 'ingreso');
  const m = { id: nuevoId(), tipo: f.tipo, monto: f.monto, fecha, categoriaId: f.categoriaId, nota: f.nota || '', creado: Date.now(), ...(cuenta ? { cuentaId: cuenta } : {}) };
  await DB.poner('movimientos', m);
  S.movs.push(m);
  ordenarMovs();
  if (S.vista === 'inicio') S.mes = m.fecha.slice(0, 7);
  cerrarHoja();
  render();
  aviso(`${nombreFav(f)} guardado`, async () => {
    await DB.quitar('movimientos', m.id);
    S.movs = S.movs.filter(x => x.id !== m.id);
    render();
    aviso('Listo, lo quité');
  });
}
async function agregarFav(m) {
  const igual = S.favs.find(f => f.tipo === m.tipo && f.monto === m.monto && f.categoriaId === m.categoriaId && (f.nota || '') === (m.nota || ''));
  if (igual) return false;
  S.favs.push({ id: nuevoId(), tipo: m.tipo, monto: m.monto, categoriaId: m.categoriaId, nota: m.nota || '', ...(m.cuentaId ? { cuentaId: m.cuentaId } : {}), creado: Date.now() });
  await guardarFavs();
  return true;
}
function htmlFavsAjustes() {
  const lista = favsValidos();
  return `<section class="tarjeta"><h2>Favoritos</h2>
    ${lista.length ? lista.map(f => `<div class="opcion">${burbuja(catDe(f.categoriaId))}
        <span class="txt"><div class="t1">${esc(nombreFav(f))}</div><div class="t2">${f.tipo === 'ingreso' ? 'Ingreso' : 'Gasto'} de ${pesos(f.monto)}${cuentaDe(f.cuentaId) ? ' · ' + esc(cuentaDe(f.cuentaId).nombre) : ''}</div></span>
        <button class="btn-icono" type="button" data-a="quitarFav" data-id="${f.id}" aria-label="Quitar ${esc(nombreFav(f))} de favoritos">${ic('basura')}</button></div>`).join('')
      : `<p class="texto-ayuda" style="margin:0">Para lo que pagas seguido (el almuerzo, el bus, la recarga): al registrarlo marca «Guardar también como favorito». La próxima vez, al tocar ${ic('mas', 'p')} lo registras con un solo toque.</p>`}
  </section>`;
}
async function quitarFav(id) {
  const f = S.favs.find(x => x.id === id);
  if (!f) return;
  const ok = await confirmar({ titulo: '¿Quitar este favorito?', texto: `«${esc(nombreFav(f))}» por ${pesos(f.monto)}. Los movimientos que ya registraste no cambian.`, boton: 'Quitar', peligro: true });
  if (!ok) return;
  S.favs = S.favs.filter(x => x.id !== id);
  await guardarFavs();
  render();
  aviso('Favorito quitado');
}

// Gastos hormiga: los gastos pequeños que se van sin notar.
const umbralHormiga = () => S.aj.umbralHormiga || 20000;
function htmlHormiga(ms, dias) {
  const u = umbralHormiga();
  const totalG = ms.filter(m => m.tipo === 'gasto').reduce((s, m) => s + m.monto, 0);
  const gs = ms.filter(m => m.tipo === 'gasto' && !m.fijoId && !m.deudaId && m.monto <= u);
  if (gs.length < 3 || !totalG) return '';
  const suma = gs.reduce((s, m) => s + m.monto, 0);
  const mapa = new Map();
  gs.forEach(m => { const x = mapa.get(m.categoriaId) || { c: catDe(m.categoriaId), v: 0, n: 0 }; x.v += m.monto; x.n++; mapa.set(m.categoriaId, x); });
  const top = [...mapa.values()].sort((a, b) => b.v - a.v).slice(0, 3);
  return `<section class="tarjeta"><h2>Gastos hormiga <button class="enlace" type="button" data-a="umbralHormiga">Cambiar límite</button></h2>
    <p class="hormiga-res">${gs.length} gastos pequeños (de ${pesos(u)} o menos) suman <b>${pesos(suma)}</b>, el ${Math.round((suma / totalG) * 100)} % de lo que gastaste.</p>
    ${top.map(x => `<div class="opcion">${burbuja(x.c)}<span class="txt"><div class="t1">${esc(x.c.nombre)}</div><div class="t2">${cuantos(x.n, 'vez', 'veces')}</div></span><span class="monto">${pesos(x.v)}</span></div>`).join('')}
    ${dias >= 7 ? `<p class="texto-ayuda" style="margin:10px 0 0">A este ritmo serían unos ${pesos(redondearMil((suma / dias) * 365))} en un año.</p>` : ''}
  </section>`;
}
function abrirUmbral() {
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>Gastos hormiga</h2><button class="btn-icono" type="button" data-a="cerrar" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <p class="texto-ayuda" style="margin:0">Cuentan como hormiga los gastos de este valor o menos (sin contar gastos fijos ni pagos de deudas).</p>
      <input id="hm-valor" class="entrada monto" type="text" inputmode="numeric" autocomplete="off" data-in="monto" value="$${miles(umbralHormiga())}" aria-label="Valor máximo de un gasto hormiga">
      <div class="error" id="f-error"></div>
      <div class="acciones"><button class="btn prim" type="button" data-a="guardarUmbral">${ic('check', 'p')} Guardar</button></div>
    </div>`);
}
async function guardarUmbral() {
  const v = Number(($('#hm-valor')?.value || '').replace(/\D/g, '')) || 0;
  if (v < 1000) { $('#f-error').textContent = 'Escribe un valor de al menos $1.000.'; return; }
  await guardarAjuste('umbralHormiga', v);
  cerrarHoja();
  render();
  aviso('Límite guardado');
}

// Cómo terminarías el mes si sigues gastando al mismo ritmo.
function proyeccionMes() {
  const ym = mesHoy(), hoy = hoyISO(), dia = Number(hoy.slice(8)), total = diasDelMes(ym);
  if (dia < 3 || dia >= total) return null;
  const ms = movsMes(ym).filter(m => m.fecha <= hoy);
  const t = totales(ms);
  const variable = ms.filter(m => m.tipo === 'gasto' && !m.fijoId && !m.deudaId).reduce((s, m) => s + m.monto, 0);
  if (!variable) return null;
  const diario = variable / dia;
  const pendiente = pendientesMes(ym, false).reduce((s, p) => s + p.monto, 0);
  const ingFalta = S.ingFijos.flatMap(f => pagosDe(f, sumarDias(hoy, 1), finMes(ym))).filter(p => !p.recibido).reduce((s, p) => s + p.f.monto, 0);
  const gasto = redondearMil(t.gas + diario * (total - dia) + pendiente);
  return { gasto, diario, pendiente, ingreso: t.ing + ingFalta, ingFalta, ppto: S.aj.presupuestoGeneral || 0 };
}
function htmlProyeccion() {
  const p = proyeccionMes();
  if (!p) return '';
  const nom = MESES[Number(mesHoy().slice(5)) - 1];
  const lineas = [];
  if (p.pendiente) lineas.push(`Incluye ${pesos(p.pendiente)} de gastos fijos y cuotas que te faltan.`);
  if (p.ppto) lineas.push(p.gasto > p.ppto ? `Te pasarías de tu presupuesto (${pesos(p.ppto)}) por unos <b class="neg">${pesos(p.gasto - p.ppto)}</b>.` : `Te quedarían unos ${pesos(p.ppto - p.gasto)} de tu presupuesto (${pesos(p.ppto)}).`);
  if (p.ingreso) {
    const r = p.ingreso - p.gasto;
    lineas.push(`Con ${p.ingFalta ? 'lo que ganaste y lo que esperas recibir' : 'lo que ganaste'} (${pesos(p.ingreso)}), ${r >= 0 ? `te quedarían unos <b>${pesos(r)}</b>` : `te faltarían unos <b class="neg">${pesos(-r)}</b>`}.`);
  }
  return `<section class="tarjeta"><h2>Cómo terminarías ${nom}</h2>
    <p class="hormiga-res">Si sigues gastando como vas (unos ${pesos(Math.round(p.diario / 100) * 100)} por día), terminarás el mes con unos <b>${pesos(p.gasto)}</b> en gastos.</p>
    ${lineas.map(l => `<p class="texto-ayuda" style="margin:6px 0 0">${l}</p>`).join('')}</section>`;
}

// Tope para declarar renta: 1.400 UVT en ingresos o en compras y consumos del año.
const UVT_2026 = 52374; // Resolución DIAN 000238 de 2025
const uvt = () => S.aj.uvt || UVT_2026;
const topeRenta = () => 1400 * uvt();
function htmlRenta(anio) {
  const t = totales(movsEntre(anio + '-01-01', anio + '-12-31'));
  const tope = topeRenta();
  const barra = (nombre, v) => {
    const p = Math.round((v / tope) * 100);
    return `<div class="regla-fila"><div class="fila"><span class="nom">${nombre}</span><b>${pesos(v)}</b></div>
      <div class="pista"><span class="${p >= 100 ? 'pasado' : p >= 80 ? 'medio' : ''}" style="width:${Math.min(100, p)}%"></span></div>
      <div class="det">${p >= 100 ? 'Pasaste el tope' : `${p} % del tope · faltan ${pesos(tope - v)}`}</div></div>`;
  };
  return `<section class="tarjeta"><h2>Declaración de renta ${anio + 1} <button class="enlace" type="button" data-a="uvt">UVT</button></h2>
    <p class="sub-tarjeta">Si en ${anio} tus ingresos o tus compras y consumos pasan de ${pesos(tope)} (1.400 UVT), tendrás que declarar en ${anio + 1}.</p>
    ${barra('Ingresos del año', t.ing)}${barra('Compras y gastos del año', t.gas)}
    <p class="texto-ayuda" style="margin:10px 0 0">También obliga tener un patrimonio de más de 4.500 UVT, o consignaciones o consumos con tarjeta por más de 1.400 UVT. Es una guía: confírmalo con un contador o en la DIAN.</p></section>`;
}
function htmlRentaInicio(cifra) {
  const anio = Number(hoyISO().slice(0, 4));
  const t = totales(movsEntre(anio + '-01-01', anio + '-12-31'));
  const tope = topeRenta(), v = Math.max(t.ing, t.gas);
  if (v < tope * 0.8) return '';
  const que = t.ing >= t.gas ? 'en ingresos' : 'en compras y gastos';
  return `<div class="caja-aviso suelta ${v >= tope ? 'mal' : ''}">${ic('recibo')}<div style="flex:1"><b>${v >= tope ? 'Tendrás que declarar renta' : 'Te acercas al tope de renta'}</b>
    Este año llevas ${cifra(v)} ${que}, el ${Math.round((v / tope) * 100)} % del tope para declarar (${cifra(tope)}).
    <div class="botones"><button class="enlace" type="button" data-a="verRenta">Ver detalle</button></div></div></div>`;
}
function abrirUVT() {
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>Valor de la UVT</h2><button class="btn-icono" type="button" data-a="cerrar" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <p class="texto-ayuda" style="margin:0">La DIAN cambia la UVT cada año (en 2026 vale ${pesos(UVT_2026)}). El tope para declarar renta es 1.400 UVT. Cuando salga el valor nuevo, escríbelo aquí.</p>
      <input id="uvt-valor" class="entrada monto" type="text" inputmode="numeric" autocomplete="off" data-in="monto" value="$${miles(uvt())}" aria-label="Valor de la UVT">
      <p class="texto-ayuda" id="uvt-tope" style="margin:0">Tope: ${pesos(topeRenta())}</p>
      <div class="error" id="f-error"></div>
      <div class="acciones"><button class="btn prim" type="button" data-a="guardarUVT">${ic('check', 'p')} Guardar</button></div>
    </div>`);
}
async function guardarUVT() {
  const v = Number(($('#uvt-valor')?.value || '').replace(/\D/g, '')) || 0;
  if (v < 10000 || v > 1000000) { $('#f-error').textContent = 'Escribe un valor válido (por ejemplo $52.374).'; return; }
  await guardarAjuste('uvt', v);
  cerrarHoja();
  render();
  aviso('UVT guardada');
}

// Resumen del mes: aparece en Inicio la primera semana del mes siguiente y al ver un mes pasado.
function htmlCierre(ym, cifra, conCerrar) {
  const ms = movsMes(ym);
  if (!ms.length) return '';
  const t = totales(ms), nom = MESES[Number(ym.slice(5)) - 1];
  const antYm = sumarMeses(ym, -1), ant = totales(movsMes(antYm));
  const filas = [];
  filas.push(['Ganaste', cifra(t.ing)], ['Gastaste', cifra(t.gas)]);
  if (t.ing && t.saldo >= 0) filas.push(['Te quedó', `${cifra(t.saldo)} (${Math.round((t.saldo / t.ing) * 100)} %)`, 'ok']);
  else if (t.saldo < 0) filas.push(['Gastaste de más', cifra(-t.saldo), 'vencido']);
  const mp = new Map();
  ms.filter(m => m.tipo === 'gasto').forEach(m => mp.set(m.categoriaId, (mp.get(m.categoriaId) || 0) + m.monto));
  const top = [...mp.entries()].sort((a, b) => b[1] - a[1])[0];
  if (top) filas.push(['Donde más gastaste', `${esc(catDe(top[0]).nombre)} · ${cifra(top[1])}`]);
  if (ant.gas && t.gas) {
    const d = Math.round(((t.gas - ant.gas) / ant.gas) * 100);
    filas.push([`Frente a ${MESES[Number(antYm.slice(5)) - 1]}`, d === 0 ? 'Gastaste igual' : `${Math.abs(d)} % ${d > 0 ? 'más' : 'menos'} en gastos`, d > 0 ? 'vencido' : 'ok']);
  }
  const ppto = S.aj.presupuestoGeneral || 0;
  if (ppto) filas.push(['Presupuesto', t.gas <= ppto ? 'Lo cumpliste' : `Te pasaste por ${cifra(t.gas - ppto)}`, t.gas <= ppto ? 'ok' : 'vencido']);
  return `<section class="tarjeta"><h2>${conCerrar ? 'Así te fue en ' + nom : 'Resumen de ' + nom}</h2>
    <div class="datos-caja">${filas.map(([a, b, c]) => `<div class="fila-dato"><span>${a}</span><b class="${c || ''}">${b}</b></div>`).join('')}</div>
    <div class="botones" style="margin-top:12px"><button class="btn sec chico" type="button" data-a="verCierre" data-v="${ym}">${ic('grafica', 'p')} Ver estadísticas</button>
    ${conCerrar ? `<button class="enlace" type="button" data-a="cerrarCierre" data-v="${ym}">Listo</button>` : ''}</div></section>`;
}

// Aviso suave cuando llevas dos días o más sin anotar nada.
function htmlSinAnotar() {
  if (S.movs.length < 5) return '';
  const hoy = hoyISO();
  let ult = S.aj.sinGastosHasta || '';
  for (const m of S.movs) {
    if (m.fecha <= hoy && m.fecha > ult) ult = m.fecha;
    if (m.creado > 1e12) { const f = isoDe(new Date(m.creado)); if (f > ult) ult = f; }
  }
  for (const t of S.transf) if (t.creado > 1e12) { const f = isoDe(new Date(t.creado)); if (f > ult) ult = f; }
  const dias = ult ? diasEntre(ult, hoy) : 0;
  if (dias < 2) return '';
  return `<section class="tarjeta invita">${ic('lapiz')}<div style="flex:1"><b>Llevas ${dias} días sin anotar</b>
    ¿Gastaste algo? Anótalo ahora que lo recuerdas.
    <div class="botones"><button class="btn prim chico" type="button" data-a="nuevoMov">${ic('mas', 'p')} Anotar</button>
    <button class="enlace" type="button" data-a="sinGastos">No he gastado nada</button></div></div></section>`;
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
  if (e.modo === 'mes' && e.mes === mesHoy()) h += htmlProyeccion();
  if (e.modo === 'anio') h += htmlRenta(e.anio);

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
  const hoyS = hoyISO();
  const diasPer = e.modo === 'mes' ? (e.mes === hoyS.slice(0, 7) ? Number(hoyS.slice(8)) : diasDelMes(e.mes))
    : e.modo === 'anio' ? (String(e.anio) === hoyS.slice(0, 4) ? diasEntre(e.anio + '-01-01', hoyS) + 1 : 365)
    : ms.length ? diasEntre(ms[ms.length - 1].fecha, hoyS) + 1 : 1;
  h += htmlRegla(ms);
  h += htmlHormiga(ms, diasPer);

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
function textoFecha(fecha) {
  const d = diasEntre(hoyISO(), fecha);
  if (d === 0) return 'Vence hoy';
  if (d === 1) return 'Vence mañana';
  if (d > 1) return `Vence en ${d} días (${fechaCorta(fecha)})`;
  return `Venció hace ${-d} ${d === -1 ? 'día' : 'días'}`;
}
const textoVence = (f, ym) => (ym !== mesHoy() ? 'Día ' + f.dia : textoFecha(venceEn(f, ym)));
const enDias = n => (n === 0 ? 'hoy' : n === 1 ? 'mañana' : `en ${n} días`);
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
// Lo que falta por pagar en un mes: gastos fijos y cuotas de deudas.
function pendientesMes(ym, conTarjetas = true) {
  const items = fijosPendientes(ym).map(f => ({ clase: 'fijo', id: f.id, nombre: f.nombre, monto: f.monto, fecha: venceEn(f, ym), burbuja: burbuja(catDe(f.categoriaId)), ver: 'verFijo', pagar: 'pagarFijo' }));
  for (const d of S.deudas) {
    const monto = cuotaPendiente(d, ym);
    if (monto > 0) items.push({ clase: 'deuda', id: d.id, nombre: d.nombre, detalle: 'Cuota', monto, fecha: venceEn({ dia: d.diaPago }, ym), burbuja: BURBUJA_DEUDA(), ver: 'verDeuda', pagar: 'pagarCuota' });
  }
  if (conTarjetas) items.push(...pagosTarjeta(ym));
  return items.sort((a, b) => a.fecha.localeCompare(b.fecha) || a.nombre.localeCompare(b.nombre, 'es'));
}
// Lo que queda libre este mes: saldo menos lo que falta por pagar y menos lo guardado en metas.
function quedaLibre() {
  const ym = mesHoy();
  const t = totales(movsMes(ym));
  const pendiente = pendientesMes(ym, false).reduce((s, p) => s + p.monto, 0);
  const metas = S.metas.reduce((s, m) => s + guardadoEnMes(m, ym), 0);
  return { libre: t.saldo - pendiente - metas, pendiente, metas };
}
const guardarFijos = () => guardarAjuste('fijos', S.fijos);
const guardarMetas = () => guardarAjuste('metas', S.metas);
const guardarIngFijos = () => guardarAjuste('ingresosFijos', S.ingFijos);
const guardarPrestamos = () => guardarAjuste('prestamos', S.prestamos);

function vCompromisos() {
  const sec = S.comp;
  const sub = { fijos: 'Lo que pagas y recibes cada mes', deudas: 'Lo que debes y lo que te deben', metas: 'Lo que estás ahorrando' }[sec];
  const h = `<header class="cabecera"><div><h1>Compromisos</h1><div class="sub">${sub}</div></div></header>
    <div class="segmento tres" style="margin-bottom:14px">${[['fijos', 'Fijos'], ['deudas', 'Deudas'], ['metas', 'Metas']].map(([v, t]) =>
      `<button type="button" class="${sec === v ? 'on' : ''}" data-a="irComp" data-v="${v}">${t}</button>`).join('')}</div>`;
  if (sec === 'fijos') return h + htmlFijos() + htmlIngFijos();
  if (sec === 'metas') return h + htmlMetas();
  return h + `<div class="chips">
      <button class="chip ${S.deudaVista === 'debo' ? 'on' : ''}" type="button" data-a="deudaVista" data-v="debo">Yo debo</button>
      <button class="chip ${S.deudaVista === 'meDeben' ? 'on' : ''}" type="button" data-a="deudaVista" data-v="meDeben">Me deben</button></div>`
    + (S.deudaVista === 'meDeben' ? htmlMeDeben() : htmlDeudas());
}

/* ----- Por pagar (Inicio) ----- */
function filaPendiente(p) {
  const vencido = p.fecha < hoyISO();
  return `<div class="pendiente">
    <button class="pend-info" type="button" data-a="${p.ver}" data-id="${p.id}">${p.burbuja}
      <span class="txt"><div class="t1">${esc(p.nombre)}</div><div class="t2 ${vencido ? 'vencido' : ''}">${vencido ? ic('alerta', 'p') + ' ' : ''}${p.detalle ? p.detalle + ' · ' : ''}${textoFecha(p.fecha)} · ${pesos(p.monto)}</div></span></button>
    <button class="btn sec chico" type="button" data-a="${p.pagar}" data-id="${p.id}">Pagado</button>
  </div>`;
}

/* ----- Ingresos fijos y «hasta tu próximo pago» ----- */
// Cada ingreso fijo llega uno o dos días al mes. Un pago cuenta como recibido si hay un ingreso ligado a él
// (campo fijoId) o un ingreso de la misma categoría por al menos la mitad del valor cerca de esa fecha.
function fechasPago(f, desde, hasta) {
  const out = new Set();
  for (let ym = desde.slice(0, 7); ym <= hasta.slice(0, 7); ym = sumarMeses(ym, 1)) {
    for (const d of f.dias) { const x = ym + '-' + dos(Math.min(d, diasDelMes(ym))); if (x >= desde && x <= hasta) out.add(x); }
  }
  return [...out].sort();
}
function pagosDe(f, desde, hasta) {
  const todas = fechasPago(f, sumarDias(desde, -45), sumarDias(hasta, 45));
  const creado = f.creado ? isoDe(new Date(f.creado)) : '';
  const res = [];
  todas.forEach((fecha, i) => {
    if (fecha < desde || fecha > hasta) return;
    // Ventana del pago: desde la mitad del camino con el pago anterior hasta la mitad con el siguiente.
    const ini = i > 0 ? sumarDias(todas[i - 1], Math.floor(diasEntre(todas[i - 1], fecha) / 2) + 1) : sumarDias(fecha, -15);
    const fin = i < todas.length - 1 ? sumarDias(fecha, Math.floor(diasEntre(fecha, todas[i + 1]) / 2)) : sumarDias(fecha, 15);
    const mov = S.movs.find(m => m.tipo === 'ingreso' && m.fecha >= ini && m.fecha <= fin && m.fijoId === f.id)
      || S.movs.find(m => m.tipo === 'ingreso' && m.fecha >= ini && m.fecha <= fin && !m.fijoId && m.categoriaId === f.categoriaId && m.monto >= f.monto * 0.5);
    const marcado = (f.omitidos || []).includes(fecha);
    res.push({ f, fecha, ini, fin, mov: mov || null, marcado, recibido: !!mov || marcado || fecha < creado });
  });
  return res;
}
const fechaEfectiva = p => (p.mov && p.mov.fecha < p.fecha ? p.mov.fecha : p.fecha);
function estadoIngFijo(f) {
  const hoy = hoyISO();
  const pagos = pagosDe(f, sumarDias(hoy, -31), sumarDias(hoy, 70));
  return {
    atrasado: pagos.find(p => !p.recibido && p.fecha < hoy) || null,
    prox: pagos.find(p => !p.recibido && p.fecha >= hoy) || null,
    ultimo: pagos.filter(p => p.mov && fechaEfectiva(p) <= hoy).pop() || null,
  };
}
// Cuánto tienes para gastar hasta el próximo pago: lo que te queda de lo recibido desde el último pago,
// menos lo que vence antes de que llegue el siguiente.
function hastaPago() {
  if (!S.ingFijos.length) return null;
  const hoy = hoyISO();
  const pagos = S.ingFijos.flatMap(f => pagosDe(f, sumarDias(hoy, -31), sumarDias(hoy, 70))).sort((a, b) => a.fecha.localeCompare(b.fecha));
  const atrasados = pagos.filter(p => !p.recibido && p.fecha < hoy);
  const prox = pagos.find(p => !p.recibido && p.fecha >= hoy) || null;
  const recibidos = pagos.filter(p => p.recibido && fechaEfectiva(p) <= hoy);
  const inicio = recibidos.length ? recibidos.reduce((f, p) => (fechaEfectiva(p) > f ? fechaEfectiva(p) : f), '') : mesHoy() + '-01';
  const limite = prox ? sumarDias(prox.fecha, -1) : hoy;
  const oblig = [];
  // Con cuentas se parte de la plata que hay en ellas; sin cuentas, de lo recibido desde el último pago.
  const conCuentas = cuentasParaGastar().length > 0;
  for (let ym = mesHoy(); ym + '-01' <= limite; ym = sumarMeses(ym, 1)) oblig.push(...pendientesMes(ym, conCuentas).filter(p => p.fecha <= limite));
  const t = totales(movsEntre(inicio, hoy));
  const metas = S.metas.reduce((s, m) => s + (m.aportes || []).filter(a => !a.inicial && a.fecha >= inicio && a.fecha <= hoy).reduce((x, a) => x + (a.tipo === 'retiro' ? -a.monto : a.monto), 0), 0);
  const base = conCuentas ? disponible() : t.ing - t.gas - metas;
  const totalOblig = oblig.reduce((s, p) => s + p.monto, 0);
  return { prox, atrasados, inicio, base, metas, conCuentas, oblig, totalOblig, libre: base - totalOblig, dias: prox ? diasEntre(hoy, prox.fecha) : 0 };
}
// Debajo de la tarjeta de saldo: invitación a agregar el salario, «¿ya te llegó?», «hoy te pagan»
// y la lista de lo que vence antes del próximo pago.
function htmlPago(hp, cifra) {
  if (!hp) {
    if (S.ingFijos.length || S.aj.ocultarInvitPago || !S.movs.length || S.mes !== mesHoy()) return '';
    return `<section class="tarjeta invita">${ic('calendario')}<div style="flex:1"><b>¿Te pagan en fechas fijas?</b>
      Agrega tu salario o lo que recibes cada mes y te diremos cuánto puedes gastar por día hasta tu próximo pago.
      <div class="botones"><button class="btn prim chico" type="button" data-a="nuevoIngFijo">${ic('mas', 'p')} Agregar ingreso fijo</button>
      <button class="enlace" type="button" data-a="ocultarInvitPago">Ahora no</button></div></div></section>`;
  }
  if (hp.atrasados.length) {
    return hp.atrasados.slice(0, 2).map(p => `<div class="caja-aviso suelta">${ic('info')}<div style="flex:1"><b>¿Ya te llegó «${esc(p.f.nombre)}» del ${fechaCorta(p.fecha)}?</b>Regístralo y te diremos cuánto puedes gastar por día hasta tu próximo pago.
      <div class="botones"><button class="btn prim chico" type="button" data-a="cobrarIngFijo" data-id="${p.f.id}">Sí, registrarlo</button>
      <button class="btn sec chico" type="button" data-a="marcarPago" data-id="${p.f.id}" data-f="${p.fecha}">Ya está registrado</button></div></div></div>`).join('');
  }
  if (!hp.prox) return '';
  if (hp.dias === 0) {
    return `<div class="caja-aviso suelta">${ic('calendario')}<div style="flex:1"><b>Hoy esperas «${esc(hp.prox.f.nombre)}» por ${cifra(hp.prox.f.monto)}</b>Cuando llegue, regístralo y te diremos cuánto puedes gastar por día.
      <div class="botones"><button class="btn prim chico" type="button" data-a="cobrarIngFijo" data-id="${hp.prox.f.id}">${ic('check', 'p')} Ya llegó, registrarlo</button></div></div></div>`;
  }
  if (!hp.oblig.length) return '';
  const falta = hp.libre < 0;
  return `<div class="caja-aviso suelta ${falta ? 'mal' : ''}">${ic('alerta')}<div style="flex:1">
    <b>${falta ? `Te faltan ${cifra(-hp.libre)} para cubrir lo que vence antes de tu pago del ${fechaCorta(hp.prox.fecha)}` : `Esto vence antes de tu pago del ${fechaCorta(hp.prox.fecha)}`}</b>
    ${hp.oblig.slice(0, 4).map(o => `<div class="linea-oblig"><span>${esc(o.nombre)} · ${o.fecha < hoyISO() ? 'vencido' : fechaCorta(o.fecha)}</span><b>${cifra(o.monto)}</b></div>`).join('')}
    ${hp.oblig.length > 4 ? `<div class="linea-oblig"><span>Y ${hp.oblig.length - 4} más</span></div>` : ''}
    ${falta ? '' : '<div class="linea-oblig"><span>Ya está descontado de lo que tienes para gastar.</span></div>'}</div></div>`;
}
// Hoja con el detalle de cómo se calcula «hasta tu próximo pago».
function abrirDetallePago() {
  const hp = hastaPago();
  if (!hp || !hp.prox) return;
  const oculto = !!S.aj.ocultarSaldo, cifra = n => (oculto ? '$ •••••' : pesos(n));
  const t = totales(movsEntre(hp.inicio, hoyISO()));
  const fila = (txt, n, signo) => `<div class="fila-dato"><span>${txt}</span><b>${signo}${cifra(n)}</b></div>`;
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>Hasta tu próximo pago</h2>
      <button class="btn-icono" type="button" data-a="cerrar" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <div class="saldo"><div class="etq">Tienes para gastar</div><div class="cifra ${!oculto && hp.libre < 0 ? 'neg' : ''}" style="margin-bottom:4px">${cifra(hp.libre)}</div>
        <div class="estado-deuda">${hp.libre > 0 ? `Unos ${cifra(hp.libre / hp.dias)} por día durante ${hp.dias} ${hp.dias === 1 ? 'día' : 'días'}` : 'No alcanza para lo que vence antes del pago'}</div></div>
      <p class="texto-ayuda" style="margin:0">Próximo pago: «${esc(hp.prox.f.nombre)}», el ${fechaLarga(hp.prox.fecha).toLowerCase()} (${enDias(hp.dias)}).</p>
      <div class="datos-caja">
        ${hp.conCuentas ? cuentasParaGastar().map(c => fila('En ' + esc(c.nombre), saldoCuenta(c), '')).join('') : `
        ${fila('Recibiste desde el ' + fechaCorta(hp.inicio), t.ing, '+')}
        ${fila('Gastaste desde entonces', t.gas, '-')}
        ${hp.metas ? fila('Guardaste en metas', hp.metas, hp.metas > 0 ? '-' : '+') : ''}`}
        ${hp.oblig.map(o => fila(esc(o.nombre) + ' · ' + (o.fecha < hoyISO() ? 'vencido' : fechaCorta(o.fecha)), o.monto, '-')).join('')}
        <div class="fila-dato"><span><b style="color:var(--tinta)">Te queda</b></span><b>${cifra(hp.libre)}</b></div>
      </div>
      <p class="texto-ayuda" style="margin:0">${hp.conCuentas ? 'Cuenta la plata que tienes en tus cuentas (sin tarjetas ni cuentas de ahorro), menos lo que vence antes del próximo pago.' : 'Cuenta lo que te queda del último pago, menos lo que vence antes del siguiente.'} Así ves cuánto puedes gastar cada día sin quedarte corto.</p>
      <button class="btn sec ancho" type="button" data-a="irIngresos">${ic('calendario', 'p')} Ver mis ingresos fijos</button>
    </div>`);
}
function filaIngFijo(f) {
  const e = estadoIngFijo(f);
  const dias = f.dias.length > 1 ? `Días ${f.dias.join(' y ')}` : `Día ${f.dias[0]}`;
  let t2, clase = '';
  if (e.atrasado) { t2 = `${ic('alerta', 'p')} Esperabas el pago del ${fechaCorta(e.atrasado.fecha)}`; clase = 'vencido'; }
  else if (e.prox) t2 = `${dias} · llega ${diasEntre(hoyISO(), e.prox.fecha) <= 1 ? enDias(diasEntre(hoyISO(), e.prox.fecha)) : 'el ' + fechaCorta(e.prox.fecha)}`;
  else t2 = dias;
  return `<button class="opcion" type="button" data-a="verIngFijo" data-id="${f.id}">${burbuja(catDe(f.categoriaId))}
    <span class="txt"><div class="t1">${esc(f.nombre)}</div><div class="t2 ${clase}">${t2}</div></span>
    <span class="monto ing">+${pesos(f.monto)}</span></button>`;
}
function htmlIngFijos() {
  const boton = `<button class="btn sec ancho" type="button" data-a="nuevoIngFijo" style="margin-top:10px">${ic('mas', 'p')} Nuevo ingreso fijo</button>`;
  if (!S.ingFijos.length) {
    return `<section class="tarjeta"><h2>Ingresos fijos</h2>
      <p class="texto-ayuda">Agrega tu salario o lo que recibes en fechas fijas. En Inicio verás cuánto puedes gastar por día hasta tu próximo pago.</p>${boton}</section>`;
  }
  const total = S.ingFijos.reduce((s, f) => s + f.monto * f.dias.length, 0);
  const lista = S.ingFijos.slice().sort((a, b) => a.dias[0] - b.dias[0] || a.nombre.localeCompare(b.nombre, 'es'));
  return `<section class="tarjeta"><h2>Ingresos fijos <span class="nota">${pesos(total)} al mes</span></h2>${lista.map(filaIngFijo).join('')}${boton}</section>`;
}
function abrirIngFijo(id) {
  const f = S.ingFijos.find(x => x.id === id);
  if (!f) { cerrarHoja(); return; }
  const c = catDe(f.categoriaId), e = estadoIngFijo(f), hoy = hoyISO();
  const objetivo = e.atrasado || (e.prox && diasEntre(hoy, e.prox.fecha) <= 3 ? e.prox : null);
  const recibidos = [...new Set(pagosDe(f, sumarDias(hoy, -150), sumarDias(hoy, 31)).filter(p => p.mov).map(p => p.mov))].sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 6);
  const marcados = pagosDe(f, sumarDias(hoy, -31), sumarDias(hoy, 31)).filter(p => p.marcado && !p.mov);
  const dias = f.dias.length > 1 ? `los días ${f.dias.join(' y ')}` : `el día ${f.dias[0]}`;
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>${esc(f.nombre)}</h2>
      <button class="btn-icono" type="button" data-a="cerrar" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <div style="display:flex;gap:12px;align-items:center">${burbuja(c, true)}
        <div><div class="t-grande">${pesos(f.monto)}</div><div class="texto-ayuda" style="margin:0">Cada mes, ${dias} · ${esc(c.nombre)}</div></div></div>
      ${e.atrasado ? `<p class="estado-deuda vencido" style="margin:0">${ic('alerta', 'p')} Esperabas el pago del ${fechaCorta(e.atrasado.fecha)} y aún no está registrado.</p>`
        : e.prox ? `<p class="estado-deuda" style="margin:0">Próximo pago: ${fechaLarga(e.prox.fecha).toLowerCase()} (${enDias(diasEntre(hoy, e.prox.fecha))})</p>` : ''}
      ${objetivo ? `<button class="btn prim ancho" type="button" data-a="cobrarIngFijo" data-id="${f.id}">${ic('check', 'p')} Registrar que llegó</button>
        <button class="enlace" type="button" data-a="marcarPago" data-id="${f.id}" data-f="${objetivo.fecha}" style="display:block;margin:-8px auto 0">Ya lo había registrado (marcar el del ${fechaCorta(objetivo.fecha)})</button>` : ''}
      ${marcados.map(p => `<p class="estado-deuda" style="margin:0">${ic('check', 'p')} El pago del ${fechaCorta(p.fecha)} está marcado como recibido <button class="enlace" type="button" data-a="desmarcarPago" data-id="${f.id}" data-f="${p.fecha}">Desmarcar</button></p>`).join('')}
      <div class="campo"><span>Últimos pagos recibidos</span>
        ${recibidos.length ? `<ul class="lista">${recibidos.map(m => filaMov(m, true)).join('')}</ul>` : '<p class="texto-ayuda" style="margin:0">Aún no hay pagos registrados.</p>'}</div>
      <div class="acciones">
        <button class="btn sec" type="button" data-a="editarIngFijo" data-id="${f.id}">${ic('lapiz', 'p')} Editar</button>
        <button class="btn peligro" type="button" data-a="eliminarIngFijo" data-id="${f.id}">${ic('basura', 'p')} Eliminar</button>
      </div>
    </div>`);
}
function abrirCobroIngFijo(id) {
  const f = S.ingFijos.find(x => x.id === id);
  if (!f) return;
  // Si el pago llega muy tarde, la fecha de hoy caería en el siguiente pago: se propone la fecha esperada.
  const e = estadoIngFijo(f), obj = e.atrasado || e.prox, hoy = hoyISO();
  const fecha = !obj || (hoy >= obj.ini && hoy <= obj.fin) ? hoy : obj.fecha;
  F = { id: null, tipo: 'ingreso', monto: f.monto, fecha, categoriaId: f.categoriaId, nota: f.nombre, fijoId: f.id, cuentaId: cuentaPorDefecto(true) };
  pintarFormMov();
}
async function marcarPago(id, fecha, on) {
  S.ingFijos = S.ingFijos.map(f => (f.id !== id ? f : { ...f, omitidos: on ? [...new Set([...(f.omitidos || []), fecha])] : (f.omitidos || []).filter(x => x !== fecha) }));
  await guardarIngFijos();
  render();
  if (!$('#capa').hidden) abrirIngFijo(id);
}
let FI = null;
function abrirFormIngFijo(f) {
  const salario = catsDe('ingreso').find(c => normal(c.nombre) === 'salario') || catsDe('ingreso')[0];
  FI = f ? { ...f, dias: [...f.dias] } : { id: null, nombre: '', monto: 0, dias: [30], categoriaId: salario ? salario.id : '', omitidos: [] };
  pintarFormIngFijo();
  if (!FI.id) $('#fi-nombre').focus();
}
function pintarFormIngFijo() {
  const quin = FI.dias.length > 1;
  const opc = sel => Array.from({ length: 31 }, (_, i) => i + 1).map(d => `<option value="${d}" ${sel === d ? 'selected' : ''}>Día ${d}${d === 31 ? ' (o el último del mes)' : ''}</option>`).join('');
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>${FI.id ? 'Editar ingreso fijo' : 'Nuevo ingreso fijo'}</h2>
      <button class="btn-icono" type="button" data-a="${FI.id ? 'verIngFijo' : 'cerrar'}" data-id="${FI.id || ''}" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <label class="campo"><span>Nombre</span><input id="fi-nombre" class="entrada" type="text" maxlength="40" placeholder="Ej.: salario, arriendo que me pagan" value="${esc(FI.nombre)}"></label>
      <label class="campo"><span>Valor de cada pago</span><input id="fi-monto" class="entrada monto" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" data-in="monto" value="${FI.monto ? '$' + miles(FI.monto) : ''}"></label>
      <div class="campo"><span>¿Cada cuánto te pagan?</span><div class="segmento">
        <button type="button" class="${quin ? '' : 'on'}" data-a="fiFrec" data-v="1">Una vez al mes</button>
        <button type="button" class="${quin ? 'on' : ''}" data-a="fiFrec" data-v="2">Cada quincena</button></div></div>
      ${quin ? `<div class="dos"><label class="campo"><span>Primer pago</span><select id="fi-dia1" class="entrada">${opc(FI.dias[0])}</select></label>
        <label class="campo"><span>Segundo pago</span><select id="fi-dia2" class="entrada">${opc(FI.dias[1])}</select></label></div>`
        : `<label class="campo"><span>Día del mes en que te pagan</span><select id="fi-dia1" class="entrada">${opc(FI.dias[0])}</select></label>`}
      <div class="campo"><span>Categoría</span>
        <div class="rejilla-cat">${catsDe('ingreso').map(c => `<button type="button" class="opc-cat ${FI.categoriaId === c.id ? 'on' : ''}" data-a="fiCat" data-id="${c.id}">${burbuja(c)}<span>${esc(c.nombre)}</span></button>`).join('')}</div></div>
      <div class="error" id="f-error"></div>
      <button class="btn prim ancho" type="button" data-a="guardarIngFijo">${ic('check', 'p')} Guardar</button>
    </div>`);
}
function leerFormIngFijo() {
  FI.nombre = ($('#fi-nombre')?.value || '').trim();
  FI.monto = Number(($('#fi-monto')?.value || '').replace(/\D/g, '')) || 0;
  const d1 = Number($('#fi-dia1')?.value) || FI.dias[0], d2 = Number($('#fi-dia2')?.value) || FI.dias[1];
  FI.dias = FI.dias.length > 1 ? [d1, d2] : [d1];
}
async function guardarIngFijo() {
  leerFormIngFijo();
  const err = $('#f-error');
  if (!FI.nombre) { err.textContent = 'Escribe el nombre.'; return; }
  if (!FI.monto) { err.textContent = 'Escribe el valor de cada pago.'; return; }
  if (!FI.categoriaId) { err.textContent = 'Elige una categoría.'; return; }
  const dias = [...new Set(FI.dias)].sort((a, b) => a - b);
  const f = { id: FI.id || nuevoId(), nombre: FI.nombre, monto: FI.monto, dias, categoriaId: FI.categoriaId, omitidos: FI.omitidos || [], creado: FI.creado || Date.now() };
  const i = S.ingFijos.findIndex(x => x.id === f.id);
  if (i >= 0) S.ingFijos[i] = f; else S.ingFijos.push(f);
  await guardarIngFijos();
  render();
  if (FI.id) { abrirIngFijo(f.id); aviso('Ingreso fijo actualizado'); } else { cerrarHoja(); aviso('Ingreso fijo agregado'); }
}
async function eliminarIngFijo(id) {
  const f = S.ingFijos.find(x => x.id === id);
  const ok = await confirmar({ titulo: `¿Eliminar «${esc(f.nombre)}»?`, texto: 'Dejará de usarse para calcular tu próximo pago. Los ingresos que ya registraste se conservan.', boton: 'Eliminar', peligro: true });
  if (!ok) { abrirIngFijo(id); return; }
  S.ingFijos = S.ingFijos.filter(x => x.id !== id);
  await guardarIngFijos();
  render();
  aviso('Ingreso fijo eliminado');
}

/* ----- Gastos fijos ----- */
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
    <section class="tarjeta"><h2>Gastos fijos de ${nomMes}</h2>${fijosOrdenados().map(f => filaFijo(f, ym)).join('')}</section>`;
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
  F = { id: null, tipo: 'gasto', monto: f.monto, fecha: hoyISO(), categoriaId: f.categoriaId, nota: f.nombre, fijoId: f.id, cuentaId: cuentaPorDefecto() };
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

/* ----- Fondo de emergencia ----- */
// Gasto típico de un mes: promedio de los últimos 3 meses con gastos (sin contar el mes actual).
function gastoMensual() {
  const actual = mesHoy(), meses = [];
  for (let i = 1; i <= 12 && meses.length < 3; i++) { const g = totales(movsMes(sumarMeses(actual, -i))).gas; if (g > 0) meses.push(g); }
  if (meses.length) return meses.reduce((s, g) => s + g, 0) / meses.length;
  return Math.max(S.fijos.reduce((s, f) => s + f.monto, 0), totales(movsMes(actual)).gas);
}
const fondoEmergencia = () => S.metas.find(m => m.emergencia === true) || S.metas.find(m => m.emergencia !== false && normal(m.nombre).includes('emergencia')) || null;
const mesesTexto = n => { const r = Math.round(n * 10) / 10; return String(r).replace('.', ',') + (r === 1 ? ' mes' : ' meses'); };
const redondearMil = n => Math.round(n / 10000) * 10000;
function htmlFondo() {
  const gm = gastoMensual(), f = fondoEmergencia();
  if (!f) {
    return `<section class="tarjeta invita">${ic('escudo')}<div style="flex:1"><b>Fondo de emergencia</b>
      Plata guardada solo para imprevistos (una enfermedad, quedarte sin ingresos, un daño). Lo ideal es tener de 3 a 6 meses de tus gastos.${gm ? ` Gastas unos ${pesos(gm)} al mes: 3 meses serían ${pesos(redondearMil(gm * 3))}.` : ''}
      <div class="botones"><button class="btn prim chico" type="button" data-a="nuevoFondo">${ic('mas', 'p')} Crear mi fondo</button></div></div></section>`;
  }
  const ah = ahorradoDe(f), meses = f.meses || 6, cubre = gm ? Math.max(0, ah / gm) : 0;
  return `<button class="tarjeta saldo fondo" type="button" data-a="verMeta" data-id="${f.id}">
    <div class="etq">${ic('escudo', 'p')} Fondo de emergencia</div>
    <div class="cifra">${gm ? 'Cubre ' + mesesTexto(cubre) : pesos(ah)}</div>
    <div class="pista" style="margin:0 0 6px"><span style="width:${gm ? Math.min(1, cubre / meses) * 100 : 0}%"></span></div>
    <div class="estado-deuda">${gm ? `de ${meses} meses de gastos · tienes ${pesos(ah)}` : 'Registra tus gastos para saber cuántos meses cubre'}</div>
    ${gm ? `<p class="texto-ayuda" style="margin:8px 0 0">${cubre >= meses ? 'Ya tienes tu fondo completo. ' : cubre >= 3 ? 'Vas bien: ya pasaste los 3 meses. ' : ''}Tus gastos son unos ${pesos(gm)} al mes.</p>` : ''}
  </button>`;
}

/* ----- Metas de ahorro ----- */
function filaMeta(m) {
  const ah = ahorradoDe(m), p = m.objetivo ? Math.min(1, Math.max(0, ah / m.objetivo)) : 1;
  const fondo = fondoEmergencia() === m, gm = fondo ? gastoMensual() : 0;
  return `<button class="ppto" type="button" data-a="verMeta" data-id="${m.id}">
    <div class="fila"><span class="burbuja" style="background:#0f766e;color:#fff">${ic(!faltaMeta(m) ? 'check' : fondo ? 'escudo' : 'meta')}</span>
      <span class="nom">${esc(m.nombre)}</span><span class="cnt" style="color:var(--tinta);font-weight:600;font-size:15px">${pesos(ah)}</span></div>
    <div class="pista"><span style="width:${p * 100}%"></span></div>
    <div class="estado">${faltaMeta(m) ? `De ${pesos(m.objetivo)} · ${fondo && gm ? 'cubre ' + mesesTexto(ah / gm) + ' de gastos' : sugerenciaMeta(m)}` : `Meta cumplida: ${pesos(m.objetivo)}`}</div>
  </button>`;
}
function htmlMetas() {
  const boton = `<button class="btn prim ancho" type="button" data-a="nuevaMeta">${ic('mas', 'p')} Nueva meta</button>`;
  if (!S.metas.length) {
    return htmlFondo() + `<div class="tarjeta">${vacio('No tienes metas de ahorro', 'Crea una meta (un viaje, una compra, la prima de la moto) y abónale cada vez que puedas. Te diremos cuánto guardar al mes para llegar a tiempo.', 'meta')}${boton}</div>`;
  }
  const ym = mesHoy();
  const total = S.metas.reduce((s, m) => s + ahorradoDe(m), 0);
  const mes = S.metas.reduce((s, m) => s + guardadoEnMes(m, ym), 0);
  const activas = S.metas.filter(m => faltaMeta(m) > 0), cumplidas = S.metas.filter(m => faltaMeta(m) <= 0);
  let h = `<section class="tarjeta saldo"><div class="etq">Tienes ahorrado</div><div class="cifra">${pesos(total)}</div>
      <div class="linea-total"><span>Guardado en ${MESES[Number(ym.slice(5)) - 1]}</span><b>${pesos(mes)}</b></div></section>
    ${htmlFondo()}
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
  const fondo = fondoEmergencia() === m, gm = fondo ? gastoMensual() : 0, meses = m.meses || 6;
  const ideal = redondearMil(gm * meses);
  const desfase = fondo && gm && ideal && Math.abs(ideal - m.objetivo) / ideal > 0.15;
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>${esc(m.nombre)}</h2>
      <button class="btn-icono" type="button" data-a="cerrar" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <div class="saldo">
        <div class="etq">Llevas ahorrado</div>
        <div class="cifra" style="margin-bottom:8px">${pesos(ah)}</div>
        <div class="pista" style="margin:0 0 6px"><span style="width:${p * 100}%"></span></div>
        <div class="estado-deuda">${Math.round(p * 100)} % de ${pesos(m.objetivo)}${m.fecha ? ' · para el ' + fechaCorta(m.fecha) : ''}</div>
        <p class="texto-ayuda" style="margin:8px 0 0">${fondo && gm ? `Cubre ${mesesTexto(ah / gm)} de tus gastos (unos ${pesos(gm)} al mes). ` : ''}${sugerenciaMeta(m)}</p>
      </div>
      ${desfase ? `<div class="caja-aviso">${ic('info')}<div style="flex:1"><b>¿Ajustar la meta a lo que gastas?</b>Con tus gastos de ahora, ${meses} meses son ${pesos(ideal)}.
        <div class="botones"><button class="btn sec chico" type="button" data-a="actualizarFondo" data-id="${m.id}" data-v="${ideal}">Cambiar a ${pesos(ideal)}</button>
        <button class="enlace" type="button" data-a="editarMeta" data-id="${m.id}">Elegir otros meses</button></div></div></div>` : ''}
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
function abrirFormMeta(m, fondoNuevo) {
  const gm = gastoMensual();
  FMe = m ? { ...m } : fondoNuevo ? { id: null, nombre: 'Fondo de emergencia', objetivo: redondearMil(gm * 6), fecha: '', aportes: [], emergencia: true, meses: 6 }
    : { id: null, nombre: '', objetivo: 0, fecha: '', aportes: [] };
  const esFondo = FMe.id ? fondoEmergencia()?.id === FMe.id : !!FMe.emergencia;
  const otroFondo = fondoEmergencia() && fondoEmergencia().id !== FMe.id;
  const meses = FMe.meses || 6;
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>${FMe.id ? 'Editar meta' : fondoNuevo ? 'Fondo de emergencia' : 'Nueva meta'}</h2>
      <button class="btn-icono" type="button" data-a="${FMe.id ? 'verMeta' : 'cerrar'}" data-id="${FMe.id || ''}" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <label class="campo"><span>¿Para qué estás ahorrando?</span><input id="me-nombre" class="entrada" type="text" maxlength="40" placeholder="Ej.: viaje, moto, estudio" value="${esc(FMe.nombre)}"></label>
      ${otroFondo ? '' : `<label class="casilla"><input id="me-emerg" type="checkbox" ${esFondo ? 'checked' : ''}><span><b>Es mi fondo de emergencia</b>Te diremos cuántos meses de gastos cubre.</span></label>
      <label class="campo" id="me-meses-campo" ${esFondo ? '' : 'hidden'}><span>¿Cuántos meses de gastos quieres cubrir?</span><select id="me-meses" class="entrada">
        ${[3, 4, 6, 9, 12].map(n => `<option value="${n}" ${n === meses ? 'selected' : ''}>${n} meses${gm ? ' · ' + pesos(redondearMil(gm * n)) : ''}</option>`).join('')}</select></label>`}
      <label class="campo"><span>¿Cuánto quieres reunir?</span><input id="me-objetivo" class="entrada monto" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" data-in="monto" value="${FMe.objetivo ? '$' + miles(FMe.objetivo) : ''}"></label>
      <label class="campo"><span>¿Para cuándo? (opcional)</span><input id="me-fecha" class="entrada" type="date" value="${FMe.fecha || ''}"></label>
      ${FMe.id ? '' : `<label class="campo"><span>¿Ya tienes algo ahorrado? (opcional)</span><input id="me-inicial" class="entrada" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" data-in="monto"></label>`}
      <div class="error" id="f-error"></div>
      <button class="btn prim ancho" type="button" data-a="guardarMeta">${ic('check', 'p')} Guardar</button>
    </div>`);
  if (!FMe.id && !fondoNuevo) $('#me-nombre').focus();
}
// Al marcar «fondo de emergencia» o cambiar los meses, se propone el monto según tus gastos.
function cambioFormMeta(t) {
  const casilla = $('#me-emerg'), campo = $('#me-meses-campo');
  if (!casilla || !campo) return;
  campo.hidden = !casilla.checked;
  const gm = gastoMensual();
  if (casilla.checked && gm && (t.id === 'me-meses' || !$('#me-objetivo').value)) $('#me-objetivo').value = '$' + miles(redondearMil(gm * Number($('#me-meses').value)));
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
  if ($('#me-emerg')) {
    m.emergencia = $('#me-emerg').checked;
    if (m.emergencia) m.meses = Number($('#me-meses').value) || 6;
  } else if (typeof FMe.emergencia === 'boolean') m.emergencia = FMe.emergencia;
  if (!FMe.id && inicial) m.aportes = [{ id: nuevoId(), tipo: 'abono', monto: inicial, fecha: hoyISO(), nota: 'Ahorrado antes de crear la meta', creado: Date.now(), inicial: true }];
  if (m.emergencia) S.metas = S.metas.map(x => (x.id !== m.id && x.emergencia ? { ...x, emergencia: false } : x));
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
const BURBUJA_DEUDA = () => '<span class="burbuja" style="background:#64748b;color:#fff">' + ic('recibo') + '</span>';
const abonadoEnMes = (d, ym) => (d.aportes || []).filter(a => !a.inicial && a.fecha.startsWith(ym)).reduce((s, a) => s + a.monto, 0);
// Lo que falta de la cuota de un mes (0 si no tiene cuota con día de pago, ya se pagó o se marcó).
function cuotaPendiente(d, ym) {
  if (!d.cuota || !d.diaPago) return 0;
  const pend = pendienteDe(d);
  if (pend <= 0 || (d.omitidos || []).includes(ym) || venceEn({ dia: d.diaPago }, ym) < d.fecha) return 0;
  const ab = abonadoEnMes(d, ym);
  return Math.max(0, Math.min(d.cuota, pend + ab) - ab);
}
// Cuántas cuotas faltan y en qué mes terminarías de pagar.
function finDeuda(d) {
  const pend = pendienteDe(d);
  if (!d.cuota || pend <= 0) return null;
  const ym = mesHoy();
  const n = Math.ceil(pend / d.cuota);
  const yaEsteMes = abonadoEnMes(d, ym) >= d.cuota || (d.omitidos || []).includes(ym) || (d.diaPago && venceEn({ dia: d.diaPago }, ym) < d.fecha);
  return { n, fin: sumarMeses(yaEsteMes ? sumarMeses(ym, 1) : ym, n - 1) };
}
const textoFin = fd => `${fd.n} ${fd.n === 1 ? 'cuota' : 'cuotas'} · terminas en ${MESES[Number(fd.fin.slice(5)) - 1]} de ${fd.fin.slice(0, 4)}`;

function filaDeuda(d) {
  const pag = pagadoDe(d), pend = pendienteDe(d), p = d.monto ? Math.min(1, pag / d.monto) : 1;
  const n = (d.aportes || []).length;
  const fd = finDeuda(d), cp = cuotaPendiente(d, mesHoy());
  const venc = cp && venceEn({ dia: d.diaPago }, mesHoy()) < hoyISO();
  const linea2 = pend && d.cuota ? `<div class="estado ${venc ? 'pasado' : ''}">${venc ? ic('alerta', 'p') + ' Cuota vencida · ' : cp && d.diaPago ? `Cuota día ${d.diaPago} · ` : ''}${fd ? textoFin(fd) : ''}</div>` : '';
  return `<button class="ppto" type="button" data-a="verDeuda" data-id="${d.id}">
    <div class="fila"><span class="burbuja" style="background:${pend ? '#64748b' : '#e8f5ea'};color:${pend ? '#fff' : 'var(--texto-ingreso)'}">${ic(pend ? 'recibo' : 'check')}</span>
      <span class="nom">${esc(d.nombre)}</span><span class="cnt" style="color:var(--tinta);font-weight:600;font-size:15px">${pend ? pesos(pend) : 'Pagada'}</span></div>
    <div class="pista"><span style="width:${p * 100}%"></span></div>
    <div class="estado">${pend ? `Pagado ${pesos(pag)} de ${pesos(d.monto)}` : `Pagaste ${pesos(d.monto)}`}${n ? ' · ' + n + (n === 1 ? ' aporte' : ' aportes') : ''}</div>
    ${linea2}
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

function htmlCuota(d) {
  if (!d.cuota || pendienteDe(d) <= 0) return '';
  const ym = mesHoy(), nomMes = MESES[Number(ym.slice(5)) - 1];
  const cp = cuotaPendiente(d, ym), fd = finDeuda(d), ab = abonadoEnMes(d, ym);
  const marcada = (d.omitidos || []).includes(ym);
  let esteMes = '';
  if (d.diaPago) {
    const vence = venceEn({ dia: d.diaPago }, ym);
    if (vence < d.fecha) esteMes = '<b>Empieza el próximo mes</b>';
    else if (marcada) esteMes = `<b class="ok">${ic('check', 'p')} Marcada como pagada</b>`;
    else if (!cp) esteMes = `<b class="ok">${ic('check', 'p')} Pagada</b>`;
    else esteMes = `<b class="${vence < hoyISO() ? 'vencido' : ''}">${ab ? `Faltan ${pesos(cp)} · ` : ''}${textoFecha(vence)}</b>`;
  }
  return `<div class="datos-caja">
      <div class="fila-dato"><span>Cuota</span><b>${pesos(d.cuota)} al mes${d.diaPago ? ', el día ' + d.diaPago : ''}</b></div>
      ${esteMes ? `<div class="fila-dato"><span>${cap(nomMes)}</span>${esteMes}</div>` : ''}
      ${fd ? `<div class="fila-dato"><span>Te faltan</span><b>${textoFin(fd)}</b></div>` : ''}
    </div>
    ${cp ? `<button class="btn prim ancho" type="button" data-a="pagarCuota" data-id="${d.id}">${ic('check', 'p')} Pagar cuota: ${pesos(cp)}</button>
      <button class="enlace" type="button" data-a="marcarCuota" data-id="${d.id}" data-v="1" style="display:block;margin:-8px auto 0">Ya la pagué (sin registrar gasto)</button>` : ''}
    ${marcada ? `<button class="enlace" type="button" data-a="marcarCuota" data-id="${d.id}" data-v="0" style="display:block;margin:-8px auto 0">Desmarcar la cuota de ${nomMes}</button>` : ''}`;
}
async function marcarCuota(id, on) {
  const ym = mesHoy();
  const d = S.deudas.find(x => x.id === id);
  const d2 = { ...d, omitidos: on ? [...new Set([...(d.omitidos || []), ym])] : (d.omitidos || []).filter(x => x !== ym) };
  await DB.poner('deudas', d2);
  S.deudas = S.deudas.map(x => (x.id === id ? d2 : x));
  render();
  abrirDeuda(id);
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
      ${htmlCuota(d)}
      ${pend ? `<button class="btn ${cuotaPendiente(d, mesHoy()) ? 'sec' : 'prim'} ancho" type="button" data-a="nuevoAporte" data-id="${d.id}">${ic('mas', 'p')} ${cuotaPendiente(d, mesHoy()) ? 'Abonar otro valor' : 'Agregar aporte'}</button>` : ''}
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
      <div class="dos">
        <label class="campo"><span>Cuota al mes (opcional)</span><input id="d-cuota" class="entrada" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" data-in="monto" value="${FD.cuota ? '$' + miles(FD.cuota) : ''}"></label>
        <label class="campo"><span>Día de pago</span><select id="d-dia" class="entrada"><option value="0">Sin día fijo</option>${Array.from({ length: 31 }, (_, i) => i + 1).map(n =>
          `<option value="${n}" ${FD.diaPago === n ? 'selected' : ''}>Día ${n}</option>`).join('')}</select></label>
      </div>
      <p class="texto-ayuda" style="margin:-8px 0 0">Con la cuota te decimos cuándo terminas de pagar; con el día, la verás en «Por pagar este mes». Si tiene intereses, pon como monto total la suma de las cuotas que te faltan.</p>
      <label class="campo"><span>Fecha de la deuda</span><input id="d-fecha" class="entrada" type="date" value="${FD.fecha}"></label>
      <label class="campo"><span>Nota (opcional)</span><input id="d-nota" class="entrada" type="text" maxlength="120" placeholder="Ej.: préstamo para la moto" value="${esc(FD.nota)}"></label>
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
  const cuota = Number($('#d-cuota').value.replace(/\D/g, '')) || 0;
  const diaPago = Number($('#d-dia').value) || 0;
  if (!nombre) { err.textContent = 'Escribe a quién o qué le debes.'; return; }
  if (!monto) { err.textContent = 'Escribe el monto que debes.'; return; }
  const pagado = FD.id ? pagadoDe(FD) : yaPagado;
  if (pagado > monto) { err.textContent = `El monto no puede ser menor a lo que ya pagaste (${pesos(pagado)}).`; return; }
  if (diaPago && !cuota) { err.textContent = 'Si eliges un día de pago, escribe también la cuota.'; return; }
  const d = { id: FD.id || nuevoId(), nombre, monto, fecha, nota, creado: FD.creado || Date.now(), aportes: FD.aportes || [], cuota, diaPago, omitidos: FD.omitidos || [] };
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
function abrirFormAporte(deudaId, aporteId, montoInicial, desdeInicio) {
  const d = S.deudas.find(x => x.id === deudaId);
  if (!d) return;
  const a = aporteId ? (d.aportes || []).find(x => x.id === aporteId) : null;
  const nomMes = MESES[Number(mesHoy().slice(5)) - 1];
  FA = a ? { ...a, deudaId } : { id: null, deudaId, monto: montoInicial || 0, fecha: hoyISO(), nota: montoInicial ? 'Cuota de ' + nomMes : '', movId: '', desdeInicio: !!desdeInicio };
  const tope = pendienteDe(d) + (a ? a.monto : 0);
  const cat = catDeudas();
  const cp = !a && cuotaPendiente(d, mesHoy());
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>${a ? 'Editar aporte' : montoInicial ? 'Pagar cuota' : 'Nuevo aporte'}</h2>
      <button class="btn-icono" type="button" data-a="${FA.desdeInicio ? 'cerrar' : 'volverDeuda'}" data-id="${d.id}" aria-label="Volver">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <p class="texto-ayuda" style="margin:0">A «${esc(d.nombre)}» · ${a ? 'máximo' : 'te falta pagar'} ${pesos(tope)}</p>
      <input id="a-monto" class="entrada monto" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" aria-label="Monto del aporte" data-in="monto" value="${FA.monto ? '$' + miles(FA.monto) : ''}">
      <div class="chips" style="margin:-6px 0 0">${cp && cp < tope ? `<button class="chip" type="button" data-a="aporteTodo" data-v="${cp}">Cuota (${pesos(cp)})</button>` : ''}<button class="chip" type="button" data-a="aporteTodo" data-v="${tope}">Pagar todo (${pesos(tope)})</button></div>
      <label class="campo"><span>Fecha</span><input id="a-fecha" class="entrada" type="date" value="${FA.fecha}"></label>
      <label class="campo"><span>Nota (opcional)</span><input id="a-nota" class="entrada" type="text" maxlength="80" placeholder="Ej.: cuota de ${nomMes}" value="${esc(FA.nota)}"></label>
      ${a ? (a.movId ? '<p class="texto-ayuda" style="margin:0">Este aporte también está en tus gastos; se actualizará allá.</p>' : '')
        : `<label class="casilla"><input id="a-gasto" type="checkbox" checked><span><b>Registrarlo también como gasto</b>Se suma a tus gastos del mes en la categoría «${esc(cat ? cat.nombre : 'Deudas')}».</span></label>
          ${S.cuentas.length ? `<div class="campo"><span>¿Con qué pagaste?</span>${chipsCuentas('aporte', cuentaPorDefecto())}</div>` : ''}`}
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
    if (cuentaDe(SEL.aporte)) m.cuentaId = SEL.aporte;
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
  if (FA.desdeInicio) cerrarHoja(); else abrirDeuda(d2.id);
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

/* ================= Cuentas (efectivo, Nequi, banco, tarjeta de crédito) ================= */
// El saldo de una cuenta = saldo inicial + ingresos − gastos registrados en ella + transferencias
// + ajustes de cuadre − préstamos dados + devoluciones recibidas. Los movimientos sin cuenta no cuentan.
const TIPOS_CUENTA = {
  efectivo: { nombre: 'Efectivo', icono: 'billetera', color: '#008a17', ejemplo: 'Ej.: efectivo, billetera' },
  digital: { nombre: 'Nequi, Daviplata…', corto: 'Billetera digital', icono: 'celular', color: '#6a4ce2', ejemplo: 'Ej.: Nequi, Daviplata' },
  banco: { nombre: 'Cuenta de banco', icono: 'banco', color: '#257de0', ejemplo: 'Ej.: Bancolombia ahorros' },
  credito: { nombre: 'Tarjeta de crédito', icono: 'tarjeta', color: '#ec4647', ejemplo: 'Ej.: tarjeta Visa' },
};
const tipoCuenta = c => TIPOS_CUENTA[c.tipo] || TIPOS_CUENTA.efectivo;
const cuentaDe = id => (id && S.cuentas.find(c => c.id === id)) || null;
const cuentasOrden = () => S.cuentas.slice().sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0) || (a.creado || 0) - (b.creado || 0));
const burbujaCuenta = (c, g) => burbuja({ color: tipoCuenta(c).color, icono: tipoCuenta(c).icono }, g);
const esCredito = c => c.tipo === 'credito';
const guardarCuentas = () => guardarAjuste('cuentas', S.cuentas);
const guardarTransf = () => guardarAjuste('transferencias', S.transf);
function cuentaPorDefecto(sinCredito) {
  const lista = cuentasOrden().filter(c => !sinCredito || !esCredito(c));
  const usual = lista.find(c => c.id === S.aj.cuentaUsual);
  return (usual || lista.find(c => !esCredito(c) && !c.ahorro) || lista[0] || {}).id || '';
}
function saldoCuenta(c, hasta) {
  const ok = f => !hasta || f <= hasta;
  let s = c.saldoInicial || 0;
  for (const m of S.movs) if (m.cuentaId === c.id && ok(m.fecha)) s += m.tipo === 'ingreso' ? m.monto : -m.monto;
  for (const t of S.transf) { if (!ok(t.fecha)) continue; if (t.hacia === c.id) s += t.monto; if (t.desde === c.id) s -= t.monto; }
  for (const a of c.ajustes || []) if (ok(a.fecha)) s += a.monto;
  for (const p of S.prestamos) {
    if (p.cuentaId === c.id && ok(p.fecha)) s -= p.monto;
    for (const co of p.cobros || []) if (co.cuentaId === c.id && ok(co.fecha)) s += co.monto;
  }
  return s;
}
// Plata disponible para gastar: cuentas que no son tarjetas ni ahorros.
const cuentasParaGastar = () => cuentasOrden().filter(c => !esCredito(c) && !c.ahorro);
const disponible = () => cuentasParaGastar().reduce((s, c) => s + saldoCuenta(c), 0);
const fechaDia = (ym, dia) => ym + '-' + dos(Math.min(dia, diasDelMes(ym)));
// Tarjeta de crédito: cupo usado, último corte, fecha de pago y lo que hay que pagar de ese corte.
function estadoTarjeta(c) {
  if (!esCredito(c)) return null;
  const hoy = hoyISO(), usado = Math.max(0, -saldoCuenta(c));
  const e = { usado, disponible: c.cupo ? c.cupo - usado : null };
  if (!c.diaCorte || !c.diaPago) return e;
  let corte = fechaDia(mesHoy(), c.diaCorte);
  if (corte > hoy) corte = fechaDia(sumarMeses(mesHoy(), -1), c.diaCorte);
  let pago = fechaDia(corte.slice(0, 7), c.diaPago);
  if (pago <= corte) pago = fechaDia(sumarMeses(corte.slice(0, 7), 1), c.diaPago);
  const alCorte = Math.max(0, -saldoCuenta(c, corte));
  const pagado = S.transf.filter(t => t.hacia === c.id && t.fecha > corte).reduce((s, t) => s + t.monto, 0);
  const porPagar = Math.max(0, alCorte - pagado);
  return { ...e, corte, pago, proxCorte: fechaDia(sumarMeses(corte.slice(0, 7), 1), c.diaCorte), alCorte, pagado, porPagar, nuevo: Math.max(0, usado - porPagar) };
}
// Pagos de tarjeta que vencen en un mes (para «Por pagar» y el próximo pago).
function pagosTarjeta(ym) {
  return S.cuentas.map(c => ({ c, e: estadoTarjeta(c) })).filter(x => x.e && x.e.porPagar > 0 && x.e.pago.startsWith(ym))
    .map(({ c, e }) => ({ clase: 'tarjeta', id: c.id, nombre: c.nombre, detalle: 'Pago de tarjeta', monto: e.porPagar, fecha: e.pago, burbuja: burbujaCuenta(c), ver: 'verCuenta', pagar: 'pagarTarjeta' }));
}

// Selector de cuenta en los formularios (chips). La elección queda en SEL[grupo].
const SEL = {};
function chipsCuentas(g, sel, op = {}) {
  const lista = cuentasOrden().filter(c => !op.sinCredito || !esCredito(c));
  if (!lista.length) return '';
  SEL[g] = lista.some(c => c.id === sel) ? sel : '';
  return `<div class="chips chips-cuenta">${lista.map(c => `<button class="chip ${SEL[g] === c.id ? 'on' : ''}" type="button" data-a="elegirCuenta" data-g="${g}" data-id="${c.id}">${ic(tipoCuenta(c).icono, 'p')} ${esc(c.nombre)}</button>`).join('')}
    ${op.ninguna ? `<button class="chip ${!SEL[g] ? 'on' : ''}" type="button" data-a="elegirCuenta" data-g="${g}" data-id="">${op.ninguna}</button>` : ''}</div>`;
}

function filaCuenta(c, cifra) {
  const e = estadoTarjeta(c);
  let t2, monto;
  if (e) {
    t2 = e.porPagar ? `Pagar ${cifra(e.porPagar)} · ${textoFecha(e.pago).toLowerCase()}` : e.disponible !== null ? `Disponible ${cifra(e.disponible)}` : 'Tarjeta de crédito';
    monto = e.usado ? '-' + cifra(e.usado) : cifra(0);
  } else {
    const s = saldoCuenta(c);
    t2 = c.ahorro ? 'Plata ahorrada' : tipoCuenta(c).corto || tipoCuenta(c).nombre;
    monto = cifra(s);
  }
  const vencido = e && e.porPagar && e.pago < hoyISO();
  return `<button class="opcion" type="button" data-a="verCuenta" data-id="${c.id}">${burbujaCuenta(c)}
    <span class="txt"><div class="t1">${esc(c.nombre)}</div><div class="t2 ${vencido ? 'vencido' : ''}">${vencido ? ic('alerta', 'p') + ' ' : ''}${t2}</div></span>
    <span class="monto ${!e && saldoCuenta(c) < 0 ? 'neg' : ''}">${monto}</span></button>`;
}
function htmlCuentas(cifra) {
  if (!S.cuentas.length) {
    if (S.aj.ocultarInvitCuentas || S.movs.length < 5 || (!S.ingFijos.length && !S.aj.ocultarInvitPago)) return '';
    return `<section class="tarjeta invita">${ic('billetera')}<div style="flex:1"><b>Lleva tus cuentas</b>
      Agrega tu efectivo, Nequi, banco o tarjeta de crédito y verás cuánto tienes en cada una. Cada gasto se descuenta de la cuenta que elijas.
      <div class="botones"><button class="btn prim chico" type="button" data-a="nuevaCuenta">${ic('mas', 'p')} Agregar una cuenta</button>
      <button class="enlace" type="button" data-a="ocultarInvitCuentas">Ahora no</button></div></div></section>`;
  }
  const lista = cuentasOrden();
  const total = lista.filter(c => !esCredito(c)).reduce((s, c) => s + saldoCuenta(c), 0);
  const deuda = lista.filter(esCredito).reduce((s, c) => s + estadoTarjeta(c).usado, 0);
  return `<section class="tarjeta"><h2>Tus cuentas ${lista.length > 1 ? `<button class="enlace" type="button" data-a="transferir">${ic('flechas', 'p')} Transferir</button>` : ''}</h2>
    ${lista.map(c => filaCuenta(c, cifra)).join('')}
    <div class="linea-total"><span>Tienes en total</span><b>${cifra(total)}</b></div>
    ${deuda ? `<div class="linea-total" style="border-top:0;margin-top:0;padding-top:4px"><span>Debes en tarjetas</span><b>${cifra(deuda)}</b></div>` : ''}
  </section>`;
}
function filaTransf(t, cid) {
  const entra = t.hacia === cid;
  const otra = cuentaDe(entra ? t.desde : t.hacia);
  return `<li><button class="mov" type="button" data-a="editarTransf" data-id="${t.id}">
    <span class="burbuja" style="background:var(--fondo);color:var(--tinta)">${ic('flechas')}</span>
    <span class="txt"><div class="t1">${entra ? 'Desde' : 'A'} ${esc(otra ? otra.nombre : 'otra cuenta')}</div><div class="t2">${esc([fechaCorta(t.fecha), t.nota || 'Transferencia'].join(' · '))}</div></span>
    <span class="monto ${entra ? 'ing' : ''}">${entra ? '+' : '-'}${pesos(t.monto)}</span></button></li>`;
}
function historialCuenta(c) {
  const it = [];
  S.movs.filter(m => m.cuentaId === c.id).forEach(m => it.push({ f: m.fecha, k: m.creado || 0, h: filaMov(m, true) }));
  S.transf.filter(t => t.desde === c.id || t.hacia === c.id).forEach(t => it.push({ f: t.fecha, k: t.creado || 0, h: filaTransf(t, c.id) }));
  (c.ajustes || []).forEach(a => it.push({ f: a.fecha, k: a.creado || 0, h: `<li><button class="mov" type="button" data-a="quitarAjuste" data-id="${c.id}" data-ap="${a.id}">
    <span class="burbuja" style="background:var(--fondo);color:var(--tinta)">${ic('balanza')}</span>
    <span class="txt"><div class="t1">Ajuste al cuadrar</div><div class="t2">${fechaCorta(a.fecha)} · no cuenta como gasto ni ingreso</div></span>
    <span class="monto ${a.monto > 0 ? 'ing' : ''}">${a.monto > 0 ? '+' : '-'}${pesos(Math.abs(a.monto))}</span></button></li>` }));
  for (const p of S.prestamos) {
    const fila = (monto, fecha, txt, entra) => `<li><button class="mov" type="button" data-a="verPrestamo" data-id="${p.id}">${BURBUJA_PRESTAMO(entra)}
      <span class="txt"><div class="t1">${txt}</div><div class="t2">${fechaCorta(fecha)}</div></span><span class="monto ${entra ? 'ing' : ''}">${entra ? '+' : '-'}${pesos(monto)}</span></button></li>`;
    if (p.cuentaId === c.id) it.push({ f: p.fecha, k: p.creado || 0, h: fila(p.monto, p.fecha, 'Préstamo a ' + esc(p.nombre), false) });
    (p.cobros || []).filter(co => co.cuentaId === c.id).forEach(co => it.push({ f: co.fecha, k: co.creado || 0, h: fila(co.monto, co.fecha, esc(p.nombre) + ' te devolvió', true) }));
  }
  return it.sort((a, b) => b.f.localeCompare(a.f) || b.k - a.k);
}
function abrirCuenta(id) {
  const c = cuentaDe(id);
  if (!c) { cerrarHoja(); return; }
  const e = estadoTarjeta(c), s = saldoCuenta(c), hist = historialCuenta(c);
  let bloque;
  if (e) {
    const p = c.cupo ? Math.min(1, e.usado / c.cupo) : 0;
    bloque = `<div class="saldo"><div class="etq">Debes</div><div class="cifra" style="margin-bottom:8px">${pesos(e.usado)}</div>
      ${c.cupo ? `<div class="pista" style="margin:0 0 6px"><span class="${p >= 0.9 ? 'pasado' : p >= 0.7 ? 'medio' : ''}" style="width:${p * 100}%"></span></div>
        <div class="estado-deuda">Usaste ${Math.round(p * 100)} % del cupo de ${pesos(c.cupo)} · disponible ${pesos(e.disponible)}</div>` : ''}</div>
      ${e.corte ? `<div class="datos-caja">
        <div class="fila-dato"><span>Último corte</span><b>${fechaCorta(e.corte)}</b></div>
        <div class="fila-dato"><span>Para pagar</span><b class="${e.porPagar && e.pago < hoyISO() ? 'vencido' : e.porPagar ? '' : 'ok'}">${e.porPagar ? `${pesos(e.porPagar)} · ${textoFecha(e.pago).toLowerCase()}` : ic('check', 'p') + ' Nada pendiente'}</b></div>
        <div class="fila-dato"><span>Compras desde el corte</span><b>${pesos(e.nuevo)}</b></div>
        <div class="fila-dato"><span>Próximo corte</span><b>${fechaCorta(e.proxCorte)}</b></div>
      </div>` : '<p class="texto-ayuda" style="margin:0">Edita la tarjeta y pon el día de corte y de pago para saber cuánto pagar y cuándo.</p>'}
      ${e.porPagar ? `<button class="btn prim ancho" type="button" data-a="pagarTarjeta" data-id="${c.id}">${ic('check', 'p')} Pagar tarjeta: ${pesos(e.porPagar)}</button>` : ''}`;
  } else {
    bloque = `<div class="saldo"><div class="etq">Saldo${c.ahorro ? ' (plata ahorrada)' : ''}</div><div class="cifra ${s < 0 ? 'neg' : ''}" style="margin-bottom:4px">${pesos(s)}</div>
      <div class="estado-deuda">${c.cuadrado ? `Cuadrada el ${fechaCorta(c.cuadrado)}` : tipoCuenta(c).nombre}</div></div>`;
  }
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2 style="display:flex;align-items:center;gap:10px">${burbujaCuenta(c)} ${esc(c.nombre)}</h2>
      <button class="btn-icono" type="button" data-a="cerrar" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      ${bloque}
      <div class="acciones">
        <button class="btn sec" type="button" data-a="cuadrar" data-id="${c.id}">${ic('balanza', 'p')} Cuadrar</button>
        ${S.cuentas.length > 1 ? `<button class="btn sec" type="button" data-a="transferir" data-id="${c.id}">${ic('flechas', 'p')} Transferir</button>` : ''}
      </div>
      <div class="campo"><span>Movimientos de esta cuenta</span>
        ${hist.length ? `<ul class="lista">${hist.slice(0, 30).map(x => x.h).join('')}</ul>` : '<p class="texto-ayuda" style="margin:0">Aún no hay movimientos en esta cuenta. Al registrar un gasto o ingreso, elige esta cuenta.</p>'}</div>
      <div class="acciones">
        <button class="btn sec" type="button" data-a="editarCuenta" data-id="${c.id}">${ic('lapiz', 'p')} Editar</button>
        <button class="btn peligro" type="button" data-a="eliminarCuenta" data-id="${c.id}">${ic('basura', 'p')} Eliminar</button>
      </div>
    </div>`);
}
let FCu = null;
function abrirFormCuenta(c) {
  FCu = c ? { ...c } : { id: null, nombre: '', tipo: 'efectivo', saldoInicial: 0, ahorro: false, cupo: 0, diaCorte: 0, diaPago: 0, ajustes: [] };
  FCu.valor = FCu.valor ?? Math.abs(FCu.saldoInicial || 0);
  pintarFormCuenta();
  if (!FCu.id) $('#cu-nombre').focus();
}
function pintarFormCuenta() {
  const cred = FCu.tipo === 'credito';
  const dias = sel => `<option value="0">Elige el día</option>` + Array.from({ length: 31 }, (_, i) => i + 1).map(n => `<option value="${n}" ${sel === n ? 'selected' : ''}>Día ${n}</option>`).join('');
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>${FCu.id ? 'Editar cuenta' : 'Nueva cuenta'}</h2>
      <button class="btn-icono" type="button" data-a="${FCu.id ? 'verCuenta' : 'cerrar'}" data-id="${FCu.id || ''}" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <div class="campo"><span>Tipo de cuenta</span><div class="rejilla-cat">${Object.entries(TIPOS_CUENTA).map(([k, t]) =>
        `<button type="button" class="opc-cat ${FCu.tipo === k ? 'on' : ''}" data-a="cuTipo" data-v="${k}">${burbuja({ color: t.color, icono: t.icono })}<span>${t.nombre}</span></button>`).join('')}</div></div>
      <label class="campo"><span>Nombre</span><input id="cu-nombre" class="entrada" type="text" maxlength="30" placeholder="${tipoCuenta(FCu).ejemplo}" value="${esc(FCu.nombre)}"></label>
      ${FCu.id ? '<p class="texto-ayuda" style="margin:0">Para corregir el saldo usa «Cuadrar» en la cuenta.</p>'
        : `<label class="campo"><span>${cred ? '¿Cuánto debes hoy en la tarjeta?' : '¿Cuánto tienes hoy en esta cuenta?'}</span><input id="cu-valor" class="entrada monto" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" data-in="monto" value="${FCu.valor ? '$' + miles(FCu.valor) : ''}"></label>`}
      ${cred ? `<label class="campo"><span>Cupo total (opcional)</span><input id="cu-cupo" class="entrada" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" data-in="monto" value="${FCu.cupo ? '$' + miles(FCu.cupo) : ''}"></label>
        <div class="dos"><label class="campo"><span>Día de corte</span><select id="cu-corte" class="entrada">${dias(FCu.diaCorte)}</select></label>
        <label class="campo"><span>Día de pago</span><select id="cu-pago" class="entrada">${dias(FCu.diaPago)}</select></label></div>
        <p class="texto-ayuda" style="margin:-8px 0 0">Las compras con la tarjeta son gastos. Pagar la tarjeta es una transferencia desde otra cuenta, así no se cuenta dos veces.</p>`
        : `<label class="casilla"><input id="cu-ahorro" type="checkbox" ${FCu.ahorro ? 'checked' : ''}><span><b>Es plata ahorrada</b>No se cuenta como plata disponible para gastar.</span></label>`}
      <div class="error" id="f-error"></div>
      <button class="btn prim ancho" type="button" data-a="guardarCuenta">${ic('check', 'p')} Guardar</button>
    </div>`);
}
function leerFormCuenta() {
  FCu.nombre = ($('#cu-nombre')?.value || '').trim();
  if ($('#cu-valor')) FCu.valor = Number($('#cu-valor').value.replace(/\D/g, '')) || 0;
  if ($('#cu-cupo')) FCu.cupo = Number($('#cu-cupo').value.replace(/\D/g, '')) || 0;
  if ($('#cu-corte')) FCu.diaCorte = Number($('#cu-corte').value) || 0;
  if ($('#cu-pago')) FCu.diaPago = Number($('#cu-pago').value) || 0;
  if ($('#cu-ahorro')) FCu.ahorro = $('#cu-ahorro').checked;
}
async function guardarCuenta() {
  leerFormCuenta();
  const err = $('#f-error');
  if (!FCu.nombre) { err.textContent = 'Escribe el nombre de la cuenta.'; return; }
  if (S.cuentas.some(c => c.id !== FCu.id && normal(c.nombre) === normal(FCu.nombre))) { err.textContent = 'Ya tienes una cuenta con ese nombre.'; return; }
  const cred = FCu.tipo === 'credito';
  if (cred && (!FCu.diaCorte !== !FCu.diaPago)) { err.textContent = 'Elige el día de corte y el día de pago (o ninguno).'; return; }
  const c = {
    id: FCu.id || nuevoId(), nombre: FCu.nombre, tipo: FCu.tipo, creado: FCu.creado || Date.now(), orden: FCu.orden ?? S.cuentas.length,
    saldoInicial: FCu.id ? FCu.saldoInicial : (cred ? -FCu.valor : FCu.valor), ajustes: FCu.ajustes || [], ...(FCu.cuadrado ? { cuadrado: FCu.cuadrado } : {}),
    ...(cred ? { cupo: FCu.cupo, diaCorte: FCu.diaCorte, diaPago: FCu.diaPago } : { ahorro: !!FCu.ahorro }),
  };
  const i = S.cuentas.findIndex(x => x.id === c.id);
  if (i >= 0) S.cuentas[i] = c; else S.cuentas.push(c);
  await guardarCuentas();
  if (!S.aj.cuentaUsual || !cuentaDe(S.aj.cuentaUsual)) await guardarAjuste('cuentaUsual', cuentaPorDefecto());
  render();
  if (FCu.id) { abrirCuenta(c.id); aviso('Cuenta actualizada'); } else { cerrarHoja(); aviso('Cuenta agregada'); }
}
async function eliminarCuenta(id) {
  const c = cuentaDe(id);
  const n = S.movs.filter(m => m.cuentaId === id).length, nt = S.transf.filter(t => t.desde === id || t.hacia === id).length;
  const ok = await confirmar({
    titulo: `¿Eliminar «${esc(c.nombre)}»?`,
    texto: `${n ? `Tus ${n} ${n === 1 ? 'movimiento se conserva' : 'movimientos se conservan'} (quedan sin cuenta). ` : ''}${nt ? `Se borrarán ${nt} ${nt === 1 ? 'transferencia' : 'transferencias'} de esta cuenta. ` : ''}No se puede deshacer.`,
    boton: 'Eliminar', peligro: true,
  });
  if (!ok) { abrirCuenta(id); return; }
  S.cuentas = S.cuentas.filter(x => x.id !== id);
  S.transf = S.transf.filter(t => t.desde !== id && t.hacia !== id);
  await guardarCuentas();
  await guardarTransf();
  if (S.f.cuenta === id) S.f.cuenta = '';
  render();
  aviso('Cuenta eliminada');
}
// Cuadre: comparar el saldo de la app con el saldo real y ajustar la diferencia.
let CU = null;
function abrirCuadre(id) {
  const c = cuentaDe(id);
  if (!c) return;
  const cred = esCredito(c), s = saldoCuenta(c);
  CU = { id, app: s };
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>Cuadrar «${esc(c.nombre)}»</h2>
      <button class="btn-icono" type="button" data-a="verCuenta" data-id="${c.id}" aria-label="Volver">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <p class="texto-ayuda" style="margin:0">Según la app ${cred ? 'debes' : 'tienes'} <b>${pesos(cred ? Math.max(0, -s) : s)}</b>. Revisa ${cred ? 'el extracto o la app del banco' : c.tipo === 'efectivo' ? 'tu billetera' : 'la app de tu banco'} y escribe el valor real.</p>
      <label class="campo"><span>¿Cuánto ${cred ? 'debes' : 'tienes'} de verdad?</span><input id="cu-real" class="entrada monto" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" data-in="monto"></label>
      <p class="estado-deuda" id="cu-dif" style="margin:0"></p>
      <label class="casilla"><input id="cu-mov" type="checkbox"><span><b>Anotar la diferencia como gasto o ingreso</b>Úsalo si fue un gasto o ingreso que se te olvidó registrar. Si no, solo se corrige el saldo y tus estadísticas no cambian.</span></label>
      <div class="error" id="f-error"></div>
      <button class="btn prim ancho" type="button" data-a="guardarCuadre">${ic('check', 'p')} Cuadrar</button>
    </div>`);
  $('#cu-real').focus();
}
function difCuadre() {
  const c = cuentaDe(CU.id), v = Number(($('#cu-real')?.value || '').replace(/\D/g, '')) || 0;
  return (esCredito(c) ? -v : v) - CU.app;
}
function mostrarDifCuadre() {
  if (!$('#cu-real').value) { $('#cu-dif').textContent = ''; return; }
  const d = difCuadre();
  $('#cu-dif').textContent = d === 0 ? 'Está cuadrada: no hay diferencia.' : d < 0 ? `Hay ${pesos(-d)} menos de lo que dice la app.` : `Hay ${pesos(d)} más de lo que dice la app.`;
}
async function guardarCuadre() {
  const c = cuentaDe(CU.id), err = $('#f-error');
  if (!$('#cu-real').value) { err.textContent = 'Escribe el valor real.'; return; }
  const d = difCuadre(), hoy = hoyISO();
  if (d !== 0) {
    if ($('#cu-mov').checked) {
      const tipo = d < 0 ? 'gasto' : 'ingreso';
      const cat = catsDe(tipo).find(x => /^otros/i.test(x.nombre)) || catsDe(tipo).slice(-1)[0];
      const m = { id: nuevoId(), tipo, monto: Math.abs(d), fecha: hoy, categoriaId: cat ? cat.id : '', nota: 'Diferencia al cuadrar ' + c.nombre, creado: Date.now(), cuentaId: c.id };
      await DB.poner('movimientos', m);
      S.movs.push(m);
      ordenarMovs();
    } else {
      c.ajustes = [...(c.ajustes || []), { id: nuevoId(), fecha: hoy, monto: d, nota: 'Cuadre', creado: Date.now() }];
    }
  }
  S.cuentas = S.cuentas.map(x => (x.id === c.id ? { ...c, cuadrado: hoy } : x));
  await guardarCuentas();
  render();
  abrirCuenta(c.id);
  aviso(d === 0 ? 'Tu cuenta está cuadrada' : 'Cuenta cuadrada');
}
async function quitarAjuste(cid, aid) {
  const c = cuentaDe(cid), a = (c.ajustes || []).find(x => x.id === aid);
  if (!a) return;
  const ok = await confirmar({ titulo: '¿Quitar este ajuste?', texto: `El ajuste de ${a.monto > 0 ? '+' : '-'}${pesos(a.monto)} del ${fechaCorta(a.fecha)}. El saldo de la cuenta volverá a cambiar.`, boton: 'Quitar', peligro: true });
  if (ok) {
    S.cuentas = S.cuentas.map(x => (x.id === cid ? { ...x, ajustes: x.ajustes.filter(y => y.id !== aid) } : x));
    await guardarCuentas();
    render();
  }
  abrirCuenta(cid);
}
function abrirTransferencia(desdeId, hastaId, monto, nota) {
  const otras = cuentasOrden();
  const desde = desdeId || cuentaPorDefecto(true);
  const hacia = hastaId || (otras.find(c => c.id !== desde) || {}).id || '';
  F = { id: null, tipo: 'transferencia', monto: monto || 0, fecha: hoyISO(), nota: nota || '', desde, hacia };
  pintarFormMov();
  if (!monto) $('#f-monto')?.focus();
}
function pagarTarjeta(id) {
  const c = cuentaDe(id), e = c && estadoTarjeta(c);
  if (!e) return;
  // Sale de la cuenta usual si alcanza; si no, de la que tenga más plata.
  const usual = cuentaDe(cuentaPorDefecto(true));
  const libres = cuentasOrden().filter(x => !esCredito(x) && !x.ahorro);
  const desde = usual && !esCredito(usual) && saldoCuenta(usual) >= e.porPagar ? usual
    : libres.reduce((m, x) => (!m || saldoCuenta(x) > saldoCuenta(m) ? x : m), null);
  abrirTransferencia(desde ? desde.id : '', c.id, e.porPagar, 'Pago de ' + c.nombre);
}
async function guardarTransferencia() {
  const err = $('#f-error');
  if (!F.monto) { err.textContent = 'Escribe el monto.'; $('#f-monto').focus(); return; }
  if (!F.desde || !F.hacia) { err.textContent = 'Elige de qué cuenta sale y a cuál llega.'; return; }
  if (F.desde === F.hacia) { err.textContent = 'Elige dos cuentas distintas.'; return; }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(F.fecha)) { err.textContent = 'Elige una fecha válida.'; return; }
  const t = { id: F.id || nuevoId(), desde: F.desde, hacia: F.hacia, monto: F.monto, fecha: F.fecha, nota: F.nota, creado: F.creado || Date.now() };
  const i = S.transf.findIndex(x => x.id === t.id);
  if (i >= 0) S.transf[i] = t; else S.transf.push(t);
  await guardarTransf();
  cerrarHoja();
  render();
  aviso(F.id ? 'Transferencia actualizada' : 'Transferencia guardada');
}
async function eliminarTransferencia() {
  const t = S.transf.find(x => x.id === F.id);
  const ok = await confirmar({ titulo: '¿Eliminar esta transferencia?', texto: `${pesos(t.monto)} de ${esc(cuentaDe(t.desde)?.nombre || 'otra cuenta')} a ${esc(cuentaDe(t.hacia)?.nombre || 'otra cuenta')}. No se puede deshacer.`, boton: 'Eliminar', peligro: true });
  if (!ok) { abrirFormMov({ ...t, tipo: 'transferencia' }); return; }
  S.transf = S.transf.filter(x => x.id !== t.id);
  await guardarTransf();
  render();
  aviso('Transferencia eliminada');
}

/* ================= Me deben (plata que prestaste) ================= */
// Prestar y recibir lo prestado no cuenta como gasto ni ingreso: solo se lleva la cuenta de quién te debe.
const cobradoDe = p => (p.cobros || []).reduce((s, c) => s + c.monto, 0);
const porCobrar = p => Math.max(0, p.monto - cobradoDe(p));
const BURBUJA_PRESTAMO = listo => `<span class="burbuja" style="background:${listo ? '#e8f5ea' : '#257de0'};color:${listo ? 'var(--texto-ingreso)' : '#fff'}">${ic(listo ? 'check' : 'familia')}</span>`;
function textoVencePrestamo(p) {
  if (!p.vence) return '';
  const d = diasEntre(hoyISO(), p.vence);
  if (d < 0) return `Debía pagarte el ${fechaCorta(p.vence)}`;
  if (d === 0) return 'Debe pagarte hoy';
  return `Te paga el ${fechaCorta(p.vence)}${d <= 7 ? ' (' + enDias(d) + ')' : ''}`;
}
function filaPrestamo(p) {
  const falta = porCobrar(p), cob = cobradoDe(p), pr = p.monto ? Math.min(1, cob / p.monto) : 1;
  const vencido = falta && p.vence && p.vence < hoyISO();
  return `<button class="ppto" type="button" data-a="verPrestamo" data-id="${p.id}">
    <div class="fila">${BURBUJA_PRESTAMO(!falta)}
      <span class="nom">${esc(p.nombre)}</span><span class="cnt" style="color:var(--tinta);font-weight:600;font-size:15px">${falta ? pesos(falta) : 'Saldado'}</span></div>
    <div class="pista"><span style="width:${pr * 100}%"></span></div>
    <div class="estado">${falta ? `Te ha devuelto ${pesos(cob)} de ${pesos(p.monto)}` : `Te devolvió ${pesos(p.monto)}`}</div>
    ${falta && p.vence ? `<div class="estado ${vencido ? 'pasado' : ''}">${vencido ? ic('alerta', 'p') + ' ' : ''}${textoVencePrestamo(p)}</div>` : ''}
  </button>`;
}
function htmlMeDeben() {
  const boton = `<button class="btn prim ancho" type="button" data-a="nuevoPrestamo">${ic('mas', 'p')} Nuevo préstamo</button>`;
  if (!S.prestamos.length) {
    return `<div class="tarjeta">${vacio('Nadie te debe plata', 'Anota lo que prestas y, cada vez que te devuelvan una parte, regístralo. Así no se te olvida quién te debe ni cuánto.', 'familia')}${boton}</div>`;
  }
  const activos = S.prestamos.filter(p => porCobrar(p) > 0).sort((a, b) => (a.vence || '9999').localeCompare(b.vence || '9999') || porCobrar(b) - porCobrar(a));
  const saldados = S.prestamos.filter(p => porCobrar(p) <= 0).sort((a, b) => (b.creado || 0) - (a.creado || 0));
  const total = activos.reduce((s, p) => s + porCobrar(p), 0);
  const original = activos.reduce((s, p) => s + p.monto, 0), cobrado = activos.reduce((s, p) => s + cobradoDe(p), 0);
  let h = `<section class="tarjeta saldo"><div class="etq">Te deben en total</div><div class="cifra">${pesos(total)}</div>
    ${original ? `<div class="pista" style="margin:0 0 6px"><span style="width:${(cobrado / original) * 100}%"></span></div>
      <div class="estado-deuda">Te han devuelto ${pesos(cobrado)} de ${pesos(original)}</div>`
      : `<div class="estado-deuda">${ic('check', 'p')} Todos te pagaron.</div>`}
  </section>
  <div style="margin-bottom:14px">${boton}</div>`;
  if (activos.length) h += `<section class="tarjeta"><h2>Por cobrar <span class="nota">${activos.length}</span></h2>${activos.map(filaPrestamo).join('')}</section>`;
  if (saldados.length) h += `<section class="tarjeta"><h2>Saldados <span class="nota">${saldados.length}</span></h2>${saldados.map(filaPrestamo).join('')}</section>`;
  return h;
}
function htmlPorCobrar() {
  const hoy = hoyISO(), lim = sumarDias(hoy, 7);
  const items = S.prestamos.filter(p => porCobrar(p) > 0 && p.vence && p.vence <= lim).sort((a, b) => a.vence.localeCompare(b.vence));
  if (!items.length) return '';
  return `<section class="tarjeta"><h2>Te deben devolver <button class="enlace" type="button" data-a="irDeben">Ver todo</button></h2>
    ${items.slice(0, 3).map(p => `<button class="opcion" type="button" data-a="verPrestamo" data-id="${p.id}">${BURBUJA_PRESTAMO(false)}
      <span class="txt"><div class="t1">${esc(p.nombre)}</div><div class="t2 ${p.vence < hoy ? 'vencido' : ''}">${textoVencePrestamo(p)}</div></span>
      <span class="monto">${pesos(porCobrar(p))}</span></button>`).join('')}</section>`;
}
function abrirPrestamo(id) {
  const p = S.prestamos.find(x => x.id === id);
  if (!p) { cerrarHoja(); return; }
  const cob = cobradoDe(p), falta = porCobrar(p), pr = p.monto ? Math.min(1, cob / p.monto) : 1;
  const cobros = (p.cobros || []).slice().sort((a, b) => b.fecha.localeCompare(a.fecha) || (b.creado || 0) - (a.creado || 0));
  const vencido = falta && p.vence && p.vence < hoyISO();
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>${esc(p.nombre)}</h2>
      <button class="btn-icono" type="button" data-a="cerrar" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <div class="saldo">
        <div class="etq">${falta ? 'Falta que te devuelva' : 'Préstamo saldado'}</div>
        <div class="cifra" style="margin-bottom:8px">${pesos(falta)}</div>
        <div class="pista" style="margin:0 0 6px"><span style="width:${pr * 100}%"></span></div>
        <div class="estado-deuda">Te ha devuelto ${pesos(cob)} de ${pesos(p.monto)} · prestado el ${fechaCorta(p.fecha)}</div>
        ${falta && p.vence ? `<p class="estado-deuda ${vencido ? 'vencido' : ''}" style="margin:6px 0 0">${vencido ? ic('alerta', 'p') + ' ' : ''}${textoVencePrestamo(p)}</p>` : ''}
        ${p.nota ? `<p class="texto-ayuda" style="margin:8px 0 0">${esc(p.nota)}</p>` : ''}
      </div>
      ${falta ? `<button class="btn prim ancho" type="button" data-a="nuevoCobro" data-id="${p.id}">${ic('ingreso', 'p')} Registrar lo que te devolvió</button>` : ''}
      <div class="campo"><span>Devoluciones</span>
        ${cobros.length ? `<ul class="lista">${cobros.map(c => `<li><button class="mov" type="button" data-a="editarCobro" data-id="${p.id}" data-ap="${c.id}">
          <span class="burbuja" style="background:#e8f5ea;color:var(--texto-ingreso)">${ic('check')}</span>
          <span class="txt"><div class="t1">${pesos(c.monto)}</div><div class="t2">${esc([fechaCorta(c.fecha), c.nota].filter(Boolean).join(' · '))}</div></span>${ic('der')}</button></li>`).join('')}</ul>`
          : '<p class="texto-ayuda" style="margin:0">Aún no te ha devuelto nada.</p>'}
      </div>
      <div class="acciones">
        <button class="btn sec" type="button" data-a="editarPrestamo" data-id="${p.id}">${ic('lapiz', 'p')} Editar</button>
        <button class="btn peligro" type="button" data-a="eliminarPrestamo" data-id="${p.id}">${ic('basura', 'p')} Eliminar</button>
      </div>
    </div>`);
}
let FP = null;
function abrirFormPrestamo(p) {
  FP = p ? { ...p } : { id: null, nombre: '', monto: 0, fecha: hoyISO(), vence: '', nota: '', cobros: [] };
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>${FP.id ? 'Editar préstamo' : 'Nuevo préstamo'}</h2>
      <button class="btn-icono" type="button" data-a="${FP.id ? 'verPrestamo' : 'cerrar'}" data-id="${FP.id || ''}" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <label class="campo"><span>¿A quién le prestaste?</span><input id="p-nombre" class="entrada" type="text" maxlength="50" placeholder="Ej.: Juan, mi hermana" value="${esc(FP.nombre)}"></label>
      <label class="campo"><span>¿Cuánto le prestaste?</span><input id="p-monto" class="entrada monto" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" data-in="monto" value="${FP.monto ? '$' + miles(FP.monto) : ''}"></label>
      ${FP.id ? '' : `<label class="campo"><span>¿Ya te devolvió una parte? (opcional)</span><input id="p-devuelto" class="entrada" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" data-in="monto"></label>`}
      <div class="dos">
        <label class="campo"><span>Fecha del préstamo</span><input id="p-fecha" class="entrada" type="date" value="${FP.fecha}"></label>
        <label class="campo"><span>¿Cuándo te paga?</span><input id="p-vence" class="entrada" type="date" value="${FP.vence || ''}"></label>
      </div>
      ${S.cuentas.length ? `<div class="campo"><span>¿De qué cuenta salió la plata?</span>${chipsCuentas('prest', FP.id ? FP.cuentaId : cuentaPorDefecto(true), { ninguna: 'Ninguna', sinCredito: true })}</div>` : ''}
      <label class="campo"><span>Nota (opcional)</span><input id="p-nota" class="entrada" type="text" maxlength="120" placeholder="Ej.: para el arreglo de la moto" value="${esc(FP.nota)}"></label>
      <p class="texto-ayuda" style="margin:0">La fecha de pago es opcional. Prestar plata y recibirla de vuelta no cuenta como gasto ni como ingreso.</p>
      <div class="error" id="f-error"></div>
      <button class="btn prim ancho" type="button" data-a="guardarPrestamo">${ic('check', 'p')} Guardar</button>
    </div>`);
  if (!FP.id) $('#p-nombre').focus();
}
async function guardarPrestamo() {
  const err = $('#f-error');
  const nombre = $('#p-nombre').value.trim();
  const monto = Number($('#p-monto').value.replace(/\D/g, '')) || 0;
  const devuelto = $('#p-devuelto') ? Number($('#p-devuelto').value.replace(/\D/g, '')) || 0 : 0;
  const fecha = $('#p-fecha').value || hoyISO();
  const vence = $('#p-vence').value || '';
  const nota = $('#p-nota').value.trim();
  if (!nombre) { err.textContent = 'Escribe a quién le prestaste.'; return; }
  if (!monto) { err.textContent = 'Escribe cuánto le prestaste.'; return; }
  const cobrado = FP.id ? cobradoDe(FP) : devuelto;
  if (cobrado > monto) { err.textContent = `El monto no puede ser menor a lo que ya te devolvió (${pesos(cobrado)}).`; return; }
  const p = { id: FP.id || nuevoId(), nombre, monto, fecha, vence, nota, creado: FP.creado || Date.now(), cobros: FP.cobros || [] };
  const cuentaP = S.cuentas.length ? SEL.prest : FP.cuentaId;
  if (cuentaDe(cuentaP)) p.cuentaId = cuentaP;
  if (!FP.id && devuelto) p.cobros = [{ id: nuevoId(), monto: devuelto, fecha, nota: 'Devuelto antes de registrarlo', creado: Date.now(), inicial: true }];
  const i = S.prestamos.findIndex(x => x.id === p.id);
  if (i >= 0) S.prestamos[i] = p; else S.prestamos.push(p);
  await guardarPrestamos();
  render();
  if (FP.id) { abrirPrestamo(p.id); aviso('Préstamo actualizado'); } else { cerrarHoja(); aviso('Préstamo agregado'); }
}
async function eliminarPrestamo(id) {
  const p = S.prestamos.find(x => x.id === id);
  const ok = await confirmar({ titulo: `¿Eliminar el préstamo a «${esc(p.nombre)}»?`, texto: 'Se borrará con sus devoluciones. No se puede deshacer.', boton: 'Eliminar', peligro: true });
  if (!ok) { abrirPrestamo(id); return; }
  S.prestamos = S.prestamos.filter(x => x.id !== id);
  await guardarPrestamos();
  render();
  aviso('Préstamo eliminado');
}
let FCo = null;
function abrirFormCobro(prestamoId, cobroId) {
  const p = S.prestamos.find(x => x.id === prestamoId);
  if (!p) return;
  const c = cobroId ? (p.cobros || []).find(x => x.id === cobroId) : null;
  FCo = c ? { ...c, prestamoId } : { id: null, prestamoId, monto: 0, fecha: hoyISO(), nota: '' };
  const tope = porCobrar(p) + (c ? c.monto : 0);
  abrirHoja(`<div class="agarre"></div>
    <div class="hoja-cab"><h2>${c ? 'Editar devolución' : 'Te devolvió'}</h2>
      <button class="btn-icono" type="button" data-a="verPrestamo" data-id="${p.id}" aria-label="Volver">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      <p class="texto-ayuda" style="margin:0">«${esc(p.nombre)}» · ${c ? 'máximo' : 'te debe'} ${pesos(tope)}</p>
      <input id="co-monto" class="entrada monto" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" aria-label="Monto devuelto" data-in="monto" value="${FCo.monto ? '$' + miles(FCo.monto) : ''}">
      <div class="chips" style="margin:-6px 0 0"><button class="chip" type="button" data-a="cobroTodo" data-v="${tope}">Todo (${pesos(tope)})</button></div>
      <label class="campo"><span>Fecha</span><input id="co-fecha" class="entrada" type="date" value="${FCo.fecha}"></label>
      ${S.cuentas.length ? `<div class="campo"><span>¿A qué cuenta te llegó?</span>${chipsCuentas('cobro', FCo.id ? FCo.cuentaId : cuentaPorDefecto(true), { ninguna: 'Ninguna', sinCredito: true })}</div>` : ''}
      <label class="campo"><span>Nota (opcional)</span><input id="co-nota" class="entrada" type="text" maxlength="80" placeholder="Ej.: por Nequi" value="${esc(FCo.nota)}"></label>
      <div class="error" id="f-error"></div>
      <div class="acciones">
        ${c ? `<button class="btn peligro" type="button" data-a="eliminarCobro">${ic('basura', 'p')} Eliminar</button>` : ''}
        <button class="btn prim" type="button" data-a="guardarCobro">${ic('check', 'p')} Guardar</button>
      </div>
    </div>`);
  if (!c) $('#co-monto').focus();
}
async function guardarCobro() {
  const err = $('#f-error');
  const p = S.prestamos.find(x => x.id === FCo.prestamoId);
  const viejo = FCo.id ? (p.cobros || []).find(x => x.id === FCo.id) : null;
  const tope = porCobrar(p) + (viejo ? viejo.monto : 0);
  const monto = Number($('#co-monto').value.replace(/\D/g, '')) || 0;
  if (!monto) { err.textContent = 'Escribe cuánto te devolvió.'; return; }
  if (monto > tope) { err.textContent = `Es más de lo que te debe (${pesos(tope)}).`; return; }
  const c = { id: FCo.id || nuevoId(), monto, fecha: $('#co-fecha').value || hoyISO(), nota: $('#co-nota').value.trim(), creado: FCo.creado || Date.now(), ...(FCo.inicial ? { inicial: true } : {}) };
  const cuentaC = S.cuentas.length ? SEL.cobro : FCo.cuentaId;
  if (cuentaDe(cuentaC)) c.cuentaId = cuentaC;
  const p2 = { ...p, cobros: FCo.id ? p.cobros.map(x => (x.id === c.id ? c : x)) : [...(p.cobros || []), c] };
  S.prestamos = S.prestamos.map(x => (x.id === p2.id ? p2 : x));
  await guardarPrestamos();
  render();
  abrirPrestamo(p2.id);
  aviso(porCobrar(p2) <= 0 ? 'Te pagó todo' : 'Devolución guardada');
}
async function eliminarCobro() {
  const p = S.prestamos.find(x => x.id === FCo.prestamoId);
  const c = p.cobros.find(x => x.id === FCo.id);
  const ok = await confirmar({ titulo: '¿Eliminar esta devolución?', texto: `${pesos(c.monto)} del ${fechaCorta(c.fecha)}. No se puede deshacer.`, boton: 'Eliminar', peligro: true });
  if (!ok) { abrirFormCobro(p.id, c.id); return; }
  const p2 = { ...p, cobros: p.cobros.filter(x => x.id !== c.id) };
  S.prestamos = S.prestamos.map(x => (x.id === p2.id ? p2 : x));
  await guardarPrestamos();
  render();
  abrirPrestamo(p2.id);
  aviso('Eliminado');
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
  <section class="tarjeta"><h2>Cuentas</h2>
    ${S.cuentas.length ? cuentasOrden().map(c => filaCuenta(c, pesos)).join('') : '<p class="texto-ayuda">Agrega tu efectivo, Nequi, Daviplata, banco o tarjeta de crédito. Al registrar un gasto eliges de dónde salió la plata y aquí ves cuánto queda en cada una.</p>'}
    <button class="btn sec ancho" type="button" data-a="nuevaCuenta" style="margin-top:10px">${ic('mas', 'p')} Nueva cuenta</button>
  </section>
  ${htmlFavsAjustes()}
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

  <section class="tarjeta"><h2>Estadísticas</h2>
    <button class="opcion" type="button" data-a="clasificar" style="border-top:0"><span class="burbuja" style="background:var(--acento-suave);color:var(--acento)">${ic('grafica')}</span>
      <span class="txt"><div class="t1">Regla 50/30/20</div><div class="t2">Elige qué categorías son necesidad, gusto o ahorro</div></span>${ic('der')}</button>
    <button class="opcion" type="button" data-a="umbralHormiga"><span class="burbuja" style="background:var(--acento-suave);color:var(--acento)">${ic('cafe')}</span>
      <span class="txt"><div class="t1">Gastos hormiga</div><div class="t2">Gastos de ${pesos(umbralHormiga())} o menos</div></span>${ic('der')}</button>
    <button class="opcion" type="button" data-a="uvt"><span class="burbuja" style="background:var(--acento-suave);color:var(--acento)">${ic('recibo')}</span>
      <span class="txt"><div class="t1">Tope de declaración de renta</div><div class="t2">UVT ${pesos(uvt())} · tope ${pesos(topeRenta())}</div></span>${ic('der')}</button>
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
    <p class="texto-ayuda">${cuantos(S.movs.length, 'movimiento', 'movimientos')}, ${cuantos(S.deudas.length, 'deuda', 'deudas')} y ${S.cats.length} categorías guardados en este teléfono.</p>
    <button class="opcion peligro" type="button" data-a="borrarTodo"><span class="burbuja" style="background:var(--peligro-suave);color:#b42324">${ic('basura')}</span>
      <span class="txt"><div class="t1">Borrar todos los datos</div><div class="t2">Elimina movimientos, compromisos y categorías de este teléfono</div></span></button>
  </section>
  <p class="texto-ayuda" style="text-align:center">Mis gastos · versión ${VERSION_APP}</p>`;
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
function aviso(texto, deshacer) {
  const a = $('#aviso');
  a.innerHTML = ic('check', 'p') + '<span>' + esc(texto) + '</span>' + (deshacer ? '<button type="button">Deshacer</button>' : '');
  a.classList.toggle('accion', !!deshacer);
  if (deshacer) a.querySelector('button').onclick = () => { a.classList.remove('on', 'accion'); clearTimeout(temporizadorAviso); deshacer(); };
  a.classList.add('on');
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => a.classList.remove('on', 'accion'), deshacer ? 5000 : 2200);
}

/* ================= Formulario de movimiento ================= */
let F = null;
function abrirFormMov(m) {
  F = m ? { ...m } : { id: null, tipo: 'gasto', monto: 0, fecha: hoyISO(), categoriaId: '', nota: '', cuentaId: cuentaPorDefecto() };
  F.sinCuentaAntes = !!(m && m.id && m.tipo !== 'transferencia' && !cuentaDe(m.cuentaId));
  pintarFormMov();
  if (!m) $('#f-monto')?.focus();
}
function pintarFormMov() {
  const transf = F.tipo === 'transferencia';
  const cats = transf ? [] : catsDe(F.tipo);
  const puedeTransf = S.cuentas.length >= 2 && !F.id && !F.fijoId && !F.deudaId;
  const titulo = transf ? (F.id ? 'Editar transferencia' : 'Transferir entre cuentas')
    : F.id ? 'Editar movimiento' : F.fijoId ? (F.tipo === 'ingreso' ? 'Registrar ingreso' : 'Registrar pago') : F.tipo === 'gasto' ? 'Nuevo gasto' : 'Nuevo ingreso';
  const segmento = transf && F.id ? '' : `<div class="segmento ${puedeTransf ? 'tres' : ''}">
        <button type="button" class="${F.tipo === 'gasto' ? 'on' : ''}" data-a="fTipo" data-v="gasto">${ic('gasto', 'p')} Gasto</button>
        <button type="button" class="${F.tipo === 'ingreso' ? 'on' : ''}" data-a="fTipo" data-v="ingreso">${ic('ingreso', 'p')} Ingreso</button>
        ${puedeTransf ? `<button type="button" class="${transf ? 'on' : ''}" data-a="fTipo" data-v="transferencia">${ic('flechas', 'p')} Mover</button>` : ''}
      </div>`;
  const cuerpo = transf
    ? `<div class="campo"><span>¿De qué cuenta sale?</span>${chipsCuentas('desde', F.desde)}</div>
      <div class="campo"><span>¿A qué cuenta llega?</span>${chipsCuentas('hacia', F.hacia)}</div>
      <p class="texto-ayuda" style="margin:0">${ic('info', 'p')} Mover plata entre tus cuentas (o pagar la tarjeta) no cuenta como gasto ni como ingreso.</p>`
    : `<div class="campo"><span>Categoría</span>
        <div class="rejilla-cat">${cats.map(c => `<button type="button" class="opc-cat ${F.categoriaId === c.id ? 'on' : ''}" data-a="fCat" data-id="${c.id}">${burbuja(c)}<span>${esc(c.nombre)}</span></button>`).join('')}</div>
      </div>
      ${S.cuentas.length ? `<div class="campo"><span>${F.tipo === 'gasto' ? '¿Con qué pagaste?' : '¿A qué cuenta llegó?'}</span>${chipsCuentas('mov', cuentaDe(F.cuentaId) ? F.cuentaId : '', { ninguna: F.sinCuentaAntes ? 'Sin cuenta' : '', sinCredito: F.tipo === 'ingreso' })}</div>` : ''}
      ${F.fijoId && S.fijos.some(x => x.id === F.fijoId) ? `<p class="texto-ayuda" style="margin:0">${ic('calendario', 'p')} Pago del gasto fijo «${esc(S.fijos.find(x => x.id === F.fijoId).nombre)}». Si este mes el valor cambió, corrígelo antes de guardar.</p>` : ''}
      ${F.fijoId && S.ingFijos.some(x => x.id === F.fijoId) ? `<p class="texto-ayuda" style="margin:0">${ic('calendario', 'p')} Pago de tu ingreso fijo «${esc(S.ingFijos.find(x => x.id === F.fijoId).nombre)}». Si esta vez llegó otro valor, corrígelo antes de guardar.</p>` : ''}
      ${F.deudaId && S.deudas.some(d => d.id === F.deudaId) ? `<p class="texto-ayuda" style="margin:0">${ic('recibo', 'p')} Es un aporte a «${esc(S.deudas.find(d => d.id === F.deudaId).nombre)}». Si cambias el monto o la fecha, el aporte también cambia.</p>` : ''}`;
  const html = `<div class="agarre"></div>
    <div class="hoja-cab"><h2>${titulo}</h2>
      <button class="btn-icono" type="button" data-a="cerrar" aria-label="Cerrar">${ic('cerrar')}</button></div>
    <div class="hoja-cuerpo">
      ${!F.id && !F.fijoId && !F.deudaId && !transf ? htmlFavsForm() : ''}
      ${segmento}
      <input id="f-monto" class="entrada monto" type="text" inputmode="numeric" autocomplete="off" placeholder="$0" aria-label="Monto en pesos" data-in="monto" value="${F.monto ? '$' + miles(F.monto) : ''}">
      ${cuerpo}
      <label class="campo"><span>Fecha</span><input id="f-fecha" class="entrada" type="date" value="${F.fecha}" max="2100-12-31"></label>
      <label class="campo"><span>Nota (opcional)</span><input id="f-nota" class="entrada" type="text" maxlength="120" placeholder="${transf ? 'Ej.: retiro del cajero' : F.tipo === 'gasto' ? 'Ej.: almuerzo con amigos' : 'Ej.: pago de la quincena'}" value="${esc(F.nota)}" enterkeyhint="done"></label>
      ${!F.id && !F.fijoId && !F.deudaId && !transf ? `<label class="casilla"><input id="f-fav" type="checkbox" ${F.fav ? 'checked' : ''}><span><b>Guardar también como favorito</b>La próxima vez lo registras con un solo toque.</span></label>` : ''}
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
  if ($('#f-fav')) F.fav = $('#f-fav').checked;
  if (F.tipo === 'transferencia') { F.desde = SEL.desde || ''; F.hacia = SEL.hacia || ''; }
  else if (S.cuentas.length && $('#hoja .chips-cuenta')) F.cuentaId = SEL.mov || '';
}
async function guardarMov() {
  leerFormMov();
  if (F.tipo === 'transferencia') { guardarTransferencia(); return; }
  const err = $('#f-error');
  if (!F.monto) { err.textContent = 'Escribe el monto.'; $('#f-monto').focus(); return; }
  if (!F.categoriaId) { err.textContent = 'Elige una categoría.'; return; }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(F.fecha)) { err.textContent = 'Elige una fecha válida.'; return; }
  if (S.cuentas.length && !F.cuentaId && !F.sinCuentaAntes) { err.textContent = F.tipo === 'gasto' ? 'Elige con qué pagaste.' : 'Elige a qué cuenta llegó.'; return; }
  const nuevo = !F.id;
  const m = { id: F.id || nuevoId(), tipo: F.tipo, monto: F.monto, fecha: F.fecha, categoriaId: F.categoriaId, nota: F.nota, creado: F.creado || Date.now() };
  if (F.deudaId) m.deudaId = F.deudaId;
  if (F.fijoId) m.fijoId = F.fijoId;
  if (cuentaDe(F.cuentaId)) m.cuentaId = F.cuentaId;
  try { await DB.poner('movimientos', m); } catch (e) { err.textContent = 'No se pudo guardar. Intenta de nuevo.'; return; }
  if (nuevo && m.cuentaId && m.cuentaId !== S.aj.cuentaUsual) guardarAjuste('cuentaUsual', m.cuentaId);
  const favNuevo = nuevo && F.fav && !m.fijoId && !m.deudaId ? await agregarFav(m) : false;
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
  aviso(nuevo ? (m.tipo === 'gasto' ? 'Gasto guardado' : 'Ingreso guardado') + (favNuevo ? ' y agregado a favoritos' : '') : 'Cambios guardados');
}
async function eliminarMov() {
  if (F.tipo === 'transferencia') { eliminarTransferencia(); return; }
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
        <input id="c-ppto" class="entrada" type="text" inputmode="numeric" placeholder="Sin presupuesto" data-in="monto" value="${FC.presupuesto ? '$' + miles(FC.presupuesto) : ''}"></label>
        <div class="campo"><span>Para la regla 50/30/20 es</span><div class="segmento tres">${Object.entries(GRUPOS).map(([k, G]) => `<button type="button" class="${grupoDe(FC) === k ? 'on' : ''}" data-a="cGrupo" data-v="${k}">${G.corto}</button>`).join('')}</div></div>` : ''}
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
  const c = { id: FC.id || nuevoId(), tipo: FC.tipo, nombre: FC.nombre, icono: FC.icono, color: FC.color, presupuesto: FC.tipo === 'gasto' ? FC.presupuesto : 0, orden: FC.orden ?? (Math.max(0, ...S.cats.map(x => x.orden ?? 0)) + 1), ...(FC.tipo === 'gasto' && GRUPOS[FC.grupo] ? { grupo: FC.grupo } : {}) };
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
  const datos = {
    app: 'mis-gastos', version: 6, fecha: new Date().toISOString(), categorias: S.cats, movimientos: S.movs, deudas: S.deudas, fijos: S.fijos, metas: S.metas,
    presupuestoGeneral: S.aj.presupuestoGeneral || 0, ingresosFijos: S.ingFijos, prestamos: S.prestamos, cuentas: S.cuentas, transferencias: S.transf,
    favoritos: S.favs, umbralHormiga: S.aj.umbralHormiga || 0, uvt: S.aj.uvt || 0,
  };
  const ok = await entregarArchivo(`mis-gastos-copia-${hoyISO()}.json`, JSON.stringify(datos), 'application/json');
  if (ok) { await guardarAjuste('ultimaCopia', Date.now()); render(); aviso('Copia lista'); }
}
async function exportarCSV() {
  if (!S.movs.length) { aviso('No hay movimientos para exportar'); return; }
  const celda = v => { const s = String(v ?? ''); return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const filas = [['Fecha', 'Tipo', 'Categoría', 'Monto', 'Nota', 'Cuenta']];
  S.movs.slice().reverse().forEach(m => filas.push([m.fecha, m.tipo === 'ingreso' ? 'Ingreso' : 'Gasto', catDe(m.categoriaId).nombre, m.tipo === 'ingreso' ? m.monto : -m.monto, m.nota, cuentaDe(m.cuentaId)?.nombre || '']));
  S.transf.slice().sort((a, b) => a.fecha.localeCompare(b.fecha)).forEach(t => filas.push([t.fecha, 'Transferencia', '', t.monto, t.nota, (cuentaDe(t.desde)?.nombre || '') + ' → ' + (cuentaDe(t.hacia)?.nombre || '')]));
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
    ...(c.tipo === 'gasto' && GRUPOS[c.grupo] ? { grupo: c.grupo } : {}),
  }));
  const movs = d.movimientos.filter(m => m && typeof m.id === 'string' && (m.tipo === 'gasto' || m.tipo === 'ingreso') && /^\d{4}-\d{2}-\d{2}$/.test(m.fecha) && Number(m.monto) > 0).map(m => ({
    id: m.id, tipo: m.tipo, monto: Math.round(Number(m.monto)), fecha: m.fecha, categoriaId: String(m.categoriaId || ''), nota: String(m.nota || '').slice(0, 120), creado: Number(m.creado) || 0,
    ...(typeof m.deudaId === 'string' && m.deudaId ? { deudaId: m.deudaId } : {}),
    ...(typeof m.fijoId === 'string' && m.fijoId ? { fijoId: m.fijoId } : {}),
    ...(typeof m.cuentaId === 'string' && m.cuentaId ? { cuentaId: m.cuentaId } : {}),
  }));
  const fechaOk = f => /^\d{4}-\d{2}-\d{2}$/.test(f);
  const entero = (v, min, max) => Math.min(max, Math.max(min, Math.round(Number(v) || 0)));
  const meses = v => (Array.isArray(v) ? v : []).filter(o => /^\d{4}-\d{2}$/.test(o));
  const deudas = (Array.isArray(d.deudas) ? d.deudas : []).filter(x => x && typeof x.id === 'string' && typeof x.nombre === 'string' && Number(x.monto) > 0).map(x => ({
    id: x.id, nombre: x.nombre.slice(0, 50), monto: Math.round(Number(x.monto)), fecha: fechaOk(x.fecha) ? x.fecha : hoyISO(), nota: String(x.nota || '').slice(0, 120), creado: Number(x.creado) || 0,
    aportes: (Array.isArray(x.aportes) ? x.aportes : []).filter(a => a && typeof a.id === 'string' && Number(a.monto) > 0 && fechaOk(a.fecha)).map(a => ({
      id: a.id, monto: Math.round(Number(a.monto)), fecha: a.fecha, nota: String(a.nota || '').slice(0, 80), creado: Number(a.creado) || 0, movId: typeof a.movId === 'string' ? a.movId : '', ...(a.inicial === true ? { inicial: true } : {}),
    })),
    cuota: entero(x.cuota, 0, 1e12), diaPago: entero(x.diaPago, 0, 31), omitidos: meses(x.omitidos),
  }));
  const ingresosFijos = (Array.isArray(d.ingresosFijos) ? d.ingresosFijos : []).filter(x => x && typeof x.id === 'string' && typeof x.nombre === 'string' && Number(x.monto) > 0).map(x => {
    const dias = [...new Set((Array.isArray(x.dias) ? x.dias : []).map(n => entero(n, 1, 31)))].sort((a, b) => a - b).slice(0, 2);
    return {
      id: x.id, nombre: x.nombre.slice(0, 40), monto: Math.round(Number(x.monto)), dias: dias.length ? dias : [30], categoriaId: String(x.categoriaId || ''),
      omitidos: (Array.isArray(x.omitidos) ? x.omitidos : []).filter(fechaOk), creado: Number(x.creado) || 0,
    };
  });
  const prestamos = (Array.isArray(d.prestamos) ? d.prestamos : []).filter(x => x && typeof x.id === 'string' && typeof x.nombre === 'string' && Number(x.monto) > 0).map(x => ({
    id: x.id, nombre: x.nombre.slice(0, 50), monto: Math.round(Number(x.monto)), fecha: fechaOk(x.fecha) ? x.fecha : hoyISO(), vence: fechaOk(x.vence) ? x.vence : '',
    nota: String(x.nota || '').slice(0, 120), creado: Number(x.creado) || 0, ...(typeof x.cuentaId === 'string' && x.cuentaId ? { cuentaId: x.cuentaId } : {}),
    cobros: (Array.isArray(x.cobros) ? x.cobros : []).filter(a => a && typeof a.id === 'string' && Number(a.monto) > 0 && fechaOk(a.fecha)).map(a => ({
      id: a.id, monto: Math.round(Number(a.monto)), fecha: a.fecha, nota: String(a.nota || '').slice(0, 80), creado: Number(a.creado) || 0, ...(a.inicial === true ? { inicial: true } : {}),
      ...(typeof a.cuentaId === 'string' && a.cuentaId ? { cuentaId: a.cuentaId } : {}),
    })),
  }));
  const tiposOk = Object.keys(TIPOS_CUENTA);
  const cuentas = (Array.isArray(d.cuentas) ? d.cuentas : []).filter(x => x && typeof x.id === 'string' && typeof x.nombre === 'string').map((x, i) => {
    const tipo = tiposOk.includes(x.tipo) ? x.tipo : 'efectivo';
    return {
      id: x.id, nombre: x.nombre.slice(0, 30), tipo, creado: Number(x.creado) || 0, orden: Number.isFinite(Number(x.orden)) ? Number(x.orden) : i,
      saldoInicial: Math.round(Number(x.saldoInicial) || 0), ...(fechaOk(x.cuadrado) ? { cuadrado: x.cuadrado } : {}),
      ajustes: (Array.isArray(x.ajustes) ? x.ajustes : []).filter(a => a && typeof a.id === 'string' && Number(a.monto) && fechaOk(a.fecha)).map(a => ({
        id: a.id, fecha: a.fecha, monto: Math.round(Number(a.monto)), nota: String(a.nota || '').slice(0, 80), creado: Number(a.creado) || 0,
      })),
      ...(tipo === 'credito' ? { cupo: entero(x.cupo, 0, 1e12), diaCorte: entero(x.diaCorte, 0, 31), diaPago: entero(x.diaPago, 0, 31) } : { ahorro: x.ahorro === true }),
    };
  });
  const idsCuenta = new Set(cuentas.map(c => c.id));
  const transferencias = (Array.isArray(d.transferencias) ? d.transferencias : []).filter(t => t && typeof t.id === 'string' && idsCuenta.has(t.desde) && idsCuenta.has(t.hacia) && t.desde !== t.hacia && Number(t.monto) > 0 && fechaOk(t.fecha)).map(t => ({
    id: t.id, desde: t.desde, hacia: t.hacia, monto: Math.round(Number(t.monto)), fecha: t.fecha, nota: String(t.nota || '').slice(0, 120), creado: Number(t.creado) || 0,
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
    ...(typeof x.emergencia === 'boolean' ? { emergencia: x.emergencia } : {}),
    ...(Number(x.meses) > 0 ? { meses: entero(x.meses, 1, 24) } : {}),
  }));
  if (!cats.some(c => c.tipo === 'gasto') || !cats.some(c => c.tipo === 'ingreso')) return null;
  const idsCat = new Set(cats.map(c => c.id));
  const favoritos = (Array.isArray(d.favoritos) ? d.favoritos : []).filter(f => f && typeof f.id === 'string' && (f.tipo === 'gasto' || f.tipo === 'ingreso') && idsCat.has(f.categoriaId) && Number(f.monto) > 0).map(f => ({
    id: f.id, tipo: f.tipo, monto: Math.round(Number(f.monto)), categoriaId: f.categoriaId, nota: String(f.nota || '').slice(0, 120), creado: Number(f.creado) || 0,
    ...(typeof f.cuentaId === 'string' && idsCuenta.has(f.cuentaId) ? { cuentaId: f.cuentaId } : {}),
  }));
  const umbralHormiga = entero(d.umbralHormiga, 0, 1e9), uvt = entero(d.uvt, 0, 1e6);
  return { cats, movs, deudas, fijos, metas, ingresosFijos, prestamos, cuentas, transferencias, favoritos, umbralHormiga, uvt, fecha: d.fecha, presupuestoGeneral: Math.max(0, Math.round(Number(d.presupuestoGeneral) || 0)) };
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
    texto: `La copia${f && !isNaN(f) ? ' del ' + f.getDate() + ' de ' + MESES[f.getMonth()] + ' de ' + f.getFullYear() : ''} tiene ${cuantos(datos.movs.length, 'movimiento', 'movimientos')} y ${cuantos(datos.deudas.length, 'deuda', 'deudas')}. Reemplazará lo que hay ahora en este teléfono (${cuantos(S.movs.length, 'movimiento', 'movimientos')} y ${cuantos(S.deudas.length, 'deuda', 'deudas')}).`,
    boton: 'Restaurar',
    peligro: S.movs.length > 0,
  });
  if (!ok) return;
  await DB.reemplazarTodo(datos.cats, datos.movs, datos.deudas);
  S.cats = datos.cats; S.movs = datos.movs; S.deudas = datos.deudas; S.fijos = datos.fijos; S.metas = datos.metas;
  S.ingFijos = datos.ingresosFijos; S.prestamos = datos.prestamos; S.cuentas = datos.cuentas; S.transf = datos.transferencias; S.favs = datos.favoritos;
  await guardarAjuste('presupuestoGeneral', datos.presupuestoGeneral);
  await guardarFavs();
  await guardarAjuste('umbralHormiga', datos.umbralHormiga >= 1000 ? datos.umbralHormiga : 0);
  await guardarAjuste('uvt', datos.uvt >= 10000 ? datos.uvt : 0);
  await guardarFijos();
  await guardarMetas();
  await guardarIngFijos();
  await guardarPrestamos();
  await guardarCuentas();
  await guardarTransf();
  ordenarMovs();
  render();
  aviso('Copia restaurada');
}
async function borrarTodo() {
  abrirHoja(`<div class="dialogo"><h2>¿Borrar todos los datos?</h2>
    <p>Se eliminarán ${cuantos(S.movs.length, 'movimiento', 'movimientos')}, ${cuantos(S.deudas.length, 'deuda', 'deudas')}, tus gastos e ingresos fijos, tus metas, lo que te deben, tus cuentas, tus favoritos y tus categorías de este teléfono. No se puede deshacer. Si quieres conservarlos, guarda antes una copia.</p>
    <label class="campo" style="margin-bottom:18px"><span>Para confirmar escribe BORRAR</span><input id="d-borrar" class="entrada" type="text" autocomplete="off" autocapitalize="characters" data-in="confirmaBorrar"></label>
    <div class="acciones"><button class="btn sec" type="button" data-a="cerrar">Cancelar</button>
    <button id="d-borrar-si" class="btn peligro lleno" type="button" data-a="borrarSi" disabled>Borrar todo</button></div></div>`, true);
}
async function borrarSi() {
  cerrarHoja();
  const cats = categoriasIniciales();
  await DB.reemplazarTodo(cats, [], []);
  S.cats = cats; S.movs = []; S.deudas = []; S.fijos = []; S.metas = []; S.ingFijos = []; S.prestamos = []; S.cuentas = []; S.transf = []; S.favs = [];
  await guardarAjuste('presupuestoGeneral', 0);
  await guardarFavs();
  for (const k of ['cuentaUsual', 'cierreVisto', 'sinGastosHasta', 'umbralHormiga', 'uvt']) await guardarAjuste(k, '');
  await guardarFijos();
  await guardarMetas();
  await guardarIngFijos();
  await guardarPrestamos();
  await guardarCuentas();
  await guardarTransf();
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
  // Cuentas
  verCuenta(el) { if (el.dataset.id) abrirCuenta(el.dataset.id); else cerrarHoja(); },
  nuevaCuenta() { abrirFormCuenta(null); },
  editarCuenta(el) { const c = cuentaDe(el.dataset.id); if (c) abrirFormCuenta(c); },
  cuTipo(el) { leerFormCuenta(); FCu.tipo = el.dataset.v; pintarFormCuenta(); },
  guardarCuenta() { guardarCuenta(); },
  eliminarCuenta(el) { eliminarCuenta(el.dataset.id); },
  cuadrar(el) { abrirCuadre(el.dataset.id); },
  guardarCuadre() { guardarCuadre(); },
  quitarAjuste(el) { quitarAjuste(el.dataset.id, el.dataset.ap); },
  transferir(el) { abrirTransferencia(el.dataset.id && !esCredito(cuentaDe(el.dataset.id)) ? el.dataset.id : '', el.dataset.id && esCredito(cuentaDe(el.dataset.id)) ? el.dataset.id : ''); },
  editarTransf(el) { const t = S.transf.find(x => x.id === el.dataset.id); if (t) abrirFormMov({ ...t, tipo: 'transferencia' }); },
  pagarTarjeta(el) { pagarTarjeta(el.dataset.id); },
  elegirCuenta(el) { SEL[el.dataset.g] = el.dataset.id; el.parentElement.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', b === el)); const e = $('#f-error'); if (e) e.textContent = ''; },
  ocultarInvitCuentas() { guardarAjuste('ocultarInvitCuentas', true).then(() => render()); },
  pagarCuota(el) { const d = S.deudas.find(x => x.id === el.dataset.id); if (d) abrirFormAporte(d.id, null, cuotaPendiente(d, mesHoy()), $('#capa').hidden); },
  marcarCuota(el) { marcarCuota(el.dataset.id, el.dataset.v === '1'); },
  // Ingresos fijos
  nuevoIngFijo() { abrirFormIngFijo(null); },
  verIngFijo(el) { if (el.dataset.id) abrirIngFijo(el.dataset.id); else cerrarHoja(); },
  editarIngFijo(el) { const f = S.ingFijos.find(x => x.id === el.dataset.id); if (f) abrirFormIngFijo(f); },
  fiFrec(el) { leerFormIngFijo(); FI.dias = el.dataset.v === '2' ? (FI.dias.length > 1 ? FI.dias : [15, 30]) : [FI.dias[FI.dias.length - 1]]; pintarFormIngFijo(); },
  fiCat(el) {
    FI.categoriaId = el.dataset.id;
    $('#hoja').querySelectorAll('.opc-cat').forEach(b => b.classList.toggle('on', b.dataset.id === FI.categoriaId));
    $('#f-error').textContent = '';
  },
  guardarIngFijo() { guardarIngFijo(); },
  eliminarIngFijo(el) { eliminarIngFijo(el.dataset.id); },
  cobrarIngFijo(el) { abrirCobroIngFijo(el.dataset.id); },
  marcarPago(el) { marcarPago(el.dataset.id, el.dataset.f, true); },
  desmarcarPago(el) { marcarPago(el.dataset.id, el.dataset.f, false); },
  ocultarInvitPago() { guardarAjuste('ocultarInvitPago', true).then(() => render()); },
  verPago() { abrirDetallePago(); },
  irIngresos() { cerrarHoja(); S.comp = 'fijos'; S.vista = 'compromisos'; render(true); },
  // Fondo de emergencia
  nuevoFondo() { abrirFormMeta(null, true); },
  async actualizarFondo(el) {
    S.metas = S.metas.map(m => (m.id === el.dataset.id ? { ...m, objetivo: Number(el.dataset.v) } : m));
    await guardarMetas();
    render();
    abrirMeta(el.dataset.id);
    aviso('Meta actualizada');
  },
  // Me deben
  deudaVista(el) { S.deudaVista = el.dataset.v; render(); },
  irDeben() { S.comp = 'deudas'; S.deudaVista = 'meDeben'; S.vista = 'compromisos'; render(true); },
  nuevoPrestamo() { abrirFormPrestamo(null); },
  verPrestamo(el) { if (el.dataset.id) abrirPrestamo(el.dataset.id); else cerrarHoja(); },
  editarPrestamo(el) { const p = S.prestamos.find(x => x.id === el.dataset.id); if (p) abrirFormPrestamo(p); },
  guardarPrestamo() { guardarPrestamo(); },
  eliminarPrestamo(el) { eliminarPrestamo(el.dataset.id); },
  nuevoCobro(el) { abrirFormCobro(el.dataset.id, null); },
  editarCobro(el) { abrirFormCobro(el.dataset.id, el.dataset.ap); },
  cobroTodo(el) { $('#co-monto').value = '$' + miles(Number(el.dataset.v)); $('#f-error').textContent = ''; },
  guardarCobro() { guardarCobro(); },
  eliminarCobro() { eliminarCobro(); },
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
  limpiarFiltros() { S.f.cat = ''; S.f.desde = ''; S.f.hasta = ''; S.f.cuenta = ''; render(); },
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
  fTipo(el) {
    leerFormMov();
    const v = el.dataset.v;
    if (F.tipo !== v) {
      if (v === 'transferencia') { F.desde = F.desde || cuentaPorDefecto(true); F.hacia = F.hacia || (cuentasOrden().find(c => c.id !== F.desde) || {}).id || ''; }
      else if (F.tipo === 'transferencia') F.cuentaId = F.cuentaId || cuentaPorDefecto();
      F.tipo = v; F.categoriaId = '';
    }
    pintarFormMov();
  },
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
  cGrupo(el) { leerFormCat(); FC.grupo = el.dataset.v; pintarFormCat(); },
  clasificar() { abrirClasificar(); },
  grupoCat(el) { cambiarGrupo(el); },
  usarFav(el) { usarFav(el.dataset.id); },
  quitarFav(el) { quitarFav(el.dataset.id); },
  umbralHormiga() { abrirUmbral(); },
  guardarUmbral() { guardarUmbral(); },
  uvt() { abrirUVT(); },
  guardarUVT() { guardarUVT(); },
  verRenta() { S.est.modo = 'anio'; S.est.anio = Number(hoyISO().slice(0, 4)); S.vista = 'estadisticas'; render(true); },
  verCierre(el) { S.est.modo = 'mes'; S.est.mes = el.dataset.v; S.vista = 'estadisticas'; render(true); },
  cerrarCierre(el) { guardarAjuste('cierreVisto', el.dataset.v).then(() => render()); },
  sinGastos() { guardarAjuste('sinGastosHasta', hoyISO()).then(() => { render(); aviso('Listo, te aviso más adelante'); }); },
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
    if (t.id === 'cu-real') mostrarDifCuadre();
  } else if (t.dataset.in === 'buscar') {
    S.f.texto = t.value; S.limite = 150;
    $('#resultados').innerHTML = htmlResultados();
  } else if (t.dataset.in === 'confirmaBorrar') {
    $('#d-borrar-si').disabled = t.value.trim().toUpperCase() !== 'BORRAR';
  }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'me-emerg' || t.id === 'me-meses') { cambioFormMeta(t); return; }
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
    S.ingFijos = Array.isArray(S.aj.ingresosFijos) ? S.aj.ingresosFijos : [];
    S.prestamos = Array.isArray(S.aj.prestamos) ? S.aj.prestamos : [];
    S.cuentas = Array.isArray(S.aj.cuentas) ? S.aj.cuentas : [];
    S.transf = Array.isArray(S.aj.transferencias) ? S.aj.transferencias : [];
    S.favs = Array.isArray(S.aj.favoritos) ? S.aj.favoritos : [];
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
