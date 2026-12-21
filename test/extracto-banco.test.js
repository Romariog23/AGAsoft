import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fechaExtracto, fechaReferencia } from '../src/importar.js';
import { sugerirMapa, leerConMapa, valorMov } from '../src/banco.js';
import { leerExtracto } from '../src/conciliacion.js';
import { leerXlsx } from '../src/xlsxleer.js';
import { zip } from '../src/xlsx.js';

test('fechas sin año (día/mes): el año sale de la referencia; si queda muy adelante, es del año anterior', () => {
  assert.equal(fechaExtracto('4/11', '2026-11-30'), '2026-11-04');
  assert.equal(fechaExtracto('28/12', '2027-01-31'), '2026-12-28');
  assert.equal(fechaExtracto('2026/11/05', '2020-01-01'), '2026-11-05');
  assert.equal(fechaExtracto('31/2', '2026-03-31'), '');
  assert.equal(fechaReferencia([['DESDE', 'HASTA'], ['2026/10/31', '2026/11/30']]), '2026-11-30');
});

// Extracto como lo entrega el banco: encabezado con datos del cliente, Desde/Hasta, y una sola columna VALOR con signo.
const filas = [
  ['Información General:'], ['DESDE', 'HASTA', 'TIPO CUENTA'], ['2026/10/31', '2026/11/30', 'CUENTA DE AHORROS'],
  ['Resumen:'], ['SALDO ANTERIOR', 'TOTAL ABONOS'], ['8,177,732.84', '44.80'],
  ['Movimientos:'], ['FECHA', 'DESCRIPCIÓN', 'SUCURSAL', 'DCTO.', 'VALOR', 'SALDO'],
  ['4/11', 'ABONO INTERESES AHORROS', '', '', '44.80', '8,177,777.64'],
  ['5/11', 'IMPTO GOBIERNO 4X1000', '', '', '-11,512.00', '8,166,265.64'],
  ['5/11', 'TRANSFERENCIA CTA SUC VIRTUAL', '', '123', '-1,060,500.00', '7,105,765.64'],
];

test('movimientos del banco y conciliación leen el extracto con fechas sin año y DCTO.', () => {
  const m = sugerirMapa(filas);
  assert.equal(m.fila, 7); assert.equal(m.modo, 'signo'); assert.equal(m.referencia, 3);
  const r = leerConMapa(filas, m);
  assert.deepEqual(r.lineas.map(x => [x.fecha, valorMov(x)]), [['2026-11-04', 44.8], ['2026-11-05', -11512], ['2026-11-05', -1060500]]);
  assert.equal(r.lineas[2].referencia, '123'); assert.equal(r.errores.length, 0);
  const c = leerExtracto(filas);
  assert.deepEqual(c.faltan, []); assert.equal(c.lineas.length, 3); assert.equal(c.lineas[0].fecha, '2026-11-04');
});

test('Excel con prefijo en las etiquetas (<x:row>, <x:c>, <x:v>) y celdas sin referencia', async () => {
  const x = s => `<x:c t="str"><x:v>${s}</x:v></x:c>`;
  const hoja = `<?xml version="1.0" encoding="utf-8"?><x:worksheet xmlns:x="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><x:sheetData><x:row />`
    + filas.map(f => `<x:row>${f.map(x).join('')}</x:row>`).join('') + `</x:sheetData></x:worksheet>`;
  const b = zip([['xl/workbook.xml', '<x:workbook/>'], ['xl/worksheets/sheet1.xml', hoja]]);
  const rows = await leerXlsx(b.buffer ? b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) : b);
  assert.deepEqual(rows[7].slice(0, 5), ['FECHA', 'DESCRIPCIÓN', 'SUCURSAL', 'DCTO.', 'VALOR']);
  assert.equal(leerConMapa(rows, sugerirMapa(rows)).lineas.length, 3);
});

test('CSV del banco sin títulos (Bancolombia): fecha DDMMAAAA y valor con signo', async () => {
  const { conTitulos } = await import('../src/importar.js');
  const { leerExtracto } = await import('../src/conciliacion.js');
  const rows = [
    ['00000000000', '487', '7', '11122026', '', '1500000.00', '1111', 'PAGO INTERBANC CLIENTE EJEMPLO SAS', '0'],
    ['00000000000', '487', '7', '10122026', '', '-52276.00', '2222', 'PAGO SEGURO', '0'],
    ['00000000000', '487', '7', '10122026', '', '-209.10', '3333', 'IMPTO GOBIERNO 4X1000', '0'],
  ];
  const r = leerExtracto(conTitulos(rows));
  assert.deepEqual(r.faltan, []);
  assert.equal(r.lineas.length, 3);
  assert.deepEqual(r.lineas[0], { fecha: '2026-12-11', descripcion: 'PAGO INTERBANC CLIENTE EJEMPLO SAS', referencia: '', debito: 0, credito: 1500000 });
  assert.equal(r.lineas[2].debito, 209.1);
  // Un archivo con títulos no se toca.
  const con = [['Fecha', 'Valor'], ['01/12/2026', '10']];
  assert.equal(conTitulos(con), con);
});
