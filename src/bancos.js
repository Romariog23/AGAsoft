// Módulo de Bancos: cuentas bancarias de la empresa y operaciones bancarias (comprobante NB, nota bancaria).
// Los datos de cada cuenta (banco, tipo, número, tercero) se guardan en empresas.contabilidad.bancos = {cuenta: {...}}.
// Las operaciones se guardan como comprobantes tipo NB (supabase/052_notas_bancarias.sql).
import { r2, num } from './calc.js';

// Bancos y billeteras de Colombia. El NIT sirve para crear el tercero del banco (se puede corregir antes de guardar).
export const BANCOS_CO = [
  ['Bancolombia', '890903938'], ['Banco de Bogotá', '860002964'], ['Davivienda', '860034313'], ['BBVA Colombia', '860003020'],
  ['Banco de Occidente', '890300279'], ['Banco Popular', '860007738'], ['Banco AV Villas', '860035827'], ['Banco Caja Social', '860007335'],
  ['Scotiabank Colpatria', '860034594'], ['Itaú', '890903937'], ['Banco Agrario', '800037800'], ['Banco GNB Sudameris', '860050750'],
  ['Banco Falabella', '900047981'], ['Banco Pichincha', '890200756'], ['Bancoomeva', '900406150'],
  ['Nequi', ''], ['Daviplata', '860034313'], ['Nu Colombia', ''], ['Lulo Bank', ''], ['Otro', ''],
].map(([nombre, nit]) => ({ nombre, nit }));

// Corriente va a 1110 (Bancos), ahorros a 1120 (Cuentas de ahorro).
export const TIPOS_CUENTA = {
  corriente: { nombre: 'Corriente', subcuenta: '111005' },
  ahorros: { nombre: 'Ahorros', subcuenta: '112005' },
};
export const tipoDeCuenta = cod => String(cod || '').startsWith('1120') ? 'ahorros' : 'corriente';

// Siguiente auxiliar libre de la subcuenta (11200501, 11200502…).
export function siguienteAuxiliar(subcuenta, cuentas) {
  const usados = new Set((cuentas || []).map(c => c.codigo));
  for (let i = 1; i <= 99; i++) { const c = subcuenta + String(i).padStart(2, '0'); if (!usados.has(c)) return c; }
  return '';
}

export const datosBancos = contab => (contab?.bancos && typeof contab.bancos === 'object' && !Array.isArray(contab.bancos)) ? contab.bancos : {};

// Número enmascarado: solo los últimos 4 dígitos.
export const numeroCorto = n => { const d = String(n || '').replace(/\D/g, ''); return d.length > 4 ? '•••• ' + d.slice(-4) : d; };

// Cuentas por defecto de las notas bancarias (la persona las puede cambiar en cada operación).
export const CUENTAS_NB = {
  '51159501': 'Gravamen a los movimientos financieros',
  '53050501': 'Gastos bancarios',
  '53051501': 'Comisiones',
  '53052001': 'Intereses',
  '42100501': 'Intereses',
  '13551501': 'Retención en la fuente',
};
const SUBS = { '511595': 'Otros', '530515': 'Comisiones', '5115': 'Impuestos', '5305': 'Financieros', '4210': 'Financieros', '421005': 'Intereses', '530505': 'Gastos bancarios', '530520': 'Intereses', '1355': 'Anticipo de impuestos y contribuciones o saldos a favor', '135515': 'Retención en la fuente' };

// Cuentas que faltan en el plan para guardar las líneas (con su cuenta y subcuenta si tampoco están).
export function cuentasQueFaltan(codigos, cuentas, naturaleza, rubro) {
  const hay = new Set((cuentas || []).map(c => c.codigo)), nuevas = [];
  for (const cod of [...new Set(codigos)].filter(c => /^\d{8}$/.test(c))) {
    for (const n of [2, 4, 6, 8]) {
      const c = cod.slice(0, n); if (hay.has(c)) continue;
      nuevas.push({ codigo: c, nombre: (n === 8 ? CUENTAS_NB[c] : SUBS[c]) || 'Bancos', naturaleza: naturaleza(c), niif_rubro: rubro(c), niif_codigo: '', activa: true });
      hay.add(c);
    }
  }
  return nuevas;
}

