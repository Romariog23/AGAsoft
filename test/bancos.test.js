import test from 'node:test';
import assert from 'node:assert/strict';
import { siguienteAuxiliar, lineasOperacion, erroresOperacion, resumenCuenta, baseGmf, cuentasQueFaltan, numeroCorto } from '../src/bancos.js';
import { naturaleza, rubroPorDefecto } from '../src/puc.js';
import { esCuentaBanco } from '../src/conciliacion.js';

const cuadra = ls => Math.abs(ls.reduce((s, l) => s + l.debito - l.credito, 0)) < 0.005;

test('siguiente auxiliar libre de la subcuenta', () => {
  assert.equal(siguienteAuxiliar('112005', [{ codigo: '11200501' }, { codigo: '11200502' }]), '11200503');
  assert.equal(siguienteAuxiliar('111005', []), '11100501');
});

test('transferencia: entra al destino y sale del origen, cada línea con tercero', () => {
  const ls = lineasOperacion({ op: 'transferencia', cuenta: '11100501', destino: '11200501', valor: 1000000, tercero: 'A', terceroDestino: 'B' });
  assert.deepEqual(ls.map(l => [l.cuenta, l.tercero_id, l.debito, l.credito]), [['11200501', 'B', 1000000, 0], ['11100501', 'A', 0, 1000000]]);
  assert.ok(cuadra(ls));
});

test('consignación y retiro mueven caja y banco', () => {
  const c = lineasOperacion({ op: 'consignacion', cuenta: '11100501', caja: '11050501', valor: 500, tercero: 'A' });
  assert.deepEqual(c.map(l => [l.cuenta, l.debito, l.credito]), [['11100501', 500, 0], ['11050501', 0, 500]]);
  const r = lineasOperacion({ op: 'retiro', cuenta: '11100501', caja: '11050501', valor: 500, tercero: 'A' });
  assert.deepEqual(r.map(l => [l.cuenta, l.debito, l.credito]), [['11050501', 500, 0], ['11100501', 0, 500]]);
});

test('GMF y comisión: gasto contra banco', () => {
  const ls = lineasOperacion({ op: 'gmf', cuenta: '11100501', contra: '51159501', valor: 4000, tercero: 'BANCO' });
  assert.deepEqual(ls.map(l => [l.cuenta, l.debito, l.credito]), [['51159501', 4000, 0], ['11100501', 0, 4000]]);
  assert.ok(ls.every(l => l.tercero_id === 'BANCO'));
});

test('intereses ganados: entra el neto y la retención queda como anticipo', () => {
  const ls = lineasOperacion({ op: 'intganados', cuenta: '11200501', contra: '42100501', valor: 10000, retencion: 700, tercero: 'B' });
  assert.deepEqual(ls.map(l => [l.cuenta, l.debito, l.credito]), [['11200501', 9300, 0], ['13551501', 700, 0], ['42100501', 0, 10000]]);
  assert.ok(cuadra(ls));
});

test('errores de la operación', () => {
  const e = erroresOperacion({ op: 'transferencia', fecha: '2026-11-30', cuenta: '11100501', destino: '11100501', valor: 0, tercero: '' }, esCuentaBanco);
  assert.equal(e.length, 3);
  assert.deepEqual(erroresOperacion({ op: 'gmf', fecha: '2026-11-30', cuenta: '11100501', contra: '51159501', valor: 10, tercero: 'x' }, esCuentaBanco), []);
});

test('resumen y base del GMF', () => {
  const movs = [
    { cuenta: '11100501', fecha: '2026-10-10', debito: 1000, credito: 0, doc_id: 'a' },
    { cuenta: '11100501', fecha: '2026-11-02', debito: 500, credito: 0, doc_id: 'b' },
    { cuenta: '11100501', fecha: '2026-11-05', debito: 0, credito: 250000, doc_id: 'c' },
    { cuenta: '11100501', fecha: '2026-11-30', debito: 0, credito: 1000, doc_id: 'g' },
    { cuenta: '11200501', fecha: '2026-11-05', debito: 0, credito: 9, doc_id: 'd' },
  ];
  assert.deepEqual(resumenCuenta(movs, '11100501', '2026-11-30', '2026-11'), { saldo: -249500, entradas: 500, salidas: 251000, n: 3 });
  assert.deepEqual(baseGmf(movs, '11100501', '2026-11', ['g']), { base: 250000, gmf: 1000, ya: 1000 });
});

test('cuentas que faltan con sus padres', () => {
  const n = cuentasQueFaltan(['51159501'], [{ codigo: '5' }, { codigo: '51' }, { codigo: '5115' }], naturaleza, rubroPorDefecto);
  assert.deepEqual(n.map(c => [c.codigo, c.nombre]), [['511595', 'Otros'], ['51159501', 'Gravamen a los movimientos financieros']]);
  assert.equal(numeroCorto('123-456789-00'), '•••• 8900');
});
