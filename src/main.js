import './style.css';
import { UNIDADES_DEF, CODIGOS_DIAN, unidadesDe, erroresUnidad } from './unidades.js';
import { jsonFE, erroresFE, jsonDS, erroresDS, TIPOS_FE, contenidoQR, qrSvg } from './fe.js';
import { crearStore, numeracionPara, motivoNoEliminar, envioValidado } from './store.js';
import { r2, num, parseNit, dvOf, fmtNit, linea, totales, cartera, acreditado, enLetras, TIPOS, CONCEPTOS_NC, CONCEPTOS_ND, TIPOS_ID, SIGLA_ID, FORMAS_PAGO, MEDIOS_PAGO } from './calc.js';
import { datosEjemplo } from './ejemplo.js';
import { TIPOS_COMPRA, CONCEPTOS_NA, ajustableDS, totalesCompra, totalEgreso, asientoCompra, cuentasPorPagar, erroresCompra } from './compras.js';
import { COLOMBIA } from './colombia.js';
import { formasPago, formaDe } from './formas.js';
import { nombreTercero, personaDe, PARTES } from './nombres.js';
import { FORMATOS, CATALOGO, CALCULOS, calculoDe, formato, csvFormato, reglasExogena, reglaDe, nombreConcepto } from './exogena.js';
import { AREAS, CONTRATOS, RIESGOS, PERIODOS, CONCEPTOS as CONCEPTOS_NOM, CONCEPTO, NOVEDADES, TIPOS_HORA, valorHoras, CUENTA_NETO, paramNomina, cuentaGasto, liquidar, totalesNomina, asientoNomina, cuentasFaltantes, cuentasDeNomina, porPagarLaboral, entidadesFaltantes, resumenPorCuenta, pasivosNomina, CUENTAS_SS, CUENTAS_PREST, PRESTACIONES, cuentaContraSugerida, lineasAjuste, MODOS_PAGO, lineasPagoNomina } from './nomina.js';
import { jsonNominaE, jsonNotaNE, totalesNE, erroresNE, avisosNE, lineasDelMes, prestacionesPagadas, fechasPago, referenciaNE } from './nominae.js';
import { TIPOS_RET, conceptosRet, tarifasIva, tarifaAplicada, fotoRet, naturalezaRet } from './impuestos.js';
import { COLORES, MODOS, leerTema, guardarLocal, aplicarTema, normalizar } from './tema.js';
import { PLANTILLAS, csvPlantilla, leerFilas, prepararTerceros, prepararVentas, prepararCompras, prepararSaldos, parseValor, conTitulos } from './importar.js';
import { planInicial, completarPlan, a8, esAuxiliar, parametrosDe, RUBROS, RUBRO, PARAMETROS, nivelDe, naturaleza as naturalezaCta, rubroPorDefecto } from './puc.js';
import { libroVentas, ventasPorCliente, ventasPorProducto, libroCompras, comprasPorProveedor, flujoEfectivo, cambiosPatrimonio, flujoCaja, enlacesPagos, CATEGORIAS_CAJA, auxiliarGeneral, hojasAuxiliarGeneral } from './reportes.js';
import { xlsx } from './xlsx.js';
import { esCuentaBanco, inicioMes, mesAnterior, movimientosLibro, leerExtracto, valorBanco, autoCruzar, cuadraCruce, estadoConciliacion, lineasContabilizar, cuentaSugerida, conceptoBanco, conceptosBanco, puedeCerrar, cuadranSaldos, cruceCierre } from './conciliacion.js';
import { sugerirMapa, faltanEnMapa, leerConMapa, valorMov, ACCIONES, accionesPara, accionSugerida, cruzarPorAntiguedad, erroresMov, documentoMov, docVigente } from './banco.js';
import { leerXlsx } from './xlsxleer.js';
import { BANCOS_CO, TIPOS_CUENTA, tipoDeCuenta, siguienteAuxiliar, datosBancos, numeroCorto, cuentasQueFaltan, OPERACIONES, lineasOperacion, erroresOperacion, resumenCuenta, baseGmf, TARIFA_GMF } from './bancos.js';
import { TIPOS_ACTIVO_DEF, tiposActivo, depreciable, costoTotal, mesSig, finDeMes, cuentasActivo, tablaDepreciacion, mesesContabilizados, estadoActivo, cuotasDelMes, lineasDepreciacion, erroresActivo } from './activos.js';
import { conVersion, inactiva, usosCuenta, trasladarLocal, manejaCartera, carteraComprobantes } from './cuentas.js';
import { hastaAlBloquear, hastaAlDesbloquear } from './bloqueo.js';
import { PERIODOS_IVA, periodo, periodoDe, informeIva, informeRetenciones, certificado, tercerosConRetencion, TIPOS_RETENCION, anexoIva, anexoRetenciones } from './informes.js';
import { MODULOS, moduloDeRuta, tieneModulo, apagadoEnCuenta, fijarModulosCuenta, docsFeMes, precioCuenta, precioAnual, avisoCupo, planDesde, incluye } from './planes.js';
import { avisosEmpresa, avisosVencimientos, pendientes } from './notificaciones.js';
import { formatoDe, moneyTxt, cantTxt } from './formato.js';
import { ALCANCES, cfgCC, nivelesActivos, cuentaConCC, centrosDe, erroresCC, limpiarCC, erroresCentro, normDist, tieneDist, erroresDist, sinCentro, textoDist, aplicarCC } from './centros.js';
import { METODOS, cfgInventario, esInventariable, TIPOS_ITEM, bodegasDe, erroresBodega, esLineaProducto, lineaProducto, TIPOS_INV, CONCEPTOS_AI, bodegaVende, bodegaVentaDe, movimientosInv, costear, existencias, asientoInventario, kardex, costoPorProducto, costoPorVenta } from './inventario.js';
import { iniciarOperacion, operacionActiva, tiposOp, vOperacion, vOpCorte, vOpFacturar, vOpPorCerrar, ICONO_MENU as ICONO_OP } from './operacion-ui.js';
import { escena, vacio } from './ilustraciones.js';
import { iniciarMaquinaria, tipoMaq, vRecibos, vProyectos, vOperadores, vMaquinas, vProgramar, vHorasCliente, vInicioOp } from './maquinaria-ui.js';
import { iniciarCotizaciones, vCotizaciones, vCotizacion } from './cotizaciones-ui.js';
import { calendarioConfigurado, sesionCalendario, entrarCalendario, salirCalendario, cargarCalendario, vencimientos, empresaPorNit, URL_APP_CALENDARIO } from './calendario.js';
import { resumenMensual, carteraEdades, cierreAnual, auxiliarRango, saldosPorTercero, asiento, asientoComprobante, erroresComprobante, TIPOS_COMP, movimientos, balancePrueba, libroAuxiliar, estadoResultados, situacionFinanciera, rubroDe } from './contab.js';

aplicarTema(leerTema());
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Formato escogido por la empresa (Configuración › Formato de números): con o sin decimales, miles con punto o coma.
const fmtEmp = () => formatoDe(emp()?.contabilidad);
const money = v => moneyTxt(r2(num(v)), fmtEmp());
const hoy = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
const sumarDias = (f, n) => { const d = new Date(f + 'T12:00:00'); d.setDate(d.getDate() + Number(n || 0)); return d.toISOString().slice(0, 10); };
const fFecha = f => f ? new Date(f + 'T12:00:00').toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' }) : '';
const opts = (list, sel) => list.map(([v, t]) => `<option value="${esc(v)}" ${String(v) === String(sel ?? '') ? 'selected' : ''}>${esc(t)}</option>`).join('');
const REGIMENES = [['ordinario', 'Régimen ordinario'], ['simple', 'Régimen Simple de Tributación (RST)'], ['especial', 'Régimen tributario especial'], ['no_responsable', 'No responsable de IVA']];

if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('/sw.js').catch(() => {});

const store = crearStore();
const S = { user: null, perfil: null, empresas: [], eid: null, d: null };
const emp = () => S.empresas.find(e => e.id === S.eid) || null;
const terc = id => S.d?.terceros.find(t => t.id === id);
const docById = id => S.d?.documentos.find(d => d.id === id);
const itemsDe = id => (S.d?.items || []).filter(i => i.documento_id === id).sort((a, b) => a.orden - b.orden);
// Líneas de la factura copiadas a una nota crédito: cada una con la cuenta de devolución (la del producto o la de la empresa),
// no con la cuenta de ingreso que tenía en la factura. Se puede cambiar en la columna Cuenta.
const lineasNC = id => itemsDe(id).map(i => ({ ...i, id: undefined, documento_id: undefined, cuenta: a8(S.d.productos.find(p => p.id === i.producto_id)?.cuenta_devolucion || param().devoluciones) }));
const aplDe = id => (S.d?.aplicaciones || []).filter(a => a.recibo_id === id);
const numDoc = d => d.numero ? `${d.prefijo || ''}${d.prefijo ? ' ' : ''}${d.numero}` : 'Borrador';
const nomDoc = d => `${TIPOS[d.tipo].corto} ${numDoc(d)}`;
const docId = t => t ? `${SIGLA_ID[t.tipo_id] || ''} ${fmtNit(t.numero)}${t.dv != null && t.tipo_id === '31' ? '-' + t.dv : ''}` : '';

function toast(msg, err) { const t = $('toast'); t.textContent = msg; t.className = err ? 'bad' : ''; t.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(() => t.hidden = true, err ? 6000 : 3500); }
const fail = e => toast(e?.message || String(e), true);

/* ---------- Inicio de sesión ---------- */
let registro = false;
// Página de entrada: los botones llevan al formulario (entrar o prueba gratis).
const irForm = quiereRegistro => { if (registro !== quiereRegistro) $('aToggle').click(); $('authForm').scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => (quiereRegistro ? $('aNombre') : $('aEmail')).focus({ preventScroll: true }), 350); };
$('lpEntrar').onclick = () => irForm(false);
$('lpPrueba').onclick = () => irForm(true);
$('aToggle').onclick = () => {
  registro = !registro;
  $('fNombre').hidden = !registro;
  $('aSubmit').textContent = registro ? 'Empezar prueba gratis' : 'Entrar';
  $('aToggle').textContent = registro ? 'Ya tengo cuenta: entrar' : 'No tengo cuenta: prueba gratis 15 días';
  $('authSub').textContent = registro ? 'Crea tu cuenta y usa AGAsoft gratis durante 15 días. Al terminar escoges tu plan.' : 'Entra con tu correo y tu clave.';
  $('aPass').autocomplete = registro ? 'new-password' : 'current-password';
  $('eAuth').hidden = $('okAuth').hidden = true;
};
$('authForm').addEventListener('submit', async ev => {
  ev.preventDefault();
  const email = $('aEmail').value.trim(), pass = $('aPass').value, nombre = $('aNombre').value.trim();
  const err = m => { $('eAuth').textContent = m; $('eAuth').hidden = false; };
  $('eAuth').hidden = $('okAuth').hidden = true;
  if (!/^\S+@\S+\.\S+$/.test(email)) return err('Escribe un correo válido.');
  if (pass.length < 8) return err('La clave debe tener al menos 8 caracteres.');
  if (registro && !nombre) return err('Escribe tu nombre.');
  $('aSubmit').disabled = true;
  try {
    if (registro) {
      const r = await store.signUp(email, pass, nombre);
      if (r?.session) return await iniciar();
      $('okAuth').textContent = 'Listo: tienes 15 días gratis. Si te llegó un correo de confirmación, ábrelo; luego entra con este correo y esta clave.'; $('okAuth').hidden = false;
    }
    else { await store.signIn(email, pass); await iniciar(); }
  } catch (e) { err(e.message); } finally { $('aSubmit').disabled = false; }
});
$('salir').onclick = async () => { await store.signOut(); if (store.mode === 'local') return toast('En modo demostración no hay sesión que cerrar.'); location.hash = ''; location.reload(); };

async function iniciar() {
  S.user = await store.session();
  if (!S.user) { $('auth').hidden = false; $('app').hidden = true; return; }
  S.perfil = await store.perfil();
  if (S.perfil?.tema?.color) { const t = normalizar(S.perfil.tema); guardarLocal(t); aplicarTema(t); }
  if (S.perfil?.suspendido) {
    $('auth').hidden = false; $('app').hidden = true;
    $('authSub').textContent = 'Tu cuenta está suspendida. Comunícate con AGAsoft para reactivarla.';
    await store.signOut(); return;
  }
  if (!S.perfil?.aprobado) {
    $('auth').hidden = false; $('app').hidden = true;
    $('authSub').textContent = 'Tu cuenta está pendiente de aprobación. Cuando el administrador la apruebe, vuelve a entrar.';
    await store.signOut(); return;
  }
  if (S.perfil.prueba_hasta && S.perfil.prueba_hasta < hoy()) return finPrueba();
  const dp = diasPrueba(S.perfil.prueba_hasta);
  $('pruebaTag').hidden = dp === null;
  if (dp !== null) { $('pruebaTag').textContent = dp ? `Prueba gratis: ${dp} día${dp === 1 ? '' : 's'}` : 'Prueba gratis: último día'; $('pruebaTag').classList.toggle('bad', dp <= 3); }
  $('auth').hidden = true; $('app').hidden = false;
  $('demoTag').hidden = store.mode !== 'local';
  if (store.publico) { $('demoTag').textContent = 'Demo · se reinicia cada día'; $('demoTag').title = 'Empresa ficticia para probar. Lo que registres se guarda solo en este navegador y se borra al día siguiente.'; }
  $('salir').hidden = store.mode === 'local';
  $('who').textContent = store.mode === 'local' ? '' : (S.perfil?.nombre || S.user.email);
  S.plan = null;
  // Módulos que el administrador le dejó a esta cuenta (lo apagado ahí no sale en el menú).
  fijarModulosCuenta(store.mode === 'supabase' && !S.perfil?.es_admin ? S.perfil?.modulos : null);
  if (store.mode === 'supabase' && !S.perfil?.es_admin) { try { S.plan = (await store.miPlan())?.plan || null; } catch (_) { /* falta 009: sin límites */ } }
  S.empresas = await store.listEmpresas();
  let guardada = null; try { guardada = localStorage.getItem('agasoft-empresa'); } catch (_) {}
  S.eid = S.empresas.find(e => e.id === guardada)?.id || S.empresas[0]?.id || null;
  await cargarEmpresa();
  try { S.leidas = await store.leidas(); } catch (_) { S.leidas = {}; }
  route();
  cargarVencimientos();
}
// Prueba gratis: días que le quedan (null si la cuenta no está en prueba).
function diasPrueba(f) { return f ? Math.max(0, Math.round((new Date(f + 'T12:00:00') - new Date(hoy() + 'T12:00:00')) / 864e5)) : null; }
function opcionesPlan(planes, sel) {
  return `<div class="planes-op" role="radiogroup" aria-label="Planes">${planes.map(p => `<label class="plan-op"><input type="radio" name="plan" value="${p.id}" ${p.id === sel ? 'checked' : ''}>
    <span><b>${esc(p.nombre)}</b> · <span class="mono">${money(p.precio_mensual)}</span> al mes + IVA${p.por_empresa ? ' por empresa' : ''}<br><small class="muted">${esc(p.descripcion)}</small></span></label>`).join('') || '<p class="muted">No hay planes disponibles. Comunícate con AGAsoft.</p>'}</div>`;
}
async function pedirPlan(cont) {
  const id = cont.querySelector('input[name=plan]:checked')?.value;
  if (!id) throw new Error('Escoge un plan.');
  await store.solicitarPlan(id);
}
// Prueba vencida: la cuenta no entra a sus datos hasta que escoja un plan y el administrador lo apruebe.
async function finPrueba() {
  $('auth').hidden = false; $('app').hidden = true; $('authForm').hidden = true;
  let card = $('planCard');
  if (!card) { card = document.createElement('section'); card.id = 'planCard'; card.className = 'auth-card panel stack'; $('auth').append(card); }
  let x = null, planes = [];
  try { [x, planes] = await Promise.all([store.miPlan(), store.planesActivos()]); } catch (e) { fail(e); }
  const pedido = x?.plan_solicitado;
  card.innerHTML = `<h1 class="brand"><span class="brand-logo" role="img" aria-label="AGA"></span><span class="brand-name">soft</span></h1>
    <h2>Tu prueba gratis terminó</h2>
    <p class="sub">Tus 15 días gratis terminaron el ${fFecha(S.perfil.prueba_hasta)}. Tus datos siguen guardados: escoge un plan y, cuando AGAsoft lo apruebe, sigues trabajando donde ibas.</p>
    ${pedido ? `<p class="okmsg">Pediste el plan <b>${esc(pedido.nombre)}</b>. Cuando esté aprobado, vuelve a entrar.</p>` : ''}
    ${opcionesPlan(planes, pedido?.id)}
    <p class="err" id="ePlan" hidden></p>
    <button class="primary" id="pedirP">${pedido ? 'Cambiar el plan pedido' : 'Pedir este plan'}</button>
    <button class="ghost" id="salirP">Salir</button>`;
  $('salirP').onclick = async () => { await store.signOut(); location.reload(); };
  $('pedirP').onclick = async () => {
    $('pedirP').disabled = true; $('ePlan').hidden = true;
    try { await pedirPlan(card); S.perfil = await store.perfil(); await finPrueba(); toast('Plan pedido. AGAsoft lo revisa y lo aprueba.'); }
    catch (e) { $('ePlan').textContent = e.message; $('ePlan').hidden = false; $('pedirP').disabled = false; }
  };
}
// Apariencia: color principal y modo claro/oscuro de cada usuario.
function pintarApariencia() {
  const box = $('apariencia'); if (!box) return;
  const t = leerTema();
  box.innerHTML = `<h3>Apariencia</h3><p class="sub">Escoge el color de tu AGAsoft. Lo ves solo tú, en cualquier equipo donde entres.</p>
    <div class="colores" role="group" aria-label="Color">${COLORES.map(c => `<button type="button" class="color-op" data-color="${c.id}" aria-pressed="${c.id === t.color}"><i style="background:${c.claro}"></i>${esc(c.nombre)}</button>`).join('')}</div>
    <div class="grid2"><div><label for="temaModo">Modo</label><select id="temaModo">${MODOS.map(([v, n]) => `<option value="${v}" ${v === t.modo ? 'selected' : ''}>${n}</option>`).join('')}</select></div></div>`;
  const cambiar = async campos => {
    const nuevo = normalizar({ ...leerTema(), ...campos });
    guardarLocal(nuevo); aplicarTema(nuevo); pintarApariencia();
    if (S.perfil) S.perfil.tema = nuevo;
    try { await store.guardarTema(nuevo); } catch (_) { /* falta 013_tema.sql: queda guardado en este navegador */ }
  };
  box.querySelectorAll('[data-color]').forEach(b => b.onclick = () => cambiar({ color: b.dataset.color }));
  $('temaModo').onchange = () => cambiar({ modo: $('temaModo').value });
}
async function cargarMiPlan() {
  const box = $('miPlan'); if (!box) return;
  try {
    const [x, planes] = await Promise.all([store.miPlan(), store.planesActivos()]);
    if (!$('miPlan')) return;
    box.innerHTML = tuPlan(x, planes);
    if ($('pedirP')) $('pedirP').onclick = async () => {
      try { await pedirPlan(box); toast('Plan pedido. AGAsoft lo revisa y lo aprueba.'); cargarMiPlan(); } catch (e) { fail(e); }
    };
  } catch (_) { box.hidden = true; }
}
async function cargarEmpresa() {
  S.d = S.eid ? await store.loadEmpresa(S.eid) : null;
  if (S.d && !S.d.cuentas.length) {
    try { await store.saveMany('cuentas', planInicial().map(c => ({ ...c, empresa_id: S.eid }))); S.d.cuentas = (await store.loadEmpresa(S.eid)).cuentas; } catch (_) { /* sin permiso para crear el plan */ }
  }
  // Empresas creadas antes de las auxiliares de 8 dígitos: se completan las subcuentas y auxiliares que falten.
  if (S.d && S.d.cuentas.length) {
    const faltan = completarPlan(S.d.cuentas);
    if (faltan.length) try { await store.saveMany('cuentas', faltan.map(c => ({ ...c, empresa_id: S.eid }))); S.d.cuentas = (await store.loadEmpresa(S.eid)).cuentas; } catch (_) { /* sin permiso para crear cuentas */ }
  }
  $('empSel').innerHTML = S.empresas.map(e => `<option value="${e.id}" ${e.id === S.eid ? 'selected' : ''}>${esc(e.nombre)}</option>`).join('') + '<option value="__nueva">+ Nueva empresa</option>';
  $('empSel').hidden = !S.empresas.length;
}
async function recargar() { S.empresas = await store.listEmpresas(); await cargarEmpresa(); }
$('empSel').onchange = async () => {
  const v = $('empSel').value;
  if (v === '__nueva') { $('empSel').value = S.eid || ''; return formEmpresa(); }
  S.eid = v; try { localStorage.setItem('agasoft-empresa', v); } catch (_) {}
  await cargarEmpresa(); location.hash = '#/inicio'; route(); cargarVencimientos();
};
$('menuBtn').onclick = () => { const o = document.body.classList.toggle('nav-open'); $('menuBtn').setAttribute('aria-expanded', o); };

/* ---------- Navegación ---------- */
// Menú lateral: cada módulo con su ícono; los grupos se abren con animación y muestran avisos (vencidas).
const MENU = [
  { k: 'inicio', t: 'Inicio', i: 'inicio' },
  { k: 'calendario', t: 'Calendario', i: 'calendario' },
  { t: 'Ventas', i: 'ventas', l: [['FV', 'Facturas'], ['NC', 'Notas crédito'], ['ND', 'Notas débito'], ['cotizaciones', 'Cotizaciones'], ['RC', 'Recibos de caja'], ['cartera', 'Cartera']] },
  { t: 'Compras y gastos', i: 'compras', l: [['compras/FC', 'Facturas de proveedor'], ['compras/DS', 'Documentos soporte'], ['compras/NA', 'Notas de ajuste al DS'], ['compras/CE', 'Comprobantes de egreso'], ['cxp', 'Cuentas por pagar']] },
  { t: 'Nómina', i: 'nomina', l: [['nomina', 'Liquidaciones de nómina'], ['nominapagos', 'Pagos de nómina'], ['nominapasivos', 'Seguridad social y prestaciones'], ['nominae', 'Nómina electrónica'], ['empleados', 'Empleados'], ['nominacfg', 'Configuración de nómina']] },
  { t: 'Bancos', i: 'bancos', l: [['bancos', 'Mis bancos'], ['bancoops', 'Operaciones bancarias'], ['movbanco', 'Movimientos del banco'], ['conciliacion', 'Conciliación bancaria']] },
  { t: 'Contabilidad', i: 'conta', l: [['comprobantes', 'Comprobantes contables'], ['activos', 'Activos fijos'], ['cierre', 'Cierre contable']] },
  { k: 'informes', t: 'Informes', i: 'informes' },
  { t: 'Inventario', i: 'inventario', l: [['productos', 'Productos y servicios'], ['existencias', 'Existencias'], ['kardex', 'Kardex'], ['ajustesinv', 'Ajustes de inventario'], ['traslados', 'Traslados entre bodegas']] },
  { t: 'Operación', i: 'operacion', op: true, k: 'operacion' },
  { t: 'Terceros', i: 'datos', l: [['clientes', 'Clientes'], ['proveedores', 'Proveedores']] },
  { t: 'Importar plantillas', i: 'importar', l: [['importar', 'Cómo importar'], ['importar/terceros', 'Plantilla de terceros'], ['importar/ventas', 'Plantilla de facturas de venta'], ['importar/compras', 'Plantilla de compras'], ['importar/saldos', 'Plantilla de saldos iniciales']] },
  { k: 'config', t: 'Configuración', i: 'config' },
];
const NAV_ICO = {
  inicio: 'M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  ventas: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5',
  compras: 'M6 2l-3 4v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0',
  nomina: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  conta: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5',
  informes: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  datos: 'M12 8c5 0 9-1.3 9-3s-4-3-9-3-9 1.3-9 3 4 3 9 3M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3',
  importar: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
  config: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  calendario: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01',
  car: 'M9 18l6-6-6-6',
  inventario: 'M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8',
  bancos: 'M3 21h18M3 10h18M12 3l9 5H3zM5 10v8M9.5 10v8M14.5 10v8M19 10v8',
  operacion: ICONO_OP,
};
const navIco = (k, c = 'nav-ico') => `<span class="${c}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${NAV_ICO[k]}"/></svg></span>`;
// Informes y Configuración son un solo enlace del menú: sus páginas de tarjetas llevan a cada pantalla.
const HUB = {
  informes: ['esf', 'er', 'ercomp', 'ercc', 'balance', 'auxiliar', 'auxgeneral', 'iva', 'retpracticadas', 'certificados', 'exogena', 'libroventas', 'ventascliente', 'ventasproducto', 'librocompras', 'comprasproveedor', 'flujoefectivo', 'patrimonio', 'flujocaja', 'costoproducto', 'costoventas'],
  operacion: ['oprecibos', 'opproyectos', 'opoperadores', 'opmaquinas', 'opprogramar', 'opfacturar', 'ophorascliente', 'opporcerrar', 'opcorte'],
  config: ['empresa', 'disenofactura', 'habilitacion', 'numeraciones', 'formaspago', 'puc', 'usuarios', 'miplan', 'retenciones', 'tarifasiva', 'exogenacfg', 'centroscfg', 'unidades', 'inventariocfg', 'bloqueo'],
};
// Avisos del menú: facturas de venta y de proveedor vencidas con saldo.
function avisosNav() {
  if (!S.d) return {};
  const out = {};
  try { const n = cartera(S.d.documentos, S.d.aplicaciones).filter(x => x.saldo > 0.5 && x.diasVencida > 0).length; if (n) out.cartera = [n, `${n} factura${n === 1 ? '' : 's'} de venta vencida${n === 1 ? '' : 's'}`]; } catch (_) {}
  try { const n = cuentasPorPagar(S.d.compras || [], hoy()).filter(x => x.saldo > 0.5 && x.diasVencida > 0).length; if (n) out.cxp = [n, `${n} cuenta${n === 1 ? '' : 's'} por pagar vencida${n === 1 ? '' : 's'}`]; } catch (_) {}
  return out;
}
function renderNav(actual) {
  // Grupos: queda abierto el del módulo actual y los que la persona dejó abiertos.
  let abiertos = []; try { abiertos = JSON.parse(localStorage.getItem('agasoft-menu') || '[]'); } catch (_) {}
  actual = Object.keys(HUB).find(h => HUB[h].includes(actual)) || actual;
  const av = avisosNav();
  $('nav').innerHTML = MENU.map(x => {
    // Operación es opcional por empresa: sin activarla no sale en el menú; con ella, un solo enlace a sus tarjetas.
    if (x.op && !operacionActiva()) return '';
    if (x.i === 'inventario' && !conInv()) x = { ...x, t: 'Productos y servicios', l: [['productos', 'Productos y servicios'], ['existencias', 'Control de inventario']] };
    // Lo que no está habilitado (en la cuenta o en el plan) no se muestra.
    const fuera = k => !tieneModulo(S.plan, moduloDeRuta(k.split('/')[0]));
    if (x.k && fuera(x.k)) return '';
    if (x.l) { x = { ...x, l: x.l.filter(([k]) => !fuera(k)) }; if (!x.l.length && !x.k) return ''; }
    if (x.k) return `<a class="nav-it" href="#/${x.k}" ${x.k === actual ? 'aria-current="page"' : ''}>${navIco(x.i)}<span>${x.t}</span></a>`;
    const open = x.l.some(([k]) => k === actual) || abiertos.includes(x.t), activo = x.l.some(([k]) => k === actual);
    const n = x.l.reduce((s, [k]) => s + (av[k]?.[0] || 0), 0);
    const links = x.l.map(([k, t]) => `<a href="#/${k}" ${k === actual ? 'aria-current="page"' : ''}><span>${t}</span>${av[k] ? `<span class="nav-badge" title="${av[k][1]}">${av[k][0]}</span>` : ''}</a>`).join('');
    return `<div class="nav-g${activo ? ' activo' : ''}" data-g="${x.t}" ${open ? 'data-open' : ''}><button type="button" class="nav-it" aria-expanded="${open}">${navIco(x.i)}<span>${x.t}</span>${n ? `<span class="nav-badge" title="Vencidas" ${open ? 'hidden' : ''}>${n}</span>` : ''}${navIco('car', 'nav-car')}</button><div class="nav-sub"><div>${links}</div></div></div>`;
  }).join('');
  $('nav').querySelectorAll('.nav-g>button').forEach(b => b.onclick = () => {
    const g = b.parentElement, o = g.toggleAttribute('data-open'); b.setAttribute('aria-expanded', o);
    const badge = b.querySelector('.nav-badge'); if (badge) badge.hidden = o;
    const l = [...$('nav').querySelectorAll('.nav-g[data-open]')].map(x => x.dataset.g);
    try { localStorage.setItem('agasoft-menu', JSON.stringify(l)); } catch (_) {}
  });
}
window.addEventListener('hashchange', route);
function route() {
  document.body.classList.remove('nav-open');
  const [ruta, qs = ''] = location.hash.split('?');
  const [, v = 'inicio', arg] = ruta.split('/');
  const q = new URLSearchParams(qs);
  renderNav(['activo', 'activonuevo', 'activoeditar', 'activostipos', 'depreciar'].includes(v) || (v === 'comp' && compById(arg)?.tipo === 'DP') ? 'activos' : ['ajusteinv', 'ajusteinvnuevo', 'ajusteinveditar'].includes(v) ? 'ajustesinv' : ['traslado', 'trasladonuevo', 'trasladoeditar'].includes(v) ? 'traslados' : ['nominanueva', 'nominaeditar', 'nominadoc'].includes(v) ? 'nomina' : v === 'nominapago' || (v === 'comp' && compById(arg)?.tipo === 'PN') ? 'nominapagos' : v === 'comp' && compById(arg)?.tipo === 'NB' ? 'bancoops' : ['nuevo', 'doc', 'editar'].includes(v) ? (arg && TIPOS[arg] ? arg : docById(arg)?.tipo) : ['comp', 'compnuevo', 'compeditar'].includes(v) ? 'comprobantes' : v === 'compras' || (v === 'importar' && arg) ? v + '/' + arg : ['compra', 'compraeditar'].includes(v) ? 'compras/' + (compraById(arg)?.tipo || 'FC') : v === 'compranueva' ? 'compras/' + (q.get('tipo') || 'FC') : ['opregistros', 'opcfg'].includes(v) ? 'oprecibos' : v === 'opcortes' || v === 'opcorte' ? 'opprogramar' : v === 'cotizacion' ? 'cotizaciones' : v);
  pintarCampana();
  const m = $('main');
  document.body.classList.remove('onboarding');
  if (!S.eid && v !== 'usuarios') return sinEmpresa(m);
  try {
    if (v === 'miplan') return vMiPlan(m);
    const mod = moduloDeRuta(v);
    if (apagadoEnCuenta(mod)) return vApagado(m, mod);
    if (!tieneModulo(S.plan, mod)) return vBloqueado(m, mod);
    if (v === 'inicio') return vInicio(m);
    if (v === 'operacion') return operacionActiva() ? vInicioOp(m) : vOperacion(m);
    if (v === 'opcfg' || v === 'opregistros') { location.hash = '#/oprecibos'; return; }
    if (v === 'oprecibos') return operacionActiva() ? vRecibos(m, q) : vOperacion(m);
    if (v === 'opproyectos') return operacionActiva() ? vProyectos(m) : vOperacion(m);
    if (v === 'opoperadores') return operacionActiva() ? vOperadores(m) : vOperacion(m);
    if (v === 'opmaquinas') return operacionActiva() ? vMaquinas(m, q) : vOperacion(m);
    if (v === 'opprogramar') return operacionActiva() ? vProgramar(m, q) : vOperacion(m);
    if (v === 'ophorascliente') return operacionActiva() ? vHorasCliente(m, q) : vOperacion(m);
    if (v === 'opcortes') { location.hash = '#/opprogramar'; return; }
    if (v === 'opcorte') return operacionActiva() ? vOpCorte(m, arg) : vOperacion(m);
    if (v === 'opfacturar') return operacionActiva() ? vOpFacturar(m, arg || tipoMaq()?.id, q) : vOperacion(m);
    if (v === 'opporcerrar') return operacionActiva() ? vOpPorCerrar(m) : vOperacion(m);
    if (v === 'cotizaciones') return vCotizaciones(m);
    if (v === 'cotizacion') return vCotizacion(m, arg);
    if (TIPOS[v]) return vLista(m, v);
    if (v === 'nuevo') return vEditor(m, { tipo: arg, ref: q.get('ref'), tercero: q.get('tercero'), clase: q.get('clase') });
    if (v === 'editar') return vEditor(m, { id: arg });
    if (v === 'doc') return vDoc(m, arg);
    if (v === 'cartera') return vCartera(m);
    if (v === 'clientes') return vClientes(m);
    if (v === 'productos') return vProductos(m);
    if (v === 'numeraciones') return vNumeraciones(m);
    if (v === 'formaspago') return vFormasPago(m);
    if (v === 'inventariocfg') return vInventarioCfg(m);
    if (v === 'centroscfg') return vCentrosCfg(m);
    if (v === 'existencias') return vExistencias(m);
    if (v === 'ajustesinv') return vAjustesInv(m);
    if (v === 'ajusteinvnuevo') return vAjusteInvEditor(m, {});
    if (v === 'ajusteinveditar') return vAjusteInvEditor(m, { id: arg });
    if (v === 'ajusteinv') return vAjusteInv(m, arg);
    if (v === 'traslados') return vTraslados(m);
    if (v === 'unidades') return vUnidades(m);
    if (v === 'trasladonuevo') return vTrasladoEditor(m, {});
    if (v === 'trasladoeditar') return vTrasladoEditor(m, { id: arg });
    if (v === 'traslado') return vTraslado(m, arg);
    if (v === 'kardex') return vKardex(m, q);
    if (v === 'costoproducto') return vCostoProducto(m);
    if (v === 'costoventas') return vCostoVentas(m);
    if (v === 'retenciones') return vRetenciones(m);
    if (v === 'tarifasiva') return vTarifasIva(m);
    if (v === 'cierre') return vCierre(m);
    if (v === 'exogena') return vExogena(m);
    if (v === 'empleados') return vEmpleados(m);
    if (v === 'nomina') return vNominas(m);
    if (v === 'nominanueva') return vNominaEditor(m);
    if (v === 'nominaeditar') return vNominaEditor(m, arg);
    if (v === 'nominadoc') return vNominaDoc(m, arg);
    if (v === 'nominacfg') return vNominaCfg(m);
    if (v === 'nominapasivos') return vNominaPasivos(m);
    if (v === 'nominapagos') return vNominaPagos(m);
    if (v === 'nominae') return vNominaE(m, q.get('mes'));
    if (v === 'nominapago') return vNominaPago(m, { modo: q.get('modo'), tercero: q.get('tercero'), concepto: q.get('concepto') });
    if (v === 'exogenacfg') return vExogenaCfg(m, q.get('f'));
    if (v === 'empresa' || v === 'config') return vEmpresa(m);
    if (v === 'disenofactura') return vDisenoFactura(m);
    if (v === 'habilitacion') return vHabilitacion(m);
    if (v === 'usuarios') return vUsuarios(m);
    if (v === 'puc') return vPuc(m);
    if (v === 'comprobantes') return vComprobantes(m);
    if (v === 'conciliacion') return vConciliacion(m);
    if (v === 'movbanco') return vMovBanco(m);
    if (v === 'bancos') return vBancos(m);
    if (v === 'bancoops') return vBancoOps(m, q);
    if (v === 'activos') return vActivos(m);
    if (v === 'activo') return vActivo(m, arg);
    if (v === 'activonuevo') return vActivoForm(m);
    if (v === 'activoeditar') return vActivoForm(m, arg);
    if (v === 'activostipos') return vActivosTipos(m);
    if (v === 'depreciar') return vDepreciar(m);
    if (v === 'compras') return vCompras(m, arg);
    if (v === 'compra') return vCompra(m, arg);
    if (v === 'compranueva') return vCompraEditor(m, { tipo: q.get('tipo'), tercero: q.get('tercero'), ref: q.get('ref') });
    if (v === 'compraeditar') return vCompraEditor(m, { id: arg });
    if (v === 'cxp') return vCxp(m);
    if (v === 'proveedores') return vProveedores(m);
    if (v === 'importar') return vImportar(m, arg);
    if (v === 'comp') return vComp(m, arg);
    if (v === 'compnuevo') return vCompEditor(m, { tipo: q.get('tipo') });
    if (v === 'compeditar') return vCompEditor(m, { id: arg });
    if (v === 'balance') return vBalance(m);
    if (v === 'auxiliar') return vAuxiliar(m, q);
    if (v === 'auxgeneral') return vAuxGeneral(m);
    if (v === 'informes') return vInformes(m);
    if (v === 'bloqueo') return vBloqueo(m);
    if (v === 'calendario') return vCalendario(m);
    if (v === 'esf') return vEsf(m);
    if (v === 'er') return vEr(m);
    if (v === 'ercomp') return vErComp(m);
    if (v === 'ercc') return vErComp(m, true);
    if (v === 'iva') return vIva(m);
    if (v === 'libroventas') return vLibroVentas(m);
    if (v === 'ventascliente') return vVentasCliente(m);
    if (v === 'ventasproducto') return vVentasProducto(m);
    if (v === 'librocompras') return vLibroCompras(m);
    if (v === 'comprasproveedor') return vComprasProveedor(m);
    if (v === 'flujoefectivo') return vFlujoEfectivo(m);
    if (v === 'patrimonio') return vPatrimonio(m);
    if (v === 'flujocaja') return vFlujoCaja(m);
    if (v === 'retpracticadas') return vRetPracticadas(m);
    if (v === 'certificados') return vCertificados(m, q.get('t'));
    vInicio(m);
  } catch (e) { fail(e); }
}

// Primer ingreso: antes de entrar al software se piden los datos de la empresa y su resolución de facturación.
function sinEmpresa(m) {
  document.body.classList.add('onboarding');
  m.innerHTML = `<section class="onb stack">
    <div class="onb-steps"><span class="on">1. Datos de la empresa</span><span>2. Resolución de facturación</span></div>
    <div class="onb-ilus">${escena()}</div>
    <h2>Te damos la bienvenida a AGAsoft${store.mode !== 'local' && S.perfil?.nombre ? ', ' + esc(S.perfil.nombre.split(' ')[0]) : ''}</h2>
    <p class="sub">Antes de empezar, registra la empresa tal como aparece en el RUT. Estos datos salen en las facturas y en los informes.</p>
    <form id="onbF" class="panel stack" novalidate>${camposEmpresa()}<p class="err" id="onbErr" hidden></p>
      <div class="row end"><button class="primary" id="onbOk">Guardar y continuar</button></div></form>
    ${store.mode === 'local' ? '<p class="hint">Modo demostración: lo que registres se guarda solo en este navegador. <button type="button" class="ghost sm" id="ejemplo">Mejor, cargar una empresa de ejemplo</button></p>' : ''}
  </section>`;
  const f = $('onbF'); activarNit(f);
  f.onsubmit = async ev => {
    ev.preventDefault(); $('onbErr').hidden = true; const btn = $('onbOk'); btn.disabled = true;
    try { await guardarEmpresa(new FormData(f)); pasoResolucion(m); }
    catch (e) { $('onbErr').textContent = e.message; $('onbErr').hidden = false; }
    finally { btn.disabled = false; }
  };
  if ($('ejemplo')) $('ejemplo').onclick = cargarEjemplo;
}
function pasoResolucion(m) {
  document.body.classList.add('onboarding');
  const y = hoy();
  m.innerHTML = `<section class="onb stack">
    <div class="onb-steps"><span class="done">1. Datos de la empresa</span><span class="on">2. Resolución de facturación</span></div>
    <h2>Resolución de facturación de la DIAN</h2>
    <p class="sub">Copia los datos de la resolución que autoriza la numeración de tus facturas. Si todavía no la tienes, puedes hacerlo después en <b>Numeraciones</b>.</p>
    <form id="resF" class="panel stack" novalidate>
      <div class="grid2">${campo('prefijo', 'Prefijo', 'FE', 'maxlength="4" class="mono"')}${campo('resolucion', 'Número de resolución', '', 'required class="mono" inputmode="numeric" placeholder="18764000000000"')}</div>
      <div class="grid3">${campo('fecha_resolucion', 'Fecha de la resolución', '', 'type="date"')}${campo('vigencia_desde', 'Vigente desde', '', 'type="date"')}${campo('vigencia_hasta', 'Vigente hasta', '', 'type="date"')}</div>
      <div class="grid3">${campo('desde', 'Rango desde', 1, 'type="number" min="1" class="mono"')}${campo('hasta', 'Rango hasta', '', 'type="number" min="1" class="mono" required')}${campo('siguiente', 'Siguiente factura a emitir', 1, 'type="number" min="1" class="mono"')}</div>
      <p class="hint">Si ya facturabas en otro programa (Alegra, World Office…), pon en "Siguiente factura" el número que sigue a la última que emitiste.</p>
      <p class="err" id="resErr" hidden></p>
      <div class="row end"><button type="button" class="ghost" id="despues">Lo hago después</button><button class="primary" id="resOk">Guardar y entrar</button></div></form>
  </section>`;
  const entrar = msg => { document.body.classList.remove('onboarding'); toast(msg); location.hash = '#/inicio'; route(); };
  $('despues').onclick = () => entrar('Empresa lista. Registra la resolución en Numeraciones antes de facturar.');
  $('resF').onsubmit = async ev => {
    ev.preventDefault(); $('resErr').hidden = true;
    const fd = new FormData($('resF'));
    const row = { empresa_id: S.eid, tipo: 'FV', prefijo: String(fd.get('prefijo')).trim().toUpperCase(), resolucion: String(fd.get('resolucion')).trim(), fecha_resolucion: fd.get('fecha_resolucion') || null,
      vigencia_desde: fd.get('vigencia_desde') || null, vigencia_hasta: fd.get('vigencia_hasta') || null, desde: Math.round(num(fd.get('desde'))) || 1, hasta: Math.round(num(fd.get('hasta'))), siguiente: Math.round(num(fd.get('siguiente'))) || 1, activa: true, electronica: true };
    const err = !/^[A-Z0-9]{0,4}$/.test(row.prefijo) ? 'El prefijo lleva máximo 4 letras o números.' : !row.resolucion ? 'Escribe el número de la resolución.' : row.hasta < row.desde ? 'Revisa el rango: "hasta" debe ser mayor que "desde".'
      : row.siguiente < row.desde || row.siguiente > row.hasta ? 'La siguiente factura debe estar dentro del rango.' : row.vigencia_desde && row.vigencia_hasta && row.vigencia_hasta < row.vigencia_desde ? 'La vigencia termina antes de empezar.' : '';
    if (err) { $('resErr').textContent = err; $('resErr').hidden = false; return; }
    const btn = $('resOk'); btn.disabled = true;
    try { await store.save('numeraciones', row); await cargarEmpresa(); entrar('Todo listo. Ya puedes crear clientes, productos y facturas.'); }
    catch (e) { $('resErr').textContent = e.message; $('resErr').hidden = false; } finally { btn.disabled = false; }
  };
  void y;
}
async function cargarEjemplo() {
  try {
    const { empresa, terceros, productos, numeraciones } = datosEjemplo(hoy());
    const e = await store.save('empresas', empresa);
    for (const t of terceros) await store.save('terceros', { ...t, empresa_id: e.id });
    for (const p of productos) await store.save('productos', { ...p, empresa_id: e.id });
    for (const n of numeraciones) await store.save('numeraciones', { ...n, empresa_id: e.id });
    S.eid = e.id; await recargar(); location.hash = '#/inicio'; route();
    toast('Empresa de ejemplo creada con clientes, productos y numeraciones.');
  } catch (e) { fail(e); }
}

/* ---------- Diálogo genérico ---------- */
function dialogo(html, onSubmit, { ancho } = {}) {
  const dlg = $('dlg'), f = $('dlgForm');
  dlg.className = ancho ? 'wide' : '';
  f.innerHTML = html + `<p class="err" id="dlgErr" hidden></p>`;
  f.onsubmit = async ev => {
    const btn = ev.submitter;
    if (btn?.value === 'cancel') return;
    ev.preventDefault();
    $('dlgErr').hidden = true;
    try { btn && (btn.disabled = true); const r = await onSubmit(new FormData(f), btn?.value); if (r !== false) dlg.close(); }
    catch (e) { $('dlgErr').textContent = e.message || e; $('dlgErr').hidden = false; }
    finally { btn && (btn.disabled = false); }
  };
  dlg.showModal();
  f.querySelector('input:not([type=hidden]),select,textarea')?.focus();
  return f;
}
const pie = (txt = 'Guardar') => `<div class="row end"><button value="cancel" formnovalidate class="ghost">Cancelar</button><button value="ok" class="primary">${txt}</button></div>`;
function confirmar(titulo, texto, boton = 'Confirmar') {
  return new Promise(res => {
    const dlg = $('dlg');
    dialogo(`<h2>${esc(titulo)}</h2><p>${texto}</p>${pie(boton)}`, () => res(true));
    dlg.addEventListener('close', () => res(false), { once: true });
  });
}
const campo = (k, label, val, extra = '') => `<div><label for="f_${k}">${label}</label><input id="f_${k}" name="${k}" value="${esc(val ?? '')}" ${extra}></div>`;
const campoSel = (k, label, list, val) => `<div><label for="f_${k}">${label}</label><select id="f_${k}" name="${k}">${opts(list, val)}</select></div>`;
const ordenar = l => [...l].sort((a, b) => a.localeCompare(b, 'es'));
const DEPTOS = ordenar(Object.keys(COLOMBIA));
const ubic = x => [x.direccion, x.ciudad, x.departamento && x.departamento !== x.ciudad ? x.departamento : ''].filter(Boolean).join(', ');
// Departamento y municipio de Colombia en listas desplegables; el municipio depende del departamento.
function campoUbicacion(x = {}) {
  let dep = x.departamento || DEPTOS.find(d => COLOMBIA[d].includes(x.ciudad)) || '';
  const munis = dep ? ordenar(COLOMBIA[dep] || []) : [];
  if (x.ciudad && dep && !munis.includes(x.ciudad)) munis.unshift(x.ciudad);
  setTimeout(() => {
    const d = document.querySelector('[data-depto]'), c = document.querySelector('[data-muni]');
    if (!d || !c) return;
    d.onchange = () => { const l = ordenar(COLOMBIA[d.value] || []); c.innerHTML = `<option value="">${d.value ? 'Escoge el municipio…' : 'Primero el departamento'}</option>` + l.map(m => `<option>${esc(m)}</option>`).join(''); c.disabled = !d.value; if (l.length === 1) c.value = l[0]; };
  });
  return `<div class="grid2"><div><label for="f_depto">Departamento</label><select id="f_depto" name="departamento" data-depto><option value="">Escoge el departamento…</option>${DEPTOS.map(d => `<option ${d === dep ? 'selected' : ''}>${esc(d)}</option>`).join('')}</select></div>
    <div><label for="f_muni">Municipio</label><select id="f_muni" name="ciudad" data-muni ${dep ? '' : 'disabled'}><option value="">${dep ? 'Escoge el municipio…' : 'Primero el departamento'}</option>${munis.map(m => `<option ${m === x.ciudad ? 'selected' : ''}>${esc(m)}</option>`).join('')}</select></div></div>`;
}
// NIT con su dígito de verificación al lado, calculado mientras se escribe.
const campoNit = (k, label, val, dv) => `<div><label for="f_${k}">${label}</label><div class="nitrow"><input id="f_${k}" name="${k}" value="${esc(val ?? '')}" required inputmode="numeric" class="mono" placeholder="900123456" autocomplete="off">
  <span class="dvsep" aria-hidden="true">-</span><input class="mono dvbox" data-dv value="${dv ?? ''}" readonly tabindex="-1" aria-label="Dígito de verificación" title="Dígito de verificación (automático)"></div><p class="err" data-nerr hidden></p></div>`;
function ligarDv(input, esNit) {
  const box = input.parentElement.querySelector('[data-dv]'), err = input.closest('div:not(.nitrow)').querySelector('[data-nerr]');
  const ver = () => {
    const activo = esNit(); box.hidden = input.parentElement.querySelector('.dvsep').hidden = !activo;
    const v = input.value.trim(); err.hidden = true;
    if (!activo || !v) { box.value = ''; return; }
    const digitos = v.replace(/[^\d]/g, '');
    if (!/^\d{5,15}$/.test(digitos.split('-')[0])) { box.value = ''; return; }
    const p = parseNit(v.includes('-') ? v : digitos);
    if (p.error) { box.value = ''; err.textContent = p.error; err.hidden = false; return; }
    box.value = p.dv;
    if (p.nit !== digitos && !v.includes('-')) { input.value = p.nit; } // si pegaron el NIT con el DV pegado, se separa
  };
  input.oninput = ver; ver();
  return ver;
}
const check = (k, label, val) => `<label class="check"><input type="checkbox" name="${k}" ${val ? 'checked' : ''}> ${label}</label>`;

/* ---------- Empresa ---------- */
function camposEmpresa(e = {}) {
  return `${campo('nombre', 'Razón social o nombre', e.nombre, 'required maxlength="200"')}
    <div class="grid2">${campoNit('nit', 'NIT', e.nit, e.dv)}
    ${campoSel('tipo_persona', 'Tipo de persona', [['juridica', 'Persona jurídica'], ['natural', 'Persona natural']], e.tipo_persona)}</div>
    <div class="grid2">${campoSel('regimen', 'Régimen', REGIMENES, e.regimen)}
    ${campo('actividad', 'Actividad económica (CIIU)', e.actividad, 'maxlength="60" inputmode="numeric" placeholder="6920"')}</div>
    ${check('responsable_iva', 'Es responsable de IVA (cobra IVA en sus facturas)', e.id ? e.responsable_iva : true)}
    ${campo('direccion', 'Dirección', e.direccion)}
    ${campoUbicacion(e)}
    <div class="grid2">${campo('telefono', 'Teléfono', e.telefono, 'type="tel"')}${campo('correo', 'Correo de facturación', e.correo, 'type="email"')}</div>
    <div><label for="f_pie">Texto al pie de las facturas (opcional)</label><textarea id="f_pie" name="pie_factura" rows="2" maxlength="600">${esc(e.pie_factura)}</textarea></div>`;
}
function activarNit(f) {
  ligarDv(f.querySelector('[name=nit]'), () => true);
}
async function guardarEmpresa(fd, e = {}) {
  const nit = parseNit(fd.get('nit'));
  if (nit.error) throw new Error(nit.error);
  const row = { nombre: fd.get('nombre').trim(), nit: nit.nit, dv: nit.dv, tipo_persona: fd.get('tipo_persona'), regimen: fd.get('regimen'), actividad: fd.get('actividad').trim(),
    responsable_iva: fd.get('responsable_iva') === 'on', direccion: fd.get('direccion').trim(),
    departamento: fd.get('departamento') || '', ciudad: fd.get('ciudad') || '', telefono: fd.get('telefono').trim(), correo: fd.get('correo').trim(), pie_factura: fd.get('pie_factura').trim() };
  if (!row.nombre) throw new Error('Escribe el nombre de la empresa.');
  if (e.id && row.nit !== String(e.nit) && nitBloqueado(e.id)) throw new Error('El NIT no se puede cambiar: la empresa ya emitió facturas electrónicas en producción con este NIT.');
  if (!row.direccion || !row.ciudad) throw new Error('Escribe la dirección y escoge el departamento y el municipio: salen en las facturas.');
  const g = await store.save('empresas', e.id ? { ...row, id: e.id } : row);
  if (!e.id) {
    // Numeraciones internas listas para notas y recibos; la de facturas la pone el usuario con su resolución DIAN.
    for (const [tipo, prefijo] of [['NC', 'NC'], ['ND', 'ND'], ['RC', 'RC']]) await store.save('numeraciones', { empresa_id: g.id, tipo, prefijo, desde: 1, hasta: 999999999, siguiente: 1, activa: true, resolucion: '' });
  }
  S.eid = g.id; try { localStorage.setItem('agasoft-empresa', g.id); } catch (_) {}
  await recargar();
  return g;
}
function formEmpresa(e = {}) {
  const f = dialogo(`<h2>${e.id ? 'Datos de la empresa' : 'Nueva empresa'}</h2>${camposEmpresa(e)}${pie(e.id ? 'Guardar' : 'Crear empresa')}`, async fd => {
    await guardarEmpresa(fd, e);
    toast(e.id ? 'Datos guardados.' : 'Empresa creada. Ahora registra la numeración de facturas.');
    location.hash = e.id ? '#/config' : '#/numeraciones'; route();
  }, { ancho: true });
  activarNit(f);
  // Después de la primera factura electrónica en producción el NIT queda fijo (la DIAN la emitió a ese NIT).
  if (e.id && nitBloqueado(e.id)) { const i = f.querySelector('[name=nit]'); i.readOnly = true; i.title = 'No se puede cambiar'; i.closest('div:not(.nitrow)').insertAdjacentHTML('beforeend', '<p class="hint">Fijo: la empresa ya emitió facturas electrónicas en producción con este NIT.</p>'); }
}
// ¿La empresa ya tiene un documento electrónico aceptado por la DIAN en producción?
const nitBloqueado = eid => eid === S.eid && (S.d?.fe_envios || []).some(x => x.estado === 'aceptado' && x.ambiente === 'produccion');
// Íconos de línea para las tarjetas de Configuración.
const ICO = {
  empresa: 'M3 21h18M5 21V7l7-4 7 4v14M9 9h1M14 9h1M9 13h1M14 13h1M9 17h1M14 17h1',
  usuarios: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  color: 'M12 3a9 9 0 1 0 0 18c.9 0 1.5-.7 1.5-1.5 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.8.7-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.4-4-7.8-9-7.8zM7.5 11.5h.01M10.5 7.5h.01M15.5 8.5h.01',
  plan: 'M12 2l3 6.5 7 .9-5.2 4.8 1.4 7L12 17.8l-6.2 3.4 1.4-7L2 9.4l7-.9z',
  resolucion: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 15l2 2 4-4',
  normal: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5',
  numero: 'M4 9h16M4 15h16M10 3L8 21M16 3l-2 18',
  diseno: 'M3 3h18v18H3zM3 9h18M9 21V9',
  pago: 'M2 5h20v14H2zM2 10h20M6 15h4',
  dian: 'M22 2L11 13M22 2l-7 20-4-9-9-4z',
  puc: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5',
  ret: 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  iva: 'M19 5L5 19M6.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M17.5 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
  exogena: 'M12 8c5 0 9-1.3 9-3s-4-3-9-3-9 1.3-9 3 4 3 9 3M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3',
  nomina: 'M2 7h20v14H2zM16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2',
  admin: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10',
  envio: 'M4 12h12M12 6l6 6-6 6M20 4v16',
  balanza: 'M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z',
  tendencia: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  columnas: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  lista: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  caja: 'M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8',
  flujo: 'M17 3l4 4-4 4M3 7h18M7 21l-4-4 4-4M21 17H3',
  capas: 'M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5',
  caja2: 'M2 7h20v12H2zM16 13h.01M2 11h20M6 3h12',
};
const ico = k => `<span class="cfg-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[k]}"/></svg></span>`;

// Página de tarjetas (Configuración e Informes): grupos [título, tarjetas], buscador y acciones.
// Tarjeta: [clave, ícono, título, estado, acción (#ruta o función), interruptor {id, on}, etiqueta [clase, texto]]
function pintarTarjetas(m, titulo, sub, grupos, buscar) {
  const acciones = {};
  const tarjeta = ([k, ic, t, est, acc, sw, tag]) => {
    if (acc) acciones[k] = acc;
    if (typeof acc === 'string' && !tieneModulo(S.plan, moduloDeRuta(acc.slice(2).split('/')[0]))) return '';
    const bloq = false;
    const cuerpo = `${ico(ic)}<span class="cfg-t"><b>${esc(t)}${tag ? ` <span class="tag ${tag[0]}">${tag[1]}</span>` : ''}${bloq ? ' <span class="tag">Plan superior</span>' : ''}</b><small>${esc(est)}</small></span>`;
    const main = acc ? `<button type="button" class="cfg-main" data-acc="${k}">${cuerpo}${sw ? '' : '<span class="cfg-arrow" aria-hidden="true">›</span>'}</button>` : `<span class="cfg-main">${cuerpo}</span>`;
    return `<div class="cfg-tile" data-q="${esc((t + ' ' + est).toLowerCase())}">${main}${sw ? `<label class="switch" title="${esc(t)}"><input type="checkbox" id="${sw.id}" ${sw.on ? 'checked' : ''} aria-label="${esc(t)}"><i></i></label>` : ''}</div>`;
  };
  m.innerHTML = `<header class="vhead cfg-top"><div><h2>${titulo}</h2><p class="sub">${sub}</p></div><input type="search" id="cfgBuscar" class="cfg-buscar" placeholder="${buscar}" aria-label="${buscar}"></header>
  ${grupos.filter(Boolean).map(([g, l]) => { const t = l.filter(Boolean).map(tarjeta).join(''); return t ? `<section class="cfg-g"><h3>${g}</h3><div class="cfg-grid">${t}</div></section>` : ''; }).join('')}
  <p class="cfg-nada muted" hidden>Nada coincide con la búsqueda.</p>`;
  m.querySelectorAll('[data-acc]').forEach(b => b.onclick = () => { const a = acciones[b.dataset.acc]; if (typeof a === 'string') location.hash = a; else a(); });
  $('cfgBuscar').oninput = () => {
    const q = $('cfgBuscar').value.trim().toLowerCase();
    m.querySelectorAll('.cfg-g').forEach(g => { let n = 0; g.querySelectorAll('.cfg-tile').forEach(t => { const ok = !q || t.dataset.q.includes(q); t.hidden = !ok; n += ok; }); g.hidden = !n; });
    m.querySelector('.cfg-nada').hidden = !!m.querySelector('.cfg-tile:not([hidden])');
  };
}
// Informes: todos en tarjetas, por grupo.
function vInformes(m) {
  const d = S.d, cart = cartera(d.documentos, d.aplicaciones).filter(c => c.saldo > 0.009);
  const porCobrar = r2(cart.reduce((s, c) => s + c.saldo, 0)), vencido = r2(cart.filter(c => c.diasVencida > 0).reduce((s, c) => s + c.saldo, 0));
  pintarTarjetas(m, 'Informes', 'Escoge un informe. Todos se filtran por fechas y se pueden imprimir o descargar.', [
    ['Ventas', [
      ['ventascliente', 'usuarios', 'Ventas por cliente', 'Quién te compra más', '#/ventascliente'],
      ['ventasproducto', 'caja', 'Ventas por producto', 'Qué se vende más', '#/ventasproducto'],
      ['libroventas', 'normal', 'Libro de ventas', 'Facturas y notas del período', '#/libroventas'],
      ['cartera', 'pago', 'Cartera por edades', porCobrar ? `${money(porCobrar)} por cobrar` : 'Sin saldos por cobrar', '#/cartera', null, vencido ? ['warn', 'Vencida'] : null],
    ]],
    ['Costos', [
      ['costoventas', 'tendencia', 'Costo detallado por venta', 'Venta, costo y margen de cada factura', '#/costoventas'],
      ['costoproducto', 'caja', 'Costo de ventas por producto', 'Costo y utilidad de cada producto', '#/costoproducto'],
    ]],
    ['Compras', [
      ['comprasproveedor', 'empresa', 'Compras por proveedor', 'A quién le compras más', '#/comprasproveedor'],
      ['librocompras', 'resolucion', 'Libro de compras', 'Facturas de proveedor y soportes', '#/librocompras'],
      ['cxp', 'envio', 'Cuentas por pagar por edades', 'Lo que debes a proveedores', '#/cxp'],
    ]],
    ['Contables', [
      ['esf', 'balanza', 'Estado de situación financiera', 'Activos, pasivos y patrimonio', '#/esf'],
      ['er', 'tendencia', 'Estado de resultados', 'Ingresos, costos y gastos', '#/er'],
      ['flujoefectivo', 'flujo', 'Estado de flujos de efectivo', 'Método indirecto', '#/flujoefectivo'],
      ['patrimonio', 'capas', 'Cambios en el patrimonio', 'Movimiento del capital y resultados', '#/patrimonio'],
      ['balance', 'lista', 'Balance de prueba', 'Saldos por cuenta y tercero', '#/balance'],
      ['auxiliar', 'puc', 'Libro auxiliar', 'Movimientos de una cuenta', '#/auxiliar'],
      ['auxgeneral', 'lista', 'Auxiliar general detallado', 'Todos los comprobantes por fecha · Excel', '#/auxgeneral'],
    ]],
    ['Financieros', [
      ['ercomp', 'columnas', 'Resultados comparativo', 'Meses lado a lado', '#/ercomp'],
      ...(ccCfg().activo ? [['ercc', 'columnas', 'Resultados por centro de costo', 'Un centro por columna', '#/ercc']] : []),
      ['flujocaja', 'caja2', 'Flujo de caja', 'Entradas y salidas por mes', '#/flujocaja'],
    ]],
    ['Impuestos', [
      ['iva', 'iva', 'IVA del período', 'Formulario 300', '#/iva'],
      ['retpracticadas', 'ret', 'Retenciones practicadas', 'Formulario 350', '#/retpracticadas'],
      ['certificados', 'resolucion', 'Certificados de retención', 'Por proveedor y año', '#/certificados'],
      ['exogena', 'exogena', 'Medios magnéticos', 'Información exógena', '#/exogena'],
    ]],
    ['Nómina', [
      ['nominapasivos', 'nomina', 'Seguridad social y prestaciones', 'Saldos por entidad', '#/nominapasivos'],
    ]],
  ], 'Buscar un informe…');
}

// Configuración: tarjetas por grupo con el estado de cada ajuste; los interruptores se cambian ahí mismo.
function vEmpresa(m) {
  const e = emp(), d = S.d;
  const res = d.numeraciones.find(n => n.tipo === 'FV' && n.activa && n.electronica);
  const resN = d.numeraciones.find(n => n.tipo === 'FV' && n.activa && !n.electronica);
  const tema = leerTema(), colorN = COLORES.find(c => c.id === tema.color)?.nombre || '', modoN = MODOS.find(x => x[0] === tema.modo)?.[1] || '';
  const venceRes = res?.vigencia_hasta && res.vigencia_hasta < sumarDias(hoy(), 30);
  // [clave, ícono, título, estado, acción (#ruta o función), interruptor {id, on}, etiqueta]
  const grupos = [
    ['Empresa', [
      ['datos', 'empresa', 'Datos de la empresa', `NIT ${fmtNit(e.nit)}-${e.dv} · ${REGIMENES.find(r => r[0] === e.regimen)?.[1] || e.regimen || ''}`, () => formEmpresa(e)],
      ['usuarios', 'usuarios', 'Usuarios', 'Quién entra y con qué permiso', '#/usuarios'],
      ['apariencia', 'color', 'Apariencia', `${colorN} · ${modoN}`, abrirApariencia],
      ['formatonum', 'numero', 'Formato de números', `${money(1234567.89)} · ${fmtEmp().decimales ? 'con decimales' : 'sin decimales'}`, formFormatoNum],
      !S.perfil?.es_admin && ['miplan', 'plan', 'Mi plan', S.plan?.nombre ? `Plan ${S.plan.nombre}` : 'Lo que incluye tu plan', '#/miplan'],
    ]],
    ['Facturación', [
      ['resolucion', 'resolucion', 'Resolución DIAN', res ? `${res.prefijo || ''} ${res.desde}–${res.hasta} · sigue ${res.siguiente}` : 'Sin registrar', () => res ? formNumeracion(res) : formNumeracion({ tipo: 'FV', prefijo: 'FE', electronica: true }), null, !res ? ['bad', 'Falta'] : venceRes ? ['warn', 'Por vencer'] : null],
      ['dian', 'dian', 'Factura electrónica', feHabilitada() ? 'Conectada y habilitada' : 'Conectar con Factus y probar', '#/habilitacion', null, feHabilitada() ? ['ok', 'Activa'] : null],
      ['normal', 'normal', 'Factura normal', resN ? `${resN.prefijo || ''} · sigue ${resN.siguiente}` : 'No electrónica, sin DIAN', () => resN ? formNumeracion(resN) : formNumeracion({ tipo: 'FV', prefijo: 'FN', electronica: false, hasta: 999999999 }), { id: 'factNormal', on: facturaNormal() }],
      ['numeraciones', 'numero', 'Numeraciones', `${d.numeraciones.filter(n => n.activa).length} activas`, '#/numeraciones'],
      ['disenofactura', 'diseno', 'Diseño de la factura', 'Logo, color y textos', '#/disenofactura'],
      ['formaspago', 'pago', 'Formas de pago', `${formasPago(e.contabilidad, param()).length} configuradas`, '#/formaspago'],
    ]],
    ['Contabilidad e impuestos', [
      ['puc', 'puc', 'Plan de cuentas', `${d.cuentas.length} cuentas · PUC y NIIF`, '#/puc'],
      ['retenciones', 'ret', 'Conceptos de retención', 'Bases y tarifas', '#/retenciones'],
      ['tarifasiva', 'iva', 'Tarifas de IVA', 'Cuenta por tarifa', '#/tarifasiva'],
      ['bloqueo', 'lista', 'Bloqueo de periodos', e.bloqueado_hasta ? `Bloqueado hasta el ${fFecha(e.bloqueado_hasta)}` : 'Sin meses bloqueados', '#/bloqueo', null, e.bloqueado_hasta ? ['ok', 'Activo'] : null],
      ['exogenacfg', 'exogena', 'Medios magnéticos', 'Formatos y conceptos', '#/exogenacfg'],
      ['nominacfg', 'nomina', 'Nómina', 'Valores del año y entidades', '#/nominacfg'],
      ['centroscfg', 'capas', 'Centros de costo', ccCfg().activo ? `${nivelesActivos(ccCfg()).map(n => n.nombre).join(' · ')} · ${ccCfg().alcance === 'todo' ? 'balance y resultado' : 'solo resultado'}` : 'Desactivados', '#/centroscfg', { id: 'ccOn', on: ccCfg().activo }],
      ['unidades', 'numero', 'Unidades de medida', `${unidades().length} unidades · código DIAN`, '#/unidades'],
      ['inventariocfg', 'caja', 'Bodegas y método de costeo', `${METODOS.find(x => x[0] === cfgInventario(e.contabilidad).metodo)[1]} · ${bodegas().length} bodega${bodegas().length === 1 ? '' : 's'}`, '#/inventariocfg'],
    ]],
    ['Módulos opcionales', [
      ['operacion', 'capas', 'Operación', operacionActiva() ? 'Modo Maquinaria amarilla: recibos, proyectos, operadores y máquinas' : 'Escoge el modo al activarla (Maquinaria amarilla)', '#/operacion', { id: 'opOn', on: operacionActiva() }],
    ]],
    S.perfil?.es_admin && ['Administrador', [
      ['feHab', 'admin', 'Habilitada ante la DIAN', 'Ya superó el set de pruebas', null, { id: 'feHab', on: feHabilitada() }],
      ['feActiva', 'envio', 'Botón "Enviar a la DIAN"', 'En facturas y notas electrónicas', null, { id: 'feActiva', on: feActiva() }],
    ]],
  ].filter(Boolean);
  pintarTarjetas(m, 'Configuración', esc(e.nombre), grupos, 'Buscar un ajuste…');
  m.insertAdjacentHTML('beforeend', `<div class="row cfg-peligro"><button class="ghost" id="delEmp">Borrar esta empresa</button>${store.mode === 'local' ? `<button class="ghost" id="delDemo">${store.publico ? 'Volver al demo inicial' : 'Borrar datos de demostración'}</button>` : ''}</div>`);
  const interruptor = (id, clave, msgOn, msgOff, antes) => { if ($(id)) $(id).onchange = async ev => {
    const on = ev.target.checked;
    if (antes && on && !await antes()) { ev.target.checked = false; return; }
    try { await guardarContab(clave, on); toast(on ? msgOn : msgOff); } catch (er) { fail(er); ev.target.checked = !on; }
  }; };
  if ($('ccOn')) $('ccOn').onchange = async ev => { try { await guardarContab('cc', { ...(emp()?.contabilidad?.cc || {}), activo: ev.target.checked }); toast(ev.target.checked ? 'Centros de costo activados: configúralos y crea los centros.' : 'Centros de costo desactivados.'); if (ev.target.checked) location.hash = '#/centroscfg'; else route(); } catch (er) { fail(er); ev.target.checked = !ev.target.checked; } };
  if ($('opOn')) $('opOn').onchange = async ev => { if (ev.target.checked && !operacionActiva()) { location.hash = '#/operacion'; return; } try { await guardarContab('operacion', { ...(emp()?.contabilidad?.operacion || {}), activo: ev.target.checked }); toast(ev.target.checked ? 'Operación activada para esta empresa.' : 'Operación apagada: los registros se conservan.'); route(); } catch (er) { fail(er); ev.target.checked = !ev.target.checked; } };
  interruptor('factNormal', 'factura_normal', 'Facturas normales habilitadas para esta empresa.', 'Facturas normales ocultas: solo se ofrece la factura electrónica.');
  interruptor('feHab', 'fe_habilitada', 'Facturación electrónica habilitada para esta empresa.', 'Facturación electrónica deshabilitada para esta empresa.',
    () => confirmar('Empresa habilitada ante la DIAN', 'Confirma que esta empresa ya superó el set de pruebas de la DIAN. Desde ahora se pueden emitir facturas y notas electrónicas con su numeración.', 'Sí, está habilitada'));
  interruptor('feActiva', 'fe_activa', 'Envío a la DIAN activado para esta empresa.', 'Envío a la DIAN oculto para esta empresa.');
  $('delEmp').onclick = async () => {
    if (!await confirmar('Borrar empresa', `Se borrará <b>${esc(e.nombre)}</b> con todos sus clientes, productos y documentos. Esto no se puede deshacer.`, 'Borrar')) return;
    try { await store.remove('empresas', e.id); S.eid = null; await recargar(); S.eid = S.empresas[0]?.id || null; await cargarEmpresa(); location.hash = '#/inicio'; route(); } catch (er) { fail(er); }
  };
  if ($('delDemo')) $('delDemo').onclick = async () => { if (await confirmar(store.publico ? 'Volver al demo inicial' : 'Borrar demostración', store.publico ? 'Se borra lo que registraste y vuelve la empresa de demostración como estaba al empezar.' : 'Se borran todas las empresas y documentos de este navegador.', store.publico ? 'Volver al inicial' : 'Borrar todo')) { store.borrarDemo(); location.hash = ''; location.reload(); } };
}
function formFormatoNum() {
  const f = fmtEmp(), ej = x => moneyTxt(1234567.89, x);
  const pinta = () => { const fd = new FormData($('dlgForm')); $('fnEj').textContent = ej({ decimales: fd.get('dec') === '1', miles: fd.get('miles') }); };
  dialogo(`<h2>Formato de números</h2><p class="hint">Cómo se muestran los valores en pantallas, facturas e informes de esta empresa. Los valores guardados no cambian.</p>
    <div class="grid2">${campoSel('dec', 'Decimales', [['1', 'Con decimales (,00)'], ['0', 'Sin decimales']], f.decimales ? '1' : '0')}${campoSel('miles', 'Separador de miles', [['.', 'Punto: 1.234.567,89'], [',', 'Coma: 1,234,567.89']], f.miles)}</div>
    <p>Así se verá: <b class="mono" id="fnEj">${ej(f)}</b></p>${pie()}`, async fd => {
    await guardarContab('formato_num', { decimales: fd.get('dec') === '1', miles: fd.get('miles') === ',' ? ',' : '.' });
    toast('Formato de números guardado.'); route();
  });
  $('f_dec').onchange = $('f_miles').onchange = pinta;
}
function abrirApariencia() {
  dialogo('<section id="apariencia" class="stack"></section><div class="row end"><button value="cancel" class="primary">Listo</button></div>', () => {});
  pintarApariencia();
  $('dlg').addEventListener('close', () => { if (/^#\/(config|empresa)/.test(location.hash)) route(); }, { once: true });
}

/* ---------- Inicio ---------- */
function vInicio(m) {
  const e = emp(), d = S.d, mes = hoy().slice(0, 7);
  const em = d.documentos.filter(x => x.estado === 'emitido');
  const delMes = (t, k = mes) => em.filter(x => x.tipo === t && x.fecha.startsWith(k));
  const ventasDe = k => r2(delMes('FV', k).reduce((s, x) => s + num(x.base), 0) - delMes('NC', k).reduce((s, x) => s + num(x.base), 0) + delMes('ND', k).reduce((s, x) => s + num(x.base), 0));
  const ventas = ventasDe(mes), mesAnt = new Date(Date.UTC(+mes.slice(0, 4), +mes.slice(5, 7) - 2, 1)).toISOString().slice(0, 7), ventasAnt = ventasDe(mesAnt);
  const varPct = ventasAnt > 0 ? Math.round((ventas - ventasAnt) / ventasAnt * 100) : null;
  const R = resumenMensual(movs(), hoy(), 12), edades = carteraEdades(cartera(d.documentos, d.aplicaciones));
  const cart = cartera(d.documentos, d.aplicaciones).filter(c => c.saldo > 0.009);
  const porCobrar = r2(cart.reduce((s, c) => s + c.saldo, 0)), vencido = r2(cart.filter(c => c.diasVencida > 0).reduce((s, c) => s + c.saldo, 0));
  const recaudo = r2(delMes('RC').reduce((s, x) => s + num(x.total), 0));
  const faltan = [];
  if (!d.numeraciones.some(n => n.tipo === 'FV' && n.activa)) faltan.push(['numeraciones', 'Registra la resolución de numeración de facturas.']);
  if (!d.terceros.length) faltan.push(['clientes', 'Crea tu primer cliente.']);
  if (!d.productos.length) faltan.push(['productos', 'Crea tus productos o servicios.']);
  if (d.numeraciones.some(n => n.tipo === 'FV' && n.electronica && n.activa) && !feHabilitada()) faltan.push(['habilitacion', 'Conecta tu facturación electrónica con la DIAN (Factus).']);
  const ult = [...d.documentos].sort((a, b) => (b.creado_en || '').localeCompare(a.creado_en || '')).slice(0, 5);
  const on = new Set(cfgInicio()), W = k => on.has(k);
  const medios = WIDGETS.filter(([k]) => W(k) && WIDGET_HTML[k]).map(([k]) => WIDGET_HTML[k]({ R, edades, em, cart }));
  m.innerHTML = `<header class="vhead"><div><h2>${esc(e.nombre)}</h2><p class="sub mono">NIT ${fmtNit(e.nit)}-${e.dv}</p></div>
    <div class="row"><button id="iniCfg" title="Escoger qué se ve en el Inicio">Personalizar</button></div></header>
  ${verIlus() ? `<section class="panel ini-hero"><div class="stack"><h2>${saludo()}</h2><p class="sub">Tu contabilidad conectada en un solo lugar: facturas, compras, nómina e informes siempre al día.</p><div><button type="button" class="sm ghost" id="iniIlus">Ocultar imagen</button></div></div>${escena()}</section>` : ''}
  ${avisoFe()}
  ${faltan.length ? `<section class="panel stack callout"><h3>Para empezar a facturar</h3><ol class="steps-list">${faltan.map(([k, t]) => `<li><a href="#/${k}">${t}</a></li>`).join('')}</ol></section>` : ''}
  ${W('kpis') ? `<section class="kpis">
    <div class="kpi"><span>Ventas del mes (sin IVA)</span><b class="mono">${money(ventas)}</b>${varPct !== null ? `<small class="${varPct >= 0 ? 'k-up' : 'k-down'}">${varPct >= 0 ? '▲' : '▼'} ${Math.abs(varPct)} % vs. ${MESES_NOM[+mesAnt.slice(5) - 1]}</small>` : ''}</div>
    <div class="kpi"><span>Recaudo del mes</span><b class="mono">${money(recaudo)}</b></div>
    <div class="kpi"><span>Cartera por cobrar</span><b class="mono">${money(porCobrar)}</b></div>
    <div class="kpi ${vencido > 0 ? 'warn' : ''}"><span>Cartera vencida</span><b class="mono">${money(vencido)}</b></div>
    <div class="kpi ${R.utilidad < 0 ? 'warn' : ''}"><span>${R.utilidad < 0 ? 'Pérdida' : 'Utilidad'} del año</span><b class="mono">${money(Math.abs(R.utilidad))}</b><small class="muted">Ene–${MESES_NOM[+mes.slice(5) - 1].slice(0, 3)} ${mes.slice(0, 4)}</small></div>
  </section>` : ''}
  ${medios.length ? `<div class="ini-widgets">${medios.join('')}</div>` : ''}
  ${W('ultimos') ? `<section class="panel stack"><h3>Últimos documentos</h3>${tablaDocs(ult, true) || vacio('Todavía no hay documentos.')}</section>` : ''}
  ${!on.size ? '<p class="muted">No escogiste nada para el Inicio. Usa <b>Personalizar</b> para mostrar tus indicadores.</p>' : ''}`;
  $('iniCfg').onclick = () => { dialogo(`<h2>Personalizar el Inicio</h2><p class="hint">Escoge lo que quieres ver. Queda guardado para esta empresa en este equipo.</p>
    <div class="w-opc"><label class="check"><input type="checkbox" name="ilus" value="1" ${verIlus() ? 'checked' : ''}> <span><b>Imagen de bienvenida</b><br><span class="hint">Saludo con la ilustración de AGAsoft arriba del Inicio.</span></span></label>${WIDGETS.map(([k, t, , desc]) => `<label class="check"><input type="checkbox" name="w" value="${k}" ${on.has(k) ? 'checked' : ''}> <span><b>${t}</b><br><span class="hint">${desc}</span></span></label>`).join('')}</div>
    <p><button type="button" class="sm ghost" id="wDef">Volver a lo de fábrica</button></p>${pie()}`, fd => { guardarInicio(fd.getAll('w')); fijarIlus(fd.has('ilus')); vInicio(m); });
    $('wDef').onclick = () => { $('dlgForm').querySelectorAll('[name=w]').forEach(c => c.checked = WIDGETS.find(w => w[0] === c.value)[2]); $('dlgForm').querySelector('[name=ilus]').checked = true; };
  };
  if ($('iniIlus')) $('iniIlus').onclick = () => { fijarIlus(false); vInicio(m); };
}
// Imagen de bienvenida del Inicio: se ve por defecto; ocultarla queda guardado por empresa en este equipo.
const verIlus = () => { try { return localStorage.getItem('agasoft-ilus-' + S.eid) !== '0'; } catch (_) { return true; } };
const fijarIlus = v => { try { localStorage.setItem('agasoft-ilus-' + S.eid, v ? '1' : '0'); } catch (_) { /* sin almacenamiento */ } };
const saludo = () => { const h = new Date().getHours(), n = store.mode !== 'local' && S.perfil?.nombre ? ', ' + esc(S.perfil.nombre.split(' ')[0]) : ''; return (h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches') + n; };

/* ---------- Widgets del Inicio ---------- */
// [clave, nombre, visible de fábrica, descripción]. Lo que cada quien escoge se guarda en este equipo, por empresa.
const WIDGETS = [
  ['kpis', 'Indicadores del mes', true, 'Ventas, recaudo, cartera y utilidad del año.'],
  ['grafica', 'Ingresos y gastos por mes', true, 'Gráfica de los últimos 12 meses.'],
  ['edades', 'Cartera por edades', true, 'Lo que te deben, por días de vencida.'],
  ['bancos', 'Caja y bancos', false, 'Saldo de cada cuenta de caja y bancos a hoy.'],
  ['vencer', 'Facturas por vencer', false, 'Las que vencen en los próximos 15 días.'],
  ['clientes', 'Mejores clientes del año', false, 'Los 5 clientes con más ventas.'],
  ['productos', 'Productos más vendidos', false, 'Los 5 productos o servicios con más ventas en el año.'],
  ['pagar', 'Cuentas por pagar', false, 'Lo que les debes a tus proveedores.'],
  ['impuestos', 'Impuestos por pagar', false, 'IVA, retenciones e ICA según la contabilidad.'],
  ['nomina', 'Nómina', false, 'Última nómina, seguridad social y prestaciones por pagar.'],
  ['ultimos', 'Últimos documentos', true, 'Los 5 documentos más recientes.'],
];
const cfgInicio = () => { try { const v = JSON.parse(localStorage.getItem('agasoft-inicio-' + S.eid) || 'null'); if (Array.isArray(v)) return v; } catch (_) { /* sin almacenamiento */ } return WIDGETS.filter(w => w[2]).map(w => w[0]); };
const guardarInicio = l => { try { localStorage.setItem('agasoft-inicio-' + S.eid, JSON.stringify(l)); } catch (_) { /* sin almacenamiento */ } };
// Saldo a hoy por cuenta (o por tercero) de las cuentas que cumplen re; signo: 1 = débito − crédito, −1 = crédito − débito.
function saldosA(re, signo, porTercero) {
  const h = hoy(), s = {};
  for (const x of movs()) if (re.test(x.cuenta) && x.fecha <= h) { const k = porTercero ? x.tercero_id || '' : x.cuenta; s[k] = r2((s[k] || 0) + signo * (x.debito - x.credito)); }
  return Object.entries(s).filter(([, v]) => Math.abs(v) > 0.009).sort((a, b) => b[1] - a[1]);
}
const wPanel = (titulo, cuerpo, link, ancho) => `<section class="panel stack${ancho ? ' w-ancho' : ''}"><div class="ini-h"><h3>${titulo}</h3>${link ? `<a class="hint" href="${link[0]}">${link[1]}</a>` : ''}</div>${cuerpo}</section>`;
// Lista con barra proporcional: filas [nombre, valor, detalle?].
function wLista(filas, vacio, total) {
  if (!filas.length) return `<p class="muted">${vacio}</p>`;
  const max = Math.max(...filas.map(f => Math.abs(f[1])), 1);
  return `<div class="w-list">${filas.map(([n, v, det]) => `<div class="w-row"><span class="w-n">${esc(n)}${det ? `<small class="hint"> · ${esc(det)}</small>` : ''}</span><b class="mono">${money(v)}</b><i class="w-bar" style="width:${Math.max(2, Math.abs(v) / max * 100)}%"></i></div>`).join('')}
    ${total !== undefined ? `<div class="w-row w-tot"><span>Total</span><b class="mono">${money(total)}</b></div>` : ''}</div>`;
}
const WIDGET_HTML = {
  grafica: ({ R }) => wPanel('Ingresos y gastos por mes', graficaMeses(R), null, true).replace('<h3>Ingresos y gastos por mes</h3>', '<h3>Ingresos y gastos por mes</h3><span class="muted">Últimos 12 meses, según la contabilidad</span>'),
  edades: ({ edades }) => wPanel('Cartera por edades', barraEdades(edades)),
  bancos: () => { const l = saldosA(/^11/, 1); return wPanel('Caja y bancos', wLista(l.map(([c, v]) => [nomCta(c), v, c]), 'Sin saldos en caja ni bancos.', r2(l.reduce((s, x) => s + x[1], 0))), ['#/bancos', 'Ver bancos']); },
  vencer: ({ cart }) => {
    const h = hoy(), lim = new Date(Date.parse(h + 'T12:00:00Z') + 15 * 864e5).toISOString().slice(0, 10);
    const l = cart.filter(c => !c.diasVencida && c.factura.vence && c.factura.vence >= h && c.factura.vence <= lim).sort((a, b) => a.factura.vence.localeCompare(b.factura.vence)).slice(0, 8);
    return wPanel('Facturas por vencer', l.length ? `<div class="w-list">${l.map(c => `<div class="w-row"><span class="w-n"><a class="mono" href="#/doc/${c.factura.id}">${esc(numDoc(c.factura))}</a> ${esc(terc(c.factura.tercero_id)?.nombre || '')}<small class="hint"> · vence ${fFecha(c.factura.vence)}</small></span><b class="mono">${money(c.saldo)}</b></div>`).join('')}</div>` : '<p class="muted">Ninguna factura vence en los próximos 15 días.</p>', ['#/cartera', 'Ver cartera']);
  },
  clientes: ({ em }) => {
    const y = hoy().slice(0, 4), t = {};
    for (const x of em) if (x.fecha.startsWith(y) && ['FV', 'NC', 'ND'].includes(x.tipo)) t[x.tercero_id] = r2((t[x.tercero_id] || 0) + (x.tipo === 'NC' ? -1 : 1) * num(x.base));
    const l = Object.entries(t).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).slice(0, 5);
    return wPanel(`Mejores clientes ${y}`, wLista(l.map(([id, v]) => [terc(id)?.nombre || '', v]), 'Todavía no hay ventas este año.'), ['#/FV', 'Ver facturas']);
  },
  productos: ({ em }) => {
    const y = hoy().slice(0, 4), fv = new Set(em.filter(x => x.tipo === 'FV' && x.fecha.startsWith(y)).map(x => x.id)), t = {};
    for (const it of S.d.items || []) if (fv.has(it.documento_id)) { const k = it.codigo || it.descripcion || 'Sin código', x = t[k] = t[k] || { n: it.descripcion || k, v: 0, q: 0 }; x.v = r2(x.v + linea(it).base); x.q += num(it.cantidad); }
    const l = Object.values(t).sort((a, b) => b.v - a.v).slice(0, 5);
    return wPanel(`Productos más vendidos ${y}`, wLista(l.map(x => [x.n, x.v, `${x.q} und.`]), 'Todavía no hay ventas este año.'), ['#/productos', 'Ver productos']);
  },
  pagar: () => { const l = saldosA(/^(22|2335)/, -1, true).filter(([, v]) => v > 0); return wPanel('Cuentas por pagar', wLista(l.slice(0, 6).map(([id, v]) => [terc(id)?.nombre || '(sin tercero)', v]), 'No les debes a proveedores.', r2(l.reduce((s, x) => s + x[1], 0))), ['#/cxp', 'Ver cuentas por pagar']); },
  impuestos: () => { const l = saldosA(/^(2365|2367|2368|2408|2412)/, -1); return wPanel('Impuestos por pagar', wLista(l.map(([c, v]) => [nomCta(c), v, c]), 'No hay impuestos por pagar en la contabilidad.', r2(l.reduce((s, x) => s + x[1], 0))), ['#/balance', 'Ver balance']); },
  nomina: () => {
    const n = [...nominas()].filter(x => x.estado === 'contabilizado').sort((a, b) => b.hasta.localeCompare(a.hasta))[0], ms = movs(), h = hoy();
    const tot = re => r2(pasivosNomina(ms, h, re).reduce((s, x) => s + x.total, 0));
    if (!n && !empleados().length) return wPanel('Nómina', '<p class="muted">Todavía no hay empleados. <a href="#/empleados">Créalos</a> para liquidar la nómina.</p>');
    return wPanel('Nómina', `<div class="w-list">${n ? `<div class="w-row"><span class="w-n">Última nómina: <a href="#/nominadoc/${n.id}">${numNE(n.numero)}</a><small class="hint"> · ${esc(nomPeriodo(n))}</small></span><b class="mono">${money(n.neto)}</b></div>` : ''}
      <div class="w-row"><span class="w-n">Seguridad social y parafiscales por pagar</span><b class="mono">${money(tot(CUENTAS_SS))}</b></div>
      <div class="w-row"><span class="w-n">Prestaciones sociales por pagar</span><b class="mono">${money(tot(CUENTAS_PREST))}</b></div></div>`, ['#/nominapasivos', 'Ver detalle']);
  },
};

/* ---------- Gráficas del Inicio ---------- */
const cifraCorta = v => { const a = Math.abs(v); return a >= 1e9 ? `${r2(v / 1e9)} mil M` : a >= 1e6 ? `${Math.round(v / 1e5) / 10} M` : a >= 1e3 ? `${Math.round(v / 1e3)} mil` : String(Math.round(v)); };
function graficaMeses(R) {
  if (!R.ingresos.some(Boolean) && !R.gastos.some(Boolean)) return '<p class="muted">Cuando registres facturas, compras o comprobantes, aquí verás tus ingresos y gastos de cada mes.</p>';
  const W = 760, H = 260, L = 56, B = 26, T = 10, max = Math.max(1, ...R.ingresos, ...R.gastos);
  const paso = (() => { const e = 10 ** Math.floor(Math.log10(max / 3)); return [1, 2, 2.5, 5, 10].map(k => k * e).find(k => max / k <= 4); })();
  const tope = Math.ceil(max / paso) * paso, y = v => T + (H - T - B) * (1 - Math.max(0, v) / tope), bw = (W - L) / R.meses.length;
  const cx = i => L + i * bw + bw / 2, ult = R.meses.length - 1;
  let g = '';
  for (let v = 0; v <= tope + 1e-6; v += paso) g += `<line class="ch-grid" x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}"/><text class="ch-lab" x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${cifraCorta(v)}</text>`;
  R.ingresos.forEach((v, i) => { const m = R.meses[i], nom = MESES_NOM[+m.slice(5) - 1];
    g += `<g><title>${nom} ${m.slice(0, 4)}\nIngresos: ${money(v)}\nGastos y costos: ${money(R.gastos[i])}</title><rect class="ch-bar ${i === ult ? 'now' : ''}" x="${L + i * bw + bw * .18}" y="${y(v)}" width="${bw * .64}" height="${Math.max(0, y(0) - y(v))}" rx="4"/></g>
      <text class="ch-lab" x="${cx(i)}" y="${H - 8}" text-anchor="middle">${nom.slice(0, 3)}</text>`; });
  g += `<polyline class="ch-line" points="${R.gastos.map((v, i) => `${cx(i)},${y(v)}`).join(' ')}"/>` + R.gastos.map((v, i) => `<circle class="ch-dot" cx="${cx(i)}" cy="${y(v)}" r="3.5"/>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ingresos y gastos de los últimos 12 meses">${g}</svg>
    <div class="ch-ley"><span><i class="sw-bar"></i>Ingresos</span><span><i class="sw-line"></i>Gastos y costos</span></div>`;
}
function barraEdades(edades) {
  const tot = r2(edades.reduce((s, [, v]) => s + v, 0));
  if (!tot) return '<p class="muted">No hay cartera pendiente.</p>';
  return `<div class="ed-bar">${edades.map(([, v], i) => v ? `<div class="ed-${i}" style="width:${v / tot * 100}%"></div>` : '').join('')}</div>
    ${edades.map(([k, v], i) => `<div class="ed-row"><span><i class="ed-dot ed-${i}"></i>${k}</span><b class="mono">${money(v)}</b></div>`).join('')}
    <div class="ed-row ed-tot"><span>Total</span><b class="mono">${money(tot)}</b></div>
    <a href="#/cartera" class="hint">Ver cartera</a>`;
}

/* ---------- Listas de documentos ---------- */
function estadoTag(d) {
  const c = d.tipo === 'RC' ? '' : ' ' + claseTag(d);
  if (d.estado === 'borrador') return '<span class="tag">Borrador</span>' + c;
  if (d.estado === 'anulado') return '<span class="tag bad">Anulado</span>';
  return '<span class="tag ok">Emitido</span>' + c + notasTag(d);
}
// Factura con notas crédito o débito emitidas que la corrigen.
function notasTag(d) {
  if (d.tipo !== 'FV') return '';
  const ns = S.d.documentos.filter(x => x.ref_id === d.id && x.estado === 'emitido');
  return ['NC', 'ND'].map(t => { const n = ns.filter(x => x.tipo === t).length; return n ? ` <span class="tag warn" title="${ns.filter(x => x.tipo === t).map(x => esc(numDoc(x))).join(', ')}">Con nota ${t === 'NC' ? 'crédito' : 'débito'}${n > 1 ? ` (${n})` : ''}</span>` : ''; }).join('');
}
const claseTag = d => d.electronica ? '<span class="tag el">Electrónica</span>' : '<span class="tag">Normal</span>';
// Notas y recibos: la factura que afectan y su saldo actual en cartera (factura de contado = 0).
function celdasSaldoRef(d, cart) {
  const fs = d.tipo === 'RC' ? S.d.aplicaciones.filter(a => a.recibo_id === d.id).map(a => docById(a.factura_id)).filter(Boolean) : [docById(d.ref_id)].filter(Boolean);
  if (!fs.length) return `<td class="muted">${d.tipo === 'RC' ? 'Anticipo' : '—'}</td><td class="r mono">—</td>`;
  const saldo = r2(fs.reduce((t, f) => t + Math.max(0, cart[f.id]?.saldo || 0), 0));
  return `<td class="mono">${fs.map(f => esc(numDoc(f))).join(', ')}</td><td class="r mono">${saldo > 0.009 ? money(saldo) : `${money(0)} <span class="tag ok">Sin saldo</span>`}</td>`;
}
function tablaDocs(list, conTipo) {
  if (!list.length) return '';
  const cart = Object.fromEntries(cartera(S.d.documentos, S.d.aplicaciones).map(c => [c.factura.id, c]));
  return `<div class="tbl-wrap"><table class="tbl"><thead><tr>${conTipo ? '<th>Documento</th>' : '<th>Número</th>'}<th>Fecha</th><th>Cliente</th><th class="r">Total</th>${!conTipo && list[0]?.tipo === 'FV' ? '<th class="r">Saldo</th>' : ''}${!conTipo && list[0] && list[0].tipo !== 'FV' ? '<th>Factura</th><th class="r">Saldo en cartera</th>' : ''}<th>Estado</th></tr></thead><tbody>
    ${list.map(d => { const c = cart[d.id]; return `<tr class="click" data-go="#/${d.estado === 'borrador' ? 'editar' : 'doc'}/${d.id}">
      <td class="mono"><a href="#/${d.estado === 'borrador' ? 'editar' : 'doc'}/${d.id}">${conTipo ? esc(nomDoc(d)) : esc(numDoc(d))}</a></td><td>${fFecha(d.fecha)}</td><td>${esc(terc(d.tercero_id)?.nombre || '')}</td>
      <td class="r mono">${money(d.tipo === 'RC' ? d.total : d.neto)}</td>${!conTipo && d.tipo !== 'FV' ? celdasSaldoRef(d, cart) : ''}${!conTipo && d.tipo === 'FV' ? `<td class="r mono">${c ? (c.saldo > 0.009 ? money(c.saldo) + (c.diasVencida ? ` <span class="tag bad">${c.diasVencida} d</span>` : '') : '<span class="tag ok">Pagada</span>') : d.estado === 'emitido' ? money(0) : '—'}</td>` : ''}<td>${estadoTag(d)}</td></tr>`; }).join('')}
  </tbody></table></div>`;
}
document.addEventListener('click', ev => { const tr = ev.target.closest('tr[data-go]'); if (tr && !ev.target.closest('a,button')) location.hash = tr.dataset.go; });

function vLista(m, tipo) {
  const T = TIPOS[tipo];
  let q = '', est = '';
  m.innerHTML = `<header class="vhead"><h2>${T.plural}</h2>${tipo === 'FV' ? `<div class="row">${facturaNormal() ? '<a class="btn" href="#/nuevo/FV?clase=normal">Nueva factura normal</a>' : ''}<a class="btn primary" href="#/nuevo/FV?clase=electronica">Nueva factura electrónica</a></div>`
    : `<a class="btn primary" href="#/nuevo/${tipo}">Nueva ${T.corto.toLowerCase().replace('recibo', 'recibo de caja')}</a>`}</header>
    <div class="row filters"><input id="q" type="search" placeholder="Buscar por número o cliente"><select id="est" aria-label="Estado"><option value="">Todos</option><option value="borrador">Borradores</option><option value="emitido">Emitidos</option><option value="anulado">Anulados</option></select></div>
    ${tipo === 'NC' || tipo === 'ND' ? `<p class="hint">Las notas se crean desde la factura que corrigen. También puedes crear una aquí y escoger la factura.</p>` : ''}
    <section class="panel" id="lst"></section>`;
  const pintar = () => {
    const l = S.d.documentos.filter(d => d.tipo === tipo && (!est || d.estado === est) && (!q || `${numDoc(d)} ${terc(d.tercero_id)?.nombre} ${terc(d.tercero_id)?.numero}`.toLowerCase().includes(q)))
      .sort((a, b) => (b.fecha + String(b.numero ?? 9e15).padStart(16, '0')).localeCompare(a.fecha + String(a.numero ?? 9e15).padStart(16, '0')));
    $('lst').innerHTML = tablaDocs(l) || (q || est ? `<p class="muted">No hay ${T.plural.toLowerCase()} con ese filtro.</p>` : vacio(`Todavía no hay ${T.plural.toLowerCase()}.`));
  };
  $('q').oninput = () => { q = $('q').value.trim().toLowerCase(); pintar(); };
  $('est').onchange = () => { est = $('est').value; pintar(); };
  pintar();
}

/* ---------- Editor de documentos ---------- */
function facturasCliente(tid) { return S.d.documentos.filter(d => d.tipo === 'FV' && d.estado === 'emitido' && (!tid || d.tercero_id === tid)); }
function nuevoItem(p) { return { producto_id: p?.id || '', bodega_id: p && esInventariable(p) && conInv() ? bodegaVentaDe(p, bodegas()) ?? '' : '', codigo: p?.codigo || '', descripcion: p?.nombre || '', unidad: p?.unidad || 'UND', cantidad: 1, precio: num(p?.precio), descuento_pct: 0, iva_pct: emp().responsable_iva ? num(p?.iva_pct ?? 19) : 0 }; }
// Retenciones con concepto (Impuestos › Conceptos de retención): cada tipo tiene un selector de concepto y su porcentaje.
const RET_PCT = { retefuente: 'retefuente_pct', reteiva: 'reteiva_pct', reteica: 'reteica_milaje' };
const conceptos = (uso, tipo) => conceptosRet(emp()?.contabilidad, param(), uso, tipo);
const conceptoSel = (uso, tipo, idSel) => conceptos(uso, tipo).find(c => c.id === $(idSel)?.value) || null;
// Concepto que corresponde a un documento: el que tiene guardado o, si no, el de la misma tarifa.
const conceptoDoc = (uso, tipo, doc) => { const g = doc.retenciones?.[tipo]?.concepto, cs = conceptos(uso, tipo), v = num(doc[RET_PCT[tipo]]);
  return (g && cs.find(c => c.id === g)) || (v ? cs.find(c => num(c.tarifa) === v) : null) || null; };
function campoRet(uso, tipo, ids, doc) {
  const T = TIPOS_RET[tipo], sel = conceptoDoc(uso, tipo, doc);
  return `<div><label for="${ids[0]}">${T.corto} <a class="hint" href="#/retenciones">Conceptos</a></label>
    <select id="${ids[0]}" data-retc="${tipo}"><option value="">Sin concepto (escribe el ${T.unidad === '%' ? 'porcentaje' : 'valor por mil'})</option>${conceptos(uso, tipo).map(c => `<option value="${c.id}" ${c.id === sel?.id ? 'selected' : ''}>${esc(c.nombre)} · ${num(c.tarifa)}${T.unidad === '%' ? '%' : '‰'}${num(c.base_minima) ? ` · base mín. ${money(c.base_minima)}` : ''}</option>`).join('')}</select>
    <input id="${ids[1]}" type="number" min="0" max="100" step="0.001" class="mono" aria-label="${T.corto} ${T.unidad}" value="${num(doc[RET_PCT[tipo]]) || ''}"><p class="hint" id="${ids[0]}H"></p></div>`;
}
// Conecta los selectores: al escoger un concepto pone su tarifa (o 0 si la base no llega a la base mínima).
function ligarRet(uso, mapa, base) {
  for (const [tipo, [idS, idP]] of Object.entries(mapa)) if ($(idS)) $(idS).onchange = () => { const c = conceptoSel(uso, tipo, idS); if (c) { $(idP).value = tarifaAplicada(c, base()) || ''; } $(idP).dispatchEvent(new Event('input', { bubbles: true })); };
}
// Antes de calcular: respeta la base mínima de cada concepto y devuelve la foto de los conceptos para guardar en el documento.
// previo: las retenciones guardadas del documento que se edita; si el concepto es el mismo conserva su cuenta (lo registrado no cambia).
function leerRet(uso, mapa, base, previo = {}) {
  const out = {};
  for (const [tipo, [idS, idP]] of Object.entries(mapa)) {
    const c = $(idS) && conceptoSel(uso, tipo, idS); if (!c) { if ($(idS + 'H')) $(idS + 'H').textContent = ''; continue; }
    if (num(c.base_minima) > 0) { const t = tarifaAplicada(c, base); if (num($(idP).value) !== t) $(idP).value = t || ''; $(idS + 'H').textContent = t ? '' : `No aplica: la base es menor que ${money(c.base_minima)}.`; }
    const p = previo?.[tipo];
    out[tipo] = p?.concepto === c.id ? { ...fotoRet(c), cuenta: p.cuenta, naturaleza: p.naturaleza } : fotoRet(c);
  }
  return out;
}
// Cuando cambia el cliente o proveedor: pone el concepto que coincide con la tarifa propuesta.
function syncRet(uso, mapa) { for (const [tipo, [idS, idP]] of Object.entries(mapa)) if ($(idS)) { const v = num($(idP).value), c = v ? conceptos(uso, tipo).find(x => num(x.tarifa) === v) : null; $(idS).value = c?.id || ''; } }
const optsIva = actual => { const ts = tarifasIva(emp()?.contabilidad); const v = String(num(actual)); return (ts.some(t => String(num(t.tarifa)) === v) ? '' : `<option value="${v}" selected>${v}</option>`) + ts.map(t => `<option value="${num(t.tarifa)}" ${String(num(t.tarifa)) === v ? 'selected' : ''}>${num(t.tarifa)}</option>`).join(''); };
function retDe(t) { return t ? { retefuente_pct: num(t.retefuente_pct), reteiva_pct: num(t.reteiva_pct), reteica_milaje: num(t.reteica_milaje) } : { retefuente_pct: 0, reteiva_pct: 0, reteica_milaje: 0 }; }

function vEditor(m, { id, tipo, ref, tercero, clase }) {
  let doc, items, apl, retGuardadas = {};
  if (id) {
    const d = docById(id);
    if (!d) { m.innerHTML = '<p>No se encontró el documento.</p>'; return; }
    // Guardados se pueden editar; los electrónicos solo hasta que la DIAN los acepte.
    if (d.estado !== 'borrador' && (d.estado !== 'emitido' || (d.electronica && envioAceptado(id)))) { location.replace('#/doc/' + id); return; }
    doc = { ...d }; items = itemsDe(id).map(i => ({ ...i })); apl = aplDe(id).map(a => ({ ...a })); tipo = d.tipo;
    retGuardadas = JSON.parse(JSON.stringify(d.retenciones || {}));
  } else {
    if (!TIPOS[tipo]) { location.replace('#/inicio'); return; }
    const f = ref && docById(ref);
    const t = terc(f?.tercero_id || tercero);
    doc = { empresa_id: S.eid, tipo, fecha: hoy(), tercero_id: t?.id || '', forma_pago: t?.plazo_dias > 0 ? 'credito' : 'contado', vence: t?.plazo_dias > 0 ? sumarDias(hoy(), t.plazo_dias) : '', medio_pago: 'transferencia', ref_id: f?.tipo === 'FV' && (tipo === 'NC' || tipo === 'ND') ? f.id : '', concepto: tipo === 'NC' ? '1' : tipo === 'ND' ? '4' : '', observaciones: '', anticipo: 0, ...retDe(t) };
    // Clase de la factura: la que se pidió; si no, normal salvo que solo exista numeración electrónica. Las notas heredan la de su factura.
    const numFV = el => S.d.numeraciones.some(x => x.tipo === 'FV' && x.activa && !!x.electronica === el);
    doc.electronica = tipo === 'FV' ? (!facturaNormal() || (clase ? clase === 'electronica' : !numFV(false) && numFV(true))) : (tipo === 'NC' || tipo === 'ND') ? notaElectronica(f) : false;
    if (f && tipo !== 'RC') Object.assign(doc, { retefuente_pct: num(f.retefuente_pct), reteiva_pct: num(f.reteiva_pct), reteica_milaje: num(f.reteica_milaje) });
    items = tipo === 'NC' && f ? lineasNC(f.id) : tipo === 'RC' ? [] : [nuevoItem()];
    apl = tipo === 'RC' && f ? [{ factura_id: f.id, valor: Math.max(0, saldoDe(f.id)) }] : [];
  }
  const T = TIPOS[tipo], esNota = tipo === 'NC' || tipo === 'ND', esRC = tipo === 'RC';
  // Bodega por línea (factura y nota crédito) cuando hay control de inventario y más de una bodega.
  // La factura solo deja escoger bodegas que venden; la nota crédito puede devolver a cualquiera.
  const conBod = conInv() && (tipo === 'FV' || tipo === 'NC') && bodegas().length > 1;
  const prodDe = pid => S.d.productos.find(x => x.id === pid);
  const bodEf = it => it.bodega_id || prodDe(it.producto_id)?.bodega_id || bodegas()[0].id;
  const selBodIt = it => {
    const p = prodDe(it.producto_id); if (!p || !esInventariable(p)) return '<span class="muted">—</span>';
    const l = bodegas().filter(b => tipo !== 'FV' || bodegaVende(b)), sel = it.bodega_id || (tipo === 'FV' ? bodegaVentaDe(p, bodegas()) : bodEf(it)) || '';
    if (!it.bodega_id && sel) it.bodega_id = sel;
    const fuera = !l.some(b => b.id === sel) ? `<option value="${esc(sel)}" selected>${esc(bodegaDe(sel)?.nombre || '?')} (no vende)</option>` : '';
    return `<select data-k="bodega_id" class="w-bod" aria-label="Bodega">${fuera}${l.map(b => `<option value="${esc(b.id)}" ${b.id === sel ? 'selected' : ''}>${esc(b.codigo)} · ${esc(b.nombre)}</option>`).join('')}</select>`;
  };
  const RET_V = { retefuente: ['rfC', 'rf'], reteiva: ['riC', 'ri'], reteica: ['ricaC', 'rica'] };
  // Documento ya guardado (con número) que el dueño está editando: conserva su número.
  const editando = !!id && doc.estado === 'emitido';
  // Solo los electrónicos tienen borrador y se emiten; los demás contabilizan al guardar.
  const esElec = () => tipo === 'FV' ? !!doc.electronica : esNota ? notaElectronica(docById(($('ref') && $('ref').value) || doc.ref_id)) : false;
  const clientes = [...S.d.terceros].filter(t => t.es_cliente !== false || t.id === doc.tercero_id).sort((a, b) => a.nombre.localeCompare(b.nombre));
  m.innerHTML = `<header class="vhead"><div><h2>${editando ? `Editar ${esc(nomDoc(doc))}` : `${id ? 'Editar' : 'Nueva'} ${T.nombre.toLowerCase()}`}${tipo === 'FV' && !editando ? ` <span id="claseTag">${claseTag(doc)}</span>` : ''}</h2><p class="sub" id="edSub"></p></div></header>
  ${['FV', 'NC', 'ND'].includes(tipo) ? avisoFe() : ''}
  <form id="ed" class="stack" novalidate>
    <section class="panel grid-doc">
      <div class="span2"><label for="cli">Cliente</label>
        <div class="row nowrap"><select id="cli" required><option value="">Escoge el cliente…</option>${clientes.map(t => `<option value="${t.id}" ${t.id === doc.tercero_id ? 'selected' : ''}>${esc(t.nombre)} · ${esc(fmtNit(t.numero))}</option>`).join('')}</select>
        <button type="button" id="newCli" title="Crear cliente">+ Nuevo</button></div></div>
      <div><label for="fecha">Fecha</label><input id="fecha" type="date" value="${doc.fecha}" required></div>
      ${tipo === 'FV' && (facturaNormal() || !doc.electronica) ? `<div><label for="clase">Clase de factura</label><select id="clase" ${editando ? 'disabled' : ''}>${opts([['normal', 'Normal (no electrónica)'], ['electronica', 'Electrónica (DIAN)']], doc.electronica ? 'electronica' : 'normal')}</select></div>` : ''}
      ${tipo === 'FV' ? `<div><label for="fp">Forma de pago <a class="hint" href="#/formaspago">Configurar</a></label><select id="fp">${fVenta().map(f => `<option value="${f.id}" ${f.id === formaDe(fVenta(), doc.forma_pago === 'credito', doc.cuenta_pago).id ? 'selected' : ''}>${esc(f.nombre)}${f.credito ? '' : ` · ${esc(f.cuenta)}`}</option>`).join('')}</select></div>
        <div id="wVence"><label for="vence">Vence</label><input id="vence" type="date" value="${doc.vence || ''}"></div>` : ''}
      ${esRC ? `<div><label for="rfp">Forma de pago <a class="hint" href="#/formaspago">Configurar</a></label><select id="rfp">${optsContado(fVenta(), doc.cuenta_pago || (doc.id ? (doc.medio_pago === 'efectivo' ? param().caja : param().bancos) : ''))}</select></div>` : ''}
      ${tipo === 'FV' || esRC ? `<div id="wMp"><label for="mp">Medio de pago</label><select id="mp">${opts(MEDIOS_PAGO, doc.medio_pago)}</select></div>` : ''}
      ${esNota ? `<div class="span2"><label for="ref">Factura que corrige</label><select id="ref" required></select></div>
        <div class="span2"><label for="con">Concepto de la ${T.corto.toLowerCase()}</label><select id="con">${opts(tipo === 'NC' ? CONCEPTOS_NC : CONCEPTOS_ND, doc.concepto)}</select></div>` : ''}
    </section>
    ${panelCC()}
    ${esRC ? `<section class="panel stack"><h3>Facturas que paga</h3><div id="aplW"></div>
      <div class="grid2"><div><label for="ant">Anticipo o pago sin factura</label><input id="ant" type="number" min="0" step="0.01" class="mono" value="${num(doc.anticipo) || ''}"></div></div></section>` :
    `<section class="panel stack"><div class="vhead"><h3>Productos o servicios</h3>${esNota && doc.concepto === '2' ? '' : '<button type="button" id="addIt">+ Agregar línea</button>'}</div>
      <datalist id="prods">${S.d.productos.filter(p => p.activo !== false).map(p => `<option value="${esc(p.codigo)}">${esc(p.nombre)} · ${money(p.precio)}</option>`).join('')}</datalist>
      <datalist id="prodsN">${S.d.productos.filter(p => p.activo !== false).map(p => `<option value="${esc(p.nombre)}">${esc(p.codigo)} · ${money(p.precio)}</option>`).join('')}</datalist>
      <div class="tbl-wrap"><table class="tbl items"><thead><tr><th>Código</th><th>Descripción</th><th>Cuenta</th>${conBod ? '<th>Bodega</th>' : ''}<th class="r">Cant.</th><th class="r">Precio unit.</th><th class="r">Desc. %</th><th class="r">IVA %</th>${ccCfg().activo ? '<th>Centro de costo</th>' : ''}<th class="r">Total</th><th></th></tr></thead><tbody id="its"></tbody></table></div>
      <datalist id="ctasIt">${optsLista(cuentasAux())}</datalist>
      ${!emp().responsable_iva ? '<p class="hint">La empresa no es responsable de IVA, por eso el IVA va en 0.</p>' : ''}</section>`}
    <section class="panel grid-doc">
      <div class="span2 c-obs"><label for="obs">Observaciones</label><textarea id="obs" rows="3" maxlength="1000">${esc(doc.observaciones)}</textarea></div>
      ${esRC ? '' : `<div class="span2 ret"><h3>Retenciones que practica el cliente</h3><div class="grid3">
        ${campoRet('venta', 'retefuente', ['rfC', 'rf'], doc)}${campoRet('venta', 'reteiva', ['riC', 'ri'], doc)}${campoRet('venta', 'reteica', ['ricaC', 'rica'], doc)}</div></div>`}
      <div class="span2 totbox" id="tot"></div>
    </section>
    <section class="panel stack"><div class="vhead"><h3>Contabilización</h3><span class="hint" id="asiHint"></span></div><div id="asi"></div></section>
    <p class="err" id="edErr" hidden></p>
    <div class="row end sticky-actions">
      ${id && !editando ? '<button type="button" class="ghost" id="delB">Borrar borrador</button>' : ''}<span class="spacer"></span>
      <a class="btn ghost" href="${editando ? '#/doc/' + id : '#/' + tipo}">Cancelar</a>
      <button type="button" id="saveB">Guardar borrador</button>
      <button type="submit" class="primary" id="emitB">Emitir</button>
    </div>
  </form>`;

  const leerCab = () => {
    doc.tercero_id = $('cli').value; doc.fecha = $('fecha').value;
    if ($('clase')) doc.electronica = $('clase').value === 'electronica';
    if ($('fp')) { const f = fVenta().find(x => x.id === $('fp').value) || fVenta()[0]; doc.forma_pago = f.credito ? 'credito' : 'contado'; doc.cuenta_pago = f.credito ? '' : f.cuenta; doc.vence = doc.forma_pago === 'credito' ? $('vence').value : doc.fecha; }
    if ($('mp')) doc.medio_pago = $('mp').value;
    if ($('rfp')) doc.cuenta_pago = $('rfp').value;
    if ($('ref')) { doc.ref_id = $('ref').value; doc.concepto = $('con').value; }
    doc.observaciones = $('obs').value;
    if ($('rf')) { doc.retenciones = leerRet('venta', RET_V, r2(items.reduce((s2, it) => s2 + linea(it).base, 0)), retGuardadas); Object.assign(doc, { retefuente_pct: num($('rf').value), reteiva_pct: num($('ri').value), reteica_milaje: num($('rica').value) }); }
    if ($('ant')) doc.anticipo = num($('ant').value);
  };
  // Cuenta que usará la línea si no se escoge otra: la del producto o la de la empresa.
  const ctaDefecto = it => {
    const P = param(), pr = S.d.productos.find(p => p.id === it.producto_id) || {};
    if (tipo === 'NC') return a8(pr.cuenta_devolucion || P.devoluciones);
    return a8(pr.cuenta_ingreso || (tipo === 'ND' && doc.concepto === '1' ? P.intereses : P.ingresos));
  };
  // Cuadro de la contabilización mientras se edita el borrador.
  const asientoTmp = () => {
    const tmp = { ...doc, id: '__tmp', tipo, estado: 'emitido', prefijo: '', numero: 'borrador' };
    const its = (esRC ? [] : items).map(it => ({ ...it, cuenta: a8(String(it.cuenta || '').trim().split(' ')[0]), documento_id: '__tmp' }));
    const ap = (apl || []).map(a => ({ ...a, recibo_id: '__tmp' }));
    return asiento(tmp, { items: its, aplicaciones: ap, productos: S.d.productos, param: param(), docs: S.d.documentos, tarifas: tarifasIva(emp()?.contabilidad) });
  };
  const vistaAsiento = () => {
    const box = $('asi'); if (!box) return;
    if (!doc.tercero_id) { box.innerHTML = '<p class="muted">Escoge el cliente para ver la contabilización.</p>'; return; }
    box.innerHTML = tablaAsiento(asientoTmp());
  };
  const calcular = () => {
    leerCab();
    if (esRC) {
      const t = r2(apl.reduce((s, a) => s + num(a.valor), 0) + num(doc.anticipo) + (doc.cruces || []).reduce((s, x) => s + num(x.valor), 0));
      Object.assign(doc, { bruto: t, descuento: 0, base: t, iva: 0, retefuente: 0, reteiva: 0, reteica: 0, total: t, neto: t });
      $('tot').innerHTML = `<dl class="tot"><dt>Total recibido</dt><dd class="big mono">${money(t)}</dd></dl><p class="hint letras">${enLetras(t)}</p>`;
      vistaAsiento(); return;
    }
    const t = totales(items, doc);
    Object.assign(doc, { bruto: t.bruto, descuento: t.descuento, base: t.base, iva: t.iva, retefuente: t.retefuente, reteiva: t.reteiva, reteica: t.reteica, total: t.total, neto: t.neto });
    $('tot').innerHTML = `<dl class="tot">
      <dt>Subtotal</dt><dd class="mono">${money(t.bruto)}</dd>
      ${t.descuento ? `<dt>Descuentos</dt><dd class="mono">−${money(t.descuento)}</dd>` : ''}
      <dt>Base gravable</dt><dd class="mono">${money(t.base)}</dd>
      ${t.porTarifa.filter(x => x.tarifa > 0).map(x => `<dt>IVA ${x.tarifa}%</dt><dd class="mono">${money(x.iva)}</dd>`).join('')}
      <dt class="strong">Total</dt><dd class="mono strong">${money(t.total)}</dd>
      ${t.retefuente ? `<dt>Retefuente</dt><dd class="mono">−${money(t.retefuente)}</dd>` : ''}
      ${t.reteiva ? `<dt>ReteIVA</dt><dd class="mono">−${money(t.reteiva)}</dd>` : ''}
      ${t.reteica ? `<dt>ReteICA</dt><dd class="mono">−${money(t.reteica)}</dd>` : ''}
      ${t.neto !== t.total ? `<dt class="strong">Neto a pagar</dt><dd class="mono big">${money(t.neto)}</dd>` : ''}
    </dl><p class="hint letras">${enLetras(t.neto)}</p>`;
    items.forEach((it, i) => { const c = m.querySelector(`[data-lt="${i}"]`); if (c) c.textContent = money(linea(it).total); });
    vistaAsiento();
  };
  const pintarItems = () => {
    if (esRC) return;
    const bloqueado = esNota && doc.concepto === '2';
    $('its').innerHTML = items.map((it, i) => `<tr data-i="${i}">
      <td data-l="Código"><input data-k="codigo" list="prods" value="${esc(it.codigo)}" class="mono w-cod" aria-label="Código" ${bloqueado ? 'readonly' : ''}></td>
      <td data-l="Descripción" class="c-desc"><input data-k="descripcion" list="prodsN" autocomplete="off" value="${esc(it.descripcion)}" aria-label="Descripción" ${bloqueado ? 'readonly' : ''}></td>
      <td data-l="Cuenta"><input data-k="cuenta" list="ctasIt" autocomplete="off" value="${esc(it.cuenta || '')}" placeholder="${esc(ctaDefecto(it))}" class="mono w-cta" aria-label="Cuenta contable" title="${esc(it.cuenta ? nomCta(it.cuenta) : 'Cuenta por defecto: ' + ctaDefecto(it) + ' ' + nomCta(ctaDefecto(it)))}"></td>
      ${conBod ? `<td data-l="Bodega">${selBodIt(it)}</td>` : ''}
      <td data-l="Cantidad"><input data-k="cantidad" type="number" step="any" min="0" value="${it.cantidad}" class="r mono w-num" aria-label="Cantidad" ${bloqueado ? 'readonly' : ''}></td>
      <td data-l="Precio unit."><input data-k="precio" type="number" step="0.01" min="0" value="${it.precio}" class="r mono w-val" aria-label="Precio unitario" ${bloqueado ? 'readonly' : ''}></td>
      <td data-l="Desc. %"><input data-k="descuento_pct" type="number" step="0.01" min="0" max="100" value="${num(it.descuento_pct) || ''}" class="r mono w-num" aria-label="Descuento %" ${bloqueado ? 'readonly' : ''}></td>
      <td data-l="IVA %"><select data-k="iva_pct" class="w-num" aria-label="IVA %" ${bloqueado || !emp().responsable_iva ? 'disabled' : ''}>${optsIva(it.iva_pct)}</select></td>
      ${ccCfg().activo ? `<td data-l="Centro de costo" class="c-cc">${btnCC(it.cc, i, doc.cc)}</td>` : ''}
      <td class="r mono c-tot" data-l="Total" data-lt="${i}">${money(linea(it).total)}</td>
      <td class="c-del">${bloqueado ? '' : `<button type="button" class="ghost" data-del="${i}" aria-label="Quitar línea">✕</button>`}</td></tr>`).join('') || `<tr><td colspan="${9 + (ccCfg().activo ? 1 : 0) + (conBod ? 1 : 0)}" class="muted">Sin líneas.</td></tr>`;
    if ($('addIt')) $('addIt').hidden = bloqueado;
  };
  const pintarApl = () => {
    if (!esRC) return;
    const tid = $('cli').value;
    const pend = cartera(S.d.documentos, S.d.aplicaciones.filter(a => a.recibo_id !== doc.id)).filter(c => c.factura.tercero_id === tid && (c.saldo > 0.009 || apl.some(a => a.factura_id === c.factura.id)));
    apl = apl.filter(a => pend.some(c => c.factura.id === a.factura_id));
    // Saldos de cartera que dejaron los comprobantes (saldos iniciales, notas de contabilidad).
    const otros = tid ? carteraViva('cobrar', null, doc.id || '__nuevo').filter(x => String(x.id).includes('|') && x.tercero_id === tid && (x.saldo > 0.009 || (doc.cruces || []).some(c => c.cuenta === x.cuenta && normCruce(c.cruce) === normCruce(x.cruce)))) : [];
    doc.cruces = (doc.cruces || []).filter(c => otros.some(x => x.cuenta === c.cuenta && normCruce(x.cruce) === normCruce(c.cruce)));
    const tablaOtros = otros.length ? `<h3>Saldos iniciales y otros documentos</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Documento</th><th>Fecha</th><th>Vence</th><th class="r">Saldo</th><th class="r">Valor que paga</th></tr></thead><tbody>
      ${otros.map(x => { const a = (doc.cruces || []).find(c => c.cuenta === x.cuenta && normCruce(c.cruce) === normCruce(x.cruce)), k = esc(`${x.cuenta}|${x.cruce}`); return `<tr><td class="mono"><a href="${x.href}">${esc(x.doc)}</a></td><td>${fFecha(x.fecha)}</td><td>${fFecha(x.vence)}${x.dias > 0 ? ` <span class="tag bad">${x.dias} d</span>` : ''}</td><td class="r mono">${money(x.saldo)}</td>
        <td class="r"><div class="row nowrap end"><button type="button" class="ghost sm" data-ctodo="${k}" data-saldo="${x.saldo}">Todo</button><input type="number" min="0" step="0.01" class="r mono w-val" data-capl="${k}" data-doc="${esc(String(x.doc).split(' · ')[0])}" value="${a ? num(a.valor) : ''}" aria-label="Valor que paga a ${esc(x.doc)}"></div></td></tr>`; }).join('')}
      </tbody></table></div>` : '';
    $('aplW').innerHTML = !tid ? '<p class="muted">Escoge el cliente para ver sus facturas pendientes.</p>' : !pend.length ? (otros.length ? tablaOtros : '<p class="muted">Este cliente no tiene facturas pendientes. Puedes registrar el valor como anticipo.</p>') :
      `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Factura</th><th>Fecha</th><th>Vence</th><th class="r">Saldo</th><th class="r">Valor que paga</th></tr></thead><tbody>
      ${pend.map(c => { const a = apl.find(x => x.factura_id === c.factura.id); return `<tr><td class="mono">${esc(numDoc(c.factura))}</td><td>${fFecha(c.factura.fecha)}</td><td>${fFecha(c.factura.vence)}${c.diasVencida ? ` <span class="tag bad">${c.diasVencida} d</span>` : ''}</td><td class="r mono">${money(c.saldo)}</td>
        <td class="r"><div class="row nowrap end"><button type="button" class="ghost sm" data-todo="${c.factura.id}" data-saldo="${c.saldo}">Todo</button><input type="number" min="0" step="0.01" class="r mono w-val" data-apl="${c.factura.id}" data-max="${c.saldo}" value="${a ? num(a.valor) : ''}" aria-label="Valor que paga"></div></td></tr>`; }).join('')}
      </tbody></table></div>${tablaOtros}`;
  };
  const pintarRef = () => {
    if (!$('ref')) return;
    // Solo las facturas del cliente escogido; en NC, sin las que ya están acreditadas por completo.
    const cli = $('cli').value;
    if (!cli) { $('ref').innerHTML = '<option value="">Escoge primero el cliente…</option>'; $('ref').disabled = true; return; }
    const fs = facturasCliente(cli).filter(f => tipo !== 'NC' || f.id === doc.ref_id || num(f.total) - acreditado(S.d.documentos, f.id, doc.id) > 0.009);
    $('ref').disabled = false;
    $('ref').innerHTML = `<option value="">${fs.length ? 'Escoge la factura…' : 'Este cliente no tiene facturas para corregir'}</option>` + fs.map(f => `<option value="${f.id}" ${f.id === doc.ref_id ? 'selected' : ''}>${esc(numDoc(f))} · ${fFecha(f.fecha)} · ${money(f.total)}${tipo === 'NC' && acreditado(S.d.documentos, f.id, doc.id) > 0.009 ? ` · pendiente ${money(num(f.total) - acreditado(S.d.documentos, f.id, doc.id))}` : ''}</option>`).join('');
  };

  // Electrónico: borrador y Emitir. Los demás: un solo botón Guardar que contabiliza.
  const pintarBotones = () => {
    const el = esElec() && !editando;
    $('saveB').hidden = !el; $('emitB').textContent = 'Guardar';
    $('edSub').textContent = editando ? `Al guardar se actualiza la contabilización. El número no cambia.${doc.electronica ? ' Se bloquea cuando la DIAN la acepte.' : ''}` : el ? 'Al guardar toma su número y se contabiliza. Puedes seguir editándola hasta que la envíes a la DIAN.' : 'Al guardar queda con número y contabilizado. Después se puede editar o anular.';
    $('asiHint').textContent = 'Vista previa. Se registra al guardar.';
  };

  // Eventos
  const form = $('ed');
  $('cli').onchange = () => {
    const t = terc($('cli').value);
    if (!id && t && !esRC && !doc.ref_id) { Object.assign(doc, retDe(t)); $('rf').value = num(t.retefuente_pct) || ''; $('ri').value = num(t.reteiva_pct) || ''; $('rica').value = num(t.reteica_milaje) || ''; syncRet('venta', RET_V); }
    if ($('fp') && t) { $('fp').value = formaDe(fVenta(), t.plazo_dias > 0, t.plazo_dias > 0 ? '' : (fVenta().find(f => !f.credito)?.cuenta || '')).id; $('vence').value = t.plazo_dias > 0 ? sumarDias($('fecha').value, t.plazo_dias) : ''; $('wVence').hidden = !esCredFP(); if ($('wMp')) $('wMp').hidden = esCredFP(); }
    if ($('ref') && doc.ref_id && docById(doc.ref_id)?.tercero_id !== $('cli').value) doc.ref_id = '';
    pintarRef(); pintarApl(); calcular();
  };
  $('newCli').onclick = () => formTercero({}, async t => { await cargarEmpresa(); const sel = $('cli'); sel.insertAdjacentHTML('beforeend', `<option value="${t.id}">${esc(t.nombre)} · ${esc(fmtNit(t.numero))}</option>`); sel.value = t.id; sel.onchange(); });
  // A crédito no hay medio de pago: se paga después con el recibo de caja.
  const verMp = () => { if ($('fp') && $('wMp')) $('wMp').hidden = esCredFP(); };
  if ($('fp')) { $('wVence').hidden = !esCredFP(); verMp(); $('fp').onchange = () => { $('wVence').hidden = !esCredFP(); verMp(); const t = terc($('cli').value); if (esCredFP() && !$('vence').value) $('vence').value = sumarDias($('fecha').value, t?.plazo_dias || 30); calcular(); }; }
  if ($('ref')) {
    $('ref').onchange = () => {
      const f = docById($('ref').value); doc.ref_id = f?.id || '';
      if (f) {
        if (!$('cli').value) { $('cli').value = f.tercero_id; }
        Object.assign(doc, { retefuente_pct: num(f.retefuente_pct), reteiva_pct: num(f.reteiva_pct), reteica_milaje: num(f.reteica_milaje) });
        $('rf').value = num(f.retefuente_pct) || ''; $('ri').value = num(f.reteiva_pct) || ''; $('rica').value = num(f.reteica_milaje) || ''; syncRet('venta', RET_V);
        if (tipo === 'NC') items = lineasNC(f.id);
        pintarRef(); pintarItems();
      }
      calcular();
    };
    $('con').onchange = () => {
      doc.concepto = $('con').value;
      const f = docById(doc.ref_id);
      if (tipo === 'NC' && doc.concepto === '2' && f) items = lineasNC(f.id);
      pintarItems(); calcular();
      m.querySelector('.vhead #addIt')?.toggleAttribute('hidden', doc.concepto === '2');
    };
  }
  form.addEventListener('input', ev => {
    const el = ev.target;
    const tr = el.closest('tr[data-i]');
    if (tr && el.dataset.k) {
      const it = items[Number(tr.dataset.i)];
      const k = el.dataset.k;
      it[k] = ['cantidad', 'precio', 'descuento_pct', 'iva_pct'].includes(k) ? el.value : el.value;
      if (k === 'codigo' || k === 'descripcion') {
        const v = el.value.trim().toLowerCase();
        const p = S.d.productos.find(x => x.activo !== false && (k === 'codigo' ? x.codigo : x.nombre).toLowerCase() === v);
        if (p && k === 'descripcion' && it.producto_id === p.id) { calcular(); return; }
        if (p) { Object.assign(it, nuevoItem(p), { cantidad: it.cantidad || 1 }); it.cuenta = ctaDefecto(it); pintarItems(); m.querySelector(`tr[data-i="${tr.dataset.i}"] [data-k=cantidad]`)?.focus(); }
      }
    }
    if (el.dataset.apl) {
      const fid = el.dataset.apl; const v = num(el.value);
      apl = apl.filter(a => a.factura_id !== fid); if (v > 0) apl.push({ factura_id: fid, valor: v });
    }
    if (el.dataset.capl) {
      const [cuenta, ...r] = el.dataset.capl.split('|'), cruce = r.join('|'), v = num(el.value);
      doc.cruces = (doc.cruces || []).filter(c => !(c.cuenta === cuenta && normCruce(c.cruce) === normCruce(cruce))); if (v > 0) doc.cruces.push({ cuenta, cruce, valor: v, ref: el.dataset.doc || cruce });
    }
    calcular();
  });
  form.addEventListener('change', ev => { if (ev.target.dataset.k === 'iva_pct') { items[Number(ev.target.closest('tr').dataset.i)].iva_pct = ev.target.value; calcular(); } });
  form.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.del !== undefined) { items.splice(Number(b.dataset.del), 1); pintarItems(); calcular(); }
    if (b.dataset.ccl !== undefined) { const i = Number(b.dataset.ccl); dialogoDist(`Centro de costo · línea ${i + 1}`, items[i].cc, d => { items[i].cc = d; pintarItems(); calcular(); }); }
    if (b.dataset.todo) { const inp = m.querySelector(`[data-apl="${b.dataset.todo}"]`); inp.value = num(b.dataset.saldo); inp.dispatchEvent(new Event('input', { bubbles: true })); }
    if (b.dataset.ctodo) { const inp = [...m.querySelectorAll('[data-capl]')].find(x => x.dataset.capl === b.dataset.ctodo); inp.value = num(b.dataset.saldo); inp.dispatchEvent(new Event('input', { bubbles: true })); }
  });
  if ($('addIt')) $('addIt').onclick = () => { items.push(nuevoItem()); pintarItems(); calcular(); m.querySelector(`tr[data-i="${items.length - 1}"] [data-k=codigo]`)?.focus(); };
  $('fecha').onchange = () => { const t = terc($('cli').value); if ($('fp') && esCredFP() && t?.plazo_dias) $('vence').value = sumarDias($('fecha').value, t.plazo_dias); calcular(); };

  const errEd = msg => { $('edErr').textContent = msg; $('edErr').hidden = !msg; if (msg) $('edErr').scrollIntoView({ block: 'center', behavior: 'smooth' }); };
  const limpiarItems = () => items.filter(it => String(it.descripcion).trim() || num(it.precio)).map(({ id: _i, documento_id: _d, empresa_id: _e, ...it }) => ({ ...it, cuenta: String(it.cuenta || '').trim().split(' ')[0], cantidad: num(it.cantidad), precio: num(it.precio), descuento_pct: num(it.descuento_pct), iva_pct: num(it.iva_pct) }));
  const guardar = async () => {
    calcular();
    if (!doc.tercero_id) throw new Error('Escoge el cliente.');
    if (!doc.fecha) throw new Error('Escribe la fecha.');
    const its = esRC ? [] : limpiarItems();
    for (const it of its) {
      if (!String(it.descripcion).trim()) throw new Error('Cada línea necesita una descripción.');
      if (num(it.cantidad) <= 0) throw new Error(`La cantidad de "${it.descripcion}" debe ser mayor que cero.`);
      if (num(it.precio) < 0) throw new Error(`El precio de "${it.descripcion}" no puede ser negativo.`);
      if (it.cuenta) {
        if (!esAuxiliar(it.cuenta)) throw new Error(`La cuenta ${it.cuenta} de "${it.descripcion}" no es auxiliar: escoge una cuenta de 8 dígitos.`);
        if (!idxCuentas()[it.cuenta]) throw new Error(`La cuenta ${it.cuenta} de "${it.descripcion}" no existe en el plan de cuentas.`);
      }
    }
    if (conBod && (S.d.bodegas || []).length && !('vende' in S.d.bodegas[0]) && store.mode === 'supabase' && its.some(i => i.bodega_id)) throw new Error('Falta correr en Supabase el archivo supabase/036_bodega_ventas.sql para guardar la bodega de cada línea.');
    const { id: _id, ...campos } = doc;
    // Fechas y referencias vacías van como null: la base de datos no acepta texto vacío en esos campos.
    const g = await store.saveDoc({ ...campos, vence: campos.vence || null, ref_id: campos.ref_id || null, id: doc.id || id || undefined, empresa_id: S.eid, tipo }, its, esRC ? apl.map(a => ({ factura_id: a.factura_id, valor: num(a.valor) })) : []);
    doc.id = g.id; id = g.id;
    if (esRC && (doc.cruces || []).length && g && !('cruces' in g)) toast('Falta correr en Supabase el archivo supabase/049_recibos_saldos_iniciales.sql: los abonos a saldos iniciales no quedaron guardados.', true);
    if (ccCfg().activo && (tieneDist(doc.cc) || its.some(i => tieneDist(i.cc))) && g && !('cc' in g)) avisoSqlCC();
    await cargarEmpresa();
    return g;
  };
  const validarEmision = () => {
    const its = limpiarItems();
    if (!esRC && !its.length) return 'Agrega al menos una línea.';
    if (!esRC && doc.total <= 0) return 'El total debe ser mayor que cero.';
    if (tipo === 'FV' && doc.forma_pago === 'credito' && (!doc.vence || doc.vence < doc.fecha)) return 'Escribe la fecha de vencimiento (igual o después de la fecha de la factura).';
    if (esNota) {
      const f = docById(doc.ref_id);
      if (!f) return 'Escoge la factura que corrige la nota.';
      if (f.tercero_id !== doc.tercero_id) return 'La nota debe ser del mismo cliente de la factura.';
      if (doc.fecha < f.fecha) return 'La nota no puede tener fecha anterior a la factura.';
      if (tipo === 'NC') {
        const disp = r2(num(f.total) - acreditado(S.d.documentos, f.id, doc.id)); if (doc.total > disp + 0.001) return `La nota crédito (${money(doc.total)}) supera lo pendiente por acreditar de la factura (${money(disp)}).`;
      }
    }
    if (esRC) {
      if (doc.total <= 0) return 'Escribe el valor que paga en al menos una factura, o un anticipo.';
      const c = Object.fromEntries(cartera(S.d.documentos, S.d.aplicaciones.filter(a => a.recibo_id !== doc.id)).map(x => [x.factura.id, x]));
      for (const a of apl) if (num(a.valor) > (c[a.factura_id]?.saldo ?? 0) + 0.001) return `El pago a la factura ${numDoc(c[a.factura_id]?.factura || {})} supera su saldo (${money(c[a.factura_id]?.saldo)}).`;
      const otros = carteraViva('cobrar', null, doc.id || '__nuevo');
      for (const x of doc.cruces || []) { const o = otros.find(y => String(y.id).includes('|') && y.tercero_id === doc.tercero_id && y.cuenta === x.cuenta && normCruce(y.cruce) === normCruce(x.cruce)); if (!o || num(x.valor) > o.saldo + 0.001) return `El pago a ${o?.doc || x.cruce} supera su saldo (${money(o?.saldo || 0)}).`; }
    }
    // Inventario: la factura sale de una bodega que vende y, si la empresa no deja vender sin existencias, con cantidad suficiente en esa bodega.
    if (conInv() && tipo === 'FV') {
      const lis = items.filter(it => esInventariable(prodDe(it.producto_id)) && num(it.cantidad) > 0);
      for (const it of lis) { const b = bodegaDe(bodEf(it)); if (!bodegaVende(b)) return `"${it.descripcion}": la bodega ${b.nombre} solo almacena. Escoge una bodega que venda o traslada la mercancía.`; }
      if (lis.length && cfgInventario(emp()?.contabilidad).negativo === 'bloquear') {
        const ms = costear(movimientosInv({ ...S.d, documentos: S.d.documentos.filter(d => d.id !== doc.id), inventario_docs: invDocs() }), cfgInventario(emp()?.contabilidad).metodo);
        const ex = existencias(ms, doc.fecha, bodegas()[0].id), ped = {};
        for (const it of lis) { const k = `${it.producto_id}|${bodEf(it)}`; ped[k] = (ped[k] || 0) + num(it.cantidad); }
        for (const [k, q] of Object.entries(ped)) { const [pid, bid] = k.split('|'), d = ex.find(x => x.producto_id === pid)?.bodegas?.[bid] || 0; if (q > d + 1e-9) return `${prodDe(pid)?.nombre}: solo hay ${cantTxt(d, fmtEmp())} en ${bodegaDe(bid)?.nombre}.`; }
      }
    }
    // Centros de costo: el general, el de cada línea y que ninguna cuenta del alcance quede sin centro.
    if (ccCfg().activo) {
      const errs = [...erroresDist(doc.cc, ccCfg(), centros(), 'Centro de costo general'), ...items.flatMap((it, i) => erroresDist(it.cc, ccCfg(), centros(), `Línea ${i + 1}`))];
      if (errs.length) return errs.join(' ');
      const f = errSinCentro(asientoTmp()); if (f) return f;
    }
    // Los que no son electrónicos crean su numeración solos si falta.
    if (esElec() && !feHabilitada()) return 'La facturación electrónica de esta empresa todavía no está habilitada ante la DIAN (falta superar el set de pruebas). Guárdala como borrador o haz una factura normal.';
    if (esElec()) try { numeracionPara({ ...doc, empresa_id: S.eid, tipo }, S.d.numeraciones); } catch (e) { return e.message; }
    return '';
  };
  if ($('clase')) $('clase').onchange = () => { doc.electronica = $('clase').value === 'electronica'; $('claseTag').innerHTML = claseTag(doc); pintarBotones(); };
  if ($('ref')) $('ref').addEventListener('change', pintarBotones);
  $('saveB').onclick = async () => { errEd(''); $('saveB').disabled = true; try { const g = await guardar(); toast('Borrador guardado.'); history.replaceState(null, '', '#/editar/' + g.id); } catch (e) { errEd(e.message); } finally { $('saveB').disabled = false; } };
  form.onsubmit = async ev => {
    ev.preventDefault(); errEd('');
    calcular();
    if (!doc.tercero_id) return errEd('Escoge el cliente.');
    const msg = validarEmision(); if (msg) return errEd(msg);
    if (esNota) doc.electronica = notaElectronica(docById(doc.ref_id));
    if (doc.retenciones?.excedente) { const { excedente: _e, ...r } = doc.retenciones; doc.retenciones = r; }
    if (editando) {
      $('emitB').disabled = true;
      try { const g = await guardar(); toast(`Cambios guardados: ${nomDoc(g)}.`); location.hash = '#/doc/' + g.id; } catch (e) { errEd(e.message); } finally { $('emitB').disabled = false; }
      return;
    }
    if (!esElec()) {
      $('emitB').disabled = true;
      const nuevo = !id; let g = null;
      try { g = await guardar(); const e = await store.emitir(g.id); await cargarEmpresa(); toast(`Guardado y contabilizado: ${nomDoc(e)}.`); location.hash = '#/doc/' + e.id; }
      catch (e) {
        // Si no pudo tomar el consecutivo, no deja un borrador suelto.
        if (nuevo && g) { try { await store.remove('documentos', g.id); await cargarEmpresa(); } catch (_) {} doc.id = undefined; id = undefined; }
        errEd(e.message);
      } finally { $('emitB').disabled = false; }
      return;
    }
    const n = numeracionPara({ ...doc, empresa_id: S.eid, tipo }, S.d.numeraciones);
    if (!await confirmar(`Guardar ${T.nombre.toLowerCase()}${tipo === 'FV' ? (doc.electronica ? ' electrónica' : ' normal') : ''}`, `Quedará con el número <b class="mono">${esc(n.prefijo || '')} ${n.siguiente}</b> por <b>${money(esRC ? doc.total : doc.neto)}</b> a nombre de <b>${esc(terc(doc.tercero_id)?.nombre)}</b>.<br>Puedes seguir editándola hasta que la envíes a la DIAN. Cuando la DIAN la acepte ya no se modifica: se corrige con una nota.`, 'Guardar')) return;
    $('emitB').disabled = true;
    try { const g = await guardar(); const e = await store.emitir(g.id); await cargarEmpresa(); toast(`${nomDoc(e)} guardada. Cuando esté lista, envíala a la DIAN.`); location.hash = '#/doc/' + e.id; }
    catch (e) { errEd(e.message); } finally { $('emitB').disabled = false; }
  };
  if ($('delB')) $('delB').onclick = async () => { if (!await confirmar('Borrar borrador', 'El borrador se elimina.', 'Borrar')) return; try { await store.remove('documentos', id); await cargarEmpresa(); location.hash = '#/' + tipo; } catch (e) { fail(e); } };

  ligarRet('venta', RET_V, () => r2(items.reduce((s2, it) => s2 + linea(it).base, 0)));
  if ($('ccGen')) editorDist($('ccGen'), doc.cc, d => { doc.cc = d; pintarItems(); calcular(); });
  pintarRef(); pintarItems(); pintarApl(); calcular(); pintarBotones();
}
function saldoDe(fid) { return cartera(S.d.documentos, S.d.aplicaciones).find(c => c.factura.id === fid)?.saldo ?? 0; }

/* ---------- Ver documento emitido (representación gráfica) ---------- */
function representacion(d, opc = {}) {
  const e = emp(), t = terc(d.tercero_id) || {}, its = itemsDe(d.id), T = TIPOS[d.tipo];
  const n = S.d.numeraciones.find(x => x.id === d.numeracion_id);
  const f = (d.tipo === 'NC' || d.tipo === 'ND') && d.ref_id && docById(d.ref_id);
  const tot = d.tipo === 'RC' ? null : totales(its, d);
  const conc = d.tipo === 'NC' ? CONCEPTOS_NC : CONCEPTOS_ND;
  const D = opc.diseno || disenoFactura(e), pie = opc.pie ?? e.pie_factura, ev = d.tipo !== 'RC' && d.electronica ? envioAceptado(d.id) : null;
  const bloqueFE = ev ? `<section class="rep-fe"><div class="rep-qr">${qrSvg(contenidoQR(ev), D.plantilla === 'compacta' ? 104 : 124)}</div>
      <div><p><b>${d.tipo === 'FV' ? 'Factura electrónica' : 'Documento electrónico'} validada por la DIAN</b>${ev.ambiente !== 'produccion' ? ' <span class="tag warn">Ambiente de pruebas</span>' : ''}</p>
        <p class="rep-small">${d.tipo === 'FV' ? 'CUFE' : 'CUDE'}: <span class="mono fe-cufe">${esc(ev.cufe)}</span></p>
        <p class="rep-small">Fecha de validación: ${fFecha(ev.creado_en.slice(0, 10))}. Escanea el código QR para consultar el documento en la DIAN.</p>
        <p class="rep-small">Software: AGAsoft · Proveedor tecnológico: Factus</p></div></section>` : '';
  const bloqueRes = d.tipo === 'FV' && n?.resolucion ? `<p class="rep-small rep-res">Resolución DIAN No. ${esc(n.resolucion)}${n.fecha_resolucion ? ' del ' + fFecha(n.fecha_resolucion) : ''}. Numeración autorizada ${esc(n.prefijo)} ${n.desde} a ${esc(n.prefijo)} ${n.hasta}${n.vigencia_hasta ? `, vigente hasta ${fFecha(n.vigencia_hasta)}` : ''}.</p>` : '';
  const arriba = D.ubic_fe === 'arriba';
  return `<article class="rep rep-doc rep-${D.plantilla}${D.codigo ? '' : ' sin-cod'}${D.descuento ? '' : ' sin-desc'}" style="--rep-color:${D.color}">
    ${d.tipo !== 'RC' && d.electronica && !envioAceptado(d.id) ? '<p class="aviso">Factura electrónica pendiente de transmitir a la DIAN: todavía no ha sido validada.</p>' : ''}
    ${d.estado === 'anulado' ? `<p class="aviso bad">ANULADO${d.anulado_motivo ? ': ' + esc(d.anulado_motivo) : ''}</p>` : ''}
    <header class="rep-head">
      <div class="rep-emp">${D.logo ? `<img class="rep-logo" src="${D.logo}" alt="Logo de ${esc(e.nombre)}">` : ''}<div><h2>${esc(e.nombre)}</h2><p>NIT ${fmtNit(e.nit)}-${e.dv} · ${esc(REGIMENES.find(r => r[0] === e.regimen)?.[1] || '')}${e.responsable_iva ? ' · Responsable de IVA' : ' · No responsable de IVA'}</p>
        <p>${esc(ubic(e))}${e.telefono ? ' · Tel. ' + esc(e.telefono) : ''}${e.correo ? ' · ' + esc(e.correo) : ''}</p>
${e.actividad ? `<p>Actividad económica: ${esc(e.actividad)}</p>` : ''}</div></div>
      <div class="rep-num"><span>${esc(T.nombre.toUpperCase())}${d.tipo === 'FV' && d.electronica ? ' ELECTRÓNICA' : ''}</span><b class="mono">${esc(numDoc(d))}</b></div>
    </header>
    ${arriba ? bloqueFE + bloqueRes : ''}
    <section class="rep-grid">
      <div><h3>${d.tipo === 'RC' ? 'Recibimos de' : 'Adquiriente'}</h3><p><b>${esc(t.nombre)}</b><br>${esc(docId(t))}<br>${esc(ubic(t))}${t.telefono ? '<br>Tel. ' + esc(t.telefono) : ''}${t.correo ? '<br>' + esc(t.correo) : ''}</p></div>
      <div><dl class="kv">
        <dt>Fecha</dt><dd>${fFecha(d.fecha)}</dd>
        ${d.tipo === 'FV' ? `<dt>Forma de pago</dt><dd>${esc(nomForma(fVenta(), d.forma_pago === 'credito', d.cuenta_pago))}</dd>${d.forma_pago === 'credito' ? `<dt>Vence</dt><dd>${fFecha(d.vence)}</dd>` : ''}` : ''}
        ${d.tipo === 'RC' ? `<dt>Forma de pago</dt><dd>${esc(nomForma(fVenta(), false, d.cuenta_pago || (d.medio_pago === 'efectivo' ? param().caja : param().bancos)))}</dd>` : ''}
        ${(d.tipo === 'FV' && d.forma_pago !== 'credito') || d.tipo === 'RC' ? `<dt>Medio de pago</dt><dd>${esc(MEDIOS_PAGO.find(x => x[0] === d.medio_pago)?.[1] || '')}</dd>` : ''}
        ${f ? `<dt>Factura afectada</dt><dd class="mono">${esc(numDoc(f))} del ${fFecha(f.fecha)}</dd><dt>Concepto</dt><dd>${esc(conc.find(c => c[0] === d.concepto)?.[1] || '')}</dd>` : ''}
      </dl></div>
    </section>
    ${d.tipo === 'RC' ? `<p class="rep-suma">La suma de <b>${enLetras(d.total)}</b> (<span class="mono">${money(d.total)}</span>)</p>
      <table class="tbl"><thead><tr><th>Concepto</th><th class="r">Valor</th></tr></thead><tbody>
      ${aplDe(d.id).map(a => { const fa = docById(a.factura_id); return `<tr><td>Abono a factura <span class="mono">${esc(fa ? numDoc(fa) : '')}</span></td><td class="r mono">${money(a.valor)}</td></tr>`; }).join('')}
      ${(d.cruces || []).map(x => `<tr><td>Abono ${esc(x.ref || x.cruce || 'saldo inicial')} <span class="muted mono">${esc(x.cuenta)}</span></td><td class="r mono">${money(x.valor)}</td></tr>`).join('')}
      ${num(d.anticipo) ? `<tr><td>Anticipo</td><td class="r mono">${money(d.anticipo)}</td></tr>` : ''}
      <tr class="strong"><td>Total</td><td class="r mono">${money(d.total)}</td></tr></tbody></table>` :
    `<table class="tbl rep-items"><thead><tr><th>#</th><th>Código</th><th>Descripción</th><th class="r">Cant.</th><th class="r">Vr. unitario</th><th class="r">Desc.</th><th class="r">IVA</th><th class="r">Total</th></tr></thead><tbody>
      ${its.map((it, i) => { const l = linea(it); return `<tr><td>${i + 1}</td><td class="mono">${esc(it.codigo)}</td><td>${esc(it.descripcion)}</td><td class="r mono">${cantTxt(it.cantidad, fmtEmp())}</td><td class="r mono">${money(it.precio)}</td><td class="r mono">${l.descuento ? money(l.descuento) : ''}</td><td class="r mono">${num(it.iva_pct)}%</td><td class="r mono">${money(l.total)}</td></tr>`; }).join('')}
    </tbody></table>
    <section class="rep-tot"><p class="letras">Son: ${enLetras(tot.neto)}</p><dl class="tot">
      <dt>Subtotal</dt><dd class="mono">${money(tot.bruto)}</dd>${tot.descuento ? `<dt>Descuentos</dt><dd class="mono">−${money(tot.descuento)}</dd>` : ''}
      <dt>Base gravable</dt><dd class="mono">${money(tot.base)}</dd>
      ${tot.porTarifa.filter(x => x.tarifa > 0).map(x => `<dt>IVA ${x.tarifa}%</dt><dd class="mono">${money(x.iva)}</dd>`).join('')}
      <dt class="strong">Total</dt><dd class="mono strong">${money(tot.total)}</dd>
      ${tot.retefuente ? `<dt>Retefuente ${num(d.retefuente_pct)}%</dt><dd class="mono">−${money(tot.retefuente)}</dd>` : ''}
      ${tot.reteiva ? `<dt>ReteIVA ${num(d.reteiva_pct)}%</dt><dd class="mono">−${money(tot.reteiva)}</dd>` : ''}
      ${tot.reteica ? `<dt>ReteICA ${num(d.reteica_milaje)}‰</dt><dd class="mono">−${money(tot.reteica)}</dd>` : ''}
      ${tot.neto !== tot.total ? `<dt class="strong">Neto a pagar</dt><dd class="mono strong">${money(tot.neto)}</dd>` : ''}</dl></section>`}
    ${d.observaciones ? `<p class="rep-obs"><b>Observaciones:</b> ${esc(d.observaciones)}</p>` : ''}
    ${d.tipo === 'RC' ? '<div class="firmas"><span>Elaboró</span><span>Recibí conforme</span></div>' : ''}
    <div class="rep-final">
    ${!arriba && (bloqueFE || bloqueRes) ? `<footer class="rep-pie">${bloqueFE}${bloqueRes}</footer>` : ''}
    ${d.tipo === 'FV' && pie ? `<p class="rep-small rep-pie-txt">${esc(pie)}</p>` : ''}
    <p class="rep-small">Elaborado con AGAsoft.</p></div>
  </article>`;
}
/* ---------- Habilitación ante la DIAN ---------- */
// Rangos de Factus que son de facturas de venta (código 21), no notas ni documento soporte.
const esRangoFactura = r => String(r.documento) === '21' || (/factura/i.test(r.documento) && !/nota|soporte|ajuste|n[oó]mina/i.test(r.documento));
const numFVDe = r => S.d.numeraciones.find(n => n.tipo === 'FV' && n.electronica && (n.prefijo || '').toUpperCase() === String(r.prefijo || '').toUpperCase());
// Abre la numeración de facturas electrónicas con los datos del rango de Factus (nueva, o la del mismo prefijo).
function traerRango(r) {
  const ya = numFVDe(r), sig = Math.max(num(r.actual) || num(r.desde) || 1, ya?.siguiente || 0);
  formNumeracion({ ...(ya || {}), tipo: 'FV', electronica: true, prefijo: String(r.prefijo || '').toUpperCase(), resolucion: String(r.resolucion || ''),
    desde: num(r.desde) || 1, hasta: num(r.hasta) || '', siguiente: sig, vigencia_hasta: r.vence ? String(r.vence).slice(0, 10) : (ya?.vigencia_hasta || null), activa: true });
}
const HAB_ESTADO = { '': ['Sin conectar', ''], pruebas: ['Conectada en pruebas', 'warn'], pendiente: ['Esperando habilitación', 'warn'], error: ['Error de conexión', 'bad'], aprobado: ['Habilitada', 'ok'] };
function vHabilitacion(m) {
  const e = emp(), h = e.contabilidad?.fe_hab?.proveedor === 'factus' ? e.contabilidad.fe_hab : {}, hab = feHabilitada(), est = hab ? 'aprobado' : (h.estado || '');
  const [txt, cls] = HAB_ESTADO[est] || HAB_ESTADO[''];
  const fv = S.d.numeraciones.find(n => n.tipo === 'FV' && n.electronica && n.activa);
  const rangos = h.rangos || [], prefijoOk = !fv || !rangos.length || rangos.some(r => r.prefijo === (fv.prefijo || ''));
  m.innerHTML = `<header class="vhead"><div><h2>Factura electrónica (DIAN)</h2><p class="sub">AGAsoft envía tus facturas y notas a la DIAN por medio de <b>Factus</b>, proveedor tecnológico autorizado. Tú facturas en AGAsoft, con tu diseño y tu logo; Factus valida cada documento con la DIAN y devuelve el CUFE y el QR.</p></div>
    <span class="tag ${cls}">${txt}</span></header>
  ${hab ? `<section class="panel stack callout ok-box"><h3>¡Tu empresa ya factura electrónicamente!</h3><p>Factus confirmó tu cuenta de producción${h.actualizado ? ' el ' + fFecha(h.actualizado.slice(0, 10)) : ''}. Las facturas y notas electrónicas se emiten en AGAsoft y se envían a la DIAN desde cada documento.</p></section>` : ''}
  <section class="panel stack"><h3>1. Activa tu cuenta en Factus</h3><ol class="steps-list">
    <li>Pide la activación a Factus con los documentos de la empresa: <b>Cámara de Comercio</b> de menos de 30 días, <b>cédula del representante legal</b>, <b>RUT</b> y la <b>resolución de numeración</b> autorizada por la DIAN.</li>
    <li>Factus hace la habilitación ante la DIAN con tu NIT y el certificado de firma. Las pruebas van en el ambiente de habilitación y <b>no tocan tu contabilidad</b>.</li>
    <li>Factus te entrega el <b>correo y la contraseña</b> de tu cuenta. Escríbelos en el paso 2. Lo demás de la conexión ya lo tiene AGAsoft.</li></ol></section>
  <section class="panel stack"><h3>2. Conecta AGAsoft con tu cuenta de Factus</h3>
    <div class="grid2"><div><label for="hAmb">Ambiente</label><select id="hAmb"><option value="pruebas">Pruebas (sandbox de Factus)</option><option value="produccion">Producción (facturas reales)</option></select></div>
      <div><label for="hUs">Correo de la cuenta</label><input id="hUs" type="email" value="${esc(h.usuario || '')}" autocomplete="off"></div></div>
    <div class="grid2"><div><label for="hPw">Contraseña</label><input id="hPw" type="password" autocomplete="new-password" placeholder="${h.usuario ? '(sin cambios)' : ''}"></div></div>
    <div class="row"><button class="primary" id="hGuardar">Guardar y probar</button>${h.usuario ? '<button id="hProbar">Volver a probar</button>' : ''}</div>
    <p class="hint">Las credenciales se guardan en el servidor y no se vuelven a mostrar. Deja en blanco lo que no cambias.</p></section>
  <section class="panel stack"><h3>3. Estado</h3>
    ${h.mensaje ? `<p class="${est === 'error' ? 'err' : est === 'aprobado' ? 'ok-txt' : ''}">${esc(h.mensaje)}</p>` : '<p class="muted">Todavía no has conectado la cuenta.</p>'}
    ${h.empresa_factus?.nombre || h.empresa_factus?.nit ? `<dl class="kv"><dt>Empresa en Factus</dt><dd>${esc(h.empresa_factus.nombre || '')}${h.empresa_factus.nit ? ` · NIT <span class="mono">${esc(h.empresa_factus.nit)}</span>` : ''}</dd><dt>Ambiente</dt><dd>${h.ambiente === 'produccion' ? 'Producción' : 'Pruebas'}</dd></dl>` : ''}
    ${rangos.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Numeración en Factus</th><th>Prefijo</th><th>Resolución</th><th class="r">Rango</th><th class="r">Va en</th><th>Vence</th><th></th></tr></thead><tbody>
      ${rangos.map((r, i) => `<tr><td>${esc(r.documento)}</td><td class="mono">${esc(r.prefijo)}</td><td class="mono">${esc(r.resolucion)}</td><td class="r mono">${r.desde ?? ''}–${r.hasta ?? ''}</td><td class="r mono">${r.actual ?? ''}</td><td>${r.vence ? fFecha(String(r.vence).slice(0, 10)) : ''}</td><td>${esRangoFactura(r) ? `<button class="sm" data-traer="${i}">${numFVDe(r) ? 'Actualizar en AGAsoft' : 'Traer a AGAsoft'}</button>` : ''}</td></tr>`).join('')}</tbody></table></div>
    <p class="hint">"Traer a AGAsoft" copia la numeración de facturas de Factus (prefijo, resolución, rango y siguiente número) a tus numeraciones; revisas y guardas.</p>` : ''}
    ${!prefijoOk && h.ambiente === 'produccion' ? `<p class="err">Tu numeración de facturas en AGAsoft usa el prefijo <b>${esc(fv.prefijo)}</b>, pero en Factus no hay uno igual. Revisa el prefijo en <a href="#/numeraciones">Numeraciones</a> o pídele a Factus que asocie esa resolución.</p>` : ''}
    <p class="hint">Cuando pruebes una cuenta de <b>producción</b> con una numeración de facturas activa, la empresa queda <b>habilitada sola</b>: la numeración electrónica pasa a Activa y aparece el botón "Enviar a la DIAN" en cada factura.</p></section>`;
  $('hAmb').value = h.ambiente === 'produccion' ? 'produccion' : 'pruebas';
  const accion = async (btn, a, datos = {}) => {
    const b = $(btn), t = b.textContent; b.disabled = true; b.textContent = 'Conectando…';
    try { const r = await store.fe(a, { empresa_id: S.eid, ...datos }); await recargar(); if (r.habilitada) toast('¡Listo! Tu empresa ya factura electrónicamente.'); else if (r.hab?.estado === 'error') toast(r.hab.mensaje, true); vHabilitacion(m); }
    catch (err) { fail(err); b.disabled = false; b.textContent = t; }
  };
  m.querySelectorAll('[data-traer]').forEach(bt => bt.onclick = () => traerRango(rangos[+bt.dataset.traer]));
  $('hGuardar').onclick = () => accion('hGuardar', 'cuenta', { ambiente: $('hAmb').value, usuario: $('hUs').value.trim(), clave: $('hPw').value });
  if ($('hProbar')) $('hProbar').onclick = () => accion('hProbar', 'probar');
}

/* ---------- Diseño de la factura ---------- */
const PLANTILLAS_FAC = [['clasica', 'Clásica', 'Sobria, con línea de color bajo el encabezado.'], ['moderna', 'Moderna', 'Encabezado en bloque de color y totales resaltados.'], ['compacta', 'Compacta', 'Letra más pequeña: cabe más en una hoja.']];
const COLORES_FAC = ['#0b2938', '#1f4e79', '#0f766e', '#3f6b12', '#7a1f2b', '#6b21a8', '#9a5b00', '#262626'];
function disenoFactura(e) {
  const f = e?.contabilidad?.factura || {};
  return { plantilla: PLANTILLAS_FAC.some(p => p[0] === f.plantilla) ? f.plantilla : 'clasica', color: /^#[0-9a-f]{6}$/i.test(f.color || '') ? f.color : '#0b2938',
    ubic_fe: f.ubic_fe === 'arriba' ? 'arriba' : 'pie', codigo: f.codigo !== false, descuento: f.descuento !== false, logo: String(f.logo || '').startsWith('data:image/') ? f.logo : '' };
}
// Reduce el logo a máx. 600×240 px para que pese poco (se guarda con la empresa).
function leerLogo(file) {
  return new Promise((ok, mal) => {
    if (!/^image\/(png|jpe?g|webp|svg\+xml)$/.test(file.type)) return mal(new Error('El logo debe ser una imagen PNG, JPG, WEBP o SVG.'));
    if (file.size > 5e6) return mal(new Error('La imagen pesa más de 5 MB.'));
    const r = new FileReader(); r.onerror = () => mal(new Error('No se pudo leer la imagen.'));
    r.onload = () => { const img = new Image(); img.onerror = () => mal(new Error('No se pudo abrir la imagen.')); img.onload = () => {
      const k = Math.min(1, 600 / (img.naturalWidth || 600), 240 / (img.naturalHeight || 240)), w = Math.max(1, Math.round((img.naturalWidth || 600) * k)), h = Math.max(1, Math.round((img.naturalHeight || 240) * k));
      const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h);
      let url = c.toDataURL('image/png'); if (url.length > 280000) url = c.toDataURL('image/jpeg', 0.85);
      if (url.length > 400000) return mal(new Error('El logo quedó muy pesado. Prueba con una imagen más sencilla.'));
      ok(url); }; img.src = r.result; };
    r.readAsDataURL(file);
  });
}
function docMuestra() {
  const n = S.d.numeraciones.find(x => x.tipo === 'FV' && x.electronica && x.activa) || { id: 'n-muestra', prefijo: 'FE', resolucion: '18764000000000', fecha_resolucion: '2026-01-15', desde: 1, hasta: 5000, vigencia_hasta: '2028-01-15' };
  const t = { id: 't-muestra', tipo_id: '31', numero: '860002964', dv: 4, nombre: 'Distribuidora Andina S.A.S.', direccion: 'Carrera 7 # 71-21', ciudad: 'Bogotá, D.C.', departamento: 'Bogotá, D.C.', telefono: '601 555 1234', correo: 'pagos@andina.example' };
  const d = { id: 'd-muestra', tipo: 'FV', estado: 'emitido', electronica: true, prefijo: n.prefijo, numero: 1024, numeracion_id: n.id, fecha: hoy(), vence: hoy(), tercero_id: t.id, forma_pago: 'credito', medio_pago: 'transferencia', observaciones: '', retefuente_pct: 0, reteiva_pct: 0, reteica_milaje: 0 };
  const items = [{ id: 'i1', documento_id: d.id, orden: 0, codigo: 'SER-01', descripcion: 'Asesoría contable mensual', cantidad: 1, precio: 1500000, descuento_pct: 0, iva_pct: 19 },
    { id: 'i2', documento_id: d.id, orden: 1, codigo: 'SER-02', descripcion: 'Elaboración de nómina', cantidad: 2, precio: 250000, descuento_pct: 10, iva_pct: 19 }];
  const ev = { id: 'e-muestra', documento_id: d.id, estado: 'aceptado', ambiente: 'pruebas', cufe: 'a3f9c1e07b2d4f6a8c5e91b0d3f7a2c4e6b8d0f1a3c5e7b9d1f3a5c7e9b1d3f5a7c9e1b3d5f7a9c1e3b5d7f9a1c3e5b7', creado_en: new Date().toISOString() };
  return { n, t, d, items, ev };
}
function vDisenoFactura(m) {
  const e = emp(); let D = disenoFactura(e), pie = e.pie_factura || '';
  m.innerHTML = `<header class="vhead"><div><h2>Diseño de la factura</h2><p class="sub">Así se ven tus facturas y notas en pantalla, al imprimir y en el PDF. Los cambios se ven a la derecha antes de guardar.</p></div>
    <div class="row"><button class="primary" id="dfGuardar">Guardar diseño</button></div></header>
  <div class="df-grid"><form class="panel stack df-form" id="dfForm" onsubmit="return false">
    <div><h3>Logo</h3><div class="df-logo" id="dfLogoBox"></div>
      <div class="row"><label class="btn" for="dfLogo">Subir logo</label><input id="dfLogo" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden><button type="button" id="dfQuitar" class="ghost">Quitar</button></div>
      <p class="hint">PNG con fondo transparente se ve mejor. Se ajusta solo al tamaño de la factura.</p></div>
    <div><h3>Plantilla</h3><div class="df-plantillas">${PLANTILLAS_FAC.map(([k, n, t]) => `<label class="df-pl"><input type="radio" name="plantilla" value="${k}"><b>${n}</b><span>${t}</span></label>`).join('')}</div></div>
    <div><h3>Color</h3><div class="df-colores">${COLORES_FAC.map(c => `<button type="button" class="df-color" data-c="${c}" style="background:${c}" aria-label="Color ${c}"></button>`).join('')}<input type="color" id="dfColor" aria-label="Otro color"></div></div>
    <div><h3>QR, CUFE y resolución</h3><select id="dfUbic"><option value="pie">En el pie de página</option><option value="arriba">Arriba, debajo del encabezado</option></select></div>
    <div><h3>Columnas</h3><label class="check"><input type="checkbox" id="dfCod"> Mostrar el código del producto</label><label class="check"><input type="checkbox" id="dfDesc"> Mostrar la columna de descuento</label></div>
    <div><h3>Texto del pie de la factura</h3><textarea id="dfPie" rows="3" maxlength="600" placeholder="Ej.: Cuenta de ahorros Bancolombia 123-456789-00. Gracias por su compra.">${esc(pie)}</textarea></div>
  </form>
  <section class="panel df-prev"><p class="hint">Vista previa con una factura de ejemplo</p><div id="dfPrev"></div></section></div>`;
  const pintar = () => {
    $('dfLogoBox').innerHTML = D.logo ? `<img src="${D.logo}" alt="Logo">` : '<span class="muted">Sin logo</span>'; $('dfQuitar').hidden = !D.logo;
    m.querySelectorAll('[name=plantilla]').forEach(r => { r.checked = r.value === D.plantilla; r.closest('.df-pl').classList.toggle('on', r.checked); });
    m.querySelectorAll('.df-color').forEach(b => b.classList.toggle('on', b.dataset.c.toLowerCase() === D.color.toLowerCase())); $('dfColor').value = D.color;
    $('dfUbic').value = D.ubic_fe; $('dfCod').checked = D.codigo; $('dfDesc').checked = D.descuento;
    const x = docMuestra(), quitar = [];
    const pon = (arr, obj) => { if (!arr.some(o => o.id === obj.id)) { arr.push(obj); quitar.push([arr, obj]); } };
    S.d.fe_envios = S.d.fe_envios || [];
    pon(S.d.terceros, x.t); pon(S.d.numeraciones, x.n); pon(S.d.documentos, x.d); x.items.forEach(i => pon(S.d.items, i)); pon(S.d.fe_envios, x.ev);
    try { $('dfPrev').innerHTML = representacion(x.d, { diseno: D, pie }); } finally { for (const [arr, obj] of quitar) arr.splice(arr.indexOf(obj), 1); }
  };
  m.querySelectorAll('[name=plantilla]').forEach(r => r.onchange = () => { D = { ...D, plantilla: r.value }; pintar(); });
  m.querySelectorAll('.df-color').forEach(b => b.onclick = () => { D = { ...D, color: b.dataset.c }; pintar(); });
  $('dfColor').oninput = ev => { D = { ...D, color: ev.target.value }; pintar(); };
  $('dfUbic').onchange = ev => { D = { ...D, ubic_fe: ev.target.value }; pintar(); };
  $('dfCod').onchange = ev => { D = { ...D, codigo: ev.target.checked }; pintar(); };
  $('dfDesc').onchange = ev => { D = { ...D, descuento: ev.target.checked }; pintar(); };
  $('dfPie').oninput = ev => { pie = ev.target.value; pintar(); };
  $('dfLogo').onchange = async ev => { const f = ev.target.files[0]; ev.target.value = ''; if (!f) return; try { D = { ...D, logo: await leerLogo(f) }; pintar(); } catch (e) { fail(e); } };
  $('dfQuitar').onclick = () => { D = { ...D, logo: '' }; pintar(); };
  $('dfGuardar').onclick = async () => {
    try { await store.save('empresas', { id: S.eid, pie_factura: pie.trim(), contabilidad: { ...(emp()?.contabilidad || {}), factura: D } }); await recargar(); toast('Diseño guardado. Ya se usa en tus facturas y notas.'); }
    catch (e) { fail(e); }
  };
  pintar();
}
function vDoc(m, id) {
  const d = docById(id);
  if (!d) { m.innerHTML = '<p>No se encontró el documento.</p>'; return; }
  if (d.estado === 'borrador') { location.replace('#/editar/' + id); return; }
  const c = d.tipo === 'FV' ? cartera(S.d.documentos, S.d.aplicaciones).find(x => x.factura.id === id) : null;
  const rel = S.d.documentos.filter(x => x.estado !== 'borrador' && (x.ref_id === id || S.d.aplicaciones.some(a => a.recibo_id === x.id && a.factura_id === id)));
  m.innerHTML = `<header class="vhead noprint"><div><a class="back" href="#/${d.tipo}">← ${TIPOS[d.tipo].plural}</a><h2>${esc(nomDoc(d))}</h2></div>
    <div class="row">${d.tipo === 'FV' && d.estado === 'emitido' ? `${c?.saldo > 0.009 ? `<a class="btn" href="#/nuevo/RC?ref=${id}">Recibir pago</a>` : ''}<a class="btn" href="#/nuevo/NC?ref=${id}">Nota crédito</a><a class="btn" href="#/nuevo/ND?ref=${id}">Nota débito</a>` : ''}
    ${d.estado === 'emitido' && (!d.electronica || !envioAceptado(id)) ? `<a class="btn" href="#/editar/${id}">Editar</a>` : ''}
    ${d.estado === 'emitido' && !d.electronica ? '<button id="anular">Anular</button>' : ''}
    ${d.estado !== 'borrador' && ['FV', 'NC', 'ND', 'RC'].includes(d.tipo) && !(d.electronica && envios(d.id).some(envioValidado)) ? '<button id="eliminar">Eliminar</button>' : ''}
    <button class="primary" id="imprimir">Imprimir o PDF</button></div></header>
    ${c ? `<section class="kpis noprint"><div class="kpi"><span>Neto factura</span><b class="mono">${money(c.neto)}</b></div><div class="kpi"><span>Notas crédito</span><b class="mono">${money(c.nc)}</b></div><div class="kpi"><span>Pagos</span><b class="mono">${money(c.pagos)}</b></div><div class="kpi ${c.saldo > 0.009 && c.diasVencida ? 'warn' : ''}"><span>Saldo${c.diasVencida && c.saldo > 0.009 ? ` · vencida ${c.diasVencida} días` : ''}</span><b class="mono">${money(c.saldo)}</b></div></section>` : ''}
    <section class="panel">${representacion(d)}</section>
    ${d.electronica && d.estado === 'emitido' && TIPOS_FE.includes(d.tipo) && (feActiva() || envios(d.id).length) ? panelDian(d) : ''}
    ${d.estado === 'emitido' ? `<section class="panel stack noprint"><h3>Contabilización</h3>${tablaAsiento(asiento(d, ctxContable()))}${(() => { const ci = movs().filter(x => x.doc_id === d.id && x.origen === 'inventario'); return ci.length ? `<h3>${d.tipo === 'NC' ? 'Devolución al inventario' : 'Costo de ventas'} <span class="hint">(${esc(METODOS.find(x => x[0] === cfgInventario(emp()?.contabilidad).metodo)[1].toLowerCase())})</span></h3>${tablaAsiento(ci)}` : ''; })()}</section>` : ''}
    ${rel.length ? `<section class="panel stack noprint"><h3>Documentos relacionados</h3>${tablaDocs(rel, true)}</section>` : ''}`;
  $('imprimir').onclick = () => imprimir(d);
  if ($('feEnviar')) $('feEnviar').onclick = async () => {
    const x = datosFE(d), errs = erroresFE(x);
    if (errs.length) return fail(new Error(errs.join(' ')));
    if (!await confirmar(`Enviar ${esc(nomDoc(d))} a la DIAN`, 'Se envía el documento a la DIAN por Factus, el proveedor tecnológico. Si la DIAN lo acepta, queda con CUFE y ya no se puede modificar: cualquier corrección se hace con una nota.', 'Enviar')) return;
    const b = $('feEnviar'); b.disabled = true; b.textContent = 'Enviando…';
    try {
      const r = await store.fe('enviar', { documento_id: d.id, tipo: d.tipo, body: jsonFE(x) });
      await cargarEmpresa(); route();
      if (r.estado === 'aceptado') toast(`${nomDoc(d)} aceptada por la DIAN.${(r.avisos || []).length ? ' ' + r.avisos.join(' ') : ''}`); else fail(new Error(`La DIAN no aceptó el documento. ${[r.mensaje, ...(r.errores || []), ...(r.avisos || [])].filter(Boolean).join(' ')}`));
    } catch (e) { fail(e); b.disabled = false; b.textContent = 'Enviar a la DIAN'; }
  };
  if ($('eliminar')) $('eliminar').onclick = async () => {
    const motivo = motivoNoEliminar(d, S.d.documentos, S.d.aplicaciones, S.d.fe_envios || []);
    if (motivo) return fail(new Error(motivo));
    if (!await confirmar(`Eliminar ${esc(nomDoc(d))}`, `${d.tipo === 'RC' ? 'Se borra el recibo con su contabilización y sus pagos dejan de aplicarse a las facturas.' : `Se borra ${d.tipo === 'FV' ? 'la factura' : 'la nota'} con su contabilización. ${d.electronica ? 'Todavía no la ha validado la DIAN' : 'No es electrónica'}, así que no queda reportada.`}<br>Si es el último número de su consecutivo, ese número se vuelve a usar. Esto no se puede deshacer.`, 'Eliminar')) return;
    try { await store.eliminar(d.id); await cargarEmpresa(); toast(`${nomDoc(d)} eliminada.`); location.hash = '#/' + d.tipo; } catch (e) { fail(e); }
  };
  if ($('anular')) $('anular').onclick = () => dialogo(`<h2>Anular ${esc(nomDoc(d))}</h2><p>${d.tipo === 'RC' ? 'Los pagos de este recibo dejan de aplicarse a las facturas.' : 'Su contabilización deja de sumar en los informes.'} El número no se vuelve a usar.</p>
    <div><label for="f_mot">Motivo</label><input id="f_mot" name="motivo" required maxlength="200"></div>${pie('Anular')}`, async fd => {
    const mot = fd.get('motivo').trim(); if (!mot) throw new Error('Escribe el motivo.');
    await store.anular(d.id, mot); await cargarEmpresa(); toast(`Anulado: ${nomDoc(d)}.`); route();
  });
}
/* ---------- Facturación electrónica (DIAN por Factus) ---------- */
// El envío a la DIAN se activa por empresa cuando ya hay proveedor conectado (lo activa el administrador).
const feActiva = () => emp()?.contabilidad?.fe_activa === true;
// Facturas normales (no electrónicas): apagadas salvo que la empresa las habilite en Configuración.
const facturaNormal = () => emp()?.contabilidad?.factura_normal === true;
// Habilitada = la empresa ya superó el set de pruebas de la DIAN. Antes de eso no se emiten documentos electrónicos.
const feHabilitada = () => emp()?.contabilidad?.fe_habilitada === true;
const envios = docId => (S.d?.fe_envios || []).filter(e => e.documento_id === docId).sort((a, b) => (b.creado_en || '').localeCompare(a.creado_en || ''));
// Una nota crédito o débito es electrónica solo si su factura es electrónica Y la DIAN ya la validó desde AGAsoft.
// Las facturas normales, las importadas de otro programa y las electrónicas sin validar llevan notas normales (sin DIAN).
const notaElectronica = f => !!f?.electronica && envios(f.id).some(envioValidado);
const envioAceptado = docId => envios(docId).find(e => e.estado === 'aceptado');
// Documento soporte y nota de ajuste: sus envíos van con compra_id.
const enviosCompra = cid => (S.d?.fe_envios || []).filter(e => e.compra_id === cid).sort((a, b) => (b.creado_en || '').localeCompare(a.creado_en || ''));
const compraValidada = cid => enviosCompra(cid).some(e => e.estado === 'aceptado');
const numeroDianCompra = cid => enviosCompra(cid).find(e => e.estado === 'aceptado')?.respuesta?.data?.number || '';
function datosDS(c) {
  const ref = c.ref_id ? compraById(c.ref_id) : null;
  return { c, tercero: terc(c.tercero_id), productos: S.d.productos, unidades: unidades(), nomCuenta: nomCta, ref, numeroRef: ref ? numeroDianCompra(ref.id) : '' };
}
function panelDianCompra(c) {
  const l = enviosCompra(c.id), ok = l.find(e => e.estado === 'aceptado'), falta = ok ? [] : erroresDS(datosDS(c));
  return `<section class="panel stack noprint"><header class="vhead"><h3>DIAN</h3>${ok ? '<span class="tag ok">Validado</span>' : `<button class="primary" id="dsEnviar">Enviar a la DIAN</button>`}</header>
    ${ok ? `<dl class="kv"><dt>CUDS</dt><dd class="mono fe-cufe">${esc(ok.cufe)}</dd><dt>Enviado</dt><dd>${fFecha(ok.creado_en.slice(0, 10))} · ambiente de ${esc(ok.ambiente)}</dd>${ok.respuesta?.data?.number ? `<dt>Número DIAN</dt><dd class="mono">${esc(ok.respuesta.data.number)}</dd>` : ''}${ok.pdf ? `<dt>Consulta</dt><dd><a href="${esc(ok.pdf)}" target="_blank" rel="noopener">Ver en Factus</a></dd>` : ''}</dl>
      <p class="hint">Validado por la DIAN: ya no se edita, no se anula ni se elimina.${c.tipo === 'DS' ? ' Para corregirlo usa una nota de ajuste.' : ''}</p>`
      : `<p class="muted">${l.length ? 'La DIAN no ha validado este documento. Revisa los errores y vuelve a enviarlo.' : 'Todavía no se ha enviado a la DIAN.'}</p>${falta.length ? `<ul class="err">${falta.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`}
    ${ok ? '' : l.filter(e => e.estado !== 'aceptado').slice(0, 3).map(e => `<details><summary>${fFecha(e.creado_en.slice(0, 10))}: ${e.estado === 'error' ? 'error de envío' : 'rechazado'}${e.mensaje ? ' · ' + esc(e.mensaje) : ''}</summary><ul>${(e.errores || []).map(x => `<li>${esc(x)}</li>`).join('') || '<li>Sin detalle.</li>'}</ul></details>`).join('')}
  </section>`;
}
function datosFE(d) {
  const ref = d.ref_id ? docById(d.ref_id) : null;
  return { doc: d, items: S.d.items.filter(i => i.documento_id === d.id).sort((a, b) => a.orden - b.orden), tercero: terc(d.tercero_id), unidades: unidades(),
    numeracion: S.d.numeraciones.find(n => n.id === d.numeracion_id), ref, cufeRef: ref ? envioAceptado(ref.id)?.cufe || '' : '',
    numeroRef: ref ? envioAceptado(ref.id)?.respuesta?.data?.number || '' : '' };
}
function panelDian(d) {
  const ok = envioAceptado(d.id), l = envios(d.id), falta = ok ? [] : erroresFE(datosFE(d));
  return `<section class="panel stack noprint"><header class="vhead"><h3>DIAN</h3>${ok ? '<span class="tag ok">Aceptada</span>' : `<button class="primary" id="feEnviar">Enviar a la DIAN</button>`}</header>
    ${ok ? `<dl class="kv"><dt>CUFE</dt><dd class="mono fe-cufe">${esc(ok.cufe)}</dd><dt>Enviada</dt><dd>${fFecha(ok.creado_en.slice(0, 10))} · ambiente de ${esc(ok.ambiente)}</dd>${ok.respuesta?.data?.number ? `<dt>Número en Factus</dt><dd class="mono">${esc(ok.respuesta.data.number)}</dd>` : ''}${ok.pdf ? `<dt>Consulta</dt><dd><a href="${esc(ok.pdf)}" target="_blank" rel="noopener">Ver el documento en Factus</a></dd>` : ''}</dl>`
      : `<p class="muted">${l.length ? 'La DIAN no ha aceptado este documento. Revisa los errores y vuelve a enviarlo con el mismo número.' : 'Todavía no se ha enviado a la DIAN.'}</p>${falta.length ? `<ul class="err">${falta.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`}
    ${ok ? '' : l.filter(e => e.estado !== 'aceptado').slice(0, 3).map(e => `<details><summary>${fFecha(e.creado_en.slice(0, 10))}: ${e.estado === 'error' ? 'error de envío' : 'rechazada'}${e.mensaje ? ' · ' + esc(e.mensaje) : ''}</summary><ul>${(e.errores || []).map(x => `<li>${esc(x)}</li>`).join('') || '<li>Sin detalle.</li>'}</ul></details>`).join('')}
  </section>`;
}
function imprimir(d) {
  $('print').innerHTML = representacion(d);
  const t = document.title; document.title = `${nomDoc(d)} - ${emp().nombre}`;
  window.print(); document.title = t;
}

/* ---------- Cartera ---------- */
// Cartera viva: facturas (o compras) pendientes más los documentos cruce que dejan los comprobantes en las cuentas con cartera.
// Un comprobante con el número de una factura de AGAsoft como documento cruce abona (o suma) a esa factura.
const normCruce = v => String(v || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
// Pagos de recibos (documentos.cruces) y egresos (aplicaciones con cruce) a los saldos que dejan los comprobantes.
const claveCruce = (t, cuenta, cruce) => `${t || ''}|${cuenta}|${normCruce(cruce)}`;
function abonosCruce(lado, sinDoc) {
  const m = new Map(), add = (k, v) => m.set(k, r2((m.get(k) || 0) + num(v)));
  if (lado === 'cobrar') { for (const d of S.d.documentos || []) if (d.tipo === 'RC' && d.estado === 'emitido' && d.id !== sinDoc) for (const x of d.cruces || []) add(claveCruce(d.tercero_id, x.cuenta, x.cruce), x.valor); }
  else for (const c of compras()) if (c.tipo === 'CE' && c.estado !== 'anulado' && c.id !== sinDoc) for (const a of c.aplicaciones || []) if ('cruce' in a) add(claveCruce(c.tercero_id, a.cuenta, a.cruce), a.valor);
  return m;
}
function carteraViva(lado = 'cobrar', sinComp = null, sinDoc = null) {
  const docs = lado === 'cobrar'
    ? cartera(S.d.documentos, S.d.aplicaciones).map(x => ({ id: x.factura.id, tercero_id: x.factura.tercero_id, doc: numDoc(x.factura), claves: [numDoc(x.factura)], href: '#/doc/' + x.factura.id,
      fecha: x.factura.fecha, vence: x.factura.vence, valor: x.neto, ajustes: r2(x.nd - x.nc), abonos: x.pagos, saldo: x.saldo, dias: x.diasVencida, cuenta: param().clientes }))
    : cxp().map(x => ({ id: x.compra.id, tercero_id: x.compra.tercero_id, doc: `${TIPOS_COMPRA[x.compra.tipo].corto} ${x.compra.numero}${x.compra.num_proveedor ? ' · ' + x.compra.num_proveedor : ''}`,
      claves: [`${TIPOS_COMPRA[x.compra.tipo].corto} ${x.compra.numero}`, x.compra.num_proveedor].filter(Boolean), href: '#/compra/' + x.compra.id,
      fecha: x.compra.fecha, vence: x.compra.vence, valor: x.neto, ajustes: 0, abonos: x.pagado, saldo: x.saldo, dias: x.diasVencida, cuenta: param().proveedores }));
  const comps = (S.d.comprobantes || []).filter(c => c.id !== sinComp);
  const out = [], pagos = abonosCruce(lado, sinDoc);
  for (const x of carteraComprobantes(comps, idxCuentas(), lado, hoy())) {
    const d = x.cruce && docs.find(o => o.tercero_id === x.tercero_id && o.claves.some(k => normCruce(k) === normCruce(x.cruce)));
    if (d) { d.ajustes = r2(d.ajustes + x.valor); d.abonos = r2(d.abonos + x.abonos); d.saldo = r2(d.saldo + x.valor - x.abonos); continue; }
    const pg = pagos.get(claveCruce(x.tercero_id, x.cuenta, x.cruce)) || 0, cp = comps.find(c => c.id === x.comp_id);
    // Sin documento cruce, el documento es el comprobante que dejó el saldo (por ejemplo SI 1).
    out.push({ id: `${x.comp_id}|${x.cuenta}|${x.cruce}`, tercero_id: x.tercero_id, doc: `${x.cruce || (cp ? nomComp(cp) : 'Sin documento cruce')} · ${x.cuenta}`, cruce: x.cruce, cuenta: x.cuenta, href: '#/comp/' + x.comp_id,
      fecha: x.fecha, vence: x.vence, valor: x.valor, ajustes: 0, abonos: r2(x.abonos + pg), saldo: r2(x.saldo - pg), dias: x.dias });
  }
  return docs.map(d => ({ ...d, cruce: d.claves[0] })).concat(out);
}
function vCartera(m) {
  const items = carteraViva('cobrar').filter(x => x.saldo > 0.009);
  vSaldos(m, { titulo: 'Cartera', quien: 'Cliente', quienes: 'clientes', vacio: 'No hay facturas pendientes de cobro.', archivo: `cartera-${emp().nit}-${hoy()}.csv`, abonos: 'Abonos', ajustes: 'Notas y cargos', items, clave: 'cartera',
    // Botón en cada documento: recibo de caja que abona a esa factura (o al saldo del cliente si viene de un comprobante).
    accion: x => `<a class="btn sm saldo-acc" href="${x.href.startsWith('#/doc/') ? `#/nuevo/RC?ref=${x.id}` : `#/nuevo/RC?tercero=${x.tercero_id}`}" title="Hacer recibo de caja para bajar este saldo">Recibo de caja</a>` });
}
// Cartera y cuentas por pagar con la misma pantalla: resumen por tercero que se despliega, o lista de todos los documentos.
const EDADES = [['0', 'Por vencer', d => d <= 0], ['30', '1 a 30 días', d => d > 0 && d <= 30], ['60', '31 a 60', d => d > 30 && d <= 60], ['90', '61 a 90', d => d > 60 && d <= 90], ['mas', 'Más de 90', d => d > 90]];
const edadDe = d => EDADES.findIndex(e => e[2](d));
const fCor = f => f ? new Date(f + 'T12:00:00').toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: '2-digit' }) : '';
function vSaldos(m, cfg) {
  const o = S['saldos_' + cfg.clave] = S['saldos_' + cfg.clave] || { vista: 'tercero', q: '', edad: '', orden: 'saldo', abiertos: [], limite: 50 };
  const tot = EDADES.map(() => 0); for (const x of cfg.items) tot[edadDe(x.dias)] += x.saldo;
  const total = r2(cfg.items.reduce((s, x) => s + x.saldo, 0));
  m.innerHTML = `<header class="vhead"><h2>${cfg.titulo}</h2><div class="row"><button id="prt" class="ghost">Imprimir</button><button id="csv">Descargar CSV</button></div></header>
    <section class="kpis edades">${EDADES.map(([k, h], i) => `<button type="button" class="kpi ${i >= 2 && tot[i] > 0 ? 'warn' : ''} ${o.edad === k ? 'on' : ''}" data-edad="${k}"><span>${h}</span><b class="mono">${money(tot[i])}</b><small>${cfg.items.filter(x => edadDe(x.dias) === i).length} doc.</small></button>`).join('')}
      <button type="button" class="kpi total ${o.edad === '' ? 'on' : ''}" data-edad=""><span>Total</span><b class="mono">${money(total)}</b><small>${new Set(cfg.items.map(x => x.tercero_id)).size} ${cfg.quienes}</small></button></section>
    <div class="row filters saldos-bar"><input id="q" type="search" placeholder="Buscar ${cfg.quien.toLowerCase()}, NIT o documento" value="${esc(o.q)}">
      <div class="seg" role="tablist"><button type="button" data-vista="tercero" aria-selected="${o.vista === 'tercero'}">Por ${cfg.quien.toLowerCase()}</button><button type="button" data-vista="doc" aria-selected="${o.vista === 'doc'}">Por documento</button></div>
      <select id="ord" aria-label="Ordenar">${[['saldo', 'Mayor saldo'], ['dias', 'Más vencido'], ['nombre', 'Nombre'], ['vence', 'Fecha de vencimiento']].map(([k, t]) => `<option value="${k}" ${o.orden === k ? 'selected' : ''}>${t}</option>`).join('')}</select>
      <button type="button" class="ghost sm" id="todo" ${o.vista === 'doc' ? 'hidden' : ''}>${o.abiertos.length ? 'Contraer todo' : 'Desplegar todo'}</button></div>
    <section class="panel" id="out"></section>`;
  const filtrados = () => {
    const q = o.q.trim().toLowerCase();
    return cfg.items.filter(x => (o.edad === '' || EDADES[edadDe(x.dias)][0] === o.edad) && (!q || `${terc(x.tercero_id)?.nombre} ${terc(x.tercero_id)?.numero} ${x.doc}`.toLowerCase().includes(q)));
  };
  const estado = x => x.dias > 0 ? `<span class="tag ${x.dias > 60 ? 'bad' : 'warn'}" title="${x.dias} días vencida">${x.dias} d</span>` : '<span class="tag ok">Al día</span>';
  const pintar = () => {
    const l = filtrados();
    if (!cfg.items.length) { $('out').innerHTML = `<p class="muted">${cfg.vacio}</p>`; return; }
    if (!l.length) { $('out').innerHTML = '<p class="muted">Nada coincide con el filtro.</p>'; return; }
    const ordDoc = (a, b) => o.orden === 'dias' ? b.dias - a.dias : o.orden === 'nombre' ? (terc(a.tercero_id)?.nombre || '').localeCompare(terc(b.tercero_id)?.nombre || '') : o.orden === 'vence' ? String(a.vence || a.fecha).localeCompare(String(b.vence || b.fecha)) : b.saldo - a.saldo;
    const mas = n => n > o.limite ? `<p class="center"><button type="button" class="ghost" id="mas">Ver más (${n - o.limite} restantes)</button></p>` : '';
    const detalle = ds => `<table class="tbl tbl-det"><thead><tr><th>Documento</th><th>Fecha</th><th>Vence</th><th class="r">Valor</th><th class="r">${cfg.ajustes}</th><th class="r">${cfg.abonos}</th><th class="r">Saldo</th><th>Mora</th></tr></thead><tbody>
      ${ds.map(x => `<tr class="click" data-go="${x.href}"><td><a class="mono" href="${x.href}">${esc(x.doc)}</a>${cfg.accion ? `<br>${cfg.accion(x)}` : ''}</td><td class="nowrap">${fCor(x.fecha)}</td><td class="nowrap">${fCor(x.vence)}</td><td class="r mono">${money(x.valor)}</td><td class="r mono">${x.ajustes ? money(x.ajustes) : ''}</td><td class="r mono">${x.abonos ? money(x.abonos) : ''}</td><td class="r mono strong">${money(x.saldo)}</td><td class="nowrap">${estado(x)}</td></tr>`).join('')}</tbody></table>`;
    if (o.vista === 'doc') {
      const ds = [...l].sort(ordDoc);
      $('out').innerHTML = `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Documento</th><th>${cfg.quien}</th><th>Fecha</th><th>Vence</th><th class="r">Valor</th><th class="r">${cfg.abonos}</th><th class="r">Saldo</th><th>Mora</th></tr></thead><tbody>
        ${ds.slice(0, o.limite * 2).map(x => `<tr class="click" data-go="${x.href}"><td><a class="mono" href="${x.href}">${esc(x.doc)}</a>${cfg.accion ? `<br>${cfg.accion(x)}` : ''}</td><td class="cli">${esc(terc(x.tercero_id)?.nombre)}</td><td class="nowrap">${fCor(x.fecha)}</td><td class="nowrap">${fCor(x.vence)}</td><td class="r mono">${money(x.valor)}</td><td class="r mono">${x.abonos ? money(x.abonos) : ''}</td><td class="r mono strong">${money(x.saldo)}</td><td class="nowrap">${estado(x)}</td></tr>`).join('')}
        </tbody><tfoot><tr><td colspan="6"><b>${ds.length} documentos</b></td><td class="r mono strong">${money(ds.reduce((s, x) => s + x.saldo, 0))}</td><td></td></tr></tfoot></table></div>${o.limite * 2 < ds.length ? `<p class="center"><button type="button" class="ghost" id="mas">Ver más (${ds.length - o.limite * 2} restantes)</button></p>` : ''}`;
    } else {
      const g = {};
      for (const x of l) { const k = x.tercero_id; (g[k] = g[k] || { k, t: terc(k), l: [], b: EDADES.map(() => 0), s: 0, dias: 0 }); g[k].l.push(x); g[k].b[edadDe(x.dias)] += x.saldo; g[k].s += x.saldo; g[k].dias = Math.max(g[k].dias, x.dias); }
      const gs = Object.values(g).sort((a, b) => o.orden === 'dias' ? b.dias - a.dias : o.orden === 'nombre' ? (a.t?.nombre || '').localeCompare(b.t?.nombre || '') : o.orden === 'vence' ? String(a.l.map(x => x.vence || x.fecha).sort()[0]).localeCompare(String(b.l.map(x => x.vence || x.fecha).sort()[0])) : b.s - a.s);
      $('out').innerHTML = `<div class="tbl-wrap"><table class="tbl saldos"><thead><tr><th>${cfg.quien}</th><th class="r">Doc.</th>${EDADES.map(e => `<th class="r">${e[1]}</th>`).join('')}<th class="r">Total</th><th></th></tr></thead><tbody>
        ${gs.slice(0, o.limite).map(f => { const ab = o.abiertos.includes(f.k); return `<tr class="click grp-t ${ab ? 'abierto' : ''}" data-t="${f.k}" aria-expanded="${ab}"><td><b>${esc(f.t?.nombre)}</b><br><span class="muted mono">${esc(docId(f.t))}</span></td><td class="r">${f.l.length}</td>${f.b.map((v, i) => `<td class="r mono ${v && i >= 2 ? 'warn-t' : ''}">${v ? money(v) : ''}</td>`).join('')}<td class="r mono strong">${money(f.s)}</td><td class="r"><span class="chev">${navIco('car', 'nav-car')}</span></td></tr>
          ${ab ? `<tr class="det"><td colspan="${EDADES.length + 4}">${detalle([...f.l].sort(ordDoc))}</td></tr>` : ''}`; }).join('')}
        </tbody><tfoot><tr><td><b>${gs.length} ${cfg.quienes}</b></td><td class="r">${l.length}</td>${EDADES.map((e, i) => `<td class="r mono">${money(gs.reduce((s, f) => s + f.b[i], 0))}</td>`).join('')}<td class="r mono strong">${money(l.reduce((s, x) => s + x.saldo, 0))}</td><td></td></tr></tfoot></table></div>${mas(gs.length)}`;
    }
    if ($('mas')) $('mas').onclick = () => { o.limite += 50; pintar(); };
  };
  $('out').onclick = ev => {
    const t = ev.target.closest('tr[data-t]');
    if (t && !ev.target.closest('a')) { const k = t.dataset.t; o.abiertos = o.abiertos.includes(k) ? o.abiertos.filter(x => x !== k) : [...o.abiertos, k]; $('todo').textContent = o.abiertos.length ? 'Contraer todo' : 'Desplegar todo'; return pintar(); }
    const r = ev.target.closest('tr[data-go]'); if (r && !ev.target.closest('a')) location.hash = r.dataset.go;
  };
  m.querySelectorAll('[data-edad]').forEach(b => b.onclick = () => { o.edad = o.edad === b.dataset.edad ? '' : b.dataset.edad; o.limite = 50; vSaldos(m, cfg); });
  m.querySelectorAll('[data-vista]').forEach(b => b.onclick = () => { o.vista = b.dataset.vista; o.limite = 50; vSaldos(m, cfg); });
  $('q').oninput = () => { o.q = $('q').value; o.limite = 50; pintar(); };
  $('ord').onchange = () => { o.orden = $('ord').value; pintar(); };
  $('todo').onclick = () => { o.abiertos = o.abiertos.length ? [] : [...new Set(filtrados().map(x => x.tercero_id))]; $('todo').textContent = o.abiertos.length ? 'Contraer todo' : 'Desplegar todo'; pintar(); };
  $('prt').onclick = () => { const ant = o.limite; o.limite = 1e9; pintar(); window.print(); o.limite = ant; pintar(); };
  $('csv').onclick = () => {
    const rows = [[cfg.quien, 'Identificación', 'Documento', 'Fecha', 'Vence', 'Valor', cfg.ajustes, cfg.abonos, 'Saldo', 'Días vencida', 'Edad']].concat(filtrados().map(x => { const t = terc(x.tercero_id); return [t?.nombre, t?.numero, x.doc, x.fecha, x.vence || '', nCsv(x.valor), nCsv(x.ajustes), nCsv(x.abonos), nCsv(x.saldo), x.dias, EDADES[edadDe(x.dias)][1]]; }));
    descargar(cfg.archivo, '﻿' + rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(';')).join('\r\n'));
  };
  pintar();
}
function descargar(nombre, texto, reporte = true) {
  if (reporte && !tieneModulo(S.plan, 'avanzados')) return fail(new Error('Exportar informes a Excel está incluido en el plan Empresa. Mira Mi plan.'));
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([texto], { type: 'text/csv;charset=utf-8' })); a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }

/* ---------- Clientes ---------- */
// Partes del nombre de un tercero viejo que solo tenía el nombre completo.
function partesDe(t) {
  if (t.primer_nombre || t.primer_apellido || !t.nombre) return t;
  const w = String(t.nombre).trim().split(/\s+/);
  const [n1, n2, a1, a2] = w.length >= 4 ? [w[0], w[1], w[2], w.slice(3).join(' ')] : w.length === 3 ? [w[0], '', w[1], w[2]] : [w[0], '', w[1] || '', ''];
  return { ...t, primer_nombre: n1, segundo_nombre: n2, primer_apellido: a1, segundo_apellido: a2 };
}
// Dónde se usa un tercero: cualquier registro de la empresa (documentos, compras, comprobantes, nómina, empleados,
// inventario, operación, bancos, activos...) o la configuración que lo nombre. Sin usos, se puede eliminar.
const USOS_TERCERO = { documentos: 'facturas, notas o recibos', compras: 'compras o egresos', comprobantes: 'comprobantes', empleados: 'empleados', nominas: 'nóminas', nominas_e: 'nómina electrónica', cotizaciones: 'cotizaciones', inventario_docs: 'ajustes o traslados de inventario', op_registros: 'registros de operación', op_cortes: 'cortes de operación', op_elementos: 'elementos de operación', op_tarifas: 'tarifas de operación', activos: 'activos fijos', movimientos_banco: 'movimientos del banco', conciliaciones: 'conciliaciones' };
function usosTercero(id) {
  if (!id || !S.d) return [];
  const u = [];
  for (const [k, l] of Object.entries(S.d)) {
    if (k === 'terceros' || k === 'miembros' || !Array.isArray(l)) continue;
    const n = l.filter(r => r && JSON.stringify(r).includes(id)).length;
    if (n) u.push(`${n} en ${USOS_TERCERO[k] || k}`);
  }
  if (JSON.stringify(emp()?.contabilidad || {}).includes(id)) u.push('la configuración de la empresa');
  return u;
}
function formTercero(t = {}, despues, modo = 'cliente') {
  const prov = modo === 'proveedor', empl = modo === 'empleado';
  const quien = prov ? 'proveedor' : empl ? 'empleado' : 'cliente';
  const esProv = t.id ? !!t.es_proveedor : prov, esCli = t.id ? t.es_cliente !== false : !prov && !empl;
  const usos = usosTercero(t.id);
  const f = dialogo(`<h2>${t.id ? `Editar ${quien}` : `Nuevo ${quien}`}</h2>
    <div class="grid2">${campoSel('tipo_id', 'Tipo de documento', TIPOS_ID.map(([k, n]) => [k, SIGLA_ID[k] === n ? n : `${SIGLA_ID[k]} · ${n}`]), t.tipo_id || '31')}${campoNit('numero', 'Número', t.numero, t.dv)}</div>
    ${campoSel('tipo_persona', 'Tipo de persona', [['juridica', 'Persona jurídica'], ['natural', 'Persona natural']], t.tipo_persona || personaDe('', t, t.tipo_id || '31'))}
    <div data-p="juridica">${campo('razon_social', 'Razón social', t.razon_social || (t.tipo_persona !== 'natural' ? t.nombre : '') || '', 'maxlength="200"')}</div>
    <div data-p="natural" class="grid2">${(pn => `${campo('primer_nombre', 'Primer nombre', pn.primer_nombre || '', 'maxlength="60"')}${campo('segundo_nombre', 'Segundo nombre', pn.segundo_nombre || '', 'maxlength="60"')}
      ${campo('primer_apellido', 'Primer apellido', pn.primer_apellido || '', 'maxlength="60"')}${campo('segundo_apellido', 'Segundo apellido', pn.segundo_apellido || '', 'maxlength="60"')}`)(t.tipo_persona === 'natural' || (t.id && t.tipo_id !== '31') ? partesDe(t) : t)}</div>
    ${campo('direccion', 'Dirección', t.direccion)}
    ${campoUbicacion(t)}
    <div class="grid2">${campo('telefono', 'Teléfono', t.telefono, 'type="tel"')}${campo('correo', 'Correo para enviar facturas', t.correo, 'type="email"')}</div>
    <div class="grid2" ${empl ? 'hidden' : ''}>${campo('plazo_dias', 'Plazo de pago (días, 0 = contado)', t.plazo_dias ?? 0, 'type="number" min="0" max="365"')}<div class="checkcell">${check('responsable_iva', 'Responsable de IVA', t.responsable_iva)}</div></div>
    <div class="row" ${empl ? 'hidden' : ''}>${check('es_cliente', 'Es cliente', esCli)}${check('es_proveedor', 'Es proveedor', esProv)}</div>
    <fieldset ${empl ? 'hidden' : ''}><legend>Entidad de seguridad social (para la nómina)</legend><div class="row" style="flex-wrap:wrap;gap:4px 18px">${ENTIDADES_SS.map(([k, n]) => check('ss_' + k, n, entidadesDe(t).includes(k))).join('')}</div>
      <p class="hint">Márcalo si este tercero es una EPS, fondo, caja o ARL. Así sale en la ficha de cada empleado y en la PILA. Un fondo puede ser de pensiones y de cesantías a la vez.</p></fieldset>
    <fieldset data-fs="cli"><legend>Retenciones que este cliente le practica a la empresa</legend><div class="grid3">
      ${campo('retefuente_pct', 'Retefuente %', num(t.retefuente_pct) || '', 'type="number" min="0" max="100" step="0.001"')}
      ${campo('reteiva_pct', 'ReteIVA % (del IVA)', num(t.reteiva_pct) || '', 'type="number" min="0" max="100" step="0.001"')}
      ${campo('reteica_milaje', 'ReteICA por mil', num(t.reteica_milaje) || '', 'type="number" min="0" max="100" step="0.001"')}</div>
      <p class="hint">Se proponen en cada factura a este cliente y se pueden cambiar.</p></fieldset>
    <fieldset data-fs="prov"><legend>Retenciones que la empresa le practica a este proveedor</legend><div class="grid3">
      ${campo('ret_compra_fuente_pct', 'Retefuente %', num(t.ret_compra_fuente_pct) || '', 'type="number" min="0" max="100" step="0.001"')}
      ${campo('ret_compra_iva_pct', 'ReteIVA % (del IVA)', num(t.ret_compra_iva_pct) || '', 'type="number" min="0" max="100" step="0.001"')}
      ${campo('ret_compra_ica_milaje', 'ReteICA por mil', num(t.ret_compra_ica_milaje) || '', 'type="number" min="0" max="100" step="0.001"')}</div>
      <p class="hint">Se proponen en cada factura de este proveedor y se pueden cambiar.</p></fieldset>
    ${t.id ? (usos.length ? `<p class="hint">No se puede eliminar porque tiene movimientos: ${esc(usos.join(', '))}.</p>` : '<div class="row"><button value="del" formnovalidate class="ghost">Eliminar tercero</button><span class="hint">No tiene movimientos.</span></div>') : ''}
    ${pie()}`, async (fd, btn) => {
    if (btn === 'del') {
      if (usosTercero(t.id).length) throw new Error('No se puede eliminar: el tercero ya tiene movimientos.');
      try { await store.remove('terceros', t.id); }
      catch (e) { throw /foreign key|llave|movimientos|registros|configuración/i.test(e.message) ? new Error(/No se puede/.test(e.message) ? e.message : 'No se puede eliminar: el tercero tiene movimientos o registros.') : e; }
      await cargarEmpresa(); if (terc(t.id)) throw new Error('No se pudo eliminar. Revisa que tengas permiso para editar esta empresa.'); toast(`${t.nombre} eliminado.`); route(); return;
    }
    const tipo = fd.get('tipo_id'); let numero = String(fd.get('numero')).trim(), dv = null;
    if (tipo === '31') { const p = parseNit(numero); if (p.error) throw new Error(p.error); numero = p.nit; dv = p.dv; }
    else { numero = numero.replace(/[.\s]/g, ''); if (!/^[0-9A-Za-z-]{3,20}$/.test(numero)) throw new Error('Revisa el número de documento.'); }
    const nom = nombreTercero(Object.fromEntries(['tipo_persona', 'razon_social', ...PARTES].map(k => [k, fd.get(k) || ''])), tipo);
    if (nom.error) throw new Error(nom.error.charAt(0).toUpperCase() + nom.error.slice(1) + '.');
    const ent = empl ? entidadesDe(t) : ENTIDADES_SS.map(([k]) => k).filter(k => fd.get('ss_' + k) === 'on');
    if (!empl && fd.get('es_cliente') !== 'on' && fd.get('es_proveedor') !== 'on' && !ent.length) throw new Error('Marca si es cliente, proveedor o ambos.');
    if (S.d.terceros.some(x => x.id !== t.id && x.tipo_id === tipo && x.numero === numero)) throw new Error('Ya existe un tercero con ese documento (búscalo en Clientes o Proveedores).');
    const row = { empresa_id: S.eid, tipo_id: tipo, numero, dv, ...nom, direccion: fd.get('direccion').trim(), departamento: fd.get('departamento') || '', ciudad: fd.get('ciudad') || '', telefono: fd.get('telefono').trim(), correo: fd.get('correo').trim(),
      plazo_dias: Math.max(0, Math.round(num(fd.get('plazo_dias')))), responsable_iva: fd.get('responsable_iva') === 'on', retefuente_pct: num(fd.get('retefuente_pct')), reteiva_pct: num(fd.get('reteiva_pct')), reteica_milaje: num(fd.get('reteica_milaje')),
      es_cliente: fd.get('es_cliente') === 'on', es_proveedor: fd.get('es_proveedor') === 'on' || ent.length > 0, ret_compra_fuente_pct: num(fd.get('ret_compra_fuente_pct')), ret_compra_iva_pct: num(fd.get('ret_compra_iva_pct')), ret_compra_ica_milaje: num(fd.get('ret_compra_ica_milaje')),
      // Solo se manda si se usa, para que funcione aunque no se haya corrido 026_entidades_ss.sql.
      ...(ent.length || entidadesDe(t).length ? { entidad_ss: ent } : {}) };
    let g; try { g = await store.save('terceros', t.id ? { ...row, id: t.id } : row); }
    catch (e) { throw /entidad_ss/.test(e.message) ? new Error('Falta correr en Supabase el archivo supabase/026_entidades_ss.sql para marcar entidades de seguridad social.') : e; }
    toast(prov ? 'Proveedor guardado.' : empl ? 'Persona guardada.' : 'Cliente guardado.');
    if (despues) await despues(g); else { await cargarEmpresa(); route(); }
  }, { ancho: true });
  const sync = () => { f.querySelector('[data-fs=cli]').hidden = !f.querySelector('[name=es_cliente]').checked; f.querySelector('[data-fs=prov]').hidden = !f.querySelector('[name=es_proveedor]').checked; };
  f.querySelectorAll('[name=es_cliente],[name=es_proveedor]').forEach(x => x.onchange = sync); sync();
  const psel = f.querySelector('[name=tipo_persona]');
  const verP = () => f.querySelectorAll('[data-p]').forEach(x => { x.hidden = x.dataset.p !== psel.value; });
  psel.onchange = verP; verP();
  const tsel = f.querySelector('[name=tipo_id]');
  const ver = ligarDv(f.querySelector('[name=numero]'), () => tsel.value === '31');
  tsel.onchange = () => { ver(); if (!t.id) { psel.value = tsel.value === '31' ? 'juridica' : 'natural'; verP(); } };
}
function vClientes(m) {
  let q = '';
  m.innerHTML = `<header class="vhead"><h2>Clientes</h2><div class="row"><button id="imp">Importar CSV</button><button class="primary" id="nuevo">Nuevo cliente</button></div></header>
    <div class="row filters"><input id="q" type="search" placeholder="Buscar por nombre o documento"></div><section class="panel" id="lst"></section>`;
  const cart = cartera(S.d.documentos, S.d.aplicaciones);
  const pintar = () => {
    const l = S.d.terceros.filter(t => t.es_cliente !== false).filter(t => !q || `${t.nombre} ${t.numero}`.toLowerCase().includes(q)).sort((a, b) => a.nombre.localeCompare(b.nombre));
    $('lst').innerHTML = l.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nombre</th><th>Documento</th><th>Ciudad</th><th class="r">Saldo</th><th></th></tr></thead><tbody>
      ${l.map(t => { const s = r2(cart.filter(c => c.factura.tercero_id === t.id).reduce((a, c) => a + c.saldo, 0)); return `<tr><td>${esc(t.nombre)}</td><td class="mono">${esc(docId(t))}</td><td>${esc(t.ciudad)}</td><td class="r mono">${s > 0.009 ? money(s) : ''}</td>
        <td class="r nowrap"><a class="btn ghost sm" href="#/nuevo/FV?tercero=${t.id}">Facturar</a><button class="ghost sm" data-ed="${t.id}">Editar</button></td></tr>`; }).join('')}</tbody></table></div>` : `<p class="muted">${q ? 'Ningún cliente coincide.' : 'Todavía no hay clientes.'}</p>`;
  };
  $('q').oninput = () => { q = $('q').value.trim().toLowerCase(); pintar(); };
  $('nuevo').onclick = () => formTercero();
  $('lst').onclick = ev => { const b = ev.target.closest('[data-ed]'); if (b) formTercero(terc(b.dataset.ed)); };
  $('imp').onclick = () => importarCSV('clientes');
  pintar();
}

/* ---------- Productos ---------- */
// Lista de cuentas auxiliares (8 dígitos) que empiezan como indica el patrón.
const selCuenta = (name, etiqueta, patron, valor, defecto) => `<div><label for="f_${name}">${etiqueta}</label><select id="f_${name}" name="${name}"><option value="">La de la empresa (${esc(defecto)})</option>${cuentasAux().filter(c => patron.test(c.codigo)).map(c => `<option value="${c.codigo}" ${c.codigo === a8(valor) ? 'selected' : ''}>${c.codigo} ${esc(c.nombre)}</option>`).join('')}</select></div>`;
function formProducto(p = {}) {
  dialogo(`<h2>${p.id ? 'Editar producto o servicio' : 'Nuevo producto o servicio'}</h2>
    <div class="grid2">${campo('codigo', 'Código', p.codigo, 'required maxlength="30" class="mono"')}<div><label for="f_unidad">Unidad de medida <a class="hint" href="#/unidades">Crear</a></label><select id="f_unidad" name="unidad">${optsUnidad(p.unidad || 'UND')}</select></div></div>
    ${campo('nombre', 'Nombre', p.nombre, 'required maxlength="200"')}
    <div class="grid2">${campoSel('tipo', 'Tipo', conInv() ? TIPOS_ITEM : [['producto', 'Producto'], ['servicio', 'Servicio']], p.tipo || 'producto')}${campo('precio', 'Precio de venta (sin IVA)', p.precio ?? '', 'type="number" min="0" step="0.01" class="mono"')}</div>
    <div class="grid2">${campoSel('iva_pct', 'Tarifa de IVA', tarifasIva(emp()?.contabilidad).map(t => [String(num(t.tarifa)), t.nombre]), String(num(p.iva_pct ?? 19)))}<div data-inv ${conInv() ? '' : 'hidden'}>${campoSel('bodega_id', 'Bodega donde entra al comprar', bodegas().map(b => [b.id, `${b.codigo} · ${b.nombre}`]), p.bodega_id || '')}</div></div>
    <h3>Contabilización</h3>
    <div class="grid2">${selCuenta('cuenta_ingreso', 'Cuenta en factura y nota débito', /^4[12]/, p.cuenta_ingreso, param().ingresos)}${selCuenta('cuenta_devolucion', 'Cuenta en nota crédito y devolución', /^4/, p.cuenta_devolucion, param().devoluciones)}</div>
    <div class="grid2" data-inv ${conInv() ? '' : 'hidden'}>${selCuenta('cuenta_costo', 'Cuenta de costo de ventas', /^6/, p.cuenta_costo, param().costo_ventas)}<div><label>Cuenta de inventario</label><p class="hint">La da la bodega (clase 14). Se configura en <a href="#/inventariocfg">Inventario</a>.</p></div></div>
    <div class="grid2" data-serv>${selCuenta('cuenta_servicio', 'Cuenta de costo o gasto (documentos soporte de Operación)', /^[567]/, p.tipo === 'servicio' ? p.cuenta_costo : '', 'la de Salidas en Operación')}<div></div></div>
    <p class="hint">Si las dejas en "La de la empresa", se usan las de "Cuentas de la contabilización automática" en el plan de cuentas. ${conInv() ? 'Los servicios no llevan inventario.' : 'Tu plan no incluye el control de inventario: los productos se venden y compran sin existencias ni costo de ventas automático.'}</p>
    ${ccCfg().activo ? `<h3>Centro de costo</h3><div id="pcc"></div><p class="hint">Opcional. Las líneas de este producto o servicio toman este centro (o el reparto por porcentajes) cuando no se escoge otro en el documento.</p>` : ''}
    ${p.id ? check('activo', 'Activo (aparece al facturar)', p.activo !== false) : ''}
    ${pie()}`, async fd => {
    const codigo = String(fd.get('codigo')).trim(), nombre = String(fd.get('nombre')).trim();
    if (!codigo || !nombre) throw new Error('Escribe el código y el nombre.');
    if (S.d.productos.some(x => x.id !== p.id && x.codigo.toLowerCase() === codigo.toLowerCase())) throw new Error('Ya existe un producto con ese código.');
    const tipo = fd.get('tipo') === 'servicio' ? 'servicio' : 'producto';
    const row = { empresa_id: S.eid, codigo, nombre, unidad: String(fd.get('unidad')).trim() || 'UND', precio: num(fd.get('precio')), iva_pct: num(fd.get('iva_pct')), cuenta_ingreso: fd.get('cuenta_ingreso') || '', cuenta_devolucion: fd.get('cuenta_devolucion') || '', activo: p.id ? fd.get('activo') === 'on' : true,
      tipo, cuenta_costo: tipo === 'producto' ? (conInv() ? fd.get('cuenta_costo') || '' : p.cuenta_costo || '') : fd.get('cuenta_servicio') || '', bodega_id: tipo === 'producto' ? (conInv() ? fd.get('bodega_id') || null : p.bodega_id || null) : null };
    if (getCC) { const d = getCC(), errs = erroresDist(d, ccCfg(), centros()); if (errs.length) throw new Error(errs.join(' ')); row.cc = d; }
    // Lo ya registrado no cambia: el costo de ventas usa la cuenta del producto, y las facturas viejas sin cuenta por línea también.
    if (p.id) {
      const conCosto = (p.cuenta_costo || '') !== row.cuenta_costo && movimientosInv(S.d).some(x => x.producto_id === p.id && ['venta', 'devolucion'].includes(x.origen));
      const sinCta = S.d.items.some(i => i.producto_id === p.id && !String(i.cuenta || '').trim());
      const cambia = conCosto || (sinCta && ((p.cuenta_ingreso || '') !== row.cuenta_ingreso || (p.cuenta_devolucion || '') !== row.cuenta_devolucion));
      if (cambia) throw new Error('Este producto ya tiene movimientos contabilizados con su cuenta actual. Para no cambiar lo registrado, la cuenta no se cambia aquí: usa Plan de cuentas › Trasladar movimientos, o crea un producto nuevo.');
    }
    try { await store.save('productos', p.id ? { ...row, id: p.id } : row); }
    catch (e) { throw /\bcc\b/.test(e.message) && /column|schema/i.test(e.message) ? new Error('Falta correr en Supabase el archivo supabase/035_centros_documentos.sql.') : /tipo|cuenta_costo|bodega_id/.test(e.message) && /column|schema/i.test(e.message) ? new Error('Falta correr en Supabase el archivo supabase/032_inventario.sql.') : e; }
    await cargarEmpresa(); toast('Guardado.'); route();
  });
  const verInv = () => { $('dlgForm').querySelectorAll('[data-inv]').forEach(x => x.hidden = !conInv() || $('f_tipo').value === 'servicio'); $('dlgForm').querySelectorAll('[data-serv]').forEach(x => x.hidden = $('f_tipo').value !== 'servicio'); };
  $('f_tipo').onchange = verInv; verInv();
  const getCC = $('pcc') ? editorDist($('pcc'), p.cc) : null;
}
function vProductos(m) {
  m.innerHTML = `<header class="vhead"><h2>Productos y servicios</h2><div class="row"><button id="imp">Importar CSV</button><button class="primary" id="nuevo">Nuevo</button></div></header>
    <section class="panel">${S.d.productos.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Código</th><th>Nombre</th><th>Tipo</th><th>Unidad</th><th class="r">Precio</th><th class="r">IVA</th><th></th></tr></thead><tbody>
    ${[...S.d.productos].sort((a, b) => a.codigo.localeCompare(b.codigo)).map(p => `<tr class="${p.activo === false ? 'muted' : ''}"><td class="mono">${esc(p.codigo)}</td><td>${esc(p.nombre)}${p.activo === false ? ' <span class="tag">Inactivo</span>' : ''}</td><td>${esInventariable(p) ? 'Producto' : '<span class="muted">Servicio</span>'}</td><td>${esc(p.unidad)}</td><td class="r mono">${money(p.precio)}</td><td class="r mono">${num(p.iva_pct)}%</td><td class="r"><button class="ghost sm" data-ed="${p.id}">Editar</button></td></tr>`).join('')}
    </tbody></table></div>` : '<p class="muted">Todavía no hay productos ni servicios.</p>'}</section>`;
  $('nuevo').onclick = () => formProducto();
  $('imp').onclick = () => importarCSV('productos');
  m.querySelectorAll('[data-ed]').forEach(b => b.onclick = () => formProducto(S.d.productos.find(p => p.id === b.dataset.ed)));
}

/* ---------- Importar CSV (Excel > Guardar como CSV) ---------- */
function parseCSV(txt) {
  txt = txt.replace(/^﻿/, '');
  const sep = (txt.split('\n')[0].match(/;/g) || []).length >= (txt.split('\n')[0].match(/,/g) || []).length ? ';' : ',';
  const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (q) { if (c === '"' && txt[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
    else if (c === '"') q = true; else if (c === sep) { row.push(cur); cur = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && txt[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; } else cur += c;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows.filter(r => r.some(v => v.trim()));
}
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
const COLS = {
  clientes: { nombre: ['nombre', 'razonsocial', 'nombrerazonsocial', 'cliente', 'tercero'], numero: ['nit', 'numero', 'identificacion', 'documento', 'cedula', 'numeroidentificacion'], tipo_id: ['tipo', 'tipodocumento', 'tipoidentificacion'], direccion: ['direccion'], ciudad: ['ciudad', 'municipio'], telefono: ['telefono', 'celular', 'telefono1'], correo: ['correo', 'email', 'correoelectronico', 'emailfacturacion'] },
  productos: { codigo: ['codigo', 'referencia', 'sku', 'item'], nombre: ['nombre', 'descripcion', 'producto', 'servicio'], precio: ['precio', 'preciodeventa', 'precioventa', 'valor', 'preciounitario', 'precio1'], iva_pct: ['iva', 'ivapct', 'impuesto', 'tarifaiva', 'porcentajeiva'], unidad: ['unidad', 'unidaddemedida', 'um'] },
};
function importarCSV(cual) {
  const ej = cual === 'clientes' ? 'Nombre;NIT;Dirección;Ciudad;Teléfono;Correo' : 'Código;Nombre;Precio;IVA;Unidad';
  const f = dialogo(`<h2>Importar ${cual}</h2><p>En Excel (o al exportar desde Alegra o World Office) guarda la hoja como <b>CSV</b>. La primera fila debe tener los títulos de las columnas, por ejemplo:</p>
    <pre class="mono">${ej}</pre><input type="file" name="archivo" accept=".csv,text/csv" required><div id="impPrev"></div>${pie('Importar')}`, async () => {
    const r = f._filas; if (!r?.length) throw new Error('Escoge un archivo con datos.');
    let ok = 0, err = [];
    for (const [i, x] of r.entries()) {
      try {
        if (cual === 'clientes') {
          let numero = String(x.numero || '').replace(/[.\s]/g, ''), dv = null, tipo = /cc|cedula|13/i.test(x.tipo_id || '') ? '13' : '31';
          if (tipo === '31') { const p = parseNit(numero); if (p.error) { if (/^\d{5,15}$/.test(numero.split('-')[0])) { tipo = '13'; numero = numero.split('-')[0]; } else throw new Error(p.error); } else { numero = p.nit; dv = p.dv; } }
          if (!x.nombre?.trim() || !numero) throw new Error('falta nombre o número');
          if (S.d.terceros.some(t => t.numero === numero)) throw new Error('ya existe');
          const g = await store.save('terceros', { empresa_id: S.eid, tipo_id: tipo, numero, dv, nombre: x.nombre.trim(), direccion: x.direccion || '', ciudad: x.ciudad || '', telefono: x.telefono || '', correo: x.correo || '', plazo_dias: 0, responsable_iva: false, retefuente_pct: 0, reteiva_pct: 0, reteica_milaje: 0 });
          S.d.terceros.push(g);
        } else {
          if (!x.codigo?.trim() || !x.nombre?.trim()) throw new Error('falta código o nombre');
          if (S.d.productos.some(p => p.codigo.toLowerCase() === x.codigo.trim().toLowerCase())) throw new Error('ya existe');
          const iva = num(String(x.iva_pct || '19').replace('%', ''));
          const g = await store.save('productos', { empresa_id: S.eid, codigo: x.codigo.trim(), nombre: x.nombre.trim(), precio: num(x.precio), iva_pct: [0, 5, 19].includes(iva) ? iva : iva < 1 ? r2(iva * 100) : 19, unidad: x.unidad || 'UND', activo: true });
          S.d.productos.push(g);
        }
        ok++;
      } catch (e) { err.push(`Fila ${i + 2}: ${e.message}`); }
    }
    await cargarEmpresa(); route();
    toast(`${ok} importados.${err.length ? ` ${err.length} con problemas: ${err.slice(0, 3).join('; ')}${err.length > 3 ? '…' : ''}` : ''}`, err.length > 0);
  });
  f.querySelector('[name=archivo]').onchange = async ev => {
    const file = ev.target.files[0]; if (!file) return;
    let txt = await file.text(); if (txt.includes(String.fromCharCode(0xfffd))) txt = new TextDecoder('windows-1252').decode(await file.arrayBuffer());
    const rows = parseCSV(txt); const head = rows[0].map(norm); const map = {};
    for (const [k, alias] of Object.entries(COLS[cual])) { const i = head.findIndex(h => alias.includes(h)); if (i >= 0) map[k] = i; }
    f._filas = rows.slice(1).map(r => Object.fromEntries(Object.entries(map).map(([k, i]) => [k, (r[i] || '').trim()])));
    const req = cual === 'clientes' ? ['nombre', 'numero'] : ['codigo', 'nombre'];
    const falta = req.filter(k => map[k] === undefined);
    $('impPrev').innerHTML = falta.length ? `<p class="err">No encontré la columna de ${falta.join(' y ')}. Revisa los títulos de la primera fila.</p>` : `<p class="hint">${f._filas.length} filas listas. Columnas reconocidas: ${Object.keys(map).join(', ')}.</p>`;
    if (falta.length) f._filas = null;
  };
}

/* ---------- Numeraciones ---------- */
function formNumeracion(n = {}) {
  const usada = n.id && S.d.documentos.some(d => d.numeracion_id === n.id);
  const f = dialogo(`<h2>${n.id ? 'Editar numeración' : 'Nueva numeración'}</h2>
    <div class="grid2">${campoSel('tipo', 'Documento', Object.entries(TIPOS).map(([k, v]) => [k, v.nombre]), n.tipo || 'FV')}${campo('prefijo', 'Prefijo', n.prefijo, 'maxlength="4" class="mono" pattern="[A-Za-z0-9]{0,4}" placeholder="FE"')}</div>
    <div id="wEl">${check('electronica', 'Factura electrónica (con resolución DIAN)', n.id ? !!n.electronica : n.electronica ?? true)}<p class="hint">Desmárcala para la numeración de facturas normales (no electrónicas), que se pueden editar o anular.</p></div>
    <div id="wRes" class="stack"><div class="grid2">${campo('resolucion', 'Número de resolución DIAN', n.resolucion, 'class="mono" inputmode="numeric"')}${campo('fecha_resolucion', 'Fecha de la resolución', n.fecha_resolucion, 'type="date"')}</div>
    <div class="grid2">${campo('vigencia_desde', 'Vigente desde', n.vigencia_desde, 'type="date"')}${campo('vigencia_hasta', 'Vigente hasta', n.vigencia_hasta, 'type="date"')}</div></div>
    <div class="grid3">${campo('desde', 'Desde', n.desde ?? 1, 'type="number" min="1" required class="mono"')}${campo('hasta', 'Hasta', n.hasta ?? '', 'type="number" min="1" required class="mono"')}${campo('siguiente', 'Siguiente número', n.siguiente ?? 1, 'type="number" min="1" required class="mono"')}</div>
    <p class="hint">Si ya venías facturando en otro programa, pon en "Siguiente número" el que sigue al último que emitiste.</p>
    ${check('activa', 'Activa (es la que se usa al emitir)', n.id ? n.activa : true)}
    ${usada ? '<p class="hint">Esta numeración ya tiene documentos: solo cambia el rango o la vigencia si la DIAN lo amplió.</p>' : ''}
    ${pie()}`, async fd => {
    const row = { empresa_id: S.eid, tipo: fd.get('tipo'), prefijo: String(fd.get('prefijo')).trim().toUpperCase(), resolucion: String(fd.get('resolucion') || '').trim(), fecha_resolucion: fd.get('fecha_resolucion') || null,
      vigencia_desde: fd.get('vigencia_desde') || null, vigencia_hasta: fd.get('vigencia_hasta') || null, desde: Math.round(num(fd.get('desde'))), hasta: Math.round(num(fd.get('hasta'))), siguiente: Math.round(num(fd.get('siguiente'))), activa: fd.get('activa') === 'on', electronica: fd.get('tipo') === 'FV' && fd.get('electronica') === 'on' };
    if (!/^[A-Z0-9]{0,4}$/.test(row.prefijo)) throw new Error('El prefijo lleva máximo 4 letras o números.');
    if (row.desde < 1 || row.hasta < row.desde) throw new Error('Revisa el rango: "Hasta" debe ser mayor o igual que "Desde".');
    if (row.siguiente < row.desde || row.siguiente > row.hasta + 1) throw new Error('El siguiente número debe estar dentro del rango.');
    if (row.electronica && !row.resolucion) throw new Error('Escribe el número de la resolución de facturación de la DIAN.');
    if (row.tipo === 'FV' && S.d.numeraciones.some(x => x.tipo === 'FV' && x.id !== n.id && !!x.electronica !== row.electronica && (x.prefijo || '') === row.prefijo)) throw new Error('Usa un prefijo distinto al de la otra clase de factura (electrónica o normal), para que los números no se crucen.');
    if (row.vigencia_desde && row.vigencia_hasta && row.vigencia_hasta < row.vigencia_desde) throw new Error('La vigencia termina antes de empezar.');
    if (n.id && n.siguiente > row.siguiente && usada) throw new Error(`El siguiente número no puede bajar de ${n.siguiente}: ya hay documentos emitidos.`);
    if (row.activa) for (const o of S.d.numeraciones.filter(x => x.tipo === row.tipo && !!x.electronica === row.electronica && x.activa && x.id !== n.id)) await store.save('numeraciones', { id: o.id, activa: false });
    await store.save('numeraciones', n.id ? { ...row, id: n.id } : row); await cargarEmpresa(); toast('Numeración guardada.'); route();
  }, { ancho: true });
  const t = f.querySelector('[name=tipo]'), el = f.querySelector('[name=electronica]');
  const sync = () => { $('wEl').hidden = t.value !== 'FV'; $('wRes').hidden = t.value !== 'FV' || !el.checked; }; t.onchange = sync; el.onchange = sync; sync();
  if (usada) el.disabled = true, f.insertAdjacentHTML('afterbegin', n.electronica ? '<input type="hidden" name="electronica" value="on">' : '');
  if (usada) t.disabled = true, f.querySelector('[name=prefijo]').readOnly = true;
  if (usada) f.insertAdjacentHTML('afterbegin', `<input type="hidden" name="tipo" value="${n.tipo}">`);
}
// Numeraciones de documentos electrónicos que no son de ventas (documento soporte, nota de ajuste, nómina): se guardan en
// contabilidad.num_dian. El prefijo escoge el rango de Factus al enviar; el número oficial lo asigna Factus.
const NUM_DIAN = [
  { k: 'DS', nombre: 'Documento soporte electrónico', resolucion: true, codigo: '24', re: d => (/soporte/i.test(d) && !/ajuste/i.test(d)) },
  { k: 'NA', nombre: 'Nota de ajuste al documento soporte', resolucion: false, codigo: '25', re: d => /ajuste/i.test(d) && /soporte/i.test(d) },
  { k: 'NIE', nombre: 'Nómina electrónica', resolucion: false, codigo: '26', re: d => /n[oó]mina/i.test(d) && !/ajuste/i.test(d) },
  { k: 'NIAE', nombre: 'Nota de ajuste de nómina', resolucion: false, codigo: '27', re: d => /n[oó]mina/i.test(d) && /ajuste/i.test(d) },
];
const numDian = k => emp()?.contabilidad?.num_dian?.[k] || {};
// Rangos de Factus de la última vez que se probó la conexión (Configuración › Facturación electrónica).
const rangosFactus = k => { const t = NUM_DIAN.find(x => x.k === k); return (emp()?.contabilidad?.fe_hab?.rangos || []).filter(r => String(r.documento) === t.codigo || t.re(String(r.documento))); };
function formNumDian(t) {
  const n = numDian(t.k), rs = rangosFactus(t.k);
  dialogo(`<h2>${t.nombre}</h2>
    <p class="hint">${t.resolucion ? 'Lleva resolución de numeración de la DIAN, igual que la factura electrónica. ' : 'No necesita resolución de la DIAN: basta el prefijo. '}El número oficial lo asigna Factus al validar; AGAsoft usa el rango de Factus que tenga este prefijo.</p>
    <div class="grid2">${campo('prefijo', 'Prefijo', n.prefijo || '', `class="mono" placeholder="${t.k === 'DS' ? 'DSE' : t.k === 'NA' ? 'NAE' : t.k === 'NIE' ? 'NE' : 'NAN'}" maxlength="4"`)}</div>
    ${t.resolucion ? `<div class="grid2">${campo('resolucion', 'Número de resolución DIAN', n.resolucion || '', 'class="mono" inputmode="numeric"')}${campo('vigencia_hasta', 'Vigente hasta', n.vigencia_hasta || '', 'type="date"')}</div>
      <div class="grid2">${campo('desde', 'Desde', n.desde || '', 'type="number" min="1" class="mono"')}${campo('hasta', 'Hasta', n.hasta || '', 'type="number" min="1" class="mono"')}</div>` : ''}
    ${rs.length ? `<p class="hint">En Factus hay: ${rs.map(r => `<b class="mono">${esc(r.prefijo || '(sin prefijo)')}</b> ${r.resolucion ? `· resolución ${esc(r.resolucion)}` : ''}${r.actual != null ? ` · va en ${esc(String(r.actual))}` : ''}`).join('; ')}.</p>` : `<p class="hint">Todavía no veo esta numeración en Factus.</p>`}
    ${store.mode === 'supabase' ? `<div>${check('crear', `Crearla en Factus con este prefijo${t.resolucion ? ' y esta resolución' : ''} si todavía no existe`, !rs.length)}</div>
      <div class="grid2">${campo('actual', 'Empieza en el número', 1, 'type="number" min="1" class="mono"')}</div><p class="hint">Si ya emitiste documentos de este tipo en otro programa, pon el número que sigue al último.</p>` : ''}
    ${pie()}`, async fd => {
    const row = { prefijo: String(fd.get('prefijo') || '').trim().toUpperCase() };
    if (!/^[A-Z0-9]{0,4}$/.test(row.prefijo)) throw new Error('El prefijo lleva máximo 4 letras o números (así lo pide Factus).');
    if (t.resolucion) Object.assign(row, { resolucion: String(fd.get('resolucion') || '').trim(), vigencia_hasta: fd.get('vigencia_hasta') || '', desde: Math.round(num(fd.get('desde'))) || '', hasta: Math.round(num(fd.get('hasta'))) || '' });
    if (row.desde && row.hasta && row.hasta < row.desde) throw new Error('Revisa el rango: "Hasta" debe ser mayor o igual que "Desde".');
    await guardarContab('num_dian', { ...(emp()?.contabilidad?.num_dian || {}), [t.k]: row });
    // Crear en Factus (si se marcó y no hay una con ese prefijo) y traer de nuevo sus numeraciones.
    if (fd.get('crear') === 'on' && !rs.some(r => (r.prefijo || '').toUpperCase() === row.prefijo)) {
      if (!row.prefijo) throw new Error('Escribe el prefijo para crearla en Factus.');
      if (t.resolucion && !row.resolucion) throw new Error('Escribe el número de resolución de la DIAN para crearla en Factus.');
      await store.fe('crear_rango', { empresa_id: S.eid, tipo: t.k, prefijo: row.prefijo, resolucion: row.resolucion || '', actual: num(fd.get('actual')) || 1 });
      try { await store.fe('probar', { empresa_id: S.eid }); } catch (_) {}
      await recargar(); toast('Numeración guardada y creada en Factus.'); route(); return;
    }
    toast('Numeración guardada.'); route();
  });
}
// Consecutivos internos: [nombre, tipo, documentos de ese tipo].
const CONSECUTIVOS = () => [
  ['Factura de proveedor', 'FC', compras().filter(c => c.tipo === 'FC')], ['Documento soporte (número interno)', 'DS', compras().filter(c => c.tipo === 'DS')],
  ['Nota de ajuste al documento soporte (número interno)', 'NA', compras().filter(c => c.tipo === 'NA')], ['Comprobante de egreso', 'CE', compras().filter(c => c.tipo === 'CE')],
  ['Liquidación de nómina', 'NE', nominas()], ...Object.entries(TIPOS_COMP).filter(([k]) => k !== 'CI').map(([k, v]) => [v.nombre, k, comps().filter(c => c.tipo === k)]),
  ...Object.entries(TIPOS_INV).map(([k, v]) => [v.nombre, k, invDocs().filter(x => x.tipo === k)]),
];
function formNumInterno([nombre, k, lista]) {
  const n = numInt(k), minimo = Math.max(0, ...lista.map(x => Number(x.numero) || 0)) + 1;
  dialogo(`<h2>${esc(nombre)}</h2><p class="hint">Documento interno: no va a la DIAN. El prefijo se muestra en pantalla y al imprimir (por ejemplo ${esc(n.prefijo || 'CE-')}${minimo}).</p>
    <div class="grid2">${campo('prefijo', 'Prefijo', n.prefijo || '', 'maxlength="8" class="mono" placeholder="Sin prefijo"')}${campo('siguiente', 'Siguiente número', sigInt(k, lista), `type="number" min="${minimo}" step="1" class="mono"`)}</div>
    ${lista.length ? `<p class="hint">Ya hay documentos hasta el ${minimo - 1}: el siguiente no puede ser menor que ${minimo}.</p>` : ''}${pie()}`, async fd => {
    const prefijo = String(fd.get('prefijo') || '').trim().toUpperCase(), siguiente = Math.round(num(fd.get('siguiente')));
    if (!/^[A-Z0-9-]{0,8}$/.test(prefijo)) throw new Error('El prefijo lleva máximo 8 letras, números o guiones.');
    if (!(siguiente >= minimo)) throw new Error(`El siguiente número debe ser ${minimo} o mayor.`);
    await guardarContab('num_internos', { ...(emp()?.contabilidad?.num_internos || {}), [k]: { prefijo, siguiente } }); toast('Consecutivo guardado.'); route();
  });
}
function vNumeraciones(m) {
  const l = [...S.d.numeraciones].sort((a, b) => Object.keys(TIPOS).indexOf(a.tipo) - Object.keys(TIPOS).indexOf(b.tipo) || (b.activa - a.activa));
  const fila = n => { const quedan = Number(n.hasta) - Number(n.siguiente) + 1; const vence = n.vigencia_hasta && n.vigencia_hasta < sumarDias(hoy(), 30); return `<tr class="${n.activa ? '' : 'muted'}"><td>${TIPOS[n.tipo].nombre}${n.tipo === 'FV' ? (n.electronica ? ' electrónica' : ' normal') : ''} ${!n.activa ? '<span class="tag">Inactiva</span>' : n.electronica && !feHabilitada() ? '<span class="tag warn" title="Falta superar el set de pruebas de la DIAN">Sin habilitar DIAN</span>' : '<span class="tag ok">Activa</span>'}</td><td class="mono">${esc(n.prefijo) || '—'}</td><td class="mono">${esc(n.resolucion) || '—'}</td>
      <td class="r mono">${n.desde} – ${Number(n.hasta) >= 999999999 ? 'sin límite' : n.hasta}</td><td class="r mono">${n.siguiente}${n.tipo === 'FV' && quedan <= 50 ? ` <span class="tag bad">quedan ${Math.max(0, quedan)}</span>` : ''}</td>
      <td>${n.vigencia_hasta ? `hasta ${fFecha(n.vigencia_hasta)}${vence ? ' <span class="tag bad">por vencer</span>' : ''}` : '—'}</td><td class="r"><button class="ghost sm" data-ed="${n.id}">Editar</button></td></tr>`; };
  const filaDian = t => { const n = numDian(t.k), rs = rangosFactus(t.k), r = rs.find(x => (x.prefijo || '').toUpperCase() === (n.prefijo || '').toUpperCase()) || (!n.prefijo ? rs[0] : null);
    return `<tr><td>${t.nombre} ${r ? '<span class="tag ok">En Factus</span>' : '<span class="tag warn" title="No aparece en Factus (prueba la conexión en Facturación electrónica)">Falta en Factus</span>'}</td><td class="mono">${esc(n.prefijo || r?.prefijo || '') || '—'}</td><td class="mono">${t.resolucion ? esc(n.resolucion || r?.resolucion || '') || '—' : '<span class="hint">No aplica</span>'}</td>
      <td class="r mono">${t.resolucion && (n.desde || r?.desde) ? `${n.desde || r.desde} – ${n.hasta || r?.hasta || ''}` : '—'}</td><td class="r mono">${r?.actual != null ? esc(String(r.actual)) : '<span class="hint">lo asigna Factus</span>'}</td>
      <td>${t.resolucion && (n.vigencia_hasta || r?.vence) ? `hasta ${fFecha(String(n.vigencia_hasta || r.vence).slice(0, 10))}` : '—'}</td><td class="r"><button class="ghost sm" data-dian="${t.k}">Editar</button></td></tr>`; };
  const tabla = (filas, vacio = '') => filas.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Documento</th><th>Prefijo</th><th>Resolución</th><th class="r">Rango</th><th class="r">Siguiente</th><th>Vigencia</th><th></th></tr></thead><tbody>${filas.join('')}</tbody></table></div>` : `<p class="muted">${vacio}</p>`;
  const conRes = l.filter(n => n.tipo === 'FV' && n.electronica), notasV = l.filter(n => ['NC', 'ND'].includes(n.tipo)), internas = l.filter(n => (n.tipo === 'FV' && !n.electronica) || n.tipo === 'RC');
  const consecutivos = CONSECUTIVOS();
  m.innerHTML = `<header class="vhead"><h2>Numeraciones</h2><button class="primary" id="nuevo">Nueva numeración</button></header>
    <p class="sub">Los documentos electrónicos usan la numeración que la DIAN autoriza y que Factus tiene asociada: el prefijo de aquí debe ser el mismo de Factus.</p>
    <section class="panel stack"><header class="vhead"><h3>Electrónicos con resolución DIAN</h3><span class="tag el">Resolución DIAN</span></header>
      <p class="hint">Necesitan resolución de numeración de la DIAN (prefijo, rango y vigencia). Se piden en el portal de la DIAN y Factus las asocia a tu cuenta.</p>
      ${tabla([...conRes.map(fila), filaDian(NUM_DIAN[0])])}</section>
    <section class="panel stack"><header class="vhead"><h3>Electrónicos sin resolución · solo prefijo</h3><span class="tag el">Electrónico</span></header>
      <p class="hint">Notas y nómina electrónica: la DIAN no pide resolución, basta el prefijo. El consecutivo oficial lo lleva Factus.</p>
      ${tabla([...notasV.map(fila), ...NUM_DIAN.slice(1).map(filaDian)])}</section>
    <section class="panel stack"><header class="vhead"><h3>Documentos internos</h3><button id="nuevaN">Nueva numeración de factura normal</button></header>
      <p class="hint">No van a la DIAN. A cada uno le puedes poner prefijo y el número con que sigue (por ejemplo, si vienes de otro programa).</p>
      ${tabla(internas.map(fila), 'No hay numeraciones de factura normal ni de recibos.')}
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Consecutivo interno</th><th>Tipo</th><th>Prefijo</th><th class="r">Siguiente</th><th></th></tr></thead><tbody>
        ${consecutivos.map(([n, k, l]) => `<tr><td>${esc(n)}</td><td class="mono">${k}</td><td class="mono">${esc(preInt(k)) || '—'}</td><td class="r mono">${sigInt(k, l)}</td><td class="r"><button class="ghost sm" data-int="${k}">Editar</button></td></tr>`).join('')}</tbody></table></div></section>`;
  m.querySelectorAll('[data-int]').forEach(b => b.onclick = () => formNumInterno(consecutivos.find(c => c[1] === b.dataset.int)));
  m.querySelectorAll('[data-dian]').forEach(b => b.onclick = () => formNumDian(NUM_DIAN.find(t => t.k === b.dataset.dian)));
  $('nuevo').onclick = () => formNumeracion();
  $('nuevaN').onclick = () => formNumeracion({ tipo: 'FV', prefijo: 'FN', electronica: false, hasta: 999999999 });
  m.querySelectorAll('[data-ed]').forEach(b => b.onclick = () => formNumeracion(S.d.numeraciones.find(n => n.id === b.dataset.ed)));
}

/* ---------- Usuarios (administrador) ---------- */
// Configuración › Usuarios: quién tiene acceso a esta empresa. El administrador de AGAsoft ve además todas las cuentas.
async function vUsuarios(m) {
  const e = emp(), adm = store.mode === 'supabase' && S.perfil?.es_admin;
  m.innerHTML = `<header class="vhead"><div><h2>Usuarios</h2><p class="sub">Personas que pueden entrar a ${esc(e?.nombre || 'esta empresa')}</p></div></header>
  ${store.mode === 'supabase' ? `<section class="panel stack"><header class="vhead"><h3>Personas con acceso</h3><button id="addM">Dar acceso</button></header>
    <p class="hint">Un <b>responsable</b> puede crear y emitir documentos. <b>Consulta</b> solo puede verlos.</p>
    <table class="tbl"><tbody>${S.d.miembros.map(x => `<tr><td>${esc(x.correo)}</td><td>${x.rol === 'consulta' ? 'Consulta' : 'Responsable'}</td><td class="r"><button class="ghost" data-delm="${x.id}">Quitar</button></td></tr>`).join('') || '<tr><td class="muted">Solo tú tienes acceso.</td></tr>'}</tbody></table></section>` : '<section class="panel"><p class="muted">En el modo de demostración no hay usuarios. Al entrar con tu cuenta puedes dar acceso a tu equipo.</p></section>'}
  ${adm ? '<section class="panel stack"><header class="vhead"><h3>Todas las cuentas de AGAsoft</h3><a class="btn primary" href="/admin">Abrir panel de planes y uso</a></header><p class="hint">Solo lo ve el administrador. Los planes, los límites y el uso se manejan en /admin.</p><div id="lst"><p class="muted">Cargando…</p></div></section>' : ''}`;
  if ($('addM')) $('addM').onclick = () => dialogo(`<h2>Dar acceso</h2>${campo('correo', 'Correo de la persona', '', 'type="email" required')}
    ${campoSel('rol', 'Permiso', [['responsable', 'Responsable: crea y emite documentos'], ...(tieneModulo(S.plan, 'consulta') ? [['consulta', 'Consulta: solo ve']] : [])], 'responsable')}
    ${tieneModulo(S.plan, 'consulta') ? '' : '<p class="hint">Los usuarios de solo consulta están desde el plan Pyme.</p>'}
    <p class="hint">La persona debe tener cuenta aprobada en AGAsoft con ese mismo correo.</p>${pie('Dar acceso')}`, async fd => {
    await store.save('miembros', { empresa_id: e.id, correo: fd.get('correo').trim().toLowerCase(), rol: fd.get('rol') }); await cargarEmpresa(); route();
  });
  m.querySelectorAll('[data-delm]').forEach(b => b.onclick = async () => { try { await store.remove('miembros', b.dataset.delm); await cargarEmpresa(); route(); } catch (er) { fail(er); } });
  if (!adm) return;
  try {
    const l = await store.listPerfiles();
    $('lst').innerHTML = `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nombre</th><th>Correo</th><th>Estado</th><th></th></tr></thead><tbody>
      ${l.map(p => `<tr><td>${esc(p.nombre)}${p.es_admin ? ' <span class="tag">Admin</span>' : ''}</td><td>${esc(p.correo)}</td><td>${p.aprobado ? '<span class="tag ok">Aprobado</span>' : '<span class="tag bad">Pendiente</span>'}</td>
      <td class="r">${p.id === S.user.id ? '' : `<button class="sm ${p.aprobado ? 'ghost' : 'primary'}" data-ap="${p.id}" data-v="${!p.aprobado}">${p.aprobado ? 'Quitar acceso' : 'Aprobar'}</button>`}</td></tr>`).join('')}</tbody></table></div>`;
    $('lst').onclick = async ev => { const b = ev.target.closest('[data-ap]'); if (!b) return; try { await store.setPerfil(b.dataset.ap, { aprobado: b.dataset.v === 'true' }); vUsuarios(m); } catch (e) { fail(e); } };
  } catch (e) { $('lst').innerHTML = `<p class="err">${esc(e.message)}</p>`; }
}

/* ---------- Contabilidad ---------- */
const param = () => parametrosDe(emp()?.contabilidad);
const esCredFP = () => !!fVenta().find(f => f.id === $('fp')?.value)?.credito;
const fVenta = () => formasPago(emp()?.contabilidad, param(), 'venta');
const fCompra = () => formasPago(emp()?.contabilidad, param(), 'compra');
const nomForma = (formas, credito, cuenta) => { if (credito) return formas.find(f => f.credito)?.nombre || 'Crédito'; if (!cuenta) return 'Contado (a clientes)'; const f = formas.find(x => !x.credito && x.cuenta === cuenta); return f ? f.nombre : `Contado · ${cuenta} ${nomCta(cuenta)}`; };
// Opciones de las formas de pago de contado (recibos y egresos); conserva la cuenta guardada aunque ya no esté en la lista.
const optsContado = (formas, cuenta) => { const fs = formas.filter(f => !f.credito); const sel = fs.find(f => f.cuenta === cuenta) || (cuenta ? null : fs[0]);
  return (cuenta && !sel ? `<option value="${esc(cuenta)}" selected>${esc(cuenta)} ${esc(nomCta(cuenta))}</option>` : '') + fs.map(f => `<option value="${esc(f.cuenta)}" ${f === sel ? 'selected' : ''}>${esc(f.nombre)} · ${esc(f.cuenta)}</option>`).join(''); };
const ctxContable = () => ({ items: S.d.items, aplicaciones: S.d.aplicaciones, productos: S.d.productos, param: param(), docs: S.d.documentos, tarifas: tarifasIva(emp()?.contabilidad) });
const movs = () => movimientos({ ...S.d, contab: emp()?.contabilidad, param: param(), tarifas: tarifasIva(emp()?.contabilidad), metodoInv: cfgInventario(emp()?.contabilidad).metodo, cc: ccCfg(), inventario: conInv() });
// ¿El plan incluye el control de inventario? Sin él quedan Productos y servicios y Unidades, sin existencias ni costo.
const conInv = () => tieneModulo(S.plan, 'inventario');
const idxCuentas = () => Object.fromEntries(S.d.cuentas.map(c => [c.codigo, c]));
const nomCta = cod => idxCuentas()[cod]?.nombre || '(no está en el plan)';
// Hasta el fin del mes en curso: la nómina y los cierres se contabilizan con fecha del último día del mes.
const finMes = f => { const d = new Date(f.slice(0, 7) + '-01T12:00:00'); d.setMonth(d.getMonth() + 1); d.setDate(0); return d.toISOString().slice(0, 10); };
const F = { desde: hoy().slice(0, 4) + '-01-01', hasta: finMes(hoy()) };
const linkDoc = m => m.origen === 'nomina' ? `<a class="mono" href="#/nominadoc/${m.doc_id}">${esc(m.ref)}</a>` : m.origen === 'compra' ? `<a class="mono" href="#/compra/${m.doc_id}">${esc(TIPOS_COMPRA[m.tipo].corto)} ${esc(m.ref.replace(/^\w+ /, ''))}</a>` : m.origen === 'comp' ? `<a class="mono" href="#/comp/${m.doc_id}">${esc(TIPOS_COMP[m.tipo].corto)} ${esc(m.ref.replace(/^\w+ /, ''))}</a>` : `<a class="mono" href="#/doc/${m.doc_id}">${esc(TIPOS[m.tipo].corto)} ${esc(m.ref)}</a>`;
const valor = v => v ? money(v) : '';
function tablaAsiento(ms, nuevas = {}) {
  ms = aplicarCC(ms, ccCfg()); // vista previa: reparte por centros de costo como al guardar
  if (!ms.length) return '<p class="muted">Este documento no genera movimientos.</p>';
  const d = ms.reduce((s, m) => s + m.debito, 0), c = ms.reduce((s, m) => s + m.credito, 0);
  return `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Cuenta</th><th>Nombre</th><th>Tercero</th><th>Detalle</th><th class="r">Débito</th><th class="r">Crédito</th></tr></thead><tbody>
    ${ms.map(m => `<tr><td class="mono"><a href="#/auxiliar?cuenta=${m.cuenta}">${m.cuenta}</a></td><td>${esc(nuevas[m.cuenta] && !idxCuentas()[m.cuenta] ? `${nuevas[m.cuenta]} (se crea al guardar)` : nomCta(m.cuenta))}</td><td>${esc(m.tercero_id ? terc(m.tercero_id)?.nombre : '')}</td><td>${esc(m.detalle)}${ccTxt(m) ? `<br><small class="muted">${esc(ccTxt(m))}</small>` : ''}</td><td class="r mono">${valor(m.debito)}</td><td class="r mono">${valor(m.credito)}</td></tr>`).join('')}
    <tr class="strong"><td colspan="4">Sumas iguales</td><td class="r mono">${money(d)}</td><td class="r mono">${money(c)}</td></tr></tbody></table></div>`;
}
function filtroFechas(id, conDesde, onChange) {
  setTimeout(() => {
    const box = $(id); if (!box) return;
    box.querySelectorAll('input[type=date]').forEach(i => i.onchange = () => { F[i.name] = i.value; onChange(); });
    box.querySelectorAll('[data-per]').forEach(b => b.onclick = () => {
      const h = hoy(), y = h.slice(0, 4), mth = h.slice(0, 7);
      const per = { mes: [mth + '-01', finMes(h)], ano: [y + '-01-01', y + '-12-31'], anterior: [(y - 1) + '-01-01', (y - 1) + '-12-31'] }[b.dataset.per];
      [F.desde, F.hasta] = per; box.querySelector('[name=desde]') && (box.querySelector('[name=desde]').value = F.desde); box.querySelector('[name=hasta]').value = F.hasta; onChange();
    });
  });
  return `<div class="row filters" id="${id}">${conDesde ? `<div><label for="${id}d">Desde</label><input id="${id}d" type="date" name="desde" value="${F.desde}"></div>` : ''}
    <div><label for="${id}h">${conDesde ? 'Hasta' : 'Fecha de corte'}</label><input id="${id}h" type="date" name="hasta" value="${F.hasta}"></div>
    <div class="row per">${conDesde ? '<button type="button" class="sm" data-per="mes">Este mes</button>' : ''}<button type="button" class="sm" data-per="ano">Este año</button><button type="button" class="sm" data-per="anterior">Año anterior</button></div></div>`;
}
const cabInforme = (titulo, sub) => `<header class="rep-head inf-head"><div><h2>${esc(emp().nombre)}</h2><p>NIT ${fmtNit(emp().nit)}-${emp().dv}</p></div><div class="rep-num"><span>${esc(titulo.toUpperCase())}</span><b class="inf-per">${sub}</b></div></header>`;

// Padre de una cuenta: los niveles son clase (1), grupo (2), cuenta (4), subcuenta (6) y auxiliar (8).
const padreDe = cod => cod.length <= 1 ? '' : cod.length === 2 ? cod[0] : cod.slice(0, cod.length - 2);
let pucAbiertas = null;
function vPuc(m) {
  let q = '', soloMov = false;
  const P = param();
  if (!pucAbiertas) { try { pucAbiertas = new Set(JSON.parse(localStorage.getItem('agasoft-puc') || '[]')); } catch (_) { pucAbiertas = new Set(); } }
  const recordar = () => { try { localStorage.setItem('agasoft-puc', JSON.stringify([...pucAbiertas])); } catch (_) {} };
  m.innerHTML = `<header class="vhead"><div><h2>Plan de cuentas PUC y NIIF</h2><p class="sub">PUC para comerciantes (Decreto 2650 de 1993), por niveles: clase, grupo (2 dígitos), cuenta (4), subcuenta (6) y auxiliar (8). Solo las auxiliares de 8 dígitos reciben movimientos.</p></div><button class="primary" id="nueva">Nueva cuenta</button></header>
  <details class="panel"><summary><b>Cuentas de la contabilización automática</b> <span class="muted">· a dónde van facturas, notas y recibos</span></summary>
    <form id="parF" class="grid2 par">${Object.entries(PARAMETROS).map(([k, [, label]]) => `<div><label for="par_${k}">${label}</label><input id="par_${k}" name="${k}" list="ctasAux" class="mono" autocomplete="off" value="${esc(P[k])}"><p class="hint" data-n="${k}">${esc(nomCta(P[k]))}</p></div>`).join('')}
      <div class="row end span-all"><button class="primary">Guardar cuentas</button></div></form>
    <datalist id="ctasAux">${optsLista(cuentasAux())}</datalist></details>
  <div class="row filters"><input id="q" type="search" placeholder="Buscar por código o nombre"><label class="check"><input type="checkbox" id="sm"> Solo cuentas con movimiento</label>
    <span class="spacer"></span><button class="sm" id="tras">Trasladar movimientos</button><button class="sm" id="expT">Abrir todo</button><button class="sm" id="conT">Cerrar todo</button></div>
  <section class="panel" id="lst"></section>`;
  const conMov = new Set(movs().flatMap(x => [1, 2, 4, 6, 8].map(n => x.cuenta.slice(0, n))));
  const pintar = () => {
    const idx = idxCuentas();
    const todas = [...S.d.cuentas].sort((a, b) => a.codigo.localeCompare(b.codigo));
    const conHijas = new Set(todas.map(c => padreDe(c.codigo)).filter(Boolean));
    const filtrando = !!q || soloMov;
    // Sin filtro: árbol desplegable (cada cuenta se ve si todas sus cuentas padre están abiertas). Con filtro: lista plana.
    const visible = c => { for (let p = padreDe(c.codigo); p; p = padreDe(p)) if (idx[p] && !pucAbiertas.has(p)) return false; return true; };
    const l = todas.filter(c => filtrando ? (!q || c.codigo.startsWith(q) || c.nombre.toLowerCase().includes(q)) && (!soloMov || conMov.has(c.codigo)) : visible(c));
    $('lst').innerHTML = `<div class="tbl-wrap"><table class="tbl puc"><thead><tr><th>Código</th><th>Nombre</th><th>Nivel</th><th>Nat.</th><th>Rubro NIIF</th><th></th></tr></thead><tbody>
      ${l.slice(0, 800).map(c => { const r = rubroDe(c.codigo, idx); const propio = !!c.niif_rubro; const hijas = conHijas.has(c.codigo); const ab = pucAbiertas.has(c.codigo);
        return `<tr class="lv${c.codigo.length} ${hijas && !filtrando ? 'click' : ''}" ${hijas && !filtrando ? `data-tg="${c.codigo}"` : ''}>
        <td class="mono nowrap">${!filtrando ? `<span class="tg" aria-hidden="true">${hijas ? (ab ? '▾' : '▸') : ''}</span>` : ''}${c.codigo}</td><td>${esc(c.nombre)}${c.activa === false ? ' <span class="tag">Inactiva</span>' : ''}${c.codigo.length === 8 && manejaCartera(c.codigo, idx) ? ' <span class="tag ok" title="Maneja cartera por documento cruce">Cartera</span>' : ''}</td><td class="muted">${nivelDe(c.codigo)}</td><td>${c.naturaleza === 'D' ? 'Débito' : 'Crédito'}</td>
        <td class="${propio ? '' : 'muted'}">${r ? esc(RUBRO[r]?.nombre) : '—'}${r && RUBRO[r]?.estado !== '—' ? ` <span class="tag">${RUBRO[r].estado}</span>` : ''}</td>
        <td class="r nowrap">${conMov.has(c.codigo) ? `<a class="btn ghost sm" href="#/auxiliar?cuenta=${c.codigo}">Auxiliar</a>` : ''}${c.codigo.length < 8 ? `<button class="ghost sm" data-sub="${c.codigo}" title="Crear una cuenta dentro de ${c.codigo}">+ Crear</button>` : ''}<button class="ghost sm" data-ed="${c.id}">Editar</button></td></tr>`; }).join('')}
      </tbody></table></div>${l.length > 800 ? '<p class="hint">Se muestran las primeras 800 cuentas. Usa el buscador.</p>' : ''}`;
  };
  $('q').oninput = () => { q = $('q').value.trim().toLowerCase(); pintar(); };
  $('sm').onchange = () => { soloMov = $('sm').checked; pintar(); };
  $('expT').onclick = () => { pucAbiertas = new Set(S.d.cuentas.filter(c => c.codigo.length < 8).map(c => c.codigo)); recordar(); pintar(); };
  $('conT').onclick = () => { pucAbiertas = new Set(); recordar(); pintar(); };
  $('lst').onclick = ev => {
    const b = ev.target.closest('[data-ed]'); if (b) return formCuenta(S.d.cuentas.find(c => c.id === b.dataset.ed));
    const sub = ev.target.closest('[data-sub]'); if (sub) return formCuenta({}, sub.dataset.sub);
    const tr = ev.target.closest('[data-tg]'); if (!tr || ev.target.closest('a,button')) return;
    const cod = tr.dataset.tg; if (pucAbiertas.has(cod)) pucAbiertas.delete(cod); else pucAbiertas.add(cod); recordar(); pintar();
  };
  $('nueva').onclick = () => formCuenta();
  $('tras').onclick = () => formTraslado();
  $('parF').oninput = ev => { const k = ev.target.name; const h = m.querySelector(`[data-n="${k}"]`); if (h) h.textContent = nomCta(ev.target.value.trim()); };
  $('parF').onsubmit = async ev => {
    ev.preventDefault();
    const fd = new FormData($('parF')); const idx = idxCuentas(); const nuevo = {};
    for (const k of Object.keys(PARAMETROS)) { const v = String(fd.get(k)).trim(); if (!esAuxiliar(v)) return toast(`La cuenta ${v} no es auxiliar: usa una cuenta de 8 dígitos.`, true); if (!idx[v]) return toast(`La cuenta ${v} no existe en el plan. Créala primero.`, true); if (inactiva(v, idx) && v !== P[k]) return toast(`La cuenta ${v} está inactiva.`, true); nuevo[k] = v; }
    const antes = emp()?.contabilidad || {};
    try { await store.save('empresas', { id: S.eid, contabilidad: conVersion(antes, { ...antes, ...nuevo }) }); await recargar(); toast('Cuentas guardadas. Se usan en los documentos nuevos; lo ya registrado no cambia.'); } catch (e) { fail(e); }
  };
  pintar();
}
/* ---------- Formas de pago (ventas y compras) ---------- */
// Inventario: bodegas de la empresa (si no hay, la principal sin crear) y la que se crea al primer uso.
const bodegas = () => bodegasDe(S.d?.bodegas, emp()?.contabilidad);
const bodegaDe = id => bodegas().find(b => b.id === (id || '')) || bodegas()[0];
async function asegurarBodega() {
  if ((S.d.bodegas || []).length) return null;
  const b = bodegas()[0];
  try { const g = await store.save('bodegas', { empresa_id: S.eid, codigo: b.codigo, nombre: b.nombre, cuenta: b.cuenta, activa: true }); await cargarEmpresa(); return g; }
  catch (e) { throw /bodegas/.test(e.message) && /exist|schema|relation/i.test(e.message) ? new Error('Falta correr en Supabase el archivo supabase/032_inventario.sql.') : e; }
}
function vInventarioCfg(m) {
  const e = emp(), I = cfgInventario(e.contabilidad), reales = S.d.bodegas || [];
  const usada = id => compras().some(c => (c.lineas || []).some(l => l.bodega_id === id)) || S.d.productos.some(p => p.bodega_id === id);
  m.innerHTML = `<header class="vhead"><div><h2>Bodegas y método de costeo</h2><p class="sub">Método de costeo y bodegas. Los productos son inventariables; los servicios no.</p></div></header>
  <section class="panel stack"><h3>Método de costeo</h3>
    <div class="grid2">${campoSel('inv_metodo', 'Método', METODOS, I.metodo)}${campoSel('inv_neg', 'Vender sin existencias', [['avisar', 'Avisar y dejar facturar'], ['bloquear', 'No dejar facturar']], I.negativo)}</div>
    <p class="hint"><b>Promedio ponderado:</b> cada compra recalcula el costo unitario y las salidas usan ese promedio (el más usado en Colombia). <b>PEPS:</b> las salidas consumen primero las compras más antiguas. UEPS no se ofrece porque las NIIF no lo permiten. El costo es uno por producto para todas las bodegas.</p>
  </section>
  <section class="panel stack"><header class="vhead"><h3>Bodegas</h3><button class="primary" id="nuevaB">Nueva bodega</button></header>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Código</th><th>Nombre</th><th>Cuenta de inventario</th><th></th></tr></thead><tbody>
    ${(reales.length ? [...reales].sort((a, b) => String(a.codigo).localeCompare(String(b.codigo))) : bodegas()).map(b => `<tr class="${b.activa === false ? 'muted' : ''}"><td class="mono">${esc(b.codigo)}</td><td>${esc(b.nombre)}${b.activa === false ? ' <span class="tag">Inactiva</span>' : ''}${b.vende === false ? ' <span class="tag">Solo almacena</span>' : ''}${b.id ? '' : ' <span class="tag">Se crea al primer uso</span>'}</td><td class="mono">${esc(b.cuenta)} <span class="muted">${esc(nomCta(b.cuenta))}</span></td><td class="r"><button class="sm ghost" data-eb="${b.id || '__principal'}">Editar</button></td></tr>`).join('')}
    </tbody></table></div>
    <p class="hint">Cada bodega lleva una cuenta auxiliar de la clase 14. Las bodegas solo trasladan cantidades: un traslado entre bodegas con cuentas distintas se contabiliza entre esas cuentas 14; si comparten la cuenta, no hay asiento.</p>
  </section>`;
  const guardarCfg = async () => {
    const met = cfgInventario(e.contabilidad).metodo;
    if ($('f_inv_metodo').value !== met && movimientosInv(S.d).length) { $('f_inv_metodo').value = met; return fail(new Error('Ya hay movimientos de inventario: cambiar el método de costeo cambiaría el costo ya registrado. Se conserva el método actual.')); }
    try { await guardarContab('inventario', { ...(e.contabilidad?.inventario || {}), metodo: $('f_inv_metodo').value, negativo: $('f_inv_neg').value }); toast('Inventario guardado.'); } catch (er) { fail(er); } };
  $('f_inv_metodo').onchange = guardarCfg; $('f_inv_neg').onchange = guardarCfg;
  // La bodega principal que aún no existe (se crea al primer uso) también se edita: al guardar se crea con la cuenta escogida.
  const formB = (b = {}, principal = false) => dialogo(`<h2>${b.id || principal ? 'Editar bodega' : 'Nueva bodega'}</h2>
    <div class="grid2">${campo('codigo', 'Código', b.codigo || String(reales.length + (reales.length ? 1 : 2)).padStart(2, '0'), 'required maxlength="10" class="mono"')}${campo('nombre', 'Nombre', b.nombre, 'required maxlength="80"')}</div>
    <div><label for="f_cuenta">Cuenta de inventario (clase 14)</label><select id="f_cuenta" name="cuenta" class="mono" required>${(() => { const sel = b.cuenta || param().inventario, l = cuentasAux().filter(c => /^14/.test(c.codigo)); return (l.some(c => c.codigo === sel) ? '' : `<option value="${esc(sel)}" selected>${esc(sel)}</option>`) + l.map(c => `<option value="${c.codigo}" ${c.codigo === sel ? 'selected' : ''}>${c.codigo} ${esc(c.nombre)}</option>`).join(''); })()}</select>
      <p class="hint">Si necesitas una cuenta nueva (por ejemplo 14350502 Mercancías bodega norte), créala primero en el plan de cuentas.</p></div>
    ${check('vende', 'Se vende desde esta bodega (aparece en las facturas)', b.vende !== false)}
    <p class="hint">Desmárcala si la bodega solo almacena: para vender esa mercancía primero se traslada a una bodega que vende.</p>
    ${b.id ? check('activa', 'Activa', b.activa !== false) : ''}${pie()}`, async fd => {
    const row = { empresa_id: S.eid, codigo: String(fd.get('codigo')).trim(), nombre: String(fd.get('nombre')).trim(), cuenta: String(fd.get('cuenta')).trim().split(' ')[0], activa: b.id ? fd.get('activa') === 'on' : true, vende: fd.get('vende') === 'on' };
    if ((!row.vende || !row.activa) && !bodegas().some(x => x.id !== (b.id || '') && x.activa !== false && bodegaVende(x))) throw new Error('Debe quedar al menos una bodega activa que venda. Crea otra bodega que venda antes de desmarcar esta.');
    const errs = erroresBodega({ ...row, id: b.id }, reales, S.d.cuentas); if (errs.length) throw new Error(errs.join(' '));
    // Cambiar la cuenta de una bodega con movimientos cambiaría el costo ya registrado: se usa Trasladar movimientos.
    if (b.id && b.cuenta !== row.cuenta && (usada(b.id) || movimientosInv(S.d).some(x => (x.bodega_id || '') === b.id || x.bodega_par === b.id))) throw new Error(`La bodega ya tiene movimientos con la cuenta ${b.cuenta}. Para no cambiar lo registrado, la cuenta no se cambia aquí: usa Plan de cuentas › Trasladar movimientos (pasa todo de ${b.cuenta} a la cuenta nueva y actualiza la bodega).`);
    try { await store.save('bodegas', b.id ? { ...row, id: b.id } : row); } catch (er) { throw /vende/.test(er.message) ? new Error('Falta correr en Supabase el archivo supabase/036_bodega_ventas.sql.') : /bodegas/.test(er.message) && /exist|schema|relation/i.test(er.message) ? new Error('Falta correr en Supabase el archivo supabase/032_inventario.sql.') : er; }
    await cargarEmpresa(); toast('Bodega guardada.'); route();
  });
  $('nuevaB').onclick = async () => { try { if (!reales.length) await asegurarBodega(); formB(); } catch (er) { fail(er); } };
  m.querySelectorAll('[data-eb]').forEach(x => x.onclick = () => x.dataset.eb === '__principal' ? formB({ ...bodegas()[0], id: undefined }, true) : formB(reales.find(b => b.id === x.dataset.eb)));
}
/* ---------- Inventario: existencias y ajustes ---------- */
const invDocs = () => S.d?.inventario_docs || [];
const invDocById = id => invDocs().find(x => x.id === id);
// Movimientos costeados de toda la empresa (opcional: con un documento de inventario en borrador en lugar del guardado).
function invCosteado(borrador) {
  const docs = borrador ? invDocs().filter(x => x.id !== borrador.id).concat([borrador]) : invDocs();
  return costear(movimientosInv({ ...S.d, inventario_docs: docs }), cfgInventario(emp()?.contabilidad).metodo);
}
const nomInv = a => `${TIPOS_INV[a.tipo]?.nombre || a.tipo} ${preInt(a.tipo)}${a.numero}`;
// Consecutivos internos: cada empresa puede ponerles prefijo (solo se muestra) y el número con que empiezan.
const numInt = k => emp()?.contabilidad?.num_internos?.[k] || {};
const preInt = k => numInt(k).prefijo || '';
const sigInt = (k, lista) => Math.max(Math.max(0, ...lista.map(x => Number(x.numero) || 0)) + 1, Math.round(num(numInt(k).siguiente)) || 1);
const numNE = n => preInt('NE') ? `${preInt('NE')}${n}` : `NE ${n}`;
const siguienteInv = tipo => sigInt(tipo, invDocs().filter(x => x.tipo === tipo));
const faltaSqlInv = e => /inventario_docs/.test(e.message) && /exist|schema|relation/i.test(e.message) ? new Error('Falta correr en Supabase el archivo supabase/033_inventario_docs.sql.') : e;

function vExistencias(m) {
  const st = S.invHasta || (S.invHasta = hoy());
  const ms = invCosteado(), bs = bodegas(), ex = existencias(ms, st, bs[0].id), prods = S.d.productos.filter(esInventariable);
  const porP = Object.fromEntries(ex.map(e => [e.producto_id, e]));
  const filas = prods.map(p => ({ p, e: porP[p.id] || { cantidad: 0, valor: 0, promedio: 0, bodegas: {} } })).filter(x => x.e.cantidad || x.e.valor || porP[x.p.id]).sort((a, b) => a.p.codigo.localeCompare(b.p.codigo));
  const total = r2(filas.reduce((s2, x) => s2 + x.e.valor, 0));
  // Cuadre: saldo contable de las cuentas 14 que usan las bodegas.
  const ctas = [...new Set(bs.map(b => b.cuenta))];
  const saldo14 = r2(movs().filter(x => x.fecha <= st && ctas.includes(x.cuenta)).reduce((s2, x) => s2 + x.debito - x.credito, 0));
  const dif = r2(saldo14 - total), varias = bs.length > 1;
  m.innerHTML = `<header class="vhead"><div><h2>Existencias</h2><p class="sub">Cantidades y valor del inventario a una fecha, costeado por ${esc(METODOS.find(x => x[0] === cfgInventario(emp()?.contabilidad).metodo)[1].toLowerCase())}.</p></div>
    <div class="row"><a class="btn" href="#/ajusteinvnuevo">Nuevo ajuste</a><button id="imp" class="primary">Imprimir</button></div></header>
  <div class="row filters"><div><label for="exH">Hasta</label><input id="exH" type="date" value="${st}"></div></div>
  <section class="kpis"><div class="kpi"><span>Valor del inventario</span><b class="mono">${money(total)}</b></div><div class="kpi"><span>Saldo contable cuentas ${ctas.join(', ')}</span><b class="mono">${money(saldo14)}</b></div>
    <div class="kpi ${Math.abs(dif) > 1 ? 'warn' : ''}"><span>Diferencia</span><b class="mono">${money(dif)}</b><small class="muted">${Math.abs(dif) > 1 ? 'Hay movimientos manuales en la 14 o inventario sin cantidades' : 'Cuadra con la contabilidad'}</small></div></section>
  <section class="panel">${filas.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Código</th><th>Producto</th><th>Unidad</th>${varias ? bs.map(b => `<th class="r">${esc(b.nombre)}</th>`).join('') : ''}<th class="r">Cantidad</th><th class="r">Costo promedio</th><th class="r">Valor</th></tr></thead><tbody>
    ${filas.map(({ p, e }) => `<tr class="click" data-go="#/kardex?producto=${p.id}" title="Ver kardex"><td class="mono">${esc(p.codigo)}</td><td>${esc(p.nombre)}</td><td>${esc(p.unidad)}</td>${varias ? bs.map(b => `<td class="r mono">${cantTxt(e.bodegas[b.id] || 0, fmtEmp())}</td>`).join('') : ''}<td class="r mono ${e.cantidad < 0 ? 'neg' : ''}">${cantTxt(e.cantidad, fmtEmp())}${e.cantidad < 0 ? ' <span class="tag bad">Negativo</span>' : ''}</td><td class="r mono">${money(e.promedio)}</td><td class="r mono">${money(e.valor)}</td></tr>`).join('')}
    </tbody><tfoot><tr><td colspan="${3 + (varias ? bs.length : 0) + 2}"><b>Total</b></td><td class="r mono"><b>${money(total)}</b></td></tr></tfoot></table></div>`
    : '<p class="muted">Todavía no hay movimientos de inventario. Registra el inventario inicial con un <a href="#/ajusteinvnuevo">ajuste</a> o compra productos en una factura de proveedor.</p>'}</section>
  <p class="hint">Entradas: compras por producto, ajustes y notas crédito de devolución. Salidas: facturas de venta y ajustes. Las facturas de venta toman la bodega del producto.</p>`;
  $('exH').onchange = () => { S.invHasta = $('exH').value || hoy(); vExistencias(m); };
  $('imp').onclick = () => window.print();
}

function vAjustesInv(m) {
  const l = [...invDocs()].filter(x => x.tipo === 'AI').sort((a, b) => b.fecha.localeCompare(a.fecha) || b.numero - a.numero);
  const ms = invCosteado(), val = id => r2(ms.filter(x => x.doc_id === id).reduce((s2, x) => s2 + x.total, 0));
  m.innerHTML = `<header class="vhead"><div><h2>Ajustes de inventario</h2><p class="sub">Inventario inicial, conteo físico, faltantes y sobrantes. Cada ajuste se contabiliza contra la cuenta que escojas.</p></div><a class="btn primary" href="#/ajusteinvnuevo">Nuevo ajuste</a></header>
  <section class="panel">${l.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Número</th><th>Fecha</th><th>Concepto</th><th>Tercero</th><th class="r">Valor</th><th></th></tr></thead><tbody>
    ${l.map(a => `<tr class="click ${a.estado === 'anulado' ? 'muted' : ''}" data-go="#/ajusteinv/${a.id}"><td class="mono"><a href="#/ajusteinv/${a.id}">AI ${preInt('AI')}${a.numero}</a></td><td>${fFecha(a.fecha)}</td><td>${esc(CONCEPTOS_AI.find(c => c[0] === a.concepto)?.[1] || a.concepto)}</td><td>${esc(terc(a.tercero_id)?.nombre || '')}</td><td class="r mono">${a.estado === 'anulado' ? '<span class="tag bad">Anulado</span>' : money(val(a.id))}</td><td></td></tr>`).join('')}
    </tbody></table></div>` : '<p class="muted">Todavía no hay ajustes. Empieza por el <b>inventario inicial</b>: las cantidades y el costo de cada producto el día que empiezas a usar AGAsoft.</p>'}</section>`;
  m.querySelectorAll('[data-go]').forEach(r => r.onclick = ev => { if (!ev.target.closest('a')) location.hash = r.dataset.go; });
}

const CONTRA_AI = { inicial: '37050501', faltante: '53150501', sobrante: '42500501', conteo: '', otro: '' };
function vAjusteInvEditor(m, { id }) {
  const prods = S.d.productos.filter(p => p.activo !== false && esInventariable(p));
  let a;
  if (id) { const x = invDocById(id); if (!x) { m.innerHTML = '<p>No se encontró el ajuste.</p>'; return; } if (x.estado === 'anulado') { location.replace('#/ajusteinv/' + id); return; } a = JSON.parse(JSON.stringify(x)); }
  else a = { empresa_id: S.eid, tipo: 'AI', fecha: hoy(), tercero_id: '', concepto: (invDocs().some(x => x.tipo === 'AI') ? 'conteo' : 'inicial'), cuenta_contra: '', observaciones: '', lineas: [{ producto_id: '', bodega_id: bodegas()[0].id, sentido: 'entrada', cantidad: '', costo: '' }] };
  if (!id) a.cuenta_contra = idxCuentas()[CONTRA_AI[a.concepto]] ? CONTRA_AI[a.concepto] : '';
  const ctasContra = cuentasAux();
  m.innerHTML = `<header class="vhead"><div><a class="back" href="#/ajustesinv">← Ajustes de inventario</a><h2>${id ? `Editar AI ${a.numero}` : 'Nuevo ajuste de inventario'}</h2><p class="sub">Las entradas llevan su costo unitario; las salidas salen al costo del inventario (${esc(METODOS.find(x => x[0] === cfgInventario(emp()?.contabilidad).metodo)[1].toLowerCase())}).</p></div></header>
  <form id="ai" class="stack" novalidate>
    <section class="panel grid-doc">
      <div><label for="aiF">Fecha</label><input id="aiF" type="date" value="${a.fecha}" required></div>
      <div><label for="aiC">Concepto</label><select id="aiC">${opts(CONCEPTOS_AI, a.concepto)}</select></div>
      <div class="span2"><label for="aiT">Tercero</label><select id="aiT"><option value="">Escoge el tercero (por ejemplo, la misma empresa o el responsable de la bodega)…</option>${[...S.d.terceros].sort((x, y) => x.nombre.localeCompare(y.nombre)).map(t => `<option value="${t.id}" ${t.id === a.tercero_id ? 'selected' : ''}>${esc(t.nombre)}</option>`).join('')}</select></div>
      <div class="span2"><label for="aiK">Cuenta contrapartida</label><input id="aiK" list="ctasAI" class="mono" autocomplete="off" value="${esc(a.cuenta_contra)}" placeholder="Código o nombre"><datalist id="ctasAI">${optsLista(ctasContra)}</datalist>
        <small class="hint" id="aiKn">${esc(a.cuenta_contra ? nomCta(a.cuenta_contra) : '')}</small><p class="hint">Inventario inicial: 3705 utilidades acumuladas (o la que uses para saldos iniciales). <b>Si el saldo del inventario ya está en tus saldos iniciales</b>, escoge la misma cuenta 14 de la bodega: entran solo las cantidades, sin asiento. Faltantes: un gasto (5315). Sobrantes: un ingreso (4250).</p></div>
      <div><label>Número</label><p class="mono">${id ? a.numero : `${siguienteInv('AI')} (al guardar)`}</p></div>
    </section>
    ${panelCC('Se usa en la contrapartida del ajuste (por ejemplo el gasto por faltante) y en los productos que no tienen centro propio.')}
    <section class="panel stack"><div class="vhead"><h3>Productos</h3><button type="button" id="aiAdd">+ Agregar producto</button></div>
      <datalist id="prodsAI">${prods.map(p => `<option value="${esc(p.codigo)} · ${esc(p.nombre)}">`).join('')}</datalist>
      <div class="tbl-wrap"><table class="tbl items comp"><thead><tr><th>Producto</th><th>Bodega</th><th>Movimiento</th><th class="r">Cantidad</th><th class="r">Costo unitario</th><th class="r">Valor</th><th></th></tr></thead><tbody id="aiL"></tbody></table></div>
    </section>
    <section class="panel grid-doc"><div class="span2"><label for="aiO">Observaciones</label><textarea id="aiO" rows="2" maxlength="1000">${esc(a.observaciones)}</textarea></div><div class="span2 totbox" id="aiTot"></div></section>
    <section class="panel stack"><h3>Contabilización</h3><div id="aiAs"></div></section>
    <div class="err" id="aiErr" hidden></div>
    <div class="row end sticky-actions"><span class="spacer"></span><a class="btn ghost" href="${id ? '#/ajusteinv/' + id : '#/ajustesinv'}">Cancelar</a><button type="submit" class="primary" id="aiSave">Guardar y contabilizar</button></div>
  </form>`;
  const prodTxt = pid => { const p = S.d.productos.find(x => x.id === pid); return p ? `${p.codigo} · ${p.nombre}` : ''; };
  const buscarProd = txt => { txt = String(txt || '').trim(); const cod = txt.split(' · ')[0].trim().toLowerCase(); return txt ? prods.find(x => x.codigo.toLowerCase() === cod) || prods.find(x => x.nombre.toLowerCase().includes(txt.toLowerCase())) : null; };
  const leer = () => { a.fecha = $('aiF').value; a.concepto = $('aiC').value; a.tercero_id = $('aiT').value; a.cuenta_contra = $('aiK').value.trim().split(' ')[0]; a.observaciones = $('aiO').value.trim(); };
  const resumen = () => {
    leer();
    const borr = { ...a, id: a.id || 'nuevo', numero: a.numero || siguienteInv('AI'), estado: 'contabilizado' };
    const ms = invCosteado(borr).filter(x => x.doc_id === borr.id);
    a.lineas.forEach((l, i) => { const mv = ms.find(x => x.linea === i), cel = m.querySelector(`[data-av="${i}"]`); if (cel) cel.textContent = mv ? money(Math.abs(mv.total)) : ''; const cc = m.querySelector(`[data-ac="${i}"]`); if (cc && l.sentido === 'salida') cc.textContent = mv ? money(mv.costo) : ''; });
    const ent = r2(ms.filter(x => x.total > 0).reduce((s2, x) => s2 + x.total, 0)), sal = r2(-ms.filter(x => x.total < 0).reduce((s2, x) => s2 + x.total, 0));
    $('aiTot').innerHTML = `<dl class="tot"><dt>Entradas</dt><dd class="mono">${money(ent)}</dd><dt>Salidas</dt><dd class="mono">${money(sal)}</dd><dt class="strong">Neto</dt><dd class="mono big">${money(ent - sal)}</dd></dl>`;
    $('aiAs').innerHTML = tablaAsiento(asientoInventario(ms, { productos: S.d.productos, bodegas: S.d.bodegas, param: param() }));
    $('aiKn').textContent = a.cuenta_contra ? nomCta(a.cuenta_contra) : '';
  };
  const pintar = () => {
    $('aiL').innerHTML = a.lineas.map((l, i) => `<tr data-i="${i}">
      <td data-l="Producto"><input data-k="producto" list="prodsAI" class="w-cod" autocomplete="off" value="${esc(prodTxt(l.producto_id))}" placeholder="Código o nombre" aria-label="Producto"></td>
      <td data-l="Bodega"><select data-k="bodega_id" aria-label="Bodega">${bodegas().map(b => `<option value="${b.id}" ${b.id === (l.bodega_id || '') ? 'selected' : ''}>${esc(b.codigo)} · ${esc(b.nombre)}</option>`).join('')}</select></td>
      <td data-l="Movimiento"><select data-k="sentido" aria-label="Entrada o salida">${opts([['entrada', 'Entrada'], ['salida', 'Salida']], l.sentido)}</select></td>
      <td data-l="Cantidad"><input data-k="cantidad" type="number" min="0" step="any" class="r mono w-num" value="${num(l.cantidad) || ''}" aria-label="Cantidad"></td>
      <td data-l="Costo unitario">${l.sentido === 'salida' ? `<span class="mono r blk muted" data-ac="${i}"></span>` : `<input data-k="costo" type="number" min="0" step="any" class="r mono w-val" value="${num(l.costo) || ''}" aria-label="Costo unitario">`}</td>
      <td class="r mono" data-l="Valor" data-av="${i}"></td>
      <td class="c-del"><button type="button" class="ghost" data-del="${i}" aria-label="Quitar">✕</button></td></tr>`).join('') || '<tr><td colspan="7" class="muted">Sin productos.</td></tr>';
    resumen();
  };
  $('aiL').addEventListener('input', ev => { const el = ev.target, tr = el.closest('tr[data-i]'); if (!tr || el.tagName === 'SELECT' || el.dataset.k === 'producto') return; a.lineas[Number(tr.dataset.i)][el.dataset.k] = el.value; resumen(); });
  $('aiL').addEventListener('change', ev => {
    const el = ev.target, tr = el.closest('tr[data-i]'); if (!tr) return; const i = Number(tr.dataset.i), l = a.lineas[i];
    if (el.dataset.k === 'producto') { const p = buscarProd(el.value); l.producto_id = p?.id || ''; if (p && !l.costo && l.sentido === 'entrada') { const e = existencias(invCosteado()).find(x => x.producto_id === p.id); if (e?.promedio) l.costo = r2(e.promedio); } if (p?.bodega_id) l.bodega_id = p.bodega_id; return pintar(); }
    if (el.tagName === 'SELECT') { l[el.dataset.k] = el.value; return el.dataset.k === 'sentido' ? pintar() : resumen(); }
  });
  $('aiL').addEventListener('click', ev => { const b = ev.target.closest('[data-del]'); if (b) { a.lineas.splice(Number(b.dataset.del), 1); pintar(); } });
  $('aiAdd').onclick = () => { const u = a.lineas.at(-1) || {}; a.lineas.push({ producto_id: '', bodega_id: u.bodega_id || bodegas()[0].id, sentido: u.sentido || 'entrada', cantidad: '', costo: '' }); pintar(); $('aiL').querySelector(`tr[data-i="${a.lineas.length - 1}"] [data-k=producto]`)?.focus(); };
  $('aiC').onchange = () => { const k = CONTRA_AI[$('aiC').value]; if (k && idxCuentas()[k]) $('aiK').value = k; if ($('aiC').value === 'faltante') a.lineas.forEach(l => l.sentido = 'salida'); if (['inicial', 'sobrante'].includes($('aiC').value)) a.lineas.forEach(l => l.sentido = 'entrada'); pintar(); };
  if ($('ccGen')) editorDist($('ccGen'), a.cc, d => { a.cc = d; resumen(); });
  $('ai').addEventListener('input', ev => { if (!ev.target.closest('#aiL,#ccGen')) resumen(); });
  $('ai').onsubmit = async ev => {
    ev.preventDefault(); leer();
    const ls = a.lineas.filter(l => l.producto_id || num(l.cantidad)).map(l => ({ producto_id: l.producto_id, bodega_id: l.bodega_id || '', sentido: l.sentido === 'salida' ? 'salida' : 'entrada', cantidad: Math.abs(num(l.cantidad)), costo: l.sentido === 'salida' ? 0 : num(l.costo) }));
    const errs = [];
    if (!a.fecha) errs.push('Escribe la fecha.');
    if (!a.tercero_id) errs.push('Escoge el tercero: toda línea contable lleva tercero.');
    if (!esAuxiliar(a.cuenta_contra) || !idxCuentas()[a.cuenta_contra]) errs.push('Escoge una cuenta contrapartida auxiliar (8 dígitos) que exista en el plan de cuentas.');
    else if (/^14/.test(a.cuenta_contra) && a.concepto !== 'inicial') errs.push('La contrapartida solo puede ser una cuenta de inventario (14) en el inventario inicial.');
    if (!ls.length) errs.push('Agrega al menos un producto.');
    ls.forEach((l, i) => { if (!l.producto_id) errs.push(`Línea ${i + 1}: escoge el producto.`); if (!(l.cantidad > 0)) errs.push(`Línea ${i + 1}: la cantidad debe ser mayor que cero.`); if (l.sentido === 'entrada' && !(l.costo > 0)) errs.push(`Línea ${i + 1}: escribe el costo unitario de la entrada.`); });
    if (ccCfg().activo) {
      errs.push(...erroresDist(a.cc, ccCfg(), centros(), 'Centro de costo general'));
      const borr = { ...a, lineas: ls, id: a.id || 'nuevo', numero: a.numero || 0, estado: 'contabilizado' };
      if (!errs.length) { const f = errSinCentro(asientoInventario(invCosteado(borr).filter(x => x.doc_id === borr.id), { productos: S.d.productos, bodegas: S.d.bodegas, param: param() })); if (f) errs.push(f); }
    }
    if (errs.length) { $('aiErr').innerHTML = errs.slice(0, 8).map(esc).join('<br>'); $('aiErr').hidden = false; return; }
    $('aiErr').hidden = true; $('aiSave').disabled = true;
    try {
      if (ls.some(l => !l.bodega_id)) { const b = await asegurarBodega(); const id0 = b?.id || bodegas()[0].id; ls.forEach(l => { if (!l.bodega_id) l.bodega_id = id0; }); }
      const row = { empresa_id: S.eid, tipo: 'AI', fecha: a.fecha, tercero_id: a.tercero_id, concepto: a.concepto, cuenta_contra: a.cuenta_contra, lineas: ls, observaciones: a.observaciones, ...(ccCfg().activo || tieneDist(a.cc) ? { cc: normDist(a.cc) } : {}) };
      let g;
      try { g = await store.save('inventario_docs', id ? { ...row, id } : { ...row, numero: siguienteInv('AI'), estado: 'contabilizado' }); } catch (e) { if (/\bcc\b/.test(e.message) && /column|schema/i.test(e.message)) throw new Error('Falta correr en Supabase el archivo supabase/035_centros_documentos.sql.'); throw faltaSqlInv(e); }
      await cargarEmpresa(); toast('Ajuste guardado y contabilizado.'); location.hash = '#/ajusteinv/' + g.id;
    } catch (e) { $('aiErr').textContent = e.message; $('aiErr').hidden = false; }
    finally { $('aiSave').disabled = false; }
  };
  pintar();
}

function hojaAjusteInv(a, ms) {
  return `${cabInforme(nomInv(a), `${fFecha(a.fecha)}`)}
    <p><b>Concepto:</b> ${esc(CONCEPTOS_AI.find(c => c[0] === a.concepto)?.[1] || a.concepto)} · <b>Tercero:</b> ${esc(terc(a.tercero_id)?.nombre || '')} · <b>Contrapartida:</b> <span class="mono">${esc(a.cuenta_contra)}</span> ${esc(nomCta(a.cuenta_contra))}</p>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Producto</th><th>Bodega</th><th>Movimiento</th><th class="r">Cantidad</th><th class="r">Costo unitario</th><th class="r">Valor</th></tr></thead><tbody>
    ${(a.lineas || []).map((l, i) => { const p = S.d.productos.find(x => x.id === l.producto_id), mv = ms.find(x => x.linea === i); return `<tr><td><span class="mono">${esc(p?.codigo || '')}</span> ${esc(p?.nombre || '')}</td><td>${esc(bodegaDe(l.bodega_id)?.nombre || '')}</td><td>${l.sentido === 'salida' ? 'Salida' : 'Entrada'}</td><td class="r mono">${cantTxt(l.cantidad, fmtEmp())} ${esc(p?.unidad || '')}</td><td class="r mono">${mv ? money(mv.costo) : ''}</td><td class="r mono">${mv ? money(Math.abs(mv.total)) : ''}</td></tr>`; }).join('')}
    </tbody></table></div>${a.observaciones ? `<p><b>Observaciones:</b> ${esc(a.observaciones)}</p>` : ''}`;
}
function vAjusteInv(m, id) {
  const a = invDocById(id); if (!a) { m.innerHTML = '<p>No se encontró el ajuste.</p>'; return; }
  const anulado = a.estado === 'anulado', ms = invCosteado({ ...a, estado: 'contabilizado' }).filter(x => x.doc_id === id);
  m.innerHTML = `<header class="vhead noprint"><div><a class="back" href="#/ajustesinv">← Ajustes de inventario</a><h2>${esc(nomInv(a))} ${anulado ? '<span class="tag bad">Anulado</span>' : ''}</h2></div>
    <div class="row"><button id="eliminar">Eliminar</button>${anulado ? '' : `<button id="anular">Anular</button><a class="btn" href="#/ajusteinveditar/${id}">Editar</a>`}<button class="primary" id="imprimir">Imprimir o PDF</button></div></header>
    <section class="panel stack">${hojaAjusteInv(a, ms)}</section>
    <section class="panel stack noprint"><h3>Contabilización</h3>${tablaAsiento(asientoInventario(ms, { productos: S.d.productos, bodegas: S.d.bodegas, param: param() }))}${anulado ? `<p class="hint">Anulado${a.anulado_motivo ? `: ${esc(a.anulado_motivo)}` : ''}. No suma en el inventario ni en los informes.</p>` : ''}</section>`;
  $('imprimir').onclick = () => { $('print').innerHTML = hojaAjusteInv(a, ms) + `<h3>Contabilización</h3>${tablaAsiento(asientoInventario(ms, { productos: S.d.productos, bodegas: S.d.bodegas, param: param() }))}<div class="firmas"><span>Elaboró</span><span>Aprobó</span></div>`; window.print(); };
  $('eliminar').onclick = async () => {
    if (!await confirmar(`Eliminar ${esc(nomInv(a))}`, 'Se borra el ajuste con su contabilización y el costo de los movimientos posteriores se recalcula. Esto no se puede deshacer.', 'Eliminar')) return;
    try { await store.remove('inventario_docs', a.id); await cargarEmpresa(); toast('Ajuste eliminado.'); location.hash = '#/ajustesinv'; } catch (e) { fail(faltaSqlInv(e)); }
  };
  if ($('anular')) $('anular').onclick = () => dialogo(`<h2>Anular ${esc(nomInv(a))}</h2><p>Deja de sumar en el inventario y en la contabilidad. El número no se vuelve a usar.</p><div><label for="f_mot">Motivo</label><input id="f_mot" name="motivo" required maxlength="200"></div>${pie('Anular')}`, async fd => {
    const mot = String(fd.get('motivo')).trim(); if (!mot) throw new Error('Escribe el motivo.');
    await store.save('inventario_docs', { id: a.id, estado: 'anulado', anulado_motivo: mot, anulado_en: new Date().toISOString() }); await cargarEmpresa(); toast('Ajuste anulado.'); route();
  });
}
/* ---------- Unidades de medida ---------- */
const unidades = () => unidadesDe(emp()?.contabilidad);
// Opciones de unidad: las de la empresa (y la que ya tenga el producto, aunque no esté en la lista).
const optsUnidad = sel => { const l = unidades(), s0 = String(sel || '').trim(); return (s0 && !l.some(u => u.codigo === s0) ? `<option value="${esc(s0)}" selected>${esc(s0)}</option>` : '') + l.map(u => `<option value="${esc(u.codigo)}" ${u.codigo === s0 ? 'selected' : ''}>${esc(u.codigo)} · ${esc(u.nombre)}</option>`).join(''); };
function vUnidades(m) {
  const l = unidades(), propias = Array.isArray(emp()?.contabilidad?.unidades) && emp().contabilidad.unidades.length;
  const usos = c => S.d.productos.filter(p => String(p.unidad || '').toUpperCase() === String(c).toUpperCase()).length;
  m.innerHTML = `<header class="vhead"><div><h2>Unidades de medida</h2><p class="sub">Las que escoges en cada producto o servicio. El código DIAN es el que se envía en la factura electrónica.</p></div><button class="primary" id="nuevaU">Nueva unidad</button></header>
  <section class="panel"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Sigla</th><th>Nombre</th><th>Código DIAN</th><th class="r">Productos</th><th></th></tr></thead><tbody>
    ${l.map((u, i) => `<tr><td class="mono">${esc(u.codigo)}</td><td>${esc(u.nombre)}</td><td class="mono">${esc(u.dian)}</td><td class="r">${usos(u.codigo) || ''}</td><td class="r nowrap"><button class="sm ghost" data-eu="${i}">Editar</button>${usos(u.codigo) ? '' : `<button class="sm ghost" data-du="${i}">Quitar</button>`}</td></tr>`).join('')}
  </tbody></table></div>${propias ? '' : '<p class="hint">Esta es la lista inicial. Al crear, editar o quitar una unidad, la lista queda guardada para esta empresa.</p>'}</section>`;
  const guardar = async lista => { await guardarContab('unidades', lista); toast('Unidades guardadas.'); route(); };
  const formU = (u, idx) => dialogo(`<h2>${idx == null ? 'Nueva unidad de medida' : 'Editar unidad de medida'}</h2>
    <div class="grid2">${campo('codigo', 'Sigla', u.codigo || '', 'required maxlength="10" class="mono" placeholder="KG"')}${campo('nombre', 'Nombre', u.nombre || '', 'required maxlength="60" placeholder="Kilogramo"')}</div>
    ${campoSel('dian', 'Código DIAN (factura electrónica)', CODIGOS_DIAN.some(c => c[0] === u.dian) || !u.dian ? CODIGOS_DIAN : [[u.dian, u.dian], ...CODIGOS_DIAN], u.dian || '94')}
    ${idx != null && usos(u.codigo) ? `<p class="hint">${usos(u.codigo)} producto(s) usan esta unidad. Si cambias la sigla, se actualizan.</p>` : ''}${pie()}`, async fd => {
    const nu = { codigo: String(fd.get('codigo')).trim().toUpperCase(), nombre: String(fd.get('nombre')).trim(), dian: String(fd.get('dian')) };
    const errs = erroresUnidad({ ...nu, idx }, l); if (errs.length) throw new Error(errs.join(' '));
    const lista = l.map(x => ({ ...x })); if (idx == null) lista.push(nu); else lista[idx] = nu;
    // Si cambió la sigla, los productos que la usaban toman la nueva.
    if (idx != null && u.codigo !== nu.codigo) for (const p of S.d.productos.filter(p => String(p.unidad || '').toUpperCase() === String(u.codigo).toUpperCase())) await store.save('productos', { id: p.id, unidad: nu.codigo });
    await guardar(lista);
    if (idx != null && u.codigo !== nu.codigo) await cargarEmpresa();
  });
  $('nuevaU').onclick = () => formU({}, null);
  m.querySelectorAll('[data-eu]').forEach(b => b.onclick = () => formU(l[Number(b.dataset.eu)], Number(b.dataset.eu)));
  m.querySelectorAll('[data-du]').forEach(b => b.onclick = async () => { const u = l[Number(b.dataset.du)]; if (!await confirmar('Quitar unidad', `Se quita <b>${esc(u.codigo)} · ${esc(u.nombre)}</b> de la lista.`, 'Quitar')) return; try { await guardar(l.filter((_, i) => i !== Number(b.dataset.du))); } catch (e) { fail(e); } });
}
/* ---------- Inventario: traslados entre bodegas ---------- */
function vTraslados(m) {
  const l = [...invDocs()].filter(x => x.tipo === 'TR').sort((a, b) => b.fecha.localeCompare(a.fecha) || b.numero - a.numero);
  const cant = a => (a.lineas || []).reduce((s2, x) => s2 + num(x.cantidad), 0);
  m.innerHTML = `<header class="vhead"><div><h2>Traslados entre bodegas</h2><p class="sub">Mueven cantidades de una bodega a otra al costo del momento. Si las dos bodegas usan la misma cuenta 14 no hay asiento; si son distintas, se contabiliza entre esas cuentas.</p></div><a class="btn primary" href="#/trasladonuevo">Nuevo traslado</a></header>
  <section class="panel">${l.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Número</th><th>Fecha</th><th>De</th><th>A</th><th class="r">Productos</th><th class="r">Unidades</th></tr></thead><tbody>
    ${l.map(a => { const b0 = a.lineas?.[0] || {}; return `<tr class="click ${a.estado === 'anulado' ? 'muted' : ''}" data-go="#/traslado/${a.id}"><td class="mono"><a href="#/traslado/${a.id}">TR ${preInt('TR')}${a.numero}</a>${a.estado === 'anulado' ? ' <span class="tag bad">Anulado</span>' : ''}</td><td>${fFecha(a.fecha)}</td><td>${esc(bodegaDe(b0.bodega_id)?.nombre || '')}</td><td>${esc(bodegaDe(b0.bodega_destino)?.nombre || '')}</td><td class="r">${(a.lineas || []).length}</td><td class="r mono">${cantTxt(cant(a), fmtEmp())}</td></tr>`; }).join('')}
    </tbody></table></div>` : `<p class="muted">Todavía no hay traslados.${bodegas().length < 2 ? ' Primero crea otra bodega en <a href="#/inventariocfg">Configuración › Bodegas y método de costeo</a>.' : ''}</p>`}</section>`;
  m.querySelectorAll('[data-go]').forEach(r => r.onclick = ev => { if (!ev.target.closest('a')) location.hash = r.dataset.go; });
}
function vTrasladoEditor(m, { id }) {
  const prods = S.d.productos.filter(p => p.activo !== false && esInventariable(p)), bs = bodegas();
  if (bs.length < 2) { m.innerHTML = `<header class="vhead"><h2>Nuevo traslado</h2></header><section class="panel"><p class="muted">Para trasladar necesitas al menos dos bodegas. Créalas en <a href="#/inventariocfg">Configuración › Bodegas y método de costeo</a>.</p></section>`; return; }
  let t;
  if (id) { const x = invDocById(id); if (!x || x.estado === 'anulado') { location.replace('#/traslado/' + id); return; } t = JSON.parse(JSON.stringify(x)); }
  else t = { empresa_id: S.eid, tipo: 'TR', fecha: hoy(), tercero_id: '', observaciones: '', lineas: [{ producto_id: '', cantidad: '' }] };
  let origen = t.lineas[0]?.bodega_id || bs[0].id, destino = t.lineas[0]?.bodega_destino || bs[1].id;
  const optB = sel => bs.map(b => `<option value="${b.id}" ${b.id === sel ? 'selected' : ''}>${esc(b.codigo)} · ${esc(b.nombre)} (${esc(b.cuenta)})</option>`).join('');
  m.innerHTML = `<header class="vhead"><div><a class="back" href="#/traslados">← Traslados</a><h2>${id ? `Editar TR ${t.numero}` : 'Nuevo traslado entre bodegas'}</h2><p class="sub">Las cantidades salen de una bodega y entran a la otra al costo del momento. La existencia total y el costo no cambian.</p></div></header>
  <form id="tr" class="stack" novalidate>
    <section class="panel grid-doc">
      <div><label for="trF">Fecha</label><input id="trF" type="date" value="${t.fecha}" required></div>
      <div><label>Número</label><p class="mono">${id ? t.numero : `${siguienteInv('TR')} (al guardar)`}</p></div>
      <div><label for="trO">Sale de</label><select id="trO">${optB(origen)}</select></div>
      <div><label for="trD">Entra a</label><select id="trD">${optB(destino)}</select></div>
      <div class="span2"><label for="trT">Tercero</label><select id="trT"><option value="">Escoge el tercero (por ejemplo, la misma empresa o el responsable de la bodega)…</option>${[...S.d.terceros].sort((x, y) => x.nombre.localeCompare(y.nombre)).map(x => `<option value="${x.id}" ${x.id === t.tercero_id ? 'selected' : ''}>${esc(x.nombre)}</option>`).join('')}</select></div>
    </section>
    <section class="panel stack"><div class="vhead"><h3>Productos</h3><button type="button" id="trAdd">+ Agregar producto</button></div>
      <datalist id="prodsTR">${prods.map(p => `<option value="${esc(p.codigo)} · ${esc(p.nombre)}">`).join('')}</datalist>
      <div class="tbl-wrap"><table class="tbl items"><thead><tr><th>Producto</th><th class="r">Disponible en origen</th><th class="r">Cantidad</th><th class="r">Costo unitario</th><th class="r">Valor</th><th></th></tr></thead><tbody id="trL"></tbody></table></div></section>
    <section class="panel grid-doc"><div class="span2"><label for="trO2">Observaciones</label><textarea id="trO2" rows="2" maxlength="1000">${esc(t.observaciones)}</textarea></div></section>
    <section class="panel stack"><h3>Contabilización</h3><div id="trAs"></div></section>
    <div class="err" id="trErr" hidden></div>
    <div class="row end sticky-actions"><span class="spacer"></span><a class="btn ghost" href="${id ? '#/traslado/' + id : '#/traslados'}">Cancelar</a><button type="submit" class="primary" id="trSave">Guardar</button></div>
  </form>`;
  const prodTxt = pid => { const p = S.d.productos.find(x => x.id === pid); return p ? `${p.codigo} · ${p.nombre}` : ''; };
  const buscar = txt => { txt = String(txt || '').trim(); const cod = txt.split(' · ')[0].trim().toLowerCase(); return txt ? prods.find(x => x.codigo.toLowerCase() === cod) || prods.find(x => x.nombre.toLowerCase().includes(txt.toLowerCase())) : null; };
  const borr = () => ({ ...t, id: t.id || 'nuevo', numero: t.numero || siguienteInv('TR'), estado: 'contabilizado', lineas: t.lineas.map(l => ({ ...l, bodega_id: origen, bodega_destino: destino })) });
  const resumen = () => {
    t.fecha = $('trF').value; t.tercero_id = $('trT').value; origen = $('trO').value; destino = $('trD').value; t.observaciones = $('trO2').value.trim();
    const b = borr(), todos = invCosteado(b), ms = todos.filter(x => x.doc_id === b.id);
    // Disponible en la bodega de origen antes de este traslado.
    const ex = existencias(invCosteado({ ...b, estado: 'anulado' }), t.fecha, bs[0].id);
    t.lineas.forEach((l, i) => {
      const mv = ms.find(x => x.linea === i && x.cantidad > 0), e = ex.find(x => x.producto_id === l.producto_id);
      const d = m.querySelector(`[data-td="${i}"]`), c = m.querySelector(`[data-tc="${i}"]`), v = m.querySelector(`[data-tv="${i}"]`);
      if (d) d.textContent = l.producto_id ? cantTxt(e?.bodegas?.[origen] || 0, fmtEmp()) : '';
      if (c) c.textContent = mv ? money(mv.costo) : ''; if (v) v.textContent = mv ? money(mv.total) : '';
    });
    const a = asientoInventario(ms, { productos: S.d.productos, bodegas: S.d.bodegas, param: param() });
    $('trAs').innerHTML = origen === destino ? '<p class="muted">Escoge dos bodegas distintas.</p>' : a.length ? tablaAsiento(a) : `<p class="muted">Las dos bodegas usan la cuenta ${esc(bodegaDe(origen)?.cuenta || '')}: el traslado solo mueve cantidades, sin asiento.</p>`;
  };
  const pintar = () => {
    $('trL').innerHTML = t.lineas.map((l, i) => `<tr data-i="${i}"><td data-l="Producto"><input data-k="producto" list="prodsTR" class="w-cod" autocomplete="off" value="${esc(prodTxt(l.producto_id))}" placeholder="Código o nombre" aria-label="Producto"></td>
      <td class="r mono" data-l="Disponible" data-td="${i}"></td><td data-l="Cantidad"><input data-k="cantidad" type="number" min="0" step="any" class="r mono w-num" value="${num(l.cantidad) || ''}" aria-label="Cantidad"></td>
      <td class="r mono" data-l="Costo" data-tc="${i}"></td><td class="r mono" data-l="Valor" data-tv="${i}"></td><td class="c-del"><button type="button" class="ghost" data-del="${i}" aria-label="Quitar">✕</button></td></tr>`).join('') || '<tr><td colspan="6" class="muted">Sin productos.</td></tr>';
    resumen();
  };
  $('trL').addEventListener('input', ev => { const el = ev.target, tr = el.closest('tr[data-i]'); if (!tr || el.dataset.k !== 'cantidad') return; t.lineas[Number(tr.dataset.i)].cantidad = el.value; resumen(); });
  $('trL').addEventListener('change', ev => { const el = ev.target, tr = el.closest('tr[data-i]'); if (!tr || el.dataset.k !== 'producto') return; t.lineas[Number(tr.dataset.i)].producto_id = buscar(el.value)?.id || ''; pintar(); });
  $('trL').addEventListener('click', ev => { const b = ev.target.closest('[data-del]'); if (b) { t.lineas.splice(Number(b.dataset.del), 1); pintar(); } });
  $('trAdd').onclick = () => { t.lineas.push({ producto_id: '', cantidad: '' }); pintar(); $('trL').querySelector(`tr[data-i="${t.lineas.length - 1}"] [data-k=producto]`)?.focus(); };
  $('tr').addEventListener('change', ev => { if (!ev.target.closest('#trL')) resumen(); });
  $('tr').onsubmit = async ev => {
    ev.preventDefault(); resumen();
    const ls = t.lineas.filter(l => l.producto_id || num(l.cantidad)).map(l => ({ producto_id: l.producto_id, bodega_id: origen, bodega_destino: destino, cantidad: Math.abs(num(l.cantidad)) }));
    const errs = [];
    if (!t.fecha) errs.push('Escribe la fecha.');
    if (origen === destino) errs.push('La bodega de origen y la de destino deben ser distintas.');
    if (!t.tercero_id) errs.push('Escoge el tercero: toda línea contable lleva tercero.');
    if (!ls.length) errs.push('Agrega al menos un producto.');
    ls.forEach((l, i) => { if (!l.producto_id) errs.push(`Línea ${i + 1}: escoge el producto.`); if (!(l.cantidad > 0)) errs.push(`Línea ${i + 1}: la cantidad debe ser mayor que cero.`); });
    if (!errs.length && cfgInventario(emp()?.contabilidad).negativo === 'bloquear') {
      const ex = existencias(invCosteado({ ...borr(), estado: 'anulado' }), t.fecha, bs[0].id), pedido = {};
      for (const l of ls) pedido[l.producto_id] = (pedido[l.producto_id] || 0) + l.cantidad;
      for (const [pid, q] of Object.entries(pedido)) { const d = ex.find(x => x.producto_id === pid)?.bodegas?.[origen] || 0; if (q > d + 1e-9) errs.push(`${prodTxt(pid)}: solo hay ${cantTxt(d, fmtEmp())} en ${bodegaDe(origen)?.nombre}.`); }
    }
    if (errs.length) { $('trErr').innerHTML = errs.slice(0, 8).map(esc).join('<br>'); $('trErr').hidden = false; return; }
    $('trErr').hidden = true; $('trSave').disabled = true;
    try {
      // La bodega principal se crea si todavía es la virtual (sin id).
      if (!origen || !destino) { const b = await asegurarBodega(); if (b) { if (!origen) origen = b.id; if (!destino) destino = b.id; ls.forEach(l => { l.bodega_id = origen; l.bodega_destino = destino; }); } }
      const row = { empresa_id: S.eid, tipo: 'TR', fecha: t.fecha, tercero_id: t.tercero_id, concepto: 'traslado', cuenta_contra: '', lineas: ls, observaciones: t.observaciones };
      let g;
      try { g = await store.save('inventario_docs', id ? { ...row, id } : { ...row, numero: siguienteInv('TR'), estado: 'contabilizado' }); } catch (e) { throw faltaSqlInv(e); }
      await cargarEmpresa(); toast('Traslado guardado.'); location.hash = '#/traslado/' + g.id;
    } catch (e) { $('trErr').textContent = e.message; $('trErr').hidden = false; }
    finally { $('trSave').disabled = false; }
  };
  pintar();
}
function hojaTraslado(t, ms) {
  const l0 = t.lineas?.[0] || {};
  return `${cabInforme(nomInv(t), fFecha(t.fecha))}
    <p><b>Sale de:</b> ${esc(bodegaDe(l0.bodega_id)?.nombre || '')} · <b>Entra a:</b> ${esc(bodegaDe(l0.bodega_destino)?.nombre || '')} · <b>Tercero:</b> ${esc(terc(t.tercero_id)?.nombre || '')}</p>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Producto</th><th class="r">Cantidad</th><th class="r">Costo unitario</th><th class="r">Valor</th></tr></thead><tbody>
    ${(t.lineas || []).map((l, i) => { const p = S.d.productos.find(x => x.id === l.producto_id), mv = ms.find(x => x.linea === i && x.cantidad > 0); return `<tr><td><span class="mono">${esc(p?.codigo || '')}</span> ${esc(p?.nombre || '')}</td><td class="r mono">${cantTxt(l.cantidad, fmtEmp())} ${esc(p?.unidad || '')}</td><td class="r mono">${mv ? money(mv.costo) : ''}</td><td class="r mono">${mv ? money(mv.total) : ''}</td></tr>`; }).join('')}
    </tbody></table></div>${t.observaciones ? `<p><b>Observaciones:</b> ${esc(t.observaciones)}</p>` : ''}`;
}
function vTraslado(m, id) {
  const t = invDocById(id); if (!t) { m.innerHTML = '<p>No se encontró el traslado.</p>'; return; }
  const anulado = t.estado === 'anulado', ms = invCosteado({ ...t, estado: 'contabilizado' }).filter(x => x.doc_id === id);
  const a = asientoInventario(ms, { productos: S.d.productos, bodegas: S.d.bodegas, param: param() });
  const asi = a.length ? tablaAsiento(a) : '<p class="muted">Las dos bodegas usan la misma cuenta 14: solo se movieron cantidades, sin asiento.</p>';
  m.innerHTML = `<header class="vhead noprint"><div><a class="back" href="#/traslados">← Traslados</a><h2>${esc(nomInv(t))} ${anulado ? '<span class="tag bad">Anulado</span>' : ''}</h2></div>
    <div class="row"><button id="eliminar">Eliminar</button>${anulado ? '' : `<button id="anular">Anular</button><a class="btn" href="#/trasladoeditar/${id}">Editar</a>`}<button class="primary" id="imprimir">Imprimir o PDF</button></div></header>
    <section class="panel stack">${hojaTraslado(t, ms)}</section>
    <section class="panel stack noprint"><h3>Contabilización</h3>${asi}${anulado ? `<p class="hint">Anulado${t.anulado_motivo ? `: ${esc(t.anulado_motivo)}` : ''}. No mueve cantidades.</p>` : ''}</section>`;
  $('imprimir').onclick = () => { $('print').innerHTML = hojaTraslado(t, ms) + `<h3>Contabilización</h3>${asi}<div class="firmas"><span>Entregó</span><span>Recibió</span></div>`; window.print(); };
  $('eliminar').onclick = async () => {
    if (!await confirmar(`Eliminar ${esc(nomInv(t))}`, 'Se borra el traslado y las cantidades vuelven a la bodega de origen. Esto no se puede deshacer.', 'Eliminar')) return;
    try { await store.remove('inventario_docs', t.id); await cargarEmpresa(); toast('Traslado eliminado.'); location.hash = '#/traslados'; } catch (e) { fail(faltaSqlInv(e)); }
  };
  if ($('anular')) $('anular').onclick = () => dialogo(`<h2>Anular ${esc(nomInv(t))}</h2><p>Las cantidades vuelven a la bodega de origen. El número no se vuelve a usar.</p><div><label for="f_mot">Motivo</label><input id="f_mot" name="motivo" required maxlength="200"></div>${pie('Anular')}`, async fd => {
    const mot = String(fd.get('motivo')).trim(); if (!mot) throw new Error('Escribe el motivo.');
    await store.save('inventario_docs', { id: t.id, estado: 'anulado', anulado_motivo: mot, anulado_en: new Date().toISOString() }); await cargarEmpresa(); toast('Traslado anulado.'); route();
  });
}
/* ---------- Inventario: kardex y costo de ventas por producto ---------- */
const ORIGEN_INV = { compra: 'Compra', ajuste: 'Ajuste', venta: 'Venta', devolucion: 'Devolución', traslado: 'Traslado', devcompra: 'Devolución a proveedor' };
const kxOpc = { producto: '', bodega: '' };
function linkInv(x) {
  const href = x.origen === 'compra' || x.origen === 'devcompra' ? '#/compra/' + x.doc_id : x.origen === 'ajuste' ? '#/ajusteinv/' + x.doc_id : x.origen === 'traslado' ? '#/traslado/' + x.doc_id : '#/doc/' + x.doc_id;
  return `<a href="${href}" class="mono">${esc(x.ref)}</a>`;
}
function vKardex(m, q) {
  const prods = [...S.d.productos].filter(esInventariable).sort((a, b) => a.codigo.localeCompare(b.codigo)), bs = bodegas();
  if (q?.get('producto')) kxOpc.producto = q.get('producto');
  if (!prods.some(p => p.id === kxOpc.producto)) kxOpc.producto = prods[0]?.id || '';
  m.innerHTML = `<header class="vhead noprint"><div><h2>Kardex</h2><p class="sub">Entradas, salidas y saldo de un producto, con su costo (${esc(METODOS.find(x => x[0] === cfgInventario(emp()?.contabilidad).metodo)[1].toLowerCase())}).</p></div><div class="row"><button id="csv">Descargar CSV</button><button id="imp">Imprimir</button></div></header>
    <div class="row filters noprint"><div class="grow"><label for="kxP">Producto</label><select id="kxP">${prods.map(p => `<option value="${p.id}" ${p.id === kxOpc.producto ? 'selected' : ''}>${esc(p.codigo)} · ${esc(p.nombre)}</option>`).join('')}</select></div>
      ${bs.length > 1 ? `<div><label for="kxB">Bodega</label><select id="kxB"><option value="">Todas</option>${bs.map(b => `<option value="${b.id}" ${b.id === kxOpc.bodega ? 'selected' : ''}>${esc(b.nombre)}</option>`).join('')}</select></div>` : ''}</div>
    ${filtroFechas('fk', true, () => pintar())}<section class="panel" id="out"></section>`;
  let k;
  const html = () => {
    const p = prods.find(x => x.id === kxOpc.producto);
    if (!p) return '<p class="muted">No hay productos inventariables.</p>';
    const conB = kxOpc.bodega !== '' && bs.length > 1;
    k = kardex(invCosteado(), p.id, { desde: F.desde, hasta: F.hasta, bodega: conB ? kxOpc.bodega : null, bodegaDef: bs[0].id });
    const cq = v => cantTxt(v, fmtEmp());
    return cabInforme('Kardex', `${esc(p.codigo)} · ${esc(p.nombre)}${conB ? `<br>${esc(bodegaDe(kxOpc.bodega)?.nombre || '')}` : ''}<br><small>${fFecha(F.desde)} a ${fFecha(F.hasta)}</small>`) + `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Fecha</th><th>Documento</th><th>Movimiento</th><th>Tercero</th>${bs.length > 1 && !conB ? '<th>Bodega</th>' : ''}<th class="r">Entrada</th><th class="r">Salida</th><th class="r">Costo unitario</th><th class="r">Valor</th><th class="r">Saldo</th>${conB ? '' : '<th class="r">Valor saldo</th>'}</tr></thead><tbody>
      <tr class="muted"><td colspan="${bs.length > 1 && !conB ? 9 : 8}">Saldo anterior</td><td class="r mono">${cq(k.inicial.cantidad)}</td>${conB ? '' : `<td class="r mono">${money(k.inicial.valor)}</td>`}</tr>
      ${k.filas.map(x => `<tr><td class="nowrap">${fFecha(x.fecha)}</td><td>${linkInv(x)}</td><td>${ORIGEN_INV[x.origen] || x.origen}</td><td>${esc(terc(x.tercero_id)?.nombre || '')}</td>${bs.length > 1 && !conB ? `<td>${esc(bodegaDe(x.bodega_id || bs[0].id)?.nombre || '')}</td>` : ''}<td class="r mono">${x.entrada ? cq(x.entrada) : ''}</td><td class="r mono">${x.salida ? cq(x.salida) : ''}</td><td class="r mono">${money(x.costo)}</td><td class="r mono">${money(x.total)}</td><td class="r mono ${(conB ? x.saldoBodega : x.saldo) < 0 ? 'neg' : ''}">${cq(conB ? x.saldoBodega : x.saldo)}</td>${conB ? '' : `<td class="r mono">${money(x.valor)}</td>`}</tr>`).join('') || `<tr><td colspan="11" class="muted">Sin movimientos en el período.</td></tr>`}
      <tr class="strong"><td colspan="${bs.length > 1 && !conB ? 9 : 8}">Saldo final</td><td class="r mono">${cq(k.final.cantidad)}</td>${conB ? '' : `<td class="r mono">${money(k.final.valor)}</td>`}</tr></tbody></table></div>
      ${conB ? '<p class="hint">Por bodega se muestra el saldo en cantidades: el costo es uno por producto para todas las bodegas.</p>' : ''}`;
  };
  const pintar = () => { $('out').innerHTML = html(); };
  $('kxP').onchange = () => { kxOpc.producto = $('kxP').value; pintar(); };
  if ($('kxB')) $('kxB').onchange = () => { kxOpc.bodega = $('kxB').value; pintar(); };
  $('imp').onclick = () => botonImprimir('Kardex', html);
  $('csv').onclick = () => {
    if (!k) return; const p = prods.find(x => x.id === kxOpc.producto), n = v => String(r2(v)).replace('.', ',');
    const filas = [['Fecha', 'Documento', 'Movimiento', 'Tercero', 'Bodega', 'Entrada', 'Salida', 'Costo unitario', 'Valor', 'Saldo', 'Valor saldo'],
      ...k.filas.map(x => [x.fecha, x.ref, ORIGEN_INV[x.origen] || x.origen, terc(x.tercero_id)?.nombre || '', bodegaDe(x.bodega_id || bs[0].id)?.nombre || '', n(x.entrada), n(x.salida), n(x.costo), n(x.total), n(kxOpc.bodega ? x.saldoBodega : x.saldo), n(x.valor)])];
    descargar(`kardex-${p?.codigo || ''}-${emp().nit}-${F.desde}-${F.hasta}.csv`, csvTxt(filas));
  };
  pintar();
}
function vCostoProducto(m) {
  informeTabla(m, 'Costo de ventas por producto', 'Lo vendido de cada producto (menos devoluciones), su costo y la utilidad bruta.', 'costo-ventas-producto', (desde, hasta) => {
    const ls = costoPorProducto(invCosteado(), S.d.items, desde, hasta).map(x => ({ ...x, p: S.d.productos.find(p => p.id === x.producto_id) })).sort((a, b) => b.costo - a.costo);
    const t = ls.reduce((s2, x) => ({ venta: s2.venta + x.venta, costo: s2.costo + x.costo }), { venta: 0, costo: 0 }), ut = r2(t.venta - t.costo);
    const pc = v => `${String(r2(v)).replace('.', ',')} %`;
    return { head: [['Código'], ['Producto'], ['Cantidad', 'r'], ['Ventas', 'r'], ['Costo', 'r'], ['Costo unitario', 'r'], ['Utilidad bruta', 'r'], ['Margen', 'r']],
      filas: ls.map(x => ({ go: `#/kardex?producto=${x.producto_id}`, c: [`<span class="mono">${esc(x.p?.codigo || '')}</span>`, esc(x.p?.nombre || ''), `<span class="mono">${cantTxt(x.cantidad, fmtEmp())}</span>`, mon(x.venta), mon(x.costo), mon(x.cantidad ? x.costo / x.cantidad : 0), mon(x.utilidad), `<span class="mono">${pc(x.margen)}</span>`] })),
      csv: ls.map(x => [x.p?.codigo || '', x.p?.nombre || '', nCsv(x.cantidad), nCsv(x.venta), nCsv(x.costo), nCsv(x.cantidad ? x.costo / x.cantidad : 0), nCsv(x.utilidad), nCsv(x.margen)]),
      pie: ['<b>Total</b>', '', '', mon(t.venta), mon(t.costo), '', mon(ut), `<span class="mono">${t.venta ? pc(ut / t.venta * 100) : ''}</span>`],
      nota: 'Ventas antes de IVA, con descuentos. El costo es el de la salida de inventario de cada factura (y la reversión en las notas crédito de devolución).' };
  });
}
function vCostoVentas(m) {
  informeTabla(m, 'Costo detallado por venta', 'Cada producto vendido en cada factura: valor de la venta, costo con que salió del inventario y margen de utilidad. Las notas crédito de devolución restan.', 'costo-por-venta', (desde, hasta) => {
    const ls = costoPorVenta(invCosteado(), S.d.items, desde, hasta).sort((a, b) => a.fecha.localeCompare(b.fecha) || String(a.ref).localeCompare(String(b.ref), 'es', { numeric: true }));
    const t = ls.reduce((s2, x) => ({ venta: s2.venta + x.venta, costo: s2.costo + x.costo }), { venta: 0, costo: 0 }), ut = r2(t.venta - t.costo);
    const pc = v => `${String(r2(v)).replace('.', ',')} %`, prod = id => S.d.productos.find(p => p.id === id);
    const docTxt = x => `${TIPOS[x.tipo]?.corto || x.tipo} ${x.ref}`;
    return { head: [['Fecha'], ['Documento'], ['Cliente'], ['Producto'], ['Cantidad', 'r'], ['Valor venta', 'r'], ['Costo unitario', 'r'], ['Costo', 'r'], ['Utilidad', 'r'], ['Margen sobre venta', 'r'], ['Margen sobre costo', 'r']],
      filas: ls.map(x => ({ go: '#/doc/' + x.doc_id, c: [fFecha(x.fecha), `<span class="mono">${esc(docTxt(x))}</span>`, esc(nomTer(x.tercero_id)), `<span class="mono">${esc(prod(x.producto_id)?.codigo || '')}</span> ${esc(prod(x.producto_id)?.nombre || '')}`, `<span class="mono">${cantTxt(x.cantidad, fmtEmp())}</span>`, mon(x.venta), mon(x.costo_unitario), mon(x.costo), `<span class="mono ${x.utilidad < 0 ? 'neg' : ''}">${money(x.utilidad)}</span>`, `<span class="mono ${x.margen < 0 ? 'neg' : ''}">${pc(x.margen)}</span>`, `<span class="mono ${x.margen_costo < 0 ? 'neg' : ''}">${x.costo ? pc(x.margen_costo) : ''}</span>`] })),
      csv: ls.map(x => [x.fecha, docTxt(x), nomTer(x.tercero_id), prod(x.producto_id)?.codigo || '', prod(x.producto_id)?.nombre || '', nCsv(x.cantidad), nCsv(x.venta), nCsv(x.costo_unitario), nCsv(x.costo), nCsv(x.utilidad), nCsv(x.margen), nCsv(x.margen_costo)]),
      pie: ['', `${new Set(ls.map(x => x.doc_id)).size} documentos`, '', `${ls.length} líneas`, '', mon(t.venta), '', mon(t.costo), mon(ut), `<span class="mono">${t.venta ? pc(ut / t.venta * 100) : ''}</span>`, `<span class="mono">${t.costo ? pc(ut / t.costo * 100) : ''}</span>`],
      nota: 'Valor de la venta antes de IVA y con descuentos. El costo es el de la salida de inventario de cada factura según el método de costeo de la empresa. Margen sobre venta = utilidad ÷ venta; margen sobre costo = utilidad ÷ costo. Solo productos inventariables (los servicios no tienen costo).' };
  });
}
/* ---------- Conciliación bancaria ---------- */
const concOpc = { cuenta: '', periodo: '', sel: { l: [], b: [] }, m: null, filPart: null };
const uidConc = () => (crypto.randomUUID ? crypto.randomUUID() : 'c' + Math.random().toString(36).slice(2) + Date.now().toString(36));
const concs = () => S.d.conciliaciones || [];
const faltaSqlConc = e => /conciliaciones/.test(e.message) && /exist|schema|relation|find/i.test(e.message) ? new Error('Falta correr en Supabase el archivo supabase/046_conciliaciones.sql para guardar conciliaciones.') : e;
async function guardarConc(c) {
  let g; try { g = await store.save('conciliaciones', c); } catch (e) { throw faltaSqlConc(e); }
  S.d.conciliaciones = [...concs().filter(x => x.id !== g.id), g];
  return g;
}
function vConciliacion(m) {
  concOpc.m = m;
  const bancos = cuentasAux().filter(c => esCuentaBanco(c.codigo));
  if (!bancos.length) { m.innerHTML = '<header class="vhead"><h2>Conciliación bancaria</h2></header><p class="muted">No hay cuentas de bancos (auxiliares de 1110 o 1120) en el plan de cuentas. Créalas en Plan de cuentas.</p>'; return; }
  if (!bancos.some(c => c.codigo === concOpc.cuenta)) concOpc.cuenta = bancos[0].codigo;
  if (!concOpc.periodo) concOpc.periodo = mesAnterior(hoy().slice(0, 7));
  const historial = concs().filter(c => c.cuenta === concOpc.cuenta).sort((a, b) => b.periodo.localeCompare(a.periodo));
  m.innerHTML = `<header class="vhead"><div><h2>Conciliación bancaria</h2><p class="sub">El libro auxiliar de la cuenta de bancos frente al extracto del banco. Lo que no cruza explica la diferencia, y lo que está solo en el banco se envía a contabilizar.</p></div></header>
    <div class="row filters"><div class="grow"><label for="cnCta">Cuenta de banco</label><select id="cnCta">${bancos.map(c => `<option value="${c.codigo}" ${c.codigo === concOpc.cuenta ? 'selected' : ''}>${c.codigo} · ${esc(c.nombre)}</option>`).join('')}</select></div>
      <div><label for="cnMes">Mes</label><input id="cnMes" type="month" value="${concOpc.periodo}"></div></div>
    <section id="cnOut" class="stack"></section>
    ${historial.length ? `<section class="panel stack"><h3>Conciliaciones de esta cuenta</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Mes</th><th class="r">Saldo extracto</th><th class="r">Movimientos del extracto</th><th>Estado</th></tr></thead><tbody>
      ${historial.map(c => `<tr class="click" data-per="${c.periodo}"><td>${mesTxt(c.periodo)}</td><td class="r mono">${money(c.saldo_extracto)}</td><td class="r">${(c.extracto || []).length}</td><td>${c.estado === 'cerrada' ? '<span class="tag ok">Cerrada</span>' : '<span class="tag warn">Abierta</span>'}</td></tr>`).join('')}</tbody></table></div></section>` : ''}`;
  $('cnCta').onchange = () => { concOpc.cuenta = $('cnCta').value; concOpc.sel = { l: [], b: [] }; vConciliacion(m); };
  $('cnMes').onchange = () => { if ($('cnMes').value) { concOpc.periodo = $('cnMes').value; concOpc.sel = { l: [], b: [] }; vConciliacion(m); } };
  m.querySelectorAll('[data-per]').forEach(r => r.onclick = () => { concOpc.periodo = r.dataset.per; concOpc.sel = { l: [], b: [] }; vConciliacion(m); });
  pintarConciliacion();
}
const concPleg = () => { if (!concOpc.pleg) { try { concOpc.pleg = JSON.parse(localStorage.getItem('agasoft-conc-pleg') || '{}'); } catch (_) { concOpc.pleg = {}; } } return concOpc.pleg; };
const mesTxt = p => { const t = new Date(p + '-15T12:00:00').toLocaleDateString('es-CO', { month: 'long', year: 'numeric' }); return t.charAt(0).toUpperCase() + t.slice(1); };
function pintarConciliacion() {
  const out = $('cnOut'); if (!out) return;
  const cuenta = concOpc.cuenta, p = concOpc.periodo;
  const todas = concs().filter(c => c.cuenta === cuenta);
  const guardada = todas.find(c => c.periodo === p);
  const libroTodo = movimientosLibro(movs(), cuenta);
  const previa = todas.filter(c => c.periodo < p).sort((a, b) => b.periodo.localeCompare(a.periodo))[0];
  if (previa && previa.estado !== 'cerrada' && !guardada) {
    out.innerHTML = `<section class="panel"><p>Primero cierra la conciliación de ${mesTxt(previa.periodo)}: lo que quede pendiente allá pasa a este mes.</p><p><button class="primary" id="cnIr">Ir a ${mesTxt(previa.periodo)}</button></p></section>`;
    $('cnIr').onclick = () => { concOpc.periodo = previa.periodo; vConciliacion(concOpc.m); };
    return;
  }
  const c = guardada || { empresa_id: S.eid, cuenta, periodo: p, saldo_extracto: previa ? null : 0, extracto: [], cruces: [], estado: 'abierta' };
  const cerrada = c.estado === 'cerrada';
  // Cruces automáticos sobre lo pendiente (no en una conciliación cerrada).
  let e = estadoConciliacion(libroTodo, todas.filter(x => x.id !== c.id), c);
  if (!cerrada && c.id) {
    const nuevos = autoCruzar(e.pendL, e.pendB);
    if (nuevos.length) { c.cruces = [...e.cruces, ...nuevos]; e = estadoConciliacion(libroTodo, todas.filter(x => x.id !== c.id), c); guardarConc({ ...c }).catch(fail); }
  }
  const saldoIni = previa ? r2(previa.saldo_extracto) : null;
  const sel = concOpc.sel;
  const estadoL = mv => e.enL.has(mv.key) ? 'ok' : 'pend', estadoB = b => e.enB.has(b.id) ? 'ok' : 'ban';
  const chk = (lado, id, enCruce) => cerrada ? (enCruce ? '✓' : '') : enCruce ? `<button type="button" class="ghost sm" data-des="${lado}:${esc(id)}" title="Deshacer este cruce">✓</button>` : `<input type="checkbox" data-s${lado}="${esc(id)}" ${sel[lado].includes(id) ? 'checked' : ''} aria-label="Escoger">`;
  const sumSel = r2(e.libro.filter(x => sel.l.includes(x.key)).reduce((s, x) => s + x.valor, 0)), sumSelB = r2(e.banco.filter(b => sel.b.includes(b.id)).reduce((s, b) => s + valorBanco(b), 0));
  const dm = f => `${f.slice(8, 10)}/${f.slice(5, 7)}`;
  // Casilla del encabezado: marca o quita todas las pendientes de ese lado.
  const todosChk = (lado, ids) => cerrada || !ids.length ? '' : `<input type="checkbox" data-todos="${lado}" ${ids.every(id => sel[lado].includes(id)) ? 'checked' : ''} title="Marcar todas las pendientes" aria-label="Marcar todas las pendientes">`;
  // Filtro de la columna Partida, como en Excel: lista de conceptos con casillas (banco: la descripción sin números,
  // p. ej. todo el 4x1000 del mes; libros: el tipo de documento). concOpc.filPart = conceptos escogidos o null (= todos).
  const concL = x => `${x.origen === 'compra' ? TIPOS_COMPRA[x.tipo]?.corto : x.origen === 'comp' ? TIPOS_COMP[x.tipo]?.corto : x.origen === 'nomina' ? 'Nómina' : TIPOS[x.tipo]?.corto || x.tipo} (libros)`;
  const listaFil = [...[...e.pendL.map(concL), ...e.pendB.map(conceptoBanco)].reduce((mp, k) => mp.set(k, (mp.get(k) || 0) + 1), new Map())].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  if (concOpc.filPart) { concOpc.filPart = concOpc.filPart.filter(k => listaFil.some(([c]) => c === k)); if (!concOpc.filPart.length || concOpc.filPart.length === listaFil.length) concOpc.filPart = null; }
  const fil = concOpc.filPart, pasa = k => !fil || fil.includes(k);
  const pendLv = e.pendL.filter(x => pasa(concL(x))), pendB = e.pendB.filter(b => pasa(conceptoBanco(b)));
  out.innerHTML = `
    <section class="panel stack" data-pleg="ext">
      <div class="vhead"><h3>Extracto de ${mesTxt(p)}${cerrada ? ' <span class="tag ok">Cerrada</span>' : ''}</h3>
        ${cerrada ? '<button id="cnReabrir" class="ghost">Reabrir</button>' : `<div class="row"><label class="btn">Cargar extracto (Excel o CSV)<input type="file" id="cnFile" accept=".xlsx,.csv,text/csv" hidden></label><button id="cnMan" class="ghost">Agregar a mano</button><button id="cnPlt" class="ghost">Descargar plantilla</button></div>`}</div>
      <div class="row filters">
        <div><label for="cnSal">Saldo final según extracto</label><input id="cnSal" type="number" step="0.01" class="r mono" value="${c.saldo_extracto ?? ''}" ${cerrada ? 'disabled' : ''}></div>
        ${saldoIni !== null ? `<p class="hint">Saldo inicial (final de ${mesTxt(previa.periodo)}): <b class="mono">${money(saldoIni)}</b> · con los movimientos cargados el final sería <b class="mono">${money(r2(saldoIni + (c.extracto || []).reduce((s, b) => s + valorBanco(b), 0)))}</b></p>` : '<p class="hint">Escribe el saldo final que trae el extracto del banco.</p>'}
      </div>
      <p class="hint">${(c.extracto || []).length} movimientos en el extracto del mes${e.banco.length > (c.extracto || []).length ? ` y ${e.banco.length - (c.extracto || []).length} pendientes de meses anteriores` : ''}. El archivo debe traer Fecha y Débito/Crédito (o Valor con signo); Descripción y Referencia son opcionales.</p>
    </section>
    <section class="panel stack" data-pleg="conf">
      <div class="vhead"><div><h3>Libro auxiliar vs. extracto</h3><p class="hint">${e.cruces.length} cruces · ${e.pendL.length} pendientes en libros · ${e.pendB.length} pendientes en el banco${e.saldoInicialMes ? ` · el saldo inicial de ${money(e.saldoInicialMes)} con fecha de este mes no se concilia (no es un movimiento del banco)` : ''}</p></div>
        ${cerrada ? '' : `<div class="row"><span class="hint mono" id="cnSum">${sel.l.length || sel.b.length ? `Libro ${money(sumSel)} · Banco ${money(sumSelB)}${sel.l.length && sel.b.length && Math.abs(sumSel - sumSelB) >= 0.005 ? ` · diferencia ${money(r2(sumSel - sumSelB))}` : ''}` : 'Marca uno o varios de cada lado que sumen lo mismo'}</span>${e.pendL.length && e.pendB.length ? `<button type="button" class="ghost" id="cnTodo">${sel.l.length === e.pendL.length && sel.b.length === e.pendB.length ? 'Quitar marcas' : 'Marcar todas las pendientes'}</button>` : ''}<button id="cnCruzar" ${sel.l.length && sel.b.length && Math.abs(sumSel - sumSelB) < 0.005 ? '' : 'disabled'}>Cruzar seleccionados</button></div>`}</div>
      <div class="row hint"><span class="tag ok">Cruzado</span> <span class="tag warn">Solo en libros</span> <span class="tag bad">Solo en el banco</span></div>
      <div class="conc-cols">
        <div><h4>Libro auxiliar · ${esc(cuenta)} ${esc(nomCta(cuenta))}</h4><div class="tbl-wrap"><table class="tbl conc"><thead><tr><th>${todosChk('l', e.pendL.map(x => x.key))}</th><th>Fecha</th><th>Documento y tercero</th><th class="r">Débito</th><th class="r">Crédito</th></tr></thead><tbody>
          ${e.libro.map(x => `<tr class="c-${estadoL(x)}"><td>${chk('l', x.key, e.enL.has(x.key))}</td><td class="nowrap mono" title="${fCor(x.fecha)}">${dm(x.fecha)}</td><td><span class="nowrap">${linkDoc(x)}</span>${x.tercero_id ? `<div class="muted ell">${esc(terc(x.tercero_id)?.nombre || '')}</div>` : ''}</td><td class="r mono">${valor(x.debito)}</td><td class="r mono">${valor(x.credito)}</td></tr>`).join('') || '<tr><td colspan="5" class="muted">Sin movimientos en el mes.</td></tr>'}
          <tr class="strong"><td></td><td colspan="2">Saldo final libros</td><td class="r mono" colspan="2">${money(e.saldoLibros)}</td></tr></tbody></table></div></div>
        <div><h4>Extracto del banco</h4><div class="tbl-wrap"><table class="tbl conc"><thead><tr><th>${todosChk('b', e.pendB.map(x => x.id))}</th><th>Fecha</th><th>Descripción</th><th class="r">Débito</th><th class="r">Crédito</th>${cerrada ? '' : '<th></th>'}</tr></thead><tbody>
          ${e.banco.map(b => `<tr class="c-${estadoB(b)}"><td>${chk('b', b.id, e.enB.has(b.id))}</td><td class="nowrap mono" title="${fCor(b.fecha)}">${dm(b.fecha)}</td><td class="ell2">${esc(b.descripcion)}${b.referencia ? ` <span class="muted">${esc(b.referencia)}</span>` : ''}${b.anterior ? ` <span class="tag">${esc(mesTxt(b.anterior))}</span>` : ''}</td><td class="r mono">${valor(b.debito)}</td><td class="r mono">${valor(b.credito)}</td>${cerrada ? '' : `<td>${!b.anterior && !e.enB.has(b.id) ? `<button type="button" class="ghost sm" data-qb="${esc(b.id)}" aria-label="Quitar">✕</button>` : ''}</td>`}</tr>`).join('') || `<tr><td colspan="6" class="muted">Carga el extracto del mes.</td></tr>`}
          <tr class="strong"><td></td><td colspan="2">Saldo final extracto</td><td class="r mono" colspan="2">${money(e.saldoExtracto)}</td>${cerrada ? '' : '<td></td>'}</tr></tbody></table></div></div>
      </div>
    </section>
    <section class="panel stack" id="cnRes" data-pleg="conc">
      <div class="vhead"><h3>Conciliación</h3><div class="row"><button id="cnCsv" class="ghost">Descargar CSV</button>${cerrada ? '' : `<button id="cnCerrar" class="primary" ${puedeCerrar(e, c.saldo_extracto) ? '' : 'disabled'} title="Se cierra cuando la diferencia es cero y no quedan partidas del banco sin contabilizar, o cuando el saldo del extracto es igual al de libros">Cerrar conciliación</button>`}</div></div>
      ${!cerrada && cuadranSaldos(e, c.saldo_extracto) && (e.pendL.length || e.pendB.length) ? `<p class="hint">Los saldos finales cuadran. Si cierras, las ${e.pendL.length + e.pendB.length} partidas pendientes quedan cerradas con la conciliación y no pasan al mes siguiente.</p>` : ''}
      <section class="kpis"><div class="kpi"><span>Saldo según extracto</span><b class="mono">${money(e.saldoExtracto)}</b></div><div class="kpi"><span>Saldo según libros</span><b class="mono">${money(e.saldoLibros)}</b></div>
        <div class="kpi ${Math.abs(e.diferencia) < 0.005 ? '' : 'warn'}"><span>Diferencia sin explicar</span><b class="mono">${money(e.diferencia)}</b></div><div class="kpi"><span>Por contabilizar</span><b>${e.pendB.length} partidas</b></div></section>
      <div class="conc-cols"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Según el banco</th><th class="r">Valor</th></tr></thead><tbody>
          <tr><td>Saldo final del extracto</td><td class="r mono">${money(e.saldoExtracto)}</td></tr>
          <tr><td>(+) Consignaciones en tránsito</td><td class="r mono">${money(e.transito)}</td></tr>
          <tr><td>(−) Cheques y pagos no cobrados</td><td class="r mono">${money(-e.noCobrados)}</td></tr>
          <tr class="strong"><td>Saldo conciliado</td><td class="r mono">${money(e.segunBanco)}</td></tr></tbody></table></div>
        <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Según libros</th><th class="r">Valor</th></tr></thead><tbody>
          <tr><td>Saldo final del libro auxiliar</td><td class="r mono">${money(e.saldoLibros)}</td></tr>
          <tr><td>(+) Notas crédito del banco sin contabilizar</td><td class="r mono">${money(e.ncBanco)}</td></tr>
          <tr><td>(−) Notas débito del banco sin contabilizar</td><td class="r mono">${money(-e.ndBanco)}</td></tr>
          <tr class="strong"><td>Saldo conciliado</td><td class="r mono">${money(e.segunLibros)}</td></tr></tbody></table></div></div>
      ${e.pendL.length || e.pendB.length ? `<h4>Partidas con diferencias</h4>
        ${fil ? `<p class="hint">Filtrado: ${pendLv.length + pendB.length} de ${e.pendL.length + e.pendB.length} partidas · <button type="button" class="link" id="cnFilQuitar">Quitar filtro</button></p>` : ''}
        <div class="tbl-wrap"><table class="tbl"><thead><tr>${cerrada ? '' : `<th>${pendB.length ? '<input type="checkbox" id="cnCbAll" checked aria-label="Marcar todas">' : ''}</th>`}<th class="th-fil"><button type="button" class="fil-btn ${fil ? 'on' : ''}" id="cnFilBtn" aria-haspopup="true" aria-expanded="false" title="Filtrar partidas">Partida <span aria-hidden="true">▾</span></button>
          <div class="fil-pop" id="cnFilPop" hidden><input type="search" id="cnFilBus" placeholder="Buscar" autocomplete="off">
            <label class="fil-op"><input type="checkbox" id="cnFilTodo" ${fil ? '' : 'checked'}> <b>(Seleccionar todo)</b></label>
            <div class="fil-lista">${listaFil.map(([k, n]) => `<label class="fil-op" data-txt="${esc(k.toLowerCase())}"><input type="checkbox" data-fp="${esc(k)}" ${pasa(k) ? 'checked' : ''}> ${esc(k)} <span class="muted">${n}</span></label>`).join('')}</div>
            <div class="row"><button type="button" class="ghost" id="cnFilCancel">Cancelar</button><button type="button" class="primary" id="cnFilOk">Aceptar</button></div></div></th><th>Fecha</th><th>Tipo</th><th class="r">Valor</th><th>Qué hacer</th></tr></thead><tbody>
        ${pendLv.map(x => `<tr>${cerrada ? '' : '<td></td>'}<td>${linkDoc(x)} ${esc(x.tercero_id ? terc(x.tercero_id)?.nombre || '' : '')}</td><td class="nowrap">${fCor(x.fecha)}</td><td><span class="tag warn">Solo en libros</span></td><td class="r mono">${money(x.valor)}</td><td>${x.valor > 0 ? 'Consignación en tránsito' : 'Cheque o pago no cobrado'}: pasa al mes siguiente</td></tr>`).join('')}
        ${pendB.map(b => `<tr>${cerrada ? '' : `<td><input type="checkbox" data-cb="${esc(b.id)}" data-v="${valorBanco(b)}" checked aria-label="Contabilizar"></td>`}<td>${esc(b.descripcion || 'Partida del extracto')} <span class="muted">${esc(b.referencia || '')}</span></td><td class="nowrap">${fCor(b.fecha)}</td><td><span class="tag bad">Solo en el banco</span></td><td class="r mono">${money(valorBanco(b))}</td><td>Contabilizar</td></tr>`).join('')}
        </tbody></table></div>${!cerrada && pendB.length ? `<div class="cn-grupo"><div class="grow"><label for="cnCtra">Cuenta contrapartida</label><input id="cnCtra" list="ctasCN" class="mono" autocomplete="off" placeholder="Vacía = la sugerida para cada partida"><datalist id="ctasCN">${optsLista(cuentasAux().filter(x => !esCuentaBanco(x.codigo)))}</datalist></div>
          <div class="grow"><label for="cnTer">Tercero</label><select id="cnTer"><option value="">El del NIT de la descripción o el usual</option>${optsTerceros('').replace('<option value="">—</option>', '')}</select></div>
          <label class="bm-todos"><input type="checkbox" id="cnAgr" checked> Una sola línea por concepto</label>
          <button id="cnContab" class="primary">Contabilizar</button></div>` : ''}` : '<p class="muted">Todo está cruzado.</p>'}
    </section>`;
  // Secciones desplegables: se abren y cierran tocando el título; queda recordado en este navegador.
  out.querySelectorAll('[data-pleg]').forEach(sec => {
    const k = sec.dataset.pleg, h = sec.querySelector('.vhead h3'); if (!h) return;
    const poner = cerr => { sec.classList.toggle('plegado', cerr); h.setAttribute('aria-expanded', String(!cerr)); };
    h.classList.add('pleg-t'); h.tabIndex = 0; h.setAttribute('role', 'button'); h.title = 'Mostrar u ocultar';
    poner(!!concPleg()[k]);
    const alternar = () => { const g = concPleg(); g[k] = !g[k]; try { localStorage.setItem('agasoft-conc-pleg', JSON.stringify(g)); } catch (_) { /* sin almacenamiento */ } concOpc.pleg = g; poner(g[k]); };
    h.onclick = alternar; h.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); alternar(); } };
  });
  const guardarYPintar = async cambios => { try { await guardarConc({ ...c, ...cambios }); concOpc.sel = { l: [], b: [] }; vConciliacion(concOpc.m); } catch (er) { fail(er); } };
  if (cerrada) {
    $('cnReabrir').onclick = () => {
      if (todas.some(x => x.periodo > p)) return fail(new Error('Hay conciliaciones de meses siguientes. Reabre primero la más reciente.'));
      guardarYPintar({ estado: 'abierta', cerrada_en: null, cerrada_por: '' });
    };
  } else {
    $('cnSal').onchange = () => guardarYPintar({ saldo_extracto: $('cnSal').value === '' ? null : r2(num($('cnSal').value)) });
    $('cnPlt').onclick = () => descargar('plantilla-extracto-bancario.csv', csvTxt([['Fecha', 'Descripción', 'Referencia', 'Débito', 'Crédito'], ['02/11/2026', 'Consignación', '0398', '', '5200000'], ['30/11/2026', 'GMF 4 x 1.000', '', '43080', '']]), false);
    $('cnFile').onchange = async ev => {
      const f = ev.target.files[0]; ev.target.value = ''; if (!f) return;
      try {
        let rows;
        if (/\.xlsx$/i.test(f.name)) rows = await leerXlsx(await f.arrayBuffer());
        else { let txt = await f.text(); if (txt.includes(String.fromCharCode(0xfffd))) txt = new TextDecoder('windows-1252').decode(await f.arrayBuffer()); rows = parseCSV(txt); }
        const r = leerExtracto(conTitulos(rows));
        if (r.faltan.length) throw new Error(`No encontré las columnas ${r.faltan.join(' y ')} en el archivo.`);
        const ini = inicioMes(p), fin = finMes(p), fuera = r.lineas.filter(x => x.fecha < ini || x.fecha > fin);
        const ls = r.lineas.filter(x => x.fecha >= ini && x.fecha <= fin);
        if (!ls.length) throw new Error(`El archivo no trae movimientos de ${mesTxt(p)}.`);
        const base = c.id || uidConc(), ya = c.extracto || [];
        const nuevas = ls.map((x, i) => ({ id: `${base}:${ya.length + i}`, ...x }));
        // Si nada del extracto anterior se cruzó a mano, el archivo nuevo lo reemplaza; si no, se agregan solo las líneas que no estaban.
        const reemplazar = !(c.cruces || []).some(x => !x.auto);
        const igual = (a, b) => a.fecha === b.fecha && r2(a.debito) === r2(b.debito) && r2(a.credito) === r2(b.credito) && String(a.descripcion || '') === String(b.descripcion || '');
        const extracto = reemplazar ? nuevas.map((x, i) => ({ ...x, id: `${base}:${Date.now().toString(36)}:${i}` })) : [...ya, ...nuevas.filter(x => !ya.some(b => igual(b, x)))];
        const sal = c.saldo_extracto ?? (saldoIni !== null ? r2(saldoIni + extracto.reduce((s, b) => s + valorBanco(b), 0)) : null);
        await guardarYPintar({ id: c.id || undefined, extracto, cruces: reemplazar ? [] : c.cruces || [], saldo_extracto: sal });
        toast(`${ls.length} movimientos cargados${fuera.length ? `; ${fuera.length} de otros meses no se tomaron` : ''}${r.errores.length ? `; ${r.errores.length} filas con fecha inválida` : ''}.`);
      } catch (er) { fail(er); }
    };
    $('cnMan').onclick = () => dialogo(`<h2>Movimiento del extracto</h2><div class="grid2">${campo('fecha', 'Fecha', finMes(p), `type="date" min="${inicioMes(p)}" max="${finMes(p)}" required`)}${campo('referencia', 'Referencia', '')}</div>
      ${campo('descripcion', 'Descripción', '', 'required maxlength="120"')}<div class="grid2">${campo('debito', 'Débito (sale de la cuenta)', '', 'type="number" min="0" step="0.01"')}${campo('credito', 'Crédito (entra a la cuenta)', '', 'type="number" min="0" step="0.01"')}</div>${pie('Agregar')}`, async fd => {
      const d = r2(num(fd.get('debito'))), k = r2(num(fd.get('credito')));
      if (!!d === !!k) throw new Error('Escribe el valor en Débito o en Crédito (solo uno).');
      const base = c.id || uidConc(), ya = c.extracto || [];
      await guardarYPintar({ id: c.id || undefined, extracto: [...ya, { id: `${base}:m${Date.now().toString(36)}`, fecha: fd.get('fecha'), descripcion: String(fd.get('descripcion')).trim(), referencia: String(fd.get('referencia')).trim(), debito: d, credito: k }] });
    });
    out.querySelectorAll('[data-qb]').forEach(bt => bt.onclick = () => guardarYPintar({ extracto: (c.extracto || []).filter(b => b.id !== bt.dataset.qb) }));
    out.querySelectorAll('[data-sl],[data-sb]').forEach(ch => ch.onchange = () => {
      const lado = ch.dataset.sl !== undefined ? 'l' : 'b', id = ch.dataset.sl ?? ch.dataset.sb;
      sel[lado] = ch.checked ? [...sel[lado], id] : sel[lado].filter(x => x !== id);
      const a = r2(e.libro.filter(x => sel.l.includes(x.key)).reduce((s, x) => s + x.valor, 0)), b = r2(e.banco.filter(x => sel.b.includes(x.id)).reduce((s, x) => s + valorBanco(x), 0));
      $('cnSum').textContent = `Libro ${money(a)} · Banco ${money(b)}${sel.l.length && sel.b.length && Math.abs(a - b) >= 0.005 ? ` · diferencia ${money(r2(a - b))}` : ''}`;
      $('cnCruzar').disabled = !(sel.l.length && sel.b.length && Math.abs(a - b) < 0.005);
    });
    const marcar = (lado, on) => { sel[lado] = on ? (lado === 'l' ? e.pendL.map(x => x.key) : e.pendB.map(x => x.id)) : []; };
    out.querySelectorAll('[data-todos]').forEach(ch => ch.onchange = () => { marcar(ch.dataset.todos, ch.checked); pintarConciliacion(); });
    $('cnTodo') && ($('cnTodo').onclick = () => { const on = !(sel.l.length === e.pendL.length && sel.b.length === e.pendB.length); marcar('l', on); marcar('b', on); pintarConciliacion(); });
    $('cnCruzar').onclick = () => {
      const ls = e.libro.filter(x => sel.l.includes(x.key)), bs = e.banco.filter(b => sel.b.includes(b.id));
      if (!cuadraCruce(ls, bs)) return fail(new Error('Lo escogido no suma lo mismo en los dos lados.'));
      guardarYPintar({ cruces: [...e.cruces, { l: ls.map(x => x.key), b: bs.map(b => b.id) }] });
    };
    out.querySelectorAll('[data-des]').forEach(bt => bt.onclick = () => {
      const [lado, id] = [bt.dataset.des.slice(0, 1), bt.dataset.des.slice(2)];
      guardarYPintar({ cruces: e.cruces.filter(x => !(lado === 'l' ? x.l : x.b).includes(id)) });
    });
    $('cnCerrar') && ($('cnCerrar').onclick = () => guardarYPintar({ cruces: [...e.cruces, ...(Math.abs(e.diferencia) < 0.005 && !e.pendB.length ? [] : cruceCierre(e))], estado: 'cerrada', cerrada_en: new Date().toISOString(), cerrada_por: S.user?.email || '' }));
    // Filtro tipo Excel de la columna Partida.
    const pop = $('cnFilPop'), fps = () => [...out.querySelectorAll('[data-fp]')];
    if (pop) {
      const cerrarPop = () => { pop.hidden = true; $('cnFilBtn').setAttribute('aria-expanded', 'false'); };
      $('cnFilBtn').onclick = ev => { ev.stopPropagation(); pop.hidden = !pop.hidden; $('cnFilBtn').setAttribute('aria-expanded', String(!pop.hidden)); if (!pop.hidden) { $('cnFilBus').focus(); document.addEventListener('click', cerrarPop, { once: true }); } };
      pop.onclick = ev => ev.stopPropagation();
      $('cnFilBus').oninput = () => { const q = $('cnFilBus').value.trim().toLowerCase(); out.querySelectorAll('.fil-lista .fil-op').forEach(l => { l.hidden = !!q && !l.dataset.txt.includes(q); }); };
      $('cnFilTodo').onchange = () => fps().forEach(x => { if (!x.closest('.fil-op').hidden) x.checked = $('cnFilTodo').checked; });
      fps().forEach(x => x.onchange = () => { $('cnFilTodo').checked = fps().every(y => y.checked); });
      $('cnFilCancel').onclick = cerrarPop;
      $('cnFilOk').onclick = () => { const ks = fps().filter(x => x.checked).map(x => x.dataset.fp); if (!ks.length) return fail(new Error('Escoge al menos un concepto.')); concOpc.filPart = ks.length === fps().length ? null : ks; pintarConciliacion(); };
    }
    $('cnFilQuitar') && ($('cnFilQuitar').onclick = () => { concOpc.filPart = null; pintarConciliacion(); });
    const totSel = () => { if (!$('cnContab')) return; const ch = [...out.querySelectorAll('[data-cb]:checked')], t = r2(ch.reduce((s, x) => s + num(x.dataset.v), 0));
      $('cnContab').textContent = ch.length ? `Contabilizar ${ch.length} ${ch.length === 1 ? "partida" : "partidas"} · ${money(Math.abs(t))}` : 'Contabilizar'; $('cnContab').disabled = !ch.length; };
    if ($('cnCbAll')) $('cnCbAll').onchange = () => { out.querySelectorAll('[data-cb]').forEach(x => { x.checked = $('cnCbAll').checked; }); totSel(); };
    out.querySelectorAll('[data-cb]').forEach(x => x.onchange = totSel);
    totSel();
    if ($('cnContab')) $('cnContab').onclick = () => {
      const ids = [...out.querySelectorAll('[data-cb]:checked')].map(x => x.dataset.cb), partidas = e.pendB.filter(b => ids.includes(b.id));
      const contra = String($('cnCtra').value || '').trim().split(' ')[0];
      if (contra && !(esAuxiliar(contra) && idxCuentas()[contra])) return fail(new Error(`La cuenta ${contra} no es una auxiliar de 8 dígitos del plan de cuentas.`));
      if (!partidas.length) return fail(new Error('Marca las partidas que vas a contabilizar.'));
      // Tercero: el que trae el NIT en la descripción, o el que más se usa en las notas sobre esta cuenta (normalmente el banco).
      const cuenta_ = {}; libroTodo.filter(x => x.origen === 'comp' && x.tercero_id).forEach(x => { cuenta_[x.tercero_id] = (cuenta_[x.tercero_id] || 0) + 1; });
      const usual = Object.entries(cuenta_).sort((a, b) => b[1] - a[1])[0]?.[0] || '';
      const porNit = b => { const n = `${b.descripcion} ${b.referencia}`.match(/\b(\d{6,10})\b/g) || []; return S.d.terceros.find(t => n.includes(String(t.numero)))?.id || ''; };
      const fecha = partidas.reduce((f, b) => b.fecha > f ? b.fecha : f, partidas[0].fecha);
      const conc1 = new Set(partidas.map(conceptoBanco)).size === 1 ? conceptoBanco(partidas[0]) : '';
      S.compBorrador = { tipo: 'CC', fecha: fecha < inicioMes(p) ? finMes(p) : fecha, descripcion: `Conciliación bancaria ${mesTxt(p).toLowerCase()} · ${cuenta}${conc1 ? ' · ' + conc1 : ''}`, volver: '#/conciliacion',
        lineas: lineasContabilizar(partidas, cuenta, { cuentas: S.d.cuentas, tercero: usual, terceroDe: porNit, contra, terceroFijo: $('cnTer').value, agrupar: $('cnAgr').checked }) };
      location.hash = '#/compnuevo?tipo=CC';
    };
  }
  $('cnCsv').onclick = () => descargar(`conciliacion-${cuenta}-${p}.csv`, csvTxt([
    ['Conciliación bancaria', `${cuenta} ${nomCta(cuenta)}`, mesTxt(p)], [],
    ['Saldo final del extracto', nCsv(e.saldoExtracto)], ['(+) Consignaciones en tránsito', nCsv(e.transito)], ['(−) Cheques y pagos no cobrados', nCsv(-e.noCobrados)], ['Saldo conciliado según el banco', nCsv(e.segunBanco)], [],
    ['Saldo final del libro auxiliar', nCsv(e.saldoLibros)], ['(+) Notas crédito del banco sin contabilizar', nCsv(e.ncBanco)], ['(−) Notas débito del banco sin contabilizar', nCsv(-e.ndBanco)], ['Saldo conciliado según libros', nCsv(e.segunLibros)], ['Diferencia', nCsv(e.diferencia)], [],
    ['Partida', 'Fecha', 'Tipo', 'Valor'],
    ...e.pendL.map(x => [x.ref, x.fecha, 'Solo en libros', nCsv(x.valor)]), ...e.pendB.map(b => [`${b.descripcion} ${b.referencia || ''}`.trim(), b.fecha, 'Solo en el banco', nCsv(valorBanco(b))])]));
}

/* ---------- Bancos ---------- */
// Mis bancos (tarjeta por cuenta 1110/1120 con sus datos) y operaciones bancarias (comprobante NB). Todos los planes.
const bancoCfg = () => datosBancos(emp()?.contabilidad);
const cuentasBanco = () => cuentasAux().filter(c => esCuentaBanco(c.codigo));
const nomBanco = cod => { const b = bancoCfg()[cod]; return b?.banco ? `${b.banco} ${TIPOS_CUENTA[b.tipo || tipoDeCuenta(cod)].nombre.toLowerCase()}${b.numero ? ' ' + numeroCorto(b.numero) : ''}` : `${cod} ${nomCta(cod)}`; };
const iniciales = t => String(t || '').split(/\s+/).filter(w => /^[A-ZÁÉÍÓÚÑ0-9]/i.test(w) && !/^(de|del|la|el|banco)$/i.test(w)).slice(0, 2).map(w => w[0].toUpperCase()).join('') || 'B';
const faltaSqlNB = e => /comprobantes_tipo_check|violates check/i.test(e.message) ? new Error('Falta correr en Supabase el archivo supabase/052_notas_bancarias.sql para guardar notas bancarias.') : e;

function vBancos(m) {
  const P = hoy().slice(0, 7), ant = mesAnterior(P), ms = movs(), cfg = bancoCfg(), ctas = cuentasBanco();
  const conConc = tieneModulo(S.plan, 'conciliacion') && !apagadoEnCuenta('conciliacion');
  // Las auxiliares sin datos de banco y sin ningún movimiento (las que trae el plan) no se muestran.
  const usadas = new Set(ms.map(x => x.cuenta));
  const filas = ctas.filter(c => cfg[c.codigo] || usadas.has(c.codigo)).map(c => ({ c, b: cfg[c.codigo] || null, r: resumenCuenta(ms, c.codigo, hoy(), P), conc: concs().find(x => x.cuenta === c.codigo && x.periodo === ant) }));
  const tot = k => r2(filas.reduce((s, f) => s + f.r[k], 0));
  const tarjeta = ({ c, b, r, conc }) => `<article class="panel stack banco-card">
    <div class="bc-top"><span class="bc-logo" aria-hidden="true">${esc(iniciales(b?.banco || c.nombre))}</span><div class="grow"><b>${esc(b?.banco || c.nombre)}</b><small>${esc(TIPOS_CUENTA[b?.tipo || tipoDeCuenta(c.codigo)].nombre)}${b?.numero ? ' · ' + esc(numeroCorto(b.numero)) : ''}</small></div>
      <button type="button" class="ghost sm" data-edit="${c.codigo}">${b?.banco ? 'Editar' : 'Completar datos'}</button></div>
    <div class="bc-saldo"><small>Saldo a hoy</small><b class="mono ${r.saldo < 0 ? 'neg' : ''}">${money(r.saldo)}</b></div>
    <div class="bc-mes"><span>Entradas del mes<b class="mono">${money(r.entradas)}</b></span><span>Salidas del mes<b class="mono">${money(r.salidas)}</b></span></div>
    <div class="bc-tags">${!b?.tercero_id ? '<span class="tag warn">Sin tercero del banco</span>' : ''}${conConc ? (conc?.estado === 'cerrada' ? `<span class="tag ok">${esc(mesTxt(ant))} conciliado</span>` : `<span class="tag">${esc(mesTxt(ant))} sin conciliar</span>`) : ''}${r.saldo < 0 ? '<span class="tag bad">Sobregiro</span>' : ''}</div>
    <div class="bc-acc"><a class="btn sm" href="#/auxiliar?cuenta=${c.codigo}">Movimientos</a><button type="button" class="sm primary" data-op="${c.codigo}">Nueva operación</button>
      ${conConc ? `<button type="button" class="sm" data-ext="${c.codigo}">Subir extracto</button><button type="button" class="sm" data-conc="${c.codigo}">Conciliar</button>` : ''}</div>
    <small class="hint mono">${c.codigo} · ${esc(c.nombre)}</small></article>`;
  m.innerHTML = `<header class="vhead"><div><h2>Mis bancos</h2><p class="sub">Cada cuenta bancaria con su saldo, lo que entró y salió en el mes y si ya está conciliada.</p></div>
    <div class="row"><a class="btn" href="#/bancoops">Operaciones bancarias</a><button class="primary" id="bkNueva">Nueva cuenta bancaria</button></div></header>
    ${filas.length ? `<div class="kpis"><div class="kpi"><span>Total en bancos</span><b class="mono">${money(tot('saldo'))}</b></div><div class="kpi"><span>Entradas de ${esc(mesTxt(P).toLowerCase())}</span><b class="mono">${money(tot('entradas'))}</b></div><div class="kpi"><span>Salidas de ${esc(mesTxt(P).toLowerCase())}</span><b class="mono">${money(tot('salidas'))}</b></div></div>
    <div class="banco-grid">${filas.map(tarjeta).join('')}</div>`
    : '<section class="panel stack"><p class="muted">Todavía no hay cuentas bancarias. Crea la primera: AGAsoft le abre su cuenta auxiliar en el plan de cuentas (1110 corriente o 1120 ahorros).</p></section>'}`;
  $('bkNueva').onclick = () => formBanco();
  m.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => formBanco(b.dataset.edit));
  m.querySelectorAll('[data-op]').forEach(b => b.onclick = () => elegirOperacion(b.dataset.op));
  m.querySelectorAll('[data-ext]').forEach(b => b.onclick = () => { bmOpc.cuenta = b.dataset.ext; bmOpc.sel = {}; location.hash = '#/movbanco'; });
  m.querySelectorAll('[data-conc]').forEach(b => b.onclick = () => { concOpc.cuenta = b.dataset.conc; concOpc.periodo = ant; location.hash = '#/conciliacion'; });
}

// Crear una cuenta bancaria (abre la auxiliar) o completar los datos de una que ya existe.
function formBanco(cod) {
  const b = cod ? bancoCfg()[cod] || {} : {}, nueva = !cod;
  const enLista = BANCOS_CO.some(x => x.nombre === b.banco);
  const nitDe = nom => BANCOS_CO.find(x => x.nombre === nom)?.nit || '';
  const terDeNit = nit => nit ? S.d.terceros.find(t => String(t.numero).replace(/\D/g, '') === nit)?.id || '' : '';
  const f = dialogo(`<h2>${nueva ? 'Nueva cuenta bancaria' : `Cuenta ${esc(cod)}`}</h2>
    ${nueva ? '' : `<p class="hint">${esc(nomCta(cod))}</p>`}
    <div class="grid2"><div><label for="f_banco">Banco</label><select id="f_banco" name="banco"><option value="">Escoge…</option>${BANCOS_CO.map(x => `<option ${x.nombre === (enLista ? b.banco : b.banco ? 'Otro' : '') ? 'selected' : ''}>${esc(x.nombre)}</option>`).join('')}</select></div>
    <div id="otroW" ${enLista || !b.banco ? 'hidden' : ''}>${campo('otro', 'Nombre del banco', enLista ? '' : b.banco || '', 'maxlength="60"')}</div></div>
    <div class="grid2">${nueva ? campoSel('tipo', 'Tipo de cuenta', Object.entries(TIPOS_CUENTA).map(([k, v]) => [k, v.nombre]), 'ahorros') : `<div><label>Tipo de cuenta</label><p>${TIPOS_CUENTA[tipoDeCuenta(cod)].nombre}</p></div>`}
    ${campo('numero', 'Número de la cuenta', b.numero || '', 'maxlength="30" inputmode="numeric" class="mono" placeholder="Ej.: 123-456789-00"')}</div>
    <div><label for="f_ter">Tercero del banco <span class="hint">(va en las notas bancarias)</span></label><select id="f_ter" name="tercero">${optsTerceros(b.tercero_id || '')}</select></div>
    <div id="nitW" class="grid2"><div><label for="f_nit">O crear el tercero con este NIT</label><input id="f_nit" name="nit" class="mono" inputmode="numeric" maxlength="12" value="" placeholder="Sin dígito de verificación"></div><p class="hint">Si no escoges tercero y escribes el NIT, se crea el tercero del banco. Revisa que el NIT sea el correcto.</p></div>
    ${nueva ? '<p class="hint">Se abre una cuenta auxiliar en 1110 (corriente) o 1120 (ahorros) con el nombre del banco.</p>' : ''}${pie(nueva ? 'Crear cuenta' : 'Guardar')}`, async fd => {
    let banco = String(fd.get('banco') || ''); if (banco === 'Otro') banco = String(fd.get('otro') || '').trim();
    if (!banco) throw new Error('Escoge el banco.');
    const numero = String(fd.get('numero') || '').trim();
    let tercero_id = String(fd.get('tercero') || '');
    const nit = String(fd.get('nit') || '').replace(/\D/g, '');
    if (!tercero_id && nit) {
      tercero_id = terDeNit(nit);
      if (!tercero_id) {
        const t = await store.save('terceros', { empresa_id: S.eid, tipo_id: '31', numero: nit, dv: String(dvOf(nit)), nombre: banco.toUpperCase(), direccion: '', ciudad: '', telefono: '', correo: '', plazo_dias: 0, responsable_iva: true, retefuente_pct: 0, reteiva_pct: 0, reteica_milaje: 0, es_proveedor: true });
        tercero_id = t.id;
      }
    }
    let cuenta = cod;
    const tipo = nueva ? String(fd.get('tipo')) : tipoDeCuenta(cod);
    if (nueva) {
      cuenta = siguienteAuxiliar(TIPOS_CUENTA[tipo].subcuenta, S.d.cuentas);
      if (!cuenta) throw new Error('La subcuenta ya tiene 99 cuentas: crea la nueva a mano en Plan de cuentas.');
      const padres = cuentasQueFaltan([cuenta], S.d.cuentas, naturalezaCta, rubroPorDefecto).filter(c => c.codigo !== cuenta);
      if (padres.length) await store.saveMany('cuentas', padres.map(c => ({ ...c, empresa_id: S.eid })));
      const nombre = `${banco} ${TIPOS_CUENTA[tipo].nombre.toLowerCase()}${numero ? ' ' + numero.replace(/\D/g, '').slice(-4) : ''}`.slice(0, 120);
      await store.save('cuentas', { empresa_id: S.eid, codigo: cuenta, nombre, naturaleza: 'D', niif_rubro: rubroPorDefecto(cuenta), niif_codigo: '', activa: true });
    }
    await guardarContab('bancos', { ...bancoCfg(), [cuenta]: { banco, tipo, numero, tercero_id } });
    toast(nueva ? `Cuenta ${cuenta} creada.` : 'Datos guardados.'); route();
  });
  const selB = f.querySelector('[name=banco]'), ter = f.querySelector('[name=tercero]'), nitI = f.querySelector('[name=nit]');
  const sinc = () => { $('nitW').hidden = !!ter.value; };
  selB.onchange = () => {
    $('otroW').hidden = selB.value !== 'Otro';
    const nit = nitDe(selB.value), t = terDeNit(nit);
    if (t) ter.value = t; else if (!b.tercero_id) { ter.value = ''; nitI.value = nit; }
    sinc();
  };
  ter.onchange = sinc; sinc();
}

// Escoger qué operación hacer sobre una cuenta.
function elegirOperacion(cuenta) {
  const f = dialogo(`<h2>Nueva operación</h2><p class="hint">${esc(nomBanco(cuenta))}</p>
    <div class="cfg-grid">${Object.entries(OPERACIONES).map(([k, o]) => `<div class="cfg-tile"><button type="button" class="cfg-main" data-o="${k}">${ico(o.ico)}<span class="cfg-t"><b>${esc(o.nombre)}</b><small>${esc(o.desc)}</small></span><span class="cfg-arrow" aria-hidden="true">›</span></button></div>`).join('')}</div>
    <div class="row end"><button value="cancel" formnovalidate class="ghost">Cerrar</button></div>`, () => {}, { ancho: true });
  f.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { $('dlg').close(); setTimeout(() => dialogoOperacion(b.dataset.o, cuenta), 0); });
}

const gmfIds = () => comps().filter(c => c.tipo === 'NB' && c.estado !== 'anulado' && (c.lineas || []).some(l => l.nb === 'gmf')).map(c => c.id);

function dialogoOperacion(op, cuentaPre) {
  const O = OPERACIONES[op], ctas = cuentasBanco(), cfg = bancoCfg();
  if (!ctas.length) { fail(new Error('Primero crea una cuenta bancaria en Mis bancos.')); return; }
  const cuenta0 = ctas.some(c => c.codigo === cuentaPre) ? cuentaPre : ctas[0].codigo;
  const cajas = cuentasAux().filter(c => /^1105/.test(c.codigo));
  const optsBan = (sel, sin) => ctas.filter(c => c.codigo !== sin).map(c => `<option value="${c.codigo}" ${c.codigo === sel ? 'selected' : ''}>${esc(nomBanco(c.codigo))}${cfg[c.codigo]?.banco ? ` · ${c.codigo}` : ''}</option>`).join('');
  const terDe = cod => cfg[cod]?.tercero_id || terceroEmpresa();
  const f = dialogo(`<h2>${esc(O.nombre)}</h2><p class="hint">${esc(O.desc)}. Se guarda como nota bancaria y queda en el auxiliar del banco.</p>
    <div class="grid2">${campo('fecha', 'Fecha', hoy(), 'type="date" required')}${campo('valor', op === 'intganados' ? 'Intereses (antes de retención)' : 'Valor', '', 'type="number" min="0" step="0.01" class="mono" required')}</div>
    <div class="grid2"><div><label for="f_cuenta">${op === 'transferencia' ? 'Sale de' : 'Cuenta del banco'}</label><select id="f_cuenta" name="cuenta">${optsBan(cuenta0)}</select></div>
    ${op === 'transferencia' ? `<div><label for="f_destino">Entra a</label><select id="f_destino" name="destino">${optsBan(ctas.find(c => c.codigo !== cuenta0)?.codigo, '')}</select></div>` : ''}
    ${['consignacion', 'retiro'].includes(op) ? `<div><label for="f_caja">Caja</label><select id="f_caja" name="caja">${cajas.map(c => `<option value="${c.codigo}" ${c.codigo === param().caja ? 'selected' : ''}>${c.codigo} · ${esc(c.nombre)}</option>`).join('')}</select></div>` : ''}
    ${O.cuenta ? `<div><label for="f_contra">${op === 'intganados' ? 'Cuenta del ingreso' : 'Cuenta del gasto'}</label><input id="f_contra" name="contra" list="ctasNB" class="mono" value="${O.cuenta}" autocomplete="off"><small class="hint" id="contraNom"></small></div>` : ''}</div>
    ${op === 'intganados' ? `<div class="grid2">${campo('retencion', 'Retención en la fuente que hizo el banco', '', 'type="number" min="0" step="0.01" class="mono"')}${campo('cuentaRet', 'Cuenta de la retención', '13551501', 'list="ctasNB" class="mono" autocomplete="off"')}</div>` : ''}
    ${op === 'gmf' ? `<div class="stack" id="gmfW"></div>` : ''}
    <div><label for="f_tercero">Tercero <span class="hint">(obligatorio; normalmente el banco)</span></label><select id="f_tercero" name="tercero">${optsTerceros(terDe(cuenta0))}</select><small class="hint" id="terHint"></small></div>
    ${campo('detalle', 'Detalle', O.nombre, 'maxlength="200"')}
    <datalist id="ctasNB">${optsLista(cuentasAux())}</datalist>${pie('Guardar')}`, async fd => {
    const d = Object.fromEntries(['fecha', 'valor', 'cuenta', 'destino', 'caja', 'contra', 'retencion', 'cuentaRet', 'tercero', 'detalle'].map(k => [k, String(fd.get(k) ?? '').trim().split(' ')[0]]));
    d.detalle = String(fd.get('detalle') || '').trim(); d.op = op;
    if (op === 'transferencia') d.terceroDestino = cfg[d.destino]?.tercero_id || d.tercero;
    const errs = erroresOperacion(d, esCuentaBanco); if (errs.length) throw new Error(errs.join(' '));
    const lineas = lineasOperacion(d).map(l => ({ ...l, nb: op }));
    const sinTer = lineas.find(l => !l.tercero_id); if (sinTer) throw new Error('Cada línea necesita tercero.');
    const faltan = cuentasQueFaltan(lineas.map(l => l.cuenta), S.d.cuentas, naturalezaCta, rubroPorDefecto);
    const descripcion = `${O.nombre} · ${nomBanco(d.cuenta)}${op === 'transferencia' ? ' → ' + nomBanco(d.destino) : ''}`.slice(0, 300);
    // Con centros de costo y una cuenta de gasto que los pide: se termina en el editor para escoger el centro.
    if (erroresCC(lineas, ccCfg(), centros()).length) {
      if (faltan.length) await store.saveMany('cuentas', faltan.map(c => ({ ...c, empresa_id: S.eid })));
      if (faltan.length) await cargarEmpresa();
      S.compBorrador = { tipo: 'NB', fecha: d.fecha, descripcion, volver: '#/bancoops', lineas };
      toast('Escoge el centro de costo de la línea del gasto y guarda.'); location.hash = '#/compnuevo?tipo=NB'; return;
    }
    if (faltan.length) await store.saveMany('cuentas', faltan.map(c => ({ ...c, empresa_id: S.eid })));
    let g; try { g = await store.save('comprobantes', { empresa_id: S.eid, tipo: 'NB', numero: siguienteComp('NB'), fecha: d.fecha, descripcion, lineas, estado: 'contabilizado' }); } catch (e) { throw faltaSqlNB(e); }
    await cargarEmpresa(); toast(`${nomComp(g)} guardada.`); route();
  }, { ancho: true });
  const q = n => f.querySelector(`[name=${n}]`);
  const nomC = () => { if ($('contraNom')) $('contraNom').textContent = nomCta(q('contra').value.trim().split(' ')[0]); };
  if (q('contra')) { q('contra').oninput = nomC; nomC(); }
  const pintarGmf = () => {
    if (!$('gmfW')) return;
    const p = (q('fecha').value || hoy()).slice(0, 7), r = baseGmf(movs(), q('cuenta').value, p, gmfIds());
    $('gmfW').innerHTML = `<p class="hint">Salidas de ${esc(mesTxt(p).toLowerCase())} en esta cuenta: <b class="mono">${money(r.base)}</b> × ${TARIFA_GMF * 1000} por mil = <b class="mono">${money(r.gmf)}</b>${r.ya ? ` · ya contabilizado este mes: <b class="mono">${money(r.ya)}</b>` : ''}.</p>
      <p class="hint">Es un cálculo de referencia: usa el valor que trae el extracto. Las cuentas marcadas como exentas o los traslados entre cuentas del mismo titular en el mismo banco no pagan.</p>
      <div class="row"><button type="button" class="sm" id="gmfUsar" ${r.gmf - r.ya > 0 ? '' : 'disabled'}>Usar ${money(Math.max(0, r2(r.gmf - r.ya)))}</button></div>`;
    $('gmfUsar').onclick = () => { q('valor').value = Math.max(0, r2(r.gmf - r.ya)); };
  };
  const hintTer = () => { $('terHint').textContent = cfg[q('cuenta').value]?.tercero_id ? '' : 'Esta cuenta no tiene tercero del banco: complétalo en Mis bancos y saldrá solo la próxima vez.'; };
  q('cuenta').onchange = () => { q('tercero').value = terDe(q('cuenta').value); hintTer(); pintarGmf(); };
  hintTer();
  q('fecha').onchange = pintarGmf; pintarGmf();
}

function vBancoOps(m, qs) {
  let q = '', per = qs?.get('mes') || '';
  const ctas = cuentasBanco();
  m.innerHTML = `<header class="vhead"><div><h2>Operaciones bancarias</h2><p class="sub">Transferencias entre cuentas, consignaciones, retiros y las notas del banco: GMF, comisiones e intereses. Cada una queda como nota bancaria.</p></div>
    <div class="row"><a class="btn" href="#/bancos">Mis bancos</a></div></header>
    ${ctas.length ? `<section class="cfg-g"><h3>Nueva operación</h3><div class="cfg-grid">${Object.entries(OPERACIONES).map(([k, o]) => `<div class="cfg-tile"><button type="button" class="cfg-main" data-o="${k}">${ico(o.ico)}<span class="cfg-t"><b>${esc(o.nombre)}</b><small>${esc(o.desc)}</small></span><span class="cfg-arrow" aria-hidden="true">›</span></button></div>`).join('')}</div></section>`
    : '<section class="panel"><p class="muted">Primero crea una cuenta bancaria en <a href="#/bancos">Mis bancos</a>.</p></section>'}
    <section class="stack"><div class="vhead"><h3>Notas bancarias</h3></div>
    <div class="row filters"><input id="q" type="search" placeholder="Buscar por número, banco o detalle"><input id="per" type="month" value="${per}" aria-label="Mes"></div>
    <section class="panel" id="lst"></section></section>`;
  m.querySelectorAll('[data-o]').forEach(b => b.onclick = () => dialogoOperacion(b.dataset.o));
  const pintar = () => {
    const l = comps().filter(c => c.tipo === 'NB' && (!per || String(c.fecha).startsWith(per)) && (!q || `${c.numero} ${c.descripcion} ${(c.lineas || []).map(x => `${x.cuenta} ${x.detalle}`).join(' ')}`.toLowerCase().includes(q)))
      .sort((a, b) => b.fecha.localeCompare(a.fecha) || b.numero - a.numero);
    const tipoDe = c => OPERACIONES[(c.lineas || []).find(x => x.nb)?.nb]?.corto || 'Nota bancaria';
    $('lst').innerHTML = l.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Fecha</th><th>Número</th><th>Operación</th><th>Descripción</th><th class="r">Valor</th><th></th></tr></thead><tbody>
      ${l.map(c => `<tr class="click ${c.estado === 'anulado' ? 'muted' : ''}" data-go="#/comp/${c.id}"><td class="nowrap">${fFecha(c.fecha)}</td><td class="nowrap mono"><a href="#/comp/${c.id}">NB ${esc(preInt('NB'))}${c.numero}</a></td><td>${esc(tipoDe(c))}</td><td>${esc(c.descripcion)}</td><td class="r mono">${money(valorComp(c))}</td><td>${c.estado === 'anulado' ? '<span class="tag bad">Anulada</span>' : ''}</td></tr>`).join('')}</tbody></table></div>`
      : `<p class="muted">${q || per ? 'Ninguna nota bancaria coincide.' : 'Todavía no hay notas bancarias.'}</p>`;
  };
  $('q').oninput = () => { q = $('q').value.trim().toLowerCase(); pintar(); };
  $('per').onchange = () => { per = $('per').value; pintar(); };
  pintar();
}

/* ---------- Movimientos del banco ---------- */
// Se sube el archivo del banco, se confirman las columnas y cada movimiento se contabiliza (egreso, recibo de caja o comprobante).
// Cada movimiento es una fila de movimientos_banco (supabase/051_movimientos_banco.sql), aparte de la conciliación bancaria.
const movsBanco = () => S.d?.movimientos_banco || [];
const faltaSqlMB = e => /movimientos_banco/.test(e.message) && /exist|schema|relation|find|column/i.test(e.message) ? new Error('Falta correr en Supabase el archivo supabase/051_movimientos_banco.sql para guardar los movimientos del banco.') : e;
const bmOpc = { cuenta: '', periodo: '', ver: 'pend', sel: {}, mapa: null, rows: null, archivo: '', m: null };
const MAPA_KEY = 'agasoft-mapa-banco';
const mapaGuardado = cta => { try { return JSON.parse(localStorage.getItem(MAPA_KEY) || '{}')[`${S.eid}|${cta}`] || null; } catch (_) { return null; } };
const guardarMapa = (cta, m) => { try { const t = JSON.parse(localStorage.getItem(MAPA_KEY) || '{}'); t[`${S.eid}|${cta}`] = m; localStorage.setItem(MAPA_KEY, JSON.stringify(t)); } catch (_) { /* sin almacenamiento */ } };
const terTxt = t => t ? `${t.nombre} · ${fmtNit(t.numero)}` : '';
const terDeTxt = v => { const s = String(v || '').trim(); if (!s) return ''; return S.d.terceros.find(t => terTxt(t) === s)?.id || S.d.terceros.find(t => String(t.numero) === s.replace(/\D/g, '') && s.replace(/\D/g, ''))?.id || ''; };
const sinDigitos = s => String(s || '').toLowerCase().replace(/[0-9]/g, '').replace(/\s+/g, ' ').trim();
// Documentos que pueden contabilizar un movimiento; 'libro' = cualquier documento ya contabilizado (cuando el movimiento ya estaba registrado).
const docsBanco = () => ({ compras: compras(), documentos: S.d.documentos || [], comprobantes: comps(), libro: [...new Set(movs().map(x => x.doc_id).filter(Boolean))].map(id => ({ id })) });
const refDocBanco = (t, d) => t === 'libro' ? d.ref : t === 'compras' ? `CE ${d.numero}` : t === 'documentos' ? nomDoc(d) : nomComp(d);
const hrefDocBanco = x => { const t = x.t === 'libro' ? (compraById(x.id) ? 'compras' : S.d.documentos.some(d => d.id === x.id) ? 'documentos' : comps().some(c => c.id === x.id) ? 'comprobantes' : '') : x.t; return t === 'compras' ? '#/compra/' + x.id : t === 'documentos' ? '#/doc/' + x.id : t === 'comprobantes' ? '#/comp/' + x.id : '#/auxiliar'; };
// Pendientes (cartera o cuentas por pagar) del tercero para el cruce.
const pendBanco = (accion, tid) => !tid || !ACCIONES[accion]?.cruza ? [] : carteraViva(ACCIONES[accion].cruza).filter(x => x.tercero_id === tid && x.saldo > 0.009);

function vMovBanco(m) {
  bmOpc.m = m;
  const bancos = cuentasAux().filter(c => esCuentaBanco(c.codigo));
  const cab = `<header class="vhead"><div><h2>Movimientos del banco</h2><p class="sub">Sube el archivo del banco y contabiliza cada movimiento: gasto directo, pago a proveedor, pago de cliente o comprobante contable.</p></div></header>`;
  if (!bancos.length) { m.innerHTML = cab + '<p class="muted">No hay cuentas de bancos (auxiliares de 1110 o 1120) en el plan de cuentas. Créalas en Plan de cuentas.</p>'; return; }
  if (!bancos.some(c => c.codigo === bmOpc.cuenta)) bmOpc.cuenta = bancos[0].codigo;
  if (!bmOpc.periodo) bmOpc.periodo = hoy().slice(0, 7);
  m.innerHTML = cab + `<div class="row filters"><div class="grow"><label for="bmCta">Cuenta de banco</label><select id="bmCta">${bancos.map(c => `<option value="${c.codigo}" ${c.codigo === bmOpc.cuenta ? 'selected' : ''}>${c.codigo} · ${esc(c.nombre)}</option>`).join('')}</select></div>
      <div><label for="bmMes">Mes</label><input id="bmMes" type="month" value="${bmOpc.periodo}"></div>
      <div class="row"><label class="btn primary">Subir archivo del banco<input type="file" id="bmFile" accept=".xlsx,.csv,text/csv" hidden></label><button id="bmPlt" class="ghost">Plantilla</button></div></div>
    <section id="bmMap" class="stack"></section><section id="bmOut" class="stack"></section>
    <datalist id="bmTer">${[...S.d.terceros].sort((a, b) => a.nombre.localeCompare(b.nombre)).map(t => `<option value="${esc(terTxt(t))}"></option>`).join('')}</datalist>
    <datalist id="ctasBM">${optsLista(cuentasAux())}</datalist>`;
  $('bmCta').onchange = () => { bmOpc.cuenta = $('bmCta').value; bmOpc.sel = {}; vMovBanco(m); };
  $('bmMes').onchange = () => { if ($('bmMes').value) { bmOpc.periodo = $('bmMes').value; bmOpc.sel = {}; pintarMovBanco(); } };
  $('bmPlt').onclick = () => descargar('plantilla-movimientos-banco.csv', csvTxt([['Fecha', 'Descripción', 'Referencia', 'Entradas', 'Salidas'], ['02/11/2026', 'Transferencia cliente 900123456', '0398', '5200000', ''], ['05/11/2026', 'Pago proveedor 800456789', '', '', '1800000'], ['30/11/2026', 'GMF 4 x 1.000', '', '', '43080']]), false);
  $('bmFile').onchange = async ev => {
    const f = ev.target.files[0]; ev.target.value = ''; if (!f) return;
    try {
      let rows;
      if (/\.xlsx$/i.test(f.name)) rows = await leerXlsx(await f.arrayBuffer());
      else { let txt = await f.text(); if (txt.includes(String.fromCharCode(0xfffd))) txt = new TextDecoder('windows-1252').decode(await f.arrayBuffer()); rows = parseCSV(txt); }
      if (!rows.length) throw new Error('El archivo está vacío.');
      rows = conTitulos(rows); // CSV del banco sin fila de títulos
      const g = mapaGuardado(bmOpc.cuenta), sug = sugerirMapa(rows);
      // El mapa de la última vez sirve si la fila de títulos es la misma; si no, el sugerido.
      bmOpc.rows = rows; bmOpc.archivo = f.name;
      bmOpc.mapa = g && JSON.stringify((rows[g.fila] || []).map(String)) === JSON.stringify(g.titulos || []) ? { ...g } : sug;
      pintarMapaBanco();
    } catch (er) { fail(er); }
  };
  pintarMapaBanco(); pintarMovBanco();
}

// Paso 1: confirmar las columnas del archivo.
function pintarMapaBanco() {
  const box = $('bmMap'); if (!box) return;
  const rows = bmOpc.rows, mp = bmOpc.mapa;
  if (!rows || !mp) { box.innerHTML = ''; return; }
  const head = rows[mp.fila] || [], ncol = Math.max(...rows.slice(0, 40).map(r => r.length));
  const nomCol = i => `${String.fromCharCode(65 + (i % 26))}${i >= 26 ? Math.floor(i / 26) : ''} · ${String(head[i] ?? '').trim() || '(sin título)'}`;
  const selCol = (k, label, opcional) => `<div><label for="bm_${k}">${label}</label><select id="bm_${k}" data-mk="${k}"><option value="-1">${opcional ? '(no tiene)' : '— Escoge —'}</option>${Array.from({ length: ncol }, (_, i) => `<option value="${i}" ${mp[k] === i ? 'selected' : ''}>${esc(nomCol(i))}</option>`).join('')}</select></div>`;
  const r = leerConMapa(rows, mp), falta = faltanEnMapa(mp);
  const ent = r2(r.lineas.reduce((s, b) => s + num(b.credito), 0)), sal = r2(r.lineas.reduce((s, b) => s + num(b.debito), 0));
  const meses = [...new Set(r.lineas.map(b => b.fecha.slice(0, 7)))].sort();
  box.innerHTML = `<section class="panel stack"><div class="vhead"><div><h3>Columnas del archivo</h3><p class="hint">${esc(bmOpc.archivo)} · confirma qué trae cada columna. Queda guardado para la próxima vez con esta cuenta.</p></div><button id="bmMapX" class="ghost">Cancelar</button></div>
    <div class="row filters"><div><label for="bm_fila">Fila de los títulos</label><select id="bm_fila">${rows.slice(0, 30).map((f, i) => `<option value="${i}" ${i === mp.fila ? 'selected' : ''}>${i + 1}: ${esc(f.filter(x => String(x).trim()).slice(0, 4).join(' | ').slice(0, 60))}</option>`).join('')}</select></div>
      <div><label>¿Cómo vienen los valores?</label><div class="seg" role="tablist"><button type="button" data-modo="dos" aria-selected="${mp.modo === 'dos'}">Entradas y salidas en columnas separadas</button><button type="button" data-modo="signo" aria-selected="${mp.modo === 'signo'}">Una columna con + y −</button></div></div></div>
    <div class="grid3">${selCol('fecha', 'Fecha')}${selCol('descripcion', 'Descripción', true)}${selCol('referencia', 'Referencia', true)}
      ${mp.modo === 'dos' ? selCol('entrada', 'Entradas (consignaciones, abonos)', true) + selCol('salida', 'Salidas (retiros, pagos, cargos)', true) : selCol('valor', 'Valor (+ entra, − sale)')}
      <div><label class="bm-todos"><input type="checkbox" id="bm_inv" ${mp.invertir ? 'checked' : ''}> ${mp.modo === 'dos' ? 'Las columnas vienen al revés' : 'El signo viene al revés (− entra, + sale)'}</label></div></div>
    ${falta.length ? `<p class="err">Falta escoger ${falta.join(' y ')}.</p>` : `
    <section class="kpis"><div class="kpi"><span>Movimientos</span><b>${r.lineas.length}</b></div><div class="kpi"><span>Entradas</span><b class="mono">${money(ent)}</b></div><div class="kpi"><span>Salidas</span><b class="mono">${money(sal)}</b></div><div class="kpi"><span>Meses</span><b>${meses.length}</b><small>${meses.map(mesTxt).join(', ')}</small></div></section>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Fecha</th><th>Descripción</th><th>Referencia</th><th class="r">Entra</th><th class="r">Sale</th></tr></thead><tbody>
      ${r.lineas.slice(0, 8).map(b => `<tr><td class="nowrap">${fCor(b.fecha)}</td><td>${esc(b.descripcion)}</td><td>${esc(b.referencia)}</td><td class="r mono">${b.credito ? money(b.credito) : ''}</td><td class="r mono">${b.debito ? money(b.debito) : ''}</td></tr>`).join('')}
      ${r.lineas.length > 8 ? `<tr><td colspan="5" class="muted">… y ${r.lineas.length - 8} más</td></tr>` : ''}</tbody></table></div>
    ${r.errores.length ? `<p class="hint">${r.errores.length} filas no se toman: ${esc(r.errores.slice(0, 3).join(' '))}</p>` : ''}
    <div class="row end"><button id="bmCargar" class="primary" ${r.lineas.length ? '' : 'disabled'}>Cargar ${r.lineas.length} movimientos</button></div>`}</section>`;
  const repintar = () => pintarMapaBanco();
  $('bmMapX').onclick = () => { bmOpc.rows = bmOpc.mapa = null; repintar(); };
  $('bm_fila').onchange = () => { const f = Number($('bm_fila').value); bmOpc.mapa = { ...sugerirMapa(rows, f), modo: mp.modo, invertir: mp.invertir }; if (bmOpc.mapa.modo === 'dos' && bmOpc.mapa.entrada < 0 && bmOpc.mapa.salida < 0 && bmOpc.mapa.valor >= 0) bmOpc.mapa.modo = 'signo'; repintar(); };
  box.querySelectorAll('[data-modo]').forEach(b => b.onclick = () => { mp.modo = b.dataset.modo; repintar(); });
  box.querySelectorAll('[data-mk]').forEach(s => s.onchange = () => { mp[s.dataset.mk] = Number(s.value); repintar(); });
  $('bm_inv').onchange = () => { mp.invertir = $('bm_inv').checked; repintar(); };
  if ($('bmCargar')) $('bmCargar').onclick = async () => {
    try {
      $('bmCargar').disabled = true;
      guardarMapa(bmOpc.cuenta, { ...mp, titulos: (rows[mp.fila] || []).map(String) });
      const res = await cargarLineasBanco(bmOpc.cuenta, r.lineas);
      bmOpc.rows = bmOpc.mapa = null;
      if (res.meses.length && !res.meses.includes(bmOpc.periodo)) bmOpc.periodo = res.meses[0];
      vMovBanco(bmOpc.m);
      toast(`${res.nuevas} movimientos cargados${res.repetidas ? `; ${res.repetidas} ya estaban` : ''}.`);
    } catch (er) { fail(er); if ($('bmCargar')) $('bmCargar').disabled = false; }
  };
}
// Guarda los movimientos nuevos de la cuenta (sin repetir los que ya estaban).
async function cargarLineasBanco(cuenta, lineas) {
  const igual = (a, b) => a.fecha === b.fecha && r2(a.debito) === r2(b.debito) && r2(a.credito) === r2(b.credito) && String(a.descripcion || '') === String(b.descripcion || '') && String(a.referencia || '') === String(b.referencia || '');
  const ya = movsBanco().filter(x => x.cuenta === cuenta), usadas = new Set(), add = [];
  let repetidas = 0;
  // Dentro del mismo archivo dos movimientos iguales son dos (p. ej. dos GMF del mismo valor el mismo día): solo se quitan los que ya estaban.
  for (const b of lineas) { const i = ya.findIndex((x, k) => !usadas.has(k) && igual(x, b)); if (i >= 0) { usadas.add(i); repetidas++; } else add.push(b); }
  if (add.length) {
    try { await store.saveMany('movimientos_banco', add.map(b => ({ empresa_id: S.eid, cuenta, fecha: b.fecha, descripcion: b.descripcion || '', referencia: b.referencia || '', debito: r2(b.debito), credito: r2(b.credito), archivo: bmOpc.archivo || '' }))); }
    catch (e) { throw faltaSqlMB(e); }
    await cargarEmpresa();
  }
  return { nuevas: add.length, repetidas, meses: [...new Set(lineas.map(b => b.fecha.slice(0, 7)))].sort() };
}

// Lo que se escogió para cada movimiento: lo que el usuario cambió, o lo sugerido (por lo que se hizo antes con una descripción igual, el NIT o la descripción).
function selBanco(b, previos) {
  if (bmOpc.sel[b.id]) return bmOpc.sel[b.id];
  const prev = previos.get(sinDigitos(b.descripcion));
  const porNit = (`${b.descripcion} ${b.referencia}`.match(/\b(\d{6,10})\b/g) || []).map(n => S.d.terceros.find(t => String(t.numero) === n)?.id).find(Boolean) || '';
  const acc = prev && accionesPara(b).includes(prev.accion) ? prev.accion : accionSugerida(b);
  const s = { accion: acc, tercero_id: porNit || prev?.tercero_id || '', cuenta: prev?.cuenta || (ACCIONES[acc].cuenta ? cuentaSugerida(b, S.d.cuentas) : ''), cruces: null };
  return (bmOpc.sel[b.id] = s);
}
// Cruce efectivo: el escogido a mano o el automático por antigüedad.
const crucesDe = (b, s) => s.cruces || cruzarPorAntiguedad(pendBanco(s.accion, s.tercero_id), Math.abs(valorMov(b))).cruces;

function pintarMovBanco() {
  const out = $('bmOut'); if (!out) return;
  const cuenta = bmOpc.cuenta, p = bmOpc.periodo, deCuenta = movsBanco().filter(x => x.cuenta === cuenta);
  const docs = docsBanco(), lin = deCuenta.filter(b => String(b.fecha).slice(0, 7) === p);
  // Lo que ya se hizo antes con cada descripción (en cualquier mes de la cuenta) sirve de sugerencia.
  const previos = new Map(); for (const b of deCuenta) if (b.reg && docVigente(b, docs)) previos.set(sinDigitos(b.descripcion), b.reg);
  const estado = b => docVigente(b, docs) ? 'hecho' : 'pend';
  // Posible duplicado: un movimiento del libro de la cuenta por el mismo valor y fecha cercana que no venga ya de otro movimiento del banco.
  const libro = movimientosLibro(movs(), cuenta), docsAqui = new Set(deCuenta.filter(b => docVigente(b, docs)).map(b => b.doc.id));
  const yaEnLibros = b => libro.find(x => !docsAqui.has(x.doc_id) && Math.abs(x.valor - valorMov(b)) < 0.005 && Math.abs((new Date(x.fecha) - new Date(b.fecha)) / 864e5) <= 3);
  const cuenta_ = k => lin.filter(b => estado(b) === k).length;
  const lista = lin.filter(b => bmOpc.ver === 'todos' || (bmOpc.ver === 'pend' ? estado(b) === 'pend' : estado(b) !== 'pend')).sort((a, b) => a.fecha.localeCompare(b.fecha));
  const ent = r2(lin.reduce((s, b) => s + num(b.credito), 0)), sal = r2(lin.reduce((s, b) => s + num(b.debito), 0));
  if (!lin.length) { out.innerHTML = `<section class="panel"><p class="muted">No hay movimientos del banco de ${mesTxt(p)} en ${esc(cuenta)}. Sube el archivo del banco (Excel o CSV).</p></section>`; return; }
  const fila = b => {
    const st = estado(b), v = valorMov(b);
    const cab = `<div class="bm-cab"><span class="bm-fecha mono">${fCor(b.fecha)}</span><span class="bm-desc">${esc(b.descripcion || 'Movimiento del banco')}${b.referencia ? ` <span class="muted">${esc(b.referencia)}</span>` : ''}</span><b class="bm-val mono ${v > 0 ? 'entra' : 'sale'}">${v > 0 ? '+' : '−'} ${money(Math.abs(v))}</b></div>`;
    if (st === 'hecho') return `<div class="bm-mov hecho">${cab}<div class="bm-ok"><span class="tag ok">${b.doc.t === 'libro' ? 'Ya estaba en libros' : 'Contabilizado'}</span> <a class="mono" href="${hrefDocBanco(b.doc)}">${esc(b.doc.ref)}</a> <span class="muted">${esc(ACCIONES[b.reg?.accion]?.nombre || '')}${b.reg?.tercero_id ? ' · ' + esc(terc(b.reg.tercero_id)?.nombre || '') : ''}</span>${b.doc.t === 'libro' ? ` <button type="button" class="ghost sm" data-bund="${esc(b.id)}" title="No era ese: volver a por contabilizar">Deshacer</button>` : ''}</div></div>`;
    const s = selBanco(b, previos), a = ACCIONES[s.accion], dup = yaEnLibros(b);
    let detalle = '';
    if (a.cuenta) detalle = `<label>Cuenta</label><input data-bk="cuenta" list="ctasBM" class="mono" autocomplete="off" value="${esc(s.cuenta || '')}" placeholder="Código o nombre" aria-label="Cuenta" title="${esc(s.cuenta ? nomCta(s.cuenta) : '')}">${s.cuenta ? `<small class="muted">${esc(nomCta(s.cuenta))}</small>` : ''}`;
    else {
      const pend = pendBanco(s.accion, s.tercero_id), cr = crucesDe(b, s), tot = r2(cr.reduce((t, x) => t + num(x.valor), 0)), resto = r2(Math.abs(v) - tot);
      detalle = `<label>${s.accion === 'cliente' ? 'Facturas que paga' : 'Facturas de compra que paga'}</label>` + (!s.tercero_id ? '<span class="muted">Escoge el tercero</span>' : `<button type="button" class="ghost sm bm-cruce" data-bcr="${esc(b.id)}" title="Cambiar el cruce">${cr.length ? esc(cr.map(x => pend.find(y => y.id === x.id)?.doc?.split(' · ')[0] || '').join(', ')) : pend.length ? 'Sin cruce' : 'Sin documentos pendientes'}${resto > 0.009 ? ` · anticipo ${money(resto)}` : ''} ✎</button>`);
    }
    return `<div class="bm-mov" data-b="${esc(b.id)}"><input type="checkbox" class="bm-chk" data-bchk ${bmOpc.marcadas?.has(b.id) ? 'checked' : ''} aria-label="Marcar">${cab}
      <div class="seg bm-acc">${accionesPara(b).map(k => `<button type="button" data-bacc="${k}" aria-selected="${s.accion === k}" title="Se hace ${esc(ACCIONES[k].doc.toLowerCase())}">${esc(ACCIONES[k].nombre)}</button>`).join('')}</div>
      ${dup ? `<p class="hint bm-dup">¿Ya registrado? <b class="mono">${esc(dup.ref)}</b> por el mismo valor. <button type="button" class="ghost sm" data-bdup="${esc(b.id)}" data-did="${esc(dup.doc_id)}" data-ref="${esc(dup.ref)}">Es ese</button></p>` : ''}
      <div class="bm-campos"><div><label>Tercero</label><input data-bk="tercero" list="bmTer" autocomplete="off" value="${esc(terTxt(terc(s.tercero_id)))}" placeholder="Nombre o NIT" aria-label="Tercero"></div>
        <div>${detalle}</div>
        <div class="bm-btns"><span class="muted">${esc(a.doc)}</span><button type="button" class="primary sm" data-bok="${esc(b.id)}">Contabilizar</button><button type="button" class="ghost sm" data-bx="${esc(b.id)}" aria-label="Quitar movimiento" title="Quitar este movimiento">✕</button></div></div></div>`;
  };
  out.innerHTML = `<section class="kpis"><div class="kpi"><span>Entradas</span><b class="mono">${money(ent)}</b></div><div class="kpi"><span>Salidas</span><b class="mono">${money(sal)}</b></div>
      <button type="button" class="kpi ${bmOpc.ver === 'pend' ? 'on' : ''}" data-ver="pend"><span>Por contabilizar</span><b>${cuenta_('pend')}</b></button>
      <button type="button" class="kpi ${bmOpc.ver === 'hechos' ? 'on' : ''}" data-ver="hechos"><span>Contabilizados</span><b>${cuenta_('hecho')}</b></button>
      <button type="button" class="kpi total ${bmOpc.ver === 'todos' ? 'on' : ''}" data-ver="todos"><span>Todos</span><b>${lin.length}</b></button></section>
    <section class="panel stack"><div class="vhead"><div><h3>${mesTxt(p)} · ${esc(cuenta)} ${esc(nomCta(cuenta))}</h3><p class="hint">Escoge qué es cada movimiento, el tercero y la cuenta (o las facturas que cruza) y dale Contabilizar. Toda línea contable lleva el tercero que escojas.</p></div>
      <div class="row">${cuenta_('pend') && bmOpc.ver !== 'hechos' ? '<label class="bm-todos"><input type="checkbox" id="bmChkAll"> Marcar todos</label>' : ''}<button id="bmTodos" class="primary" ${cuenta_('pend') ? '' : 'disabled'}>Contabilizar marcados</button></div></div>
      <div class="bm-lista">${lista.map(fila).join('') || `<p class="muted">${bmOpc.ver === 'pend' ? 'Todo está contabilizado. ✓' : 'Nada por mostrar.'}</p>`}</div></section>`;
  bmOpc.marcadas ||= new Set();
  out.querySelectorAll('[data-ver]').forEach(x => x.onclick = () => { bmOpc.ver = x.dataset.ver; pintarMovBanco(); });
  const linea = id => lin.find(b => b.id === id);
  if ($('bmChkAll')) $('bmChkAll').onchange = () => { out.querySelectorAll('[data-bchk]').forEach(x => { x.checked = $('bmChkAll').checked; const id = x.closest('[data-b]').dataset.b; if (x.checked) bmOpc.marcadas.add(id); else bmOpc.marcadas.delete(id); }); };
  out.querySelectorAll('[data-bchk]').forEach(x => x.onchange = () => { const id = x.closest('[data-b]').dataset.b; if (x.checked) bmOpc.marcadas.add(id); else bmOpc.marcadas.delete(id); });
  out.querySelectorAll('[data-bacc]').forEach(x => x.onclick = () => {
    const b = linea(x.closest('[data-b]').dataset.b), s = selBanco(b, previos); s.accion = x.dataset.bacc; s.cruces = null;
    if (ACCIONES[s.accion].cuenta && !s.cuenta) s.cuenta = cuentaSugerida(b, S.d.cuentas);
    pintarMovBanco();
  });
  out.querySelectorAll('[data-bk]').forEach(x => x.onchange = () => {
    const b = linea(x.closest('[data-b]').dataset.b), s = selBanco(b, previos);
    if (x.dataset.bk === 'cuenta') { s.cuenta = x.value.trim().split(' ')[0]; x.title = nomCta(s.cuenta); return; }
    const tid = terDeTxt(x.value);
    if (x.value.trim() && !tid) { toast('Ese tercero no existe. Escógelo de la lista o créalo en Terceros.', true); return; }
    s.tercero_id = tid; s.cruces = null; pintarMovBanco();
  });
  out.querySelectorAll('[data-bcr]').forEach(x => x.onclick = () => dialogoCruceBanco(linea(x.dataset.bcr), selBanco(linea(x.dataset.bcr), previos)));
  out.querySelectorAll('[data-bx]').forEach(x => x.onclick = async () => {
    try { await store.remove('movimientos_banco', x.dataset.bx); S.d.movimientos_banco = movsBanco().filter(b => b.id !== x.dataset.bx); pintarMovBanco(); } catch (er) { fail(faltaSqlMB(er)); }
  });
  out.querySelectorAll('[data-bdup]').forEach(x => x.onclick = async () => {
    try { await marcarMovBanco(x.dataset.bdup, { doc: { t: 'libro', id: x.dataset.did, ref: x.dataset.ref }, reg: null }); toast('Marcado como ya registrado.'); pintarMovBanco(); } catch (er) { fail(er); }
  });
  out.querySelectorAll('[data-bund]').forEach(x => x.onclick = async () => {
    try { await marcarMovBanco(x.dataset.bund, { doc: null, reg: null }); pintarMovBanco(); } catch (er) { fail(er); }
  });
  out.querySelectorAll('[data-bok]').forEach(x => x.onclick = async () => {
    x.disabled = true;
    try { const r = await contabilizarBanco(cuenta, linea(x.dataset.bok), selBanco(linea(x.dataset.bok), previos)); await cargarEmpresa(); toast(`Contabilizado: ${r}.`); pintarMovBanco(); }
    catch (er) { fail(er); x.disabled = false; }
  });
  $('bmTodos').onclick = async () => {
    const ids = lista.filter(b => bmOpc.marcadas.has(b.id) && estado(b) === 'pend').map(b => b.id);
    if (!ids.length) return fail(new Error('Marca los movimientos que vas a contabilizar.'));
    $('bmTodos').disabled = true;
    let ok = 0; const errs = [];
    for (const id of ids) {
      const b = movsBanco().find(x => x.id === id);
      try { await contabilizarBanco(cuenta, b, selBanco(b, previos)); ok++; bmOpc.marcadas.delete(id); await cargarEmpresa(); }
      catch (er) { errs.push(`${fCor(b.fecha)} ${b.descripcion || ''}: ${er.message}`); }
    }
    pintarMovBanco();
    if (errs.length) toast(`${ok} contabilizados. ${errs.length} con problemas: ${errs.slice(0, 2).join(' · ')}`, true); else toast(`${ok} movimientos contabilizados.`);
  };
}

// Escoger a mano las facturas que cruza un pago (lo que no se cruce queda como anticipo).
function dialogoCruceBanco(b, s) {
  const pend = pendBanco(s.accion, s.tercero_id), v = Math.abs(valorMov(b)), cr = crucesDe(b, s);
  const val = id => cr.find(x => x.id === id)?.valor || '';
  const f = dialogo(`<h2>${s.accion === 'cliente' ? 'Facturas que paga' : 'Facturas de compra que se pagan'}</h2><p class="hint">${esc(terc(s.tercero_id)?.nombre)} · movimiento de <b class="mono">${money(v)}</b>. Lo que no cruces queda como anticipo.</p>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Documento</th><th>Vence</th><th class="r">Saldo</th><th class="r">Cruzar</th><th></th></tr></thead><tbody>
      ${pend.map(x => `<tr><td>${esc(x.doc)}</td><td class="nowrap">${fCor(x.vence || x.fecha)}</td><td class="r mono">${money(x.saldo)}</td><td><input type="number" step="0.01" min="0" max="${x.saldo}" class="r mono w-val" data-dcr="${esc(x.id)}" value="${val(x.id)}"></td><td><button type="button" class="ghost sm" data-dtodo="${esc(x.id)}" data-saldo="${x.saldo}">Todo</button></td></tr>`).join('') || '<tr><td colspan="5" class="muted">Este tercero no tiene documentos pendientes: todo queda como anticipo.</td></tr>'}
    </tbody></table></div><p id="dcrSum" class="hint"></p>${pie('Usar este cruce')}`, () => {
    const nuevos = [...f.querySelectorAll('[data-dcr]')].map(i => ({ id: i.dataset.dcr, valor: r2(num(i.value)) })).filter(x => x.valor > 0);
    const tot = r2(nuevos.reduce((t, x) => t + x.valor, 0));
    if (tot > v + 0.009) throw new Error(`Lo que cruzas (${money(tot)}) supera el movimiento (${money(v)}).`);
    for (const x of nuevos) { const p = pend.find(y => y.id === x.id); if (x.valor > p.saldo + 0.009) throw new Error(`${p.doc}: supera su saldo (${money(p.saldo)}).`); }
    s.cruces = nuevos; pintarMovBanco();
  });
  const sum = () => { const t = r2([...f.querySelectorAll('[data-dcr]')].reduce((a, i) => a + num(i.value), 0)); $('dcrSum').textContent = `Cruzas ${money(t)}${v - t > 0.009 ? ` · anticipo ${money(r2(v - t))}` : ''}${t - v > 0.009 ? ` · te pasas por ${money(r2(t - v))}` : ''}`; };
  f.addEventListener('input', sum);
  f.querySelectorAll('[data-dtodo]').forEach(x => x.onclick = () => { const i = f.querySelector(`[data-dcr="${CSS.escape(x.dataset.dtodo)}"]`); const ya = r2([...f.querySelectorAll('[data-dcr]')].filter(y => y !== i).reduce((a, y) => a + num(y.value), 0)); i.value = Math.max(0, Math.min(num(x.dataset.saldo), r2(v - ya))); sum(); });
  sum();
}

// Contabiliza un movimiento: guarda el documento y marca la línea del extracto con él. Devuelve la referencia del documento.
async function marcarMovBanco(id, campos) {
  let g; try { g = await store.save('movimientos_banco', { id, ...campos }); } catch (e) { throw faltaSqlMB(e); }
  S.d.movimientos_banco = movsBanco().map(x => x.id === id ? { ...x, ...g } : x);
}
async function contabilizarBanco(cuenta, b, s) {
  if (!b) throw new Error('El movimiento ya no está en el extracto.');
  if (docVigente(b, docsBanco())) throw new Error('Este movimiento ya está contabilizado.');
  const pendientes = pendBanco(s.accion, s.tercero_id), sel = { ...s, cruces: crucesDe(b, s) };
  const errs = erroresMov(b, sel, { esAux: k => esAuxiliar(k) && !!idxCuentas()[k], pendientes });
  if (errs.length) throw new Error(errs.join(' '));
  const d = documentoMov(b, sel, cuenta, { pendientes, empresa_id: S.eid });
  let g, t = d.tabla;
  if (t === 'compras') {
    d.row.aplicaciones = d.row.aplicaciones.map(refAplicacion);
    try { g = await store.save('compras', { ...d.row, numero: siguienteCompra('CE') }); }
    catch (e) { if (/duplicate|ya existe/i.test(e.message)) { await cargarEmpresa(); g = await store.save('compras', { ...d.row, numero: siguienteCompra('CE') }); } else throw e; }
    const tr = terc(s.tercero_id); if (tr && !tr.es_proveedor && !esEmpleado(tr.id)) { try { await store.save('terceros', { id: tr.id, es_proveedor: true }); } catch (_) { /* no es indispensable */ } }
  } else if (t === 'documentos') {
    const bor = await store.saveDoc({ ...d.row, forma_pago: 'contado', vence: null, ref_id: null }, [], d.apl);
    g = await store.emitir(bor.id);
    if (d.row.cruces?.length && !('cruces' in g)) toast('Falta correr en Supabase el archivo supabase/049_recibos_saldos_iniciales.sql: los abonos a saldos iniciales no quedaron guardados.', true);
  } else {
    g = await store.save('comprobantes', { ...d.row, numero: siguienteComp('CC') });
  }
  const ref = refDocBanco(t, g);
  await marcarMovBanco(b.id, { doc: { t, id: g.id, ref }, reg: { accion: s.accion, tercero_id: s.tercero_id, cuenta: s.cuenta || '' } });
  delete bmOpc.sel[b.id];
  return ref;
}

/* ---------- Activos fijos ---------- */
const activos = () => S.d?.activos || [];
const activoById = id => activos().find(a => a.id === id);
const tiposAF = () => tiposActivo(emp()?.contabilidad, S.d.cuentas.filter(c => c.activa !== false).map(c => c.codigo));
const tipoAF = id => tiposAF().find(t => t.id === id);
const hechosAF = () => mesesContabilizados(comps());
// Tercero propio del activo: el de su factura de compra o documento soporte; si no, el que se le asignó.
const terAF = a => (a.compra_id && compraById(a.compra_id)?.tercero_id) || a.tercero_id || '';
const faltaSqlAF = e => /activos|comprobantes_tipo_check/.test(e.message) && /exist|schema|relation|find|check/i.test(e.message) ? new Error('Falta correr en Supabase el archivo supabase/047_activos_fijos.sql.') : e;
const ESTADO_AF = { depreciando: '<span class="tag ok">Depreciando</span>', depreciado: '<span class="tag warn">Depreciado</span>', baja: '<span class="tag bad">De baja</span>', no: '<span class="tag">No se deprecia</span>' };
const mesLargo = p => { const t = new Date(p + '-15T12:00:00').toLocaleDateString('es-CO', { month: 'long', year: 'numeric' }); return t.charAt(0).toUpperCase() + t.slice(1); };
const cabAF = (titulo, sub, botones = '') => `<header class="vhead"><div><a class="back" href="#/activos">← Activos fijos</a><h2>${titulo}</h2>${sub ? `<p class="sub">${sub}</p>` : ''}</div>${botones ? `<div class="row">${botones}</div>` : ''}</header>`;

function vActivos(m) {
  const tipos = tiposAF(), hechos = hechosAF(), mes = hoy().slice(0, 7);
  const filas = activos().map(a => ({ a, e: estadoActivo(a, { tipos, hechos }) })).sort((x, y) => String(x.a.codigo).localeCompare(String(y.a.codigo), 'es', { numeric: true }));
  const vivos = filas.filter(x => x.a.estado !== 'baja');
  const cuotaMes = x => x.e.tabla.find(t => t.periodo === mes)?.cuota || 0;
  const tot = k => r2(vivos.reduce((s, x) => s + (k === 'costo' ? x.e.costo : k === 'cuota' ? cuotaMes(x) : x.e[k]), 0));
  const pend = cuotasDelMes(activos(), mes, { tipos, hechos });
  m.innerHTML = `<header class="vhead"><div><h2>Activos fijos</h2><p class="sub">Propiedad, planta y equipo con su depreciación por línea recta. Cada mes se contabiliza con un comprobante de depreciación (DP).</p></div>
    <div class="row"><a class="btn ghost" href="#/activostipos">Tipos de activo</a><button id="afCsv" class="ghost" ${filas.length ? '' : 'disabled'}>Descargar CSV</button><a class="btn" href="#/depreciar">Depreciar el mes</a><a class="btn primary" href="#/activonuevo">+ Nuevo activo</a></div></header>
    ${filas.length ? `<section class="kpis"><div class="kpi"><span>Costo de los activos</span><b class="mono">${money(tot('costo'))}</b></div><div class="kpi"><span>Depreciación acumulada</span><b class="mono">${money(tot('acumulada'))}</b></div>
      <div class="kpi"><span>Valor en libros</span><b class="mono">${money(tot('libros'))}</b></div><div class="kpi"><span>Depreciación de ${esc(mesLargo(mes).toLowerCase())}</span><b class="mono">${money(tot('cuota'))}</b></div></section>
    ${pend.anterior ? `<p class="aviso">Hay depreciación pendiente desde ${esc(mesLargo(pend.anterior).toLowerCase())}. <a href="#/depreciar">Depreciar ahora</a></p>` : ''}
    <section class="panel"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Código</th><th>Activo</th><th>Tipo</th><th>Desde</th><th class="r">Costo</th><th class="r">Cuota mes</th><th class="r">Dep. acumulada</th><th class="r">Valor en libros</th><th>Estado</th></tr></thead><tbody>
      ${filas.map(({ a, e }) => `<tr class="click" data-id="${a.id}"><td class="mono">${esc(a.codigo)}</td><td>${esc(a.nombre)}${a.origen === 'saldo' ? ' <span class="tag">Saldo inicial</span>' : ''}</td><td>${esc(tipoAF(a.tipo)?.nombre || a.tipo)}</td><td class="nowrap">${a.inicio ? esc(a.inicio.slice(5) + '/' + a.inicio.slice(0, 4)) : '—'}</td>
        <td class="r mono">${valor(e.costo)}</td><td class="r mono">${a.estado === 'baja' ? '' : valor(cuotaMes({ e }))}</td><td class="r mono">${valor(e.acumulada)}</td><td class="r mono">${money(e.libros)}</td><td>${ESTADO_AF[e.estado]}</td></tr>`).join('')}
      <tr class="strong"><td></td><td colspan="3">Total (sin los dados de baja)</td><td class="r mono">${money(tot('costo'))}</td><td class="r mono">${money(tot('cuota'))}</td><td class="r mono">${money(tot('acumulada'))}</td><td class="r mono">${money(tot('libros'))}</td><td></td></tr></tbody></table></div></section>`
    : `<section class="panel stack">${vacio('Aún no hay activos fijos.')}<p class="hint">Crea cada activo con su tipo, costo y fecha. Los que vienen de otro programa se crean como <b>saldo inicial</b>, con la depreciación que ya llevan y los meses de vigencia que les quedan.</p><div><a class="btn primary" href="#/activonuevo">+ Nuevo activo</a></div></section>`}`;
  m.querySelectorAll('[data-id]').forEach(r => r.onclick = () => { location.hash = '#/activo/' + r.dataset.id; });
  if ($('afCsv')) $('afCsv').onclick = () => descargar('activos-fijos.csv', csvTxt([['Código', 'Activo', 'Tipo', 'Origen', 'Empieza', 'Costo', 'Residual', 'Depreciación acumulada', 'Valor en libros', 'Estado', 'Ubicación', 'Serie'],
    ...filas.map(({ a, e }) => [a.codigo, a.nombre, tipoAF(a.tipo)?.nombre || a.tipo, a.origen === 'saldo' ? 'Saldo inicial' : 'Nuevo', a.inicio || '', nCsv(a.costo), nCsv(a.residual), nCsv(e.acumulada), nCsv(e.libros), e.estado, a.ubicacion || '', a.serie || ''])]));
}

function vActivoForm(m, id) {
  const x = id ? activoById(id) : null;
  if (id && !x) { m.innerHTML = '<p>No se encontró el activo.</p>'; return; }
  const tipos = tiposAF(), hechos = hechosAF(), yaDep = x && (hechos[x.id]?.size || 0) > 0;
  const sig = () => { const n = activos().map(a => Number(String(a.codigo).match(/(\d+)\s*$/)?.[1]) || 0); return `AF-${String(Math.max(0, ...n) + 1).padStart(3, '0')}`; };
  const a = x ? { ...x } : { codigo: sig(), nombre: '', tipo: tipos.find(depreciable)?.id || tipos[0]?.id, origen: 'nuevo', fecha_compra: hoy(), inicio: hoy().slice(0, 7), costo: '', residual: 0, dep_inicial: 0, vida_meses: '', ubicacion: '', serie: '', cta_activo: '', cta_dep: '', cta_gasto: '' };
  if (!x) a.vida_meses = tipoAF(a.tipo)?.meses || '';
  const nv = ccCfg().activo ? nivelesActivos(ccCfg()) : [];
  const aux = cuentasAux();
  m.innerHTML = `${cabAF(x ? `Editar ${esc(x.codigo)}` : 'Nuevo activo', yaDep ? 'Este activo ya tiene depreciación contabilizada: el costo, el origen y el mes de inicio no se cambian. Para cambiar la vida útil usa "Cambiar vida útil" en su ficha.' : '')}
    <form id="afF" class="panel stack" novalidate>
      <div class="grid3 grid-af">
        ${campo('codigo', 'Código', a.codigo, 'required maxlength="20"')}
        <div class="span2">${campo('nombre', 'Nombre del activo', a.nombre, 'required maxlength="120"').replace('<div>', '<div>')}</div>
        <div><label for="f_tipo">Tipo de activo</label><select id="f_tipo" name="tipo">${tipos.map(t => `<option value="${esc(t.id)}" ${t.id === a.tipo ? 'selected' : ''}>${esc(t.nombre)}</option>`).join('')}</select></div>
        <div><label for="f_origen">Origen</label><select id="f_origen" name="origen" ${yaDep ? 'disabled' : ''}><option value="nuevo" ${a.origen !== 'saldo' ? 'selected' : ''}>Nuevo (se compra en AGAsoft)</option><option value="saldo" ${a.origen === 'saldo' ? 'selected' : ''}>Saldo inicial (viene de otro programa)</option></select></div>
        ${campo('fecha_compra', 'Fecha de compra', a.fecha_compra || '', 'type="date"')}
        ${campo('costo', 'Costo', a.costo, `type="number" min="0" step="0.01" class="r mono" required ${yaDep ? 'disabled' : ''}`)}
        ${campo('residual', 'Valor residual', a.residual, `type="number" min="0" step="0.01" class="r mono" ${yaDep ? 'disabled' : ''}`)}
        <div class="dep">${campo('inicio', 'Empieza a depreciarse en AGAsoft', a.inicio || '', `type="month" ${yaDep ? 'disabled' : ''}`)}</div>
        <div class="dep solo-saldo">${campo('dep_inicial', 'Depreciación acumulada al empezar', a.dep_inicial, `type="number" min="0" step="0.01" class="r mono" ${yaDep ? 'disabled' : ''}`)}</div>
        <div class="dep">${campo('vida_meses', a.origen === 'saldo' ? 'Vigencia que le queda (meses)' : 'Vida útil (meses)', a.vida_meses, `type="number" min="0" step="1" class="r mono" ${yaDep ? 'disabled' : ''}`)}</div>
        <div class="dep"><label>Cuota mensual (línea recta)</label><p class="mono af-cuota" id="afCuota">—</p></div>
        <div class="solo-nuevo"><label for="f_doc">Documento de compra</label><select id="f_doc" name="doc">${x ? '' : '<option value="FC">Generar factura de compra (FC) al guardar</option><option value="DS">Generar documento soporte (DS) al guardar</option>'}<option value="" ${x ? '' : 'selected'}>Ninguno${x ? '' : ' (ya está registrada)'}</option>
          ${compras().filter(c => ['FC', 'DS'].includes(c.tipo) && c.estado !== 'anulado').sort((p, q) => q.fecha.localeCompare(p.fecha)).slice(0, 300).map(c => `<option value="${c.id}" ${c.id === a.compra_id ? 'selected' : ''}>${esc(nomCompra(c))} · ${esc(terc(c.tercero_id)?.nombre || '')} · ${fFecha(c.fecha)}</option>`).join('')}</select></div>
        <div><label for="f_prov">Proveedor o tercero del activo</label><select id="f_prov" name="prov">${optsTerceros(a.tercero_id || '')}</select><p class="hint">Si el activo tiene factura, la depreciación usa el tercero de la factura.</p></div>
        <div class="solo-saldo-si"><label class="check"><input type="checkbox" id="f_si" name="si" ${x ? '' : 'checked'}> Generar el comprobante de saldos iniciales al guardar</label></div>
        ${campo('ubicacion', 'Ubicación o responsable', a.ubicacion, 'maxlength="120"')}
        ${campo('serie', 'Serie o placa', a.serie, 'maxlength="60"')}
        ${nv.map(n => `<div><label for="f_cc${n.nivel}">${esc(n.nombre)}${n.obligatorio ? '' : ' (opcional)'}</label><select id="f_cc${n.nivel}" name="cc${n.nivel}"><option value="">—</option>${centrosDe(centros(), n.nivel).map(c => `<option value="${c.id}" ${c.id === a['cc' + n.nivel] ? 'selected' : ''}>${esc(c.codigo)} · ${esc(c.nombre)}</option>`).join('')}</select></div>`).join('')}
      </div>
      <p class="hint" id="afExp"></p>
      <details ${a.cta_activo || a.cta_dep || a.cta_gasto ? 'open' : ''}><summary>Cuentas de este activo (si no, las del tipo)</summary><div class="grid3">
        ${[['cta_activo', 'Cuenta del activo'], ['cta_dep', 'Depreciación acumulada'], ['cta_gasto', 'Gasto de depreciación']].map(([k, l]) => `<div><label for="f_${k}">${l}</label><input id="f_${k}" name="${k}" list="afCtas" class="mono" value="${esc(a[k] || '')}" autocomplete="off"><p class="hint" data-cn="${k}"></p></div>`).join('')}
      </div></details>
      <datalist id="afCtas">${optsLista(aux)}</datalist>
      <p class="err" id="afErr" hidden></p>
      <div class="row end"><a class="btn ghost" href="${x ? '#/activo/' + x.id : '#/activos'}">Cancelar</a><button class="primary">Guardar</button></div>
    </form>`;
  const F = $('afF'), val = k => F.elements[k]?.value ?? '';
  const leer = () => ({ ...a, codigo: val('codigo').trim(), nombre: val('nombre').trim(), tipo: val('tipo'), origen: yaDep ? a.origen : val('origen'), fecha_compra: val('fecha_compra') || null,
    costo: yaDep ? a.costo : r2(num(val('costo'))), residual: yaDep ? a.residual : r2(num(val('residual'))), inicio: yaDep ? a.inicio : val('inicio') || null,
    dep_inicial: yaDep ? a.dep_inicial : val('origen') === 'saldo' ? r2(num(val('dep_inicial'))) : 0, vida_meses: yaDep ? a.vida_meses : Math.round(num(val('vida_meses'))),
    compra_id: val('origen') === 'saldo' || ['FC', 'DS'].includes(val('doc')) ? (x ? a.compra_id || null : null) : val('doc') || null,
    tercero_id: val('prov') || null,
    ubicacion: val('ubicacion').trim(), serie: val('serie').trim(), ...Object.fromEntries(['cta_activo', 'cta_dep', 'cta_gasto'].map(k => [k, val(k).trim().split(' ')[0]])),
    ...Object.fromEntries([1, 2, 3].map(n => [`cc${n}`, F.elements['cc' + n] ? F.elements['cc' + n].value || null : a['cc' + n] || null])) });
  const pintar = () => {
    const b = leer(), t = tipoAF(b.tipo), dep = depreciable(t), saldo = b.origen === 'saldo';
    F.querySelectorAll('.dep').forEach(el => el.hidden = !dep);
    F.querySelectorAll('.solo-saldo').forEach(el => el.hidden = !dep || !saldo);
    F.querySelectorAll('.solo-nuevo').forEach(el => el.hidden = saldo);
    F.querySelectorAll('.solo-saldo-si').forEach(el => el.hidden = !saldo || !!x);
    F.querySelector('label[for="f_vida_meses"]').textContent = saldo ? 'Vigencia que le queda (meses)' : 'Vida útil (meses)';
    const tb = tablaDepreciacion(b, { tipos: tiposAF() }), cuota = tb[0]?.cuota || 0;
    $('afCuota').textContent = dep ? money(cuota) : '—';
    const falta = r2(b.costo - b.residual - b.dep_inicial);
    $('afExp').innerHTML = !dep ? `${esc(t?.nombre || '')}: no se deprecia.` : !(b.vida_meses > 0) ? '' : saldo
      ? `Le faltan por depreciar ${money(falta)} (costo − residual − acumulada) en ${b.vida_meses} meses: ${money(cuota)} al mes${b.inicio ? `, de ${esc(mesLargo(b.inicio).toLowerCase())} a ${esc(mesLargo(tb[tb.length - 1]?.periodo || b.inicio).toLowerCase())}` : ''}.`
      : `(${money(b.costo)} − ${money(b.residual)}) ÷ ${b.vida_meses} meses = ${money(cuota)} al mes${b.inicio && tb.length ? `, de ${esc(mesLargo(b.inicio).toLowerCase())} a ${esc(mesLargo(tb[tb.length - 1].periodo).toLowerCase())}` : ''}.`;
    const C = cuentasActivo(b, tiposAF());
    for (const [k, c] of [['cta_activo', C.activo], ['cta_dep', C.dep], ['cta_gasto', C.gasto]]) { const el = F.querySelector(`[data-cn="${k}"]`); el.textContent = c ? `${b[k] ? '' : 'Del tipo: '}${c} ${nomCta(c)}` : ''; }
  };
  $('f_tipo').onchange = () => { if (!yaDep) { const t = tipoAF($('f_tipo').value); if (t && F.elements.origen.value !== 'saldo') F.elements.vida_meses.value = t.meses || ''; } pintar(); };
  F.oninput = pintar; F.onchange = pintar; pintar();
  F.onsubmit = async ev => {
    ev.preventDefault();
    const b = leer(), t = tipoAF(b.tipo), errs = erroresActivo(b, tiposAF());
    if (activos().some(o => o.id !== b.id && String(o.codigo).toLowerCase() === b.codigo.toLowerCase())) errs.push(`Ya existe un activo con el código ${b.codigo}.`);
    const C = cuentasActivo(b, tiposAF());
    for (const [c, q] of [[C.activo, 'del activo'], ...(depreciable(t) ? [[C.dep, 'de depreciación acumulada'], [C.gasto, 'del gasto']] : [])]) if (!c || !esAuxiliar(c) || !idxCuentas()[c]) errs.push(`La cuenta ${q} (${c || 'vacía'}) no existe como auxiliar en el plan de cuentas. Créala o cámbiala en el tipo de activo.`);
    if (errs.length) { $('afErr').innerHTML = errs.map(esc).join('<br>'); $('afErr').hidden = false; return; }
    try {
      const row = { ...b, empresa_id: S.eid }; if (!x) delete row.id;
      for (const k of ['cambios', 'estado', 'baja_fecha', 'baja_motivo']) if (!x) delete row[k];
      const gen = !x && b.origen !== 'saldo' && ['FC', 'DS'].includes(val('doc')) ? val('doc') : '';
      if (gen && !val('prov')) { $('afErr').textContent = 'Escoge el proveedor para generar el documento de compra.'; $('afErr').hidden = false; return; }
      const g = await store.save('activos', row).catch(e => { throw faltaSqlAF(e); });
      await cargarEmpresa(); toast('Activo guardado.');
      const det = `${g.codigo} ${g.nombre}`.trim();
      if (gen) {
        // El documento de compra se abre ya armado; al guardarlo queda enlazado al activo.
        S.compraBorrador = { alGuardar: async cg => store.save('activos', { id: g.id, compra_id: cg.id }), campos: { tipo: gen, fecha: g.fecha_compra || hoy(), tercero_id: val('prov'), observaciones: `Compra del activo fijo ${det}`, lineas: [{ cuenta: C.activo, descripcion: det, base: r2(g.costo), iva_pct: '0' }] } };
        location.hash = '#/compranueva?tipo=' + gen;
      } else if (!x && b.origen === 'saldo' && F.elements.si?.checked) {
        // Saldo inicial: el activo al costo, su depreciación acumulada y la contrapartida (la cuenta puente que use la empresa para los saldos iniciales).
        const ter = g.tercero_id || terceroEmpresa();
        S.compBorrador = { tipo: 'SI', fecha: g.fecha_compra || hoy(), descripcion: `Saldo inicial activo fijo ${det}`, volver: '#/activo/' + g.id, lineas: [
          { cuenta: C.activo, tercero_id: ter, detalle: det, debito: r2(g.costo), credito: '' },
          ...(r2(g.dep_inicial) && C.dep ? [{ cuenta: C.dep, tercero_id: ter, detalle: `${det} · depreciación acumulada`, debito: '', credito: r2(g.dep_inicial) }] : []),
          { cuenta: '', tercero_id: ter, detalle: `${det} · contrapartida`, debito: '', credito: r2(r2(g.costo) - r2(g.dep_inicial)) }] };
        location.hash = '#/compnuevo?tipo=SI';
      } else location.hash = '#/activo/' + g.id;
    } catch (e) { fail(e); }
  };
}

function vActivo(m, id) {
  const a = activoById(id);
  if (!a) { m.innerHTML = '<p>No se encontró el activo.</p>'; return; }
  const tipos = tiposAF(), hechos = hechosAF(), e = estadoActivo(a, { tipos, hechos }), t = tipoAF(a.tipo), C = cuentasActivo(a, tipos), h = hechos[a.id] || new Set();
  const compDe = p => comps().find(c => c.tipo === 'DP' && c.estado !== 'anulado' && (c.lineas || []).some(l => l.activo === a.id && (l.periodo || c.fecha.slice(0, 7)) === p));
  const sig = e.siguiente?.periodo;
  m.innerHTML = `${cabAF(`${esc(a.codigo)} · ${esc(a.nombre)}`, `${esc(t?.nombre || a.tipo)} · ${depreciable(t) ? `línea recta · ${a.origen === 'saldo' ? `saldo inicial con ${a.vida_meses} meses de vigencia` : `${a.vida_meses} meses`} desde ${esc(a.inicio ? mesLargo(a.inicio).toLowerCase() : '—')}` : 'no se deprecia'} ${ESTADO_AF[e.estado]}`,
    a.estado === 'baja' ? '' : `<a class="btn ghost" href="#/activoeditar/${a.id}">Editar</a>${depreciable(t) && e.pendientes.length ? '<button id="afVida" class="ghost">Cambiar vida útil</button>' : ''}${depreciable(t) ? '<button id="afRep" class="ghost">Repotenciar</button>' : ''}${a.origen !== 'saldo' && !(a.compra_id && compraById(a.compra_id)) ? '<button id="afCompra" class="primary">Contabilizar la compra</button>' : ''}<button id="afBaja" class="ghost">Dar de baja</button>`)}
    ${a.origen !== 'saldo' && !(a.compra_id && compraById(a.compra_id)) ? `<p class="aviso">La compra de este activo no tiene documento contable. Usa <b>Contabilizar la compra</b> para generar la factura de compra o el documento soporte, o para enlazar uno ya registrado.</p>` : ''}
    <section class="kpis"><div class="kpi"><span>Costo${(a.adiciones || []).length ? ' con repotenciaciones' : ''}</span><b class="mono">${money(e.costo)}</b></div><div class="kpi"><span>Depreciación acumulada</span><b class="mono">${money(e.acumulada)}</b></div>
      <div class="kpi"><span>Valor en libros</span><b class="mono">${money(e.libros)}</b></div><div class="kpi"><span>Meses que faltan</span><b>${e.pendientes.length}${e.tabla.length ? ` de ${e.tabla.length}` : ''}</b></div></section>
    <section class="panel stack"><div class="grid3 hint">
      <p>Cuenta del activo: <b class="mono">${esc(C.activo)}</b> ${esc(nomCta(C.activo))}</p>${depreciable(t) ? `<p>Depreciación acumulada: <b class="mono">${esc(C.dep)}</b> ${esc(nomCta(C.dep))}</p><p>Gasto: <b class="mono">${esc(C.gasto)}</b> ${esc(nomCta(C.gasto))}</p>` : ''}
      ${a.fecha_compra ? `<p>Compra: ${fFecha(a.fecha_compra)}${a.compra_id && compraById(a.compra_id) ? ` · <a href="#/compra/${a.compra_id}">${esc(nomCompra(compraById(a.compra_id)))}</a>` : ''}</p>` : ''}${a.residual ? `<p>Valor residual: ${money(a.residual)}</p>` : ''}${a.dep_inicial ? `<p>Depreciación traída de otro programa: ${money(a.dep_inicial)}</p>` : ''}${a.ubicacion ? `<p>Ubicación: ${esc(a.ubicacion)}</p>` : ''}${a.serie ? `<p>Serie o placa: ${esc(a.serie)}</p>` : ''}
      ${terAF(a) ? `<p>Tercero de la depreciación: ${esc(terc(terAF(a))?.nombre || '')}</p>` : ''}
      ${(a.adiciones || []).map(x => `<p>Repotenciación ${fFecha(x.fecha)}: ${money(x.valor)}${x.detalle ? ` · ${esc(x.detalle)}` : ''}${x.restantes ? ` · ${x.restantes} meses desde ${esc(mesLargo(x.desde).toLowerCase())}` : ''}${x.compra_id && compraById(x.compra_id) ? ` · <a href="#/compra/${x.compra_id}">${esc(nomCompra(compraById(x.compra_id)))}</a>` : ''}</p>`).join('')}
      ${(a.cambios || []).map(c => `<p>Vida útil cambiada desde ${esc(mesLargo(c.desde).toLowerCase())}: ${c.restantes} meses restantes</p>`).join('')}
      ${a.estado === 'baja' ? `<p>Dado de baja el ${fFecha(a.baja_fecha)}${a.baja_motivo ? ` · ${esc(a.baja_motivo)}` : ''}</p>` : ''}</div></section>
    ${e.tabla.length ? `<section class="panel stack"><h3>Tabla de depreciación</h3><div class="tbl-wrap"><table class="tbl conc af"><thead><tr><th>Mes</th><th class="r">Cuota</th><th class="r">Dep. acumulada</th><th class="r">Valor en libros</th><th>Comprobante</th></tr></thead><tbody>
      ${e.tabla.map((x, i) => { const c = h.has(x.periodo) && compDe(x.periodo), corto = i >= e.tabla.length - e.pendientes.length + 12; return `<tr class="${h.has(x.periodo) ? 'c-ok' : x.periodo === sig ? 'c-pend' : ''}" ${corto ? 'data-mas hidden' : ''}><td class="nowrap">${esc(mesLargo(x.periodo))}</td><td class="r mono">${valor(x.cuota)}</td><td class="r mono">${valor(x.acumulada)}</td><td class="r mono">${valor(x.libros)}</td><td>${c ? `<a class="mono" href="#/comp/${c.id}">${esc(nomComp(c))}</a>` : x.periodo === sig ? 'Siguiente' : ''}</td></tr>`; }).join('')}
      </tbody></table></div><p class="hint">Verde: ya contabilizado. Amarillo: el siguiente mes por depreciar.${e.pendientes.length > 12 ? ` <button id="afMas" class="ghost sm">Ver los ${e.tabla.length} meses</button>` : ''}</p></section>` : ''}`;
  if ($('afMas')) $('afMas').onclick = () => { m.querySelectorAll('[data-mas]').forEach(r => r.hidden = false); $('afMas').remove(); };
  if ($('afVida')) $('afVida').onclick = () => dialogo(`<h2>Cambiar vida útil</h2><p class="hint">Lo ya contabilizado no se toca. Desde el mes que escojas, lo que falta por depreciar se reparte en los meses que escribas.</p>
    <div class="grid2">${campo('desde', 'Desde el mes', sig, `type="month" min="${sig}" required`)}${campo('restantes', 'Meses que le quedan desde ese mes', e.pendientes.length, 'type="number" min="1" step="1" required')}</div>${pie('Guardar')}`, async fd => {
    const desde = fd.get('desde'), restantes = Math.round(num(fd.get('restantes')));
    if (!desde || desde < sig) throw new Error(`El cambio empieza en ${mesLargo(sig).toLowerCase()} o después (antes ya está contabilizado).`);
    if (!(restantes > 0)) throw new Error('Escribe cuántos meses le quedan.');
    await store.save('activos', { id: a.id, cambios: [...(a.cambios || []).filter(c => c.desde !== desde), { desde, restantes }].sort((x, y) => x.desde.localeCompare(y.desde)) }).catch(er => { throw faltaSqlAF(er); });
    await cargarEmpresa(); toast('Vida útil cambiada.'); vActivo(m, id);
  });
  if ($('afCompra')) $('afCompra').onclick = () => {
    const docs = compras().filter(c => ['FC', 'DS'].includes(c.tipo) && c.estado !== 'anulado').sort((p, q) => q.fecha.localeCompare(p.fecha)).slice(0, 300);
    dialogo(`<h2>Contabilizar la compra de ${esc(a.codigo)}</h2><p class="hint">Se abre la factura de compra o el documento soporte ya armado: ${money(a.costo)} a la cuenta ${esc(C.activo)} ${esc(nomCta(C.activo))}. Ahí completas el número del proveedor, el IVA y las retenciones, y al guardarlo queda enlazado al activo.</p>
      <div class="grid2"><div><label for="f_cdoc">Documento</label><select id="f_cdoc" name="doc"><option value="FC">Generar factura de compra (FC)</option><option value="DS">Generar documento soporte (DS)</option>${docs.length ? '<optgroup label="Enlazar uno ya registrado">' + docs.map(c => `<option value="${c.id}">${esc(nomCompra(c))} · ${esc(terc(c.tercero_id)?.nombre || '')} · ${fFecha(c.fecha)}</option>`).join('') + '</optgroup>' : ''}</select></div>
      <div><label for="f_cprov">Proveedor</label><select id="f_cprov" name="prov">${optsTerceros(a.tercero_id || '')}</select></div></div>${pie('Continuar')}`, async fd => {
      const doc = fd.get('doc'), prov = fd.get('prov');
      if (!['FC', 'DS'].includes(doc)) { await store.save('activos', { id: a.id, compra_id: doc }).catch(er => { throw faltaSqlAF(er); }); await cargarEmpresa(); toast('Compra enlazada al activo.'); return vActivo(m, id); }
      if (!prov) throw new Error('Escoge el proveedor.');
      const det = `${a.codigo} ${a.nombre}`.trim();
      S.compraBorrador = { alGuardar: async cg => store.save('activos', { id: a.id, compra_id: cg.id, ...(a.tercero_id ? {} : { tercero_id: prov }) }),
        campos: { tipo: doc, fecha: a.fecha_compra || hoy(), tercero_id: prov, observaciones: `Compra del activo fijo ${det}`, lineas: [{ cuenta: C.activo, descripcion: det, base: r2(a.costo), iva_pct: '0' }] } };
      location.hash = '#/compranueva?tipo=' + doc;
    });
  };
  if ($('afRep')) $('afRep').onclick = () => {
    const ultimo = e.tabla.filter(x => h.has(x.periodo)).map(x => x.periodo).pop();
    const docs = compras().filter(c => ['FC', 'DS'].includes(c.tipo) && c.estado !== 'anulado').sort((p, q) => q.fecha.localeCompare(p.fecha)).slice(0, 300);
    dialogo(`<h2>Repotenciar ${esc(a.codigo)}</h2><p class="hint">Una mejora que aumenta la vida útil o la capacidad del activo se suma a su costo (NIIF, sección 17). Desde el mes siguiente a lo ya depreciado, lo que falta se reparte en los meses que escribas.</p>
      <div class="grid2">${campo('fecha', 'Fecha', hoy(), 'type="date" required')}${campo('valor', 'Valor de la repotenciación', '', 'type="number" min="0" step="0.01" required')}</div>
      ${campo('detalle', 'Descripción', '', 'maxlength="120" placeholder="Cambio de motor, ampliación…"')}
      <div class="grid2">${campo('restantes', 'Meses de vida que le quedan desde ahí', e.pendientes.length || '', 'type="number" min="1" step="1"')}
        <div><label for="f_rdoc">Documento de compra</label><select id="f_rdoc" name="doc"><option value="FC">Generar factura de compra (FC)</option><option value="DS">Generar documento soporte (DS)</option><option value="">Ninguno</option>${docs.map(c => `<option value="${c.id}">${esc(nomCompra(c))} · ${esc(terc(c.tercero_id)?.nombre || '')}</option>`).join('')}</select></div></div>
      <div><label for="f_rprov">Proveedor</label><select id="f_rprov" name="prov">${optsTerceros(terAF(a))}</select></div>${pie('Guardar')}`, async fd => {
      const fecha = fd.get('fecha'), v = r2(num(fd.get('valor'))), doc = fd.get('doc'), prov = fd.get('prov');
      if (!fecha || !(v > 0)) throw new Error('Escribe la fecha y el valor de la repotenciación.');
      if (['FC', 'DS'].includes(doc) && !prov) throw new Error('Escoge el proveedor para generar el documento de compra.');
      const fm = fecha.slice(0, 7), desde = ultimo && fm <= ultimo ? mesSig(ultimo) : fm < a.inicio ? a.inicio : fm;
      const x = { id: uidConc(), fecha, desde, valor: v, detalle: String(fd.get('detalle') || '').trim(), restantes: Math.round(num(fd.get('restantes'))) || null, compra_id: ['FC', 'DS', ''].includes(doc) ? null : doc };
      const adiciones = [...(a.adiciones || []), x];
      await store.save('activos', { id: a.id, adiciones }).catch(er => { throw faltaSqlAF(er); });
      await cargarEmpresa(); toast('Repotenciación registrada.');
      if (['FC', 'DS'].includes(doc)) {
        const det = `Repotenciación ${a.codigo} ${a.nombre}${x.detalle ? ' · ' + x.detalle : ''}`;
        S.compraBorrador = { alGuardar: async cg => { const b = activoById(a.id); return store.save('activos', { id: a.id, adiciones: (b.adiciones || []).map(y => y.id === x.id ? { ...y, compra_id: cg.id } : y) }); },
          campos: { tipo: doc, fecha, tercero_id: prov, observaciones: det, lineas: [{ cuenta: C.activo, descripcion: det, base: v, iva_pct: '0' }] } };
        location.hash = '#/compranueva?tipo=' + doc;
      } else vActivo(m, id);
    });
  };
  if ($('afBaja')) $('afBaja').onclick = () => dialogo(`<h2>Dar de baja</h2><p class="hint">El activo deja de depreciarse después del mes de la baja. Luego se abre una nota de contabilidad con el retiro del activo y de su depreciación; tú escoges la cuenta de la diferencia (pérdida, venta u otra).</p>
    <div class="grid2">${campo('fecha', 'Fecha de la baja', hoy(), 'type="date" required')}${campo('motivo', 'Motivo', '', 'maxlength="120" placeholder="Venta, daño, fin de uso…"')}</div>${pie('Dar de baja')}`, async fd => {
    const fecha = fd.get('fecha'); if (!fecha) throw new Error('Escoge la fecha de la baja.');
    const pend = e.pendientes.filter(x => x.periodo <= fecha.slice(0, 7));
    if (pend.length) throw new Error(`Primero contabiliza la depreciación hasta ${mesLargo(fecha.slice(0, 7)).toLowerCase()} (falta ${mesLargo(pend[0].periodo).toLowerCase()}).`);
    await store.save('activos', { id: a.id, estado: 'baja', baja_fecha: fecha, baja_motivo: String(fd.get('motivo') || '').trim() }).catch(er => { throw faltaSqlAF(er); });
    await cargarEmpresa();
    const ter = terceroEmpresa(), det = `Baja ${a.codigo} ${a.nombre}`;
    S.compBorrador = { tipo: 'CC', fecha, descripcion: det, volver: '#/activo/' + a.id, lineas: [
      ...(e.acumulada && C.dep ? [{ cuenta: C.dep, tercero_id: ter, detalle: det, debito: e.acumulada, credito: '' }] : []),
      ...(e.libros ? [{ cuenta: '', tercero_id: ter, detalle: `${det} · valor en libros`, debito: e.libros, credito: '' }] : []),
      { cuenta: C.activo, tercero_id: ter, detalle: det, debito: '', credito: e.costo }] };
    location.hash = '#/compnuevo?tipo=CC';
  });
}

function vActivosTipos(m) {
  let tipos = tiposAF().map(t => ({ ...t }));
  const aux = cuentasAux();
  const pintar = () => {
    m.innerHTML = `${cabAF('Tipos de activo', 'Vida útil y cuentas de cada tipo. Las vidas útiles sugeridas salen de las tasas máximas fiscales (art. 137 del Estatuto Tributario); cámbialas si tu política es otra. Vida útil 0 = no se deprecia (por ejemplo, terrenos).')}
      <section class="panel stack"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tipo</th><th class="r">Vida útil (meses)</th><th>Cuenta del activo</th><th>Depreciación acumulada</th><th>Gasto</th><th></th></tr></thead><tbody>
        ${tipos.map((t, i) => `<tr data-i="${i}"><td><input data-k="nombre" value="${esc(t.nombre)}" maxlength="60" aria-label="Nombre"></td><td><input data-k="meses" type="number" min="0" step="1" class="r mono w-num" value="${t.meses}" aria-label="Vida útil en meses"></td>
          ${['activo', 'dep', 'gasto'].map(k => `<td><input data-k="${k}" list="atCtas" class="mono w-cod" value="${esc(t[k] || '')}" autocomplete="off" aria-label="${k}"><div class="hint">${esc(t[k] ? nomCta(t[k]) : '')}</div></td>`).join('')}
          <td>${activos().some(a => a.tipo === t.id) ? '' : `<button type="button" class="ghost sm" data-del="${i}" aria-label="Quitar">✕</button>`}</td></tr>`).join('')}
      </tbody></table></div><datalist id="atCtas">${optsLista(aux)}</datalist>
      <p class="err" id="atErr" hidden></p>
      <div class="row"><button id="atAdd" class="ghost">+ Agregar tipo</button><span class="spacer"></span><button id="atRest" class="ghost">Volver a los sugeridos</button><button id="atSave" class="primary">Guardar</button></div></section>`;
    m.querySelectorAll('[data-i] input').forEach(inp => inp.onchange = () => { const t = tipos[Number(inp.closest('tr').dataset.i)], k = inp.dataset.k; t[k] = k === 'meses' ? Math.round(num(inp.value)) : k === 'nombre' ? inp.value.trim() : inp.value.trim().split(' ')[0]; if (k !== 'nombre' && k !== 'meses') inp.nextElementSibling.textContent = t[k] ? nomCta(t[k]) : ''; });
    m.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { tipos.splice(Number(b.dataset.del), 1); pintar(); });
    $('atAdd').onclick = () => { tipos.push({ id: 't' + Date.now().toString(36), nombre: '', meses: 120, activo: '', dep: '', gasto: '' }); pintar(); };
    $('atRest').onclick = () => { const ids = new Set(TIPOS_ACTIVO_DEF.map(t => t.id)); tipos = [...TIPOS_ACTIVO_DEF.map(t => ({ ...t })), ...tipos.filter(t => !ids.has(t.id))]; pintar(); };
    $('atSave').onclick = async () => {
      const errs = [];
      tipos.forEach(t => {
        if (!t.nombre) errs.push('Todos los tipos llevan nombre.');
        for (const [k, q] of [['activo', 'del activo'], ...(t.meses > 0 ? [['dep', 'de depreciación acumulada'], ['gasto', 'del gasto']] : [])]) if (t[k] && (!esAuxiliar(t[k]) || !idxCuentas()[t[k]])) errs.push(`${t.nombre}: la cuenta ${q} ${t[k]} no es auxiliar del plan de cuentas.`);
      });
      if (errs.length) { $('atErr').innerHTML = [...new Set(errs)].map(esc).join('<br>'); $('atErr').hidden = false; return; }
      try { await guardarContab('activos_tipos', tipos); toast('Tipos de activo guardados.'); location.hash = '#/activos'; } catch (e) { fail(e); }
    };
  };
  pintar();
}

function vDepreciar(m) {
  const tipos = tiposAF(), hechos = hechosAF();
  // Mes por defecto: el pendiente más antiguo, o el mes actual.
  let mes = hoy().slice(0, 7);
  for (const a of activos()) { const p = estadoActivo(a, { tipos, hechos }).siguiente?.periodo; if (p && p < mes) mes = p; }
  const pintar = () => {
    const { filas, anterior } = cuotasDelMes(activos(), mes, { tipos, hechos });
    const ter = $('dpT')?.value ?? terceroEmpresa();
    const ls = lineasDepreciacion(filas, mes, ter, terAF), total = r2(filas.reduce((s, x) => s + x.cuota, 0));
    const hecho = comps().find(c => c.tipo === 'DP' && c.estado !== 'anulado' && (c.periodo || c.fecha.slice(0, 7)) === mes);
    m.innerHTML = `${cabAF('Depreciar el mes', 'Un comprobante de depreciación (DP) con la cuota del mes de cada activo: débito al gasto y crédito a la depreciación acumulada.')}
      <section class="panel stack"><div class="row filters"><div><label for="dpM">Mes</label><input id="dpM" type="month" value="${mes}"></div><div><label>Fecha del comprobante</label><p class="mono">${fFecha(finDeMes(mes))}</p></div>
        <div class="grow"><label for="dpT">Tercero para los activos sin factura ni tercero</label><select id="dpT">${optsTerceros(ter)}</select><p class="hint">Cada activo usa el tercero de su factura de compra (o el que se le asignó); los demás llevan este, por defecto la propia empresa.</p></div></div>
      ${anterior ? `<p class="aviso">Falta depreciar ${esc(mesLargo(anterior).toLowerCase())}. Contabiliza los meses en orden. <button id="dpAnt" class="ghost sm">Ir a ${esc(mesLargo(anterior).toLowerCase())}</button></p>` : ''}
      ${hecho ? `<p class="hint">Ya hay depreciación de este mes en el <a href="#/comp/${hecho.id}">${esc(nomComp(hecho))}</a>. Abajo solo salen los activos que faltan.</p>` : ''}
      ${filas.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Activo</th><th>Tipo</th><th>Tercero</th><th class="r">Cuota</th></tr></thead><tbody>
        ${filas.map(x => `<tr><td><a href="#/activo/${x.activo.id}">${esc(x.activo.codigo)}</a> · ${esc(x.activo.nombre)}</td><td>${esc(tipoAF(x.activo.tipo)?.nombre || '')}</td><td>${esc(terc(terAF(x.activo) || ter)?.nombre || '—')}</td><td class="r mono">${valor(x.cuota)}</td></tr>`).join('')}
        <tr class="strong"><td colspan="3">Total depreciación de ${esc(mesLargo(mes).toLowerCase())}</td><td class="r mono">${money(total)}</td></tr></tbody></table></div>
      <h3>Asiento que se va a contabilizar</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Cuenta</th><th>Detalle</th><th>Tercero</th><th class="r">Débito</th><th class="r">Crédito</th></tr></thead><tbody>
        ${ls.map(l => `<tr><td><span class="mono">${esc(l.cuenta)}</span> ${esc(nomCta(l.cuenta))}</td><td>${esc(l.detalle)}</td><td>${esc(terc(l.tercero_id)?.nombre || '—')}</td><td class="r mono">${valor(l.debito)}</td><td class="r mono">${valor(l.credito)}</td></tr>`).join('')}
        <tr class="strong"><td colspan="3">Sumas iguales</td><td class="r mono">${money(total)}</td><td class="r mono">${money(total)}</td></tr></tbody></table></div>
      <p class="err" id="dpErr" hidden></p>
      <div class="row end"><a class="btn ghost" href="#/activos">Cancelar</a><button id="dpGo" class="primary" ${anterior ? 'disabled' : ''}>Contabilizar</button></div>`
      : `<p class="muted">No hay depreciación pendiente en ${esc(mesLargo(mes).toLowerCase())}.</p>`}</section>`;
    $('dpM').onchange = () => { if ($('dpM').value) { mes = $('dpM').value; pintar(); } };
    $('dpT').onchange = pintar;
    if ($('dpAnt')) $('dpAnt').onclick = () => { mes = anterior; pintar(); };
    if ($('dpGo')) $('dpGo').onclick = async () => {
      const c = { empresa_id: S.eid, tipo: 'DP', fecha: finDeMes(mes), descripcion: `Depreciación de activos fijos ${mesLargo(mes).toLowerCase()}`, lineas: ls, estado: 'contabilizado' };
      const errs = erroresComprobante(c, S.d.cuentas).concat(erroresCC(ls, ccCfg(), centros()));
      if (ls.some(l => !l.tercero_id)) errs.unshift('Escoge el tercero para los activos que no tienen factura ni tercero.');
      if (errs.length) { $('dpErr').innerHTML = errs.slice(0, 8).map(esc).join('<br>'); $('dpErr').hidden = false; return; }
      $('dpGo').disabled = true;
      try {
        const g = await store.save('comprobantes', { ...c, numero: siguienteComp('DP') }).catch(e => { throw faltaSqlAF(e); });
        await cargarEmpresa(); toast(`Depreciación de ${mesLargo(mes).toLowerCase()} contabilizada.`); location.hash = '#/comp/' + g.id;
      } catch (e) { $('dpGo').disabled = false; fail(e); }
    };
  };
  pintar();
}

/* ---------- Centros de costo ---------- */
const ccCfg = () => cfgCC(emp()?.contabilidad);
const centros = () => S.d?.centros_costo || [];
const ccNom = id => { const c = centros().find(x => x.id === id); return c ? `${c.codigo} ${c.nombre}` : ''; };
const ccTxt = m => [m.cc1, m.cc2, m.cc3].filter(Boolean).map(ccNom).filter(Boolean).join(' · ');
const ccLinea = l => tieneDist(l.cc) ? { cc: normDist(l.cc) } : {};
const avisoSqlCC = () => toast('Falta correr en Supabase el archivo supabase/035_centros_documentos.sql: los centros de costo de este documento no quedaron guardados.');
const faltaSqlCC = e => /centros_costo/.test(e.message) && /exist|schema|relation/i.test(e.message) ? new Error('Falta correr en Supabase el archivo supabase/034_centros_costo.sql.') : e;
// Selectores de centro de costo de una línea (uno por nivel habilitado). Deshabilitados si la cuenta no lleva centro.
function selCC(l, i) {
  const cfg = ccCfg(); if (!cfg.activo) return '';
  const en = cuentaConCC(cfg, l.cuenta);
  return nivelesActivos(cfg).map(n => `<select data-cc="${n.nivel}" data-i="${i}" class="sm-sel" aria-label="${esc(n.nombre)}" ${en ? '' : 'disabled'} title="${en ? esc(n.nombre) : 'Esta cuenta no lleva centro de costo'}">
    <option value="">${en ? `${esc(n.nombre)}${n.obligatorio ? '' : ' (opcional)'}…` : '—'}</option>${centrosDe(centros(), n.nivel).map(c => `<option value="${c.id}" ${c.id === l['cc' + n.nivel] ? 'selected' : ''}>${esc(c.codigo)} · ${esc(c.nombre)}</option>`).join('')}</select>`).join('');
}
// Editor de distribución por centros de costo dentro de un contenedor: un selector por nivel y, al repartir, porcentajes.
// Devuelve una función que lee la distribución [{cc1, cc2, cc3, pct}] (vacía si no se escogió nada).
function editorDist(box, dist, onChange) {
  const nv = nivelesActivos(ccCfg());
  let ls = normDist(dist).map(x => ({ ...x })); if (!ls.length) ls = [{ pct: 100 }];
  const leer = () => box.querySelectorAll('[data-r]').forEach(r => { const x = ls[Number(r.dataset.r)]; r.querySelectorAll('[data-n]').forEach(sl => { x['cc' + sl.dataset.n] = sl.value; }); const pc = r.querySelector('[data-p]'); if (pc) x.pct = num(pc.value); });
  const suma = () => { const el = box.querySelector('[data-sum]'); if (!el) return; const t = r2(ls.reduce((a, x) => a + num(x.pct), 0)); el.textContent = `Suma ${t} %`; el.classList.toggle('bad', Math.abs(t - 100) > 0.001); };
  const get = () => { leer(); return ls.filter(x => x.cc1 || x.cc2 || x.cc3).map(x => ({ ...Object.fromEntries(['cc1', 'cc2', 'cc3'].filter(k => x[k]).map(k => [k, x[k]])), pct: ls.length === 1 ? 100 : num(x.pct) })); };
  const pintar = () => {
    box.innerHTML = `<div class="ccd stack">${ls.map((x, i) => `<div class="row nowrap ccd-r" data-r="${i}">${nv.map(n => `<select data-n="${n.nivel}" class="sm-sel" aria-label="${esc(n.nombre)}"><option value="">${esc(n.nombre)}${n.obligatorio ? '' : ' (opcional)'}…</option>${centrosDe(centros(), n.nivel).map(c => `<option value="${c.id}" ${c.id === x['cc' + n.nivel] ? 'selected' : ''}>${esc(c.codigo)} · ${esc(c.nombre)}</option>`).join('')}</select>`).join('')}
      ${ls.length > 1 ? `<input type="number" data-p min="0" max="100" step="0.01" class="r mono w-num" value="${x.pct ?? ''}" aria-label="Porcentaje"><span>%</span><button type="button" class="ghost sm" data-q="${i}" aria-label="Quitar">✕</button>` : ''}</div>`).join('')}
      <div class="row"><button type="button" class="ghost sm" data-add>+ Repartir en otro centro</button>${ls.length > 1 ? '<span class="hint" data-sum></span>' : ''}</div></div>`;
    suma();
  };
  box.addEventListener('input', () => { leer(); suma(); onChange?.(get()); });
  box.addEventListener('change', () => { leer(); onChange?.(get()); });
  box.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b || !box.contains(b)) return;
    if (b.dataset.add !== undefined) { leer(); ls.push({}); const p = r2(100 / ls.length); ls.forEach((x, i) => { x.pct = i === ls.length - 1 ? r2(100 - p * (ls.length - 1)) : p; }); }
    else if (b.dataset.q !== undefined) { leer(); ls.splice(Number(b.dataset.q), 1); if (ls.length === 1) ls[0].pct = 100; }
    else return;
    pintar(); onChange?.(get());
  });
  pintar();
  return get;
}
// Botón de centro de costo de una línea: muestra el escogido o el que hereda.
const btnCC = (dist, i, hereda = []) => `<button type="button" class="ghost sm cc-b ${tieneDist(dist) ? '' : 'muted'}" data-ccl="${i}" title="Centro de costo de la línea">${esc(tieneDist(dist) ? textoDist(dist, centros()) : tieneDist(hereda) ? `General: ${textoDist(hereda, centros())}` : 'Escoger…')}</button>`;
// Diálogo para escoger el centro de costo de una línea. Sin centro, la línea usa el del producto o el general del documento.
function dialogoDist(titulo, dist, alGuardar) {
  dialogo(`<h2>${esc(titulo)}</h2><p class="hint">Deja vacío para usar el centro general del documento (o el del producto). Con <b>Repartir</b> el valor se divide por porcentajes.</p><div id="ddBox"></div>${pie('Aceptar')}`, () => {
    const d = get(), errs = erroresDist(d, ccCfg(), centros()); if (errs.length) throw new Error(errs.join(' ')); alGuardar(d);
  });
  const get = editorDist($('ddBox'), dist);
}
// Panel del centro de costo general de un documento (vacío si la empresa no usa centros de costo).
const panelCC = (txt = 'Se usa en las líneas que no tienen el suyo y, si el alcance incluye el balance, en clientes, proveedores, impuestos y pagos.') => ccCfg().activo ? `<section class="panel stack"><div class="vhead"><h3>Centro de costo general</h3><a class="hint" href="#/centroscfg">Configurar</a></div><div id="ccGen"></div><p class="hint">${txt}</p></section>` : '';
// Mensaje si a una cuenta del alcance le falta centro en el asiento que se va a guardar.
function errSinCentro(ms) {
  const cfg = ccCfg(), f = sinCentro(aplicarCC(ms, cfg), cfg);
  return f.length ? `Falta el centro de costo "${cfg.niveles[0].nombre}" para la cuenta ${f.join(', ')}: escoge el centro general del documento o el de cada línea.` : '';
}
function vCentrosCfg(m) {
  const cfg = ccCfg(), todos = centros();
  m.innerHTML = `<header class="vhead"><div><a class="back" href="#/config">← Configuración</a><h2>Centros de costo</h2><p class="sub">Un filtro de la misma contabilidad: los informes por centro de costo siempre suman igual que los contables.</p></div></header>
  <section class="panel stack">
    <label class="check"><input type="checkbox" id="ccA" ${cfg.activo ? 'checked' : ''}> <b>Trabajar con centros de costo</b></label>
    <div class="grid2">${campoSel('cc_alc', 'Alcance', ALCANCES, cfg.alcance)}<div></div></div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nivel</th><th>Nombre del nivel</th><th>Uso</th></tr></thead><tbody>
      ${cfg.niveles.map(n => `<tr><td class="mono">${n.nivel}</td><td><input id="ccN${n.nivel}" maxlength="40" value="${esc(n.nombre)}" ${n.nivel > 1 && !n.activo ? 'placeholder="Por ejemplo: Obras"' : ''}></td>
        <td>${n.nivel === 1 ? '<span class="tag ok">Obligatorio</span>' : `<label class="check"><input type="checkbox" id="ccH${n.nivel}" ${n.activo ? 'checked' : ''} ${n.nivel === 3 && !cfg.niveles[1].activo ? 'disabled' : ''}> Habilitado (opcional en cada línea)</label>`}</td></tr>`).join('')}
    </tbody></table></div>
    <p class="hint">Cada nivel es una lista independiente: por ejemplo Nivel 1 <b>Máquinas</b> y Nivel 2 <b>Obras</b>, y en cada línea escoges la máquina y la obra donde trabajó. Con el centro activo, ninguna línea de una cuenta del alcance se guarda sin el nivel 1.</p>
    <div class="row"><button class="primary" id="ccG">Guardar configuración</button></div>
  </section>
  ${cfg.niveles.filter(n => n.activo).map(n => `<section class="panel stack"><header class="vhead"><h3>${esc(n.nombre)} <span class="hint">nivel ${n.nivel}</span></h3><button data-nc="${n.nivel}">Nuevo</button></header>
    ${centrosDe(todos, n.nivel, true).length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Código</th><th>Nombre</th><th></th></tr></thead><tbody>${centrosDe(todos, n.nivel, true).map(c => `<tr class="${c.activo === false ? 'muted' : ''}"><td class="mono">${esc(c.codigo)}</td><td>${esc(c.nombre)}${c.activo === false ? ' <span class="tag">Inactivo</span>' : ''}</td><td class="r"><button class="sm ghost" data-ec="${c.id}">Editar</button></td></tr>`).join('')}</tbody></table></div>` : `<p class="muted">Todavía no hay ${esc(n.nombre.toLowerCase())}.</p>`}
  </section>`).join('')}`;
  const leer = () => ({ activo: $('ccA').checked, alcance: $('f_cc_alc').value, niveles: [1, 2, 3].map(k => ({ nombre: $('ccN' + k).value.trim(), activo: k === 1 ? true : !!$('ccH' + k)?.checked && (k === 2 || $('ccH2').checked) })) });
  if ($('ccH2')) $('ccH2').onchange = () => { $('ccH3').disabled = !$('ccH2').checked; if (!$('ccH2').checked) $('ccH3').checked = false; };
  $('ccG').onclick = async () => {
    const n = leer();
    if (n.activo && !centrosDe(todos, 1).length && !await confirmar('Activar sin centros', `Todavía no has creado ${esc(cfgCC({ cc: n }).niveles[0].nombre.toLowerCase())}. Mientras no existan, no podrás guardar comprobantes con cuentas del alcance.`, 'Activar igual')) return;
    try { await guardarContab('cc', n); toast('Centros de costo guardados.'); route(); } catch (er) { fail(er); }
  };
  const formC = (c) => dialogo(`<h2>${c.id ? 'Editar' : 'Nuevo'}: ${esc(cfg.niveles[c.nivel - 1].nombre.toLowerCase())}</h2>
    <div class="grid2">${campo('codigo', 'Código', c.codigo || '', 'required maxlength="20" class="mono"')}${campo('nombre', 'Nombre', c.nombre || '', 'required maxlength="100"')}</div>
    ${c.id ? check('activo', 'Activo', c.activo !== false) : ''}${pie()}`, async fd => {
    const row = { empresa_id: S.eid, nivel: c.nivel, codigo: String(fd.get('codigo')).trim(), nombre: String(fd.get('nombre')).trim(), activo: c.id ? fd.get('activo') === 'on' : true };
    const errs = erroresCentro({ ...row, id: c.id }, todos); if (errs.length) throw new Error(errs.join(' '));
    try { await store.save('centros_costo', c.id ? { ...row, id: c.id } : row); } catch (er) { throw faltaSqlCC(er); }
    await cargarEmpresa(); toast('Guardado.'); route();
  });
  m.querySelectorAll('[data-nc]').forEach(b => b.onclick = () => formC({ nivel: Number(b.dataset.nc), codigo: String(centrosDe(todos, Number(b.dataset.nc), true).length + 1).padStart(2, '0') }));
  m.querySelectorAll('[data-ec]').forEach(b => b.onclick = () => formC(todos.find(x => x.id === b.dataset.ec)));
}
function vFormasPago(m) {
  const P = param(), todas = formasPago(emp()?.contabilidad, P);
  const fila = f => `<tr><td><b>${esc(f.nombre)}</b></td><td>${f.credito ? '<span class="tag">Crédito</span>' : '<span class="tag ok">Contado</span>'}</td>
    <td class="mono">${f.credito ? (f.uso === 'venta' ? P.clientes : P.proveedores) : esc(f.cuenta)} <span class="muted">${esc(nomCta(f.credito ? (f.uso === 'venta' ? P.clientes : P.proveedores) : f.cuenta))}</span></td>
    <td>${f.credito ? (f.uso === 'venta' ? 'Queda en cartera' : 'Queda en cuentas por pagar') : 'Queda pagada'}</td>
    <td class="r nowrap"><button class="sm" data-ef="${f.id}">Editar</button><button class="sm ghost" data-bf="${f.id}">Quitar</button></td></tr>`;
  const tabla = (uso, titulo) => `<section class="panel stack"><header class="vhead"><h3>${titulo}</h3><button class="primary" data-nf="${uso}">Nueva forma de pago</button></header>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Forma de pago</th><th>Tipo</th><th>Cuenta</th><th>Efecto</th><th></th></tr></thead><tbody>
    ${todas.filter(f => f.uso === uso).map(fila).join('') || '<tr><td colspan="5" class="muted">Sin formas de pago.</td></tr>'}</tbody></table></div></section>`;
  m.innerHTML = `<header class="vhead"><div><h2>Formas de pago</h2><p class="sub">Las que aparecen al hacer una factura de venta o de compra, y la cuenta a la que va cada una.</p></div></header>
    ${tabla('venta', 'Facturas de venta')}${tabla('compra', 'Facturas de compra y documentos soporte')}
    <p class="hint">A <b>crédito</b>: usa la cuenta de clientes o de proveedores de la empresa (Plan de cuentas › Cuentas de la empresa) y queda pendiente hasta el recibo o el egreso. De <b>contado</b>: el valor va directo a la cuenta que escojas (caja, bancos, o en compras un pasivo como una tarjeta de crédito) y no queda pendiente.</p>`;
  const guardar = async lista => { await store.save('empresas', { id: S.eid, contabilidad: { ...(emp()?.contabilidad || {}), formas_pago: lista } }); await recargar(); vFormasPago(m); };
  m.querySelectorAll('[data-nf]').forEach(b => b.onclick = () => formFormaPago({ uso: b.dataset.nf, credito: false }, todas, guardar));
  m.querySelectorAll('[data-ef]').forEach(b => b.onclick = () => formFormaPago(todas.find(f => f.id === b.dataset.ef), todas, guardar));
  m.querySelectorAll('[data-bf]').forEach(b => b.onclick = async () => {
    const f = todas.find(x => x.id === b.dataset.bf);
    if (todas.filter(x => x.uso === f.uso).length < 2) return toast('Debe quedar al menos una forma de pago.', true);
    try { await guardar(todas.filter(x => x.id !== f.id)); toast('Forma de pago quitada.'); } catch (e) { fail(e); }
  });
}
function formFormaPago(f, todas, guardar) {
  const ctas = cuentasAux().filter(c => f.uso === 'venta' ? /^1[1-3]/.test(c.codigo) : /^(1[1-3]|2)/.test(c.codigo));
  dialogo(`<h2>${f.id ? 'Editar' : 'Nueva'} forma de pago · ${f.uso === 'venta' ? 'ventas' : 'compras'}</h2>
    <div><label for="ff_n">Nombre</label><input id="ff_n" name="nombre" required maxlength="50" value="${esc(f.nombre || '')}" placeholder="${f.uso === 'venta' ? 'Ej.: Transferencia Bancolombia' : 'Ej.: Tarjeta de crédito empresarial'}"></div>
    <div><label for="ff_t">Tipo</label><select id="ff_t" name="credito">${opts([['no', 'Contado (queda pagada)'], ['si', f.uso === 'venta' ? 'Crédito (queda en cartera)' : 'Crédito (queda en cuentas por pagar)']], f.credito ? 'si' : 'no')}</select></div>
    <div id="ff_w"><label for="ff_c">Cuenta</label><input id="ff_c" name="cuenta" list="ctasFP" class="mono" value="${esc(f.cuenta || '')}" autocomplete="off" placeholder="Código o nombre">
      <datalist id="ctasFP">${optsLista(ctas)}</datalist>
      <p class="hint">${f.uso === 'venta' ? 'Caja, bancos u otra cuenta del activo (11, 12 o 13).' : 'Caja o bancos, o un pasivo (clase 2) como una tarjeta de crédito u obligación financiera.'}</p></div>${pie()}`, async fd => {
    const credito = fd.get('credito') === 'si', nombre = String(fd.get('nombre') || '').trim(), cuenta = String(fd.get('cuenta') || '').trim().split(' ')[0];
    if (!nombre) throw new Error('Escribe el nombre de la forma de pago.');
    if (!credito) {
      if (!esAuxiliar(cuenta)) throw new Error('Escoge una cuenta auxiliar de 8 dígitos.');
      if (!idxCuentas()[cuenta]) throw new Error(`La cuenta ${cuenta} no existe en el plan de cuentas.`);
    }
    const nueva = { id: f.id || `${f.uso[0]}-${Date.now().toString(36)}`, uso: f.uso, nombre, credito, cuenta: credito ? '' : cuenta };
    await guardar(f.id ? todas.map(x => x.id === f.id ? nueva : x) : [...todas, nueva]);
    toast('Forma de pago guardada.');
  });
  const ver = () => { $('ff_w').hidden = $('ff_t').value === 'si'; };
  $('ff_t').onchange = ver; ver();
}
/* ---------- Cierre contable ---------- */
function vCierre(m) {
  // Los movimientos se calculan solo al generar (con mucha información tarda).
  let ms0; const ms = () => ms0 ||= movs();
  const anios = aniosConDatos();
  const actual = String(Number(hoy().slice(0, 4)) - (hoy().slice(5) < '12-31' ? 1 : 0));
  let anio = anios.includes(actual) ? actual : anios[0] || actual;
  const P = { util: '36050501', perd: '36100501' };
  const ctas3 = cuentasAux().filter(c => /^3/.test(c.codigo));
  m.innerHTML = `<header class="vhead"><div><h2>Cierre contable</h2><p class="sub">Cancela los ingresos, gastos y costos del año y lleva el resultado a la cuenta de utilidad o de pérdida del ejercicio.</p></div></header>
    <section class="panel stack"><div class="row filters">
      <div><label for="ca">Año que cierra</label><select id="ca">${(anios.length ? anios : [actual]).map(a => `<option ${a === anio ? 'selected' : ''}>${a}</option>`).join('')}</select></div>
      <div class="grow"><label for="cu">Cuenta de la utilidad</label><input id="cu" list="ctas3" class="mono" value="${P.util}" autocomplete="off"><p class="hint" id="cuN"></p></div>
      <div class="grow"><label for="cp">Cuenta de la pérdida</label><input id="cp" list="ctas3" class="mono" value="${P.perd}" autocomplete="off"><p class="hint" id="cpN"></p></div></div>
      <div class="row filters"><div class="grow"><label for="ct">Tercero para la utilidad o pérdida y las líneas sin tercero</label><select id="ct">${optsTerceros(terceroEmpresa())}</select><p class="hint">Todas las líneas del cierre llevan tercero. Por lo general es la misma empresa.</p></div></div>
      <datalist id="ctas3">${optsLista(ctas3)}</datalist></section>
    <section class="panel stack" id="cOut"></section>
    <section class="panel stack"><div><h3>Bloqueo por mes</h3><p class="hint">Opcional. Si quieres, bloquea los meses ya revisados del año que cierras para que nadie cree, edite, anule ni elimine documentos con esas fechas. El comprobante de cierre se puede hacer aunque el año esté bloqueado. No mueve cuentas y se puede desbloquear. También está en Configuración › Bloqueo de periodos.</p></div><div id="cBloq" class="stack"></div></section>`;
  const pintarBloq = () => panelBloqueo($('cBloq'), $('ca').value, () => { ms0 = null; pintar(); });
  const pintar = () => {
    pintarBloq();
    anio = $('ca').value;
    const cu = $('cu').value.trim().split(' ')[0], cp = $('cp').value.trim().split(' ')[0];
    $('cuN').textContent = nomCta(cu); $('cpN').textContent = nomCta(cp);
    const hecho = comps().find(c => c.tipo === 'CI' && c.estado !== 'anulado' && c.fecha.startsWith(anio));
    const ct = $('ct').value, r = cierreAnual(ms(), anio, cu, cp, ct);
    $('cOut').innerHTML = `<div class="kpis"><div class="kpi"><span>Ingresos ${anio}</span><b class="mono">${money(r.ingresos)}</b></div><div class="kpi"><span>Gastos y costos</span><b class="mono">${money(r.gastos)}</b></div>
      <div class="kpi ${r.resultado < 0 ? 'warn' : ''}"><span>${r.resultado < 0 ? 'Pérdida' : 'Utilidad'} del ejercicio</span><b class="mono">${money(Math.abs(r.resultado))}</b></div></div>
      ${hecho ? `<p class="aviso">El año ${anio} ya está cerrado con el <a href="#/comp/${hecho.id}">${esc(nomComp(hecho))}</a> del ${fFecha(hecho.fecha)}. Si registras algo más en ${anio}, anula ese cierre y hazlo de nuevo.</p>` : ''}
      ${r.resultado ? `<p>La ${r.resultado < 0 ? 'pérdida' : 'utilidad'} de <b>${money(Math.abs(r.resultado))}</b> se lleva a <b class="mono">${esc(r.resultado < 0 ? cp : cu)}</b> ${esc(nomCta(r.resultado < 0 ? cp : cu))}, con fecha ${fFecha(r.fecha)}.</p>` : ''}
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Cuenta</th><th>Tercero</th><th class="r">Débito</th><th class="r">Crédito</th></tr></thead><tbody>
      ${r.lineas.map(l => `<tr><td><span class="mono">${l.cuenta}</span> ${esc(nomCta(l.cuenta))}</td><td>${esc(l.tercero_id ? terc(l.tercero_id)?.nombre || '' : '')}</td><td class="r mono">${valor(l.debito)}</td><td class="r mono">${valor(l.credito)}</td></tr>`).join('') || '<tr><td colspan="4" class="muted">No hay ingresos, gastos ni costos en ese año.</td></tr>'}</tbody></table></div>
      <div class="row end"><button class="primary" id="cGo" ${hecho || r.lineas.length < 2 ? 'disabled' : ''}>Hacer el cierre de ${anio}</button></div>`;
    if ($('cGo')) $('cGo').onclick = async () => {
      for (const [c, q] of [[cu, 'utilidad'], [cp, 'pérdida']]) if (!esAuxiliar(c) || !idxCuentas()[c]) return toast(`La cuenta de la ${q} (${c}) no es auxiliar o no existe en el plan de cuentas.`, true);
      if (r.lineas.some(l => !l.tercero_id)) return toast('Escoge el tercero para la utilidad o pérdida y las líneas sin tercero.', true);
      if (!await confirmar(`Cierre contable ${anio}`, `Se crea un comprobante de cierre con fecha ${fFecha(r.fecha)} que deja en cero los ingresos, gastos y costos de ${anio} y lleva la ${r.resultado < 0 ? 'pérdida' : 'utilidad'} de <b>${money(Math.abs(r.resultado))}</b> a ${esc(r.resultado < 0 ? cp : cu)}.<br>Si después hace falta, se anula el comprobante y se cierra de nuevo.`, 'Hacer el cierre')) return;
      try {
        const g = await store.save('comprobantes', { empresa_id: S.eid, tipo: 'CI', numero: siguienteComp('CI'), fecha: r.fecha, descripcion: `Cierre contable ${anio}`, lineas: r.lineas, estado: 'contabilizado' });
        await cargarEmpresa(); toast(`Cierre de ${anio} hecho.`); location.hash = '#/comp/' + g.id;
      } catch (e) { fail(e); }
    };
  };
  $('ca').onchange = pintar; $('cu').onchange = pintar; $('cp').onchange = pintar; $('ct').onchange = pintar;
  pintar();
}

/* ---------- Nómina ---------- */
const empleados = () => S.d?.empleados || [];
const nominas = () => S.d?.nominas || [];
const empById = id => empleados().find(e => e.id === id);
const nominaById = id => nominas().find(n => n.id === id);
const esEmpleado = tid => empleados().some(e => e.tercero_id === tid);
const pNom = () => paramNomina(emp()?.contabilidad);
const siguienteNomina = () => sigInt('NE', nominas());
const nomArea = a => (AREAS.find(x => x[0] === a) || AREAS[0])[1];
const faltaTablaNomina = e => /pensionado/.test(e.message) ? 'Falta correr en Supabase el archivo supabase/020_pensionado.sql.' : /borrador|nominas_estado_check|row-level security/.test(e.message) ? 'Falta correr en Supabase el archivo supabase/021_nomina_borrador.sql.' : /empleados|nominas/.test(e.message) && /exist|schema|relation|column/i.test(e.message) ? 'Falta crear las tablas de nómina en Supabase (archivo supabase/019_nomina.sql).' : e.message;
// El tercero de la propia empresa (mismo NIT), si está creado.
const terceroEmpresa = () => { const nit = String(emp()?.nit || '').replace(/\D/g, ''); return nit ? S.d?.terceros.find(t => String(t.numero).replace(/\D/g, '') === nit)?.id || '' : ''; };
// Entidades de seguridad social: un tercero puede ser varias (por ejemplo, un fondo de pensiones y cesantías).
const ENTIDADES_SS = [['eps', 'EPS (salud)'], ['pension', 'Fondo de pensiones'], ['cesantias', 'Fondo de cesantías'], ['caja', 'Caja de compensación'], ['arl', 'ARL'], ['parafiscales', 'ICBF o SENA']];
const entidadesDe = t => Array.isArray(t?.entidad_ss) ? t.entidad_ss : [];
// Lista para escoger una entidad: solo los terceros marcados con ese tipo. Una escogida antes sin marcar se deja, avisando.
const optsEntidad = (tipo, sel) => {
  const marcadas = S.d.terceros.filter(t => entidadesDe(t).includes(tipo)).sort((a, b) => a.nombre.localeCompare(b.nombre));
  const vieja = sel && !marcadas.some(t => t.id === sel) ? terc(sel) : null;
  const nom = ENTIDADES_SS.find(x => x[0] === tipo)?.[1] || tipo;
  return `<option value="">${marcadas.length ? '—' : `No hay terceros marcados como ${esc(nom)}`}</option>` + (vieja ? `<option value="${vieja.id}" selected>${esc(vieja.nombre)} (falta marcarlo como ${esc(nom)})</option>` : '')
    + marcadas.map(t => `<option value="${t.id}" ${t.id === sel ? 'selected' : ''}>${esc(t.nombre)} · ${esc(fmtNit(t.numero))}</option>`).join('');
};
const optsTerceros = (sel, excluir) => `<option value="">—</option>` + [...S.d.terceros].filter(t => t.id !== excluir).sort((a, b) => a.nombre.localeCompare(b.nombre)).map(t => `<option value="${t.id}" ${t.id === sel ? 'selected' : ''}>${esc(t.nombre)} · ${esc(fmtNit(t.numero))}</option>`).join('');

function vEmpleados(m) {
  let q = '', retirados = false;
  m.innerHTML = `<header class="vhead"><div><h2>Empleados</h2><p class="sub">Las personas que se liquidan en la nómina, con su salario, su área y sus entidades de seguridad social.</p></div><button class="primary" id="ne">Nuevo empleado</button></header>
    <div class="row filters"><input id="q" type="search" placeholder="Buscar por nombre, documento o cargo"><label class="check"><input type="checkbox" id="ret"> Ver retirados</label></div>
    <section class="panel" id="lst"></section>`;
  const pintar = () => {
    const l = empleados().filter(e => (retirados || e.activo !== false) && (!q || `${terc(e.tercero_id)?.nombre} ${terc(e.tercero_id)?.numero} ${e.cargo}`.toLowerCase().includes(q)))
      .sort((a, b) => (terc(a.tercero_id)?.nombre || '').localeCompare(terc(b.tercero_id)?.nombre || ''));
    $('lst').innerHTML = l.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nombre</th><th>Documento</th><th>Cargo</th><th>Área</th><th class="r">Salario</th><th>Ingreso</th><th></th></tr></thead><tbody>
      ${l.map(e => { const t = terc(e.tercero_id); return `<tr class="${e.activo === false ? 'muted' : ''}"><td><b>${esc(t?.nombre || '')}</b>${e.activo === false ? ' <span class="tag">Retirado</span>' : ''}</td><td class="mono nowrap">${esc(docId(t))}</td><td>${esc(e.cargo)}</td><td>${nomArea(e.area)}</td>
        <td class="r mono">${money(e.salario)}</td><td class="nowrap">${fFecha(e.fecha_ingreso)}</td><td class="r"><button class="sm" data-ed="${e.id}">Editar</button></td></tr>`; }).join('')}</tbody></table></div>`
      : `<p class="muted">${q ? 'Ningún empleado coincide.' : 'Todavía no hay empleados. Créalos para liquidar la nómina.'}</p>`;
  };
  $('q').oninput = () => { q = $('q').value.trim().toLowerCase(); pintar(); };
  $('ret').onchange = () => { retirados = $('ret').checked; pintar(); };
  $('ne').onclick = () => formEmpleado({});
  $('lst').onclick = ev => { const b = ev.target.closest('[data-ed]'); if (b) formEmpleado(empById(b.dataset.ed)); };
  pintar();
}
function formEmpleado(e) {
  const P = pNom();
  const personas = [...S.d.terceros].filter(t => t.id === e.tercero_id || (t.tipo_id !== '31' && !empleados().some(x => x.tercero_id === t.id && x.id !== e.id))).sort((a, b) => a.nombre.localeCompare(b.nombre));
  const f = dialogo(`<h2>${e.id ? 'Editar empleado' : 'Nuevo empleado'}</h2>
    <div><label for="f_tercero_id">Persona</label><div class="row nowrap"><select id="f_tercero_id" name="tercero_id" required><option value="">Escoge la persona…</option>${personas.map(t => `<option value="${t.id}" ${t.id === e.tercero_id ? 'selected' : ''}>${esc(t.nombre)} · ${esc(fmtNit(t.numero))}</option>`).join('')}</select>
      ${e.id ? '' : '<button type="button" id="nuevaP">+ Nueva persona</button>'}</div><p class="hint">Sus nombres, documento y dirección se toman del tercero.</p></div>
    <div class="grid2">${campo('cargo', 'Cargo', e.cargo || '', 'maxlength="80"')}${campoSel('contrato', 'Tipo de contrato', CONTRATOS, e.contrato || 'indefinido')}</div>
    <div class="grid2">${campo('salario', 'Salario mensual', num(e.salario) || '', 'type="number" min="0" step="1" class="mono" required')}${campo('fecha_ingreso', 'Fecha de ingreso', e.fecha_ingreso || '', 'type="date"')}</div>
    <div class="grid2">${campoSel('area', 'Área (define la cuenta del gasto)', AREAS.map(([k, n, c]) => [k, `${n} · ${c}`]), e.area || 'admin')}${campoSel('riesgo', 'Clase de riesgo ARL', RIESGOS.map(([k, n]) => [k, n]), e.riesgo || '1')}</div>
    <p>${check('auxilio', `Tiene derecho a auxilio de transporte (solo aplica si gana hasta 2 salarios mínimos: ${money(2 * P.smmlv)})`, e.auxilio !== false)}</p>
    <p>${check('pensionado', 'Es pensionado (no se le descuenta ni se le paga pensión ni fondo de solidaridad; la salud sí se liquida completa)', e.pensionado === true)}</p>
    <h3>Entidades</h3>
    <div class="grid2"><div><label for="f_eps">EPS</label><select id="f_eps" name="eps_id">${optsEntidad('eps', e.eps_id)}</select></div><div><label for="f_pen">Fondo de pensiones <span class="hint">(no aplica si es pensionado)</span></label><select id="f_pen" name="pension_id">${optsEntidad('pension', e.pension_id)}</select></div></div>
    <div class="grid2"><div><label for="f_ces">Fondo de cesantías</label><select id="f_ces" name="cesantias_id">${optsEntidad('cesantias', e.cesantias_id)}</select></div><div><label for="f_caja">Caja de compensación</label><select id="f_caja" name="caja_id">${optsEntidad('caja', e.caja_id)}</select></div></div>
    <p class="hint">Solo salen los terceros marcados como esa entidad. Si falta una, créala o edítala en <a href="#/proveedores">Proveedores</a> y marca qué es (EPS, fondo de pensiones, cesantías, caja). La ARL, el ICBF y el SENA son de la empresa: van en Configuración de nómina.</p>
    <div class="grid2">${campo('banco', 'Banco', e.banco || '', 'maxlength="60"')}${campo('cuenta_bancaria', 'Cuenta bancaria', e.cuenta_bancaria || '', 'maxlength="40" class="mono"')}</div>
    ${ccCfg().activo ? `<h3>Centro de costo</h3><div id="ecc"></div><p class="hint">La nómina de este empleado (gastos, costos y, si el alcance incluye el balance, sus pasivos) va a este centro. Con <b>Repartir</b> se divide por porcentajes, por ejemplo 70 % en una obra y 30 % en otra.</p>` : ''}
    ${e.id ? `<div class="grid2">${campo('fecha_retiro', 'Fecha de retiro', e.fecha_retiro || '', 'type="date"')}<div class="checkcell">${check('activo', 'Activo (se liquida en la nómina)', e.activo !== false)}</div></div>` : ''}
    ${pie()}`, async fd => {
    const tercero_id = fd.get('tercero_id'), salario = r2(num(fd.get('salario')));
    if (!tercero_id) throw new Error('Escoge la persona o créala con "+ Nueva persona".');
    if (salario <= 0) throw new Error('Escribe el salario mensual.');
    if (empleados().some(x => x.id !== e.id && x.tercero_id === tercero_id)) throw new Error('Esa persona ya es empleado.');
    const ent = k => fd.get(k) || null;
    if (['eps_id', 'pension_id', 'cesantias_id', 'caja_id'].some(k => ent(k) === tercero_id)) throw new Error('La EPS, el fondo o la caja no pueden ser el mismo empleado: escoge la entidad.');
    const row = { empresa_id: S.eid, tercero_id, cargo: String(fd.get('cargo') || '').trim(), contrato: fd.get('contrato'), salario, fecha_ingreso: fd.get('fecha_ingreso') || null, area: fd.get('area'), riesgo: fd.get('riesgo'),
      auxilio: fd.get('auxilio') === 'on', ...(fd.get('pensionado') === 'on' || e.pensionado !== undefined ? { pensionado: fd.get('pensionado') === 'on' } : {}), eps_id: ent('eps_id'), pension_id: ent('pension_id'), cesantias_id: ent('cesantias_id'), caja_id: ent('caja_id'), banco: String(fd.get('banco') || '').trim(), cuenta_bancaria: String(fd.get('cuenta_bancaria') || '').trim(),
      ...(e.id ? { fecha_retiro: fd.get('fecha_retiro') || null, activo: fd.get('activo') === 'on' } : { activo: true }) };
    if (getCC) { const d = getCC(), errs = erroresDist(d, ccCfg(), centros()); if (errs.length) throw new Error(errs.join(' ')); row.cc = d; }
    try { await store.save('empleados', e.id ? { ...row, id: e.id } : row); } catch (x) { if (/\bcc\b/.test(x.message) && /column|schema/i.test(x.message)) throw new Error('Falta correr en Supabase el archivo supabase/035_centros_documentos.sql.'); throw new Error(faltaTablaNomina(x)); }
    await cargarEmpresa(); toast('Empleado guardado.'); route();
  }, { ancho: true });
  const getCC = $('ecc') ? editorDist($('ecc'), e.cc) : null;
  if ($('nuevaP')) $('nuevaP').onclick = () => {
    const actual = Object.fromEntries(new FormData(f)); $('dlg').close();
    formTercero({ tipo_id: '13', tipo_persona: 'natural' }, async t => { await cargarEmpresa(); setTimeout(() => formEmpleado({ ...e, ...actual, tercero_id: t.id }), 0); }, 'empleado');
  };
}

function vNominaCfg(m) {
  const P = pNom(), g = emp()?.contabilidad?.nomina || {};
  const fila = c => {
    const gasto = c.tipo !== 'ded', pasivo = c.tipo !== 'dev';
    const inp = (area, def) => `<input class="mono w-cod" list="ctasNom" data-c="${c.k}" data-a="${area}" value="${esc(P.cuentas?.[c.k]?.[area] || '')}" placeholder="${def}" autocomplete="off" aria-label="${esc(c.nombre)} ${area}">`;
    return `<tr><td><b>${esc(c.nombre)}</b>${c.pct ? ` <span class="hint">${String(c.pct).replace('.', ',')} %</span>` : ''}</td>
      ${AREAS.map(([a]) => `<td>${gasto ? inp(a, cuentaGasto({}, c.k, a)) : ''}</td>`).join('')}<td>${pasivo ? inp('pasivo', CONCEPTO[c.k].pasivo) : ''}</td></tr>`;
  };
  const grupo = (tipo, titulo) => `<tr class="sub-row"><td colspan="5"><b>${titulo}</b></td></tr>${CONCEPTOS_NOM.filter(c => c.tipo === tipo).map(fila).join('')}`;
  m.innerHTML = `<header class="vhead"><div><h2>Configuración de nómina</h2><p class="sub">Valores del año, entidades de la empresa y la cuenta de cada concepto.</p></div></header>
  <form id="nc" class="stack">
    <section class="panel stack"><h3>Valores del año</h3>
      <div class="grid3">${campo('smmlv', 'Salario mínimo mensual', P.smmlv, 'type="number" min="0" step="1" class="mono"')}${campo('auxilio', 'Auxilio de transporte mensual', P.auxilio, 'type="number" min="0" step="1" class="mono"')}${campoSel('periodo', 'Periodo de pago', PERIODOS, P.periodo)}</div>
      <p class="hint">Revisa el salario mínimo y el auxilio de transporte de cada año en el decreto del Gobierno.</p>
      <div class="grid3">${campo('horas_mes', 'Horas ordinarias del mes', P.horas_mes, 'type="number" min="1" step="1" class="mono"')}</div>
      <p class="hint">La hora ordinaria es el salario dividido por estas horas (jornada de 42 horas semanales = 210 al mes).</p>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Horas extra y recargos</th><th class="r">Porcentaje</th></tr></thead><tbody>
        ${TIPOS_HORA.map(t => `<tr><td>${t.nombre} <span class="hint">${t.extra ? 'hora completa + %' : 'solo el %'}</span></td><td><input name="ph_${t.k}" type="number" min="0" step="0.01" class="r mono w-num" value="${esc(P.pct_horas?.[t.k] ?? '')}" placeholder="${t.pct}" aria-label="${t.nombre}"></td></tr>`).join('')}</tbody></table></div>
      <p class="hint">Vacío = el de ley (Ley 2466 de 2025: recargo dominical y festivo 90 % desde julio de 2026, 100 % desde julio de 2027).</p>
      <p>${check('exonerada', 'La empresa está exonerada de salud 8,5 %, ICBF y SENA por los empleados que ganan menos de 10 salarios mínimos (artículo 114-1 del Estatuto Tributario)', P.exonerada)}</p></section>
    <section class="panel stack"><h3>Entidades de la empresa</h3>
      <div class="grid3"><div><label for="f_arl">ARL</label><select id="f_arl" name="arl_id">${optsEntidad('arl', P.arl_id)}</select></div><div><label for="f_icbf">ICBF</label><select id="f_icbf" name="icbf_id">${optsEntidad('parafiscales', P.icbf_id)}</select></div><div><label for="f_sena">SENA</label><select id="f_sena" name="sena_id">${optsEntidad('parafiscales', P.sena_id)}</select></div></div>
      <p class="hint">Son los terceros a los que queda el saldo por pagar. Las EPS, fondos y cajas de cada empleado se escogen en su ficha.</p></section>
    <section class="panel stack"><h3>Cuentas</h3>
      <p class="hint">Vacías = las sugeridas (en gris). El gasto va según el área del empleado. Si una cuenta no existe en el plan, se crea al guardar la primera nómina que la use.</p>
      <div>${campo('cuenta_neto', 'Salarios por pagar (neto de la nómina)', g.cuenta_neto || '', `list="ctasNom" class="mono" placeholder="${CUENTA_NETO}" autocomplete="off"`)}</div>
      <datalist id="ctasNom">${optsLista(cuentasAux().filter(x => /^(13|23|25|51|52|72)/.test(x.codigo)))}</datalist>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Concepto</th>${AREAS.map(([, n]) => `<th>Gasto ${n.toLowerCase()}</th>`).join('')}<th>Por pagar</th></tr></thead><tbody>
        ${grupo('dev', 'Devengados')}${grupo('ded', 'Deducciones')}${grupo('apo', 'Aportes de la empresa')}${grupo('pro', 'Provisiones de prestaciones')}</tbody></table></div>
      <p class="hint">Fondo de solidaridad: 1 % desde 4 salarios mínimos, hasta 2 % desde 20. ARL según la clase de riesgo de cada empleado. Cesantías y prima: 8,33 % cada una sobre lo salarial más el auxilio; intereses: 12 % de las cesantías; vacaciones: 4,17 % sobre el salario (15 días por año). Quincenal: la primera va del 1 al 15 y la segunda del 16 al 30, siempre por 15 días.</p></section>
    <div class="row end"><button class="primary">Guardar configuración</button></div>
  </form>`;
  $('nc').onsubmit = async ev => {
    ev.preventDefault();
    const fd = new FormData($('nc')), cuentas = {};
    try {
      for (const i of m.querySelectorAll('[data-c]')) {
        const v = i.value.trim().split(' ')[0]; if (!v) continue;
        if (!/^\d{8}$/.test(v)) throw new Error(`${CONCEPTO[i.dataset.c].nombre}: la cuenta ${v} debe ser auxiliar de 8 dígitos.`);
        (cuentas[i.dataset.c] = cuentas[i.dataset.c] || {})[i.dataset.a] = v;
      }
      const neto = String(fd.get('cuenta_neto') || '').trim().split(' ')[0];
      if (neto && !/^\d{8}$/.test(neto)) throw new Error('La cuenta de salarios por pagar debe ser auxiliar de 8 dígitos.');
      if (num(fd.get('smmlv')) <= 0) throw new Error('Escribe el salario mínimo.');
      const pct_horas = {}; for (const t of TIPOS_HORA) { const x = String(fd.get('ph_' + t.k) || '').trim(); if (x !== '') pct_horas[t.k] = num(x); }
      await guardarContab('nomina', { horas_mes: num(fd.get('horas_mes')) || 210, pct_horas, smmlv: num(fd.get('smmlv')), auxilio: num(fd.get('auxilio')), periodo: fd.get('periodo'), exonerada: fd.get('exonerada') === 'on',
        arl_id: fd.get('arl_id') || '', icbf_id: fd.get('icbf_id') || '', sena_id: fd.get('sena_id') || '', cuenta_neto: neto, cuentas });
      toast('Configuración de nómina guardada.'); vNominaCfg(m);
    } catch (e) { fail(e); }
  };
}

function vNominas(m) {
  let anuladas = false;
  m.innerHTML = `<header class="vhead"><div><h2>Liquidaciones de nómina</h2><p class="sub">Cada nómina se contabiliza al guardarla: salarios, deducciones, aportes y provisiones.</p></div><a class="btn primary" href="#/nominanueva">Liquidar nómina</a></header>
    <div class="row filters"><label class="check"><input type="checkbox" id="anu"> Ver anuladas</label></div><section class="panel" id="lst"></section>`;
  const pintar = () => {
    const l = nominas().filter(n => anuladas || n.estado !== 'anulado').sort((a, b) => b.hasta.localeCompare(a.hasta) || b.numero - a.numero);
    $('lst').innerHTML = l.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Número</th><th>Periodo</th><th class="r">Empleados</th><th class="r">Devengado</th><th class="r">Deducciones</th><th class="r">Neto a pagar</th><th></th></tr></thead><tbody>
      ${l.map(n => `<tr class="click ${n.estado === 'anulado' ? 'muted' : ''}" data-go="#/nominadoc/${n.id}"><td class="mono nowrap"><a href="#/nominadoc/${n.id}">${numNE(n.numero)}</a>${n.estado === 'borrador' ? ' <span class="tag">Borrador</span>' : ''}</td><td class="nowrap">${nomPeriodo(n)}</td><td class="r">${(n.lineas || []).length}</td>
        <td class="r mono">${money(n.devengado)}</td><td class="r mono">${money(n.deducciones)}</td><td class="r mono"><b>${money(n.neto)}</b></td><td>${n.estado === 'anulado' ? '<span class="tag bad">Anulada</span>' : ''}</td></tr>`).join('')}</tbody></table></div>`
      : `<p class="muted">${empleados().length ? 'Todavía no hay nóminas liquidadas.' : 'Primero crea los empleados en Nómina › Empleados.'}</p>`;
  };
  $('anu').onchange = () => { anuladas = $('anu').checked; pintar(); };
  pintar();
}

// Días que trabaja un empleado en el periodo (si entró o salió en medio), sobre 30 o 15.
function diasEmpleado(e, desde, hasta, base) {
  const ini = e.fecha_ingreso && e.fecha_ingreso > desde ? e.fecha_ingreso : desde, fin = e.fecha_retiro && e.fecha_retiro < hasta ? e.fecha_retiro : hasta;
  if (fin < ini) return 0;
  if (ini === desde && fin === hasta) return base;
  return Math.max(0, Math.min(base, dias360(ini, fin)));
}
// Días comerciales (meses de 30): el 31 y el último día de febrero cuentan como 30.
function dias360(ini, fin) {
  const d = f => { const [y, m, dd] = f.split('-').map(Number); return [y, m, dd >= 30 || f === finMes(f) ? 30 : dd]; };
  const [y1, m1, d1] = d(ini), [y2, m2, d2] = d(fin);
  return (y2 - y1) * 360 + (m2 - m1) * 30 + (d2 - d1) + 1;
}
const MESES_NOM = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
// "1.ª quincena (1 al 15) de noviembre de 2026", "2.ª quincena (16 al 30)…" o "noviembre de 2026".
function nomPeriodo(n) {
  const mes = `${MESES_NOM[Number(n.desde.slice(5, 7)) - 1]} de ${n.desde.slice(0, 4)}`, d = n.desde.slice(8), h = n.hasta.slice(8), comp = n.desde.slice(0, 7) === n.hasta.slice(0, 7);
  if (n.periodo === 'quincenal' && comp && d === '01' && h === '15') return `1.ª quincena (1 al 15) de ${mes}`;
  if (n.periodo === 'quincenal' && comp && d === '16' && n.hasta === finMes(n.hasta)) return `2.ª quincena (16 al 30) de ${mes}`;
  if (n.periodo !== 'quincenal' && comp && d === '01' && n.hasta === finMes(n.hasta)) return mes.charAt(0).toUpperCase() + mes.slice(1);
  return `${fFecha(n.desde)} a ${fFecha(n.hasta)}`;
}
function vNominaEditor(m, id) {
  const P = pNom(), x = id && nominaById(id);
  if (id && !x) { m.innerHTML = '<p>No se encontró la nómina.</p>'; return; }
  if (x && x.estado === 'anulado') { location.replace('#/nominadoc/' + id); return; }
  const ult = [...nominas()].filter(n => n.estado !== 'anulado').sort((a, b) => b.hasta.localeCompare(a.hasta))[0];
  // Periodo propuesto: el siguiente al de la última nómina, o el mes (o la quincena) actual.
  const propuesto = per => {
    const base = ult ? sumarDias(ult.hasta, 1) : hoy().slice(0, 8) + (per === 'quincenal' && Number(hoy().slice(8)) > 15 ? '16' : '01');
    const desde = per === 'mensual' ? base.slice(0, 8) + '01' : base.slice(8) <= '15' ? base.slice(0, 8) + '01' : base.slice(0, 8) + '16';
    return { desde, hasta: per === 'mensual' || desde.slice(8) === '16' ? finMes(desde) : desde.slice(0, 8) + '15' };
  };
  const n = x ? JSON.parse(JSON.stringify(x)) : { periodo: P.periodo, ...propuesto(P.periodo), novedades: {}, observaciones: '' };
  if (!x) n.fecha = n.hasta;
  const nov = n.novedades || {};
  if (x) for (const l of x.lineas || []) nov[l.empleado_id] = { ...(nov[l.empleado_id] || {}), incluir: true, dias: l.dias };
  const lista = () => empleados().filter(e => (x && (x.lineas || []).some(l => l.empleado_id === e.id)) || (e.activo !== false && (!e.fecha_ingreso || e.fecha_ingreso <= n.hasta) && (!e.fecha_retiro || e.fecha_retiro >= n.desde)))
    .sort((a, b) => (terc(a.tercero_id)?.nombre || '').localeCompare(terc(b.tercero_id)?.nombre || ''));
  const COLS = [['dias', 'Días'], ...NOVEDADES.map(c => [c.k, c.nombre])];
  m.innerHTML = `<header class="vhead"><div><a class="back" href="#/nomina">← Liquidaciones de nómina</a><h2>${x ? `Editar nómina ${numNE(x.numero)}` : 'Liquidar nómina'}</h2>
    <p class="sub">Escribe las novedades del periodo. Salario, auxilio, seguridad social, aportes y provisiones se calculan solos.</p></div></header>
  <form id="nf" class="stack" novalidate>
    <section class="panel grid-doc">
      <div><label for="np">Periodo</label><select id="np">${opts(PERIODOS, n.periodo)}</select></div>
      <div><label for="nmes">Mes</label><input id="nmes" type="month" value="${n.desde.slice(0, 7)}" required></div>
      <div id="nqBox"><label for="nq">Quincena</label><select id="nq"><option value="1" ${n.desde.slice(8) <= '15' ? 'selected' : ''}>Primera (1 al 15)</option><option value="2" ${n.desde.slice(8) > '15' ? 'selected' : ''}>Segunda (16 al 30)</option></select></div>
      <input id="nd" type="hidden" value="${n.desde}"><input id="nh" type="hidden" value="${n.hasta}">
      <p class="hint span2" id="nPer"></p>
      <div><label for="nfe">Fecha de contabilización</label><input id="nfe" type="date" value="${n.fecha}" required></div>
      <div><label>Número</label><p class="mono">${x ? numNE(x.numero) : `${numNE(siguienteNomina())} (al guardar)`}</p></div>
    </section>
    <section class="panel stack"><h3>Empleados</h3><div id="nl"></div><p class="aviso" id="nWarn" hidden></p></section>
    <section class="panel grid-doc"><div class="span2 c-obs"><label for="nob">Observaciones</label><textarea id="nob" rows="2" maxlength="1000">${esc(n.observaciones || '')}</textarea></div><div class="span2 totbox" id="ntot"></div></section>
    <section class="panel stack"><h3>Contabilización</h3><div id="nas"></div></section>
    <div class="err" id="nErr" hidden></div>
    <div class="row end sticky-actions"><span class="spacer"></span><a class="btn ghost" href="${x ? '#/nominadoc/' + x.id : '#/nomina'}">Cancelar</a>${!x || x.estado === 'borrador' ? '<button type="button" id="nBor">Guardar borrador</button>' : ''}<button type="submit" class="primary" id="nSave">${x && x.estado !== 'borrador' ? 'Guardar cambios' : 'Guardar y contabilizar'}</button></div>
  </form>`;
  const base = () => $('np').value === 'quincenal' ? 15 : 30;
  const novDe = e => { const v = nov[e.id] || {}; return { ...v, dias: v.dias === undefined || v.dias === '' ? diasEmpleado(e, $('nd').value, $('nh').value, base()) : v.dias }; };
  const verAsiento = { ver: 'resumen' };
  const calc = () => { const PP = { ...P, periodo: $('np').value }; return lista().filter(e => (nov[e.id]?.incluir ?? true)).map(e => liquidar(e, novDe(e), PP)).filter(l => l.dias > 0 || l.devengado > 0); };
  const pintarTabla = () => {
    const es = lista();
    $('nl').innerHTML = !es.length ? '<p class="muted">No hay empleados activos en este periodo. <a href="#/empleados">Crea los empleados</a>.</p>' :
      `<div class="tbl-wrap"><table class="tbl nomina"><thead><tr><th></th><th>Empleado</th><th class="r">Salario</th>${COLS.map(([, t]) => `<th class="r">${t}</th>`).join('')}<th class="r">Devengado</th><th class="r">Deducciones</th><th class="r">Neto</th></tr></thead><tbody>
      ${es.map(e => { const v = novDe(e), inc = nov[e.id]?.incluir ?? true; return `<tr data-e="${e.id}" class="${inc ? '' : 'muted'}"><td><input type="checkbox" data-inc ${inc ? 'checked' : ''} aria-label="Incluir"></td><td><b>${esc(terc(e.tercero_id)?.nombre || '')}</b><br><span class="hint">${esc(e.cargo || nomArea(e.area))}</span></td><td class="r mono">${money(e.salario)}</td>
        ${COLS.map(([k, t]) => k === 'horas_extra' ? `<td data-l="${t}" class="r"><button type="button" class="sm mono" data-horas>${celdaHoras(e, v)}</button></td>` : `<td data-l="${t}"><input data-k="${k}" type="number" min="0" ${k === 'dias' ? `max="30" step="1" class="r mono w-num"` : 'step="1" class="r mono w-val"'} value="${k === 'dias' ? v.dias : num(v[k]) || ''}" aria-label="${t}"></td>`).join('')}
        <td class="r mono" data-dv></td><td class="r mono" data-dd></td><td class="r mono" data-dn></td></tr>`; }).join('')}</tbody></table></div>`;
    resumen();
  };
  const resumen = () => {
    const ls = calc(), T = totalesNomina(ls);
    for (const tr of m.querySelectorAll('#nl tr[data-e]')) { const l = ls.find(y => y.empleado_id === tr.dataset.e); tr.querySelector('[data-dv]').textContent = l ? money(l.devengado) : ''; tr.querySelector('[data-dd]').textContent = l ? money(l.deducciones) : ''; tr.querySelector('[data-dn]').innerHTML = l ? `<b>${money(l.neto)}</b>` : ''; }
    $('ntot').innerHTML = `<dl class="tot"><dt>Devengado</dt><dd class="mono">${money(T.devengado)}</dd><dt>Deducciones</dt><dd class="mono">−${money(T.deducciones)}</dd><dt class="strong">Neto a pagar</dt><dd class="mono big">${money(T.neto)}</dd>
      <dt>Aportes de la empresa</dt><dd class="mono">${money(T.aportes)}</dd><dt>Provisiones de prestaciones</dt><dd class="mono">${money(T.provisiones)}</dd><dt class="strong">Costo total</dt><dd class="mono strong">${money(T.devengado + T.aportes + T.provisiones)}</dd></dl>`;
    const fal = entidadesFaltantes(ls), emps = fal.filter(f => !f.empresa), deE = fal.filter(f => f.empresa);
    $('nWarn').hidden = !fal.length;
    $('nWarn').innerHTML = fal.length ? `Faltan entidades: ${[emps.length ? `${emps.map(f => f.nombre).join(', ')} de algún empleado (<a href="#/empleados">Empleados</a>)` : '', deE.length ? `${deE.map(f => f.nombre).join(', ')} de la empresa (<a href="#/nominacfg">Configuración de nómina</a>)` : ''].filter(Boolean).join(' y ')}. Se puede guardar, pero esos saldos quedan sin tercero y no se pueden pagar con un egreso.` : '';
    const nuevas = Object.fromEntries(cuentasFaltantes([...cuentasDeNomina(ls), P.cuenta_neto], S.d.cuentas).map(c => [c.codigo, c.nombre]));
    vistaAsientoNomina($('nas'), { id: 'nuevo', numero: x?.numero || siguienteNomina(), fecha: $('nfe').value, lineas: ls, cuenta_neto: P.cuenta_neto, estado: 'contabilizado' }, nuevas, verAsiento);
  };
  // Horas extra y recargos: se escriben las horas por tipo y el valor sale solo (la DIAN pide tipo y cantidad).
  const celdaHoras = (e, v) => {
    const h = v.horas && Object.values(v.horas).some(x => num(x) > 0) ? valorHoras(e.salario, v.horas, { ...P }) : null;
    return h ? `${money(h.total)}<br><span class="hint">${h.detalle.reduce((s, d) => s + d.horas, 0)} h</span>` : num(v.horas_extra) ? `${money(v.horas_extra)}<br><span class="hint">sin horas</span>` : 'Horas';
  };
  $('nl').addEventListener('click', ev => {
    const b = ev.target.closest('[data-horas]'); if (!b) return;
    const tr = b.closest('tr[data-e]'), e = empById(tr.dataset.e), v = nov[e.id] = nov[e.id] || {}, h = v.horas || {};
    const hora = num(e.salario) / P.horas_mes;
    dialogo(`<h2>Horas extra y recargos</h2><p class="hint">${esc(terc(e.tercero_id)?.nombre || '')} · hora ordinaria ${money(hora)} (salario ÷ ${P.horas_mes} horas). Las horas extra se pagan completas más el recargo; los recargos, solo el porcentaje.</p>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tipo</th><th class="r">%</th><th class="r">Horas</th><th class="r">Valor</th></tr></thead><tbody>
      ${TIPOS_HORA.map(t => `<tr><td>${t.nombre}</td><td class="r mono">${String(P.pct_horas?.[t.k] ?? t.pct).replace('.', ',')}</td><td><input name="${t.k}" type="number" min="0" step="0.5" class="r mono w-num" value="${num(h[t.k]) || ''}" aria-label="${t.nombre}"></td><td class="r mono" data-hv="${t.k}"></td></tr>`).join('')}
      <tr class="strong"><td colspan="3">Total</td><td class="r mono" id="hTot"></td></tr></tbody></table></div>
      ${num(v.horas_extra) && !Object.values(h).some(x => num(x) > 0) ? `<p class="aviso">Esta nómina tenía ${money(v.horas_extra)} de horas extra sin detalle. Al escribir horas, el valor se calcula con ellas.</p>` : ''}${pie('Aceptar')}`, fd => {
      const nh = {}; for (const t of TIPOS_HORA) { const x = num(fd.get(t.k)); if (x < 0) throw new Error('Las horas no pueden ser negativas.'); if (x > 0) nh[t.k] = x; }
      v.horas = nh; if (Object.keys(nh).length) delete v.horas_extra;
      b.innerHTML = celdaHoras(e, v); resumen();
    }, { ancho: true });
    const f = $('dlgForm'), rec = () => { const x = {}; for (const t of TIPOS_HORA) x[t.k] = f.elements[t.k].value; const r = valorHoras(e.salario, x, P); for (const t of TIPOS_HORA) f.querySelector(`[data-hv="${t.k}"]`).textContent = money(r.detalle.find(d => d.tipo === t.k)?.valor || 0); $('hTot').textContent = money(r.total); };
    f.addEventListener('input', rec); rec();
  });
  $('nl').addEventListener('input', ev => {
    const tr = ev.target.closest('tr[data-e]'); if (!tr) return; const v = nov[tr.dataset.e] = nov[tr.dataset.e] || {};
    if (ev.target.dataset.k) v[ev.target.dataset.k] = ev.target.value;
    if (ev.target.hasAttribute('data-inc')) { v.incluir = ev.target.checked; tr.classList.toggle('muted', !v.incluir); }
    resumen();
  });
  // Mes + quincena → fechas. La segunda quincena va del 16 al último día del mes, pero siempre se liquida por 15 días.
  const fechasPer = () => {
    const mes = $('nmes').value, q = $('np').value === 'quincenal' ? $('nq').value : '';
    $('nqBox').hidden = !q;
    if (!mes) return;
    const desde = mes + (q === '2' ? '-16' : '-01'), hasta = q === '1' ? mes + '-15' : finMes(desde);
    $('nd').value = desde; $('nh').value = hasta; n.desde = desde; n.hasta = hasta;
    $('nPer').textContent = `Liquida ${nomPeriodo({ periodo: $('np').value, desde, hasta })}: ${base()} días.`;
  };
  const cambioPer = () => { fechasPer(); for (const k in nov) delete nov[k].dias; if (!x) $('nfe').value = $('nh').value; pintarTabla(); };
  $('np').onchange = $('nmes').onchange = $('nq').onchange = cambioPer;
  fechasPer();
  $('nfe').onchange = resumen;
  // Borrador: se guarda sin contabilizar; se puede editar o eliminar hasta que se contabilice.
  let comoBorrador = false;
  if ($('nBor')) $('nBor').onclick = () => { comoBorrador = true; $('nf').requestSubmit(); };
  $('nf').onsubmit = async ev => {
    ev.preventDefault();
    const borrador = comoBorrador; comoBorrador = false;
    const err = t => { $('nErr').textContent = t; $('nErr').hidden = false; };
    const desde = $('nd').value, hasta = $('nh').value, fecha = $('nfe').value, ls = calc();
    if (!desde || !hasta || hasta < desde) return err('Revisa las fechas del periodo.');
    if (!fecha) return err('Escribe la fecha de contabilización.');
    if (!ls.length) return err('No hay empleados para liquidar en este periodo.');
    if (ls.some(l => l.neto < 0)) return err(`El neto de ${terc(ls.find(l => l.neto < 0).tercero_id)?.nombre} queda negativo: revisa sus descuentos.`);
    // Centro de costo: cada línea guarda el del empleado al liquidar (si después cambia, esta nómina no se mueve).
    ls.forEach(l => { const e = empleados().find(y => y.tercero_id === l.tercero_id); if (tieneDist(e?.cc)) l.cc = normDist(e.cc); else delete l.cc; });
    if (!borrador && ccCfg().activo) {
      const sin = ls.filter(l => errSinCentro(asientoNomina({ id: 'x', numero: 0, fecha, lineas: [l], cuenta_neto: P.cuenta_neto, estado: 'contabilizado' })));
      if (sin.length) return err(`Falta el centro de costo de ${sin.map(l => terc(l.tercero_id)?.nombre).join(', ')}: escógelo en Nómina › Empleados (o guarda como borrador).`);
    }
    $('nErr').hidden = true; $('nSave').disabled = true;
    try {
      // Las cuentas que usa la nómina y no están en el plan se crean (con su subcuenta y su cuenta).
      const faltan = cuentasFaltantes([...cuentasDeNomina(ls), P.cuenta_neto], S.d.cuentas);
      if (faltan.length) await store.saveMany('cuentas', faltan.map(c => ({ ...c, empresa_id: S.eid })));
      const novGuardar = Object.fromEntries(Object.entries(nov).map(([k, v]) => [k, Object.fromEntries(Object.entries(v).filter(([kk, vv]) => kk !== 'dias' && vv !== '' && vv !== undefined))]));
      const row = { empresa_id: S.eid, periodo: $('np').value, desde, hasta, fecha, lineas: ls, novedades: novGuardar, cuenta_neto: P.cuenta_neto, observaciones: $('nob').value.trim(), ...totalesNomina(ls) };
      const estado = borrador ? 'borrador' : 'contabilizado';
      const g = x ? await store.save('nominas', { ...row, id: x.id, estado }) : await store.save('nominas', { ...row, numero: siguienteNomina(), estado });
      const msg = borrador ? 'Borrador guardado. Todavía no se contabiliza.' : 'Nómina guardada y contabilizada.';
      await cargarEmpresa(); toast(faltan.length ? `${msg} Se crearon ${faltan.length} cuentas en el plan.` : msg); location.hash = '#/nominadoc/' + g.id;
    } catch (e) { err(faltaTablaNomina(e)); } finally { $('nSave').disabled = false; }
  };
  pintarTabla();
}

// Contabilización de la nómina: por defecto una fila por cuenta (con 100 empleados el detalle es eterno); se puede ver por empleado.
function tablaResumenCuentas(ms, nuevas = {}) {
  if (!ms.length) return '<p class="muted">Este documento no genera movimientos.</p>';
  const R = resumenPorCuenta(ms), d = R.reduce((s, r) => s + r.debito, 0), c = R.reduce((s, r) => s + r.credito, 0);
  const nom = cod => nuevas[cod] && !idxCuentas()[cod] ? `${nuevas[cod]} (se crea al guardar)` : nomCta(cod);
  return `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Cuenta</th><th>Nombre</th><th class="r">Terceros</th><th class="r">Débito</th><th class="r">Crédito</th></tr></thead><tbody>
    ${R.map(r => `<tr><td class="mono"><a href="#/auxiliar?cuenta=${r.cuenta}">${r.cuenta}</a></td><td>${esc(nom(r.cuenta))}</td><td class="r">${r.terceros}</td><td class="r mono">${valor(r.debito)}</td><td class="r mono">${valor(r.credito)}</td></tr>`).join('')}
    <tr class="strong"><td colspan="3">Sumas iguales</td><td class="r mono">${money(d)}</td><td class="r mono">${money(c)}</td></tr></tbody></table></div>`;
}
function vistaAsientoNomina(box, n, nuevas = {}, estado = { ver: 'resumen' }) {
  if (!box) return;
  const ls = n.lineas || [], l = ls.find(x => x.empleado_id === estado.ver);
  if (!['resumen', 'todo'].includes(estado.ver) && !l) estado.ver = 'resumen';
  const ce = Object.fromEntries(empleados().map(e => [e.tercero_id, e.cc]));
  const cuerpo = estado.ver === 'resumen' ? tablaResumenCuentas(asientoNomina(n, ce), nuevas) : estado.ver === 'todo' ? tablaAsiento(asientoNomina(n, ce), nuevas) : tablaAsiento(asientoNomina({ ...n, lineas: [l] }, ce), nuevas);
  box.innerHTML = `<div class="row filters"><div><label for="vAs">Ver la contabilización</label><select id="vAs">
      <option value="resumen">Resumen por cuenta (todos los empleados)</option>
      ${ls.length ? `<optgroup label="Por empleado">${ls.map(x => `<option value="${esc(x.empleado_id)}">${esc(terc(x.tercero_id)?.nombre || 'Empleado')}</option>`).join('')}</optgroup>` : ''}
      <option value="todo">Detalle completo, línea por línea</option></select></div>
      ${estado.ver === 'resumen' ? `<p class="hint grow">Cada cuenta suma a todos los empleados y entidades. En los libros sí queda cada valor a nombre de su tercero.</p>` : ''}</div>${cuerpo}`;
  const sel = box.querySelector('#vAs'); sel.value = estado.ver;
  sel.onchange = () => { estado.ver = sel.value; vistaAsientoNomina(box, n, nuevas, estado); };
}

function hojaDesprendible(n, l) {
  const t = terc(l.tercero_id), e = empById(l.empleado_id) || {};
  const dev = (l.items || []).filter(i => i.tipo === 'dev'), ded = (l.items || []).filter(i => i.tipo === 'ded');
  const filas = Math.max(dev.length, ded.length);
  return `<article class="desprendible">${cabInforme('Desprendible de nómina', `${numNE(n.numero)}<br><small>${nomPeriodo(n)}</small>`)}
    <div class="grid2"><div><b>${esc(t?.nombre || '')}</b><br><span class="muted">${esc(docId(t))}</span><br>${esc(e.cargo || '')}</div>
      <div><b>Salario:</b> ${money(e.salario)}<br><b>Días liquidados:</b> ${l.dias}${e.banco ? `<br><b>Pago a:</b> ${esc(e.banco)} ${esc(e.cuenta_bancaria || '')}` : ''}</div></div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Devengados</th><th class="r">Valor</th><th>Deducciones</th><th class="r">Valor</th></tr></thead><tbody>
      ${Array.from({ length: filas }, (_, i) => `<tr><td>${esc(dev[i]?.nombre || '')}${dev[i]?.horas?.length ? `<br><span class="hint">${dev[i].horas.map(h => `${esc(h.nombre)}: ${String(h.horas).replace('.', ',')} h`).join(' · ')}</span>` : ''}</td><td class="r mono">${dev[i] ? money(dev[i].valor) : ''}</td><td>${esc(ded[i]?.nombre || '')}</td><td class="r mono">${ded[i] ? money(ded[i].valor) : ''}</td></tr>`).join('')}
      <tr class="strong"><td>Total devengado</td><td class="r mono">${money(l.devengado)}</td><td>Total deducciones</td><td class="r mono">${money(l.deducciones)}</td></tr></tbody></table></div>
    <dl class="tot"><dt class="strong">Neto a pagar</dt><dd class="mono big">${money(l.neto)}</dd></dl><p class="hint letras">${enLetras(l.neto)}</p>
    <div class="firmas"><span>Elaboró</span><span>Recibí conforme</span></div></article>`;
}
function vNominaDoc(m, id) {
  const n = nominaById(id); if (!n) { m.innerHTML = '<p>No se encontró la nómina.</p>'; return; }
  const anulada = n.estado === 'anulado', borr = n.estado === 'borrador';
  const tot = k => money((n.lineas || []).reduce((s, l) => s + num(l[k]), 0));
  m.innerHTML = `<header class="vhead noprint"><div><a class="back" href="#/nomina">← Liquidaciones de nómina</a><h2>Nómina ${numNE(n.numero)} ${anulada ? '<span class="tag bad">Anulada</span>' : borr ? '<span class="tag">Borrador</span>' : ''}</h2>
      <p class="sub">${nomPeriodo(n)} · ${fFecha(n.desde)} a ${fFecha(n.hasta)} · ${borr ? `sin contabilizar (fecha ${fFecha(n.fecha)})` : `contabilizada el ${fFecha(n.fecha)}`}</p></div>
    <div class="row">${borr ? `<button id="eliminar">Eliminar</button><a class="btn" href="#/nominaeditar/${id}">Editar</a><button id="imprimir">Imprimir desprendibles</button><button class="primary" id="contab">Contabilizar</button>`
      : `${anulada ? '' : `<button id="anular">Anular</button><a class="btn" href="#/nominaeditar/${id}">Editar</a><a class="btn" href="#/nominapago?modo=salarios">Pagar salarios</a>`}<button class="primary" id="imprimir">Imprimir desprendibles</button>`}</div></header>
    <section class="panel"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Empleado</th><th class="r">Días</th><th class="r">Devengado</th><th class="r">Deducciones</th><th class="r">Neto</th><th class="r">Aportes</th><th class="r">Provisiones</th><th></th></tr></thead><tbody>
      ${(n.lineas || []).map((l, i) => `<tr><td><b>${esc(terc(l.tercero_id)?.nombre || '')}</b></td><td class="r">${l.dias}</td><td class="r mono">${money(l.devengado)}</td><td class="r mono">${money(l.deducciones)}</td><td class="r mono"><b>${money(l.neto)}</b></td><td class="r mono">${money(l.aportes)}</td><td class="r mono">${money(l.provisiones)}</td>
        <td class="r nowrap"><button class="sm" data-dp="${i}">Desprendible</button>${anulada || borr ? '' : `<a class="btn sm ghost" href="#/nominapago?modo=salarios&tercero=${l.tercero_id}">Pagar</a>`}</td></tr>`).join('')}
      <tr class="strong"><td>Total</td><td></td><td class="r mono">${tot('devengado')}</td><td class="r mono">${tot('deducciones')}</td><td class="r mono">${tot('neto')}</td><td class="r mono">${tot('aportes')}</td><td class="r mono">${tot('provisiones')}</td><td></td></tr></tbody></table></div>
      ${n.observaciones ? `<p><b>Observaciones:</b> ${esc(n.observaciones)}</p>` : ''}</section>
    <section class="panel stack"><h3>${borr ? 'Contabilización (así quedará al contabilizar)' : 'Contabilización'}</h3><div id="nAs"></div>${anulada ? `<p class="hint">Anulada${n.anulado_motivo ? `: ${esc(n.anulado_motivo)}` : ''}. No suma en los informes.</p>` : ''}
      <p class="hint">El neto de los empleados se paga con un <a href="#/nominapago?modo=salarios">pago de nómina</a> (todos en un solo comprobante). La seguridad social, los parafiscales y las prestaciones quedan en <a href="#/nominapasivos">Seguridad social y prestaciones</a>, donde se ajustan y se pagan.</p></section>`;
  vistaAsientoNomina($('nAs'), { ...n, estado: 'contabilizado' });
  const imprimirN = ls => { $('print').innerHTML = ls.map(l => hojaDesprendible(n, l)).join(''); const t = document.title; document.title = `Nómina ${numNE(n.numero)} - ${emp().nombre}`; window.print(); document.title = t; };
  $('imprimir').onclick = () => imprimirN(n.lineas || []);
  m.querySelectorAll('[data-dp]').forEach(b => b.onclick = () => imprimirN([n.lineas[Number(b.dataset.dp)]]));
  if ($('contab')) $('contab').onclick = async () => {
    $('contab').disabled = true;
    try { await store.save('nominas', { id: n.id, estado: 'contabilizado' }); await cargarEmpresa(); toast('Nómina contabilizada.'); route(); }
    catch (e) { toast(faltaTablaNomina(e), true); $('contab').disabled = false; }
  };
  if ($('eliminar')) $('eliminar').onclick = () => dialogo(`<h2>Eliminar borrador ${numNE(n.numero)}</h2><p>El borrador se borra del todo. Como no estaba contabilizado, no afecta la contabilidad.</p>${pie('Eliminar')}`, async () => {
    try { await store.remove('nominas', n.id); } catch (e) { throw new Error(faltaTablaNomina(e)); }
    await cargarEmpresa();
    // Sin el permiso de borrar (021), Supabase no borra ni avisa: se revisa que ya no esté.
    if (nominaById(n.id)) throw new Error('No se pudo eliminar. Falta correr en Supabase el archivo supabase/021_nomina_borrador.sql.');
    toast('Borrador eliminado.'); location.hash = '#/nomina';
  });
  if ($('anular')) $('anular').onclick = () => {
    const pagada = compras().some(c => c.tipo === 'CE' && c.estado !== 'anulado' && c.fecha >= n.fecha && (c.aplicaciones || []).some(a => a.cuenta && (n.lineas || []).some(l => l.tercero_id === c.tercero_id)))
      || comps().some(c => c.tipo === 'PN' && c.estado !== 'anulado' && c.fecha >= n.fecha && (c.lineas || []).some(x => (n.lineas || []).some(l => l.tercero_id === x.tercero_id)));
    dialogo(`<h2>Anular nómina ${numNE(n.numero)}</h2><p>Sus movimientos dejan de sumar en los informes. El número no se vuelve a usar.${pagada ? ' <b>Hay egresos que pagaron saldos de nómina a estos empleados después de esta fecha: revísalos.</b>' : ''}</p>
      <div><label for="f_mot">Motivo</label><input id="f_mot" name="motivo" required maxlength="200"></div>${pie('Anular')}`, async fd => {
      const mot = String(fd.get('motivo')).trim(); if (!mot) throw new Error('Escribe el motivo.');
      await store.save('nominas', { id: n.id, estado: 'anulado', anulado_motivo: mot, anulado_en: new Date().toISOString() });
      await cargarEmpresa(); toast('Nómina anulada.'); route();
    });
  };
}

/* ---------- Nómina electrónica (DIAN por Factus) ---------- */
// Un documento por empleado y mes (NIE). Validado, no se cambia: se elimina con una nota de ajuste (NIAE) y se envía de nuevo.
const nominasE = () => S.d?.nominas_e || [];
const enviosNE = id => (S.d?.fe_envios || []).filter(e => e.nomina_e_id === id).sort((a, b) => (b.creado_en || '').localeCompare(a.creado_en || ''));
const aceptadoNE = id => enviosNE(id).find(e => e.estado === 'aceptado');
const numeroDianNE = id => aceptadoNE(id)?.respuesta?.data?.number || '';
// Estado de un empleado en el mes: la NIE vigente (validada y no eliminada), la pendiente y las eliminadas.
function estadoNE(tercero_id, anio, mes) {
  const nies = nominasE().filter(n => n.tipo === 'NIE' && n.tercero_id === tercero_id && n.anio === anio && n.mes === mes).sort((a, b) => b.numero - a.numero);
  const notaVal = id => nominasE().find(x => x.tipo === 'NIAE' && x.ref_id === id && aceptadoNE(x.id));
  const vigente = nies.find(n => aceptadoNE(n.id) && !notaVal(n.id));
  const pendiente = nies.find(n => !aceptadoNE(n.id));
  const notaPend = vigente && nominasE().find(x => x.tipo === 'NIAE' && x.ref_id === vigente.id && !aceptadoNE(x.id));
  return { vigente, pendiente, notaPend, eliminadas: nies.filter(n => aceptadoNE(n.id) && notaVal(n.id)) };
}
const siguienteNE = tipo => nominasE().filter(n => n.tipo === tipo).reduce((m, n) => Math.max(m, Number(n.numero) || 0), 0) + 1;
function datosNE(e, anio, mes) {
  const t = terc(e.tercero_id), lineas = lineasDelMes(nominas(), e.tercero_id, anio, mes);
  const prest = prestacionesPagadas(comps(), e.tercero_id, anio, mes), fechas = fechasPago(comps(), e.tercero_id, anio, mes, lineas);
  const periodo = lineas.some(x => x.nomina.periodo === 'quincenal') ? 'quincenal' : 'mensual';
  return { emp: e, tercero: t, lineas, prest, fechas, periodo };
}
// Guarda (o actualiza la pendiente) y envía. Devuelve la respuesta de la función.
async function enviarNE(e, anio, mes) {
  const D = datosNE(e, anio, mes), errs = erroresNE(D);
  if (errs.length) throw new Error(errs.join(' '));
  const est = estadoNE(e.tercero_id, anio, mes);
  if (est.vigente) throw new Error('Este empleado ya tiene la nómina electrónica del mes validada.');
  const ne = est.pendiente || { tipo: 'NIE', numero: siguienteNE('NIE'), anio, mes };
  const body = jsonNominaE({ ne, ...D }), T = totalesNE(body);
  const g = await store.save('nominas_e', { ...(ne.id ? { id: ne.id } : { empresa_id: S.eid, tipo: 'NIE', numero: ne.numero, anio, mes, empleado_id: e.id, tercero_id: e.tercero_id }), body, devengado: T.devengado, deducciones: T.deducciones });
  return store.fe('enviar_nomina', { nomina_e_id: g.id || ne.id, prefijo: numDian('NIE').prefijo, body: JSON.parse(JSON.stringify(body)) });
}
async function anularNE(vig) {
  const numeroNE = numeroDianNE(vig.id); if (!numeroNE) throw new Error('No encuentro el número con que la DIAN validó esta nómina.');
  const pend = nominasE().find(x => x.tipo === 'NIAE' && x.ref_id === vig.id && !aceptadoNE(x.id));
  const nota = pend || { tipo: 'NIAE', numero: siguienteNE('NIAE') };
  const body = jsonNotaNE({ nota, numeroNE });
  const g = await store.save('nominas_e', { ...(pend ? { id: pend.id } : { empresa_id: S.eid, tipo: 'NIAE', numero: nota.numero, anio: vig.anio, mes: vig.mes, empleado_id: vig.empleado_id, tercero_id: vig.tercero_id, ref_id: vig.id }), body });
  return store.fe('enviar_nomina', { nomina_e_id: g.id || pend.id, prefijo: numDian('NIAE').prefijo, body });
}
const faltaNE = e => /nominas_e|nomina_e_id|relation .* does not exist|schema cache/i.test(e?.message || '') ? 'Falta correr en Supabase el archivo supabase/041_nomina_electronica.sql.' : e?.message || String(e);
function vNominaE(m, mesQ) {
  const mesSel = /^\d{4}-\d{2}$/.test(mesQ || '') ? mesQ : (nominas().filter(n => n.estado === 'contabilizado').map(n => n.hasta.slice(0, 7)).sort().pop() || hoy().slice(0, 7));
  const anio = Number(mesSel.slice(0, 4)), mes = Number(mesSel.slice(5, 7));
  const ters = [...new Set(lineasMesTodas(mesSel))];
  const filas = ters.map(tid => { const e = empleados().find(x => x.tercero_id === tid); return e ? { e, D: datosNE(e, anio, mes), est: estadoNE(tid, anio, mes) } : null; }).filter(Boolean)
    .sort((a, b) => (terc(a.e.tercero_id)?.nombre || '').localeCompare(terc(b.e.tercero_id)?.nombre || ''));
  const estadoTxt = f => {
    if (f.est.vigente) {
      const T = totalesNE(jsonNominaE({ ne: f.est.vigente, ...f.D })), cambio = Math.abs(T.devengado - num(f.est.vigente.devengado)) > 0.009 || Math.abs(T.deducciones - num(f.est.vigente.deducciones)) > 0.009;
      return `<span class="tag ok">Validada</span> <span class="mono hint">${esc(numeroDianNE(f.est.vigente.id))}</span>${f.est.notaPend ? '<br><span class="tag bad">Nota de ajuste sin validar</span>' : ''}${cambio ? '<br><span class="tag warn">La nómina cambió después de enviarla</span>' : ''}`;
    }
    const ult = f.est.pendiente && enviosNE(f.est.pendiente.id)[0];
    return ult ? `<span class="tag bad">${ult.estado === 'error' ? 'Error de envío' : 'Rechazada'}</span>` : `<span class="tag">Sin enviar</span>${f.est.eliminadas.length ? '<br><span class="hint">La anterior se eliminó con nota de ajuste</span>' : ''}`;
  };
  const pendientes = filas.filter(f => !f.est.vigente && !erroresNE(f.D).length);
  m.innerHTML = `<header class="vhead"><div><h2>Nómina electrónica</h2><p class="sub">Un documento por empleado y mes con lo de las nóminas contabilizadas del mes. Prima, cesantías, intereses y vacaciones se reportan en el mes en que se pagan.</p></div>
    <div class="row">${pendientes.length ? `<button class="primary" id="neTodas">Enviar ${pendientes.length === 1 ? 'la pendiente' : `las ${pendientes.length} pendientes`}</button>` : ''}</div></header>
    ${feActiva() ? '' : '<p class="aviso">La empresa todavía no tiene la facturación electrónica conectada. Conéctala en Configuración › Facturación electrónica (la misma cuenta de Factus sirve para la nómina).</p>'}
    <section class="panel stack"><div class="row filters"><div><label for="neMes">Mes</label><input id="neMes" type="month" value="${mesSel}"></div><p class="hint grow">Factus debe tener activas las numeraciones de nómina electrónica y de nota de ajuste de nómina.</p></div>
    ${!filas.length ? '<p class="muted">No hay nóminas contabilizadas en este mes.</p>' : `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Empleado</th><th class="r">Días</th><th class="r">Devengado</th><th class="r">Deducciones</th><th class="r">Neto</th><th>Estado</th><th></th></tr></thead><tbody>
      ${filas.map((f, i) => { const T = totalesNE(jsonNominaE({ ne: { tipo: 'NIE', numero: 0, anio, mes }, ...f.D })), errs = f.est.vigente ? [] : erroresNE(f.D);
        return `<tr><td><b>${esc(terc(f.e.tercero_id)?.nombre || '')}</b>${errs.length ? `<ul class="err">${errs.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</td><td class="r">${f.D.lineas.reduce((s, x) => s + num(x.linea.dias), 0)}</td><td class="r mono">${money(T.devengado)}</td><td class="r mono">${money(T.deducciones)}</td><td class="r mono"><b>${money(T.neto)}</b></td><td>${estadoTxt(f)}</td>
        <td class="r nowrap"><button class="sm ghost" data-ver="${i}">Detalle</button>${f.est.vigente ? `<button class="sm" data-anu="${i}">${f.est.notaPend ? 'Reenviar nota de ajuste' : 'Nota de ajuste'}</button>` : errs.length ? '' : `<button class="sm primary" data-env="${i}">Enviar</button>`}</td></tr>`; }).join('')}</tbody></table></div>`}
    <p class="hint">Una nómina validada por la DIAN no se cambia. Si hay que corregirla, la nota de ajuste la elimina ante la DIAN y después se envía de nuevo con los valores correctos.</p></section>`;
  $('neMes').onchange = () => { location.hash = '#/nominae?mes=' + $('neMes').value; };
  const resultado = r => r.estado === 'aceptado' ? `Validada por la DIAN${r.numero ? ': ' + r.numero : ''}.${r.avisos?.length ? ' ' + r.avisos.join(' ') : ''}${r.error_guardar ? ' Ojo: ' + r.error_guardar : ''}` : `La DIAN no la validó: ${[r.mensaje, ...(r.errores || [])].filter(Boolean).slice(0, 4).join(' · ') || 'sin detalle'}.`;
  m.querySelectorAll('[data-env]').forEach(b => b.onclick = async () => {
    const f = filas[Number(b.dataset.env)]; b.disabled = true;
    try { const r = await enviarNE(f.e, anio, mes); await cargarEmpresa(); toast(resultado(r), r.estado !== 'aceptado'); route(); }
    catch (e) { toast(faltaNE(e), true); b.disabled = false; }
  });
  if ($('neTodas')) $('neTodas').onclick = async () => {
    $('neTodas').disabled = true; let ok = 0, mal = 0;
    for (const [i, f] of pendientes.entries()) {
      $('neTodas').textContent = `Enviando ${i + 1} de ${pendientes.length}…`;
      try { const r = await enviarNE(f.e, anio, mes); r.estado === 'aceptado' ? ok++ : mal++; } catch (e) { mal++; if (/041|desplegada|Factus|cuenta/i.test(faltaNE(e))) { toast(faltaNE(e), true); break; } }
    }
    await cargarEmpresa(); toast(`${ok} validadas${mal ? `, ${mal} con errores (revisa cada una)` : ''}.`, mal > 0); route();
  };
  m.querySelectorAll('[data-anu]').forEach(b => b.onclick = () => {
    const f = filas[Number(b.dataset.anu)], vig = f.est.vigente;
    dialogo(`<h2>Nota de ajuste a la nómina electrónica</h2><p>Elimina ante la DIAN la nómina ${esc(numeroDianNE(vig.id))} de ${esc(terc(f.e.tercero_id)?.nombre || '')}. Después podrás enviarla de nuevo con los valores que tenga la nómina ahora.</p><p class="hint">No cambia la contabilidad: solo el reporte a la DIAN.</p>${pie('Enviar nota de ajuste')}`, async () => {
      try { const r = await anularNE(vig); await cargarEmpresa(); toast(r.estado === 'aceptado' ? `Nota de ajuste validada${r.numero ? ': ' + r.numero : ''}. Ya puedes enviar la nómina de nuevo.` : resultado(r), r.estado !== 'aceptado'); route(); }
      catch (e) { throw new Error(faltaNE(e)); }
    });
  });
  m.querySelectorAll('[data-ver]').forEach(b => b.onclick = () => {
    const f = filas[Number(b.dataset.ver)], ne = f.est.vigente || f.est.pendiente;
    const body = f.est.vigente ? f.est.vigente.body : jsonNominaE({ ne: ne || { tipo: 'NIE', numero: 0, anio, mes }, ...f.D });
    const NOM = { suel: 'Sueldo', tra: 'Auxilio de transporte', hora: 'Horas extra y recargos', comi: 'Comisiones', boni: 'Bonificación no salarial', otro: 'Otros conceptos', prim: 'Prima de servicios', cesa: 'Cesantías e intereses', vaca: 'Vacaciones', salu: 'Salud', pens: 'Pensión', dedu: 'Fondo de solidaridad', rete: 'Retención en la fuente', deud: 'Préstamos', otra: 'Otras deducciones' };
    const filasDe = o => Object.entries(o || {}).flatMap(([k, v]) => (Array.isArray(v) ? v : [v]).map(x => `<tr><td>${NOM[k] || k}${k === 'hora' ? ` · ${esc(TIPOS_HORA.find(t => t.dian === x.accrual_type_code)?.nombre || '')} (${String(num(x.quantity)).replace('.', ',')} h, ${String(num(x.percentage)).replace('.', ',')} %)` : x.quantity ? ` (${x.quantity} días)` : ''}${k === 'cesa' && x.accrual_type_code === '2' ? ' · intereses' : ''}</td><td class="r mono">${money(x.amount)}</td></tr>`)).join('');
    const hist = ne ? enviosNE(ne.id) : [];
    const avisos = f.est.vigente ? [] : avisosNE(f.D);
    dialogo(`<h2>${esc(terc(f.e.tercero_id)?.nombre || '')} · ${mesSel}</h2>
      ${f.est.vigente ? `<dl class="kv"><dt>Número DIAN</dt><dd class="mono">${esc(numeroDianNE(f.est.vigente.id))}</dd><dt>CUNE</dt><dd class="mono fe-cufe">${esc(aceptadoNE(f.est.vigente.id)?.cufe || '')}</dd></dl>` : ''}
      ${avisos.map(a => `<p class="aviso">${esc(a)}</p>`).join('')}
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Devengados</th><th class="r">Valor</th></tr></thead><tbody>${filasDe(body.accruals)}</tbody></table></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Deducciones</th><th class="r">Valor</th></tr></thead><tbody>${filasDe(body.deductions)}</tbody></table></div>
      <p class="hint">Fechas de pago: ${(body.payment?.payment_dates || []).map(fFecha).join(', ')}. ${body.payment?.payment_method_code === '47' ? 'Transferencia a ' + esc(body.payment.bank_name) : 'Efectivo (sin banco en la ficha del empleado)'}.</p>
      ${f.est.vigente ? '' : hist.filter(x => x.estado !== 'aceptado').slice(0, 3).map(x => `<details><summary>${fFecha(x.creado_en.slice(0, 10))}: ${x.estado === 'error' ? 'error de envío' : 'rechazada'}${x.mensaje ? ' · ' + esc(x.mensaje) : ''}</summary><ul>${(x.errores || []).map(y => `<li>${esc(y)}</li>`).join('') || '<li>Sin detalle.</li>'}</ul></details>`).join('')}
      <div class="row end"><button value="cancel" formnovalidate class="primary">Cerrar</button></div>`, () => {}, { ancho: true });
  });
}
// Terceros con línea en alguna nómina contabilizada cuyo periodo termina en el mes.
const lineasMesTodas = mes => nominas().filter(n => n.estado === 'contabilizado' && String(n.hasta).slice(0, 7) === mes).flatMap(n => (n.lineas || []).map(l => l.tercero_id));

/* ---------- Seguridad social y prestaciones (pasivos de nómina) ---------- */
let tabPasivos = 'ss';
function vNominaPasivos(m) {
  m.innerHTML = `<header class="vhead"><div><a class="back" href="#/nomina">← Liquidaciones de nómina</a><h2>Seguridad social y prestaciones</h2>
      <p class="sub">Lo que la nómina deja por pagar fuera del neto de cada mes: los aportes que se pagan con la PILA y las prestaciones que se pagan en sus fechas (cesantías, intereses, prima y vacaciones).</p></div></header>
    ${filtroFechas('pf', false, () => pintar())}
    <div class="row tabs" role="tablist"><button type="button" data-tab="ss">Seguridad social y parafiscales</button><button type="button" data-tab="pr">Prestaciones sociales</button></div>
    <section class="panel" id="pL"></section>
    <details class="panel"><summary><b>¿Qué hago con las diferencias?</b></summary><div class="stack">
      <p>La nómina causa los aportes con el cálculo exacto, pero la PILA redondea cada aporte al múltiplo de 100 por encima y puede traer novedades, ajustes de IBC o intereses de mora. Por eso lo pagado casi nunca es idéntico a lo causado.</p>
      <p>Con <b>Ajustar</b> escribes el valor real de la planilla para cada cuenta. AGAsoft hace una nota de contabilidad con la diferencia y el pasivo queda igual a lo que vas a pagar:</p>
      <ul><li>Si la PILA es mayor, la diferencia es más gasto: la misma cuenta de gasto del aporte (por ejemplo, 510570 pensión).</li>
        <li>Si es menor, se devuelve ese gasto. Si el gasto era de un año ya cerrado, usa una cuenta de recuperaciones (4250).</li>
        <li>Los intereses de mora van a gastos financieros (530520). No son deducibles en renta.</li></ul>
      <p>Las prestaciones funcionan igual. Cuando consolidas las cesantías o pagas la prima, escribes el valor real y la diferencia con la provisión va al gasto del empleado.</p>
      <p>También puedes hacerlo todo de una vez en <a href="#/nominapago?modo=ss">Pagos de nómina</a>: escribes el valor de la PILA de cada entidad y el mismo comprobante paga, ajusta la diferencia y registra la mora.</p></div></details>`;
  const pintar = () => {
    m.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('primary', b.dataset.tab === tabPasivos));
    const ms = movs(), ss = tabPasivos === 'ss', L = pasivosNomina(ms, F.hasta, ss ? CUENTAS_SS : CUENTAS_PREST);
    const nomT = t => t ? terc(t)?.nombre || '(tercero borrado)' : '(sin tercero)';
    const acc = x => x.tercero_id ? `<button class="sm" data-aj="${esc(x.tercero_id)}">Ajustar</button><a class="btn sm ghost" href="#/nominapago?modo=${ss ? 'ss' : 'prest'}&tercero=${esc(x.tercero_id)}">Pagar</a>` : '<span class="hint">Asigna el tercero</span>';
    const tot = L.reduce((s, x) => s + x.total, 0);
    if (!L.length) { $('pL').innerHTML = `<p class="muted">${ss ? 'No hay aportes de seguridad social ni parafiscales por pagar' : 'No hay prestaciones por pagar'} a ${fFecha(F.hasta)}.</p>`; return; }
    if (ss) {
      $('pL').innerHTML = `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Entidad</th><th>Cuentas</th><th class="r">Por pagar</th><th></th></tr></thead><tbody>
        ${L.map(x => `<tr><td><b>${esc(nomT(x.tercero_id))}</b></td><td>${x.cuentas.map(c => `<span class="mono">${c.cuenta}</span> ${esc(nomCta(c.cuenta))}: <span class="mono">${money(c.saldo)}</span>`).join('<br>')}</td><td class="r mono"><b>${money(x.total)}</b></td><td class="r nowrap">${acc(x)}</td></tr>`).join('')}
        <tr class="strong"><td colspan="2">Total PILA por pagar</td><td class="r mono">${money(tot)}</td><td></td></tr></tbody></table></div>`;
    } else {
      const col = (x, pre) => x.cuentas.filter(c => c.cuenta.startsWith(pre)).reduce((s, c) => s + c.saldo, 0);
      const totCol = pre => L.reduce((s, x) => s + col(x, pre), 0);
      $('pL').innerHTML = `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Empleado</th>${PRESTACIONES.map(([, t]) => `<th class="r">${t}</th>`).join('')}<th class="r">Total</th><th></th></tr></thead><tbody>
        ${L.map(x => `<tr><td><b>${esc(nomT(x.tercero_id))}</b></td>${PRESTACIONES.map(([pre]) => `<td class="r mono">${valor(col(x, pre))}</td>`).join('')}<td class="r mono"><b>${money(x.total)}</b></td><td class="r nowrap">${acc(x)}</td></tr>`).join('')}
        <tr class="strong"><td>Total</td>${PRESTACIONES.map(([pre]) => `<td class="r mono">${money(totCol(pre))}</td>`).join('')}<td class="r mono">${money(tot)}</td><td></td></tr></tbody></table></div>`;
    }
    m.querySelectorAll('[data-aj]').forEach(b => b.onclick = () => ajustarPasivo(L.find(x => x.tercero_id === b.dataset.aj), ss, pintar));
  };
  m.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tabPasivos = b.dataset.tab; pintar(); });
  pintar();
}
// Nota de contabilidad que deja los pasivos de un tercero en su valor real (PILA o prestación consolidada).
function ajustarPasivo(x, ss, despues) {
  if (!x) return;
  const nom = terc(x.tercero_id)?.nombre || '', fecha = F.hasta;
  const filas = x.cuentas.map(c => ({ ...c, contra: cuentaContraSugerida(nominas(), x.tercero_id, c.cuenta) }));
  dialogo(`<h2>Ajustar ${ss ? 'aportes' : 'prestaciones'} de ${esc(nom)}</h2>
    <p class="hint">Escribe el valor real ${ss ? 'de la planilla PILA' : 'que se va a pagar (por ejemplo, la consolidación de cesantías)'}. La diferencia se lleva a la cuenta de la derecha con una nota de contabilidad del ${fFecha(fecha)}.</p>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Pasivo</th><th class="r">En libros</th><th class="r">Valor real</th><th class="r">Diferencia</th><th>Cuenta de la diferencia</th></tr></thead><tbody>
      ${filas.map((f, i) => `<tr><td><span class="mono">${f.cuenta}</span><br><span class="hint">${esc(nomCta(f.cuenta))}</span></td><td class="r mono">${money(f.saldo)}</td>
        <td><input name="r${i}" type="number" step="1" min="0" class="r mono w-val" value="${f.saldo}" data-i="${i}" aria-label="Valor real"></td><td class="r mono" data-dif="${i}"></td>
        <td><input name="c${i}" list="ctasAj" class="mono" value="${esc(f.contra)}" placeholder="Cuenta auxiliar" autocomplete="off" aria-label="Cuenta de la diferencia"></td></tr>`).join('')}</tbody></table></div>
    ${ss ? `<div class="grid2"><div><label for="f_mora">Intereses de mora (si la PILA los trae)</label><input id="f_mora" name="mora" type="number" min="0" step="1" class="mono"></div><div><label for="f_cm">Cuenta de los intereses</label><input id="f_cm" name="cmora" list="ctasAj" class="mono" value="53052001" autocomplete="off"></div></div>` : ''}
    <datalist id="ctasAj">${optsLista(cuentasAux())}</datalist>${pie('Hacer el ajuste')}`, async fd => {
    const fs = filas.map((f, i) => ({ cuenta: f.cuenta, saldo: f.saldo, real: num(fd.get('r' + i)), contra: String(fd.get('c' + i) || '').trim() }));
    const lineas = lineasAjuste({ tercero_id: x.tercero_id, filas: fs, mora: num(fd.get('mora')), cuentaMora: String(fd.get('cmora') || '53052001').trim(), detalle: `Ajuste ${ss ? 'PILA' : 'prestaciones'} ${nom}` });
    if (!lineas.length) throw new Error('No hay diferencias: los valores reales son iguales a los de libros.');
    const malas = [...new Set(lineas.map(l => l.cuenta))].filter(c => !/^\d{8}$/.test(c));
    if (malas.length) throw new Error(`Usa cuentas auxiliares de 8 dígitos: ${malas.join(', ')}.`);
    const faltan = cuentasFaltantes(lineas.map(l => l.cuenta), S.d.cuentas);
    if (faltan.length) await store.saveMany('cuentas', faltan.map(c => ({ ...c, empresa_id: S.eid })));
    const g = await store.save('comprobantes', { empresa_id: S.eid, tipo: 'CC', numero: siguienteComp('CC'), fecha, descripcion: `Ajuste de ${ss ? 'seguridad social (PILA)' : 'prestaciones sociales'} · ${nom}`, lineas, estado: 'contabilizado' });
    await cargarEmpresa(); toast(`Ajuste hecho con la nota de contabilidad ${g.numero}.`); despues();
  }, { ancho: true });
  const f = $('dlgForm'), dif = () => filas.forEach((r, i) => { const d = num(f.querySelector(`[name=r${i}]`).value) - r.saldo; f.querySelector(`[data-dif="${i}"]`).textContent = Math.abs(d) < 0.005 ? '' : (d > 0 ? '+' : '−') + money(Math.abs(d)); });
  f.addEventListener('input', dif); dif();
}

/* ---------- Pagos de nómina (comprobante PN) ---------- */
function vNominaPagos(m) {
  let anulados = false;
  m.innerHTML = `<header class="vhead"><div><h2>Pagos de nómina</h2><p class="sub">Un solo comprobante paga a varios empleados o entidades, como la dispersión del banco. Cada línea queda a nombre de su tercero.</p></div>
    <div class="row"><a class="btn" href="#/nominapago?modo=prest">Pagar prestaciones</a><a class="btn" href="#/nominapago?modo=ss">Pagar seguridad social</a><a class="btn primary" href="#/nominapago?modo=salarios">Pagar salarios</a></div></header>
    <div class="row filters"><label class="check"><input type="checkbox" id="anu"> Ver anulados</label></div><section class="panel" id="lst"></section>`;
  const pintar = () => {
    const l = comps().filter(c => c.tipo === 'PN' && (anulados || c.estado !== 'anulado')).sort((a, b) => b.fecha.localeCompare(a.fecha) || b.numero - a.numero);
    $('lst').innerHTML = l.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Fecha</th><th>Comprobante</th><th>Descripción</th><th class="r">Pagado</th><th></th></tr></thead><tbody>
      ${l.map(c => `<tr class="click ${c.estado === 'anulado' ? 'muted' : ''}" data-go="#/comp/${c.id}"><td class="nowrap">${fFecha(c.fecha)}</td><td class="nowrap"><a href="#/comp/${c.id}">Pago de nómina ${preInt(c.tipo)}${c.numero}</a></td><td>${esc(c.descripcion)}</td><td class="r mono">${money(pagadoPN(c))}</td><td>${c.estado === 'anulado' ? '<span class="tag bad">Anulado</span>' : ''}</td></tr>`).join('')}</tbody></table></div>`
      : '<p class="muted">Todavía no hay pagos de nómina. Después de contabilizar la nómina, paga aquí los salarios, la PILA y las prestaciones.</p>';
  };
  $('anu').onchange = () => { anulados = $('anu').checked; pintar(); };
  pintar();
}
// Lo que salió del banco o la caja: los créditos que no son a pasivos ni a gastos (las cuentas 11).
const pagadoPN = c => r2((c.lineas || []).filter(l => /^11/.test(l.cuenta)).reduce((s, l) => s + num(l.credito), 0));

let modoPago = 'salarios';
const tipoEntidadCuenta = c => c.startsWith('2380') ? 'pension' : c === '23700601' ? 'arl' : c.startsWith('237010') ? 'caja' : c.startsWith('237005') ? 'eps' : '';
// Entidad configurada para el empleado según la cuenta del aporte (EPS, fondo de pensiones, caja; la ARL es de la empresa).
const entidadSugerida = (tid, cuenta) => { const e = empleados().find(x => x.tercero_id === tid), P = pNom();
  return (cuenta.startsWith('2380') ? e?.pension_id : cuenta === '23700601' ? P.arl_id : cuenta.startsWith('237010') ? e?.caja_id : cuenta.startsWith('237005') ? e?.eps_id : '') || ''; };
// Cuenta para la diferencia: el gasto con que se causó en la última nómina o, si no hay (por ejemplo salud con empresa exonerada), el de fábrica en administración.
const contraPago = (tid, cuenta) => cuentaContraSugerida(nominas(), tid, cuenta) || (k => k ? cuentaGasto(pNom(), k, 'admin') : '')(CONCEPTOS_NOM.find(x => (x.tipo === 'apo' || x.tipo === 'pro') && (String(pNom().cuentas?.[x.k]?.pasivo || '').trim() || x.pasivo) === cuenta)?.k);
const CONTRA_PAGO = { ss: 'Valor de la PILA', prest: 'Valor a pagar', salarios: 'Valor a pagar' };
function vNominaPago(m, { modo, tercero, concepto }) {
  if (MODOS_PAGO.some(([k]) => k === modo)) modoPago = modo;
  const st = { concepto: PRESTACIONES.some(([p]) => p === concepto) ? concepto : '', solo: tercero || '' };
  m.innerHTML = `<header class="vhead"><div><a class="back" href="#/nominapagos">← Pagos de nómina</a><h2>Nuevo pago de nómina</h2>
      <p class="sub">Escoge qué vas a pagar. Los saldos salen de la contabilidad a la fecha del pago.</p></div></header>
    <div class="row tabs" role="tablist">${MODOS_PAGO.map(([k, t]) => `<button type="button" data-tab="${k}">${t.replace('Pago de ', '').replace(/^./, x => x.toUpperCase())}</button>`).join('')}</div>
    <section class="panel stack">
      <div class="grid3"><div><label for="pFe">Fecha del pago</label><input id="pFe" type="date" value="${hoy()}"></div>
        <div><label for="pBa">Se paga desde <a class="hint" href="#/formaspago">Configurar</a></label><select id="pBa">${optsContado(fCompra(), fCompra().find(f => !f.credito && /^1110/.test(f.cuenta))?.cuenta || '')}</select></div>
        <div><label for="pDe">Descripción</label><input id="pDe" maxlength="300" placeholder="Se llena sola si la dejas vacía"></div></div>
      <div id="pOpc"></div><div id="pTab"></div></section>
    <section class="panel"><details id="pAsD"><summary><b>Ver contabilización</b></summary><div id="pAs" class="stack"></div></details></section>
    <div class="row" style="justify-content:flex-end;align-items:center;gap:12px"><span id="pTot"></span><button id="pCsv" hidden>Archivo para el banco</button><button class="primary" id="pGuardar">Guardar pago</button></div>
    <p class="err" id="pErr" hidden></p>
    <datalist id="ctasPN">${optsLista(cuentasAux())}</datalist>`;
  let filas = [];
  const nomT = t => terc(t)?.nombre || '(tercero borrado)';
  const empDe = tid => empleados().find(e => e.tercero_id === tid);
  const armar = () => {
    const ms = movs(), fecha = $('pFe').value || hoy(), sel = t => !st.solo || st.solo === t;
    if (modoPago === 'salarios') {
      return { filas: pasivosNomina(ms, fecha, /^2505/).filter(x => x.tercero_id).flatMap(x => x.cuentas.filter(c => c.saldo > 0).map(c => ({ grupo: x.tercero_id, tercero_id: x.tercero_id, tercero_pago: x.tercero_id, cuenta: c.cuenta, saldo: c.saldo, pagar: c.saldo, on: sel(x.tercero_id) }))), malos: [] };
    }
    if (modoPago === 'ss') {
      const L = pasivosNomina(ms, fecha, CUENTAS_SS), malo = x => !x.tercero_id || esEmpleado(x.tercero_id);
      const buenas = L.filter(x => !malo(x)).flatMap(x => x.cuentas.filter(c => c.saldo > 0).map(c => ({ grupo: x.tercero_id, tercero_id: x.tercero_id, tercero_pago: x.tercero_id, cuenta: c.cuenta, saldo: c.saldo, pagar: c.saldo, contra: contraPago(x.tercero_id, c.cuenta), on: sel(x.tercero_id) })));
      // Saldos que quedaron a nombre del empleado (nóminas contabilizadas antes de asignarle las entidades):
      // se cancela el pasivo del empleado y el banco sale a nombre de la entidad que se escoja.
      const deEmpleado = L.filter(x => x.tercero_id && esEmpleado(x.tercero_id)).flatMap(x => x.cuentas.filter(c => c.saldo > 0).map(c => {
          const e0 = entidadSugerida(x.tercero_id, c.cuenta), ent = e0 && e0 !== x.tercero_id && !esEmpleado(e0) ? e0 : '';
          return { reasig: true, grupo: ent || 'sin|' + x.tercero_id + c.cuenta, tercero_id: x.tercero_id, tercero_pago: ent, cuenta: c.cuenta, saldo: c.saldo, pagar: c.saldo, contra: contraPago(x.tercero_id, c.cuenta), on: sel(x.tercero_id) && !!ent };
        }));
      // Todas las filas de una misma entidad juntas (las propias y las que vienen de empleados); las que no tienen entidad, al final.
      const orden = [...new Set(buenas.concat(deEmpleado).filter(f => f.tercero_pago).map(f => f.grupo))];
      const filas = orden.flatMap(g => buenas.concat(deEmpleado).filter(f => f.grupo === g)).concat(deEmpleado.filter(f => !f.tercero_pago));
      return { filas, malos: L.filter(x => !x.tercero_id && x.total > 0) };
    }
    return { filas: pasivosNomina(ms, fecha, CUENTAS_PREST).filter(x => x.tercero_id).flatMap(x => x.cuentas.filter(c => c.saldo > 0 && (!st.concepto || c.cuenta.startsWith(st.concepto))).map(c => {
      const fondo = c.cuenta.startsWith('2510') ? empDe(x.tercero_id)?.cesantias_id : '';
      return { grupo: (fondo || x.tercero_id) + '|' + x.tercero_id, tercero_id: x.tercero_id, tercero_pago: fondo || x.tercero_id, cuenta: c.cuenta, saldo: c.saldo, pagar: c.saldo, contra: contraPago(x.tercero_id, c.cuenta), on: sel(x.tercero_id) };
    })), malos: [] };
  };
  const conPre = c => PRESTACIONES.find(([p]) => c.startsWith(p))?.[1] || nomCta(c);
  const pintar = () => {
    m.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('primary', b.dataset.tab === modoPago));
    const ss = modoPago === 'ss', pr = modoPago === 'prest', sal = modoPago === 'salarios', r = armar(); filas = r.filas;
    $('pCsv').hidden = !sal;
    if (ss && st.operador === undefined) st.operador = emp()?.contabilidad?.operador_pila || '';
    // El tercero del crédito al banco se escoge libre (operador, entidad o quien reciba el pago); los empleados no.
    const operadores = S.d.terceros.filter(t => !esEmpleado(t.id)).sort((a, b) => a.nombre.localeCompare(b.nombre));
    $('pOpc').innerHTML = `${ss ? `<div class="row filters"><div class="grow"><label for="pOp">Tercero del pago al banco (operador de la PILA)</label><select id="pOp"><option value="">Pago directo a cada entidad</option>${operadores.map(t => `<option value="${t.id}" ${t.id === st.operador ? 'selected' : ''}>${esc(t.nombre)} · ${esc(fmtNit(t.numero))}</option>`).join('')}</select>
        <p class="hint">Con operador (SOI, Aportes en Línea, Asopagos…) sale un solo pago del banco a su nombre y cada entidad queda saldada en el mismo comprobante. Si no está en la lista, créalo en <a href="#/proveedores">Proveedores</a> con su NIT.</p></div></div>` : ''}${pr ? `<div class="row filters"><div><label for="pCo">Qué prestación</label><select id="pCo"><option value="">Todas</option>${PRESTACIONES.map(([p, t]) => `<option value="${p}" ${p === st.concepto ? 'selected' : ''}>${t}</option>`).join('')}</select></div></div>` : ''}
      ${sal ? '' : `<label class="check"><input type="checkbox" id="pAj" ${st.ajustar !== false ? 'checked' : ''}> Ajustar la diferencia contra el gasto (el pasivo queda en cero)</label>
        <p class="hint">${ss ? 'Escribe lo que liquidó la PILA para cada cuenta de cada entidad. Si es distinto a lo causado, la diferencia va al gasto con que se causó el aporte, y los intereses de mora a 53052001, en este mismo comprobante.' : 'Si pagas menos de lo provisionado (por ejemplo, unos días de vacaciones), quita el ajuste para que el resto siga pendiente. Las cesantías se consignan al fondo de cada empleado.'}</p>`}
      ${filas.some(f => f.reasig) ? '<p class="hint"><b>Aportes a nombre de empleados:</b> quedaron así porque la nómina se contabilizó antes de asignarle las entidades. Se pagan a la entidad que tiene asignada el empleado en su ficha: el pago cancela el pasivo del empleado y el banco sale a nombre de la entidad.</p>' : ''}
      ${r.malos.length ? `<p class="err">Hay aportes sin tercero: ${money(r.malos.reduce((a, x) => a + x.total, 0))}. Asigna la EPS, el fondo y la caja en <a href="#/empleados">Empleados</a> y la ARL y los parafiscales en <a href="#/nominacfg">Configuración de nómina</a>. Los saldos viejos pásalos a la entidad con una <a href="#/compnuevo?tipo=CC">nota de contabilidad</a>.</p>` : ''}`;
    if (!filas.length) { $('pTab').innerHTML = `<p class="muted">No hay ${sal ? 'salarios' : ss ? 'aportes de seguridad social' : 'prestaciones'} por pagar a ${fFecha($('pFe').value)}.</p>`; calc(); enlazar(); return; }
    const cab = sal ? '<th>Empleado</th><th>Banco y cuenta</th><th class="r">Por pagar</th><th class="r">Valor a pagar</th>'
      : `<th>${ss ? 'Entidad' : 'Empleado'}</th><th>${ss ? 'Cuenta' : 'Prestación'}</th>${pr ? '<th>Se consigna a</th>' : ''}<th class="r">En libros</th><th class="r">${CONTRA_PAGO[modoPago]}</th><th class="r">Diferencia</th><th>Cuenta de la diferencia</th>`;
    let prev = '';
    const filasHtml = filas.map((f, i) => {
      const e = empDe(f.tercero_id), nuevo = f.grupo !== prev; prev = f.grupo;
      const quien = `<b>${esc(nomT(f.tercero_id))}</b>`;
      const chk = `<input type="checkbox" data-on="${i}" ${f.on ? 'checked' : ''} ${f.reasig && !f.tercero_pago ? 'disabled' : ''} aria-label="Pagar">`;
      const val = `<input type="number" step="1" min="0" class="r mono w-val" data-v="${i}" value="${f.pagar}" aria-label="${CONTRA_PAGO[modoPago]}">`;
      let html = sal ? `<tr><td>${chk}</td><td>${quien}</td><td class="hint">${esc([e?.banco, e?.cuenta_bancaria].filter(Boolean).join(' · ') || 'Sin cuenta bancaria')}</td><td class="r mono">${money(f.saldo)}</td><td>${val}</td></tr>`
        : `<tr><td>${chk}</td><td>${f.reasig && f.tercero_pago ? (nuevo ? `<b>${esc(nomT(f.tercero_pago))}</b>` : '') : f.reasig ? `${quien}<br>${f.tercero_pago ? '' : `<span class="err">Sin ${esc(ENTIDADES_SS.find(x => x[0] === tipoEntidadCuenta(f.cuenta))?.[1] || 'entidad')}: ${f.cuenta === '23700601' ? '<a href="#/nominacfg">asígnala en Configuración de nómina</a>' : `<a href="#/empleados">asígnala en la ficha del empleado</a>`}</span>`}` : ss && !nuevo ? '' : quien}</td><td>${ss ? `<span class="mono">${f.cuenta}</span> <span class="hint">${esc(nomCta(f.cuenta))}</span>${f.reasig && f.tercero_pago ? `<br><span class="hint">A nombre de ${esc(nomT(f.tercero_id))}</span>` : ''}` : esc(conPre(f.cuenta))}</td>${pr ? `<td class="hint">${f.tercero_pago !== f.tercero_id ? esc(nomT(f.tercero_pago)) : 'El empleado'}</td>` : ''}
          <td class="r mono">${money(f.saldo)}</td><td>${val}</td><td class="r mono" data-dif="${i}"></td><td><input class="mono" list="ctasPN" data-c="${i}" value="${esc(f.contra || '')}" placeholder="Cuenta auxiliar" autocomplete="off" aria-label="Cuenta de la diferencia"></td></tr>`;
      const ultimo = ss && !!f.tercero_pago && filas[i + 1]?.grupo !== f.grupo;
      if (ultimo) html += `<tr><td></td><td></td><td class="hint">Intereses de mora (si la PILA los trae)</td><td></td><td><input type="number" step="1" min="0" class="r mono w-val" data-mora="${esc(f.grupo)}" aria-label="Intereses de mora"></td><td></td><td class="mono hint">53052001</td></tr>`;
      return html;
    }).join('');
    $('pTab').innerHTML = `<div class="tbl-wrap"><table class="tbl"><thead><tr><th><input type="checkbox" id="pTodos" checked aria-label="Todos"></th>${cab}</tr></thead><tbody>${filasHtml}</tbody></table></div>`;
    $('pTodos').checked = filas.filter(f => !(f.reasig && !f.tercero_pago)).every(f => f.on);
    enlazar(); calc();
  };
  const leer = () => {
    m.querySelectorAll('[data-on]').forEach(x => filas[x.dataset.on].on = x.checked);
    m.querySelectorAll('[data-v]').forEach(x => filas[x.dataset.v].pagar = num(x.value));
    m.querySelectorAll('[data-c]').forEach(x => filas[x.dataset.c].contra = x.value.trim());
    const ajustar = modoPago !== 'salarios' && !!$('pAj')?.checked, mora = {};
    m.querySelectorAll('[data-mora]').forEach(x => mora[x.dataset.mora] = num(x.value));
    const grupos = [];
    for (const f of filas.filter(x => x.on)) {
      let g = grupos.find(x => x.key === f.grupo);
      if (!g) grupos.push(g = { key: f.grupo, tercero_pago: f.tercero_pago, nombre: f.reasig && !f.tercero_pago ? `escoge la entidad de ${nomT(f.tercero_id)}` : modoPago === 'prest' ? `${nomT(f.tercero_id)}${f.tercero_pago !== f.tercero_id ? ' (' + nomT(f.tercero_pago) + ')' : ''}` : nomT(f.tercero_pago), filas: [], mora: mora[f.grupo] || 0 });
      g.filas.push({ cuenta: f.cuenta, tercero_id: f.tercero_id, saldo: f.saldo, pagar: f.pagar, contra: f.contra });
    }
    const det = modoPago === 'salarios' ? 'Pago de salarios' : modoPago === 'ss' ? 'Pago seguridad social' : `Pago ${st.concepto ? conPre(st.concepto).toLowerCase() : 'prestaciones'}`;
    return { grupos, ajustar, det };
  };
  const calc = () => {
    if (!filas.length) { $('pTot').innerHTML = ''; $('pAs').innerHTML = ''; return null; }
    const { grupos, ajustar, det } = leer();
    filas.forEach((f, i) => { const c = m.querySelector(`[data-dif="${i}"]`); if (!c) return; const d = r2(f.pagar - f.saldo);
      c.textContent = !f.on || !d ? '' : ajustar ? (d > 0 ? '+' : '−') + money(Math.abs(d)) : d < 0 ? `${money(-d)} queda pendiente` : 'Mayor a lo que se debe'; });
    try {
      const op = modoPago === 'ss' ? ($('pOp')?.value || '') : '';
      const ls = lineasPagoNomina({ grupos, banco: $('pBa').value, ajustar, detalle: det, terceroBanco: op, detalleBanco: op ? `Pago planilla PILA · ${nomT(op)}` : '' });
      const tot = r2(ls.filter(l => l.cuenta === $('pBa').value).reduce((s, l) => s + l.credito, 0));
      $('pTot').innerHTML = `${grupos.length} ${modoPago === 'ss' ? (grupos.length === 1 ? 'entidad' : 'entidades') : 'pagos'} · Total que sale: <b class="mono">${money(tot)}</b>`;
      $('pAs').innerHTML = tablaAsiento(ls.map(l => ({ ...l })));
      return { ls, det: op ? `Pago planilla PILA · ${nomT(op)}` : det, op };
    } catch (e) { $('pTot').innerHTML = `<span class="err">${esc(e.message)}</span>`; $('pAs').innerHTML = ''; return null; }
  };
  const enlazar = () => {
    if ($('pCo')) $('pCo').onchange = () => { st.concepto = $('pCo').value; pintar(); };
    if ($('pOp')) $('pOp').onchange = () => { st.operador = $('pOp').value; calc(); };
    if ($('pAj')) $('pAj').onchange = () => { st.ajustar = $('pAj').checked; calc(); };
    if ($('pTodos')) $('pTodos').onchange = () => { m.querySelectorAll('[data-on]:not(:disabled)').forEach(x => x.checked = $('pTodos').checked); calc(); };
  };
  $('pTab').addEventListener('input', calc); $('pTab').addEventListener('change', calc);
  $('pBa').onchange = calc;
  $('pFe').onchange = () => { st.solo = ''; pintar(); };
  m.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { modoPago = b.dataset.tab; st.solo = ''; pintar(); });
  $('pCsv').onclick = () => {
    const { grupos } = leer(), q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [['Nombre', 'Tipo de documento', 'Documento', 'Banco', 'Cuenta', 'Valor'], ...grupos.map(g => { const t = terc(g.tercero_pago), e = empDe(g.tercero_pago);
      return [t?.nombre, t?.tipo_id, t?.numero, e?.banco, e?.cuenta_bancaria, r2(g.filas.reduce((s, f) => s + f.pagar, 0))]; })];
    const url = URL.createObjectURL(new Blob(['﻿' + rows.map(r => r.map(q).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = `pago-nomina-${$('pFe').value}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  $('pGuardar').onclick = async () => {
    const b = $('pGuardar'); $('pErr').hidden = true; b.disabled = true;
    try {
    const r = calc(); if (!r) throw new Error('Revisa el pago: ' + ($('pTot').textContent || 'no hay nada para pagar.'));
    const malas = [...new Set(r.ls.map(l => l.cuenta))].filter(c => !/^\d{8}$/.test(c));
    if (malas.length) throw new Error(`Usa cuentas auxiliares de 8 dígitos: ${malas.join(', ')}.`);
    const faltan = cuentasFaltantes(r.ls.map(l => l.cuenta), S.d.cuentas);
    if (faltan.length) await store.saveMany('cuentas', faltan.map(c => ({ ...c, empresa_id: S.eid })));
    const fecha = $('pFe').value || hoy();
    // El operador escogido queda guardado para el próximo pago.
    if (modoPago === 'ss' && (r.op || '') !== (emp()?.contabilidad?.operador_pila || '')) await guardarContab('operador_pila', r.op || '');
    const g = await store.save('comprobantes', { empresa_id: S.eid, tipo: 'PN', numero: siguienteComp('PN'), fecha, descripcion: $('pDe').value.trim() || `${r.det} · ${fFecha(fecha)}`, lineas: r.ls, estado: 'contabilizado' });
    await cargarEmpresa(); toast(`Pago de nómina ${g.numero} guardado.`); location.hash = '#/comp/' + g.id;
    } catch (e) { $('pErr').textContent = /tipo_check/.test(e.message) ? 'Falta correr en Supabase el archivo supabase/025_pago_nomina.sql.' : e.message; $('pErr').hidden = false; }
    finally { b.disabled = false; }
  };
  pintar();
}

/* ---------- Medios magnéticos ---------- */
// Los informes no se calculan al abrir: primero se escogen los filtros y se pulsa Generar.
// Después de generar, cambiar un filtro lo vuelve a calcular.
function alGenerar(pintar, id = 'out') {
  const o = $(id); if (!o) return pintar();
  o.innerHTML = `<div class="gen-inf"><p class="muted">Escoge los filtros y pulsa <b>Generar</b>. El informe se calcula solo cuando lo pides.</p><button class="primary" id="genInf">Generar informe</button></div>`;
  $('genInf').onclick = () => { $('genInf').disabled = true; $('genInf').textContent = 'Generando…'; setTimeout(pintar, 30); };
}
// Años con documentos (sin calcular la contabilidad).
const aniosConDatos = () => { const a = new Set([hoy().slice(0, 4)]); for (const t of ['documentos', 'compras', 'comprobantes', 'nominas']) for (const x of S.d[t] || []) if (x.fecha) a.add(String(x.fecha).slice(0, 4)); return [...a].sort().reverse(); };
function vExogena(m) {
  // Los movimientos se calculan solo al generar (con mucha información tarda).
  let ms0; const ms = () => ms0 ||= movs();
  const anios = aniosConDatos();
  const def = String(Number(hoy().slice(0, 4)) - 1);
  m.innerHTML = `<header class="vhead"><div><h2>Medios magnéticos</h2><p class="sub">Información exógena para la DIAN, sacada de la contabilidad por tercero.</p></div></header>
    <section class="panel stack"><div class="row filters">
      <div><label for="xa">Año gravable</label><select id="xa">${(anios.length ? anios : [def]).map(a => `<option ${a === (anios.includes(def) ? def : anios[0]) ? 'selected' : ''}>${a}</option>`).join('')}</select></div>
      <div class="grow"><label for="xf">Formato</label><select id="xf">${Object.entries(FORMATOS).map(([k, f]) => `<option value="${k}">${k} · ${esc(f.nombre)}</option>`).join('')}</select></div>
      <div class="end row"><a class="btn" id="xc" href="#/exogenacfg">Configurar</a><button class="primary" id="xd">Descargar para Excel</button></div></div>
      <p class="hint">Cada cuenta va al formato, concepto y columna que tengas en Configurar medios magnéticos (por ejemplo 5110 honorarios = 5002). Revísalos antes de pasarlos al prevalidador de la DIAN. Para persona natural se usan los nombres y apellidos del tercero; para jurídica, la razón social. Los terceros sin nombres separados o sin dirección hay que completarlos en Clientes o Proveedores.</p></section>
    <section class="panel" id="xOut"></section>`;
  const reglas = reglasExogena(emp()?.contabilidad);
  const datos = () => ({ anio: $('xa').value, cod: $('xf').value, filas: formato($('xf').value, ms(), $('xa').value, reglas) });
  const pintar = () => {
    const { cod, filas } = datos(), F = FORMATOS[cod], con = F.concepto;
    $('xc').href = `#/exogenacfg?f=${cod}`;
    const falta = t => !t ? true : (t.tipo_persona === 'natural' ? !(t.primer_nombre && t.primer_apellido) : false) || !t.direccion;
    $('xOut').innerHTML = `<div class="tbl-wrap"><table class="tbl"><thead><tr>${con ? '<th>Concepto</th>' : ''}<th>Tercero</th><th>Identificación</th>${F.valores.map(([, n]) => `<th class="r">${esc(n)}</th>`).join('')}</tr></thead><tbody>
      ${filas.map(f => { const t = terc(f.tercero_id); return `<tr>${con ? `<td class="nowrap"><b class="mono">${f.concepto}</b> <span class="hint">${esc(f.nombre_concepto)}</span></td>` : ''}<td>${esc(t?.nombre || '')}${falta(t) ? ' <span class="tag bad">Datos incompletos</span>' : ''}</td><td class="mono nowrap">${esc(fmtNit(t?.numero || ''))}</td>${F.valores.map(([k]) => `<td class="r mono">${money(f[k] || 0)}</td>`).join('')}</tr>`; }).join('') || `<tr><td colspan="${3 + F.valores.length}" class="muted">Sin información para este formato en el año.</td></tr>`}
      ${filas.length ? `<tr class="strong"><td colspan="${con ? 3 : 2}">Total (${filas.length} registros)</td>${F.valores.map(([k]) => `<td class="r mono">${money(filas.reduce((a, f) => a + (f[k] || 0), 0))}</td>`).join('')}</tr>` : ''}</tbody></table></div>`;
  };
  $('xa').onchange = pintar; $('xf').onchange = pintar;
  $('xd').onclick = () => {
    const { anio, cod, filas } = datos();
    const url = URL.createObjectURL(new Blob([csvFormato(cod, filas, S.d.terceros)], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = `formato-${cod}-${anio}-${(emp()?.nit || 'empresa')}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  alGenerar(pintar, 'xOut');
}

// Qué cuentas se revisan en cada formato para avisar las que tienen movimiento y no tienen regla.
const CLASES_EXO = { 1001: /^(14|15|5|6|7)/, 1005: /^2408/, 1006: /^2408/, 1007: /^4/, 1008: /^13/, 1009: /^2/ };
function vExogenaCfg(m, fSel) {
  const cod = FORMATOS[fSel] ? fSel : '1001', F = FORMATOS[cod];
  const reglas = reglasExogena(emp()?.contabilidad), propias = Array.isArray(emp()?.contabilidad?.exogena);
  const lista = reglas.filter(r => String(r.formato) === cod).sort((a, b) => a.cuenta.localeCompare(b.cuenta));
  const col = k => k ? (F.valores.find(([x]) => x === k)?.[1] || k) : 'No se reporta';
  const nomCon = r => r.nombre || nombreConcepto(r.concepto);
  const nomCalc = r => Object.fromEntries(CALCULOS)[calculoDe(r, cod)];
  const ms = movs(), anios = [...new Set(ms.map(x => x.fecha.slice(0, 4)))].sort(), pasado = String(Number(hoy().slice(0, 4)) - 1);
  const anio = anios.includes(pasado) ? pasado : anios.at(-1) || pasado;
  const sinRegla = [...new Set(ms.filter(x => x.tipo !== 'CI' && x.fecha.startsWith(anio) && CLASES_EXO[cod].test(x.cuenta)).map(x => x.cuenta))]
    .filter(c => !reglas.some(r => String(r.formato) === cod && r.cuenta && c.startsWith(r.cuenta))).sort();
  m.innerHTML = `<header class="vhead"><div><h2>Configurar medios magnéticos</h2><p class="sub">Qué cuentas van a cada formato, con qué concepto y en qué columna.</p></div>
      <div class="row"><a class="btn" href="#/exogena">Ver formatos</a><button class="primary" id="nx">Nueva regla</button></div></header>
    <section class="panel stack"><div class="row filters"><div class="grow"><label for="cf">Formato</label><select id="cf">${Object.entries(FORMATOS).map(([k, f]) => `<option value="${k}" ${k === cod ? 'selected' : ''}>${k} · ${esc(f.nombre)}</option>`).join('')}</select></div></div>
      <p class="hint">La cuenta puede ser de cualquier nivel (2, 4, 6 u 8 dígitos) y cubre todas las que empiezan así. Si una cuenta cabe en varias reglas, gana la más detallada; por ejemplo 5110 manda sobre 5. "No se reporta" sirve para sacar una cuenta de una regla más general.${F.concepto && cod === '1001' ? ' Las retenciones sin concepto van al concepto donde el tercero tenga el mayor pago.' : ''}</p>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Cuenta</th>${F.concepto ? '<th>Concepto</th>' : ''}<th>Columna</th><th>Cálculo</th><th></th></tr></thead><tbody>
      ${lista.map(r => `<tr><td><b class="mono">${esc(r.cuenta)}</b> <span class="muted">${esc(nomCta(r.cuenta))}</span></td>
        ${F.concepto ? `<td>${r.columna ? (r.concepto ? `<b class="mono">${esc(r.concepto)}</b> <span class="hint">${esc(nomCon(r))}</span>` : '<span class="hint">El principal del tercero</span>') : ''}</td>` : ''}
        <td>${r.columna ? esc(col(r.columna)) : '<span class="tag">No se reporta</span>'}</td><td>${r.columna ? esc(nomCalc(r)) : ''}</td>
        <td class="r nowrap"><button class="sm" data-ex="${esc(r.id)}">Editar</button><button class="sm ghost" data-bx="${esc(r.id)}">Quitar</button></td></tr>`).join('') || `<tr><td colspan="5" class="muted">Este formato no tiene reglas: no saldrá nada.</td></tr>`}</tbody></table></div></section>
    ${sinRegla.length ? `<section class="panel stack"><h3>Cuentas con movimiento en ${anio} que no van a este formato</h3><p class="hint">Si alguna debe reportarse, créale una regla.</p>
      <div class="row wrap">${sinRegla.map(c => `<button class="sm" data-nc="${c}"><span class="mono">${c}</span> ${esc(nomCta(c))}</button>`).join('')}</div></section>` : ''}
    <section class="panel row"><p class="hint" style="flex:1 1 240px;margin:0">${propias ? 'Estás usando la configuración de la empresa.' : 'Estás usando la configuración de fábrica. Al guardar un cambio queda como configuración de la empresa.'}</p>
      ${propias ? '<button class="ghost" id="rx">Volver a la de fábrica</button>' : ''}</section>`;
  const guardar = async l => { await guardarContab('exogena', l); vExogenaCfg(m, cod); };
  const form = r => {
    dialogo(`<h2>${r.id ? 'Editar' : 'Nueva'} regla · formato ${cod}</h2>
      <div><label for="fx_c">Cuenta</label><input id="fx_c" name="cuenta" list="ctasX" class="mono" required value="${esc(r.cuenta || '')}" autocomplete="off" placeholder="Ej.: 5110 o 51101001">
        <datalist id="ctasX">${optsLista(S.d.cuentas.filter(x => x.codigo.length >= 2))}</datalist><p class="hint">Cualquier nivel; cubre todas las cuentas que empiezan así.</p></div>
      <div class="grid2"><div><label for="fx_k">Columna</label><select id="fx_k" name="columna">${opts([...F.valores.map(([k, n]) => [k, n]), ['', 'No se reporta']], r.columna ?? F.valores[0][0])}</select></div>
        <div><label for="fx_a">Cálculo</label><select id="fx_a" name="calculo">${opts(CALCULOS, calculoDe(r, cod))}</select></div></div>
      <p class="hint">Débito o crédito: la suma de esos movimientos. Pago o abono en cuenta: el movimiento neto. Saldo: lo acumulado al 31 de diciembre. El año se escoge al sacar el informe.</p>
      ${F.concepto ? `<div class="grid2"><div><label for="fx_o">Concepto DIAN</label><input id="fx_o" name="concepto" list="conX" class="mono" inputmode="numeric" maxlength="4" value="${esc(r.concepto || '')}" autocomplete="off" placeholder="${cod === '1001' ? 'Vacío = el principal' : 'Ej.: ' + CATALOGO[cod][0][0]}">
          <datalist id="conX">${(CATALOGO[cod] || []).map(([c, n]) => `<option value="${c}">${esc(n)}</option>`).join('')}</datalist></div>
        <div><label for="fx_n">Nombre del concepto</label><input id="fx_n" name="nombre" maxlength="80" value="${esc(r.nombre || '')}" placeholder="Opcional"></div></div>
        <p class="hint">Escoge un concepto de la lista o escribe el código que pida la resolución de la DIAN.</p>` : ''}${pie()}`, async fd => {
      const cuenta = String(fd.get('cuenta') || '').trim().split(' ')[0], columna = String(fd.get('columna') || ''), concepto = String(fd.get('concepto') || '').trim(), nombre = String(fd.get('nombre') || '').trim();
      if (!/^\d{1,8}$/.test(cuenta)) throw new Error('Escribe el código de la cuenta (solo números).');
      if (columna && F.concepto && !concepto && cod !== '1001') throw new Error('Escribe el concepto DIAN.');
      if (concepto && !/^\d{4}$/.test(concepto)) throw new Error('El concepto DIAN es un código de 4 dígitos.');
      const nueva = { id: r.id || `x-${Date.now().toString(36)}`, formato: cod, cuenta, concepto: columna ? concepto : '', columna, calculo: String(fd.get('calculo') || calculoDe({}, cod)), ...(nombre && columna ? { nombre } : {}) };
      const resto = reglas.filter(x => x.id !== r.id && !(String(x.formato) === cod && x.cuenta === cuenta));
      await guardar([...resto, nueva]); toast('Regla guardada.');
    });
    const ver = () => { const sin = !$('fx_k').value; ['fx_o', 'fx_n', 'fx_a'].forEach(id => { if ($(id)) $(id).disabled = sin; }); };
    $('fx_k').onchange = ver; ver();
  };
  $('cf').onchange = () => { location.hash = `#/exogenacfg?f=${$('cf').value}`; };
  $('nx').onclick = () => form({});
  m.querySelectorAll('[data-nc]').forEach(b => b.onclick = () => form({ cuenta: b.dataset.nc }));
  m.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => form(reglas.find(r => r.id === b.dataset.ex)));
  m.querySelectorAll('[data-bx]').forEach(b => b.onclick = async () => { try { await guardar(reglas.filter(r => r.id !== b.dataset.bx)); toast('Regla quitada.'); } catch (e) { fail(e); } });
  if ($('rx')) $('rx').onclick = async () => { try { await guardarContab('exogena', null); vExogenaCfg(m, cod); toast('Volviste a la configuración de fábrica.'); } catch (e) { fail(e); } };
}

/* ---------- Impuestos ---------- */
// Guarda una lista de impuestos dentro de la configuración contable de la empresa.
// Si cambia algo que afecta los asientos (tarifas de IVA), se guarda la versión anterior: lo ya registrado no cambia.
const guardarContab = async (clave, valor) => { const antes = emp()?.contabilidad || {}; await store.save('empresas', { id: S.eid, contabilidad: conVersion(antes, { ...antes, [clave]: valor }) }); await recargar(); };
function vRetenciones(m) {
  const P = param(), todos = conceptosRet(emp()?.contabilidad, P);
  const nat = c => c.naturaleza === 'D' ? 'Débito' : 'Crédito';
  const tabla = (uso, titulo, sub) => `<section class="panel stack"><header class="vhead"><div><h3>${titulo}</h3><p class="hint">${sub}</p></div><button class="primary" data-nr="${uso}">Nuevo concepto</button></header>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tipo</th><th>Concepto</th><th class="r">Tarifa</th><th class="r">Base mínima</th><th>Cuenta</th><th>Naturaleza</th><th></th></tr></thead><tbody>
    ${todos.filter(c => c.uso === uso).map(c => `<tr><td>${TIPOS_RET[c.tipo].corto}</td><td><b>${esc(c.nombre)}</b></td><td class="r mono">${num(c.tarifa)}${c.tipo === 'reteica' ? '‰' : '%'}</td><td class="r mono">${num(c.base_minima) ? money(c.base_minima) : ''}</td>
      <td class="mono">${esc(c.cuenta)} <span class="muted">${esc(nomCta(c.cuenta))}</span></td><td>${nat(c)}<br><span class="hint">Nota crédito: ${c.naturaleza === 'D' ? 'crédito' : 'débito'}</span></td>
      <td class="r nowrap"><button class="sm" data-er="${c.id}">Editar</button><button class="sm ghost" data-br="${c.id}">Quitar</button></td></tr>`).join('') || '<tr><td colspan="7" class="muted">Sin conceptos.</td></tr>'}</tbody></table></div></section>`;
  m.innerHTML = `<header class="vhead"><div><h2>Conceptos de retención</h2><p class="sub">Cada concepto tiene su tarifa, su base mínima y la cuenta a la que va. Se escogen en las facturas de venta y de compra.</p></div></header>
    ${tabla('venta', 'Ventas: retenciones que le practican a la empresa', 'Facturas de venta y notas. Naturaleza débito (anticipo de impuestos); la nota crédito la lleva al crédito.')}
    ${tabla('compra', 'Compras: retenciones que practica la empresa', 'Facturas de proveedor y documentos soporte. Naturaleza crédito (retención por pagar).')}
    <p class="hint">Para llevar cada concepto a su propia subcuenta (por ejemplo 23651501 honorarios o 23652501 servicios), créala primero en el Plan de cuentas.</p>`;
  const guardar = async lista => { await guardarContab('retenciones', lista.map(({ naturaleza: _n, ...x }) => x)); vRetenciones(m); };
  m.querySelectorAll('[data-nr]').forEach(b => b.onclick = () => formRetencion({ uso: b.dataset.nr, tipo: 'retefuente' }, todos, guardar));
  m.querySelectorAll('[data-er]').forEach(b => b.onclick = () => formRetencion(todos.find(c => c.id === b.dataset.er), todos, guardar));
  m.querySelectorAll('[data-br]').forEach(b => b.onclick = async () => { try { await guardar(todos.filter(x => x.id !== b.dataset.br)); toast('Concepto quitado.'); } catch (e) { fail(e); } });
}
function formRetencion(c, todos, guardar) {
  const P = param();
  const defecto = t => c.uso === 'venta' ? P[t] : P[t + '_pagar'];
  const ctas = cuentasAux().filter(x => c.uso === 'venta' ? /^13/.test(x.codigo) : /^2/.test(x.codigo));
  dialogo(`<h2>${c.id ? 'Editar' : 'Nuevo'} concepto de retención · ${c.uso === 'venta' ? 'ventas' : 'compras'}</h2>
    <div class="grid2"><div><label for="fr_t">Tipo</label><select id="fr_t" name="tipo">${opts(Object.entries(TIPOS_RET).map(([k, v]) => [k, v.nombre]), c.tipo)}</select></div>
      <div><label for="fr_n">Concepto</label><input id="fr_n" name="nombre" required maxlength="60" value="${esc(c.nombre || '')}" placeholder="Ej.: Servicios en general"></div></div>
    <div class="grid2"><div><label for="fr_p" id="fr_pl">Tarifa</label><input id="fr_p" name="tarifa" type="number" min="0" max="100" step="0.001" class="mono" value="${c.tarifa ?? ''}"><p class="hint" id="fr_ph"></p></div>
      <div><label for="fr_b">Base mínima (pesos)</label><input id="fr_b" name="base_minima" type="number" min="0" step="1" class="mono" value="${num(c.base_minima) || ''}"><p class="hint">Si la base del documento es menor, no se retiene. Vacío = siempre.</p></div></div>
    <div><label for="fr_c">Cuenta</label><input id="fr_c" name="cuenta" list="ctasFR" class="mono" value="${esc(c.cuenta || '')}" autocomplete="off" placeholder="Código o nombre"><datalist id="ctasFR">${optsLista(ctas)}</datalist>
      <p class="hint" id="fr_ch"></p></div>
    <p class="hint">Naturaleza: <b>${c.uso === 'venta' ? 'débito' : 'crédito'}</b> en ${c.uso === 'venta' ? 'la factura y la nota débito' : 'la factura de proveedor y el documento soporte'}${c.uso === 'venta' ? '; en la nota crédito va al crédito' : ''}.</p>${pie()}`, async fd => {
    const tipo = fd.get('tipo'), nombre = String(fd.get('nombre') || '').trim(), cuenta = String(fd.get('cuenta') || '').trim().split(' ')[0] || defecto(tipo);
    if (!nombre) throw new Error('Escribe el nombre del concepto.');
    if (num(fd.get('tarifa')) < 0 || num(fd.get('tarifa')) > 100) throw new Error('La tarifa debe estar entre 0 y 100.');
    if (!esAuxiliar(cuenta)) throw new Error('Escoge una cuenta auxiliar de 8 dígitos.');
    if (!idxCuentas()[cuenta]) throw new Error(`La cuenta ${cuenta} no existe en el plan de cuentas.`);
    const nuevo = { id: c.id || `${c.uso[0]}-r-${Date.now().toString(36)}`, uso: c.uso, tipo, nombre, tarifa: num(fd.get('tarifa')), base_minima: Math.max(0, num(fd.get('base_minima'))), cuenta };
    await guardar(c.id ? todos.map(x => x.id === c.id ? nuevo : x) : [...todos, nuevo]);
    toast('Concepto guardado.');
  });
  const ver = () => { const t = $('fr_t').value; $('fr_pl').textContent = `Tarifa (${TIPOS_RET[t].unidad})`; $('fr_ph').textContent = TIPOS_RET[t].ayuda; $('fr_ch').textContent = `Vacío = la de la empresa (${defecto(t)} ${nomCta(defecto(t))}).`; };
  $('fr_t').onchange = ver; ver();
}
function vTarifasIva(m) {
  const P = param(), ts = tarifasIva(emp()?.contabilidad);
  m.innerHTML = `<header class="vhead"><div><h2>Tarifas de IVA</h2><p class="sub">Las tarifas que se escogen en los productos y en cada línea de las facturas de venta y de compra.</p></div><button class="primary" id="nt">Nueva tarifa</button></header>
    <section class="panel"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tarifa</th><th class="r">%</th><th>Cuenta en ventas</th><th>IVA devoluciones en ventas</th><th>Cuenta en compras</th><th>IVA devoluciones en compras</th><th class="r">Productos</th><th></th></tr></thead><tbody>
    ${ts.map(t => { const n = S.d.productos.filter(p => num(p.iva_pct) === num(t.tarifa)).length; return `<tr><td><b>${esc(t.nombre)}</b></td><td class="r mono">${num(t.tarifa)}%</td>
      <td class="mono">${esc(t.cuenta_venta || P.iva)} <span class="muted">${esc(nomCta(t.cuenta_venta || P.iva))}</span></td><td class="mono">${t.cuenta_nc ? `${esc(t.cuenta_nc)} <span class="muted">${esc(nomCta(t.cuenta_nc))}</span>` : '<span class="muted">La de ventas</span>'}</td><td class="mono">${esc(t.cuenta_compra || P.iva_descontable)} <span class="muted">${esc(nomCta(t.cuenta_compra || P.iva_descontable))}</span></td><td class="mono">${t.cuenta_dev_compra ? `${esc(t.cuenta_dev_compra)} <span class="muted">${esc(nomCta(t.cuenta_dev_compra))}</span>` : '<span class="muted">La de compras</span>'}</td>
      <td class="r">${n}</td><td class="r nowrap"><button class="sm" data-et="${t.id}">Editar</button><button class="sm ghost" data-bt="${t.id}">Quitar</button></td></tr>`; }).join('')}</tbody></table></div></section>
    <p class="hint">Si una tarifa no tiene cuenta propia, usa la de la empresa (Plan de cuentas › Cuentas de la empresa): ${P.iva} en ventas y ${P.iva_descontable} en compras.</p>`;
  const guardar = async lista => { await guardarContab('tarifas_iva', lista); vTarifasIva(m); };
  const form = t => {
    const ctas = cuentasAux().filter(x => /^24/.test(x.codigo));
    dialogo(`<h2>${t.id ? 'Editar' : 'Nueva'} tarifa de IVA</h2>
      <div class="grid2"><div><label for="ft_n">Nombre</label><input id="ft_n" name="nombre" required maxlength="50" value="${esc(t.nombre || '')}" placeholder="Ej.: IVA 19 %"></div>
        <div><label for="ft_p">Tarifa %</label><input id="ft_p" name="tarifa" type="number" min="0" max="100" step="0.01" class="mono" required value="${t.tarifa ?? ''}"></div></div>
      <div class="grid2"><div><label for="ft_v">Cuenta en ventas</label><input id="ft_v" name="cuenta_venta" list="ctasT" class="mono" value="${esc(t.cuenta_venta || '')}" autocomplete="off" placeholder="${P.iva}"></div>
        <div><label for="ft_c">Cuenta en compras</label><input id="ft_c" name="cuenta_compra" list="ctasT" class="mono" value="${esc(t.cuenta_compra || '')}" autocomplete="off" placeholder="${P.iva_descontable}"></div></div>
      <div class="grid2"><div><label for="ft_nc">IVA en devoluciones de ventas</label><input id="ft_nc" name="cuenta_nc" list="ctasT" class="mono" value="${esc(t.cuenta_nc || '')}" autocomplete="off" placeholder="La de ventas"></div>
        <div><label for="ft_dc">IVA en devoluciones de compras</label><input id="ft_dc" name="cuenta_dev_compra" list="ctasT" class="mono" value="${esc(t.cuenta_dev_compra || '')}" autocomplete="off" placeholder="La de compras"></div></div>
      <datalist id="ctasT">${optsLista(ctas)}</datalist><p class="hint">Vacías = las de la empresa. Devoluciones: en ventas se usa en las notas crédito y en compras en las notas de ajuste al documento soporte; vacías = la misma cuenta de ventas o de compras.</p>${pie()}`, async fd => {
      const nombre = String(fd.get('nombre') || '').trim(), tarifa = num(fd.get('tarifa'));
      if (!nombre) throw new Error('Escribe el nombre de la tarifa.');
      if (tarifa < 0 || tarifa > 100) throw new Error('La tarifa debe estar entre 0 y 100.');
      if (ts.some(x => x.id !== t.id && num(x.tarifa) === tarifa)) throw new Error(`Ya existe una tarifa del ${tarifa} %.`);
      const cta = k => { const v = String(fd.get(k) || '').trim().split(' ')[0]; if (v && (!esAuxiliar(v) || !idxCuentas()[v])) throw new Error(`La cuenta ${v} no es auxiliar o no existe.`); return v; };
      const nueva = { id: t.id || `iva-${Date.now().toString(36)}`, nombre, tarifa, cuenta_venta: cta('cuenta_venta'), cuenta_compra: cta('cuenta_compra'), cuenta_nc: cta('cuenta_nc'), cuenta_dev_compra: cta('cuenta_dev_compra') };
      await guardar(t.id ? ts.map(x => x.id === t.id ? nueva : x) : [...ts, nueva]); toast('Tarifa guardada.');
    });
  };
  $('nt').onclick = () => form({});
  m.querySelectorAll('[data-et]').forEach(b => b.onclick = () => form(ts.find(t => t.id === b.dataset.et)));
  m.querySelectorAll('[data-bt]').forEach(b => b.onclick = async () => {
    const t = ts.find(x => x.id === b.dataset.bt);
    if (S.d.productos.some(p => num(p.iva_pct) === num(t.tarifa))) return toast('Hay productos con esa tarifa. Cámbiales la tarifa primero.', true);
    if (ts.length < 2) return toast('Debe quedar al menos una tarifa.', true);
    try { await guardar(ts.filter(x => x.id !== t.id)); toast('Tarifa quitada.'); } catch (e) { fail(e); }
  });
}
/* ---------- Bloqueo de periodos (no es el comprobante de cierre) ---------- */
const MESES_B = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
let bloqAnio = null;
// Meses bloqueados de un año, con botones para bloquear o desbloquear (lo usan Bloqueo de periodos y Cierre contable).
function panelBloqueo(el, anioB, rehacer) {
  const e = emp(), h = e.bloqueado_hasta || '';
  const dueno = store.mode === 'local' || S.perfil?.es_admin || e.owner === S.user?.id;
  const ym = i => `${anioB}-${String(i + 1).padStart(2, '0')}`;
  const cerrado = i => h && `${ym(i)}-01` <= h;
  const cuenta = i => ['documentos', 'compras', 'comprobantes', 'nominas'].reduce((n, t) => n + (S.d[t] || []).filter(x => String(x.fecha || '').startsWith(ym(i)) && x.estado !== 'anulado' && x.estado !== 'borrador').length, 0);
  el.innerHTML = `<div class="row filters"><p class="grow"><b>${h ? `Bloqueado hasta el ${fFecha(h)}` : 'Ningún mes bloqueado'}</b><br><span class="hint">El bloqueo va en orden: al bloquear un mes quedan bloqueados también los anteriores.${dueno ? '' : ' Solo el dueño de la empresa puede cambiarlo.'}</span></p>
      ${dueno ? `<div class="row end"><button data-banio class="primary">${cerrado(11) ? `Desbloquear ${anioB}` : `Bloquear todo ${anioB}`}</button></div>` : ''}</div>
    <div class="bloq-grid">${MESES_B.map((n, i) => `<div class="bloq-mes ${cerrado(i) ? 'on' : ''}"><div><b>${n}</b><br><small class="muted">${cuenta(i)} documentos</small></div>
      <span class="tag ${cerrado(i) ? '' : 'muted'}">${cerrado(i) ? 'Bloqueado' : 'Abierto'}</span>
      ${dueno ? `<button class="sm ${cerrado(i) ? 'ghost' : ''}" data-b="${i}">${cerrado(i) ? 'Desbloquear' : 'Bloquear'}</button>` : ''}</div>`).join('')}</div>`;
  const aplicar = async (nuevo, texto) => {
    if (!await confirmar('Bloqueo de periodos', texto, 'Confirmar')) return;
    try { await store.bloquearPeriodo(S.eid, nuevo); await recargar(); toast(nuevo ? `Bloqueado hasta el ${fFecha(nuevo)}.` : 'Ningún mes bloqueado.'); rehacer(); } catch (er) { fail(er); }
  };
  el.querySelectorAll('[data-b]').forEach(b => b.onclick = () => {
    const i = +b.dataset.b;
    if (cerrado(i)) { const n = hastaAlDesbloquear(ym(i)); aplicar(n, `Se desbloquea ${MESES_B[i].toLowerCase()} de ${anioB}${i < 11 || (h && h > `${anioB}-12-31`) ? ' y los meses siguientes' : ''}. ${n ? `Queda bloqueado hasta el ${fFecha(n)}.` : 'No queda ningún mes bloqueado.'}`); }
    else { const n = hastaAlBloquear(ym(i)); aplicar(n, `Se bloquea hasta el ${fFecha(n)}, incluidos todos los meses anteriores. Nadie podrá crear, editar, anular ni eliminar documentos con esas fechas.`); }
  });
  const bA = el.querySelector('[data-banio]');
  if (bA) bA.onclick = () => {
    if (cerrado(11)) { const n = hastaAlDesbloquear(`${anioB}-01`); aplicar(n, `Se desbloquea todo ${anioB} y lo que sigue. ${n ? `Queda bloqueado hasta el ${fFecha(n)}.` : 'No queda ningún mes bloqueado.'}`); }
    else { const n = `${anioB}-12-31`; aplicar(n, `Se bloquea todo ${anioB} y los años anteriores (hasta el ${fFecha(n)}).`); }
  };
}

async function vBloqueo(m) {
  const h = emp().bloqueado_hasta || '';
  const anios = aniosConDatos();
  if (!bloqAnio || !anios.includes(bloqAnio)) bloqAnio = h ? h.slice(0, 4) : anios[0];
  m.innerHTML = `<header class="vhead"><div><h2>Bloqueo de periodos</h2><p class="sub">Un mes bloqueado no deja crear, editar, anular ni eliminar documentos con fecha en ese mes: facturas, notas, recibos, compras, egresos, comprobantes, nómina e inventario. No es el comprobante de cierre: no mueve cuentas.</p></div></header>
    <section class="panel stack">
      <div class="row filters"><div><label for="bA">Año</label><select id="bA">${anios.map(a => `<option ${a === bloqAnio ? 'selected' : ''}>${a}</option>`).join('')}</select></div></div>
      <div id="bPan" class="stack"></div>
    </section>
    <section class="panel"><h3>Historial</h3><div id="bLog" class="muted">Cargando…</div></section>`;
  $('bA').onchange = () => { bloqAnio = $('bA').value; vBloqueo(m); };
  panelBloqueo($('bPan'), bloqAnio, () => vBloqueo(m));
  const log = await store.bloqueosLog?.(S.eid) || [];
  if ($('bLog')) $('bLog').innerHTML = log.length ? `<table class="tbl"><thead><tr><th>Fecha</th><th>Quién</th><th>Bloqueado hasta</th><th>Antes</th></tr></thead><tbody>${log.map(x => `<tr><td class="nowrap">${new Date(x.en).toLocaleString('es-CO')}</td><td>${esc(x.correo || '')}</td><td>${x.hasta ? fFecha(x.hasta) : 'Sin bloqueo'}</td><td class="muted">${x.anterior ? fFecha(x.anterior) : '—'}</td></tr>`).join('')}</tbody></table>` : 'Aún no se ha bloqueado ningún periodo.';
}

// Trasladar movimientos: todo lo de una cuenta pasa a otra, en todos los periodos (reescribe la historia), y la configuración también.
function formTraslado() {
  const ms = movs(), idx = idxCuentas();
  const conMov = [...new Set(ms.map(x => x.cuenta))].sort();
  const f = dialogo(`<h2>Trasladar movimientos</h2>
    <p>Pasa <b>todos</b> los movimientos de una cuenta auxiliar a otra, en todos los periodos: facturas, compras, comprobantes, nómina e inventario, y también la configuración que la usa (parámetros, productos, bodegas, retenciones y formas de pago).</p>
    <div class="grid2"><div><label for="trA">De la cuenta</label><input id="trA" name="a" list="trAL" class="mono" autocomplete="off" required placeholder="Ej. 13050501"><p class="hint" id="trAN"></p></div>
    <div><label for="trB">A la cuenta</label><input id="trB" name="b" list="trBL" class="mono" autocomplete="off" required placeholder="Ej. 13050502"><p class="hint" id="trBN"></p></div></div>
    <datalist id="trAL">${conMov.map(c => `<option value="${c}">${esc(nomCta(c))}${idx[c]?.activa === false ? ' (inactiva)' : ''}</option>`).join('')}</datalist>
    <datalist id="trBL">${optsLista(cuentasAux())}</datalist>
    ${check('inact', 'Inactivar la cuenta de origen al terminar', true)}
    <p class="hint" id="trRes"></p>
    <p class="aviso">Los balances e informes de los periodos anteriores cambian, incluso los ya cerrados o declarados. La cuenta de origen queda en cero.</p>
    ${pie('Trasladar')}`, async fd => {
    const a = String(fd.get('a')).trim().split(' ')[0], b = String(fd.get('b')).trim().split(' ')[0];
    if (!esAuxiliar(a) || !esAuxiliar(b)) throw new Error('Escoge dos cuentas auxiliares de 8 dígitos.');
    if (a === b) throw new Error('Escoge dos cuentas distintas.');
    if (!idx[a]) throw new Error(`La cuenta ${a} no existe.`);
    if (!idx[b]) throw new Error(`La cuenta ${b} no existe. Créala primero en el plan de cuentas.`);
    if (inactiva(b, idx)) throw new Error(`La cuenta ${b} está inactiva.`);
    if ((S.d.bodegas || []).some(x => x.cuenta === a) && !/^14/.test(b)) throw new Error(`La cuenta ${a} es de una bodega: la cuenta nueva debe ser de la clase 14.`);
    const n = ms.filter(x => x.cuenta === a).length;
    const hb = emp()?.bloqueado_hasta, enBloq = hb ? ms.filter(x => x.cuenta === a && x.fecha <= hb).length : 0;
    if (enBloq && !await confirmar('Periodo bloqueado', `${enBloq} de esos movimientos están en meses bloqueados (hasta el ${fFecha(hb)}). El traslado también los cambia. ¿Seguir?`, 'Sí, trasladar también los bloqueados')) return false;
    if (!await confirmar('Trasladar movimientos', `${n} movimiento${n === 1 ? '' : 's'} de ${a} ${nomCta(a)} pasarán a ${b} ${nomCta(b)}, en todos los periodos. Esto cambia los balances anteriores y no se deshace solo.`, 'Trasladar')) return false;
    // Las cuentas que la empresa no ha cambiado vienen por defecto del programa: se dejan escritas para que el traslado las alcance.
    const c0 = emp()?.contabilidad || {}, P0 = parametrosDe(c0);
    await store.save('empresas', { id: S.eid, contabilidad: { ...c0, ...Object.fromEntries(Object.keys(PARAMETROS).map(k => [k, P0[k]])), tarifas_iva: tarifasIva(c0), retenciones: conceptosRet(c0, P0).map(({ naturaleza: _n, ...x }) => x) } });
    const r = await store.trasladarCuenta(S.eid, a, b);
    await recargar();
    if (fd.get('inact') === 'on') { const c = S.d.cuentas.find(x => x.codigo === a); if (c && c.activa !== false) await store.save('cuentas', { id: c.id, activa: false }); await cargarEmpresa(); }
    toast(`Listo: ${r?.registros ?? 0} registros pasaron de ${a} a ${b}.`); route();
  });
  const ver = (id, l) => { const v = f.querySelector('#' + id).value.trim().split(' ')[0]; f.querySelector('#' + id + 'N').textContent = v ? nomCta(v) : ''; return v; };
  const res = () => { const a = ver('trA'), b = ver('trB'); const n = ms.filter(x => x.cuenta === a), sd = r2(n.reduce((s2, x) => s2 + x.debito - x.credito, 0)); f.querySelector('#trRes').textContent = a ? `${n.length} movimientos · saldo ${money(sd)}${b ? ` → ${b}` : ''}` : ''; };
  f.querySelector('#trA').oninput = res; f.querySelector('#trB').oninput = res;
}
// opc.nombre: nombre sugerido; opc.alGuardar: en vez de volver a pintar la ruta (lo usa la importación de saldos).
function formCuenta(c = {}, padre = '', opc = {}) {
  const nueva = !c.id;
  const usada = c.codigo && movs().some(x => x.cuenta.startsWith(c.codigo));
  const tieneHijas = c.codigo && S.d.cuentas.some(x => x.codigo !== c.codigo && x.codigo.startsWith(c.codigo));
  const ejemplo = padre ? padre + (padre.length === 1 ? '9' : '95') : '11100502';
  const f = dialogo(`<h2>${nueva ? 'Nueva cuenta' : `Cuenta ${esc(c.codigo)} · ${esc(nivelDe(c.codigo))}`}</h2>
    ${nueva ? `${campo('codigo', 'Código', padre, 'required inputmode="numeric" class="mono" maxlength="8" pattern="[0-9]{2}|[0-9]{4}|[0-9]{6}|[0-9]{8}" placeholder="' + ejemplo + '"')}<p class="hint" id="ctaPadre">Grupo de 2 dígitos, cuenta de 4, subcuenta de 6 o auxiliar de 8. La cuenta padre debe existir. Solo las auxiliares de 8 dígitos reciben movimientos.</p>` : ''}
    ${campo('nombre', 'Nombre', c.nombre ?? opc.nombre, 'required maxlength="120"')}
    <div class="grid2">${campoSel('naturaleza', 'Naturaleza', [['D', 'Débito'], ['C', 'Crédito']], c.naturaleza || (padre && (idxCuentas()[padre] || idxCuentas()[padreDe(padre)] || idxCuentas()[padre[0]])?.naturaleza) || 'D')}
    ${campo('niif_codigo', 'Código en el plan NIIF (opcional)', c.niif_codigo, 'class="mono" maxlength="20"')}</div>
    <div><label for="f_rub">Rubro NIIF (línea del estado financiero)</label><select id="f_rub" name="niif_rubro"><option value="">Igual que la cuenta padre</option>
      ${['ESF', 'ER', '—'].map(e => `<optgroup label="${e === 'ESF' ? 'Estado de situación financiera' : e === 'ER' ? 'Estado de resultados' : 'Otros'}">${RUBROS.filter(r => r.estado === e).map(r => `<option value="${r.id}" ${r.id === c.niif_rubro ? 'selected' : ''}>${esc(r.seccion)} · ${esc(r.nombre)}</option>`).join('')}</optgroup>`).join('')}</select></div>
    ${check('cartera', 'Maneja cartera (se sigue por tercero y documento cruce, con edades y vencimiento)', c.codigo ? manejaCartera(c.codigo, idxCuentas()) : !!(padre && manejaCartera(padre, idxCuentas())))}<p class="hint">Vienen marcadas 1305 Clientes, 1330 Anticipos y 2205 Proveedores. Las cuentas hijas heredan lo que marques aquí. Sus saldos salen en Cartera (cuentas débito) o en Cuentas por pagar (cuentas crédito).</p>
    ${nueva ? '' : `${check('activa', 'Activa (se puede usar en registros nuevos)', c.activa !== false)}<p class="hint">Inactiva: no aparece para registros nuevos, pero sus movimientos y saldos quedan igual. Para pasar sus movimientos a otra cuenta usa Trasladar movimientos.</p>`}
    ${!nueva && !usada && !tieneHijas && c.codigo.length > 4 ? '<div class="row"><button value="del" class="ghost">Borrar cuenta</button></div>' : ''}
    ${pie()}`, async (fd, btn) => {
    if (btn === 'del') { await store.remove('cuentas', c.id); await cargarEmpresa(); toast('Cuenta borrada.'); route(); return; }
    const row = { empresa_id: S.eid, nombre: String(fd.get('nombre')).trim(), naturaleza: fd.get('naturaleza'), niif_rubro: fd.get('niif_rubro') || null, niif_codigo: String(fd.get('niif_codigo') || '').trim() };
    if (!row.nombre) throw new Error('Escribe el nombre de la cuenta.');
    if (!nueva) {
      row.activa = fd.get('activa') === 'on';
      if (!row.activa && c.activa !== false) {
        // No se inactiva mientras la configuración la use para documentos nuevos.
        const usos = cuentasAux().filter(x => x.codigo.startsWith(c.codigo)).flatMap(x => usosCuenta(x.codigo, { contab: emp()?.contabilidad, productos: S.d.productos, bodegas: S.d.bodegas || [], retenciones: conceptosRet(emp()?.contabilidad, param()), formas: [...fVenta(), ...fCompra()] }).map(u => `${x.codigo}: ${u}`));
        if (usos.length) throw new Error(`No se puede inactivar: la configuración la usa para los documentos nuevos (${[...new Set(usos)].slice(0, 5).join('; ')}). Cámbiala allí primero o usa Trasladar movimientos.`);
      }
    }
    if (nueva) {
      const cod = String(fd.get('codigo')).trim();
      if (!/^(\d{2}|\d{4}|\d{6}|\d{8})$/.test(cod)) throw new Error('El código lleva 2, 4, 6 u 8 dígitos (grupo, cuenta, subcuenta o auxiliar).');
      if (idxCuentas()[cod]) throw new Error('Ya existe una cuenta con ese código.');
      if (!idxCuentas()[padreDe(cod)]) throw new Error(`Primero debe existir la cuenta ${padreDe(cod)}.`);
      row.codigo = cod; row.activa = true;
    }
    // Solo se guarda si cambia lo que la cuenta hereda (así funciona aunque no se haya corrido 045_cuentas_cartera.sql).
    const car = fd.get('cartera') === 'on', cod = nueva ? row.codigo : c.codigo;
    const hereda = manejaCartera(cod, { ...idxCuentas(), [cod]: undefined });
    if (car !== hereda || (c.cartera !== undefined && c.cartera !== null)) row.cartera = car === hereda ? null : car;
    try { await store.save('cuentas', nueva ? row : { ...row, id: c.id }); }
    catch (e) { throw /cartera/.test(e.message) ? new Error('Falta correr en Supabase el archivo supabase/045_cuentas_cartera.sql para marcar las cuentas con cartera.') : e; }
    if (nueva) { for (let p = padreDe(row.codigo); p; p = padreDe(p)) pucAbiertas?.add(p); try { localStorage.setItem('agasoft-puc', JSON.stringify([...(pucAbiertas || [])])); } catch (_) {} }
    await cargarEmpresa(); toast('Cuenta guardada.'); if (opc.alGuardar) opc.alGuardar(); else route();
  });
  if (nueva) {
    const i = f.querySelector('[name=codigo]');
    i.oninput = () => {
      const cod = i.value.trim(), p = idxCuentas()[padreDe(cod)];
      $('ctaPadre').textContent = /^(\d{2}|\d{4}|\d{6}|\d{8})$/.test(cod) ? (p ? `${nivelDe(cod)} dentro de ${p.codigo} ${p.nombre}.${cod.length === 8 ? ' Recibe movimientos.' : ' Para registrar movimientos crea luego una auxiliar de 8 dígitos.'}` : `No existe la cuenta ${padreDe(cod)}.`) : 'Grupo de 2 dígitos, cuenta de 4, subcuenta de 6 o auxiliar de 8.';
      if (p) f.querySelector('[name=naturaleza]').value = p.naturaleza;
      if (p) f.querySelector('[name=cartera]').checked = manejaCartera(cod, idxCuentas());
    };
    if (padre) { i.focus(); i.setSelectionRange(padre.length, padre.length); }
  }
}

let balOpc = { nivel: '4', tercero: '', detalle: '' };
function vBalance(m) {
  const terceros = [...S.d.terceros].sort((a, b) => a.nombre.localeCompare(b.nombre));
  m.innerHTML = `<header class="vhead"><h2>Balance de prueba</h2><div class="row noprint"><button id="csv" class="ghost">Descargar CSV</button><button id="xls">Descargar Excel</button><button class="primary" id="pdf">Imprimir o PDF</button></div></header>
    ${filtroFechas('fb', true, () => pintar())}
    <div class="row filters"><div><label for="niv">Nivel</label><select id="niv">${opts([['1', 'Clase'], ['2', 'Grupo'], ['4', 'Cuenta'], ['6', 'Subcuenta'], ['8', 'Auxiliar']], balOpc.nivel)}</select></div>
      <div class="grow"><label for="bter">Tercero</label><select id="bter"><option value="">Todos los terceros</option>${terceros.map(t => `<option value="${t.id}" ${t.id === balOpc.tercero ? 'selected' : ''}>${esc(t.nombre)}</option>`).join('')}</select></div>
      <div><label for="bdet">Detallar por tercero</label><select id="bdet">${opts([['', 'No'], ['si', 'Sí, en las cuentas auxiliares']], balOpc.detalle ? 'si' : '')}</select></div></div>
    ${filtroCC()}<section class="panel" id="out"></section>`;
  let b, ms;
  const nomT = id => id ? (terc(id)?.nombre || 'Tercero borrado') : 'Sin tercero';
  // Terceros solo debajo de las cuentas del último nivel (auxiliares de 8 dígitos).
  const conDet = f => !!balOpc.detalle && f.codigo.length === 8;
  const detalle = f => saldosPorTercero(ms, S.d.cuentas, f.codigo, F.desde, F.hasta).sort((a, c) => nomT(a.tercero_id).localeCompare(nomT(c.tercero_id)));
  const pintar = () => {
    ms = movs().filter(x => (!balOpc.tercero || x.tercero_id === balOpc.tercero) && pasaCC(x));
    b = balancePrueba(ms, S.d.cuentas, F.desde, F.hasta);
    const n = Number(balOpc.nivel);
    const l = b.filas.filter(f => f.codigo.length <= n);
    const sub = (ccFiltroTxt() ? `${esc(ccFiltroTxt())}<br>` : '') + (balOpc.tercero ? `${esc(nomT(balOpc.tercero))}<br><small>${fFecha(F.desde)} a ${fFecha(F.hasta)}</small>` : `${fFecha(F.desde)} a ${fFecha(F.hasta)}`);
    $('out').innerHTML = cabInforme(balOpc.tercero ? 'Balance de prueba por tercero' : 'Balance de prueba', sub) + (l.length ? `<div class="tbl-wrap"><table class="tbl bal"><thead><tr><th>Código</th><th>Cuenta</th><th class="r">Saldo anterior</th><th class="r">Débitos</th><th class="r">Créditos</th><th class="r">Saldo final</th></tr></thead><tbody>
      ${l.map(f => `<tr class="lv${f.codigo.length} click" data-go="#/auxiliar?cuenta=${f.codigo}"><td class="mono">${f.codigo}</td><td>${esc(f.nombre)}</td><td class="r mono">${valor(f.inicial)}</td><td class="r mono">${valor(f.debito)}</td><td class="r mono">${valor(f.credito)}</td><td class="r mono">${valor(f.final)}</td></tr>
        ${conDet(f) ? detalle(f).map(x => `<tr class="ter"><td></td><td>${esc(nomT(x.tercero_id))}</td><td class="r mono">${valor(x.inicial)}</td><td class="r mono">${valor(x.debito)}</td><td class="r mono">${valor(x.credito)}</td><td class="r mono">${valor(x.final)}</td></tr>`).join('') : ''}`).join('')}
      <tr class="strong"><td colspan="3">Sumas iguales</td><td class="r mono">${money(b.debitos)}</td><td class="r mono">${money(b.creditos)}</td><td></td></tr></tbody></table></div>
      ${!balOpc.tercero && !ccFiltroTxt() && Math.abs(b.debitos - b.creditos) > 0.009 ? '<p class="err">Los débitos y créditos no cuadran. Revisa las cuentas de la contabilización.</p>' : ''}<p class="hint">Saldos según la naturaleza de cada cuenta. Toca una fila para ver su libro auxiliar.${balOpc.tercero ? ' Al filtrar por un tercero, las sumas no tienen que ser iguales.' : ''}</p>` : vacio('No hay movimientos en este periodo con ese filtro.', 'informe'));
  };
  $('niv').onchange = () => { balOpc.nivel = $('niv').value; pintar(); };
  $('bter').onchange = () => { balOpc.tercero = $('bter').value; pintar(); };
  // Para ver los terceros hay que llegar al nivel auxiliar.
  sinModulo('bdet', 'informes', () => { balOpc.detalle = ''; });
  $('bdet').onchange = () => { balOpc.detalle = $('bdet').value; if (balOpc.detalle) { balOpc.nivel = '8'; $('niv').value = '8'; } pintar(); };
  ligarCC(pintar); exportarEF(balOpc.tercero ? 'Balance de prueba por tercero' : 'Balance de prueba', 'balance-prueba', pintar);
  $('csv').onclick = () => {
    if (!b) pintar();
    const n = Number(balOpc.nivel), filas = [['Código', 'Cuenta', 'Tercero', 'Identificación', 'Saldo anterior', 'Débitos', 'Créditos', 'Saldo final']];
    const v = x => String(x).replace('.', ',');
    for (const f of b.filas.filter(f => f.codigo.length <= n)) {
      filas.push([f.codigo, f.nombre, balOpc.tercero ? nomT(balOpc.tercero) : '', balOpc.tercero ? terc(balOpc.tercero)?.numero || '' : '', v(f.inicial), v(f.debito), v(f.credito), v(f.final)]);
      if (conDet(f)) for (const x of detalle(f)) filas.push([f.codigo, f.nombre, nomT(x.tercero_id), terc(x.tercero_id)?.numero || '', v(x.inicial), v(x.debito), v(x.credito), v(x.final)]);
    }
    descargar(`balance${balOpc.detalle || balOpc.tercero ? '-terceros' : ''}-${emp().nit}-${F.hasta}.csv`, '﻿' + filas.map(r => r.map(x => `"${String(x ?? '').replace(/"/g, '""')}"`).join(';')).join('\r\n'));
  };
  alGenerar(pintar);
}

function vAuxiliar(m, q) {
  // Rango de cuentas: desde la 1 hasta la 2, o desde la 1 hasta la 1 para una sola.
  let desdeC = q.get('cuenta') || param().clientes, hastaC = q.get('hasta') || desdeC, tercero = '';
  const conMov = [...new Set(movs().map(x => x.cuenta))].sort();
  const lista = `<datalist id="ctasAuxL">${[...S.d.cuentas].sort((a, b) => a.codigo.localeCompare(b.codigo)).map(c => `<option value="${c.codigo} ${esc(c.nombre)}${conMov.some(x => x.startsWith(c.codigo)) ? '' : ' (sin movimientos)'}"></option>`).join('')}</datalist>`;
  const caja = (id, lab, v) => `<div class="grow"><label for="${id}">${lab}</label><input id="${id}" list="ctasAuxL" class="mono" style="width:100%;max-width:100%" value="${esc(v)}" autocomplete="off" placeholder="Código o nombre de la cuenta"><p class="hint" id="${id}Nom">${esc(nomCta(v))}</p></div>`;
  m.innerHTML = `<header class="vhead"><h2>Libro auxiliar</h2></header>
    <div class="row filters">${caja('cta', 'Desde la cuenta', desdeC)}${caja('cta2', 'Hasta la cuenta', hastaC)}
      <div class="grow"><label for="ter">Tercero</label><select id="ter"><option value="">Todos</option>${[...S.d.terceros].sort((a, b) => a.nombre.localeCompare(b.nombre)).map(t => `<option value="${t.id}">${esc(t.nombre)}</option>`).join('')}</select></div></div>
    ${lista}<p class="hint">Escribe el código de cualquier nivel (por ejemplo 1105 o 11050501) o parte del nombre. Para una sola cuenta pon la misma en los dos campos; desde 1 hasta 1 es toda la clase 1.</p>
    ${filtroFechas('fa', true, () => pintar())}${filtroCC()}
    <section class="panel" id="out"></section>`;
  const rango = () => desdeC === hastaC ? `${esc(desdeC)} ${esc(nomCta(desdeC))}` : `Desde ${esc(desdeC)} ${esc(nomCta(desdeC))} hasta ${esc(hastaC)} ${esc(nomCta(hastaC))}`;
  const pintar = () => {
    const r = auxiliarRango(movs().filter(pasaCC), S.d.cuentas, desdeC, hastaC, F.desde, F.hasta, tercero);
    $('out').innerHTML = cabInforme('Libro auxiliar', `${rango()}<br>${ccFiltroTxt() ? esc(ccFiltroTxt()) + '<br>' : ''}<small>${fFecha(F.desde)} a ${fFecha(F.hasta)}</small>`) + `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Fecha</th><th>Documento</th><th>Tercero</th><th>Detalle</th><th class="r">Débito</th><th class="r">Crédito</th><th class="r">Saldo</th></tr></thead><tbody>
      ${r.secciones.map(a => `<tr class="strong"><td colspan="7"><span class="mono">${a.cuenta}</span> ${esc(nomCta(a.cuenta))}</td></tr>
      <tr class="muted"><td colspan="6">Saldo anterior</td><td class="r mono">${money(a.inicial)}</td></tr>
      ${a.filas.map(x => `<tr><td class="nowrap">${fFecha(x.fecha)}</td><td>${linkDoc(x)}</td><td>${esc(x.tercero_id ? terc(x.tercero_id)?.nombre : '')}</td><td>${esc(x.detalle)}${ccTxt(x) ? `<br><small class="muted">${esc(ccTxt(x))}</small>` : ''}</td><td class="r mono">${valor(x.debito)}</td><td class="r mono">${valor(x.credito)}</td><td class="r mono">${money(x.saldo)}</td></tr>`).join('')}
      <tr><td colspan="4" class="muted">Total ${a.cuenta}</td><td class="r mono">${money(a.debitos)}</td><td class="r mono">${money(a.creditos)}</td><td class="r mono">${money(a.final)}</td></tr>`).join('') || '<tr><td colspan="7" class="muted">Sin movimientos en el periodo.</td></tr>'}
      ${r.secciones.length > 1 ? `<tr class="strong"><td colspan="4">Totales del rango</td><td class="r mono">${money(r.debitos)}</td><td class="r mono">${money(r.creditos)}</td><td></td></tr>` : ''}</tbody></table></div>`;
  };
  const leer = id => {
    const v = $(id).value.trim().split(' ')[0];
    if (!v) return null;
    if (!S.d.cuentas.some(c => c.codigo === v)) { $(id + 'Nom').textContent = `La cuenta ${v} no existe en el plan de cuentas.`; return null; }
    $(id).value = v; $(id + 'Nom').textContent = nomCta(v); return v;
  };
  const ir = id => {
    const v = leer(id); if (!v) return;
    if (id === 'cta') { const igual = desdeC === hastaC; desdeC = v; if (igual) { hastaC = v; $('cta2').value = v; $('cta2Nom').textContent = nomCta(v); } } else hastaC = v;
    history.replaceState(null, '', `#/auxiliar?cuenta=${desdeC}${hastaC !== desdeC ? '&hasta=' + hastaC : ''}`); pintar();
  };
  for (const id of ['cta', 'cta2']) { $(id).onchange = () => ir(id); $(id).onkeydown = ev => { if (ev.key === 'Enter') { ev.preventDefault(); ir(id); } }; }
  $('ter').onchange = () => { tercero = $('ter').value; pintar(); };
  ligarCC(pintar);
  alGenerar(pintar);
}

const linkDocTxt = g => { const h = g.origen === 'nomina' ? `#/nominadoc/${g.doc_id}` : g.origen === 'compra' ? `#/compra/${g.doc_id}` : g.origen === 'comp' ? `#/comp/${g.doc_id}` : TIPOS[g.tipo] ? `#/doc/${g.doc_id}` : ''; return h ? `<a class="mono" href="${h}">${esc(g.documento)}</a>` : `<span class="mono">${esc(g.documento)}</span>`; };
// Excel en todos los planes: es la copia de la contabilidad que el dueño puede abrir sin AGAsoft.
function descargarXlsx(nombre, hojas) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([xlsx(hojas)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })); a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
// Exportar un estado financiero tal como se ve en pantalla (#out): a Excel y a PDF (con la impresión del navegador).
// Lo que está desplegado (rubros abiertos, terceros, nivel escogido) es lo que sale en el archivo.
const BOTONES_EF = '<div class="row noprint"><button id="xls">Descargar Excel</button><button class="primary" id="pdf">Imprimir o PDF</button></div>';
// Texto de una cifra en pantalla ($ 1.234,56 o -$ 1,234.56) → número; null si no es una cifra.
function numPantalla(t) {
  const f = fmtEmp(); let s = String(t || '').replace(/[$\s\u00a0]/g, '');
  if (!/^-?\d[\d.,]*$/.test(s)) return null;
  s = s.split(f.miles).join(''); if (f.miles === '.') s = s.replace(',', '.');
  const n = Number(s); return Number.isFinite(n) ? n : null;
}
const txtLineas = el => { if (!el) return []; const c = el.cloneNode(true); c.querySelectorAll('br').forEach(b => b.replaceWith('\n')); return c.textContent.split('\n').map(x => x.replace(/\s+/g, ' ').trim()).filter(Boolean); };
const txt1 = el => (el?.textContent || '').replace(/\s+/g, ' ').trim();
// Filas de Excel a partir del informe pintado: encabezado (empresa, NIT, título, periodo) y luego rubros, cuentas y tablas.
function filasInforme(out) {
  const filas = [], negritas = [];
  const add = (f, neg) => { if (neg) negritas.push(filas.length); filas.push(f); };
  const cab = out.querySelector('.inf-head');
  if (cab) { add([txt1(cab.querySelector('h2'))], true); add([txt1(cab.querySelector('p'))]); add([txt1(cab.querySelector('.rep-num span'))], true); txtLineas(cab.querySelector('.inf-per')).forEach(x => add([x])); add([]); }
  let anchos = [14, 60, 20];
  const valorDe = el => { const v = numPantalla(txt1(el)); return v ?? txt1(el); };
  // Una línea de rubro o total: [código, concepto, valor].
  const linea = (el, neg, sangria = '') => { const sp = [...el.children].filter(x => x.tagName === 'SPAN'); add(['', sangria + txt1(sp[0]), valorDe(sp[sp.length - 1])], neg); };
  const cuenta = el => {
    const sp = [...el.children].filter(x => x.tagName === 'SPAN'), cod = sp[0]?.querySelector('.mono');
    const nombre = cod ? txt1(sp[0]).slice(txt1(cod).length).trim() : txt1(sp[0]);
    if (el.classList.contains('ter')) add(['', '      ' + nombre, valorDe(sp[sp.length - 1])]);
    else add([cod ? txt1(cod) : '', (cod && cod.textContent.length > 4 ? '   ' : '') + nombre, valorDe(sp[sp.length - 1])], el.classList.contains('n2'));
  };
  const tabla = t => {
    const rows = [...t.querySelectorAll('tr')];
    for (const tr of rows) {
      const cs = [...tr.children]; const f = [];
      cs.forEach(c => { f.push(c.classList.contains('r') ? valorDe(c) : txt1(c)); for (let i = 1; i < (+c.getAttribute('colspan') || 1); i++) f.push(''); });
      add(f, tr.parentElement.tagName === 'THEAD' || tr.classList.contains('strong') || tr.classList.contains('erc-tit') || /\b(tot|sub)\b/.test(tr.className));
    }
    const n = Math.max(...rows.map(r => [...r.children].reduce((s, c) => s + (+c.getAttribute('colspan') || 1), 0)));
    anchos = Array.from({ length: n }, (_, i) => i === 0 ? 45 : Math.min(40, Math.max(14, ...rows.map(r => txt1(r.children[i]).length + 2))));
  };
  const recorrer = el => {
    for (const x of el.children) {
      if (x.classList.contains('inf-head') || x.classList.contains('noprint') || x.classList.contains('no-print') || x.classList.contains('hint') || x.tagName === 'BUTTON') continue;
      if (x.classList.contains('ef-ayuda')) continue;
      if (x.tagName === 'H3' || x.tagName === 'H4') add(['', txt1(x)], true);
      else if (x.tagName === 'DETAILS') { linea(x.querySelector('summary'), false); if (x.open) [...x.children].filter(c => c.classList.contains('inf-c')).forEach(cuenta); }
      else if (x.classList.contains('inf-l')) linea(x, /\b(tot|sub|head)\b/.test(x.className));
      else if (x.classList.contains('inf-c')) cuenta(x);
      else if (x.tagName === 'TABLE') tabla(x);
      else if (x.tagName === 'P') { if (x.classList.contains('rep-small')) { const c = x.cloneNode(true); c.querySelectorAll('.ef-ayuda').forEach(e => e.remove()); add([txt1(c)]); } else if (/okmsg|err/.test(x.className)) { add([]); add([txt1(x)]); } }
      else recorrer(x);
    }
  };
  recorrer(out);
  return { filas, negritas, anchos };
}
// Conecta los botones Excel y PDF. Si el informe aún no se ha generado, lo genera primero.
function exportarEF(titulo, archivo, pintar, periodo = () => `${F.desde ? F.desde + '-a-' : ''}${F.hasta}`) {
  const listo = () => { const o = $('out'); if (!o.querySelector('.inf-head')) pintar(); return o; };
  $('xls').onclick = () => {
    if (!tieneModulo(S.plan, 'avanzados')) return fail(new Error('Exportar informes a Excel está incluido en el plan Empresa. Mira Mi plan.'));
    const { filas, negritas, anchos } = filasInforme(listo());
    descargarXlsx(`${archivo}-${emp().nit || ''}-${periodo()}.xlsx`, [{ nombre: titulo.slice(0, 31), filas, negritas, anchos, encabezado: false }]);
  };
  // En el PDF van las cifras, sin ayudas de pantalla; las tablas con muchas columnas salen en hoja horizontal.
  $('pdf').onclick = () => {
    const c = listo().cloneNode(true); c.querySelectorAll('.ef-ayuda, .hint, .no-print, .noprint, button').forEach(e => e.remove());
    const ancho = [...c.querySelectorAll('table')].some(t => (t.rows[0]?.cells.length || 0) > 5);
    botonImprimir(titulo, () => ancho ? `<div class="ef-ancho">${c.innerHTML}</div>` : c.innerHTML);
  };
}
function vAuxGeneral(m) {
  let tercero = '', limite = 200;
  m.innerHTML = `<header class="vhead"><h2>Auxiliar general detallado</h2><div class="row"><button id="xls">Descargar Excel</button><button class="ghost" id="auxImp">Imprimir</button></div></header>
    <div class="row filters"><div class="grow"><label for="ter">Tercero</label><select id="ter"><option value="">Todos</option>${[...S.d.terceros].sort((a, b) => a.nombre.localeCompare(b.nombre)).map(t => `<option value="${t.id}">${esc(t.nombre)}</option>`).join('')}</select></div></div>
    ${filtroFechas('fag', true, () => { limite = 200; pintar(); })}${filtroCC()}
    <p class="hint">Todos los movimientos de todas las cuentas en orden de fecha del documento, con las partidas de cada comprobante juntas.</p>
    <section class="panel" id="out"></section>`;
  const calc = () => auxiliarGeneral(movs().filter(pasaCC), F.desde, F.hasta, { tercero });
  const pintar = () => {
    const r = calc(), gs = r.grupos.slice(0, limite);
    $('out').innerHTML = cabInforme('Auxiliar contable general detallado', `${ccFiltroTxt() ? esc(ccFiltroTxt()) + '<br>' : ''}${tercero ? esc(terc(tercero)?.nombre || '') + '<br>' : ''}<small>${fFecha(F.desde)} a ${fFecha(F.hasta)} · ${r.grupos.length} comprobantes · ${r.partidas} partidas</small>`) + `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Fecha</th><th>Documento</th><th>Cuenta</th><th>Nombre de la cuenta</th><th>Tercero</th><th>Detalle</th><th class="r">Débito</th><th class="r">Crédito</th></tr></thead><tbody>
      ${gs.map(g => g.filas.map((x, i) => `<tr${i === 0 ? ' class="grp-ini"' : ''}><td class="nowrap">${i === 0 ? fFecha(g.fecha) : ''}</td><td class="nowrap">${i === 0 ? linkDocTxt(g) : ''}</td><td class="mono"><a href="#/auxiliar?cuenta=${x.cuenta}">${x.cuenta}</a></td><td>${esc(nomCta(x.cuenta))}</td><td>${esc(x.tercero_id ? terc(x.tercero_id)?.nombre || '' : '')}</td><td>${esc(x.detalle || '')}${ccTxt(x) ? `<br><small class="muted">${esc(ccTxt(x))}</small>` : ''}</td><td class="r mono">${valor(x.debito)}</td><td class="r mono">${valor(x.credito)}</td></tr>`).join('')
        + `<tr class="muted"><td colspan="6" class="r"><small>Total ${esc(g.documento)}</small></td><td class="r mono"><small>${money(g.debito)}</small></td><td class="r mono"><small>${money(g.credito)}</small></td></tr>`).join('') || '<tr><td colspan="8" class="muted">Sin movimientos en el periodo.</td></tr>'}
      ${r.grupos.length ? `<tr class="strong"><td colspan="6">Sumas iguales${r.grupos.length > limite ? ' (de todo el periodo)' : ''}</td><td class="r mono">${money(r.debito)}</td><td class="r mono">${money(r.credito)}</td></tr>` : ''}</tbody></table></div>
      ${r.grupos.length > limite ? `<p class="center no-print"><button class="ghost" id="mas">Ver más (${r.grupos.length - limite} comprobantes más)</button></p><p class="hint">El Excel trae todo el periodo.</p>` : ''}`;
    if ($('mas')) $('mas').onclick = () => { limite += 500; pintar(); };
  };
  $('ter').onchange = () => { tercero = $('ter').value; limite = 200; pintar(); };
  $('auxImp').onclick = () => { if (!$('out').querySelector('.inf-head')) pintar(); botonImprimir('Auxiliar general detallado', () => $('out').innerHTML); };
  $('xls').onclick = () => {
    const r = calc(), e = emp();
    descargarXlsx(`auxiliar-general-${e.nit || ''}-${F.desde || 'inicio'}-a-${F.hasta}.xlsx`, hojasAuxiliarGeneral(r, { empresa: e, desde: F.desde, hasta: F.hasta, nomCta, tercero: terc, generado: new Date().toLocaleString('es-CO') }));
  };
  ligarCC(pintar);
  alGenerar(pintar);
}

// Nivel de detalle de los estados financieros: solo rubros NIIF (desplegables) o cuentas del PUC hasta el nivel escogido.
let infOpc = { nivel: '0', tercero: '', detalle: '' };
// Movimientos y periodo del informe que se está pintando (para el detalle por tercero).
let infCtx = { ms: [], desde: null, hasta: '' };
const NIVELES_INF = [['0', 'Rubros NIIF'], ['2', 'Grupo'], ['4', 'Cuenta'], ['6', 'Subcuenta'], ['8', 'Auxiliar']];
function selNivelInf() {
  const ts = [...S.d.terceros].sort((a, b) => a.nombre.localeCompare(b.nombre));
  return `<div class="row filters"><div><label for="ninf">Nivel</label><select id="ninf">${opts(NIVELES_INF, infOpc.nivel)}</select></div>
    <div class="grow"><label for="iter">Tercero</label><select id="iter"><option value="">Todos los terceros</option>${ts.map(t => `<option value="${t.id}" ${t.id === infOpc.tercero ? 'selected' : ''}>${esc(t.nombre)}</option>`).join('')}</select></div>
    <div><label for="idet">Detallar por tercero</label><select id="idet">${opts([['', 'No'], ['si', 'Sí, en las cuentas auxiliares']], infOpc.detalle ? 'si' : '')}</select></div></div>`;
}
// Conecta los filtros del informe (nivel, tercero y detalle por tercero).
function filtrosInf(pintar) {
  $('ninf').onchange = () => { infOpc.nivel = $('ninf').value; pintar(); };
  $('iter').onchange = () => { infOpc.tercero = $('iter').value; pintar(); };
  // Los terceros van en el último nivel: en rubros NIIF se ven al abrir el rubro; en niveles del PUC se pasa a auxiliar.
  sinModulo('idet', 'informes', () => { infOpc.detalle = ''; });
  $('idet').onchange = () => { infOpc.detalle = $('idet').value; if (infOpc.detalle && infOpc.nivel !== '0') { infOpc.nivel = '8'; $('ninf').value = '8'; } pintar(); };
}
const movsInf = (desde, hasta) => { const ms = movs().filter(x => (!infOpc.tercero || x.tercero_id === infOpc.tercero) && pasaCC(x)); infCtx = { ms, desde, hasta }; return ms; };
// Filtro de centros de costo de los informes (uno por nivel habilitado). '__sin' = solo lo que no tiene centro en ese nivel.
// Es un filtro de la misma contabilidad: con todos los centros (y "Sin centro") la suma es igual al informe sin filtro.
const ccFil = { cc1: '', cc2: '', cc3: '' };
const pasaCC = x => !ccCfg().activo || [1, 2, 3].every(n => { const v = ccFil['cc' + n]; return !v || (v === '__sin' ? !x['cc' + n] : x['cc' + n] === v); });
const ccFiltroTxt = () => !ccCfg().activo ? '' : nivelesActivos(ccCfg()).filter(n => ccFil['cc' + n.nivel]).map(n => `${n.nombre}: ${ccFil['cc' + n.nivel] === '__sin' ? 'sin centro' : centros().find(c => c.id === ccFil['cc' + n.nivel])?.nombre || ''}`).join(' · ');
function filtroCC(sinNivel = 0) {
  const cfg = ccCfg(); if (!cfg.activo) return '';
  const nv = nivelesActivos(cfg).filter(n => n.nivel !== sinNivel);
  if (sinNivel) ccFil['cc' + sinNivel] = '';
  if (!nv.length) return '';
  return `<div class="row filters" id="ccFil">${nv.map(n => `<div><label for="ccf${n.nivel}">${esc(n.nombre)}</label><select id="ccf${n.nivel}" data-ccf="${n.nivel}"><option value="">Todos</option><option value="__sin" ${ccFil['cc' + n.nivel] === '__sin' ? 'selected' : ''}>Sin centro</option>${centrosDe(centros(), n.nivel, true).map(c => `<option value="${c.id}" ${c.id === ccFil['cc' + n.nivel] ? 'selected' : ''}>${esc(c.codigo)} · ${esc(c.nombre)}</option>`).join('')}</select></div>`).join('')}</div>`;
}
const ligarCC = pintar => document.querySelectorAll('[data-ccf]').forEach(sl => sl.onchange = () => { ccFil['cc' + sl.dataset.ccf] = sl.value; pintar(); });
// Filas de terceros debajo de una cuenta, con el mismo signo del rubro.
function tercerosInf(codigo, signo, nivelFila) {
  if (!infOpc.detalle || nivelFila !== 8) return '';
  const acc = {};
  for (const m of infCtx.ms) if (m.cuenta.startsWith(codigo) && m.fecha <= infCtx.hasta && (!infCtx.desde || m.fecha >= infCtx.desde)) { const k = m.tercero_id || ''; acc[k] = r2((acc[k] || 0) + signo * (m.debito - m.credito)); }
  const nom = id => id ? (terc(id)?.nombre || 'Tercero borrado') : 'Sin tercero';
  return Object.entries(acc).filter(([, v]) => v).sort(([a], [b]) => nom(a).localeCompare(nom(b)))
    .map(([id, v]) => `<div class="inf-c ter n${nivelFila}"><span>${esc(nom(id))}</span><span class="mono">${money(v)}</span></div>`).join('');
}
// Suma las cuentas auxiliares de un rubro en cada nivel del PUC hasta n dígitos (grupo, cuenta, subcuenta, auxiliar).
function cuentasPorNivel(cuentas, n) {
  const idx = idxCuentas(), acc = {};
  for (const c of cuentas) for (const l of [2, 4, 6, 8]) if (l <= n && c.codigo.length >= l) { const k = c.codigo.slice(0, l); acc[k] = r2((acc[k] || 0) + c.valor); }
  return Object.entries(acc).filter(([, v]) => v).sort(([a], [b]) => a.localeCompare(b)).map(([codigo, valor]) => ({ codigo, valor, nombre: idx[codigo]?.nombre || '' }));
}
function lineaInforme(x) {
  const n = Number(infOpc.nivel);
  if (n && x.cuentas?.length) return `<div class="inf-l plain head"><span>${esc(x.nombre)}</span><span class="mono">${money(x.valor)}</span></div>
    ${cuentasPorNivel(x.cuentas, n).map(c => `<a class="inf-c n${c.codigo.length}" href="#/auxiliar?cuenta=${c.codigo}"><span><span class="mono">${c.codigo}</span> ${esc(c.nombre)}</span><span class="mono">${money(c.valor)}</span></a>${tercerosInf(c.codigo, x.signo, c.codigo.length)}`).join('')}`;
  return x.cuentas?.length ? `<details class="inf-l" ${infOpc.detalle ? 'open' : ''}><summary><span>${esc(x.nombre)}</span><span class="mono">${money(x.valor)}</span></summary>
    ${x.cuentas.map(c => `<a class="inf-c" href="#/auxiliar?cuenta=${c.codigo}"><span><span class="mono">${c.codigo}</span> ${esc(c.nombre)}</span><span class="mono">${money(c.valor)}</span></a>${tercerosInf(c.codigo, x.signo, 8)}`).join('')}</details>`
    : `<div class="inf-l plain"><span>${esc(x.nombre)}</span><span class="mono">${money(x.valor)}</span></div>`;
}
function vEsf(m) {
  m.innerHTML = `<header class="vhead"><h2>Estado de situación financiera</h2>${BOTONES_EF}</header>${filtroFechas('fe', false, () => pintar())}${selNivelInf()}${filtroCC()}<section class="panel" id="out"></section>`;
  const pintar = () => {
    const e = situacionFinanciera(movsInf(null, F.hasta), S.d.cuentas, F.hasta);
    $('out').innerHTML = cabInforme('Estado de situación financiera', `${infOpc.tercero ? esc(terc(infOpc.tercero)?.nombre || '') + '<br>' : ''}${ccFiltroTxt() ? esc(ccFiltroTxt()) + '<br>' : ''}A ${fFecha(F.hasta)}`) + `<p class="rep-small">Bajo NIIF para Pymes (Decreto 2420 de 2015, Grupo 2). Cifras en pesos colombianos. <span class="ef-ayuda">${infOpc.nivel === '0' ? 'Toca un rubro para ver las cuentas del PUC que lo forman.' : 'Cada rubro muestra sus cuentas del PUC hasta el nivel escogido. Toca una cuenta para ver su libro auxiliar.'}</span></p>
      <div class="inf">${e.grupos.map(g => `<section class="inf-g"><h3>${g.titulo}</h3>${g.secciones.map(sx => sx.lineas.length ? `${sx.titulo ? `<h4>${sx.titulo}</h4>` : ''}${sx.lineas.map(lineaInforme).join('')}<div class="inf-l sub"><span>Total ${(sx.titulo || g.titulo).toLowerCase()}</span><span class="mono">${money(sx.lineas.reduce((s, x) => s + x.valor, 0))}</span></div>` : '').join('') || '<p class="muted">Sin saldos.</p>'}
        <div class="inf-l tot"><span>Total ${g.titulo.toLowerCase()}</span><span class="mono">${money(g.total)}</span></div></section>`).join('')}
        <div class="inf-l tot big"><span>Total pasivo y patrimonio</span><span class="mono">${money(e.pasivo + e.patrimonio)}</span></div></div>
      ${e.cuadra ? '<p class="okmsg">El activo es igual al pasivo más el patrimonio.</p>' : `<p class="err">No cuadra: diferencia de ${money(e.activo - e.pasivo - e.patrimonio)}. Revisa la homologación de las cuentas.</p>`}
      <p class="hint">El resultado del ejercicio incluye los ingresos, costos y gastos que aún no se han cerrado contra la cuenta 36.</p>`;
  };
  filtrosInf(pintar); ligarCC(pintar); exportarEF('Estado de situación financiera', 'estado-situacion-financiera', pintar, () => F.hasta);
  alGenerar(pintar);
}
function vEr(m) {
  m.innerHTML = `<header class="vhead"><h2>Estado de resultados</h2>${BOTONES_EF}</header>${filtroFechas('fr', true, () => pintar())}${selNivelInf()}${filtroCC()}<section class="panel" id="out"></section>`;
  const pintar = () => {
    // El cierre contable no se muestra en el estado de resultados (lo dejaría en cero).
    const r = estadoResultados(movsInf(F.desde, F.hasta).filter(x => x.tipo !== 'CI'), S.d.cuentas, F.desde, F.hasta);
    $('out').innerHTML = cabInforme('Estado de resultados', `${infOpc.tercero ? esc(terc(infOpc.tercero)?.nombre || '') + '<br>' : ''}${ccFiltroTxt() ? esc(ccFiltroTxt()) + '<br>' : ''}Del ${fFecha(F.desde)} al ${fFecha(F.hasta)}`) + `<p class="rep-small">Bajo NIIF para Pymes, gastos clasificados por función. Cifras en pesos colombianos.</p>
      <div class="inf">${r.secciones.map(sx => sx.total ? `<div class="inf-l tot ${sx.final ? 'big' : ''}"><span>${sx.total}</span><span class="mono">${money(sx.valor)}</span></div>`
        : sx.lineas.length ? `<h4>${sx.titulo}${sx.resta ? ' <span class="muted">(menos)</span>' : ''}</h4>${sx.lineas.map(lineaInforme).join('')}` : '').join('')}</div>`;
  };
  filtrosInf(pintar); ligarCC(pintar); exportarEF('Estado de resultados', 'estado-resultados', pintar);
  alGenerar(pintar);
}

/* ---------- Informes de impuestos ---------- */
// Período escogido (año, tipo y número). Se recuerda en el navegador.
const PER = (() => { const h = hoy(); let tipo = 'bimestral'; try { tipo = localStorage.getItem('agasoft-periodo-iva') || tipo; } catch (_) {} if (!PERIODOS_IVA[tipo]) tipo = 'bimestral'; return { anio: +h.slice(0, 4), tipo, n: periodoDe(h, tipo), mes: +h.slice(5, 7) }; })();
const NOM_PER = { bimestral: ['Ene-Feb', 'Mar-Abr', 'May-Jun', 'Jul-Ago', 'Sep-Oct', 'Nov-Dic'], cuatrimestral: ['Ene-Abr', 'May-Ago', 'Sep-Dic'] };
function selPeriodo(id, tipos, onChange) {
  const anios = [...new Set([PER.anio, +hoy().slice(0, 4), +hoy().slice(0, 4) - 1, +hoy().slice(0, 4) - 2])].sort((a, b) => b - a);
  const mensual = tipos.length === 1 && tipos[0] === 'mensual';
  setTimeout(() => {
    const box = $(id); if (!box) return;
    box.querySelectorAll('select').forEach(sl => sl.onchange = () => {
      const k = sl.name; PER[k] = +sl.value || sl.value;
      if (k === 'tipo') { PER.n = 1; try { localStorage.setItem('agasoft-periodo-iva', PER.tipo); } catch (_) {} box.outerHTML = selPeriodo(id, tipos, onChange); }
      onChange();
    });
  });
  return `<div class="row filters noprint" id="${id}"><div><label for="${id}a">Año</label><select id="${id}a" name="anio">${anios.map(a => `<option ${a === PER.anio ? 'selected' : ''}>${a}</option>`).join('')}</select></div>
    ${mensual ? `<div><label for="${id}m">Mes</label><select id="${id}m" name="mes">${MESES_C.map((x, i) => `<option value="${i + 1}" ${i + 1 === PER.mes ? 'selected' : ''}>${x}</option>`).join('')}</select></div>`
    : `<div><label for="${id}t">Periodicidad</label><select id="${id}t" name="tipo">${opts([['bimestral', 'Bimestral'], ['cuatrimestral', 'Cuatrimestral']], PER.tipo)}</select></div>
      <div><label for="${id}n">Período</label><select id="${id}n" name="n">${NOM_PER[PER.tipo].map((x, i) => `<option value="${i + 1}" ${i + 1 === PER.n ? 'selected' : ''}>${i + 1} · ${x}</option>`).join('')}</select></div>`}</div>`;
}
const rangoPer = mensual => mensual ? periodo(PER.anio, 'mensual', PER.mes) : periodo(PER.anio, PER.tipo, PER.n);
const pct = v => `${String(v).replace('.', ',')} %`;
const botonImprimir = (titulo, html) => { $('print').innerHTML = html(); const t = document.title; document.title = `${titulo} - ${emp().nombre}`; window.print(); document.title = t; };

// Anexo de un informe de impuestos: lo que soporta cada cifra, documento por documento (auxiliar de impuestos).
// grupos = [{ titulo, filas }]; cada fila: { fecha, doc|compra|mov, tercero_id, concepto?, base, tarifa, valor, milaje? }
const refAnexo = f => f.doc ? { txt: nomDoc(f.doc), href: '#/doc/' + f.doc.id } : f.compra ? { txt: `${TIPOS_COMPRA[f.compra.tipo].corto} ${f.compra.num_proveedor || f.compra.numero}`, href: '#/compra/' + f.compra.id }
  : { txt: f.mov?.ref || '', href: f.mov?.origen === 'nomina' ? '#/nominadoc/' + f.mov.doc_id : f.mov?.origen === 'comp' ? '#/comp/' + f.mov.doc_id : '' };
const tasa = (v, milaje) => v == null ? '' : milaje ? `${String(v).replace('.', ',')} ‰` : pct(v);
function htmlAnexo(titulo, sub, grupos) {
  const fila = f => { const r = refAnexo(f), t = terc(f.tercero_id);
    return `<tr><td class="nowrap">${fFecha(f.fecha)}</td><td class="mono nowrap">${r.href ? `<a href="${r.href}">${esc(r.txt)}</a>` : esc(r.txt)}</td><td class="mono nowrap">${esc(t ? docId(t) : '')}</td><td>${esc(t?.nombre || '')}${f.concepto ? `<br><small class="hint">${esc(f.concepto)}</small>` : ''}</td>
      <td class="r mono">${f.base == null ? '' : money(f.base)}</td><td class="r mono nowrap">${tasa(f.tarifa, f.milaje)}</td><td class="r mono">${money(f.valor)}</td></tr>`; };
  return cabInforme(titulo, sub) + (grupos.some(g => g.filas.length) ? grupos.filter(g => g.filas.length).map(g => `<h4>${esc(g.titulo)}</h4><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Fecha</th><th>Documento</th><th>NIT o cédula</th><th>Tercero</th><th class="r">Base</th><th class="r">${g.colTarifa || 'Tarifa'}</th><th class="r">${g.colValor || 'Valor'}</th></tr></thead><tbody>
    ${g.filas.map(fila).join('')}<tr class="strong"><td colspan="4">Total (${g.filas.length})</td><td class="r mono">${g.filas.every(f => f.base == null) ? '' : money(g.filas.reduce((s, f) => s + (f.base || 0), 0))}</td><td></td><td class="r mono">${money(g.filas.reduce((s, f) => s + f.valor, 0))}</td></tr></tbody></table></div>`).join('')
    : vacio('No hay documentos en el período.', 'informe'));
}
function csvAnexo(grupos) {
  const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`, n = v => v == null ? '' : String(v).replace('.', ',');
  const rows = [['Sección', 'Fecha', 'Documento', 'NIT o cédula', 'Tercero', 'Concepto', 'Base', 'Tarifa', 'Valor']];
  for (const g of grupos) for (const f of g.filas) { const t = terc(f.tercero_id); rows.push([g.titulo, f.fecha, refAnexo(f).txt, t ? docId(t).trim() : '', t?.nombre || '', f.concepto || '', n(f.base), n(f.tarifa), n(f.valor)]); }
  return '\ufeff' + rows.map(r => r.map(q).join(';')).join('\r\n');
}
// Botones del anexo: ver debajo del informe, imprimir y descargar.
function botonesAnexo(titulo, datos) {
  const box = $('anexo');
  $('verAnexo').onclick = () => { const { sub, grupos } = datos(); box.hidden = !box.hidden; if (!box.hidden) { box.innerHTML = `<div class="row end noprint"><button class="sm" id="axImp">Imprimir anexo</button><button class="sm" id="axCsv">Descargar CSV</button></div>${htmlAnexo('Anexo · ' + titulo, sub, grupos)}`;
    $('axImp').onclick = () => { const d = datos(); botonImprimir('Anexo ' + titulo, () => htmlAnexo('Anexo · ' + titulo, d.sub, d.grupos)); };
    $('axCsv').onclick = () => { const d = datos(); descargar(`anexo-${titulo.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${emp().nit}-${d.desde}.csv`, csvAnexo(d.grupos)); };
    box.scrollIntoView({ behavior: 'smooth', block: 'start' }); } };
}

function vIva(m) {
  m.innerHTML = `<header class="vhead noprint"><div><h2>IVA del período</h2><p class="sub">Lo que va en el formulario 300: IVA generado en ventas, IVA descontable en compras y el saldo a pagar o a favor.</p></div><div class="row"><button id="verAnexo">Ver anexo</button><button id="imp">Imprimir</button></div></header>
    ${selPeriodo('pIva', ['bimestral', 'cuatrimestral'], () => pintar())}<section class="panel" id="out"></section><section class="panel" id="anexo" hidden></section>`;
  const tabla = (filas, titulo) => `<h4>${titulo}</h4><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tarifa</th><th class="r">Base</th><th class="r">IVA</th></tr></thead><tbody>
    ${filas.map(x => `<tr><td>${x.tarifa ? pct(x.tarifa) : 'Excluidos, exentos o 0 %'}</td><td class="r mono">${money(x.base)}</td><td class="r mono">${money(x.iva)}</td></tr>`).join('') || '<tr><td colspan="3" class="muted">Sin movimientos en el período.</td></tr>'}
    ${filas.length ? `<tr class="strong"><td>Total</td><td class="r mono">${money(filas.reduce((s, x) => s + x.base, 0))}</td><td class="r mono">${money(filas.reduce((s, x) => s + x.iva, 0))}</td></tr>` : ''}</tbody></table></div>`;
  const html = () => {
    const { desde, hasta } = rangoPer(false), r = informeIva(S.d, desde, hasta);
    // Cruce con la contabilidad: movimiento neto de las cuentas 2408 en el período.
    const cont = r2(movs().filter(x => x.cuenta.startsWith('2408') && x.fecha >= desde && x.fecha <= hasta && x.tipo !== 'CI').reduce((s, x) => s + x.credito - x.debito, 0));
    const neto = r2(r.generado - r.descontable - r.ivaDevoluciones);
    return cabInforme('IVA del período', `${PER.tipo === 'bimestral' ? 'Bimestre' : 'Cuatrimestre'} ${PER.n} de ${PER.anio}<br>Del ${fFecha(desde)} al ${fFecha(hasta)}`) + `
      ${tabla(r.ventas, `Ventas: IVA generado (${r.nVentas} facturas y notas débito)`)}
      ${tabla(r.devoluciones, `Devoluciones en ventas: notas crédito (${r.nDevol})`)}
      <p class="rep-small">Solo cuentan facturas y notas guardadas (no borradores ni anuladas). Las devoluciones van aparte, como en el formulario 300: restan de los ingresos y su IVA se descuenta.</p>
      ${tabla(r.compras, `Compras: IVA descontable (${r.nCompras} facturas de proveedor y documentos soporte)`)}
      <div class="inf">
        <div class="inf-l plain"><span>Ingresos netos (ventas ${money(r.baseVentas)} menos devoluciones ${money(r.baseDevoluciones)})</span><span class="mono">${money(r2(r.baseVentas - r.baseDevoluciones))}</span></div>
        <div class="inf-l sub"><span>IVA generado en ventas</span><span class="mono">${money(r.generado)}</span></div>
        <div class="inf-l plain"><span>IVA descontable en compras</span><span class="mono">${money(r.descontable)}</span></div>
        <div class="inf-l plain"><span>IVA por devoluciones en ventas (notas crédito)</span><span class="mono">${money(r.ivaDevoluciones)}</span></div>
        <div class="inf-l sub"><span>(menos) Total IVA descontable</span><span class="mono">${money(r2(r.descontable + r.ivaDevoluciones))}</span></div>
        <div class="inf-l plain"><span>(menos) Retenciones de IVA que le practicaron</span><span class="mono">${money(r.reteivaQueLePracticaron)}</span></div>
        <div class="inf-l tot big"><span>${r.aFavor ? 'Saldo a favor' : 'Saldo a pagar'}</span><span class="mono">${money(r.aFavor || r.aPagar)}</span></div>
      </div>
      ${Math.abs(cont - neto) < 1 ? '<p class="okmsg">Cuadra con la contabilidad (cuentas 2408).</p>' : `<p class="hint">En la contabilidad, las cuentas 2408 suman ${money(cont)} en el período y aquí el IVA generado menos el descontable y las devoluciones da ${money(neto)}. La diferencia suele venir de comprobantes contables o ajustes hechos a mano en esas cuentas: revísalos en el <a href="#/auxiliar">libro auxiliar</a>.</p>`}
      <p class="rep-small">Informe de apoyo para diligenciar el formulario 300. Verifica las cifras antes de presentarlo.</p>`;
  };
  const pintar = () => { $('out').innerHTML = html(); if (!$('anexo').hidden) { $('anexo').hidden = true; $('verAnexo').click(); } };
  $('imp').onclick = () => botonImprimir('IVA del período', html);
  botonesAnexo('IVA del período', () => { const { desde, hasta } = rangoPer(false), fs = anexoIva(S.d, desde, hasta);
    return { desde, sub: `Del ${fFecha(desde)} al ${fFecha(hasta)}`, grupos: [
      { titulo: 'IVA generado en ventas (facturas y notas débito)', filas: fs.filter(f => f.seccion === 'ventas'), colValor: 'IVA' },
      { titulo: 'Devoluciones en ventas (notas crédito)', filas: fs.filter(f => f.seccion === 'devoluciones'), colValor: 'IVA' },
      { titulo: 'IVA descontable en compras', filas: fs.filter(f => f.seccion === 'compras'), colValor: 'IVA' },
      { titulo: 'Retenciones de IVA que le practicaron', filas: fs.filter(f => f.seccion === 'reteiva').map(f => ({ ...f, concepto: 'Base: IVA de la factura' })), colValor: 'Retenido' }] }; });
  alGenerar(pintar);
}

function vRetPracticadas(m) {
  m.innerHTML = `<header class="vhead noprint"><div><h2>Retenciones practicadas</h2><p class="sub">Lo que va en el formulario 350: las retenciones que la empresa practicó en el mes, por concepto.</p></div><div class="row"><button id="verAnexo">Ver anexo</button><button id="imp">Imprimir</button></div></header>
    ${selPeriodo('pRet', ['mensual'], () => pintar())}<section class="panel" id="out"></section><section class="panel" id="anexo" hidden></section>`;
  const P = param(), cts = { retefuente: P.retefuente_pagar.slice(0, 4), reteiva: P.reteiva_pagar.slice(0, 4), reteica: P.reteica_pagar.slice(0, 4) };
  const html = () => {
    const { desde, hasta } = rangoPer(true), r = informeRetenciones(S.d.compras, movs(), desde, hasta, cts);
    const bloque = ([k, nombre]) => { const gs = r.grupos.filter(g => g.tipo === k); if (!gs.length) return '';
      return `<h4>${nombre}</h4><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Concepto</th><th class="r">Tarifa</th><th class="r">Base</th><th class="r">Retenido</th></tr></thead><tbody>
        ${gs.map(g => `<tr><td>${esc(g.concepto)}${g.n > 1 ? ` <span class="hint">(${g.n})</span>` : ''}</td><td class="r mono">${g.tarifa == null ? '' : k === 'reteica' ? `${String(g.tarifa).replace('.', ',')} ‰` : pct(g.tarifa)}</td><td class="r mono">${g.base == null ? '' : money(g.base)}</td><td class="r mono">${money(g.valor)}</td></tr>`).join('')}
        <tr class="strong"><td colspan="3">Total ${nombre[0].toLowerCase() + nombre.slice(1)}</td><td class="r mono">${money(r[k])}</td></tr></tbody></table></div>`; };
    return cabInforme('Retenciones practicadas', `${MESES_C[PER.mes - 1]} de ${PER.anio}`) + (r.grupos.length ? TIPOS_RETENCION.map(bloque).join('') + `
      <div class="inf"><div class="inf-l tot big"><span>Total retenciones del mes</span><span class="mono">${money(r.total)}</span></div></div>
      <p class="rep-small">La retención de ICA se declara en el municipio, no en el formulario 350. Las filas sin tarifa vienen de la nómina o de comprobantes contables registrados en las cuentas ${cts.retefuente}, ${cts.reteiva} y ${cts.reteica}.</p>`
      : '<p class="muted">No hubo retenciones practicadas en este mes.</p>') + '<p class="rep-small">Informe de apoyo para diligenciar el formulario 350. Verifica las cifras antes de presentarlo.</p>';
  };
  const pintar = () => { $('out').innerHTML = html(); if (!$('anexo').hidden) { $('anexo').hidden = true; $('verAnexo').click(); } };
  $('imp').onclick = () => botonImprimir('Retenciones practicadas', html);
  botonesAnexo('Retenciones practicadas', () => { const { desde, hasta } = rangoPer(true), fs = anexoRetenciones(S.d.compras, movs(), desde, hasta, cts);
    return { desde, sub: `${MESES_C[PER.mes - 1]} de ${PER.anio}`, grupos: TIPOS_RETENCION.map(([k, nombre]) => ({ titulo: nombre, filas: fs.filter(f => f.tipo === k).map(f => ({ ...f, milaje: k === 'reteica' })), colValor: 'Retenido' })) }; });
  alGenerar(pintar);
}

let certAnio = null;
function vCertificados(m, tid) {
  certAnio = certAnio || (+hoy().slice(0, 4) - (+hoy().slice(5, 7) <= 3 ? 1 : 0));
  const anios = [0, 1, 2].map(i => +hoy().slice(0, 4) - i);
  const desde = `${certAnio}-01-01`, hasta = `${certAnio}-12-31`;
  const ids = tercerosConRetencion(S.d.compras, desde, hasta), lista = ids.map(terc).filter(Boolean).sort((a, b) => a.nombre.localeCompare(b.nombre));
  m.innerHTML = `<header class="vhead noprint"><div><h2>Certificados de retención</h2><p class="sub">El certificado de las retenciones que la empresa le practicó a cada proveedor en el año. Se imprime o se guarda en PDF para enviarlo.</p></div></header>
    <div class="row filters noprint"><div><label for="cA">Año</label><select id="cA">${anios.map(a => `<option ${a === certAnio ? 'selected' : ''}>${a}</option>`).join('')}</select></div>
      <div class="grow"><label for="cQ">Proveedor</label><input id="cQ" type="search" list="cQL" autocomplete="off" placeholder="Nombre, NIT o cédula"><datalist id="cQL">${lista.map(t => `<option value="${esc(t.nombre)}">${esc(docId(t))}</option>`).join('')}</datalist></div></div>
    <section class="panel stack noprint">${lista.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Proveedor</th><th>Documento</th><th class="r">Retefuente</th><th class="r">ReteIVA</th><th class="r">ReteICA</th><th></th></tr></thead><tbody>
      ${lista.map(t => { const c = certificado(S.d.compras, t.id, desde, hasta), tot = k => r2(c.porTipo[k].reduce((s, g) => s + g.valor, 0));
        return `<tr data-q="${esc(`${t.nombre} ${t.numero} ${docId(t)}`.toLowerCase())}"><td>${esc(t.nombre)}</td><td class="mono nowrap">${esc(docId(t))}</td><td class="r mono">${money(tot('retefuente'))}</td><td class="r mono">${money(tot('reteiva'))}</td><td class="r mono">${money(tot('reteica'))}</td>
          <td class="r nowrap"><button class="sm" data-ver="${t.id}">Ver</button> <button class="sm" data-pdf="${t.id}">Imprimir / PDF</button></td></tr>`; }).join('')}</tbody></table></div>`
      : '<p class="muted">No hay retenciones practicadas en ese año.</p>'}</section>
    <section class="panel" id="cert" ${tid ? '' : 'hidden'}></section>`;
  $('cA').onchange = () => { certAnio = +$('cA').value; vCertificados(m, ''); };
  $('cQ').oninput = () => { const q = $('cQ').value.trim().toLowerCase().replace(/[.\s-]/g, ''); m.querySelectorAll('tr[data-q]').forEach(tr => { tr.hidden = !!q && !tr.dataset.q.replace(/[.\s-]/g, '').includes(q); }); };
  const hoja = id => {
    const t = terc(id), c = certificado(S.d.compras, id, desde, hasta), e = emp();
    const tabla = ([k, nombre]) => { const gs = c.porTipo[k]; if (!gs.length) return '';
      return `<h4>${nombre}</h4><table class="tbl"><thead><tr><th>Concepto</th><th class="r">Tarifa</th><th class="r">Base sometida</th><th class="r">Valor retenido</th></tr></thead><tbody>
        ${gs.map(g => `<tr><td>${esc(g.concepto)}</td><td class="r mono">${k === 'reteica' ? `${String(g.tarifa).replace('.', ',')} ‰` : pct(g.tarifa)}</td><td class="r mono">${money(g.base)}</td><td class="r mono">${money(g.valor)}</td></tr>`).join('')}</tbody></table>`; };
    const cuales = TIPOS_RETENCION.filter(([k]) => c.porTipo[k].length).map(([, n]) => n[0].toLowerCase() + n.slice(1));
    return `<header class="rep-head inf-head"><div><h2>${esc(e.nombre)}</h2><p>NIT ${fmtNit(e.nit)}-${e.dv}</p>${e.direccion ? `<p>${esc(e.direccion)}${e.ciudad ? ' · ' + esc(e.ciudad) : ''}</p>` : ''}</div><div class="rep-num"><span>CERTIFICADO DE RETENCIONES</span><b class="inf-per">Año gravable ${certAnio}</b></div></header>
      <p>${esc(e.nombre)}, NIT ${fmtNit(e.nit)}-${e.dv}, certifica que durante el año gravable ${certAnio} practicó ${cuales.join(', ').replace(/, ([^,]*)$/, ' y $1')} a:</p>
      <dl class="kv"><dt>Nombre o razón social</dt><dd><b>${esc(t?.nombre || '')}</b></dd><dt>Documento</dt><dd class="mono">${esc(docId(t))}</dd><dt>Período</dt><dd>Del ${fFecha(desde)} al ${fFecha(hasta)}</dd></dl>
      ${TIPOS_RETENCION.map(tabla).join('')}
      <div class="inf"><div class="inf-l tot big"><span>Total retenido</span><span class="mono">${money(c.total)}</span></div></div>
      <p class="rep-small">Los valores retenidos fueron consignados oportunamente a favor de la DIAN${c.porTipo.reteica.length ? ' y del municipio correspondiente' : ''}. Expedido el ${fFecha(hoy())}. Este certificado no requiere firma autógrafa (artículo 10 del Decreto 836 de 1991).</p>`;
  };
  const ver = id => { $('cert').hidden = false; $('cert').innerHTML = hoja(id); $('cert').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  m.querySelectorAll('[data-ver]').forEach(b => b.onclick = () => ver(b.dataset.ver));
  m.querySelectorAll('[data-pdf]').forEach(b => b.onclick = () => botonImprimir(`Certificado de retenciones ${certAnio} - ${terc(b.dataset.pdf)?.nombre || ''}`, () => hoja(b.dataset.pdf)));
  if (tid && ids.includes(tid)) ver(tid);
}

/* ---------- Estado de resultados comparativo (columnas por mes) ---------- */
const MESES_C = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
let ercOpc = { anio: '', meses: null, nivel: '0', tercero: '', detalle: '', nivelCC: '1' };
// porCC: una columna por cada centro de costo del nivel escogido (más "Sin centro"), en vez de una por mes.
function vErComp(m, porCC = false) {
  const cfgC = ccCfg(), nvC = nivelesActivos(cfgC);
  if (porCC && !cfgC.activo) { m.innerHTML = `<header class="vhead"><h2>Estado de resultados por centro de costo</h2></header><section class="panel"><p class="muted">La empresa no trabaja con centros de costo. Actívalos en <a href="#/centroscfg">Configuración › Centros de costo</a>.</p></section>`; return; }
  if (!nvC.some(n => String(n.nivel) === ercOpc.nivelCC)) ercOpc.nivelCC = '1';
  const ms0 = movs().filter(x => x.tipo !== 'CI');
  const anios = [...new Set([hoy().slice(0, 4), ...ms0.map(x => x.fecha.slice(0, 4))])].sort().reverse();
  if (!anios.includes(ercOpc.anio)) { ercOpc.anio = anios[0]; ercOpc.meses = null; }
  const ts = [...S.d.terceros].sort((a, b) => a.nombre.localeCompare(b.nombre));
  const titulo = porCC ? 'Estado de resultados por centro de costo' : 'Estado de resultados comparativo';
  m.innerHTML = `<header class="vhead"><div><h2>${titulo}</h2><p class="sub">${porCC ? 'Una columna por cada centro del nivel escogido, más lo que no tiene centro. El total es igual al estado de resultados.' : 'Una columna por cada mes que escojas, con el total al final.'}</p></div><div class="row noprint"><button id="csv" class="ghost">Descargar CSV</button><button id="xls">Descargar Excel</button><button class="primary" id="pdf">Imprimir o PDF</button></div></header>
    <div class="row filters">${porCC ? `<div><label for="ccNiv">Columnas</label><select id="ccNiv">${opts(nvC.map(n => [String(n.nivel), n.nombre]), ercOpc.nivelCC)}</select></div>` : ''}<div><label for="caA">Año</label><select id="caA">${anios.map(a => `<option ${a === ercOpc.anio ? 'selected' : ''}>${a}</option>`).join('')}</select></div>
      <div><label for="ninf">Nivel</label><select id="ninf">${opts(NIVELES_INF, ercOpc.nivel)}</select></div>
      <div class="grow"><label for="iter">Tercero</label><select id="iter"><option value="">Todos los terceros</option>${ts.map(t => `<option value="${t.id}" ${t.id === ercOpc.tercero ? 'selected' : ''}>${esc(t.nombre)}</option>`).join('')}</select></div>
      <div><label for="idet">Detallar por tercero</label><select id="idet">${opts([['', 'No'], ['si', 'Sí, en las cuentas auxiliares']], ercOpc.detalle ? 'si' : '')}</select></div></div>
    ${filtroCC(porCC ? Number(ercOpc.nivelCC) : 0)}
    <div class="row filters" id="caM" style="flex-wrap:wrap;gap:4px 14px"></div>
    <section class="panel" id="out"></section>`;
  let tabla = [], colsAct = [];
  const pintarMeses = () => {
    const conMov = new Set(ms0.filter(x => x.fecha.startsWith(ercOpc.anio)).map(x => x.fecha.slice(5, 7)));
    if (!ercOpc.meses) ercOpc.meses = MESES_C.map((_, i) => String(i + 1).padStart(2, '0')).filter(k => conMov.has(k));
    $('caM').innerHTML = `<span class="hint" style="width:100%">Meses que aplican (en gris, los que no tienen movimientos):</span>${MESES_C.map((n, i) => { const k = String(i + 1).padStart(2, '0'); return `<label class="check nowrap ${conMov.has(k) ? '' : 'muted'}" ${conMov.has(k) ? '' : 'title="Sin movimientos"'}><input type="checkbox" data-mes="${k}" ${ercOpc.meses.includes(k) ? 'checked' : ''}> ${n}</label>`; }).join('')}
      <button type="button" class="sm ghost" id="caT">Todos</button><button type="button" class="sm ghost" id="caN">Ninguno</button>`;
    m.querySelectorAll('[data-mes]').forEach(x => x.onchange = () => { ercOpc.meses = [...m.querySelectorAll('[data-mes]:checked')].map(y => y.dataset.mes); pintar(); });
    $('caT').onclick = () => { ercOpc.meses = MESES_C.map((_, i) => String(i + 1).padStart(2, '0')); pintarMeses(); pintar(); };
    $('caN').onclick = () => { ercOpc.meses = []; pintarMeses(); pintar(); };
  };
  const pintar = () => {
    const a = ercOpc.anio, n = Number(ercOpc.nivel);
    const meses = [...ercOpc.meses].sort();
    if (!meses.length) { $('out').innerHTML = '<p class="muted">Escoge al menos un mes.</p>'; tabla = []; colsAct = []; return; }
    let cols = meses.map(k => ({ k, nombre: MESES_C[Number(k) - 1], desde: `${a}-${k}-01`, hasta: `${a}-${k}-${String(new Date(Number(a), Number(k), 0).getDate()).padStart(2, '0')}` }));
    if (porCC) {
      // Columnas por centro: el período son los meses escogidos; la última columna es lo que no tiene centro en ese nivel.
      const k = 'cc' + ercOpc.nivelCC, enMes = new Set(meses), base = { desde: `${a}-01-01`, hasta: `${a}-12-31` };
      cols = centrosDe(centros(), Number(ercOpc.nivelCC), true).map(c => ({ ...base, nombre: c.nombre, f: x => enMes.has(x.fecha.slice(5, 7)) && x[k] === c.id }))
        .concat([{ ...base, nombre: 'Sin centro', f: x => enMes.has(x.fecha.slice(5, 7)) && !x[k] }]);
    }
    colsAct = cols;
    const ms = ms0.filter(x => (!ercOpc.tercero || x.tercero_id === ercOpc.tercero) && pasaCC(x));
    const msC = c => c.f ? ms.filter(c.f) : ms;
    const rs = cols.map(c => estadoResultados(msC(c), S.d.cuentas, c.desde, c.hasta));
    const nom = id => id ? (terc(id)?.nombre || 'Tercero borrado') : 'Sin tercero';
    const fila = (tipo, texto, vals, extra = {}) => tabla.push({ tipo, texto, vals, total: r2(vals.reduce((s, v) => s + v, 0)), ...extra });
    // Terceros de una cuenta auxiliar en cada mes.
    const filasTerceros = (codigo, signo) => {
      if (!ercOpc.detalle) return;
      const acc = {};
      cols.forEach((c, i) => { for (const x of msC(c)) if (x.cuenta === codigo && x.fecha >= c.desde && x.fecha <= c.hasta) { const k = x.tercero_id || ''; (acc[k] = acc[k] || cols.map(() => 0))[i] = r2(acc[k][i] + signo * (x.debito - x.credito)); } });
      Object.entries(acc).filter(([, v]) => v.some(Boolean)).sort(([x], [y]) => nom(x).localeCompare(nom(y))).forEach(([id, v]) => fila('ter', nom(id), v));
    };
    tabla = [];
    rs[0].secciones.forEach((sx, si) => {
      if (sx.total) { fila(sx.final ? 'big' : 'tot', sx.total, rs.map(r => r.secciones[si].valor)); return; }
      const ids = [...new Set(rs.flatMap(r => r.secciones[si].lineas.map(l => l.id)))];
      if (!ids.length) return;
      fila('tit', sx.titulo + (sx.resta ? ' (menos)' : ''), cols.map(() => 0));
      for (const id of ids) {
        const ls = rs.map(r => r.secciones[si].lineas.find(l => l.id === id)), base = ls.find(Boolean);
        fila('rub', base.nombre, ls.map(l => l?.valor || 0));
        // Cuentas del PUC hasta el nivel escogido; en rubros NIIF solo se abren las auxiliares si se detalla por tercero.
        const nv = n || (ercOpc.detalle ? 8 : 0);
        if (!nv) continue;
        const porCol = ls.map(l => Object.fromEntries(cuentasPorNivel(l?.cuentas || [], nv).map(c => [c.codigo, c.valor])));
        const cods = [...new Set(porCol.flatMap(o => Object.keys(o)))].sort().filter(c => n || c.length === 8);
        for (const c of cods) { fila('cta n' + c.length, `${c} ${nomCta(c)}`, porCol.map(o => o[c] || 0), { codigo: c }); if (c.length === 8) filasTerceros(c, base.signo); }
      }
    });
    const cls = { tit: 'inf-tit', tot: 'strong', big: 'strong big', rub: '', ter: 'ter' };
    const nm = meses.map(k => MESES_C[Number(k) - 1]);
    $('out').innerHTML = cabInforme(titulo, `${ercOpc.tercero ? esc(nom(ercOpc.tercero)) + '<br>' : ''}${ccFiltroTxt() ? esc(ccFiltroTxt()) + '<br>' : ''}${porCC ? esc(nvC.find(n => String(n.nivel) === ercOpc.nivelCC)?.nombre || '') + ' · ' : ''}${nm.length === 1 ? nm[0] : `${nm[0]} a ${nm.at(-1)}`} de ${a}${meses.length > 1 && meses.length < 12 && meses.some((k, i) => i && Number(k) !== Number(meses[i - 1]) + 1) ? ' (meses escogidos)' : ''}`)
      + `<p class="rep-small">Bajo NIIF para Pymes, gastos clasificados por función. Cifras en pesos colombianos.</p>
      <div class="tbl-wrap"><table class="tbl bal erc"><thead><tr><th>Concepto</th>${cols.map(c => `<th class="r">${c.nombre}</th>`).join('')}<th class="r">Total</th></tr></thead><tbody>
      ${tabla.map(f => f.tipo === 'tit' ? `<tr class="erc-tit"><td colspan="${cols.length + 2}"><b>${esc(f.texto)}</b></td></tr>`
        : `<tr class="${f.tipo.startsWith('cta') ? 'lv' + f.codigo.length + ' click' : cls[f.tipo] || ''}" ${f.codigo ? `data-go="#/auxiliar?cuenta=${f.codigo}"` : ''}><td>${f.tipo === 'ter' ? '<span style="padding-left:24px;font-style:italic">' + esc(f.texto) + '</span>' : f.codigo ? `<span class="mono">${f.codigo}</span> ${esc(nomCta(f.codigo))}` : esc(f.texto)}</td>${f.vals.map(v => `<td class="r mono">${money(v)}</td>`).join('')}<td class="r mono"><b>${money(f.total)}</b></td></tr>`).join('')}
      </tbody></table></div>`;
  };
  $('caA').onchange = () => { ercOpc.anio = $('caA').value; ercOpc.meses = null; pintarMeses(); pintar(); };
  $('ninf').onchange = () => { ercOpc.nivel = $('ninf').value; pintar(); };
  $('iter').onchange = () => { ercOpc.tercero = $('iter').value; pintar(); };
  sinModulo('idet', 'informes', () => { ercOpc.detalle = ''; });
  $('idet').onchange = () => { ercOpc.detalle = $('idet').value; if (ercOpc.detalle && ercOpc.nivel !== '0') { ercOpc.nivel = '8'; $('ninf').value = '8'; } pintar(); };
  $('csv').onclick = () => {
    const cols = colsAct.map(c => c.nombre), v = x => String(r2(x)).replace('.', ',');
    const filas = [['Concepto', ...cols, 'Total'], ...tabla.map(f => [f.tipo === 'ter' ? '   ' + f.texto : f.texto, ...(f.tipo === 'tit' ? cols.map(() => '') : f.vals.map(v)), f.tipo === 'tit' ? '' : v(f.total)])];
    descargar(`estado-resultados-${porCC ? 'centros-costo' : 'comparativo'}-${emp().nit}-${ercOpc.anio}.csv`, '﻿' + filas.map(r => r.map(x => `"${String(x ?? '').replace(/"/g, '""')}"`).join(';')).join('\r\n'));
  };
  if ($('ccNiv')) $('ccNiv').onchange = () => { ercOpc.nivelCC = $('ccNiv').value; vErComp(m, true); };
  exportarEF(titulo, porCC ? 'estado-resultados-centros-costo' : 'estado-resultados-comparativo', pintar, () => ercOpc.anio);
  ligarCC(pintar);
  pintarMeses(); alGenerar(pintar);
}

/* ---------- Informes de ventas y compras ---------- */
// Informe de tabla con filtro de fechas, imprimir y CSV. armar() → { head: [[texto, 'r'?]], filas: [[html]], csv: [[texto]], pie: [html], nota }
const csvTxt = filas => '﻿' + filas.map(r => r.map(x => `"${String(x ?? '').replace(/"/g, '""')}"`).join(';')).join('\r\n');
const nCsv = v => String(r2(v)).replace('.', ',');
const nomTer = id => id ? (terc(id)?.nombre || 'Tercero borrado') : 'Sin tercero';
function informeTabla(m, titulo, desc, archivo, armar) {
  m.innerHTML = `<header class="vhead noprint"><div><h2>${titulo}</h2><p class="sub">${desc}</p></div><div class="row"><button id="csv">Descargar CSV</button><button id="imp">Imprimir</button></div></header>
    ${filtroFechas('ft', true, () => pintar())}<section class="panel" id="out"></section>`;
  let r;
  const html = () => { r = armar(F.desde, F.hasta); return cabInforme(titulo, `Del ${fFecha(F.desde)} al ${fFecha(F.hasta)}`) + (r.filas.length
    ? `<div class="tbl-wrap"><table class="tbl"><thead><tr>${r.head.map(([t, c]) => `<th class="${c || ''}">${t}</th>`).join('')}</tr></thead><tbody>
      ${r.filas.map(f => `<tr ${f.go ? `class="click" data-go="${f.go}"` : ''}>${f.c.map((x, i) => `<td class="${r.head[i][1] || ''}">${x}</td>`).join('')}</tr>`).join('')}
      <tr class="strong">${r.pie.map((x, i) => `<td class="${r.head[i][1] || ''}">${x}</td>`).join('')}</tr></tbody></table></div>${r.nota ? `<p class="rep-small">${r.nota}</p>` : ''}`
    : vacio('No hay movimientos en el período.', 'informe')); };
  const pintar = () => { $('out').innerHTML = html(); };
  $('imp').onclick = () => botonImprimir(titulo, html);
  $('csv').onclick = () => { if (!r) return; descargar(`${archivo}-${emp().nit}-${F.desde}-${F.hasta}.csv`, csvTxt([r.head.map(([t]) => t), ...r.csv])); };
  alGenerar(pintar);
}
const mon = v => `<span class="mono">${money(v)}</span>`;
function vLibroVentas(m) {
  informeTabla(m, 'Libro de ventas', 'Todas las facturas, notas crédito y notas débito del período. Las notas crédito restan.', 'libro-ventas', (d, h) => {
    const r = libroVentas(S.d, d, h);
    return { head: [['Fecha'], ['Documento'], ['Cliente'], ['Base', 'r'], ['IVA', 'r'], ['Total', 'r'], ['Retenciones', 'r'], ['Neto', 'r']],
      filas: r.filas.map(f => ({ go: '#/doc/' + f.doc.id, c: [fFecha(f.fecha), `<span class="mono">${esc(nomDoc(f.doc))}</span>${f.doc.electronica ? ' <span class="tag el">FE</span>' : ''}`, esc(nomTer(f.tercero_id)), mon(f.base), mon(f.iva), mon(f.total), mon(f.retenciones), mon(f.neto)] })),
      pie: ['', `${r.filas.length} documentos`, '', mon(r.base), mon(r.iva), mon(r.total), mon(r.retenciones), mon(r.neto)],
      csv: r.filas.map(f => [f.fecha, nomDoc(f.doc), nomTer(f.tercero_id), nCsv(f.base), nCsv(f.iva), nCsv(f.total), nCsv(f.retenciones), nCsv(f.neto)]),
      nota: 'Solo documentos guardados (sin borradores ni anulados). El neto es lo que paga el cliente después de retenciones.' };
  });
}
function vVentasCliente(m) {
  informeTabla(m, 'Ventas por cliente', 'Ventas netas antes de IVA de cada cliente: facturas y notas débito menos notas crédito.', 'ventas-por-cliente', (d, h) => {
    const r = ventasPorCliente(S.d, d, h);
    return { head: [['Cliente'], ['Identificación'], ['Facturas', 'r'], ['Notas crédito', 'r'], ['Ventas netas', 'r'], ['IVA', 'r'], ['Total', 'r'], ['%', 'r nowrap']],
      filas: r.filas.map(f => ({ c: [esc(nomTer(f.tercero_id)), `<span class="mono">${esc(docId(terc(f.tercero_id)))}</span>`, f.facturas, f.notas || '', mon(f.base), mon(f.iva), mon(f.total), `<span class="barra-p"><i style="width:${Math.max(0, Math.min(100, f.pct))}%"></i></span> ${String(f.pct).replace('.', ',')} %`] })),
      pie: [`${r.filas.length} clientes`, '', '', '', mon(r.base), mon(r.iva), mon(r.total), '100 %'],
      csv: r.filas.map(f => [nomTer(f.tercero_id), terc(f.tercero_id)?.numero || '', f.facturas, f.notas, nCsv(f.base), nCsv(f.iva), nCsv(f.total), nCsv(f.pct)]) };
  });
}
function vVentasProducto(m) {
  informeTabla(m, 'Ventas por producto', 'Cantidad y valor antes de IVA de cada producto o servicio. Las notas crédito restan.', 'ventas-por-producto', (d, h) => {
    const r = ventasPorProducto(S.d, d, h), prod = id => S.d.productos.find(p => p.id === id);
    const nom = f => prod(f.producto_id)?.nombre || f.descripcion || 'Sin descripción';
    return { head: [['Producto o servicio'], ['Código'], ['Cantidad', 'r'], ['Documentos', 'r'], ['Ventas netas', 'r'], ['IVA', 'r'], ['%', 'r nowrap']],
      filas: r.filas.map(f => ({ c: [esc(nom(f)), `<span class="mono">${esc(prod(f.producto_id)?.codigo || '')}</span>`, `<span class="mono">${String(f.cantidad).replace('.', ',')}</span>`, f.documentos, mon(f.base), mon(f.iva), `<span class="barra-p"><i style="width:${Math.max(0, Math.min(100, f.pct))}%"></i></span> ${String(f.pct).replace('.', ',')} %`] })),
      pie: [`${r.filas.length} productos`, '', '', '', mon(r.base), mon(r.iva), '100 %'],
      csv: r.filas.map(f => [nom(f), prod(f.producto_id)?.codigo || '', nCsv(f.cantidad), f.documentos, nCsv(f.base), nCsv(f.iva), nCsv(f.pct)]) };
  });
}
function vLibroCompras(m) {
  informeTabla(m, 'Libro de compras', 'Facturas de proveedor y documentos soporte del período (sin anulados).', 'libro-compras', (d, h) => {
    const r = libroCompras(S.d.compras, d, h), nomC = c => `${TIPOS_COMPRA[c.tipo].corto} ${c.numero}`;
    return { head: [['Fecha'], ['Documento'], ['Factura proveedor'], ['Proveedor'], ['Base', 'r'], ['IVA', 'r'], ['Total', 'r'], ['Retenciones', 'r'], ['A pagar', 'r']],
      filas: r.filas.map(f => ({ go: '#/compra/' + f.compra.id, c: [fFecha(f.fecha), `<span class="mono">${esc(nomC(f.compra))}</span>`, `<span class="mono">${esc(f.compra.num_proveedor || '')}</span>`, esc(nomTer(f.tercero_id)), mon(f.base), mon(f.iva), mon(f.total), mon(f.retenciones), mon(f.neto)] })),
      pie: ['', `${r.filas.length} documentos`, '', '', mon(r.base), mon(r.iva), mon(r.total), mon(r.retenciones), mon(r.neto)],
      csv: r.filas.map(f => [f.fecha, nomC(f.compra), f.compra.num_proveedor || '', nomTer(f.tercero_id), nCsv(f.base), nCsv(f.iva), nCsv(f.total), nCsv(f.retenciones), nCsv(f.neto)]) };
  });
}
function vComprasProveedor(m) {
  informeTabla(m, 'Compras por proveedor', 'Compras antes de IVA de cada proveedor: facturas de proveedor y documentos soporte.', 'compras-por-proveedor', (d, h) => {
    const r = comprasPorProveedor(S.d.compras, d, h);
    return { head: [['Proveedor'], ['Identificación'], ['Documentos', 'r'], ['Base', 'r'], ['IVA', 'r'], ['Retenciones', 'r'], ['A pagar', 'r'], ['%', 'r nowrap']],
      filas: r.filas.map(f => ({ c: [esc(nomTer(f.tercero_id)), `<span class="mono">${esc(docId(terc(f.tercero_id)))}</span>`, f.documentos, mon(f.base), mon(f.iva), mon(f.retenciones), mon(f.neto), `<span class="barra-p"><i style="width:${Math.max(0, Math.min(100, f.pct))}%"></i></span> ${String(f.pct).replace('.', ',')} %`] })),
      pie: [`${r.filas.length} proveedores`, '', '', mon(r.base), mon(r.iva), mon(r.retenciones), mon(r.neto), '100 %'],
      csv: r.filas.map(f => [nomTer(f.tercero_id), terc(f.tercero_id)?.numero || '', f.documentos, nCsv(f.base), nCsv(f.iva), nCsv(f.retenciones), nCsv(f.neto), nCsv(f.pct)]) };
  });
}

/* ---------- Estado de flujos de efectivo y cambios en el patrimonio ---------- */
const nom4 = c => nomCta(c);
function vFlujoEfectivo(m) {
  m.innerHTML = `<header class="vhead noprint"><div><h2>Estado de flujos de efectivo</h2><p class="sub">De dónde salió y en qué se usó el efectivo del período (método indirecto).</p></div>${BOTONES_EF}</header>
    ${filtroFechas('ff', true, () => pintar())}<section class="panel" id="out"></section>`;
  const html = () => {
    const f = flujoEfectivo(movs(), F.desde, F.hasta, nom4);
    const l = (t, v, cls = 'plain') => `<div class="inf-l ${cls}"><span>${t}</span><span class="mono">${money(v)}</span></div>`;
    const cta = x => `<a class="inf-c" href="#/auxiliar?cuenta=${x.codigo}"><span><span class="mono">${x.codigo}</span> ${esc(x.nombre)}${(x.codigo[0] === '1' ? x.valor < 0 : x.valor > 0) ? ' <span class="hint">(aumento)</span>' : ' <span class="hint">(disminución)</span>'}</span><span class="mono">${money(x.valor)}</span></a>`;
    const ctaF = x => `<a class="inf-c" href="#/auxiliar?cuenta=${x.codigo}"><span><span class="mono">${x.codigo}</span> ${esc(x.nombre)}</span><span class="mono">${money(x.valor)}</span></a>`;
    return cabInforme('Estado de flujos de efectivo', `Del ${fFecha(F.desde)} al ${fFecha(F.hasta)}`) + `<p class="rep-small">Bajo NIIF para Pymes (sección 7), método indirecto. Cifras en pesos colombianos. Los valores negativos son salidas de efectivo.</p>
      <div class="inf"><section class="inf-g"><h3>Actividades de operación</h3>
        ${l('Resultado del período', f.utilidad)}
        ${f.ajustes.length ? `<h4>Partidas que no mueven efectivo</h4>${f.ajustes.map(ctaF).join('')}` : ''}
        ${f.capital.length ? `<h4>Cambios en el capital de trabajo</h4>${f.capital.map(cta).join('')}` : ''}
        ${l('Efectivo neto de actividades de operación', f.operacion, 'tot')}</section>
      <section class="inf-g"><h3>Actividades de inversión</h3>${f.inversion.map(ctaF).join('') || '<p class="muted">Sin movimientos.</p>'}${l('Efectivo neto de actividades de inversión', f.totalInversion, 'tot')}</section>
      <section class="inf-g"><h3>Actividades de financiación</h3>${f.financiacion.map(ctaF).join('') || '<p class="muted">Sin movimientos.</p>'}${l('Efectivo neto de actividades de financiación', f.totalFinanciacion, 'tot')}</section>
      ${l('Aumento (disminución) neto del efectivo', f.neto, 'tot')}${l('Efectivo al inicio del período', f.inicial)}${l('Efectivo al final del período', f.final, 'tot big')}</div>
      ${f.cuadra ? '<p class="okmsg">Cuadra con el saldo de caja y bancos (cuentas 11).</p>' : `<p class="err">No cuadra con caja y bancos: diferencia de ${money(f.inicial + f.neto - f.final)}.</p>`}
      <p class="hint">Los saldos iniciales cuentan como efectivo al inicio, y el cierre contable no se toma como flujo.</p>`;
  };
  const pintar = () => { $('out').innerHTML = html(); };
  exportarEF('Estado de flujos de efectivo', 'flujo-efectivo', pintar);
  alGenerar(pintar);
}
function vPatrimonio(m) {
  m.innerHTML = `<header class="vhead noprint"><div><h2>Estado de cambios en el patrimonio</h2><p class="sub">Cómo cambió cada cuenta del patrimonio en el período: capital, reservas y resultados.</p></div><div class="row"><button id="csv" class="ghost">Descargar CSV</button><button id="xls">Descargar Excel</button><button class="primary" id="pdf">Imprimir o PDF</button></div></header>
    ${filtroFechas('fp', true, () => pintar())}<section class="panel" id="out"></section>`;
  let r;
  const html = () => {
    r = cambiosPatrimonio(movs(), F.desde, F.hasta, nom4);
    return cabInforme('Estado de cambios en el patrimonio', `Del ${fFecha(F.desde)} al ${fFecha(F.hasta)}`) + `<p class="rep-small">Bajo NIIF para Pymes (sección 6). Cifras en pesos colombianos.</p>
      ${r.filas.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Concepto</th><th class="r">Saldo inicial</th><th class="r">Aumentos</th><th class="r">Disminuciones</th><th class="r">Saldo final</th></tr></thead><tbody>
      ${r.filas.map(x => `<tr ${x.codigo !== 'sin' ? `class="click" data-go="#/auxiliar?cuenta=${x.codigo}"` : ''}><td>${x.codigo !== 'sin' ? `<span class="mono">${x.codigo}</span> ` : ''}${esc(x.nombre)}</td><td class="r mono">${money(x.inicial)}</td><td class="r mono">${money(x.aumentos)}</td><td class="r mono">${money(x.disminuciones)}</td><td class="r mono">${money(x.final)}</td></tr>`).join('')}
      <tr class="strong"><td>Total patrimonio</td><td class="r mono">${money(r.inicial)}</td><td class="r mono">${money(r.aumentos)}</td><td class="r mono">${money(r.disminuciones)}</td><td class="r mono">${money(r.final)}</td></tr></tbody></table></div>
      <p class="hint">El total final es el patrimonio del estado de situación financiera a ${fFecha(F.hasta)}. El resultado del ejercicio sin cerrar es la utilidad o pérdida que todavía no se ha llevado a la cuenta 36.</p>` : '<p class="muted">Sin movimientos en el patrimonio.</p>'}`;
  };
  const pintar = () => { $('out').innerHTML = html(); };
  exportarEF('Estado de cambios en el patrimonio', 'cambios-patrimonio', pintar);
  $('csv').onclick = () => { if (!r) pintar(); descargar(`cambios-patrimonio-${emp().nit}-${F.desde}-${F.hasta}.csv`, csvTxt([['Cuenta', 'Concepto', 'Saldo inicial', 'Aumentos', 'Disminuciones', 'Saldo final'], ...r.filas.map(x => [x.codigo === 'sin' ? '' : x.codigo, x.nombre, nCsv(x.inicial), nCsv(x.aumentos), nCsv(x.disminuciones), nCsv(x.final)])])); };
  alGenerar(pintar);
}

/* ---------- Flujo de caja comparativo (método directo, una columna por mes) ---------- */
let fcOpc = { anio: '', meses: null };
function vFlujoCaja(m) {
  const ms0 = movs().filter(x => x.cuenta.startsWith('11'));
  const anios = [...new Set([hoy().slice(0, 4), ...ms0.map(x => x.fecha.slice(0, 4))])].sort().reverse();
  if (!anios.includes(fcOpc.anio)) { fcOpc.anio = anios[0]; fcOpc.meses = null; }
  m.innerHTML = `<header class="vhead noprint"><div><h2>Flujo de caja</h2><p class="sub">Entradas y salidas de caja y bancos por mes, según de dónde vino o a dónde fue el dinero.</p></div><div class="row"><button id="csv">Descargar CSV</button><button id="imp">Imprimir</button></div></header>
    <div class="row filters noprint"><div><label for="fcA">Año</label><select id="fcA">${anios.map(a => `<option ${a === fcOpc.anio ? 'selected' : ''}>${a}</option>`).join('')}</select></div>
      <div><label for="fcD">Detalle</label><select id="fcD">${opts([['si', 'Por concepto (cuenta)'], ['ter', 'Por concepto y tercero'], ['no', 'Solo totales por grupo']], fcOpc.detalle === false ? 'no' : fcOpc.detalle === 'ter' ? 'ter' : 'si')}</select></div>
      <div class="grow"><label for="fcT3">Tercero</label><select id="fcT3"><option value="">Todos los terceros</option>${[...S.d.terceros].sort((a, b) => a.nombre.localeCompare(b.nombre)).map(t => `<option value="${t.id}" ${t.id === fcOpc.tercero ? 'selected' : ''}>${esc(t.nombre)}</option>`).join('')}</select></div></div>
    <div class="row filters noprint" id="fcM" style="flex-wrap:wrap;gap:4px 14px"></div>
    <section class="panel" id="out"></section>`;
  let tabla = [], cols = [];
  const pintarMeses = () => {
    const conMov = new Set(ms0.filter(x => x.fecha.startsWith(fcOpc.anio)).map(x => x.fecha.slice(5, 7)));
    if (!fcOpc.meses) fcOpc.meses = MESES_C.map((_, i) => String(i + 1).padStart(2, '0')).filter(k => conMov.has(k));
    $('fcM').innerHTML = `<span class="hint" style="width:100%">Meses (en gris, los que no tienen movimientos de caja o bancos):</span>${MESES_C.map((n, i) => { const k = String(i + 1).padStart(2, '0'); return `<label class="check nowrap ${conMov.has(k) ? '' : 'muted'}"><input type="checkbox" data-mes="${k}" ${fcOpc.meses.includes(k) ? 'checked' : ''}> ${n}</label>`; }).join('')}
      <button type="button" class="sm ghost" id="fcT">Todos</button><button type="button" class="sm ghost" id="fcN">Ninguno</button>`;
    m.querySelectorAll('[data-mes]').forEach(x => x.onchange = () => { fcOpc.meses = [...m.querySelectorAll('[data-mes]:checked')].map(y => y.dataset.mes); pintar(); });
    $('fcT').onclick = () => { fcOpc.meses = MESES_C.map((_, i) => String(i + 1).padStart(2, '0')); pintarMeses(); pintar(); };
    $('fcN').onclick = () => { fcOpc.meses = []; pintarMeses(); pintar(); };
  };
  const html = () => {
    const a = fcOpc.anio;
    cols = [...fcOpc.meses].sort().map(k => ({ nombre: MESES_C[Number(k) - 1], desde: `${a}-${k}-01`, hasta: `${a}-${k}-${String(new Date(Number(a), Number(k), 0).getDate()).padStart(2, '0')}` }));
    if (!cols.length) { tabla = []; return '<p class="muted">Escoge al menos un mes.</p>'; }
    const tf = fcOpc.tercero || '', r = flujoCaja(movs(), cols, enlacesPagos(S.d), tf);
    tabla = [];
    const fila = (tipo, texto, vals, total) => tabla.push({ tipo, texto, vals, total: total ?? r2(vals.reduce((s, v) => s + v, 0)) });
    if (!tf) fila('saldo', 'Saldo inicial de caja y bancos', r.map(x => x.inicial), r[0].inicial);
    const nomConcepto = c => c === 'anticipo' ? 'Anticipos' : c ? `${c} ${nomCta(c)}` : 'Sin factura de origen';
    for (const [lado, campo, tot, det, ters] of [['Entradas', 'entradas', 'totalEntradas', 'detalleEntradas', 'tercerosEntradas'], ['Salidas', 'salidas', 'totalSalidas', 'detalleSalidas', 'tercerosSalidas']]) {
      fila('tit', lado, []);
      const cats = CATEGORIAS_CAJA.filter(([k]) => r.some(x => x[campo][k]));
      for (const [k, n] of cats) {
        fila('cat', n, r.map(x => x[campo][k] || 0));
        if (fcOpc.detalle !== false) for (const c of [...new Set(r.flatMap(x => Object.keys(x[det][k] || {})))].sort()) {
          fila('sub', nomConcepto(c), r.map(x => x[det][k]?.[c] || 0));
          if (fcOpc.detalle === 'ter') { const kc = k + '|' + c; [...new Set(r.flatMap(x => Object.keys(x[ters][kc] || {})))].sort((a, b) => nomTer(a).localeCompare(nomTer(b))).forEach(t => fila('ter3', nomTer(t), r.map(x => x[ters][kc]?.[t] || 0))); }
        }
      }
      if (!cats.length) fila('muted', 'Sin ' + lado.toLowerCase(), r.map(() => 0));
      fila('tot', 'Total ' + lado.toLowerCase(), r.map(x => x[tot]));
    }
    fila('tot', 'Flujo neto del mes', r.map(x => x.neto));
    if (!tf) fila('big', 'Saldo final de caja y bancos', r.map(x => x.final), r.at(-1).final);
    const cls = { tot: 'strong', big: 'strong big', saldo: 'muted', muted: 'muted', cat: 'strong', sub: 'ter', ter3: 'ter' };
    const contiguos = cols.every((c, i) => !i || +c.desde.slice(5, 7) === +cols[i - 1].desde.slice(5, 7) + 1);
    return cabInforme('Flujo de caja', `${tf ? esc(nomTer(tf)) + '<br>' : ''}${cols.length === 1 ? cols[0].nombre : `${cols[0].nombre} a ${cols.at(-1).nombre}`} de ${a}${contiguos ? '' : ' (meses escogidos)'}`)
      + `<p class="rep-small">Método directo. Cada entrada o salida de caja y bancos se muestra con su concepto real: si cancela una factura, con lo que se causó en ella; si no, con su contrapartida. El IVA va con la venta o la compra. Cifras en pesos colombianos.</p>
      <div class="tbl-wrap"><table class="tbl bal erc"><thead><tr><th>Concepto</th>${cols.map(c => `<th class="r">${c.nombre}</th>`).join('')}<th class="r">${contiguos ? 'Total' : 'Total meses'}</th></tr></thead><tbody>
      ${tabla.map(f => f.tipo === 'tit' ? `<tr class="erc-tit"><td colspan="${cols.length + 2}"><b>${f.texto}</b></td></tr>`
        : `<tr class="${cls[f.tipo] || ''}"><td>${f.tipo === 'sub' ? `<span style="padding-left:20px">${esc(f.texto)}</span>` : f.tipo === 'ter3' ? `<span style="padding-left:40px;font-style:italic">${esc(f.texto)}</span>` : esc(f.texto)}</td>${f.vals.map(v => `<td class="r mono">${money(v)}</td>`).join('')}<td class="r mono">${f.tipo === 'sub' || f.tipo === 'ter3' ? '' : '<b>'}${f.tipo === 'saldo' || f.tipo === 'big' ? (contiguos ? money(f.total) : '') : money(f.total)}${f.tipo === 'sub' || f.tipo === 'ter3' ? '' : '</b>'}</td></tr>`).join('')}
      </tbody></table></div><p class="rep-small">Los pagos y cobros de facturas se muestran con el concepto que se causó en la factura: por ejemplo, el egreso que paga una factura de arriendo sale en 5120 Arrendamientos, no en cuentas por pagar.</p>${tf ? '<p class="hint">Filtrado por tercero: solo los cobros y pagos de ese tercero, sin saldos de caja.</p>' : r.every(x => x.cuadra) ? '' : '<p class="err">Algún mes no cuadra con el saldo de caja y bancos: revisa comprobantes que muevan solo cuentas 11.</p>'}`;
  };
  const pintar = () => { $('out').innerHTML = html(); };
  $('fcA').onchange = () => { fcOpc.anio = $('fcA').value; fcOpc.meses = null; pintarMeses(); pintar(); };
  $('fcD').onchange = () => { const v = $('fcD').value; fcOpc.detalle = v === 'no' ? false : v; pintar(); };
  $('fcT3').onchange = () => { fcOpc.tercero = $('fcT3').value; pintar(); };
  $('imp').onclick = () => botonImprimir('Flujo de caja', html);
  $('csv').onclick = () => descargar(`flujo-de-caja-${emp().nit}-${fcOpc.anio}.csv`, csvTxt([['Concepto', ...cols.map(c => c.nombre), 'Total'], ...tabla.map(f => [f.texto, ...(f.tipo === 'tit' ? cols.map(() => '') : f.vals.map(nCsv)), f.tipo === 'tit' ? '' : nCsv(f.total)])]));
  pintarMeses(); alGenerar(pintar);
}

iniciar().catch(e => { document.body.insertAdjacentHTML('afterbegin', `<p class="err" style="padding:16px">No se pudo iniciar AGAsoft: ${esc(e.message)}</p>`); });
void dvOf;

/* ---------- Comprobantes contables (notas de contabilidad y saldos iniciales) ---------- */
const comps = () => S.d?.comprobantes || [];
const compById = id => comps().find(c => c.id === id);
const nomComp = c => `${TIPOS_COMP[c.tipo].nombre} ${preInt(c.tipo)}${c.numero}`;
const valorComp = c => r2((c.lineas || []).reduce((s, l) => s + num(l.debito), 0));
const siguienteComp = tipo => sigInt(tipo, comps().filter(c => c.tipo === tipo));
// Cuentas auxiliares: las de 8 dígitos, las únicas que reciben movimientos.
// Cuentas que se usan en compras y gastos: inventarios, activos fijos e intangibles, diferidos, gastos y costos.
const CLASES_COMPRA = ['14', '15', '16', '17', '18', '5', '6', '7'];
// Opciones de lista con código y nombre: así se puede buscar escribiendo cualquiera de los dos.
const optsLista = l => l.map(x => `<option value="${x.codigo} ${esc(x.nombre)}"></option>`).join('');
// Al escoger de la lista queda solo el código en la casilla.
document.addEventListener('change', ev => { const el = ev.target; if (el.matches?.('input[list^="ctas"]') && el.value.includes(' ')) { el.value = el.value.trim().split(' ')[0]; el.dispatchEvent(new Event('input', { bubbles: true })); } });
function cuentasAux() {
  const idx = idxCuentas();
  return S.d.cuentas.filter(c => esAuxiliar(c.codigo) && !inactiva(c.codigo, idx)).sort((a, b) => a.codigo.localeCompare(b.codigo));
}
function vComprobantes(m) {
  let q = '', tipo = '', anulados = false;
  m.innerHTML = `<header class="vhead"><div><h2>Comprobantes contables</h2><p class="sub">Notas de contabilidad para ajustes, depreciaciones, provisiones y cierres, y los saldos iniciales de la empresa.</p></div>
    <div class="row"><a class="btn" href="#/compnuevo?tipo=SI">Saldos iniciales</a><a class="btn primary" href="#/compnuevo?tipo=CC">Nueva nota de contabilidad</a></div></header>
    <div class="row filters"><input id="q" type="search" placeholder="Buscar por número, descripción o cuenta"><select id="tp" aria-label="Tipo"><option value="">Todos</option>${Object.entries(TIPOS_COMP).map(([k, v]) => `<option value="${k}">${v.plural}</option>`).join('')}</select>
    <label class="check"><input type="checkbox" id="anu"> Ver anulados</label></div>
    <section class="panel" id="lst"></section>`;
  const pintar = () => {
    const l = comps().filter(c => (!tipo || c.tipo === tipo) && (anulados || c.estado !== 'anulado') && (!q || `${c.numero} ${c.descripcion} ${(c.lineas || []).map(x => `${x.cuenta} ${x.detalle}`).join(' ')}`.toLowerCase().includes(q)))
      .sort((a, b) => b.fecha.localeCompare(a.fecha) || b.numero - a.numero);
    $('lst').innerHTML = l.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Fecha</th><th>Comprobante</th><th>Descripción</th><th class="r">Valor</th><th></th></tr></thead><tbody>
      ${l.map(c => `<tr class="click ${c.estado === 'anulado' ? 'muted' : ''}" data-go="#/comp/${c.id}"><td class="nowrap">${fFecha(c.fecha)}</td><td class="nowrap"><a href="#/comp/${c.id}">${esc(nomComp(c))}</a></td><td>${esc(c.descripcion)}</td><td class="r mono">${money(valorComp(c))}</td><td>${c.estado === 'anulado' ? '<span class="tag bad">Anulado</span>' : ''}</td></tr>`).join('')}</tbody></table></div>`
      : `<p class="muted">${q || tipo ? 'Ningún comprobante coincide.' : 'Todavía no hay comprobantes. Empieza por los saldos iniciales si la empresa ya venía funcionando.'}</p>`;
  };
  $('q').oninput = () => { q = $('q').value.trim().toLowerCase(); pintar(); };
  $('tp').onchange = () => { tipo = $('tp').value; pintar(); };
  $('anu').onchange = () => { anulados = $('anu').checked; pintar(); };
  pintar();
}

function vCompEditor(m, { id, tipo }) {
  let c;
  if (id) {
    const x = compById(id);
    if (!x) { m.innerHTML = '<p>No se encontró el comprobante.</p>'; return; }
    if (x.estado === 'anulado') { location.replace('#/comp/' + id); return; }
    c = { ...x, lineas: (x.lineas || []).map(l => ({ ...l, cuenta: a8(l.cuenta) })) };
  } else {
    if (!TIPOS_COMP[tipo]) tipo = 'CC';
    const linea0 = () => ({ cuenta: '', tercero_id: '', detalle: '', debito: '', credito: '' });
    c = { empresa_id: S.eid, tipo, fecha: tipo === 'SI' ? hoy().slice(0, 4) + '-01-01' : hoy(), descripcion: tipo === 'SI' ? 'Saldos iniciales' : '', lineas: [linea0(), linea0()] };
    // Borrador armado desde otro módulo (por ejemplo la conciliación bancaria).
    if (S.compBorrador) { c = { ...c, ...S.compBorrador }; S.compBorrador = null; }
  }
  const T = TIPOS_COMP[c.tipo];
  const aux = cuentasAux(), idx = idxCuentas();
  const terceros = [...S.d.terceros].sort((a, b) => a.nombre.localeCompare(b.nombre));
  // Cada línea lleva tercero: la nueva toma el de la línea anterior para no escogerlo cada vez.
  const nuevaLinea = () => ({ cuenta: '', tercero_id: c.lineas?.filter(l => l.tercero_id).at(-1)?.tercero_id || '', detalle: '', debito: '', credito: '' });
  m.innerHTML = `<header class="vhead"><div><a class="back" href="#/comprobantes">← Comprobantes</a><h2>${id ? `Editar ${esc(nomComp(c))}` : `Nuevo: ${T.nombre.toLowerCase()}`}</h2>
    <p class="sub">${c.tipo === 'SI' ? 'Registra el saldo de cada cuenta a la fecha en que empiezas a llevar la contabilidad en AGAsoft. Puedes importarlo desde el balance de prueba de Alegra o World Office, o subir la <a href="#/importar/saldos">plantilla de saldos iniciales</a>.' : 'Cada línea lleva débito o crédito. El comprobante debe cuadrar (sumas iguales) para guardarse.'}</p></div></header>
  <form id="ce" class="stack" novalidate>
    <section class="panel grid-doc">
      <div><label for="cf">Fecha</label><input id="cf" type="date" value="${c.fecha}" required></div>
      <div><label>Número</label><p class="mono">${id ? c.numero : `${siguienteComp(c.tipo)} (se asigna al guardar)`}</p></div>
      <div class="span2"><label for="cd">Descripción</label><input id="cd" maxlength="300" value="${esc(c.descripcion)}" placeholder="${c.tipo === 'SI' ? 'Saldos iniciales' : 'Ej.: Depreciación de noviembre'}"></div>
    </section>
    <section class="panel stack"><div class="vhead"><h3>Movimientos</h3><div class="row"><button type="button" id="impL">Importar CSV</button><button type="button" id="addL">+ Agregar línea</button></div></div>
      <datalist id="ctasComp">${optsLista(aux)}</datalist>
      <div class="tbl-wrap"><table class="tbl items comp"><thead><tr><th>Cuenta</th><th>Tercero <span class="hint">(obligatorio)</span></th>${ccCfg().activo ? '<th>Centro de costo</th>' : ''}<th>Detalle</th><th>Documento cruce <span class="hint">(cuentas con cartera)</span></th><th class="r">Débito</th><th class="r">Crédito</th><th></th></tr></thead><tbody id="lns"></tbody></table></div>
      <div class="totbox" id="ctot"></div>
    </section>
    <div class="err" id="ceErr" hidden></div>
    <div class="row end sticky-actions"><span class="spacer"></span><a class="btn ghost" href="${id ? '#/comp/' + id : c.volver || '#/comprobantes'}">Cancelar</a><button type="submit" class="primary" id="ceSave">Guardar</button></div>
  </form>`;
  const nomDe = cod => cod ? (idx[cod]?.nombre || 'No existe en el plan') : '';
  const conCartera = cod => /^\d{8}$/.test(String(cod || '')) && manejaCartera(cod, idx);
  // En cuentas con cartera: el cargo (débito en clientes, crédito en proveedores) crea un documento cruce nuevo;
  // el abono (lado contrario) debe escoger un documento pendiente del tercero. Los saldos iniciales se escriben libres.
  const esAbono = l => c.tipo !== 'SI' && conCartera(l.cuenta) && (lado(l.cuenta) === 'cobrar' ? num(l.credito) > 0 : num(l.debito) > 0);
  const celCruce = (l, i) => !conCartera(l.cuenta) ? '<span class="muted">—</span>'
    : esAbono(l) ? `<input data-k="cruce" value="${esc(l.cruce || (l.sin_cruce ? 'Sin documento cruce' : ''))}" class="mono w-cod ${l.cruce || l.sin_cruce ? '' : 'falta'}" aria-label="Documento que abona" placeholder="Escoge la factura" readonly><button type="button" class="${l.cruce || l.sin_cruce ? 'ghost' : 'primary'} sm" data-pend="${i}" title="Escoger la factura pendiente que se abona">Pendientes</button>`
    : `<input data-k="cruce" value="${esc(l.cruce || '')}" maxlength="40" class="mono w-cod" aria-label="Documento cruce" placeholder="${c.tipo === 'SI' ? 'Ej.: FE 1234' : 'Este comprobante'}"><input data-k="vence" type="date" value="${esc(l.vence || '')}" aria-label="Vence" title="Vencimiento">${c.tipo === 'SI' ? `<button type="button" class="ghost sm" data-pend="${i}" title="Escoger documentos pendientes de este tercero">Pendientes</button>` : ''}`;
  const refrescarCruce = i => { const cw = m.querySelector(`[data-cru="${i}"]`); if (cw) cw.innerHTML = celCruce(c.lineas[i], i); };
  // Documentos pendientes de un tercero en la cuenta, para validar los abonos.
  const pendientesDe = l => carteraViva(lado(l.cuenta), id || null).filter(x => x.tercero_id === l.tercero_id && x.saldo > 0.009 && (x.cuenta === l.cuenta || (!x.href.startsWith('#/comp/') && String(x.cuenta).slice(0, 4) === l.cuenta.slice(0, 4))));
  // Documentos pendientes (cartera viva) del tercero en la cuenta de la línea: los escogidos se abonan, una línea por documento.
  const lado = cod => (idx[cod]?.naturaleza || (/^[1567]/.test(cod) ? 'D' : 'C')) === 'D' ? 'cobrar' : 'pagar';
  const pendientes = (i, monto = 0) => {
    const l = c.lineas[i];
    if (!l.tercero_id) return fail(new Error('Escoge primero el tercero de la línea.'));
    const ld = lado(l.cuenta);
    // Lo que ya abonan otras líneas de este comprobante no se vuelve a ofrecer.
    const usado = {}; c.lineas.forEach((o, j) => { if (j !== i && o.cruce && o.tercero_id === l.tercero_id && esAbono(o)) usado[o.cruce] = r2((usado[o.cruce] || 0) + num(ld === 'cobrar' ? o.credito : o.debito)); });
    const items = pendientesDe(l).map(x => ({ ...x, saldo: r2(x.saldo - (usado[x.cruce] || 0)) })).filter(x => x.saldo > 0.009).sort((a, b) => String(a.vence || a.fecha).localeCompare(String(b.vence || b.fecha)));
    if (!items.length) return fail(new Error(`${terc(l.tercero_id)?.nombre || 'Este tercero'} no tiene ${ld === 'cobrar' ? 'facturas pendientes de cobro' : 'facturas pendientes de pago'} en la cuenta ${l.cuenta}. ${ld === 'cobrar' ? 'Un crédito' : 'Un débito'} en esta cuenta debe abonar a una de ellas.`));
    // Con un valor escrito se reparte entre las más antiguas.
    let resto = r2(monto); const pre = items.map(x => { const v = resto > 0 ? Math.min(resto, x.saldo) : 0; resto = r2(resto - v); return v; });
    const lado_ = ld === 'cobrar' ? 'credito' : 'debito';
    dialogo(`<h2>Documentos pendientes</h2><p class="hint">${esc(terc(l.tercero_id)?.nombre)} · cuenta ${esc(l.cuenta)} ${esc(nomDe(l.cuenta))}. Marca los que vas a abonar; puedes cambiar el valor. Cada uno queda en una línea al ${lado_ === 'credito' ? 'crédito' : 'débito'} con su documento cruce.</p>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th></th><th>Documento</th><th>Fecha</th><th>Vence</th><th class="r">Saldo</th><th class="r">Abono</th></tr></thead><tbody>
      ${items.map((x, k) => `<tr><td><input type="checkbox" name="p${k}" ${pre[k] ? 'checked' : ''} aria-label="Abonar ${esc(x.cruce || x.doc)}"></td><td class="mono">${esc(x.cruce || x.doc)}</td><td class="nowrap">${fCor(x.fecha)}</td><td class="nowrap">${fCor(x.vence)}</td><td class="r mono">${money(x.saldo)}</td><td class="r"><input name="v${k}" type="number" min="0" step="0.01" class="r mono w-val" value="${pre[k] || x.saldo}"></td></tr>`).join('')}
      </tbody></table></div>${resto > 0.009 ? `<p class="err">El valor escrito (${money(monto)}) supera lo pendiente en ${money(resto)}.</p>` : ''}${pie('Agregar')}`, fd => {
      const sel = items.map((x, k) => ({ x, v: r2(num(fd.get('v' + k))), on: fd.get('p' + k) === 'on' })).filter(o => o.on && o.v > 0);
      if (!sel.length) throw new Error('Marca al menos un documento con valor.');
      const mayor = sel.find(o => o.v > o.x.saldo + 0.009); if (mayor) throw new Error(`El abono a ${mayor.x.cruce || mayor.x.doc} supera su saldo (${money(mayor.x.saldo)}).`);
      const nuevas = sel.map(o => ({ cuenta: l.cuenta, tercero_id: l.tercero_id, detalle: l.detalle || `Abono ${o.x.cruce || ''}`.trim(), cruce: o.x.cruce || '', ...(o.x.cruce ? {} : { sin_cruce: true }), vence: o.x.vence || '', _abono: true, debito: lado_ === 'debito' ? o.v : '', credito: lado_ === 'credito' ? o.v : '', ...(l.cc1 ? { cc1: l.cc1, cc2: l.cc2, cc3: l.cc3 } : {}) }));
      c.lineas.splice(i, 1, ...nuevas); pintar();
    }, { ancho: true });
  };
  const pintar = () => {
    $('lns').innerHTML = c.lineas.map((l, i) => `<tr data-i="${i}">
      <td data-l="Cuenta"><input data-k="cuenta" list="ctasComp" class="mono w-cod" value="${esc(l.cuenta)}" aria-label="Cuenta" autocomplete="off" placeholder="Código o nombre"><small class="hint" data-n="${i}">${esc(nomDe(l.cuenta))}</small></td>
      <td data-l="Tercero"><select data-k="tercero_id" aria-label="Tercero" required><option value="">Escribe para buscar…</option>${[...S.d.terceros].sort((a, b) => a.nombre.localeCompare(b.nombre)).map(t => `<option value="${t.id}" ${t.id === l.tercero_id ? 'selected' : ''}>${esc(t.nombre)} · ${esc(fmtNit(t.numero))}</option>`).join('')}</select></td>
      ${ccCfg().activo ? `<td data-l="Centro de costo" class="c-cc" data-ccw="${i}">${selCC(l, i)}</td>` : ''}
      <td data-l="Detalle" class="c-desc"><input data-k="detalle" value="${esc(l.detalle)}" maxlength="200" aria-label="Detalle"></td>
      <td data-l="Documento cruce" class="c-cruce" data-cru="${i}">${celCruce(l, i)}</td>
      <td data-l="Débito"><input data-k="debito" type="number" min="0" step="0.01" class="r mono w-val" value="${num(l.debito) || ''}" aria-label="Débito"></td>
      <td data-l="Crédito"><input data-k="credito" type="number" min="0" step="0.01" class="r mono w-val" value="${num(l.credito) || ''}" aria-label="Crédito"></td>
      <td class="c-del"><button type="button" class="ghost" data-del="${i}" aria-label="Quitar línea">✕</button></td></tr>`).join('') || '<tr><td colspan="7" class="muted">Sin líneas.</td></tr>';
    $('lns').querySelectorAll('select[data-k=tercero_id]').forEach(s => selectTercero(s, 'proveedor', t => `${t.nombre} · ${fmtNit(t.numero)}`));
    totales_();
  };
  const totales_ = () => {
    const d = r2(c.lineas.reduce((s, l) => s + num(l.debito), 0)), k = r2(c.lineas.reduce((s, l) => s + num(l.credito), 0)), dif = r2(d - k);
    $('ctot').innerHTML = `<dl class="tot"><dt>Débitos</dt><dd class="mono">${money(d)}</dd><dt>Créditos</dt><dd class="mono">${money(k)}</dd>
      <dt class="strong">Diferencia</dt><dd class="mono strong ${dif ? 'neg' : ''}">${dif ? money(dif) : 'Cuadrado ✓'}</dd></dl>`;
  };
  $('lns').addEventListener('input', ev => {
    const el = ev.target, tr = el.closest('tr[data-i]'); if (!tr || !el.dataset.k) return;
    const l = c.lineas[Number(tr.dataset.i)];
    l[el.dataset.k] = el.dataset.k === 'cuenta' ? el.value.trim().split(' ')[0] : el.value;
    if (el.dataset.k === 'cuenta') { const cw = m.querySelector(`[data-cru="${tr.dataset.i}"]`); if (cw && !!cw.querySelector('input') !== conCartera(l.cuenta)) cw.innerHTML = celCruce(l, Number(tr.dataset.i)); }
    if (el.dataset.k === 'cuenta') { m.querySelector(`[data-n="${tr.dataset.i}"]`).textContent = nomDe(l.cuenta); const w = m.querySelector(`[data-ccw="${tr.dataset.i}"]`); if (w && (w.querySelector('select')?.disabled ?? true) === cuentaConCC(ccCfg(), l.cuenta)) w.innerHTML = selCC(l, Number(tr.dataset.i)); }
    if (el.dataset.k === 'debito' || el.dataset.k === 'credito') {
      // Cada línea lleva solo débito o solo crédito: al escribir en uno se borra el otro.
      const otro = el.dataset.k === 'debito' ? 'credito' : 'debito';
      if (num(el.value)) { l[otro] = ''; const o = tr.querySelector(`[data-k=${otro}]`); if (o) o.value = ''; }
      totales_();
    }
  });
  // Al dejar el valor de un abono sin factura, se abre la lista de pendientes.
  $('lns').addEventListener('change', ev => { const el = ev.target, tr = el.closest('tr[data-i]'); if (!tr || !['debito', 'credito', 'cuenta'].includes(el.dataset.k)) return; const i = Number(tr.dataset.i), l = c.lineas[i];
    if (el.dataset.k === 'cuenta' || (l._abono !== undefined && esAbono(l) !== l._abono)) { l.cruce = ''; l.vence = ''; delete l.sin_cruce; } l._abono = esAbono(l);
    refrescarCruce(i); if (el.dataset.k !== 'cuenta' && esAbono(l) && !l.cruce && !l.sin_cruce && l.tercero_id) pendientes(i, num(el.value)); });
  $('lns').addEventListener('change', ev => { const el = ev.target, tr = el.closest('tr[data-i]'); if (!tr || el.tagName !== 'SELECT') return; if (el.dataset.cc) c.lineas[Number(tr.dataset.i)]['cc' + el.dataset.cc] = el.value; else { const l = c.lineas[Number(tr.dataset.i)]; l.tercero_id = el.value; if (conCartera(l.cuenta) && (l.cruce || l.sin_cruce) && c.tipo !== 'SI') { l.cruce = ''; delete l.sin_cruce; refrescarCruce(Number(tr.dataset.i)); } } });
  $('lns').addEventListener('click', ev => { const pb = ev.target.closest('[data-pend]'); if (pb) return pendientes(Number(pb.dataset.pend)); const b = ev.target.closest('[data-del]'); if (!b) return; c.lineas.splice(Number(b.dataset.del), 1); pintar(); });
  $('addL').onclick = () => {
    const sin = c.lineas.findIndex(l => esAbono(l) && !l.cruce && !l.sin_cruce);
    if (sin >= 0) { fail(new Error(`Línea ${sin + 1}: escoge la factura que abona antes de seguir.`)); return pendientes(sin, num(lado(c.lineas[sin].cuenta) === 'cobrar' ? c.lineas[sin].credito : c.lineas[sin].debito)); }
    // La línea nueva propone el valor que falta para cuadrar.
    const dif = r2(c.lineas.reduce((s, l) => s + num(l.debito) - num(l.credito), 0));
    c.lineas.push({ ...nuevaLinea(), detalle: c.lineas.at(-1)?.detalle || '', debito: dif < 0 ? -dif : '', credito: dif > 0 ? dif : '' });
    pintar(); $('lns').querySelector(`tr[data-i="${c.lineas.length - 1}"] [data-k=cuenta]`)?.focus();
  };
  $('impL').onclick = () => importarLineas(c, pintar);
  $('ce').onsubmit = async ev => {
    ev.preventDefault();
    c.fecha = $('cf').value; c.descripcion = $('cd').value.trim();
    const lineas = c.lineas.filter(l => String(l.cuenta || '').trim() || num(l.debito) || num(l.credito))
      .map(l => limpiarCC({ cuenta: String(l.cuenta).trim(), tercero_id: l.tercero_id || '', detalle: String(l.detalle || '').trim(), debito: r2(num(l.debito)), credito: r2(num(l.credito)), cc1: l.cc1 || '', cc2: l.cc2 || '', cc3: l.cc3 || '', ...(conCartera(String(l.cuenta).trim()) && String(l.cruce || '').trim() ? { cruce: String(l.cruce).trim() } : {}), ...(conCartera(String(l.cuenta).trim()) && l.vence ? { vence: l.vence } : {}), ...(conCartera(String(l.cuenta).trim()) && l.sin_cruce && !String(l.cruce || '').trim() ? { sin_cruce: true } : {}), ...(l.conc ? { conc: l.conc } : {}), ...(l.nb ? { nb: l.nb } : {}), ...(l.activo ? { activo: l.activo, periodo: l.periodo } : {}) }, ccCfg()));
    // Cuentas con cartera: el abono va contra un documento pendiente del tercero (sin pasar su saldo); el cargo sin documento cruce toma este comprobante.
    const errCar = [], numC = id ? c.numero : siguienteComp(c.tipo), abonado = {};
    lineas.forEach((l, k) => {
      if (!conCartera(l.cuenta) || c.tipo === 'SI') return;
      if (esAbono(l)) {
        // Un saldo que quedó sin documento cruce (p. ej. saldo inicial sin número) se abona con cruce vacío.
        if (!l.cruce && !l.sin_cruce) { errCar.push(`Línea ${k + 1}: escoge la factura que abona (botón Pendientes).`); return; }
        const x = pendientesDe(l).find(o => (o.cruce || '') === (l.cruce || '') && (l.cruce || o.cuenta === l.cuenta)), v = num(l.debito) + num(l.credito), key = `${l.tercero_id}|${l.cuenta}|${l.cruce || ''}`;
        abonado[key] = r2((abonado[key] || 0) + v);
        if (!x) errCar.push(`Línea ${k + 1}: ${l.cruce || 'el saldo sin documento cruce'} no está pendiente para este tercero en la cuenta ${l.cuenta}.`);
        else if (abonado[key] > x.saldo + 0.009) errCar.push(`Línea ${k + 1}: el abono a ${l.cruce || 'ese saldo'} supera su saldo (${money(x.saldo)}).`);
      } else if (!l.cruce) { l.cruce = `${c.tipo} ${numC}`; if (!l.vence) l.vence = c.fecha; }
    });
    const errs = erroresComprobante({ ...c, lineas }, S.d.cuentas).concat(erroresCC(lineas, ccCfg(), centros()), errCar);
    if (errs.length) { $('ceErr').innerHTML = errs.slice(0, 8).map(esc).join('<br>') + (errs.length > 8 ? `<br>…y ${errs.length - 8} más.` : ''); $('ceErr').hidden = false; return; }
    $('ceErr').hidden = true; $('ceSave').disabled = true;
    try {
      const row = { empresa_id: S.eid, tipo: c.tipo, fecha: c.fecha, descripcion: c.descripcion, lineas };
      let g;
      if (id) g = await store.save('comprobantes', { ...row, id });
      else {
        try { g = await store.save('comprobantes', { ...row, numero: siguienteComp(c.tipo), estado: 'contabilizado' }); }
        catch (e) { await cargarEmpresa(); g = await store.save('comprobantes', { ...row, numero: siguienteComp(c.tipo), estado: 'contabilizado' }); }
      }
      await cargarEmpresa(); toast('Comprobante guardado.'); location.hash = c.volver || '#/comp/' + g.id;
    } catch (e) { $('ceErr').textContent = /comprobantes/.test(e.message) && /exist|schema|relation/i.test(e.message) ? 'Falta crear la tabla de comprobantes en Supabase (archivo supabase/004_comprobantes.sql).' : faltaSqlCC(e).message; $('ceErr').hidden = false; }
    finally { $('ceSave').disabled = false; }
  };
  pintar();
}

// Importa líneas desde un CSV (por ejemplo el balance de prueba exportado de Alegra o World Office).
function importarLineas(c, alTerminar) {
  const COLS_L = { cuenta: ['cuenta', 'codigo', 'codigocuenta', 'cuentacontable', 'codcuenta'], tercero: ['nit', 'tercero', 'identificacion', 'numeroidentificacion', 'documento', 'nittercero'],
    detalle: ['detalle', 'descripcion', 'concepto'], debito: ['debito', 'debitos', 'debe'], credito: ['credito', 'creditos', 'haber'], saldo: ['saldo', 'saldofinal', 'saldoactual', 'nuevosaldo'] };
  const f = dialogo(`<h2>Importar movimientos</h2><p>Guarda la hoja como <b>CSV</b>. Debe tener la cuenta y los valores, en columnas <b>Débito</b> y <b>Crédito</b> o en una sola columna <b>Saldo</b>. Por ejemplo:</p>
    <pre class="mono">Cuenta;NIT;Detalle;Débito;Crédito\n11100501;;Saldo banco;15.000.000;0\n31050501;;Capital;0;15.000.000</pre>
    <p class="hint">Si el archivo trae cuentas de grupo (1, 11, 1110…) y también sus auxiliares, solo se toman las auxiliares para no sumar dos veces. Con la columna Saldo, el valor positivo va a la naturaleza de la cuenta.</p>
    <input type="file" name="archivo" accept=".csv,text/csv" required><div id="ilPrev"></div>
    <label for="ilTer">Tercero para las filas sin NIT (o con un NIT que no está creado)</label><select id="ilTer" name="tercero">${optsTerceros(terceroEmpresa())}</select>
    <p class="hint">Cada línea del comprobante debe llevar tercero.</p>${pie('Importar')}`, async () => {
    const filas = f._filas; if (!filas?.length) throw new Error('Escoge un archivo con datos.');
    const idx = idxCuentas(), codigos = filas.map(x => x.cuenta), terDef = f.querySelector('[name=tercero]').value;
    const hojas = filas.filter(x => !codigos.some(o => o.length > x.cuenta.length && o.startsWith(x.cuenta)));
    let sinTercero = 0;
    const nuevas = hojas.map(x => {
      let d = parseValor(x.debito), k = parseValor(x.credito);
      if (x.saldo !== undefined && !x.debito && !x.credito) {
        const s = parseValor(x.saldo), nat = idx[x.cuenta]?.naturaleza || (/^[1567]/.test(x.cuenta) ? 'D' : 'C');
        if ((nat === 'D') === (s >= 0)) d = Math.abs(s); else k = Math.abs(s);
      }
      const neto = r2(d - k); d = neto > 0 ? neto : 0; k = neto < 0 ? -neto : 0;
      const nit = String(x.tercero || '').split('-')[0].replace(/\D/g, '');
      const t = nit ? S.d.terceros.find(y => y.numero === nit) : null;
      if (nit && !t) sinTercero++;
      return { cuenta: a8(x.cuenta), tercero_id: t?.id || terDef, detalle: [x.detalle, nit && !t ? `NIT ${nit}` : ''].filter(Boolean).join(' · ') || c.descripcion || '', debito: d || '', credito: k || '' };
    }).filter(l => l.debito || l.credito);
    c.lineas = c.lineas.filter(l => String(l.cuenta || '').trim() || num(l.debito) || num(l.credito)).concat(nuevas);
    alTerminar();
    toast(`${nuevas.length} líneas importadas.${sinTercero ? ` ${sinTercero} con un NIT que no está en Clientes (quedó en el detalle).` : ''}`);
  });
  f.querySelector('[name=archivo]').onchange = async ev => {
    const file = ev.target.files[0]; if (!file) return;
    let txt = await file.text(); if (txt.includes(String.fromCharCode(0xfffd))) txt = new TextDecoder('windows-1252').decode(await file.arrayBuffer());
    const rows = parseCSV(txt); const hi = rows.findIndex(r => r.some(h => COLS_L.cuenta.includes(norm(h))));
    const head = (rows[hi] || []).map(norm), map = {};
    for (const [k, alias] of Object.entries(COLS_L)) { const i = head.findIndex(h => alias.includes(h)); if (i >= 0) map[k] = i; }
    const ok = hi >= 0 && (map.debito !== undefined || map.credito !== undefined || map.saldo !== undefined);
    f._filas = ok ? rows.slice(hi + 1).map(r => Object.fromEntries(Object.entries(map).map(([k, i]) => [k, (r[i] || '').trim()]))).map(x => ({ ...x, cuenta: String(x.cuenta || '').replace(/\D/g, '') })).filter(x => x.cuenta) : null;
    $('ilPrev').innerHTML = !ok ? '<p class="err">No encontré la columna de cuenta y la de valores (Débito y Crédito, o Saldo). Revisa los títulos.</p>' : `<p class="hint">${f._filas.length} filas con cuenta. Columnas reconocidas: ${Object.keys(map).join(', ')}.</p>`;
  };
}

function vComp(m, id) {
  const c = compById(id);
  if (!c) { m.innerHTML = '<p>No se encontró el comprobante.</p>'; return; }
  const anulado = c.estado === 'anulado';
  const ms = asientoComprobante({ ...c, estado: 'contabilizado' });
  m.innerHTML = `<header class="vhead noprint"><div>${c.tipo === 'PN' ? '<a class="back" href="#/nominapagos">← Pagos de nómina</a>' : c.tipo === 'NB' ? '<a class="back" href="#/bancoops">← Operaciones bancarias</a>' : '<a class="back" href="#/comprobantes">← Comprobantes</a>'}<h2>${esc(nomComp(c))} ${anulado ? '<span class="tag bad">Anulado</span>' : ''}</h2></div>
    <div class="row"><button id="eliminar">Eliminar</button>${anulado ? '' : `<button id="anular">Anular</button><a class="btn" href="#/compeditar/${c.id}">Editar</a>`}<button class="primary" id="imprimir">Imprimir o PDF</button></div></header>
    <section class="panel stack">${hojaComp(c, ms)}</section>
    ${anulado ? `<p class="hint">Anulado${c.anulado_motivo ? `: ${esc(c.anulado_motivo)}` : ''}. No suma en los informes.</p>` : ''}`;
  $('imprimir').onclick = () => { $('print').innerHTML = hojaComp(c, ms, true); const t = document.title; document.title = `${nomComp(c)} - ${emp().nombre}`; window.print(); document.title = t; };
  $('eliminar').onclick = async () => {
    if (!await confirmar(`Eliminar ${esc(nomComp(c))}`, 'Se borra el comprobante con todos sus movimientos. Si es el último número, ese número se vuelve a usar. Esto no se puede deshacer.', 'Eliminar')) return;
    try { await store.remove('comprobantes', c.id); await cargarEmpresa(); if (compById(c.id)) throw new Error('No se pudo eliminar. Falta correr en Supabase el archivo supabase/028_eliminar_documentos.sql.'); toast(`${nomComp(c)} eliminado.`); location.hash = c.tipo === 'PN' ? '#/nominapagos' : c.tipo === 'NB' ? '#/bancoops' : '#/comprobantes'; } catch (e) { fail(e); }
  };
  if ($('anular')) $('anular').onclick = () => dialogo(`<h2>Anular ${esc(nomComp(c))}</h2><p>Sus movimientos dejan de sumar en el balance, el auxiliar y los estados financieros. El número no se vuelve a usar.</p>
    <div><label for="f_mot">Motivo</label><input id="f_mot" name="motivo" required maxlength="200"></div>${pie('Anular comprobante')}`, async fd => {
    const mot = String(fd.get('motivo')).trim(); if (!mot) throw new Error('Escribe el motivo.');
    await store.save('comprobantes', { id: c.id, estado: 'anulado', anulado_motivo: mot, anulado_en: new Date().toISOString() });
    await cargarEmpresa(); toast('Comprobante anulado.'); route();
  });
}
function hojaComp(c, ms, imprimir) {
  return `${cabInforme(TIPOS_COMP[c.tipo].nombre, `No. ${preInt(c.tipo)}${c.numero}<br><small>${fFecha(c.fecha)}</small>`)}
    ${c.descripcion ? `<p><b>Descripción:</b> ${esc(c.descripcion)}</p>` : ''}${imprimir && c.estado === 'anulado' ? '<p><b>ANULADO</b></p>' : ''}
    ${tablaAsiento(ms)}${imprimir ? '<div class="firmas"><span>Elaboró</span><span>Aprobó</span></div><p class="rep-small">Elaborado con AGAsoft.</p>' : ''}`;
}

/* ---------- Compras y gastos ---------- */
const compras = () => S.d?.compras || [];
const compraById = id => compras().find(c => c.id === id);
const nomCompra = c => c?.tipo ? `${TIPOS_COMPRA[c.tipo].nombre} ${c.numero != null ? preInt(c.tipo) + c.numero : ''}`.trim() : '';
const siguienteCompra = tipo => sigInt(tipo, compras().filter(c => c.tipo === tipo));
// A quién se le puede pagar con un egreso: proveedores, empleados y quien tenga saldos de nómina por pagar.
const tercerosEgreso = incluir => { const lab = new Set(movs().filter(mv => /^(2370|2380|2505|2510|2515|2520|2525)/.test(mv.cuenta)).map(mv => mv.tercero_id)); return [...S.d.terceros].filter(t => t.es_proveedor || t.id === incluir || esEmpleado(t.id) || lab.has(t.id) || compras().some(c => c.tercero_id === t.id)).sort((a, b) => a.nombre.localeCompare(b.nombre)); };
const refAplicacion = a => { if ('cruce' in a) return { ...a, ref: a.ref || a.cruce || 'saldo inicial' }; if (a.cuenta) return { ...a, ref: `${nomCta(a.cuenta)} (${a.cuenta})` }; const f = compraById(a.compra_id); return { ...a, ref: f ? `${TIPOS_COMPRA[f.tipo].corto} ${f.numero}${f.num_proveedor ? ' ' + f.num_proveedor : ''}` : '' }; };
const proveedores = (incluir) => [...S.d.terceros].filter(t => t.es_proveedor || t.id === incluir || compras().some(c => c.tercero_id === t.id)).sort((a, b) => a.nombre.localeCompare(b.nombre));
const cxp = () => cuentasPorPagar(compras(), hoy());
const ctasDe = re => cuentasAux().filter(c => re.test(c.codigo));
const optsCta = (lista, sel) => lista.map(c => `<option value="${c.codigo}" ${c.codigo === sel ? 'selected' : ''}>${c.codigo} ${esc(c.nombre)}</option>`).join('');

function vCompras(m, tipo) {
  const T = TIPOS_COMPRA[tipo]; if (!T) { location.replace('#/compras/FC'); return; }
  let q = '', anulados = false;
  const saldos = Object.fromEntries(cxp().map(x => [x.compra.id, x]));
  m.innerHTML = `<header class="vhead"><h2>${T.plural}</h2>${tipo === 'NA' ? '' : `<a class="btn primary" href="#/compranueva?tipo=${tipo}">${T.nuevo}</a>`}</header>
    <div class="row filters"><input id="q" type="search" placeholder="Buscar por número o proveedor"><label class="check"><input type="checkbox" id="anu"> Ver anulados</label></div>
    ${tipo === 'DS' ? `<p class="hint">Para compras a personas no obligadas a facturar.${feActiva() ? ' Se envía a la DIAN desde el documento (botón Enviar a la DIAN). Ya validado, se corrige con una nota de ajuste.' : ' Se envía a la DIAN cuando la empresa tenga la facturación electrónica conectada.'}</p>` : ''}
    ${tipo === 'NA' ? '<p class="hint">Corrigen un documento soporte electrónico ya validado por la DIAN: devolución, anulación, descuento o ajuste de precio. Se crean desde el documento soporte (botón Nota de ajuste).</p>' : ''}
    <section class="panel" id="lst"></section>`;
  const pintar = () => {
    const l = compras().filter(c => c.tipo === tipo && (anulados || c.estado !== 'anulado') && (!q || `${c.numero} ${c.num_proveedor} ${terc(c.tercero_id)?.nombre} ${terc(c.tercero_id)?.numero}`.toLowerCase().includes(q)))
      .sort((a, b) => b.fecha.localeCompare(a.fecha) || b.numero - a.numero);
    $('lst').innerHTML = l.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Fecha</th><th>Número</th><th>Proveedor</th>${tipo === 'FC' ? '<th>Factura del proveedor</th>' : ''}<th class="r">${tipo === 'CE' ? 'Pagado' : 'Neto a pagar'}</th>${tipo === 'CE' ? '' : '<th class="r">Saldo</th>'}<th></th></tr></thead><tbody>
      ${l.map(c => { const s = saldos[c.id]; return `<tr class="click ${c.estado === 'anulado' ? 'muted' : ''}" data-go="#/compra/${c.id}"><td class="nowrap">${fFecha(c.fecha)}</td><td class="mono"><a href="#/compra/${c.id}">${preInt(c.tipo)}${c.numero}</a></td><td>${esc(terc(c.tercero_id)?.nombre)}</td>${tipo === 'FC' ? `<td class="mono">${esc(c.num_proveedor)}</td>` : ''}
        <td class="r mono">${money(tipo === 'CE' ? totalEgreso(c) : c.neto)}</td>${tipo === 'CE' ? '' : `<td class="r mono">${s && s.saldo > 0.009 ? money(s.saldo) : ''}</td>`}
        <td>${c.estado === 'anulado' ? '<span class="tag bad">Anulado</span>' : s && s.saldo > 0.009 && s.diasVencida ? `<span class="tag bad">Vencida ${s.diasVencida} d</span>` : s && s.saldo <= 0.009 ? '<span class="tag ok">Pagada</span>' : ''}</td></tr>`; }).join('')}</tbody></table></div>`
      : q ? `<p class="muted">No hay ${T.plural.toLowerCase()} con ese filtro.</p>` : vacio(`Todavía no hay ${T.plural.toLowerCase()}.`);
  };
  $('q').oninput = () => { q = $('q').value.trim().toLowerCase(); pintar(); };
  $('anu').onchange = () => { anulados = $('anu').checked; pintar(); };
  pintar();
}

function vCompraEditor(m, { id, tipo, tercero, ref }) {
  let c, retGuardadas = {};
  if (id) {
    const x = compraById(id); if (!x) { m.innerHTML = '<p>No se encontró el documento.</p>'; return; }
    if (x.estado === 'anulado' || compraValidada(id)) { location.replace('#/compra/' + id); return; }
    c = JSON.parse(JSON.stringify(x)); tipo = x.tipo; retGuardadas = JSON.parse(JSON.stringify(x.retenciones || {}));
  } else if (tipo === 'NA') {
    // La nota de ajuste nace de un documento soporte electrónico validado: copia el proveedor, las líneas y las retenciones.
    const ds = ref && compraById(ref);
    if (!ds || ds.tipo !== 'DS' || !compraValidada(ds.id)) { m.innerHTML = '<section class="panel"><p class="muted">La nota de ajuste se crea desde un documento soporte electrónico ya validado por la DIAN: ábrelo y usa el botón <b>Nota de ajuste</b>.</p><a class="btn" href="#/compras/DS">Ver documentos soporte</a></section>'; return; }
    c = { ...JSON.parse(JSON.stringify(ds)), id: undefined, numero: undefined, tipo: 'NA', fecha: hoy(), ref_id: ds.id, concepto: '2', electronica: true, observaciones: '', aplicaciones: [], anticipo: 0 };
  } else {
    if (!TIPOS_COMPRA[tipo]) tipo = 'FC';
    const f = ref && compraById(ref), t = terc(f?.tercero_id || tercero);
    c = { empresa_id: S.eid, tipo, fecha: hoy(), vence: '', tercero_id: t?.id || '', num_proveedor: '', observaciones: '',
      electronica: tipo === 'DS', lineas: [{ cuenta: '', descripcion: '', base: '', iva_pct: '0' }], retefuente_pct: num(t?.ret_compra_fuente_pct), reteiva_pct: num(t?.ret_compra_iva_pct), reteica_milaje: num(t?.ret_compra_ica_milaje), cuenta_retefuente: '',
      cuenta_pago: param().bancos, aplicaciones: f ? [{ compra_id: f.id, valor: Math.max(0, cxp().find(x => x.compra.id === f.id)?.saldo || 0) }] : [], anticipo: 0 };
  }
  // Borrador armado desde otro módulo (por ejemplo, la compra de un activo fijo).
  let activoLink = null;
  if (!id && S.compraBorrador && tipo !== 'NA') { const b = S.compraBorrador; S.compraBorrador = null; activoLink = b.alGuardar || null; c = { ...c, ...b.campos, tipo }; const t = terc(c.tercero_id); if (t) Object.assign(c, { retefuente_pct: num(t.ret_compra_fuente_pct), reteiva_pct: num(t.ret_compra_iva_pct), reteica_milaje: num(t.ret_compra_ica_milaje) }); }
  const T = TIPOS_COMPRA[tipo], esCE = tipo === 'CE';
  const pagado = !esCE && id && compras().some(e => e.tipo === 'CE' && e.estado !== 'anulado' && (e.aplicaciones || []).some(a => a.compra_id === id));
  const RET_C = { retefuente: ['krfC', 'krf'], reteiva: ['kriC', 'kri'], reteica: ['kricaC', 'krica'] };
  // Sin el módulo de inventario las compras van por cuenta (salvo una compra vieja que ya tenga líneas por producto).
  const prodsInv = conInv() || (c.lineas || []).some(l => l.producto_id) ? S.d.productos.filter(p => p.activo !== false && esInventariable(p)) : [];
  const optsBod = sel => bodegas().map(b => `<option value="${b.id}" ${b.id === (sel || '') ? 'selected' : ''}>${esc(b.codigo)} · ${esc(b.nombre)}</option>`).join('');
  const prodPorId = id => S.d.productos.find(p => p.id === id);
  m.innerHTML = `<header class="vhead"><div><a class="back" href="#/compras/${tipo}">← ${T.plural}</a><h2>${id ? `Editar ${esc(nomCompra(c))}` : T.nuevo}</h2>
    <p class="sub">${esCE ? 'Pago a un proveedor, a un empleado o a una entidad de seguridad social: escoge lo que se paga o registra un anticipo.' : tipo === 'DS' ? 'Compra a una persona no obligada a facturar. Se contabiliza al guardar.' : tipo === 'NA' ? 'Corrige el documento soporte: ajusta las líneas al valor que se devuelve, descuenta o anula. Se contabiliza al revés del documento soporte y luego se envía a la DIAN.' : 'Factura electrónica que te envió el proveedor. Se contabiliza al guardar.'}</p></div></header>
  <form id="ke" class="stack" novalidate>
    <section class="panel grid-doc">
      <div class="span2"><label for="prv">${esCE ? 'Pagado a' : 'Proveedor'}</label><div class="row nowrap"><select id="prv" required><option value="">${esCE ? 'Escoge el proveedor, el empleado o la entidad…' : 'Escoge el proveedor…'}</option>${(esCE ? tercerosEgreso(c.tercero_id) : proveedores(c.tercero_id)).map(t => `<option value="${t.id}" ${t.id === c.tercero_id ? 'selected' : ''}>${esc(t.nombre)} · ${esc(fmtNit(t.numero))}</option>`).join('')}</select>
        <button type="button" id="newPrv">+ Nuevo</button></div></div>
      <div><label for="kf">Fecha</label><input id="kf" type="date" value="${c.fecha}" required></div>
      ${esCE ? `<div><label for="kp">Forma de pago <a class="hint" href="#/formaspago">Configurar</a></label><select id="kp">${optsContado(fCompra(), id ? c.cuenta_pago : '')}</select></div>` :
        `<div><label for="kfp">Forma de pago <a class="hint" href="#/formaspago">Configurar</a></label><select id="kfp">${fCompra().map(f => `<option value="${f.id}" ${f.id === formaDe(fCompra(), !c.cuenta_pago, c.cuenta_pago).id ? 'selected' : ''}>${esc(f.nombre)}${f.credito ? '' : ` · ${esc(f.cuenta)}`}</option>`).join('')}</select></div>
        <div><label for="kv">Vence</label><input id="kv" type="date" value="${c.vence || ''}"></div>
        ${tipo === 'FC' ? `<div><label for="knp">Número de la factura del proveedor</label><input id="knp" class="mono" maxlength="40" value="${esc(c.num_proveedor)}" placeholder="FE-1234"></div>` : ''}
        ${tipo === 'DS' ? `<div><label for="kelTxt">Clase</label><input id="kelTxt" value="${c.electronica ? 'Electrónico (se envía a la DIAN)' : 'Interno (no se envía)'}" disabled></div>` : ''}
        ${tipo === 'NA' ? `<div><label>Documento soporte que ajusta</label><p class="mono">${esc(nomCompra(compraById(c.ref_id) || {}))} · ${esc(numeroDianCompra(c.ref_id) || '')}</p></div>
          <div class="span2"><label for="kcon">Concepto (DIAN)</label><select id="kcon">${CONCEPTOS_NA.map(([k, t]) => `<option value="${k}" ${String(c.concepto) === k ? 'selected' : ''}>${k} · ${esc(t)}</option>`).join('')}</select></div>` : ''}`}
      <div><label>Número interno</label><p class="mono">${id ? c.numero : `${siguienteCompra(tipo)} (al guardar)`}</p></div>
    </section>
    ${panelCC(esCE ? 'Sin centro propio, cada pago sigue el centro de la factura que paga.' : undefined)}
    ${esCE ? `<section class="panel stack"><h3>Lo que paga</h3><div id="aplK"></div>
      <div class="grid2"><div><label for="kant">Anticipo a proveedor (cuenta ${esc(param().anticipos_prov || '')})</label><input id="kant" type="number" min="0" step="0.01" class="mono" value="${num(c.anticipo) || ''}"><p class="hint">Pago que se cruza después con la factura del proveedor.</p></div></div></section>
    <section class="panel stack"><div class="vhead"><div><h3>Pago directo a una cuenta</h3><p class="hint">Para pagar algo sin factura pendiente: la cuenta va al débito y el banco o la caja al crédito, con el tercero del egreso.</p></div><button type="button" id="addD">+ Agregar línea</button></div>
      <datalist id="ctasD">${optsLista(cuentasAux())}</datalist><div id="dirK"></div></section>` :
    `<section class="panel stack"><div class="vhead"><h3>Conceptos</h3><button type="button" id="addK">+ Agregar línea</button></div>
      <datalist id="prodsK">${prodsInv.map(p => `<option value="${esc(p.codigo)} · ${esc(p.nombre)}">`).join('')}</datalist>
      <datalist id="ctasK">${optsLista(cuentasAux().filter(x => CLASES_COMPRA.some(p => x.codigo.startsWith(p))))}</datalist>
      <div class="tbl-wrap"><table class="tbl items comp"><thead><tr>${prodsInv.length ? '<th>Producto</th>' : ''}<th>Cuenta</th><th>Descripción</th><th class="r">Cantidad</th><th class="r">Costo unitario</th><th class="r">Valor antes de IVA</th><th class="r">IVA %</th>${ccCfg().activo ? '<th>Centro de costo</th>' : ''}<th class="r">Total</th><th></th></tr></thead><tbody id="kl"></tbody></table></div>
      ${prodsInv.length ? '<p class="hint">Cada línea lleva <b>producto o cuenta</b>, no los dos. Con producto, la compra entra al inventario de la bodega escogida y va a su cuenta 14; con cuenta, va a un gasto, costo o activo, y puedes poner cantidad y costo unitario o escribir el valor directo.</p>' : ''}
      ${pagado ? '<p class="hint">Esta factura ya tiene pagos. Si cambias los valores, revisa el egreso.</p>' : ''}</section>`}
    <section class="panel grid-doc">
      <div class="span2 c-obs"><label for="kob">Observaciones</label>${esCE ? '<p class="hint">La primera línea es el detalle del movimiento de caja o banco en la contabilización.</p>' : ''}<textarea id="kob" rows="3" maxlength="1000">${esc(c.observaciones)}</textarea></div>
      ${esCE ? '' : `<div class="span2 ret"><h3>Retenciones que la empresa practica</h3><div class="grid3">
        ${campoRet('compra', 'retefuente', ['krfC', 'krf'], c)}${campoRet('compra', 'reteiva', ['kriC', 'kri'], c)}${campoRet('compra', 'reteica', ['kricaC', 'krica'], c)}</div></div>`}
      <div class="span2 totbox" id="ktot"></div>
    </section>
    <section class="panel stack"><h3>Contabilización</h3><div id="kas"></div></section>
    <div class="err" id="kErr" hidden></div>
    <div class="row end sticky-actions"><span class="spacer"></span><a class="btn ghost" href="${id ? '#/compra/' + id : '#/compras/' + tipo}">Cancelar</a><button type="submit" class="primary" id="kSave">Guardar y contabilizar</button></div>
  </form>`;
  selectTercero($('prv'), 'proveedor', t => `${t.nombre} · ${fmtNit(t.numero)}`);
  if (esCE) {
    c.lineas = (c.lineas || []).filter(l => l.cuenta || num(l.base)).map(l => ({ cuenta: l.cuenta || '', descripcion: l.descripcion || '', base: l.base || '' }));
    const pintarDir = () => {
      $('dirK').innerHTML = c.lineas.length ? `<div class="tbl-wrap"><table class="tbl items comp"><thead><tr><th>Cuenta</th><th>Detalle</th><th class="r">Valor</th><th></th></tr></thead><tbody>
        ${c.lineas.map((l, i) => `<tr data-i="${i}"><td data-l="Cuenta"><input data-k="cuenta" list="ctasD" class="mono" autocomplete="off" value="${esc(l.cuenta ? `${l.cuenta} ${nomCta(l.cuenta)}` : '')}" placeholder="Ej. 51359501"></td>
          <td data-l="Detalle"><input data-k="descripcion" maxlength="200" value="${esc(l.descripcion)}"></td>
          <td data-l="Valor"><input data-k="base" type="number" min="0" step="0.01" class="mono r" value="${l.base}"></td>
          <td><button type="button" class="ghost sm" data-del="${i}" aria-label="Quitar">✕</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">Sin pagos directos.</p>';
    };
    $('dirK').addEventListener('input', ev => { const el = ev.target, tr = el.closest('tr[data-i]'); if (!tr) return; const l = c.lineas[+tr.dataset.i], k = el.dataset.k;
      l[k] = k === 'cuenta' ? el.value.trim().split(' ')[0] : k === 'base' ? el.value : el.value; resumen(); });
    $('dirK').addEventListener('click', ev => { const b = ev.target.closest('[data-del]'); if (b) { c.lineas.splice(+b.dataset.del, 1); pintarDir(); resumen(); } });
    $('addD').onclick = () => { c.lineas.push({ cuenta: '', descripcion: '', base: '' }); pintarDir(); $('dirK').querySelector(`tr[data-i="${c.lineas.length - 1}"] [data-k=cuenta]`)?.focus(); };
    pintarDir();
  }
  const leer = () => {
    c.tercero_id = $('prv').value; c.fecha = $('kf').value; c.observaciones = $('kob').value.trim();
    if (esCE) { c.cuenta_pago = $('kp').value; c.anticipo = num($('kant').value); c.lineas ||= []; }
    else {
      c.vence = $('kv').value || ''; if ($('knp')) c.num_proveedor = $('knp').value.trim();
      if ($('kcon')) c.concepto = $('kcon').value;
      if ($('kfp')) { const f = fCompra().find(x => x.id === $('kfp').value) || fCompra()[0]; c.cuenta_pago = f.credito ? '' : f.cuenta; }
      c.retenciones = leerRet('compra', RET_C, r2((c.lineas || []).reduce((s2, l) => s2 + num(l.base), 0)), retGuardadas);
      Object.assign(c, { retefuente_pct: num($('krf').value), reteiva_pct: num($('kri').value), reteica_milaje: num($('krica').value) });
      Object.assign(c, totalesCompra(c.lineas, c));
    }
  };
  const resumen = () => {
    leer();
    if (esCE) {
      const t = totalEgreso(c);
      $('ktot').innerHTML = `<dl class="tot"><dt class="strong">Total pagado</dt><dd class="mono big">${money(t)}</dd></dl><p class="hint letras">${enLetras(t)}</p>`;
    } else {
      $('ktot').innerHTML = `<dl class="tot"><dt>Subtotal</dt><dd class="mono">${money(c.base)}</dd>${c.iva ? `<dt>IVA</dt><dd class="mono">${money(c.iva)}</dd>` : ''}<dt class="strong">Total</dt><dd class="mono strong">${money(c.total)}</dd>
        ${c.retefuente ? `<dt>Retefuente</dt><dd class="mono">−${money(c.retefuente)}</dd>` : ''}${c.reteiva ? `<dt>ReteIVA</dt><dd class="mono">−${money(c.reteiva)}</dd>` : ''}${c.reteica ? `<dt>ReteICA</dt><dd class="mono">−${money(c.reteica)}</dd>` : ''}
        <dt class="strong">Neto a pagar</dt><dd class="mono big">${money(c.neto)}</dd></dl>`;
      c.lineas.forEach((l, i) => { const x = m.querySelector(`[data-kt="${i}"]`); if (x) x.textContent = money(r2(num(l.base) * (1 + num(l.iva_pct) / 100))); const b = m.querySelector(`[data-kb="${i}"]`); if (b) b.textContent = money(l.base); });
    }
    $('kas').innerHTML = tablaAsiento(asientoTmp());
  };
  const asientoTmp = () => asientoCompra({ ...c, id: c.id || 'nuevo', numero: c.numero || siguienteCompra(tipo), estado: 'contabilizado', aplicaciones: (c.aplicaciones || []).filter(a => num(a.valor)).map(refAplicacion) }, emp()?.contabilidad, tarifasIva(emp()?.contabilidad), { compras: compras(), productos: S.d.productos });
  const pintarLineas = () => {
    const cols = (prodsInv.length ? 9 : 8) + (ccCfg().activo ? 1 : 0);
    $('kl').innerHTML = c.lineas.map((l, i) => {
      const pr = esLineaProducto(l), p = pr && prodPorId(l.producto_id), conCta = !pr && String(l.cuenta || '').trim();
      return `<tr data-i="${i}" class="${pr ? 'lin-prod' : ''}">
      ${prodsInv.length ? `<td data-l="Producto"><input data-k="producto" list="prodsK" class="w-cod" autocomplete="off" value="${p ? `${esc(p.codigo)} · ${esc(p.nombre)}` : ''}" placeholder="Código o nombre" aria-label="Producto" ${conCta ? 'disabled title="La línea ya tiene cuenta: bórrala para escoger un producto"' : ''}>
        ${pr ? `<select data-k="bodega_id" class="sm-sel" aria-label="Bodega">${optsBod(l.bodega_id)}</select>` : ''}</td>` : ''}
      <td data-l="Cuenta"><input data-k="cuenta" list="ctasK" class="mono w-cod" autocomplete="off" value="${esc(l.cuenta)}" placeholder="${pr ? '' : 'Código o nombre'}" aria-label="Cuenta" ${pr ? 'disabled title="La da la bodega del producto"' : ''}><small class="hint" data-n="${i}">${esc(l.cuenta ? nomCta(l.cuenta) : '')}</small></td>
      <td data-l="Descripción" class="c-desc"><input data-k="descripcion" maxlength="200" value="${esc(l.descripcion)}" aria-label="Descripción"></td>
      <td data-l="Cantidad"><input data-k="cantidad" type="number" min="0" step="any" class="r mono w-num" value="${num(l.cantidad) || ''}" aria-label="Cantidad">${p ? `<small class="hint">${esc(p.unidad || '')}</small>` : ''}</td>
      <td data-l="Costo unitario"><input data-k="costo" type="number" min="0" step="any" class="r mono w-val" value="${num(l.costo) || ''}" aria-label="Costo unitario" ${pr ? '' : 'placeholder="Opcional"'}></td>
      <td data-l="Valor">${pr ? `<span class="mono r blk" data-kb="${i}">${money(l.base)}</span>` : `<input data-k="base" type="number" min="0" step="0.01" class="r mono w-val" value="${num(l.base) || ''}" aria-label="Valor antes de IVA">`}</td>
      <td data-l="IVA %"><select data-k="iva_pct" class="w-num" aria-label="IVA %">${optsIva(l.iva_pct)}</select></td>
      ${ccCfg().activo ? `<td data-l="Centro de costo" class="c-cc">${btnCC(l.cc, i, pr && tieneDist(p?.cc) ? p.cc : c.cc)}</td>` : ''}
      <td class="r mono c-tot" data-l="Total" data-kt="${i}"></td>
      <td class="c-del"><button type="button" class="ghost" data-del="${i}" aria-label="Quitar línea">✕</button></td></tr>`; }).join('') || `<tr><td colspan="${cols}" class="muted">Sin líneas.</td></tr>`;
    resumen();
  };
  const pintarApl = () => {
    const tid = $('prv').value;
    const pend = cuentasPorPagar(compras().filter(x => x.id !== c.id), hoy()).filter(x => x.compra.tercero_id === tid && (x.saldo > 0.009 || c.aplicaciones.some(a => a.compra_id === x.compra.id)));
    // Saldos de nómina por pagar a este tercero (salarios, aportes, prestaciones), sin contar este mismo egreso.
    const lab = tid ? porPagarLaboral(movs().filter(mv => mv.doc_id !== c.id), tid) : [];
    // Saldos de proveedores que dejaron los comprobantes (saldos iniciales, notas de contabilidad).
    const otros = tid ? carteraViva('pagar', null, c.id || '__nuevo').filter(x => String(x.id).includes('|') && x.tercero_id === tid && (x.saldo > 0.009 || c.aplicaciones.some(a => 'cruce' in a && a.cuenta === x.cuenta && normCruce(a.cruce) === normCruce(x.cruce)))) : [];
    const esOtro = (a, x) => 'cruce' in a && a.cuenta === x.cuenta && normCruce(a.cruce) === normCruce(x.cruce);
    c.aplicaciones = c.aplicaciones.filter(a => 'cruce' in a ? otros.some(x => esOtro(a, x)) : a.cuenta ? lab.some(x => x.cuenta === a.cuenta) : pend.some(x => x.compra.id === a.compra_id));
    const tablaOtros = otros.length ? `<h3>Saldos iniciales y otros documentos</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Documento</th><th>Fecha</th><th>Vence</th><th class="r">Saldo</th><th class="r">Valor que paga</th></tr></thead><tbody>
      ${otros.map(x => { const a = c.aplicaciones.find(y => esOtro(y, x)), k = esc(`${x.cuenta}|${x.cruce}`); return `<tr><td class="mono"><a href="${x.href}">${esc(x.doc)}</a></td><td>${fFecha(x.fecha)}</td><td>${fFecha(x.vence)}${x.dias > 0 ? ` <span class="tag bad">${x.dias} d</span>` : ''}</td><td class="r mono">${money(x.saldo)}</td>
        <td class="r"><div class="row nowrap end"><button type="button" class="ghost sm" data-ctodo="${k}" data-saldo="${x.saldo}" data-doc="${esc(x.doc)}">Todo</button><input type="number" min="0" step="0.01" class="r mono w-val" data-capl="${k}" data-doc="${esc(x.doc)}" value="${a ? num(a.valor) : ''}" aria-label="Valor que paga a ${esc(x.doc)}"></div></td></tr>`; }).join('')}
      </tbody></table></div>` : '';
    const tabla = pend.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Documento</th><th>Fecha</th><th>Vence</th><th class="r">Saldo</th><th class="r">Valor que paga</th></tr></thead><tbody>
      ${pend.map(x => { const a = c.aplicaciones.find(y => y.compra_id === x.compra.id); return `<tr><td class="mono">${esc(TIPOS_COMPRA[x.compra.tipo].corto)} ${x.compra.numero}${x.compra.num_proveedor ? ` · ${esc(x.compra.num_proveedor)}` : ''}</td><td>${fFecha(x.compra.fecha)}</td><td>${fFecha(x.compra.vence)}${x.diasVencida ? ` <span class="tag bad">${x.diasVencida} d</span>` : ''}</td><td class="r mono">${money(x.saldo)}</td>
        <td class="r"><div class="row nowrap end"><button type="button" class="ghost sm" data-todo="${x.compra.id}" data-saldo="${x.saldo}">Todo</button><input type="number" min="0" step="0.01" class="r mono w-val" data-apl="${x.compra.id}" value="${a ? num(a.valor) || '' : ''}" aria-label="Valor que paga"></div></td></tr>`; }).join('')}
      </tbody></table></div>` : '';
    const tablaLab = lab.length ? `<h3>Nómina y seguridad social por pagar</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Cuenta</th><th>Concepto</th><th class="r">Saldo</th><th class="r">Valor que paga</th></tr></thead><tbody>
      ${lab.map(x => { const a = c.aplicaciones.find(y => y.cuenta === x.cuenta); return `<tr><td class="mono">${x.cuenta}</td><td>${esc(nomCta(x.cuenta))}</td><td class="r mono">${money(x.saldo)}</td>
        <td class="r"><div class="row nowrap end"><button type="button" class="ghost sm" data-ltodo="${x.cuenta}" data-saldo="${x.saldo}">Todo</button><input type="number" min="0" step="0.01" class="r mono w-val" data-lab="${x.cuenta}" value="${a ? num(a.valor) || '' : ''}" aria-label="Valor que paga"></div></td></tr>`; }).join('')}
      </tbody></table></div>` : '';
    $('aplK').innerHTML = !tid ? '<p class="muted">Escoge a quién se le paga para ver lo que tiene pendiente.</p>' : !pend.length && !lab.length && !otros.length ? '<p class="muted">No tiene facturas ni saldos de nómina pendientes. Puedes registrar el valor como anticipo.</p>' : tabla + tablaOtros + tablaLab;
    resumen();
  };
  if (esCE) {
    const ponOtro = (k, v, docTxt) => { const [cuenta, ...r] = k.split('|'), cruce = r.join('|'); c.aplicaciones = c.aplicaciones.filter(a => !('cruce' in a && a.cuenta === cuenta && normCruce(a.cruce) === normCruce(cruce))); if (v > 0) c.aplicaciones.push({ cuenta, cruce, valor: v, ref: String(docTxt || cruce).split(' · ')[0] }); };
    $('aplK').addEventListener('input', ev => { const o = ev.target.closest('[data-capl]'); if (o) { ponOtro(o.dataset.capl, num(o.value), o.dataset.doc); resumen(); return; } });
    $('aplK').addEventListener('click', ev => { const o = ev.target.closest('[data-ctodo]'); if (o) { ponOtro(o.dataset.ctodo, num(o.dataset.saldo), o.dataset.doc); pintarApl(); } });
    $('aplK').addEventListener('input', ev => { if (ev.target.closest('[data-capl]')) return; const l = ev.target.closest('[data-lab]'); if (l) { c.aplicaciones = c.aplicaciones.filter(a => 'cruce' in a || a.cuenta !== l.dataset.lab); if (num(l.value)) c.aplicaciones.push({ cuenta: l.dataset.lab, valor: num(l.value) }); resumen(); return; } const i = ev.target.closest('[data-apl]'); if (!i) return; const id2 = i.dataset.apl; c.aplicaciones = c.aplicaciones.filter(a => a.compra_id !== id2); if (num(i.value)) c.aplicaciones.push({ compra_id: id2, valor: num(i.value) }); resumen(); });
    $('aplK').addEventListener('click', ev => { if (ev.target.closest('[data-ctodo]')) return; const lb = ev.target.closest('[data-ltodo]'); if (lb) { c.aplicaciones = c.aplicaciones.filter(a => 'cruce' in a || a.cuenta !== lb.dataset.ltodo).concat([{ cuenta: lb.dataset.ltodo, valor: num(lb.dataset.saldo) }]); pintarApl(); return; } const b = ev.target.closest('[data-todo]'); if (!b) return; c.aplicaciones = c.aplicaciones.filter(a => a.compra_id !== b.dataset.todo).concat([{ compra_id: b.dataset.todo, valor: num(b.dataset.saldo) }]); pintarApl(); });
    $('prv').onchange = pintarApl;
    pintarApl();
  } else {
    $('kl').addEventListener('input', ev => {
      const el = ev.target, tr = el.closest('tr[data-i]'); if (!tr || !el.dataset.k) return;
      if (el.tagName === 'SELECT' || el.dataset.k === 'producto') return;
      const i = Number(tr.dataset.i), l = c.lineas[i]; l[el.dataset.k] = el.dataset.k === 'cuenta' ? el.value.trim().split(' ')[0] : el.value;
      if (el.dataset.k === 'cuenta') {
        m.querySelector(`[data-n="${tr.dataset.i}"]`).textContent = l.cuenta ? nomCta(l.cuenta) : '';
        // Con cuenta no se escoge producto (y al revés).
        const pi = tr.querySelector('[data-k=producto]'); if (pi) pi.disabled = !!l.cuenta;
      }
      if (esLineaProducto(l)) c.lineas[i] = lineaProducto(l, bodegaDe(l.bodega_id));
      // Línea por cuenta: con costo unitario, el valor es cantidad × costo (sin cantidad cuenta 1); si se escribe el valor a mano, se quita el costo.
      else if (el.dataset.k === 'cantidad' || el.dataset.k === 'costo') { if (num(l.costo)) { l.base = String(r2((num(l.cantidad) || 1) * num(l.costo))); const bi = tr.querySelector('[data-k=base]'); if (bi) bi.value = l.base; } }
      else if (el.dataset.k === 'base' && num(l.costo)) { l.costo = ''; const ci = tr.querySelector('[data-k=costo]'); if (ci) ci.value = ''; }
      resumen();
    });
    $('kl').addEventListener('change', ev => {
      const el = ev.target, tr = el.closest('tr[data-i]'); if (!tr) return;
      const i = Number(tr.dataset.i), l = c.lineas[i];
      if (el.dataset.k === 'producto') {
        const txt = el.value.trim(), cod = txt.split(' · ')[0].trim().toLowerCase();
        const p = txt && (prodsInv.find(x => x.codigo.toLowerCase() === cod) || prodsInv.find(x => `${x.codigo} · ${x.nombre}`.toLowerCase() === txt.toLowerCase()) || prodsInv.find(x => x.nombre.toLowerCase().includes(txt.toLowerCase())));
        if (!p) { const { producto_id, bodega_id, cantidad, costo, ...resto } = l; c.lineas[i] = { ...resto, cuenta: '', base: '' }; return pintarLineas(); }
        const u = [...c.lineas].reverse().find(x => x !== l && esLineaProducto(x));
        c.lineas[i] = lineaProducto({ ...l, producto_id: p.id, descripcion: l.producto_id === p.id ? l.descripcion : p.nombre, iva_pct: String(num(p.iva_pct)), bodega_id: p.bodega_id || l.bodega_id || u?.bodega_id || bodegas()[0].id }, bodegaDe(p.bodega_id || l.bodega_id || u?.bodega_id));
        pintarLineas(); return tr.parentElement?.querySelector(`tr[data-i="${i}"] [data-k=cantidad]`)?.focus();
      }
      if (el.tagName !== 'SELECT') return;
      if (el.dataset.k === 'bodega_id') { c.lineas[i] = lineaProducto({ ...l, bodega_id: el.value }, bodegaDe(el.value)); return pintarLineas(); }
      l.iva_pct = el.value; resumen();
    });
    $('kl').addEventListener('click', ev => {
      const cb = ev.target.closest('[data-ccl]'); if (cb) { const i = Number(cb.dataset.ccl); return dialogoDist(`Centro de costo · línea ${i + 1}`, c.lineas[i].cc, d => { c.lineas[i].cc = d; pintarLineas(); }); }
      const b = ev.target.closest('[data-del]'); if (!b) return; c.lineas.splice(Number(b.dataset.del), 1); pintarLineas(); });
    // Línea nueva vacía: se escoge producto o cuenta.
    $('addK').onclick = () => { const u = c.lineas.at(-1) || {}; c.lineas.push({ cuenta: '', descripcion: '', base: '', iva_pct: u.iva_pct || '0' }); pintarLineas(); $('kl').querySelector(`tr[data-i="${c.lineas.length - 1}"] [data-k=${prodsInv.length ? 'producto' : 'cuenta'}]`)?.focus(); };
    ligarRet('compra', RET_C, () => r2((c.lineas || []).reduce((s2, l) => s2 + num(l.base), 0)));
    $('prv').onchange = () => {
      // Al escoger el proveedor se proponen sus retenciones y su plazo.
      const t = terc($('prv').value); if (!t || id) return resumen();
      $('krf').value = num(t.ret_compra_fuente_pct) || ''; $('kri').value = num(t.ret_compra_iva_pct) || ''; $('krica').value = num(t.ret_compra_ica_milaje) || ''; syncRet('compra', RET_C);
      if (t.plazo_dias > 0 && !$('kv').value) $('kv').value = sumarDias($('kf').value || hoy(), t.plazo_dias);
      resumen();
    };
    pintarLineas();
  }
  if ($('ccGen')) editorDist($('ccGen'), c.cc, d => { c.cc = d; if (esCE) resumen(); else pintarLineas(); });
  $('ke').addEventListener('input', ev => { if (!ev.target.closest('#kl,#aplK,#ccGen')) resumen(); });
  $('ke').addEventListener('change', ev => { if (!ev.target.closest('#kl,#aplK,#ccGen') && ev.target.id !== 'prv') resumen(); });
  $('newPrv').onclick = () => formTercero({}, async t => { await cargarEmpresa(); const sel = $('prv'); sel.insertAdjacentHTML('beforeend', `<option value="${t.id}">${esc(t.nombre)} · ${esc(fmtNit(t.numero))}</option>`); sel.value = t.id; sel.dispatchEvent(new Event('change')); }, 'proveedor');
  $('ke').onsubmit = async ev => {
    ev.preventDefault(); leer();
    if (!esCE) c.lineas = c.lineas.filter(l => esLineaProducto(l) || String(l.cuenta || '').trim() || String(l.descripcion || '').trim() || num(l.base)).map(l => esLineaProducto(l)
      ? (({ producto_id, bodega_id, cantidad, costo, cuenta, base }) => ({ producto_id, bodega_id: bodega_id || '', cantidad, costo, cuenta, descripcion: String(l.descripcion || '').trim(), base, iva_pct: num(l.iva_pct), ...ccLinea(l) }))(lineaProducto(l, bodegaDe(l.bodega_id)))
      : { cuenta: String(l.cuenta).trim(), descripcion: String(l.descripcion || '').trim(), base: r2(num(l.base)), iva_pct: num(l.iva_pct), ...(num(l.costo) ? { cantidad: num(l.cantidad) || 1, costo: num(l.costo) } : {}), ...ccLinea(l) });
    else c.aplicaciones = c.aplicaciones.filter(a => num(a.valor) > 0).map(a => refAplicacion({ ...(a.cuenta ? { cuenta: a.cuenta } : { compra_id: a.compra_id }), valor: r2(num(a.valor)) }));
    if (esCE) {
      const lab = porPagarLaboral(movs().filter(mv => mv.doc_id !== c.id), c.tercero_id);
      for (const a of c.aplicaciones) {
        const s = a.cuenta ? lab.find(x => x.cuenta === a.cuenta) : cuentasPorPagar(compras().filter(x => x.id !== c.id), hoy()).find(x => x.compra.id === a.compra_id);
        if (s && a.valor > s.saldo + 0.009) { $('kErr').textContent = `El pago a ${a.ref} supera su saldo (${money(s.saldo)}).`; $('kErr').hidden = false; return; }
      }
    }
    const errs = erroresCompra({ ...c, tipo }, S.d.cuentas, S.d.productos);
    if (tipo === 'NA') { const ds = compraById(c.ref_id), disp = ds ? ajustableDS(ds, compras(), c.id) : 0; if (num(c.total) > disp + 0.001) errs.push(`La nota de ajuste (${money(c.total)}) supera lo que queda por ajustar del documento soporte (${money(disp)}).`); }
    if (ccCfg().activo) {
      errs.push(...erroresDist(c.cc, ccCfg(), centros(), 'Centro de costo general'), ...(esCE ? [] : c.lineas).flatMap((l, i) => erroresDist(l.cc, ccCfg(), centros(), `Línea ${i + 1}`)));
      if (!errs.length) { const f = errSinCentro(asientoTmp()); if (f) errs.push(f); }
    }
    if (errs.length) { $('kErr').innerHTML = errs.slice(0, 8).map(esc).join('<br>'); $('kErr').hidden = false; if (!esCE) pintarLineas(); return; }
    $('kErr').hidden = true; $('kSave').disabled = true;
    try {
      // La bodega principal se crea la primera vez que se usa.
      if (!esCE && c.lineas.some(l => esLineaProducto(l) && !l.bodega_id)) { const b = await asegurarBodega(); const id0 = b?.id || bodegas()[0].id; c.lineas.forEach(l => { if (esLineaProducto(l) && !l.bodega_id) l.bodega_id = id0; }); }
      const t = esCE ? { base: 0, iva: 0, retefuente: 0, reteiva: 0, reteica: 0, total: totalEgreso(c), neto: totalEgreso(c) } : totalesCompra(c.lineas, c);
      const row = { empresa_id: S.eid, tipo, fecha: c.fecha, vence: esCE ? null : (c.vence || null), tercero_id: c.tercero_id, num_proveedor: c.num_proveedor || '', observaciones: c.observaciones || '',
        lineas: esCE ? (c.lineas || []).filter(l => l.cuenta || num(l.base)).map(l => ({ cuenta: l.cuenta, descripcion: l.descripcion || '', base: r2(num(l.base)) })) : c.lineas, retefuente_pct: num(c.retefuente_pct), reteiva_pct: num(c.reteiva_pct), reteica_milaje: num(c.reteica_milaje), cuenta_retefuente: c.cuenta_retefuente || '', retenciones: esCE ? {} : (c.retenciones || {}),
        cuenta_pago: c.cuenta_pago || '', aplicaciones: esCE ? c.aplicaciones : [], anticipo: esCE ? r2(num(c.anticipo)) : 0, ...t,
        // El centro general solo se envía si la empresa usa centros de costo (requiere 035_centros_documentos.sql).
        ...(ccCfg().activo || tieneDist(c.cc) ? { cc: normDist(c.cc) } : {}),
        // Documento soporte electrónico y nota de ajuste (requiere 040_documento_soporte_electronico.sql).
        ...(tipo === 'DS' && (c.electronica || 'electronica' in (compraById(id) || {})) ? { electronica: !!c.electronica } : {}),
        ...(tipo === 'NA' ? { electronica: true, ref_id: c.ref_id, concepto: String(c.concepto) } : {}) };
      let g;
      if (id) g = await store.save('compras', { ...row, id });
      else {
        try { g = await store.save('compras', { ...row, numero: siguienteCompra(tipo), estado: 'contabilizado' }); }
        catch (e) { if (/compras/.test(e.message) && /exist|schema|relation/i.test(e.message)) throw e; await cargarEmpresa(); g = await store.save('compras', { ...row, numero: siguienteCompra(tipo), estado: 'contabilizado' }); }
      }
      // El proveedor queda marcado como tal.
      const t2 = terc(c.tercero_id); if (t2 && !t2.es_proveedor && !esEmpleado(t2.id)) { try { await store.save('terceros', { id: t2.id, es_proveedor: true }); } catch (_) {} }
      if (activoLink && !id) { try { await activoLink(g); } catch (_) {} }
      await cargarEmpresa(); toast('Guardado y contabilizado.'); location.hash = '#/compra/' + g.id;
    } catch (e) { $('kErr').textContent = /electronica|ref_id|concepto|compras_tipo_check/.test(e.message) ? 'Falta correr en Supabase el archivo supabase/040_documento_soporte_electronico.sql (documento soporte electrónico).' : /'cc'|column.*\bcc\b|\bcc\b.*column/i.test(e.message) ? 'Falta correr en Supabase el archivo supabase/035_centros_documentos.sql (centros de costo en documentos).' : /compras|es_proveedor/.test(e.message) && /exist|schema|relation|column/i.test(e.message) ? 'Falta crear la tabla de compras en Supabase (archivo supabase/006_compras.sql).' : e.message; $('kErr').hidden = false; }
    finally { $('kSave').disabled = false; }
  };
}

function hojaCompra(c, imprimir) {
  const t = terc(c.tercero_id), T = TIPOS_COMPRA[c.tipo];
  const s = c.tipo === 'CE' ? null : cxp().find(x => x.compra.id === c.id);
  return `${cabInforme(T.nombre, `No. ${preInt(c.tipo)}${c.numero}<br><small>${fFecha(c.fecha)}</small>`)}
    <div class="grid2"><div><b>${c.tipo === 'CE' ? 'Pagado a' : 'Proveedor'}:</b> ${esc(t?.nombre)}<br><span class="muted">${esc(docId(t))}</span></div>
    <div>${c.tipo === 'NA' ? `<b>Ajusta:</b> ${esc(nomCompra(compraById(c.ref_id) || {}))}${numeroDianCompra(c.ref_id) ? ` <span class="mono">(${esc(numeroDianCompra(c.ref_id))})</span>` : ''}<br><b>Concepto:</b> ${esc(CONCEPTOS_NA.find(x => x[0] === String(c.concepto))?.[1] || '')}<br>` : ''}${c.electronica && numeroDianCompra(c.id) ? `<b>Número DIAN:</b> <span class="mono">${esc(numeroDianCompra(c.id))}</span><br>` : ''}${c.num_proveedor ? `<b>Factura del proveedor:</b> <span class="mono">${esc(c.num_proveedor)}</span><br>` : ''}${c.vence ? `<b>Vence:</b> ${fFecha(c.vence)}<br>` : ''}${c.tipo === 'CE' ? `<b>Forma de pago:</b> ${esc(nomForma(fCompra(), false, c.cuenta_pago))}` : `<b>Forma de pago:</b> ${esc(nomForma(fCompra(), !c.cuenta_pago, c.cuenta_pago))}`}</div></div>
    ${c.tipo === 'CE' ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Concepto</th><th class="r">Valor</th></tr></thead><tbody>
        ${(c.aplicaciones || []).map(a => `<tr><td>Pago ${esc(a.ref || '')}</td><td class="r mono">${money(a.valor)}</td></tr>`).join('')}${num(c.anticipo) ? `<tr><td>Anticipo</td><td class="r mono">${money(c.anticipo)}</td></tr>` : ''}${(c.lineas || []).map(l => `<tr><td><span class="mono">${esc(l.cuenta)}</span> ${esc(nomCta(l.cuenta))}${l.descripcion ? ' · ' + esc(l.descripcion) : ''}</td><td class="r mono">${money(l.base)}</td></tr>`).join('')}
        <tr class="strong"><td>Total pagado</td><td class="r mono">${money(totalEgreso(c))}</td></tr></tbody></table></div><p class="hint letras">${enLetras(totalEgreso(c))}</p>`
    : `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Cuenta</th><th>Descripción</th><th class="r">Valor</th><th class="r">IVA</th><th class="r">Total</th></tr></thead><tbody>
        ${(c.lineas || []).map(l => { const iva = r2(num(l.base) * num(l.iva_pct) / 100), p = esLineaProducto(l) && S.d.productos.find(x => x.id === l.producto_id); return `<tr><td class="mono">${esc(l.cuenta)}</td><td>${p ? `<span class="mono">${esc(p.codigo)}</span> ` : ''}${esc(l.descripcion)}${p ? `<br><small class="muted">${cantTxt(l.cantidad, fmtEmp())} ${esc(p.unidad)} × ${money(l.costo)} · ${esc(bodegaDe(l.bodega_id)?.nombre || '')}</small>` : ''}</td><td class="r mono">${money(l.base)}</td><td class="r mono">${iva ? money(iva) : ''}</td><td class="r mono">${money(num(l.base) + iva)}</td></tr>`; }).join('')}</tbody></table></div>
      <dl class="tot"><dt>Subtotal</dt><dd class="mono">${money(c.base)}</dd>${num(c.iva) ? `<dt>IVA</dt><dd class="mono">${money(c.iva)}</dd>` : ''}<dt class="strong">Total</dt><dd class="mono strong">${money(c.total)}</dd>
        ${num(c.retefuente) ? `<dt>Retefuente ${num(c.retefuente_pct)}%</dt><dd class="mono">−${money(c.retefuente)}</dd>` : ''}${num(c.reteiva) ? `<dt>ReteIVA ${num(c.reteiva_pct)}%</dt><dd class="mono">−${money(c.reteiva)}</dd>` : ''}${num(c.reteica) ? `<dt>ReteICA ${num(c.reteica_milaje)}‰</dt><dd class="mono">−${money(c.reteica)}</dd>` : ''}
        <dt class="strong">Neto a pagar</dt><dd class="mono big">${money(c.neto)}</dd>${s ? `<dt>Pagado</dt><dd class="mono">${money(s.pagado)}</dd><dt class="strong">Saldo</dt><dd class="mono strong">${money(s.saldo)}</dd>` : ''}</dl>`}
    ${c.observaciones ? `<p><b>Observaciones:</b> ${esc(c.observaciones)}</p>` : ''}${imprimir && c.estado === 'anulado' ? '<p><b>ANULADO</b></p>' : ''}
    ${imprimir ? `<h3>Contabilización</h3>${tablaAsiento(asientoCompra({ ...c, estado: 'contabilizado' }, emp()?.contabilidad, tarifasIva(emp()?.contabilidad), { compras: compras(), productos: S.d.productos }))}<div class="firmas"><span>Elaboró</span><span>${c.tipo === 'CE' ? 'Recibí conforme' : 'Aprobó'}</span></div><p class="rep-small">Elaborado con AGAsoft.</p>` : ''}`;
}
function vCompra(m, id) {
  const c = compraById(id); if (!c) { m.innerHTML = '<p>No se encontró el documento.</p>'; return; }
  const anulado = c.estado === 'anulado', T = TIPOS_COMPRA[c.tipo];
  const s = c.tipo === 'CE' ? null : cxp().find(x => x.compra.id === id);
  const pagos = compras().filter(e => e.tipo === 'CE' && e.estado !== 'anulado' && (e.aplicaciones || []).some(a => a.compra_id === id));
  const validada = c.electronica && compraValidada(id), notasNA = compras().filter(n => n.tipo === 'NA' && n.ref_id === id);
  m.innerHTML = `<header class="vhead noprint"><div><a class="back" href="#/compras/${c.tipo}">← ${T.plural}</a><h2>${esc(nomCompra(c))} ${anulado ? '<span class="tag bad">Anulado</span>' : ''}</h2></div>
    <div class="row">${!anulado && s && s.saldo > 0.009 ? `<a class="btn" href="#/compranueva?tipo=CE&ref=${id}">Pagar</a>` : ''}${c.tipo === 'DS' && validada ? `<a class="btn" href="#/compranueva?tipo=NA&ref=${id}">Nota de ajuste</a>` : ''}${validada ? '' : `<button id="eliminar">Eliminar</button>${anulado ? '' : `<button id="anular">Anular</button><a class="btn" href="#/compraeditar/${id}">Editar</a>`}`}<button class="primary" id="imprimir">Imprimir o PDF</button></div></header>
    <section class="panel stack">${hojaCompra(c)}</section>
    ${c.electronica && !anulado && (feActiva() || enviosCompra(id).length) ? panelDianCompra(c) : ''}
    ${notasNA.length ? `<section class="panel stack noprint"><h3>Notas de ajuste</h3><div class="tbl-wrap"><table class="tbl"><tbody>${notasNA.map(n => `<tr class="click" data-go="#/compra/${n.id}"><td>${fFecha(n.fecha)}</td><td><a href="#/compra/${n.id}">Nota de ajuste ${n.numero}</a></td><td>${esc(CONCEPTOS_NA.find(x => x[0] === String(n.concepto))?.[1] || '')}</td><td class="r mono">${money(n.total)}</td><td>${compraValidada(n.id) ? '<span class="tag ok">Validada</span>' : '<span class="tag">Sin enviar</span>'}</td></tr>`).join('')}</tbody></table></div></section>` : ''}
    <section class="panel stack noprint"><h3>Contabilización</h3>${tablaAsiento(asientoCompra({ ...c, estado: 'contabilizado' }, emp()?.contabilidad, tarifasIva(emp()?.contabilidad), { compras: compras(), productos: S.d.productos }))}${anulado ? `<p class="hint">Anulado${c.anulado_motivo ? `: ${esc(c.anulado_motivo)}` : ''}. No suma en los informes.</p>` : ''}</section>
    ${pagos.length ? `<section class="panel stack noprint"><h3>Pagos</h3><div class="tbl-wrap"><table class="tbl"><tbody>${pagos.map(e => `<tr class="click" data-go="#/compra/${e.id}"><td>${fFecha(e.fecha)}</td><td><a href="#/compra/${e.id}">Egreso ${e.numero}</a></td><td class="r mono">${money(e.aplicaciones.find(a => a.compra_id === id).valor)}</td></tr>`).join('')}</tbody></table></div></section>` : ''}`;
  $('imprimir').onclick = () => { $('print').innerHTML = hojaCompra(c, true); const t = document.title; document.title = `${nomCompra(c)} - ${emp().nombre}`; window.print(); document.title = t; };
  if ($('dsEnviar')) $('dsEnviar').onclick = async () => {
    const x = datosDS(c), errs = erroresDS(x);
    if (errs.length) return fail(new Error(errs.join(' ')));
    if (!await confirmar(`Enviar ${esc(nomCompra(c))} a la DIAN`, 'Se envía a la DIAN por Factus. Si la DIAN lo valida, queda con su código (CUDS) y ya no se puede modificar, anular ni eliminar: se corrige con una nota de ajuste.', 'Enviar')) return;
    const b = $('dsEnviar'); b.disabled = true; b.textContent = 'Enviando…';
    try {
      const r = await store.fe('enviar_compra', { compra_id: c.id, tipo: c.tipo, prefijo: numDian(c.tipo).prefijo, body: jsonDS(x) });
      await cargarEmpresa(); route();
      if (r.error_guardar) fail(new Error(r.error_guardar));
      else if (r.estado === 'aceptado') toast(`${nomCompra(c)} validado por la DIAN.${(r.avisos || []).length ? ' ' + r.avisos.join(' ') : ''}`); else fail(new Error(`La DIAN no validó el documento. ${[r.mensaje, ...(r.errores || []), ...(r.avisos || [])].filter(Boolean).join(' ')}`));
    } catch (e) { fail(e); b.disabled = false; b.textContent = 'Enviar a la DIAN'; }
  };
  if ($('eliminar')) $('eliminar').onclick = async () => {
    if (pagos.length) return toast('Este documento tiene pagos. Elimina o anula primero el comprobante de egreso.', true);
    if (notasNA.length) return toast('Este documento soporte tiene notas de ajuste. Elimina primero las notas.', true);
    if (!await confirmar(`Eliminar ${esc(nomCompra(c))}`, `Se borra el documento con su contabilización${c.tipo === 'CE' ? ' y las facturas que pagaba vuelven a quedar pendientes' : ''}. Si es el último número, ese número se vuelve a usar. Esto no se puede deshacer.`, 'Eliminar')) return;
    try { await store.remove('compras', c.id); await cargarEmpresa(); if (compraById(c.id)) throw new Error('No se pudo eliminar. Falta correr en Supabase el archivo supabase/028_eliminar_documentos.sql.'); toast(`${nomCompra(c)} eliminado.`); location.hash = '#/compras/' + c.tipo; } catch (e) { fail(e); }
  };
  if ($('anular')) $('anular').onclick = () => {
    if (pagos.length) return toast('Este documento tiene pagos. Anula primero el comprobante de egreso.', true);
    dialogo(`<h2>Anular ${esc(nomCompra(c))}</h2><p>Sus movimientos dejan de sumar en los informes${c.tipo === 'CE' ? ' y las facturas que pagaba vuelven a quedar pendientes' : ''}. El número no se vuelve a usar.</p>
    <div><label for="f_mot">Motivo</label><input id="f_mot" name="motivo" required maxlength="200"></div>${pie('Anular')}`, async fd => {
      const mot = String(fd.get('motivo')).trim(); if (!mot) throw new Error('Escribe el motivo.');
      await store.save('compras', { id: c.id, estado: 'anulado', anulado_motivo: mot, anulado_en: new Date().toISOString() });
      await cargarEmpresa(); toast('Documento anulado.'); route();
    });
  };
}

function vCxp(m) {
  const items = carteraViva('pagar').filter(x => x.saldo > 0.009);
  vSaldos(m, { titulo: 'Cuentas por pagar', quien: 'Proveedor', quienes: 'proveedores', vacio: 'No hay facturas de proveedor pendientes de pago.', archivo: `cuentas-por-pagar-${emp().nit}-${hoy()}.csv`, abonos: 'Pagos', ajustes: 'Ajustes', items, clave: 'cxp' });
}

function vProveedores(m) {
  let q = '';
  m.innerHTML = `<header class="vhead"><h2>Proveedores</h2><button class="primary" id="nuevo">Nuevo proveedor</button></header>
    <div class="row filters"><input id="q" type="search" placeholder="Buscar por nombre o documento"></div><section class="panel" id="lst"></section>`;
  const saldos = {}; for (const x of cxp()) saldos[x.compra.tercero_id] = r2((saldos[x.compra.tercero_id] || 0) + x.saldo);
  const pintar = () => {
    const l = proveedores().filter(t => !q || `${t.nombre} ${t.numero}`.toLowerCase().includes(q));
    $('lst').innerHTML = l.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nombre</th><th>Documento</th><th>Ciudad</th><th class="r">Por pagar</th><th></th></tr></thead><tbody>
      ${l.map(t => `<tr><td>${esc(t.nombre)}${entidadesDe(t).map(k => ` <span class="tag">${esc(ENTIDADES_SS.find(x => x[0] === k)?.[1] || k)}</span>`).join('')}</td><td class="mono">${esc(docId(t))}</td><td>${esc(t.ciudad)}</td><td class="r mono">${saldos[t.id] > 0.009 ? money(saldos[t.id]) : ''}</td>
        <td class="r nowrap"><a class="btn ghost sm" href="#/compranueva?tipo=FC&tercero=${t.id}">Registrar factura</a><button class="ghost sm" data-ed="${t.id}">Editar</button></td></tr>`).join('')}</tbody></table></div>`
      : `<p class="muted">${q ? 'Ningún proveedor coincide.' : 'Todavía no hay proveedores. Un cliente también puede ser proveedor: edítalo y marca "Es proveedor".'}</p>`;
  };
  $('q').oninput = () => { q = $('q').value.trim().toLowerCase(); pintar(); };
  $('nuevo').onclick = () => formTercero({}, null, 'proveedor');
  $('lst').onclick = ev => { const b = ev.target.closest('[data-ed]'); if (b) formTercero(terc(b.dataset.ed), null, 'proveedor'); };
  pintar();
}

// Convierte un <select> en un campo donde se escribe para buscar (nombre o NIT). El select sigue siendo el valor real.
let nBuscable = 0;
// opc.crear(texto) → { id, nombre } crea el registro cuando lo buscado no está en la lista (botón "Crear").
function selectBuscable(sel, opc = {}) {
  if (!sel || sel._buscable) return; sel._buscable = true;
  const lid = 'sb' + (++nBuscable), inp = document.createElement('input');
  inp.type = 'search'; inp.className = 'sel-busca'; inp.autocomplete = 'off'; inp.setAttribute('list', lid);
  inp.placeholder = sel.options[0]?.value === '' ? sel.options[0].text : 'Escribe para buscar…';
  if (sel.id) { inp.id = sel.id + '_q'; const lab = document.querySelector(`label[for="${sel.id}"]`); if (lab) lab.htmlFor = inp.id; }
  inp.required = sel.required; sel.required = false; sel.hidden = true;
  const dl = document.createElement('datalist'); dl.id = lid;
  const opciones = () => [...sel.options].filter(o => o.value);
  const llenar = () => { dl.innerHTML = opciones().map(o => `<option value="${esc(o.text)}"></option>`).join(''); };
  const sync = () => { const o = sel.selectedOptions[0]; inp.value = o && o.value ? o.text : ''; inp.setCustomValidity(''); };
  const elegir = () => {
    const q = inp.value.trim().toLowerCase();
    if (!q) { inp.setCustomValidity(''); if (sel.value) { sel.value = ''; sel.dispatchEvent(new Event('change')); } return; }
    const ops = opciones(), o = ops.find(x => x.text.toLowerCase() === q) || (ops.filter(x => x.text.toLowerCase().includes(q)).length === 1 ? ops.find(x => x.text.toLowerCase().includes(q)) : null);
    if (!o) { inp.setCustomValidity('Escoge uno de la lista.'); verCrear(); return; }
    inp.setCustomValidity(''); inp.value = o.text; verCrear();
    if (sel.value !== o.value) { sel.value = o.value; sel.dispatchEvent(new Event('change', { bubbles: true })); }
  };
  // Lo escrito no está en la lista: botón para crearlo ahí mismo.
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'ghost sm sb-crear'; btn.hidden = true;
  const sinMatch = () => { const q = inp.value.trim().toLowerCase(); return q.length > 1 && !opciones().some(x => x.text.toLowerCase().includes(q)); };
  const verCrear = () => { if (!opc.crear) return; const s = sinMatch(); btn.hidden = !s; if (s) btn.textContent = `+ Crear "${inp.value.trim().slice(0, 30)}"`; };
  btn.onclick = async () => {
    const r = await opc.crear(inp.value.trim()); if (!r) return;
    if (![...sel.options].some(o => o.value === r.id)) sel.add(new Option(r.nombre, r.id));
    sel.value = r.id; sync(); btn.hidden = true; sel.dispatchEvent(new Event('change', { bubbles: true }));
  };
  inp.addEventListener('input', () => { if (opciones().some(x => x.text === inp.value)) elegir(); else verCrear(); });
  inp.addEventListener('change', elegir);
  sel.addEventListener('change', () => { sync(); verCrear(); });
  new MutationObserver(() => { llenar(); sync(); }).observe(sel, { childList: true });
  sel.after(inp, dl); if (opc.crear) dl.after(btn); llenar(); sync();
}
// Buscador de terceros con "Crear" cuando no aparece: abre la ficha del tercero con lo escrito (nombre o número)
// y, al guardarlo, queda escogido. modo: 'cliente' | 'proveedor'.
function selectTercero(sel, modo = 'cliente', texto = t => t.nombre) {
  selectBuscable(sel, { crear: q => new Promise(res => {
    const digitos = q.replace(/[.\s-]/g, '');
    const pre = /^\d{5,}$/.test(digitos) ? { numero: digitos } : { razon_social: q, nombre: q };
    formTercero(pre, async t => { await cargarEmpresa(); res({ id: t.id, nombre: texto(t) }); }, modo);
    $('dlg').addEventListener('close', () => res(null), { once: true });
  }) });
}

/* ---------- Importar plantillas (datos descargados de la DIAN con el token) ---------- */
function vImportar(m, solo) {
  if (solo && !PLANTILLAS[solo]) solo = '';
  m.innerHTML = `<header class="vhead"><div><h2>${solo ? 'Plantilla de ' + PLANTILLAS[solo].titulo.toLowerCase() : 'Importar plantillas'}</h2><p class="sub">${solo === 'saldos' ? 'Monta los saldos iniciales de la empresa desde Excel: llena la plantilla, guárdala como CSV y súbela.' : 'Carga en AGAsoft las facturas de venta, las facturas de compra y los terceros que la empresa ya tiene en la DIAN.'}</p></div></header>
    <section class="panel stack" ${solo ? 'hidden' : ''}><h3>Cómo se hace</h3><ol class="steps-list">
      <li>Con el <b>token de la DIAN</b> de la empresa, entra al catálogo de facturación electrónica y descarga en Excel los documentos <b>emitidos</b> (ventas) y <b>recibidos</b> (compras) del periodo.</li>
      <li>Descarga aquí la plantilla de AGAsoft que corresponda y pasa los datos a sus columnas, sin cambiar los títulos de la primera fila. Puedes dejar los dos ejemplos como guía y borrarlos al final.</li>
      <li>En Excel guarda la plantilla como <b>CSV</b> y súbela aquí. AGAsoft revisa todo y te muestra qué va a cargar antes de guardar nada.</li></ol>
      <p class="hint">Sube primero los terceros si los tienes. Si no, las facturas crean los clientes y proveedores que falten con el NIT y el nombre de la plantilla. Lo que ya existe (misma factura o mismo tercero) no se duplica.</p></section>
    ${solo && solo !== 'saldos' ? '<p class="hint">Con el token de la DIAN descarga los documentos, pásalos a esta plantilla, guárdala como CSV y súbela. <a href="#/importar">Ver los pasos</a>.</p>' : ''}
    ${Object.entries(PLANTILLAS).filter(([k]) => !solo || k === solo).map(([k, p]) => `<section class="panel stack"><header class="vhead"><h3>${p.titulo}</h3><div class="row"><button data-plt="${k}">Descargar plantilla</button>
      <label class="btn primary">Subir CSV<input type="file" accept=".csv,text/csv" data-sub="${k}" hidden></label></div></header>
      <p class="hint">${p.ayuda}</p><p class="hint">Columnas: ${p.cols.map(c => c[2] ? `<b>${esc(c[1])}</b>` : esc(c[1])).join(' · ')}. Las de negrilla son obligatorias.</p><div id="prev_${k}"></div></section>`).join('')}`;
  m.querySelectorAll('[data-plt]').forEach(b => b.onclick = () => descargar(PLANTILLAS[b.dataset.plt].archivo, csvPlantilla(b.dataset.plt), false));
  m.querySelectorAll('[data-sub]').forEach(inp => inp.onchange = async () => {
    const cual = inp.dataset.sub, file = inp.files[0]; inp.value = ''; if (!file) return;
    let txt = await file.text(); if (txt.includes(String.fromCharCode(0xfffd))) txt = new TextDecoder('windows-1252').decode(await file.arrayBuffer());
    previaImport(cual, parseCSV(txt));
  });
}
function previaImport(cual, rows) {
  const out = $('prev_' + cual);
  if (cual === 'saldos') return previaSaldos(out, rows);
  const { filas, faltan } = leerFilas(cual, rows);
  if (faltan.length) { out.innerHTML = `<p class="err">No encontré las columnas: ${faltan.map(esc).join(', ')}. Usa la plantilla de AGAsoft sin cambiar los títulos.</p>`; return; }
  if (!filas.length) { out.innerHTML = '<p class="err">El archivo no tiene filas con datos.</p>'; return; }
  const ctx = { terceros: S.d.terceros, documentos: S.d.documentos, cuentas: S.d.cuentas, productos: S.d.productos, compras: compras() };
  const r = cual === 'terceros' ? prepararTerceros(filas, ctx) : cual === 'ventas' ? prepararVentas(filas, ctx) : prepararCompras(filas, ctx, totalesCompra);
  const total = r.docs.reduce((s, d) => s + num((d.doc || d.compra).total), 0);
  const nomT = n => r.terceros.find(t => t.numero === n)?.nombre || S.d.terceros.find(t => t.numero === n)?.nombre || n;
  const listos = cual === 'terceros' ? r.terceros.length + r.marcar.length : r.docs.length;
  out.innerHTML = `<div class="stack imp-prev">
    <p><b>${listos}</b> ${cual === 'terceros' ? 'terceros listos' : 'documentos listos'}${cual !== 'terceros' ? ` por <b>${money(total)}</b>` : ''}${cual !== 'terceros' && r.terceros.length ? ` y <b>${r.terceros.length}</b> terceros nuevos` : ''}.${r.errores.length ? ` <span class="tag bad">${r.errores.length} con problemas</span>` : ''}</p>
    ${r.docs.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Documento</th><th>Fecha</th><th>Tercero</th><th class="r">Total</th></tr></thead><tbody>
      ${r.docs.slice(0, 50).map(d => { const x = d.doc || d.compra; return `<tr><td class="mono">${esc(d.doc ? `${x.prefijo} ${x.numero}` : `${x.tipo} ${x.num_proveedor}`)}</td><td>${fFecha(x.fecha)}</td><td>${esc(nomT(d.tercero))}</td><td class="r mono">${money(x.total)}</td></tr>`; }).join('')}
      </tbody></table></div>${r.docs.length > 50 ? `<p class="hint">Y ${r.docs.length - 50} más.</p>` : ''}` : ''}
    ${cual === 'terceros' && r.terceros.length ? `<p class="hint">Nuevos: ${r.terceros.slice(0, 20).map(t => esc(t.nombre)).join(', ')}${r.terceros.length > 20 ? '…' : ''}</p>` : ''}
    ${r.errores.length ? `<details class="imp-err" open><summary>No se importan (${r.errores.length})</summary><ul>${r.errores.slice(0, 100).map(e => `<li>${esc(e)}</li>`).join('')}</ul></details>` : ''}
    <div class="row end"><button class="primary" id="go_${cual}" ${listos ? '' : 'disabled'}>Importar ${listos}</button></div></div>`;
  $('go_' + cual).onclick = async () => {
    const b = $('go_' + cual); b.disabled = true; b.textContent = 'Importando…';
    try { const res = await ejecutarImport(cual, r); await cargarEmpresa(); route(); toast(res, /problema/.test(res)); }
    catch (e) { fail(e); b.disabled = false; b.textContent = `Importar ${listos}`; }
  };
}
// Primer nivel que falta en el plan para una cuenta (grupo 2, cuenta 4, subcuenta 6 o la auxiliar de 8).
const faltaPrimero = cod => [2, 4, 6, 8].map(n => cod.slice(0, n)).find(c => !idxCuentas()[c]) || cod;
// Saldos iniciales desde la plantilla: un comprobante SI que debe cuadrar.
function previaSaldos(out, rows) {
  const { filas, faltan } = leerFilas('saldos', rows);
  if (faltan.length) { out.innerHTML = `<p class="err">No encontré las columnas: ${faltan.map(esc).join(', ')}. Usa la plantilla de AGAsoft sin cambiar los títulos.</p>`; return; }
  if (!filas.length) { out.innerHTML = '<p class="err">El archivo no tiene filas con datos.</p>'; return; }
  const r = prepararSaldos(filas, { terceros: S.d.terceros, cuentas: S.d.cuentas });
  const nomT = n => r.terceros.find(t => t.numero === n)?.nombre || S.d.terceros.find(t => t.numero === n)?.nombre || n;
  const nomC = c => r.cuentasNuevas.find(x => x.codigo === c)?.nombre || nomCta(c);
  const yaSI = comps().some(c => c.tipo === 'SI' && c.estado !== 'anulado');
  const defF = `${Number(hoy().slice(0, 4)) - 1}-12-31`;
  const ok = r.lineas.length && !r.diferencia;
  out.innerHTML = `<div class="stack imp-prev">
    <p><b>${r.lineas.length}</b> líneas · débitos <b>${money(r.debito)}</b> · créditos <b>${money(r.credito)}</b>${r.diferencia ? ` · <span class="tag bad">No cuadra: diferencia ${money(r.diferencia)}</span>` : ' · <span class="tag">Cuadra</span>'}${r.terceros.length ? ` · ${r.terceros.length} terceros nuevos` : ''}${r.cuentasNuevas.length ? ` · ${r.cuentasNuevas.length} cuentas nuevas` : ''}</p>
    ${yaSI ? '<p class="aviso">La empresa ya tiene un comprobante de saldos iniciales. Este se crea aparte: revisa que no dupliques saldos.</p>' : ''}
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Cuenta</th><th>Nombre</th><th>Tercero</th><th class="r">Débito</th><th class="r">Crédito</th></tr></thead><tbody>
      ${r.lineas.slice(0, 80).map(l => `<tr><td class="mono">${l.cuenta}</td><td>${esc(nomC(l.cuenta))}${r.cuentasNuevas.some(x => x.codigo === l.cuenta) ? ' <span class="tag">Nueva</span>' : ''}</td><td>${esc(nomT(l.tercero))}</td><td class="r mono">${valor(l.debito)}</td><td class="r mono">${valor(l.credito)}</td></tr>`).join('')}
    </tbody></table></div>${r.lineas.length > 80 ? `<p class="hint">Y ${r.lineas.length - 80} líneas más.</p>` : ''}
    ${r.faltantes.length ? `<div class="panel stack imp-faltan"><div><h4>Cuentas que no están en el plan de cuentas (${r.faltantes.length})</h4><p class="hint">Créalas aquí sin salir de la importación. Si también falta la subcuenta o la cuenta mayor, primero se crea esa. Al guardar, la revisión se vuelve a hacer sola.</p></div>
      <div class="tbl-wrap"><table class="tbl"><tbody>${r.faltantes.map(f => { const sig = faltaPrimero(f.cuenta); return `<tr><td class="mono">${f.cuenta}</td><td>${esc(f.nombre) || '<span class="muted">Sin nombre en la plantilla</span>'}</td>
        <td class="r nowrap">${sig === f.cuenta ? `<button class="sm" data-crea="${f.cuenta}">Crear cuenta</button>` : `<span class="hint">Falta la ${esc(nivelDe(sig).toLowerCase())} ${sig}</span> <button class="sm" data-crea="${sig}">Crear ${sig}</button>`}</td></tr>`; }).join('')}</tbody></table></div></div>` : ''}
    ${r.errores.length ? `<details class="imp-err" open><summary>No se importan (${r.errores.length})</summary><ul>${r.errores.slice(0, 100).map(e => `<li>${esc(e)}</li>`).join('')}</ul></details>` : ''}
    ${r.diferencia ? '<p class="err">El comprobante no cuadra. Corrige la plantilla (o las filas que no se importan) para que débitos y créditos sean iguales.</p>' : ''}
    <div class="row end"><div><label for="siF">Fecha de los saldos</label><input id="siF" type="date" value="${defF}"></div><button class="primary" id="go_saldos" ${ok ? '' : 'disabled'}>Crear saldos iniciales</button></div></div>`;
  out.querySelectorAll('[data-crea]').forEach(b => b.onclick = () => {
    const cod = b.dataset.crea, f = r.faltantes.find(x => x.cuenta === cod);
    formCuenta({}, cod, { nombre: f?.nombre || '', alGuardar: () => previaSaldos(out, rows) });
  });
  $('go_saldos').onclick = async () => {
    const b = $('go_saldos'), fecha = $('siF').value; if (!fecha) return toast('Escoge la fecha de los saldos.', true);
    b.disabled = true; b.textContent = 'Creando…';
    try {
      const ids = new Map(S.d.terceros.map(t => [t.numero, t.id]));
      // Quien queda con saldo en una cuenta de cartera débito es cliente; en una crédito, proveedor (para cobrarle o pagarle después).
      const idx = { ...idxCuentas(), ...Object.fromEntries(r.cuentasNuevas.map(c => [c.codigo, c])) };
      const natC = cod => { for (let n = cod.length; n > 0; n -= n > 2 ? 2 : 1) if (idx[cod.slice(0, n)]?.naturaleza) return idx[cod.slice(0, n)].naturaleza; return /^[1567]/.test(cod) ? 'D' : 'C'; };
      const rol = num => { const ls = r.lineas.filter(l => l.tercero === num && manejaCartera(l.cuenta, idx)); return { es_cliente: ls.some(l => natC(l.cuenta) === 'D'), es_proveedor: ls.some(l => natC(l.cuenta) === 'C') }; };
      for (const t of S.d.terceros) { const rl = rol(t.numero); if ((rl.es_cliente && !t.es_cliente) || (rl.es_proveedor && !t.es_proveedor)) await store.save('terceros', { id: t.id, es_cliente: t.es_cliente || rl.es_cliente, es_proveedor: t.es_proveedor || rl.es_proveedor }); }
      for (const t of r.terceros) { const rl = rol(t.numero); const g = await store.save('terceros', { empresa_id: S.eid, tipo_id: t.tipo_id, numero: t.numero, dv: t.dv, nombre: t.nombre, tipo_persona: t.tipo_persona, razon_social: t.razon_social || '', primer_nombre: t.primer_nombre || '', segundo_nombre: t.segundo_nombre || '', primer_apellido: t.primer_apellido || '', segundo_apellido: t.segundo_apellido || '', direccion: '', ciudad: '', telefono: '', correo: '', es_cliente: rl.es_cliente, es_proveedor: rl.es_proveedor, plazo_dias: 0, responsable_iva: false, retefuente_pct: 0, reteiva_pct: 0, reteica_milaje: 0 }); ids.set(t.numero, g.id); }
      for (const c of r.cuentasNuevas) await store.save('cuentas', { empresa_id: S.eid, codigo: c.codigo, nombre: c.nombre, naturaleza: c.naturaleza, activa: true });
      await cargarEmpresa();
      const lineas = r.lineas.map(l => ({ cuenta: l.cuenta, tercero_id: ids.get(l.tercero), detalle: l.detalle, debito: l.debito, credito: l.credito, ...(l.cruce ? { cruce: l.cruce } : {}), ...(l.vence ? { vence: l.vence } : {}) }));
      const g = await store.save('comprobantes', { empresa_id: S.eid, tipo: 'SI', numero: siguienteComp('SI'), fecha, descripcion: 'Saldos iniciales (plantilla)', lineas, estado: 'contabilizado' });
      await cargarEmpresa(); toast(`Saldos iniciales creados con ${lineas.length} líneas.`); location.hash = '#/comp/' + g.id;
    } catch (e) { fail(e); b.disabled = false; b.textContent = 'Crear saldos iniciales'; }
  };
}
async function ejecutarImport(cual, r) {
  const ids = new Map(S.d.terceros.map(t => [t.numero, t.id])), errs = [];
  for (const t of r.terceros) {
    try {
      const g = await store.save('terceros', { empresa_id: S.eid, tipo_id: t.tipo_id, numero: t.numero, dv: t.dv, nombre: t.nombre, direccion: t.direccion || '', ciudad: t.ciudad || '', telefono: t.telefono || '', correo: t.correo || '',
        es_cliente: t.es_cliente !== false, es_proveedor: !!t.es_proveedor, plazo_dias: 0, responsable_iva: false, retefuente_pct: 0, reteiva_pct: 0, reteica_milaje: 0 });
      ids.set(t.numero, g.id);
    } catch (e) { errs.push(`${t.nombre}: ${e.message}`); }
  }
  for (const x of r.marcar) { try { await store.save('terceros', x); } catch (e) { errs.push(e.message); } }
  let ok = 0;
  const sig = { FC: siguienteCompra('FC'), DS: siguienteCompra('DS') };
  for (const d of r.docs) {
    const tid = ids.get(d.tercero); if (!tid) { errs.push(`No se pudo crear el tercero ${d.tercero}`); continue; }
    try {
      if (d.doc) await store.importarDoc({ ...d.doc, empresa_id: S.eid, tercero_id: tid }, d.items);
      else { await store.save('compras', { ...d.compra, empresa_id: S.eid, tercero_id: tid, numero: sig[d.compra.tipo] }); sig[d.compra.tipo]++; }
      ok++;
    } catch (e) { errs.push(`${d.doc ? `${d.doc.prefijo} ${d.doc.numero}` : d.compra.num_proveedor}: ${/importar_documento/.test(e.message) ? 'falta correr en Supabase el archivo supabase/008_importar.sql' : e.message}`); }
  }
  const nT = r.terceros.length + r.marcar.length;
  const msg = cual === 'terceros' ? `${nT - errs.length} terceros importados.` : `${ok} documentos importados${r.terceros.length ? ` y ${r.terceros.length} terceros nuevos` : ''}.`;
  return msg + (errs.length ? ` ${errs.length} con problemas: ${errs.slice(0, 3).join('; ')}${errs.length > 3 ? '…' : ''}` : '');
}

// Plan de la cuenta y su uso (lo asigna el administrador en /admin). En la prueba gratis, la cuenta escoge el plan que quiere.
function tuPlan(x, planes = []) {
  if (!x) return '<h3>Tu plan</h3><p class="muted">Sin información.</p>';
  const p = x.plan, lim = (v, max) => `<span class="mono">${v}${max === null || max === undefined ? '' : ' de ' + max}</span>`;
  const dp = diasPrueba(x.prueba_hasta), pedido = x.plan_solicitado;
  const uso = `<dt>Contabilidades</dt><dd>${lim(x.empresas, p?.max_empresas)}</dd><dt>Documentos este mes</dt><dd>${lim(x.documentos_mes, p?.max_documentos_mes)}</dd>
    <dt>Personas con acceso</dt><dd>${lim(x.usuarios, p?.max_usuarios)}</dd>`;
  if (dp !== null) return `<h3>Tu plan</h3><dl class="kv"><dt>Plan</dt><dd><b>Prueba gratis</b> hasta el ${fFecha(x.prueba_hasta)} <span class="tag ${dp <= 3 ? 'bad' : 'el'}">${dp ? `Quedan ${dp} día${dp === 1 ? '' : 's'}` : 'Último día'}</span></dd>${uso}</dl>
    <p class="sub">${pedido ? `Pediste el plan <b>${esc(pedido.nombre)}</b>. AGAsoft lo aprueba y sigues sin interrupciones.` : 'Escoge el plan que quieres para cuando termine la prueba. AGAsoft lo aprueba y sigues sin interrupciones.'}</p>
    ${opcionesPlan(planes, pedido?.id)}<div class="row"><button class="primary" id="pedirP">${pedido ? 'Cambiar el plan pedido' : 'Pedir este plan'}</button></div>`;
  return `<h3>Tu plan</h3>${p ? `<dl class="kv"><dt>Plan</dt><dd><b>${esc(p.nombre)}</b> · ${money(precioCuenta(p, x.empresas))} al mes + IVA${p.por_empresa ? ` <span class="hint">(${money(p.precio_mensual)} × ${Math.max(1, x.empresas)} empresa${x.empresas === 1 ? '' : 's'})</span>` : ''}</dd>
    <dt>Pagado hasta</dt><dd>${x.plan_vence ? fFecha(x.plan_vence) + (x.plan_vence < hoy() ? ' <span class="tag bad">Vencido</span>' : '') : 'Sin vencimiento'}</dd>
    ${uso}</dl>` : '<p class="muted">Tu cuenta no tiene un plan asignado.</p>'}
    <p class="sub">${pedido ? `Pediste cambiar al plan <b>${esc(pedido.nombre)}</b>. AGAsoft lo revisa y lo aprueba.` : 'Para cambiar de plan, escógelo y pídelo. AGAsoft lo aprueba.'}</p>
    ${opcionesPlan(planes, pedido?.id || p?.id)}<div class="row"><button class="primary" id="pedirP">${pedido ? 'Cambiar el plan pedido' : 'Pedir este plan'}</button></div>`;
}

// Uso de la empresa abierta frente al plan: documentos electrónicos del mes y empleados activos.
function usoEmpresa() {
  const p = S.plan, d = S.d;
  const fe = docsFeMes(d?.documentos, hoy().slice(0, 7)), emps = empleados().filter(e => e.activo !== false).length;
  return { fe, maxFe: p?.max_documentos_fe_mes ?? null, emps, maxEmps: p?.max_empleados ?? null, aviso: avisoCupo(fe, p?.max_documentos_fe_mes) };
}
// Aviso de cupo de documentos electrónicos (desde el 80 %). Vacío si no aplica.
function avisoFe() {
  const u = usoEmpresa(); if (!u.aviso) return '';
  return u.aviso === 'lleno'
    ? `<p class="aviso bad">Usaste los ${u.maxFe} documentos electrónicos de este mes de tu plan ${esc(S.plan.nombre)}. No puedes emitir más facturas ni notas electrónicas hasta el 1.° del próximo mes o hasta que subas de plan. <a href="#/miplan">Ver Mi plan</a></p>`
    : `<p class="aviso">Llevas ${u.fe} de ${u.maxFe} documentos electrónicos este mes. Cuando llegues al tope no podrás emitir más hasta el próximo mes. <a href="#/miplan">Ver Mi plan</a></p>`;
}
const barra = (v, max) => max === null || max === undefined ? '' : `<div class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${v}"><i class="${v >= max ? 'bad' : v >= Math.ceil(max * 0.8) ? 'warn' : ''}" style="width:${max ? Math.min(100, Math.round(v / max * 100)) : 100}%"></i></div>`;

async function vMiPlan(m) {
  const e = emp(), u = usoEmpresa(), p = S.plan;
  const cupo = (v, max, que) => `<dt>${que}</dt><dd><span class="mono">${v}${max === null ? '' : ' de ' + max}</span>${max === null ? ' <span class="hint">sin límite</span>' : ''}${barra(v, max)}</dd>`;
  m.innerHTML = `<header class="vhead"><div><h2>Mi plan</h2><p class="sub">Lo que incluye tu plan, lo que llevas usado este mes y cómo cambiarlo.</p></div></header>
    ${avisoFe()}
    <section class="panel stack"><h3>Esta empresa: ${esc(e?.nombre || '')}</h3>
      <dl class="kv">${u.maxFe === null && p ? `<dt>Documentos electrónicos de ${MESES_NOM[+hoy().slice(5, 7) - 1]}</dt><dd><span class="mono">${u.fe}</span> <span class="hint">el tope lo da tu paquete de Factus</span></dd>` : cupo(u.fe, u.maxFe, `Documentos electrónicos de ${MESES_NOM[+hoy().slice(5, 7) - 1]}`)}${tieneModulo(p, 'nomina') ? cupo(u.emps, u.maxEmps, 'Empleados activos') : '<dt>Nómina</dt><dd><span class="muted">No incluida en tu plan</span></dd>'}</dl>
      <p class="hint">Cuentan las facturas, notas crédito y notas débito electrónicas guardadas en el mes (también las anuladas, porque ya se enviaron). Los recibos, comprobantes y compras no gastan cupo. El contador vuelve a cero el 1.° de cada mes.</p></section>
    ${store.mode === 'supabase' && !S.perfil?.es_admin ? '<section class="panel stack" id="miPlan"><h3>Tu plan</h3><p class="muted">Cargando…</p></section>'
      : `<section class="panel stack"><h3>Tu plan</h3><p class="muted">${store.mode === 'local' ? 'En la demostración no hay plan ni límites. Estos son los planes de AGAsoft:' : 'Eres administrador: tu cuenta no tiene límites.'}</p><div class="lp-planes" id="planesDemo"></div></section>`}
    <section class="panel stack"><h3>Pagar</h3>
      <div class="row"><button class="primary" disabled>Pagar en línea</button><span class="tag">Pronto: PSE, tarjeta y Nequi</span></div>
      <p class="hint">Mientras activamos el pago en línea, AGAsoft te envía el cobro y activa o renueva el plan al recibir el pago.</p></section>`;
  if ($('miPlan')) cargarMiPlan();
  if ($('planesDemo')) { const ps = await store.planesActivos().catch(() => []); if ($('planesDemo')) $('planesDemo').innerHTML = ps.map(x => tarjetaPlan(x)).join(''); }
}

// Tarjeta de un plan (portada y Mi plan): precio sin IVA, pago anual y lo que incluye.
function tarjetaPlan(p, dest = false, boton = false) {
  return `<article class="lp-plan${dest ? ' dest' : ''}">${dest ? '<span class="tag el">El más escogido</span>' : ''}<h3>${esc(p.nombre)}</h3><b class="p">${money(p.precio_mensual)}</b>
    <span class="muted">al mes + IVA${p.por_empresa ? ', por empresa' : ''}</span><span class="hint">o ${money(precioAnual(p))} al año (2 meses gratis)</span>
    <ul class="lp-inc">${incluye(p).map(t => `<li>${esc(t)}</li>`).join('')}</ul>${boton ? `<button type="button" class="${dest ? 'primary' : ''}" data-prueba>Empezar 15 días gratis</button>` : ''}</article>`;
}
// Opción de un informe que el plan no incluye: queda deshabilitada con la etiqueta "Plan superior".
function sinModulo(id, mod, limpiar) {
  const el = $(id); if (!el || tieneModulo(S.plan, mod)) return;
  limpiar?.(); el.value = ''; el.disabled = true; el.title = 'No incluido en tu plan';
  el.insertAdjacentHTML('afterend', '<small class="hint">Desde el plan Pyme · <a href="#/miplan">Mi plan</a></small>');
}
// Módulo que el administrador de AGAsoft no ha activado en esta cuenta.
function vApagado(m, mod) {
  m.innerHTML = `<section class="panel stack bloq"><h2>${esc(MODULOS[mod].nombre)}</h2>
    <p class="sub">Este módulo todavía no está activo en tu cuenta. Pídele a AGAsoft que te lo active.</p>
    <div class="row"><a class="btn primary" href="#/inicio">Volver al inicio</a></div></section>`;
}
// Módulo apagado por el plan.
async function vBloqueado(m, mod) {
  m.innerHTML = `<section class="panel stack bloq"><h2>${esc(MODULOS[mod].nombre)}</h2>
    <p class="sub">Tu plan <b>${esc(S.plan?.nombre || '')}</b> no incluye ${esc(MODULOS[mod].nombre.toLowerCase())}.<span id="desde"></span></p>
    <div class="row"><a class="btn primary" href="#/miplan">Ver Mi plan</a><a class="btn ghost" href="#/inicio">Volver al inicio</a></div></section>`;
  try { const d = planDesde(await store.planesActivos(), mod); if (d && $('desde')) $('desde').textContent = ` Está disponible desde el plan ${d.nombre} (${money(d.precio_mensual)} al mes).`; } catch (_) {}
}

/* ---------- Notificaciones (campanita) ---------- */
S.leidas = {}; S.venc = [];
function avisosActuales() {
  const a = avisosEmpresa({ empresa: emp(), d: S.d, hoy: hoy(), local: store.mode === 'local', diasPrueba: diasPrueba(S.perfil?.prueba_hasta) });
  return pendientes([...avisosVencimientos(S.venc), ...a], S.leidas || {});
}
const ICO_NOTIF = { config: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  operacion: 'M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z', vencimiento: NAV_ICO.calendario };
const NOM_NOTIF = { vencimiento: 'Vencimientos', operacion: 'Operación', config: 'Configuración pendiente' };
function pintarCampana() {
  const b = $('notifBtn'); if (!b) return;
  const l = S.d ? avisosActuales() : [];
  $('notifN').textContent = l.length > 9 ? '9+' : l.length; $('notifN').hidden = !l.length;
  b.title = l.length ? `${l.length} notificaci${l.length === 1 ? 'ón' : 'ones'} sin leer` : 'Notificaciones';
  if (!$('notifPanel').hidden) pintarPanelNotif(l);
}
function pintarPanelNotif(l = avisosActuales()) {
  const p = $('notifPanel');
  const grupos = ['vencimiento', 'operacion', 'config'].map(t => [t, l.filter(a => a.tipo === t)]).filter(([, x]) => x.length);
  p.innerHTML = `<div class="np-h"><b>Notificaciones</b>${l.length ? '<button type="button" class="ghost sm" id="npTodas">Marcar todas como leídas</button>' : ''}</div>
    ${grupos.length ? grupos.map(([t, x]) => `<p class="np-g">${NOM_NOTIF[t]}</p>${x.map(a => `<button type="button" class="np-it ${a.nivel}" data-k="${esc(a.clave)}" data-href="${esc(a.enlace)}">
      <span class="np-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO_NOTIF[a.tipo]}"/></svg></span><span class="np-tx"><b>${esc(a.titulo)}</b><span>${esc(a.texto)}</span></span>
      <span class="np-x" data-leer="${esc(a.clave)}" title="Marcar como leída" aria-label="Marcar como leída">✓</span></button>`).join('')}`).join('')
      : `<div class="np-vacio"><b>Estás al día</b><span>No tienes notificaciones sin leer.</span></div>`}
    ${S.venc.length || !calendarioConfigurado() ? '' : '<a class="np-pie" href="#/calendario">Conecta AGA Calendar para ver aquí los vencimientos de tus empresas</a>'}`;
}
async function leerAvisos(claves) {
  const t = new Date().toISOString(); for (const c of claves) S.leidas[c] = t;
  pintarCampana();
  try { await store.marcarLeidas(claves); } catch (_) { /* queda leído en esta sesión */ }
}
$('notifBtn').onclick = ev => {
  ev.stopPropagation();
  const p = $('notifPanel'), abrir = p.hidden; p.hidden = !abrir; $('notifBtn').setAttribute('aria-expanded', abrir);
  if (abrir) pintarPanelNotif();
};
$('notifPanel').onclick = ev => {
  ev.stopPropagation();
  if (ev.target.id === 'npTodas') return leerAvisos(avisosActuales().map(a => a.clave));
  const x = ev.target.closest('[data-leer]'); if (x) return leerAvisos([x.dataset.leer]);
  const it = ev.target.closest('.np-it'); if (!it) return;
  leerAvisos([it.dataset.k]); $('notifPanel').hidden = true; if (it.dataset.href) location.hash = it.dataset.href;
};
document.addEventListener('click', () => { if (!$('notifPanel').hidden) { $('notifPanel').hidden = true; $('notifBtn').setAttribute('aria-expanded', false); } });
document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && !$('notifPanel').hidden) { $('notifPanel').hidden = true; $('notifBtn').focus(); } });

// Vencimientos de AGA Calendar: del último mes (vencidos sin presentar) a los próximos 60 días.
async function cargarVencimientos(forzar = false) {
  if (!calendarioConfigurado()) return;
  try {
    if (!(await sesionCalendario())) { S.venc = []; return pintarCampana(); }
    const datos = await cargarCalendario({ forzar });
    S.calDatos = datos;
    S.venc = vencimientos(datos, sumarDias(hoy(), -30), sumarDias(hoy(), 60), { nit: emp()?.nit || '' });
    pintarCampana();
  } catch (_) { /* sin conexión con el calendario: la bandeja sigue con los avisos de AGAsoft */ }
}

/* ---------- Calendario (AGA Calendar) ---------- */
async function vCalendario(m) {
  m.innerHTML = `<div class="head"><div><h1>Calendario tributario</h1><p class="sub">Los vencimientos de la empresa abierta, tomados de AGA Calendar con su NIT.</p></div><div class="row" id="calAcc"></div></div><div id="calOut"><p class="muted">Cargando…</p></div>`;
  const out = $('calOut');
  if (!calendarioConfigurado()) {
    out.innerHTML = `<section class="panel stack"><h2>AGA Calendar todavía no está conectado</h2>
      <p>${S.perfil?.es_admin ? 'Para activarlo, agrega en Vercel (proyecto agasoft › Settings › Environment Variables) las variables <code>VITE_CALENDARIO_URL</code> y <code>VITE_CALENDARIO_KEY</code> con los mismos valores de <code>VITE_SUPABASE_URL</code> y <code>VITE_SUPABASE_ANON_KEY</code> del proyecto del calendario, y vuelve a publicar. Opcional: <code>VITE_CALENDARIO_APP</code> con la dirección del calendario.' : 'Pronto podrás ver aquí los vencimientos de tus empresas.'}</p></section>`;
    return;
  }
  let user = null; try { user = await sesionCalendario(); } catch (e) { out.innerHTML = `<p class="err">${esc(e.message)}</p>`; return; }
  if (!user) {
    out.innerHTML = `<section class="panel cal-login"><form id="calF" class="stack" autocomplete="on">
      <div class="cal-login-h">${navIco('calendario')}<div><h2>Entra con tu usuario de AGA Calendar</h2><p class="hint">Es el mismo correo y contraseña con que entras al calendario. Tus vencimientos también llegarán a la campanita de notificaciones.</p></div></div>
      <div><label for="calC">Correo</label><input id="calC" type="email" required autocomplete="username"></div>
      <div><label for="calP">Contraseña</label><input id="calP" type="password" required autocomplete="current-password"></div>
      <p class="err" id="calErr" hidden></p><div class="row"><button class="primary" id="calOk">Entrar</button>${URL_APP_CALENDARIO ? `<a class="btn ghost" href="${esc(URL_APP_CALENDARIO)}" target="_blank" rel="noopener">¿No tienes usuario? Pídelo en AGA Calendar</a>` : ''}</div></form></section>`;
    $('calF').onsubmit = async ev => {
      ev.preventDefault(); $('calOk').disabled = true; $('calErr').hidden = true;
      try { await entrarCalendario($('calC').value.trim(), $('calP').value); await cargarVencimientos(true); vCalendario(m); }
      catch (e) { $('calErr').textContent = e.message; $('calErr').hidden = false; } finally { $('calOk').disabled = false; }
    };
    return;
  }
  let datos; try { datos = await cargarCalendario(); } catch (e) { out.innerHTML = `<p class="err">No se pudo leer AGA Calendar: ${esc(e.message)}</p>`; return; }
  const opc = S.calOpc = S.calOpc || { estado: 'pendientes', dias: 60 };
  $('calAcc').innerHTML = `${URL_APP_CALENDARIO ? `<a class="btn ghost" href="${esc(URL_APP_CALENDARIO)}" target="_blank" rel="noopener">Abrir AGA Calendar</a>` : ''}<button class="ghost" id="calRe">Actualizar</button><button class="ghost" id="calSal" title="${esc(user.email)}">Salir del calendario</button>`;
  const pintar = () => {
    // Solo la empresa abierta en AGAsoft, buscada por su NIT en AGA Calendar.
    const e = emp(), ce = empresaPorNit(datos, e?.nit);
    if (!ce) {
      out.innerHTML = `<section class="panel stack"><h2>${esc(e?.nombre || 'Esta empresa')} no está en tu AGA Calendar</h2>
        <p>Busqué el NIT <b class="mono">${esc(fmtNit(e?.nit || ''))}</b> entre las empresas de tu usuario de AGA Calendar y no lo encontré. Créala allá con ese mismo NIT (o pide que te den acceso como responsable) y vuelve a tocar Actualizar.</p></section>`;
      return;
    }
    let l = vencimientos(datos, sumarDias(hoy(), -30), sumarDias(hoy(), Number(opc.dias)), { nit: e.nit });
    const cuenta = k => l.filter(v => v.estado === k).length;
    const vis = opc.estado === 'pendientes' ? l.filter(v => v.estado !== 'presentada') : opc.estado === 'todas' ? l : l.filter(v => v.estado === opc.estado);
    const meses = [...new Set(vis.map(v => v.fecha.slice(0, 7)))];
    const tag = v => v.estado === 'presentada' ? `<span class="tag ok" title="${esc(v.presentada.aprobado_por_nombre || '')}">Presentada</span>` : v.estado === 'vencida' ? `<span class="tag bad">Vencida hace ${-v.dias} d</span>` : v.dias === 0 ? '<span class="tag bad">Vence hoy</span>' : v.estado === 'pronto' ? `<span class="tag warn">En ${v.dias} d</span>` : `<span class="tag">En ${v.dias} d</span>`;
    out.innerHTML = `<div class="cal-emp">${navIco('calendario')}<span><b>${esc(ce.nombre)}</b><small class="muted">NIT ${esc(fmtNit(ce.nit))} · según AGA Calendar</small></span></div><div class="cal-res">
        <button type="button" class="cal-k bad" data-est="vencida"><b>${cuenta('vencida')}</b><span>Vencidas sin presentar</span></button>
        <button type="button" class="cal-k warn" data-est="pronto"><b>${cuenta('pronto')}</b><span>Vencen en 7 días</span></button>
        <button type="button" class="cal-k" data-est="futura"><b>${cuenta('futura')}</b><span>Más adelante</span></button>
        <button type="button" class="cal-k ok" data-est="presentada"><b>${cuenta('presentada')}</b><span>Presentadas</span></button></div>
      <div class="row filtros cal-filtros">        <select id="calS" aria-label="Estado">${[['pendientes', 'Sin presentar'], ['todas', 'Todas'], ['vencida', 'Vencidas'], ['pronto', 'En 7 días'], ['presentada', 'Presentadas']].map(([k, t]) => `<option value="${k}" ${k === opc.estado ? 'selected' : ''}>${t}</option>`).join('')}</select>
        <select id="calD" aria-label="Hasta">${[[30, 'Próximos 30 días'], [60, 'Próximos 60 días'], [120, 'Próximos 4 meses']].map(([k, t]) => `<option value="${k}" ${Number(opc.dias) === k ? 'selected' : ''}>${t}</option>`).join('')}</select>
</div>
      ${meses.map(mes => `<section class="panel cal-mes"><h2>${(t => t.charAt(0).toUpperCase() + t.slice(1))(new Date(mes + '-15T12:00:00').toLocaleDateString('es-CO', { month: 'long', year: 'numeric' }))}</h2>
        <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Fecha</th><th>Obligación</th><th>Periodo</th><th>Estado</th></tr></thead><tbody>
        ${vis.filter(v => v.fecha.startsWith(mes)).map(v => `<tr class="${v.estado === 'presentada' ? 'muted' : ''}"><td class="nowrap">${fFecha(v.fecha)}</td><td><b>${esc(v.obligacion)}</b>${v.formulario ? ` <span class="muted">· ${esc(v.formulario)}</span>` : ''}</td><td>${esc(v.periodo)}</td><td class="nowrap">${tag(v)}</td></tr>`).join('')}
        </tbody></table></div></section>`).join('') || '<section class="panel"><p class="muted">No hay vencimientos con ese filtro.</p></section>'}
      <p class="hint">Para marcar una declaración como presentada y adjuntar el formulario, hazlo en AGA Calendar: aquí se ve reflejado al actualizar.</p>`;
    $('calS').onchange = () => { opc.estado = $('calS').value; pintar(); };
    $('calD').onchange = () => { opc.dias = $('calD').value; pintar(); };
    out.querySelectorAll('[data-est]').forEach(b => b.onclick = () => { opc.estado = b.dataset.est; pintar(); });
  };
  pintar();
  $('calRe').onclick = async () => { try { datos = await cargarCalendario({ forzar: true }); await cargarVencimientos(); pintar(); toast('Calendario actualizado.'); } catch (e) { fail(e); } };
  $('calSal').onclick = async () => { await salirCalendario(); S.venc = []; pintarCampana(); vCalendario(m); };
}

// Operación (módulo opcional): sus pantallas usan las mismas utilidades de esta página.
const ctxOp = { S, store, $, esc, emp, money: v => money(v), num, cabInforme: (a, b) => cabInforme(a, b), docId: t => docId(t), param: () => param(), fFecha, hoy, sumarDias, opts, dialogo, pie, confirmar, campo, campoSel, check, toast, fail,
  tarjetas: (...a) => pintarTarjetas(...a), cargarEmpresa: () => cargarEmpresa(), route: () => route(), guardarContab: (k, v) => guardarContab(k, v),
  bodegaVenta: pid => { const p = S.d.productos.find(x => x.id === pid); return p && esInventariable(p) && conInv() ? bodegaVentaDe(p, bodegas()) : null; } };
iniciarOperacion(ctxOp); iniciarMaquinaria(ctxOp); iniciarCotizaciones(ctxOp);