// Tipos de operación. lado: de qué lado queda la cuenta del banco ('D' entra plata, 'C' sale).
export const OPERACIONES = {
  transferencia: { nombre: 'Transferencia entre cuentas', corto: 'Transferencia', desc: 'Pasar plata de una cuenta propia a otra', ico: 'flujo' },
  consignacion: { nombre: 'Consignación de efectivo', corto: 'Consignación', desc: 'Llevar efectivo de la caja al banco', ico: 'pago' },
  retiro: { nombre: 'Retiro de efectivo', corto: 'Retiro', desc: 'Sacar efectivo del banco a la caja', ico: 'caja' },
  gmf: { nombre: 'GMF 4 x 1.000', corto: 'GMF', desc: 'Gravamen a los movimientos financieros', ico: 'balanza', cuenta: '51159501', lado: 'C' },
  comision: { nombre: 'Comisión bancaria', corto: 'Comisión', desc: 'Comisiones y cuotas de manejo', ico: 'empresa', cuenta: '53051501', lado: 'C' },
  gasto: { nombre: 'Otro gasto bancario', corto: 'Gasto bancario', desc: 'Chequeras, transferencias, certificados', ico: 'resolucion', cuenta: '53050501', lado: 'C' },
  intpagados: { nombre: 'Intereses pagados', corto: 'Intereses pagados', desc: 'Sobregiros y créditos que cobra el banco', ico: 'tendencia', cuenta: '53052001', lado: 'C' },
  intganados: { nombre: 'Intereses ganados', corto: 'Intereses ganados', desc: 'Rendimientos de la cuenta, con su retención', ico: 'tendencia', cuenta: '42100501', lado: 'D' },
};
export const TARIFA_GMF = 0.004;

// Líneas del comprobante NB. Toda línea lleva tercero.
// d: {op, cuenta, destino, caja, contra, valor, retencion, cuentaRet, tercero, terceroDestino, terceroCaja, detalle}
export function lineasOperacion(d) {
  const v = r2(num(d.valor)), det = d.detalle || OPERACIONES[d.op]?.nombre || '';
  const L = (cuenta, tercero_id, debito, credito) => ({ cuenta, tercero_id: tercero_id || '', detalle: det, debito: r2(debito), credito: r2(credito) });
  if (d.op === 'transferencia') return [L(d.destino, d.terceroDestino || d.tercero, v, 0), L(d.cuenta, d.tercero, 0, v)];
  if (d.op === 'consignacion') return [L(d.cuenta, d.tercero, v, 0), L(d.caja, d.terceroCaja || d.tercero, 0, v)];
  if (d.op === 'retiro') return [L(d.caja, d.terceroCaja || d.tercero, v, 0), L(d.cuenta, d.tercero, 0, v)];
  if (d.op === 'intganados') {
    const ret = r2(num(d.retencion));
    // El banco abona los intereses menos la retención: entra el neto, la retención queda como anticipo.
    return [L(d.cuenta, d.tercero, r2(v - ret), 0), ...(ret > 0 ? [L(d.cuentaRet || '13551501', d.tercero, ret, 0)] : []), L(d.contra, d.tercero, 0, v)];
  }
  return [L(d.contra, d.tercero, v, 0), L(d.cuenta, d.tercero, 0, v)];
}

export function erroresOperacion(d, esBanco) {
  const e = [], v = r2(num(d.valor));
  if (!d.fecha) e.push('Escribe la fecha.');
  if (!esBanco(d.cuenta)) e.push('Escoge la cuenta del banco.');
  if (!(v > 0)) e.push('Escribe un valor mayor que cero.');
  if (!d.tercero) e.push('Escoge el tercero (normalmente el banco).');
  if (d.op === 'transferencia') { if (!esBanco(d.destino)) e.push('Escoge la cuenta de destino.'); else if (d.destino === d.cuenta) e.push('La cuenta de destino debe ser distinta.'); }
  if (['consignacion', 'retiro'].includes(d.op) && !/^1105\d{4}$/.test(d.caja || '')) e.push('Escoge la cuenta de caja (1105).');
  if (OPERACIONES[d.op]?.cuenta && !/^\d{8}$/.test(d.contra || '')) e.push('Escribe la cuenta auxiliar de 8 dígitos.');
  if (d.op === 'intganados' && r2(num(d.retencion)) >= v) e.push('La retención debe ser menor que los intereses.');
  return e;
}

// Saldo de la cuenta a una fecha y movimiento del mes. movs = movimientos contables (débito entra, crédito sale).
export function resumenCuenta(movs, cuenta, hasta, periodo) {
  let saldo = 0, entradas = 0, salidas = 0, n = 0;
  for (const x of movs) {
    if (x.cuenta !== cuenta || x.fecha > hasta) continue;
    saldo += x.debito - x.credito;
    if (String(x.fecha).startsWith(periodo)) { entradas += x.debito; salidas += x.credito; n++; }
  }
  return { saldo: r2(saldo), entradas: r2(entradas), salidas: r2(salidas), n };
}

// Base del GMF del mes: las salidas de la cuenta, sin el GMF ya contabilizado ni lo anulado.
// gmfIds: ids de comprobantes NB de GMF (no son base).
export function baseGmf(movs, cuenta, periodo, gmfIds) {
  const ids = new Set(gmfIds || []);
  const base = r2(movs.filter(x => x.cuenta === cuenta && String(x.fecha).startsWith(periodo) && x.credito > 0 && !ids.has(x.doc_id)).reduce((s, x) => s + x.credito, 0));
  const ya = r2(movs.filter(x => x.cuenta === cuenta && String(x.fecha).startsWith(periodo) && ids.has(x.doc_id)).reduce((s, x) => s + x.credito, 0));
  return { base, gmf: Math.round(base * TARIFA_GMF), ya };
}
