-- 052: Notas bancarias (NB). Bancos › Operaciones bancarias guarda transferencias entre cuentas, consignaciones,
-- retiros, GMF, comisiones e intereses como comprobantes tipo NB, con su propio consecutivo.
-- Los datos de cada cuenta bancaria (banco, tipo, número, tercero) van en empresas.contabilidad.bancos: no necesitan tabla.
-- Correr una vez en Supabase › SQL Editor. Se puede correr más de una vez.
alter table public.comprobantes drop constraint if exists comprobantes_tipo_check;
alter table public.comprobantes add constraint comprobantes_tipo_check check (tipo in ('CC', 'SI', 'CI', 'PN', 'DP', 'NB'));

notify pgrst, 'reload schema';
