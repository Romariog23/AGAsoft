import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sugerirMapa, faltanEnMapa, leerConMapa, valorMov, accionesPara, accionSugerida, cruzarPorAntiguedad, erroresMov, documentoMov, docVigente } from '../src/banco.js';

test('dos columnas: entradas y salidas separadas, con filas de encabezado del banco', () => {
  const rows = [['Bancolombia'], ['Cuenta 123'], ['Fecha', 'Descripción', 'Referencia', 'Débitos', 'Créditos'], ['03/11/2026', 'Transferencia 900123456', '01', '', '5.200.000'], ['04/11/2026', 'Pago proveedor', '', '-1.800.000', ''], ['xx', 'mala', '', '10', '']];
  const m = sugerirMapa(rows);
  assert.equal(m.fila, 2); assert.equal(m.modo, 'dos'); assert.equal(m.salida, 3); assert.equal(m.entrada, 4);
  const r = leerConMapa(rows, m);
  assert.equal(r.lineas.length, 2); assert.equal(valorMov(r.lineas[0]), 5200000); assert.equal(valorMov(r.lineas[1]), -1800000); assert.equal(r.errores.length, 1);
  const inv = leerConMapa(rows, { ...m, invertir: true });
  assert.equal(valorMov(inv.lineas[0]), -5200000);
});

test('una columna con signo, y signo invertido', () => {
  const rows = [['Fecha', 'Concepto', 'Valor'], ['2026-11-04', 'GMF', '-43.080'], ['2026-11-05', 'Abono', '1.000.000,50']];
  const m = sugerirMapa(rows);
  assert.equal(m.modo, 'signo'); assert.deepEqual(faltanEnMapa(m), []);
  const r = leerConMapa(rows, m);
  assert.deepEqual(r.lineas.map(valorMov), [-43080, 1000000.5]);
  assert.deepEqual(leerConMapa(rows, { ...m, invertir: true }).lineas.map(valorMov), [43080, -1000000.5]);
  assert.deepEqual(faltanEnMapa({ ...m, valor: -1 }), ['la columna del valor']);
});

test('acciones según entra o sale, y sugerencia', () => {
  const sale = { debito: 100, credito: 0, descripcion: 'Pago' }, entra = { debito: 0, credito: 100, descripcion: 'Consignación' };
  assert.deepEqual(accionesPara(sale), ['gasto', 'proveedor', 'contable']);
  assert.deepEqual(accionesPara(entra), ['cliente', 'contable']);
  assert.equal(accionSugerida({ ...sale, descripcion: 'GMF 4X1000' }), 'contable');
  assert.equal(accionSugerida(sale), 'gasto'); assert.equal(accionSugerida(entra), 'cliente');
});

test('cruce por antigüedad y lo que sobra queda como anticipo', () => {
  const p = [{ id: 'b', fecha: '2026-10-10', saldo: 300 }, { id: 'a', fecha: '2026-09-01', saldo: 500 }];
  assert.deepEqual(cruzarPorAntiguedad(p, 600), { cruces: [{ id: 'a', valor: 500 }, { id: 'b', valor: 100 }], resto: 0 });
  assert.deepEqual(cruzarPorAntiguedad(p, 1000), { cruces: [{ id: 'a', valor: 500 }, { id: 'b', valor: 300 }], resto: 200 });
});

test('errores: tercero, cuenta auxiliar y cruce que supera el saldo', () => {
  const b = { debito: 1000, credito: 0 };
  assert.ok(erroresMov(b, { accion: 'gasto', tercero_id: '', cuenta: '5305' }, { esAux: c => /^\d{8}$/.test(c) }).length === 2);
  assert.deepEqual(erroresMov(b, { accion: 'gasto', tercero_id: 't', cuenta: '53050501' }, { esAux: c => /^\d{8}$/.test(c) }), []);
  assert.ok(erroresMov(b, { accion: 'cliente', tercero_id: 't' })[0].includes('no aplica'));
  const pend = [{ id: 'f', saldo: 400, doc: 'FC 1' }];
  assert.ok(erroresMov(b, { accion: 'proveedor', tercero_id: 't', cruces: [{ id: 'f', valor: 500 }] }, { pendientes: pend }).some(e => e.includes('supera su saldo')));
});

test('documentos: egreso directo, egreso a CxP con anticipo, recibo con saldo inicial y comprobante con tercero en cada línea', () => {
  const sale = { id: 'x', fecha: '2026-11-04', debito: 1000, credito: 0, descripcion: 'Pago', referencia: 'R1' };
  const g = documentoMov(sale, { accion: 'gasto', tercero_id: 't', cuenta: '53050501' }, '11100501', { empresa_id: 'e' });
  assert.equal(g.tabla, 'compras'); assert.equal(g.row.tipo, 'CE'); assert.equal(g.row.cuenta_pago, '11100501'); assert.deepEqual(g.row.lineas, [{ cuenta: '53050501', descripcion: 'Pago · R1', base: 1000 }]); assert.equal(g.row.total, 1000);
  const pend = [{ id: 'f1', doc: 'FC 1', saldo: 700 }];
  const p = documentoMov(sale, { accion: 'proveedor', tercero_id: 't', cruces: [{ id: 'f1', valor: 700 }] }, '11100501', { pendientes: pend });
  assert.deepEqual(p.row.aplicaciones, [{ compra_id: 'f1', valor: 700, ref: 'FC 1' }]); assert.equal(p.row.anticipo, 300);
  const entra = { id: 'y', fecha: '2026-11-05', debito: 0, credito: 900 };
  const pc = [{ id: 'fv', doc: 'FE 5', saldo: 500 }, { id: 'si|13050501|FE-99', doc: 'FE-99 · 13050501', cuenta: '13050501', cruce: 'FE-99', saldo: 400 }];
  const r = documentoMov(entra, { accion: 'cliente', tercero_id: 'c', cruces: [{ id: 'fv', valor: 500 }, { id: 'si|13050501|FE-99', valor: 400 }] }, '11100501', { pendientes: pc });
  assert.equal(r.tabla, 'documentos'); assert.deepEqual(r.apl, [{ factura_id: 'fv', valor: 500 }]); assert.deepEqual(r.row.cruces, [{ cuenta: '13050501', cruce: 'FE-99', valor: 400, ref: 'FE-99' }]); assert.equal(r.row.anticipo, 0); assert.equal(r.row.total, 900);
  const c = documentoMov(sale, { accion: 'contable', tercero_id: 'b', cuenta: '53050501' }, '11100501');
  assert.equal(c.row.tipo, 'CC'); assert.ok(c.row.lineas.every(l => l.tercero_id === 'b'));
  assert.deepEqual(c.row.lineas.map(l => [l.cuenta, l.debito, l.credito]), [['11100501', 0, 1000], ['53050501', 1000, 0]]);
});

test('documento vigente', () => {
  const docs = { compras: [{ id: 'a', estado: 'contabilizado' }, { id: 'b', estado: 'anulado' }] };
  assert.ok(docVigente({ doc: { t: 'compras', id: 'a' } }, docs)); assert.ok(!docVigente({ doc: { t: 'compras', id: 'b' } }, docs)); assert.ok(!docVigente({}, docs));
});
