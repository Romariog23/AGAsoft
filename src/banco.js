// Movimientos del banco: se sube el archivo del banco, se escogen las columnas y cada movimiento se contabiliza
// como egreso (gasto directo o pago a proveedor), recibo de caja (pago de cliente) o comprobante contable.
// Cada movimiento se guarda en movimientos_banco (supabase/051_movimientos_banco.sql), aparte de la conciliación bancaria,
// con la marca del documento que lo contabilizó (doc) y lo escogido (reg).
// Convención: debito = sale plata de la cuenta, credito = entra.
import { fechaExtracto, fechaReferencia, parseValor } from './importar.js';

const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');

// Títulos con que los bancos nombran cada columna.
const ALIAS = {
  fecha: ['fecha', 'fechamovimiento', 'fechatransaccion', 'fechaoperacion', 'fechacontable', 'date', 'dia'],
  descripcion: ['descripcion', 'concepto', 'detalle', 'transaccion', 'movimiento', 'description', 'descripciondelmovimiento', 'detalledelmovimiento'],
  referencia: ['referencia', 'ref', 'documento', 'numerodocumento', 'comprobante', 'referencia1', 'nrodocumento', 'numero', 'dcto', 'doc', 'nrodcto'],
  salida: ['debito', 'debitos', 'retiro', 'retiros', 'cargo', 'cargos', 'egreso', 'egresos', 'salida', 'salidas', 'valordebito', 'pagos'],
  entrada: ['credito', 'creditos', 'abono', 'abonos', 'deposito', 'depositos', 'consignacion', 'consignaciones', 'ingreso', 'ingresos', 'entrada', 'entradas', 'valorcredito'],
  valor: ['valor', 'monto', 'importe', 'valortransaccion', 'valormovimiento', 'amount', 'neto'],
};
const busca = (head, k) => head.findIndex(h => ALIAS[k].includes(h));

// Primera fila que parece de títulos (trae fecha y algún valor); si no hay, la primera fila.
export function filaTitulos(rows) {
  const i = rows.slice(0, 30).findIndex(r => (r || []).map(norm).some(h => ALIAS.fecha.includes(h)) && (r || []).map(norm).some(h => [...ALIAS.salida, ...ALIAS.entrada, ...ALIAS.valor].includes(h)));
  return i < 0 ? 0 : i;
}
// Columnas sugeridas para una fila de títulos. modo 'dos' = entradas y salidas separadas; 'signo' = una sola columna con + y −.
export function sugerirMapa(rows, fila = filaTitulos(rows)) {
  const head = (rows[fila] || []).map(norm);
  const m = { fila, fecha: busca(head, 'fecha'), descripcion: busca(head, 'descripcion'), referencia: busca(head, 'referencia'), entrada: busca(head, 'entrada'), salida: busca(head, 'salida'), valor: busca(head, 'valor'), invertir: false };
  m.modo = m.entrada >= 0 || m.salida >= 0 ? 'dos' : 'signo';
  return m;
}
// Qué le falta al mapa para poder leer el archivo.
export function faltanEnMapa(m) {
  const f = [];
  if (!(m.fecha >= 0)) f.push('la columna de la fecha');
  if (m.modo === 'dos' && !(m.entrada >= 0) && !(m.salida >= 0)) f.push('la columna de entradas o la de salidas');
  if (m.modo === 'signo' && !(m.valor >= 0)) f.push('la columna del valor');
  return f;
}
// Lee los movimientos con el mapa de columnas. Devuelve { lineas: [{fecha, descripcion, referencia, debito, credito}], errores }.
// ref: fecha para completar el año de las fechas que vienen sin él (por defecto, la más reciente del encabezado del archivo, o hoy).
export function leerConMapa(rows, m, ref = fechaReferencia(rows, m.fila) || new Date().toISOString().slice(0, 10)) {
  const lineas = [], errores = [];
  rows.slice(m.fila + 1).forEach((r, j) => {
    const v = k => (m[k] >= 0 ? String(r?.[m[k]] ?? '').trim() : '');
    if (!(r || []).some(x => String(x ?? '').trim())) return;
    let sale = 0, entra = 0;
    if (m.modo === 'dos') {
      // Algunos bancos ponen las salidas con signo menos: se toma el valor absoluto.
      sale = Math.abs(parseValor(v('salida'))); entra = Math.abs(parseValor(v('entrada')));
      if (m.invertir) [sale, entra] = [entra, sale];
    } else {
      const x = parseValor(v('valor')) * (m.invertir ? -1 : 1);
      if (x < 0) sale = -x; else entra = x;
    }
    const fecha = fechaExtracto(v('fecha'), ref);
    if (!fecha) { if (sale || entra) errores.push(`Fila ${m.fila + j + 2}: la fecha "${v('fecha')}" no se entiende.`); return; }
    if (!sale && !entra) return;
    // Una fila con entrada y salida a la vez se deja como dos movimientos.
    const base = { fecha, descripcion: v('descripcion'), referencia: v('referencia') };
    if (sale) lineas.push({ ...base, debito: r2(sale), credito: 0 });
    if (entra) lineas.push({ ...base, debito: 0, credito: r2(entra) });
  });
  return { lineas, errores };
}

