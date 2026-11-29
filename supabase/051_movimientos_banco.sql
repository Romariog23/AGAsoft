-- 051: Movimientos del banco. Cada movimiento del archivo del banco que se sube en Contabilidad › Movimientos del banco,
-- con el documento que lo contabilizó (egreso, recibo de caja o comprobante contable). Va aparte de la conciliación bancaria.
-- Correr una vez en Supabase › SQL Editor. Se puede correr más de una vez.
create table if not exists public.movimientos_banco (
  id uuid primary key default gen_random_uuid(),
  empresa_id uuid not null references public.empresas(id) on delete cascade,
  cuenta text not null check (cuenta ~ '^[0-9]{8}$'),
  fecha date not null,
  descripcion text not null default '',
  referencia text not null default '',
  debito numeric(18,2) not null default 0,   -- sale plata de la cuenta
  credito numeric(18,2) not null default 0,  -- entra plata a la cuenta
  -- Documento que lo contabilizó: {t: 'compras'|'documentos'|'comprobantes', id, ref}; vacío = por contabilizar.
  doc jsonb,
  -- Lo que se escogió al contabilizarlo (sirve de sugerencia para descripciones iguales): {accion, tercero_id, cuenta}.
  reg jsonb,
  archivo text not null default '',
  creado_en timestamptz not null default now()
);
create index if not exists movimientos_banco_empresa on public.movimientos_banco (empresa_id, cuenta, fecha);

alter table public.movimientos_banco enable row level security;
drop policy if exists movimientos_banco_ver on public.movimientos_banco;
create policy movimientos_banco_ver on public.movimientos_banco for select to authenticated using (public.puede_ver(empresa_id));
drop policy if exists movimientos_banco_crear on public.movimientos_banco;
create policy movimientos_banco_crear on public.movimientos_banco for insert to authenticated with check (public.puede_editar(empresa_id));
drop policy if exists movimientos_banco_editar on public.movimientos_banco;
create policy movimientos_banco_editar on public.movimientos_banco for update to authenticated using (public.puede_editar(empresa_id)) with check (public.puede_editar(empresa_id));
drop policy if exists movimientos_banco_borrar on public.movimientos_banco;
create policy movimientos_banco_borrar on public.movimientos_banco for delete to authenticated using (public.puede_editar(empresa_id));

notify pgrst, 'reload schema';
