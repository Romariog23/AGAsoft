// Conciliación bancaria: el libro auxiliar de una cuenta de bancos frente al extracto del banco.
// - Libro: los movimientos contables de la cuenta (los mismos del libro auxiliar), con una clave estable por documento.
// - Extracto: lo carga el usuario (CSV o Excel, o a mano); más adelante podrá venir de la conexión con el banco.
// - Cruces: grupos de movimientos del libro y del extracto que suman lo mismo. Lo no cruzado explica la diferencia:
//   en libros y no en el banco (consignaciones en tránsito, cheques no cobrados) y en el banco y no en libros (por contabilizar).
// Convención del extracto: débito = sale plata de la cuenta (cargo del banco), crédito = entra plata (abono del banco).
// En libros es al revés: el débito a la cuenta de bancos es plata que entra.
import { fechaExtracto, fechaReferencia, parseValor } from './importar.js';

const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');

// Cuentas de bancos que se concilian: auxiliares de 1110 (bancos) y 1120 (cuentas de ahorro).
export const esCuentaBanco = c => /^11(10|20)\d{4}$/.test(String(c || ''));

export const inicioMes = p => `${p}-01`;
export function finMes(p) { const [y, m] = p.split('-').map(Number); const d = new Date(Date.UTC(y, m, 0)); return d.toISOString().slice(0, 10); }
export const mesAnterior = p => { const [y, m] = p.split('-').map(Number); return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, '0')}`; };

// Movimientos del libro de una cuenta con clave estable: documento + orden dentro del documento en esa cuenta.
export function movimientosLibro(movs, cuenta) {
  const n = {}, out = [];
  for (const m of movs) {
    if (m.cuenta !== cuenta) continue;
    const base = m.doc_id || `${m.origen}|${m.ref}`;
    const k = `${base}|${n[base] = (n[base] ?? -1) + 1}`;
    out.push({ ...m, key: k, valor: r2((Number(m.debito) || 0) - (Number(m.credito) || 0)) });
  }
  return out.sort((a, b) => a.fecha.localeCompare(b.fecha) || String(a.ref).localeCompare(String(b.ref)));
}
export const saldoHasta = (libro, fecha) => r2(libro.filter(m => m.fecha <= fecha).reduce((s, m) => s + m.valor, 0));

// Columnas del extracto: se reconocen por el título (cada banco usa nombres distintos).
const COLS = {
  fecha: ['fecha', 'fechamovimiento', 'fechatransaccion', 'fechaoperacion', 'date', 'dia'],
  descripcion: ['descripcion', 'concepto', 'detalle', 'transaccion', 'movimiento', 'description', 'descripciondelmovimiento'],
  referencia: ['referencia', 'ref', 'documento', 'numerodocumento', 'comprobante', 'referencia1', 'oficina', 'dcto', 'doc', 'nrodcto'],
  debito: ['debito', 'debitos', 'retiro', 'retiros', 'cargo', 'cargos', 'egreso', 'egresos', 'salida', 'salidas', 'valordebito'],
  credito: ['credito', 'creditos', 'abono', 'abonos', 'deposito', 'depositos', 'consignacion', 'consignaciones', 'ingreso', 'ingresos', 'entrada', 'entradas', 'valorcredito'],
  valor: ['valor', 'monto', 'importe', 'valortransaccion', 'amount'],
  saldo: ['saldo', 'saldofinal', 'saldodisponible', 'saldototal'],
};
// Lee las filas del archivo del banco. Devuelve { lineas, faltan, errores }.
// ref: fecha para completar el año de las fechas sin año (por defecto la más reciente del encabezado del archivo, o hoy).
export function leerExtracto(rows, ref) {
  const hi = rows.findIndex(r => r.some(h => COLS.fecha.includes(norm(h))) && r.some(h => [...COLS.debito, ...COLS.credito, ...COLS.valor].includes(norm(h))));
  if (hi < 0) return { lineas: [], errores: [], faltan: ['Fecha', 'Débito y Crédito (o Valor)'] };
  ref = ref || fechaReferencia(rows, hi) || new Date().toISOString().slice(0, 10);
  const head = rows[hi].map(norm), col = {};
  for (const [k, al] of Object.entries(COLS)) { const i = head.findIndex(h => al.includes(h)); if (i >= 0) col[k] = i; }
  const lineas = [], errores = [];
  rows.slice(hi + 1).forEach((r, j) => {
    const v = k => col[k] === undefined ? '' : String(r[col[k]] ?? '').trim();
    if (!r.some(x => String(x ?? '').trim())) return;
    const fecha = fechaExtracto(v('fecha'), ref);
    let deb = Math.abs(parseValor(v('debito'))), cre = Math.abs(parseValor(v('credito')));
    if (col.valor !== undefined && !deb && !cre) { const x = parseValor(v('valor')); if (x < 0) deb = -x; else cre = x; }
    if (!fecha) { if (deb || cre) errores.push(`Fila ${hi + j + 2}: la fecha "${v('fecha')}" no se entiende.`); return; }
    if (!deb && !cre) return;
    lineas.push({ fecha, descripcion: v('descripcion'), referencia: v('referencia'), debito: r2(deb), credito: r2(cre) });
  });
  return { lineas, errores, faltan: [] };
}
// Valor de una línea del extracto visto desde los libros (+ entra plata a la cuenta).
export const valorBanco = b => r2((Number(b.credito) || 0) - (Number(b.debito) || 0));

const dias = (a, b) => Math.abs((new Date(a + 'T12:00:00') - new Date(b + 'T12:00:00')) / 864e5);
// Cruces automáticos entre lo pendiente: primero lo contabilizado desde la conciliación (conc = id de la línea del banco),
// luego mismo valor y fecha cercana (la más cercana primero).
export function autoCruzar(libro, banco, maxDias = 5) {
  const out = [], usL = new Set(), usB = new Set();
  for (const m of libro) {
    if (!m.conc) continue;
    const b = banco.find(x => x.id === m.conc && !usB.has(x.id));
    if (b && Math.abs(valorBanco(b) - m.valor) < 0.005) { out.push({ l: [m.key], b: [b.id], auto: true }); usL.add(m.key); usB.add(b.id); }
  }
  const pares = [];
  for (const m of libro) {
    if (usL.has(m.key) || !m.valor) continue;
    for (const b of banco) if (!usB.has(b.id) && Math.abs(valorBanco(b) - m.valor) < 0.005 && dias(m.fecha, b.fecha) <= maxDias) pares.push([dias(m.fecha, b.fecha), m, b]);
  }
  pares.sort((a, b) => a[0] - b[0]);
  for (const [, m, b] of pares) if (!usL.has(m.key) && !usB.has(b.id)) { out.push({ l: [m.key], b: [b.id], auto: true }); usL.add(m.key); usB.add(b.id); }
  return out;
}
// ¿Se puede cerrar? Lo normal: diferencia cero y nada pendiente del banco. También cuando el saldo final del extracto
// es igual al saldo final de libros (pedido de Romario): lo pendiente se cierra en un grupo "cierre" y no pasa al mes siguiente.
export const cuadranSaldos = (e, saldo) => saldo !== null && saldo !== undefined && saldo !== '' && Math.abs(r2(e.saldoExtracto) - r2(e.saldoLibros)) < 0.005;
export const puedeCerrar = (e, saldo) => saldo !== null && saldo !== undefined && saldo !== '' && ((Math.abs(e.diferencia) < 0.005 && !e.pendB.length) || cuadranSaldos(e, saldo));
export const cruceCierre = e => (e.pendL.length || e.pendB.length) ? [{ l: e.pendL.map(m => m.key), b: e.pendB.map(b => b.id), cierre: true }] : [];
// ¿Los movimientos escogidos suman lo mismo en los dos lados?
export const cuadraCruce = (ls, bs) => ls.length > 0 && bs.length > 0 && Math.abs(r2(ls.reduce((s, m) => s + m.valor, 0)) - r2(bs.reduce((s, b) => s + valorBanco(b), 0))) < 0.005;

// Estado de la conciliación de un mes. concs = todas las conciliaciones de la cuenta; actual = la del mes.
// El libro trae lo del mes más lo pendiente de meses anteriores (desde la primera conciliación de la cuenta);
// el extracto, sus líneas más las no cruzadas de conciliaciones anteriores.
export function estadoConciliacion(libroTodo, concs, actual) {
  const p = actual.periodo, ini = inicioMes(p), fin = finMes(p);
  const previas = concs.filter(c => c.periodo < p);
  const desde = previas.length ? inicioMes([...previas].sort((a, b) => a.periodo.localeCompare(b.periodo))[0].periodo) : ini;
  const cruzL = new Set(), cruzB = new Set();
  for (const c of previas) for (const x of c.cruces || []) { x.l.forEach(k => cruzL.add(k)); x.b.forEach(k => cruzB.add(k)); }
  // Los saldos iniciales (comprobante SI) no son movimientos del banco: cuentan en el saldo de libros pero no se concilian.
  // Así, cuando el saldo inicial de la cuenta quedó con fecha dentro del mes, no aparece como consignación en tránsito.
  const libro = libroTodo.filter(m => m.tipo !== 'SI' && m.fecha <= fin && m.fecha >= desde && (m.fecha >= ini || !cruzL.has(m.key)));
  const saldoInicialMes = r2(libroTodo.filter(m => m.tipo === 'SI' && m.fecha >= ini && m.fecha <= fin).reduce((s, m) => s + m.valor, 0));
  const banco = [...previas.flatMap(c => (c.extracto || []).filter(b => !cruzB.has(b.id)).map(b => ({ ...b, anterior: c.periodo }))), ...(actual.extracto || [])];
  const cruces = (actual.cruces || []).filter(x => x.l.every(k => libro.some(m => m.key === k)) && x.b.every(k => banco.some(b => b.id === k)));
  const enL = new Set(cruces.flatMap(x => x.l)), enB = new Set(cruces.flatMap(x => x.b));
  const pendL = libro.filter(m => !enL.has(m.key) && m.valor), pendB = banco.filter(b => !enB.has(b.id));
  const saldoLibros = saldoHasta(libroTodo, fin);
  const saldoExtracto = r2(actual.saldo_extracto);
  const transito = r2(pendL.filter(m => m.valor > 0).reduce((s, m) => s + m.valor, 0));
  const noCobrados = r2(-pendL.filter(m => m.valor < 0).reduce((s, m) => s + m.valor, 0));
  const ncBanco = r2(pendB.filter(b => valorBanco(b) > 0).reduce((s, b) => s + valorBanco(b), 0));
  const ndBanco = r2(-pendB.filter(b => valorBanco(b) < 0).reduce((s, b) => s + valorBanco(b), 0));
  const segunBanco = r2(saldoExtracto + transito - noCobrados), segunLibros = r2(saldoLibros + ncBanco - ndBanco);
  return { saldoInicialMes, libro, banco, cruces, enL, enB, pendL, pendB, saldoLibros, saldoExtracto, transito, noCobrados, ncBanco, ndBanco, segunBanco, segunLibros, diferencia: r2(segunBanco - segunLibros) };
}

// Cuenta contrapartida sugerida para una partida del banco, según su descripción (la primera auxiliar que exista).
const SUGERIDAS = [
  [/gmf|4 ?x ?1\.?000|gravamen|cuatro por mil/i, ['53059505', '511595', '530595', '530505']],
  [/iva/i, ['240810', '2408']],
  [/comisi|cuota de manejo|manejo|tarjeta|chequera|transferencia|ach|pse/i, ['530515', '530505']],
  [/interes|rendimiento/i, null],
  [/retenci|rete ?fuente/i, ['135515', '1355']],
];
export function cuentaSugerida(b, cuentas) {
  const aux = cuentas.filter(c => /^\d{8}$/.test(c.codigo) && c.activa !== false).map(c => c.codigo).sort();
  const primera = prefs => { for (const p of prefs) { const c = aux.find(x => x.startsWith(p)); if (c) return c; } return ''; };
  const t = `${b.descripcion} ${b.referencia}`;
  for (const [re, prefs] of SUGERIDAS) if (re.test(t)) return prefs ? primera(prefs) : primera(valorBanco(b) > 0 ? ['421005', '4210'] : ['530520', '5305']);
  return '';
}
// Líneas del comprobante para contabilizar partidas del banco: por cada una, la cuenta de bancos (marcada con la línea del extracto) y su contrapartida.
// Concepto de una partida: la descripción sin números (así "IMPTO GOBIERNO 4X1000" del día 5 y del día 11 son el mismo concepto).
export const conceptoBanco = b => String(b.descripcion || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\S*\d\S*/g, ' ').replace(/[^A-Z ]+/g, ' ').replace(/\s+/g, ' ').trim() || 'SIN DESCRIPCION';
// Conceptos de unas partidas con cuántas son y su valor neto (+ entra), de más a menos partidas.
export function conceptosBanco(partidas) {
  const m = new Map();
  for (const b of partidas) { const k = conceptoBanco(b), x = m.get(k) || { concepto: k, n: 0, valor: 0 }; x.n++; x.valor = r2(x.valor + valorBanco(b)); m.set(k, x); }
  return [...m.values()].sort((a, b) => b.n - a.n || a.concepto.localeCompare(b.concepto));
}
// Líneas del comprobante para contabilizar partidas del banco. La cuenta de bancos va siempre una línea por partida
// (marcada con conc para que la conciliación la cruce sola). La contrapartida es la cuenta escogida (contra) o la sugerida;
// con agrupar, una sola línea por concepto y cuenta con el valor neto. El tercero escogido manda sobre el que trae el NIT.
export function lineasContabilizar(partidas, cuenta, { cuentas = [], tercero = '', terceroDe = () => '', contra = '', terceroFijo = '', agrupar = false } = {}) {
  const out = [], grupos = new Map();
  for (const b of partidas) {
    const v = valorBanco(b), det = [b.descripcion, b.referencia].filter(Boolean).join(' · ') || 'Partida del extracto';
    const t = terceroFijo || terceroDe(b) || tercero, ct = contra || cuentaSugerida(b, cuentas);
    out.push({ cuenta, tercero_id: t, detalle: det, debito: v > 0 ? v : '', credito: v < 0 ? -v : '', conc: b.id });
    if (!agrupar) { out.push({ cuenta: ct, tercero_id: t, detalle: det, debito: v < 0 ? -v : '', credito: v > 0 ? v : '' }); continue; }
    const k = `${conceptoBanco(b)}|${ct}|${t}`, g = grupos.get(k) || { cuenta: ct, tercero_id: t, concepto: conceptoBanco(b), n: 0, v: 0 };
    g.n++; g.v = r2(g.v + v); grupos.set(k, g);
  }
  for (const g of grupos.values()) if (g.v) out.push({ cuenta: g.cuenta, tercero_id: g.tercero_id, detalle: `${g.concepto} (${g.n} ${g.n === 1 ? 'partida' : 'partidas'})`, debito: g.v < 0 ? -g.v : '', credito: g.v > 0 ? g.v : '' });
  return out;
}