// Valor del movimiento visto desde la empresa: + entra plata, − sale.
export const valorMov = b => r2((Number(b.credito) || 0) - (Number(b.debito) || 0));

// Qué se puede hacer con cada movimiento.
export const ACCIONES = {
  gasto: { nombre: 'Gasto directo', doc: 'Comprobante de egreso', lado: 'sale', cuenta: true },
  proveedor: { nombre: 'Pago a proveedor', doc: 'Comprobante de egreso', lado: 'sale', cruza: 'pagar' },
  cliente: { nombre: 'Pago de cliente', doc: 'Recibo de caja', lado: 'entra', cruza: 'cobrar' },
  contable: { nombre: 'Comprobante contable', doc: 'Comprobante contable', lado: 'ambos', cuenta: true },
};
export const accionesPara = b => Object.entries(ACCIONES).filter(([, a]) => a.lado === 'ambos' || (a.lado === 'sale') === (valorMov(b) < 0)).map(([k]) => k);

// Acción sugerida por la descripción: los cargos del banco (GMF, comisiones, intereses) van a comprobante contable o gasto.
export function accionSugerida(b) {
  const t = `${b.descripcion} ${b.referencia}`;
  if (/gmf|4 ?x ?1\.?000|gravamen|cuatro por mil|comisi|cuota de manejo|iva|interes|rendimiento|retenci/i.test(t)) return 'contable';
  return valorMov(b) < 0 ? 'gasto' : 'cliente';
}

// Reparte un valor entre documentos pendientes, del más viejo al más nuevo. pendientes: [{id, fecha, saldo}].
// Devuelve { cruces: [{id, valor}], resto } (resto = lo que no alcanzó a cruzar: queda como anticipo).
export function cruzarPorAntiguedad(pendientes, valor) {
  let resto = r2(valor); const cruces = [];
  for (const p of [...pendientes].filter(x => x.saldo > 0.009).sort((a, b) => String(a.vence || a.fecha).localeCompare(String(b.vence || b.fecha)) || String(a.fecha).localeCompare(String(b.fecha)))) {
    if (resto <= 0.009) break;
    const v = r2(Math.min(resto, p.saldo)); cruces.push({ id: p.id, valor: v }); resto = r2(resto - v);
  }
  return { cruces, resto: r2(Math.max(resto, 0)) };
}

const detalleDe = b => [b.descripcion, b.referencia].filter(Boolean).join(' · ') || 'Movimiento del banco';

// Errores de un movimiento antes de contabilizarlo. esAux(cuenta) dice si la cuenta existe y es auxiliar de 8 dígitos.
export function erroresMov(b, s, { esAux = () => true, pendientes = [] } = {}) {
  const out = [], a = ACCIONES[s?.accion];
  if (!a) return ['Escoge qué es el movimiento.'];
  if (!accionesPara(b).includes(s.accion)) out.push(`${a.nombre} no aplica a un${valorMov(b) < 0 ? 'a salida' : 'a entrada'} de plata.`);
  if (!s.tercero_id) out.push('Escoge el tercero.');
  if (a.cuenta && !esAux(s.cuenta)) out.push(s.cuenta ? `La cuenta ${s.cuenta} no es una auxiliar de 8 dígitos del plan de cuentas.` : 'Escoge la cuenta.');
  if (a.cruza) {
    const tot = r2((s.cruces || []).reduce((t, c) => t + (Number(c.valor) || 0), 0));
    if ((s.cruces || []).some(c => (Number(c.valor) || 0) < 0)) out.push('Los valores a cruzar no pueden ser negativos.');
    if (tot > Math.abs(valorMov(b)) + 0.009) out.push(`Lo que cruzas (${tot}) supera el valor del movimiento.`);
    for (const c of s.cruces || []) { const p = pendientes.find(x => x.id === c.id); if (!p) out.push('Uno de los documentos a cruzar ya no está pendiente.'); else if (Number(c.valor) > p.saldo + 0.009) out.push(`El cruce a ${p.doc} supera su saldo.`); }
  }
  return out;
}

// Documento que contabiliza un movimiento. cuentaBanco = la cuenta del extracto. pendientes = cartera o cuentas por pagar del tercero
// (los de carteraViva: id de factura o compra, o "comprobante|cuenta|cruce" para saldos de comprobantes).
// Devuelve { tabla: 'compras' | 'documentos' | 'comprobantes', row, apl? } listo para guardar (sin número).
export function documentoMov(b, s, cuentaBanco, { pendientes = [], empresa_id = '' } = {}) {
  const v = Math.abs(valorMov(b)), det = detalleDe(b), obs = det.slice(0, 120);
  const cruces = (s.cruces || []).filter(c => Number(c.valor) > 0).map(c => ({ ...c, p: pendientes.find(x => x.id === c.id) })).filter(c => c.p);
  const totCruce = r2(cruces.reduce((t, c) => t + Number(c.valor), 0)), resto = r2(v - totCruce);
  const esSaldo = c => String(c.id).includes('|');
  if (s.accion === 'gasto' || s.accion === 'proveedor') {
    const aplicaciones = s.accion === 'proveedor' ? cruces.map(c => esSaldo(c) ? { cuenta: c.p.cuenta, cruce: c.p.cruce || '', valor: r2(c.valor), ref: c.p.cruce || c.p.doc } : { compra_id: c.id, valor: r2(c.valor), ref: c.p.doc }) : [];
    const lineas = s.accion === 'gasto' ? [{ cuenta: s.cuenta, descripcion: det.slice(0, 200), base: r2(v) }] : [];
    const anticipo = s.accion === 'proveedor' ? resto : 0;
    return { tabla: 'compras', row: { empresa_id, tipo: 'CE', fecha: b.fecha, vence: null, tercero_id: s.tercero_id, num_proveedor: '', observaciones: obs, lineas, retefuente_pct: 0, reteiva_pct: 0, reteica_milaje: 0, cuenta_retefuente: '', retenciones: {},
      cuenta_pago: cuentaBanco, aplicaciones, anticipo, base: 0, iva: 0, retefuente: 0, reteiva: 0, reteica: 0, total: r2(v), neto: r2(v), estado: 'contabilizado' } };
  }
  if (s.accion === 'cliente') {
    const apl = cruces.filter(c => !esSaldo(c)).map(c => ({ factura_id: c.id, valor: r2(c.valor) }));
    const crucesSI = cruces.filter(esSaldo).map(c => ({ cuenta: c.p.cuenta, cruce: c.p.cruce || '', valor: r2(c.valor), ref: c.p.cruce || c.p.doc }));
    return { tabla: 'documentos', apl, row: { empresa_id, tipo: 'RC', fecha: b.fecha, tercero_id: s.tercero_id, cuenta_pago: cuentaBanco, medio_pago: 'transferencia', observaciones: obs, anticipo: resto,
      ...(crucesSI.length ? { cruces: crucesSI } : {}), bruto: r2(v), descuento: 0, base: r2(v), iva: 0, retefuente: 0, reteiva: 0, reteica: 0, total: r2(v), neto: r2(v) } };
  }
  // Comprobante contable: la cuenta de bancos y su contrapartida, las dos con el tercero.
  const entra = valorMov(b) > 0;
  return { tabla: 'comprobantes', row: { empresa_id, tipo: 'CC', fecha: b.fecha, descripcion: `Movimiento del banco · ${obs}`, estado: 'contabilizado', lineas: [
    { cuenta: cuentaBanco, tercero_id: s.tercero_id, detalle: det, debito: entra ? r2(v) : 0, credito: entra ? 0 : r2(v) },
    { cuenta: s.cuenta, tercero_id: s.tercero_id, detalle: det, debito: entra ? 0 : r2(v), credito: entra ? r2(v) : 0 },
  ] } };
}

// ¿El documento que contabilizó la línea sigue vigente? docs = { compras, documentos, comprobantes }.
export function docVigente(b, docs) {
  if (!b.doc?.id) return false;
  const l = docs[b.doc.t] || [], d = l.find(x => x.id === b.doc.id);
  return !!d && d.estado !== 'anulado' && d.estado !== 'borrador';
}
