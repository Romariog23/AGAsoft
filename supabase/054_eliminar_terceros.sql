-- 054: eliminar terceros sin movimientos (Romario, 2026-12-23).
-- La app deja eliminar un tercero (cliente, proveedor o persona) solo si no aparece en ningún registro de la empresa:
-- documentos, compras, comprobantes, nómina, empleados, cotizaciones, inventario, operación, bancos, activos, ni en la
-- configuración de la empresa (por ejemplo el operador de PILA). Este disparador hace la misma revisión en la base,
-- incluso dentro de las líneas guardadas como jsonb, que las llaves foráneas no cubren.
-- Correr una vez en Supabase › SQL Editor. Se puede correr más de una vez.

create or replace function public.terceros_antes_de_borrar() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  t text; usado boolean;
  clave text := '%' || old.id::text || '%';
begin
  if exists (select 1 from empresas e where e.id = old.empresa_id and e.contabilidad::text like clave) then
    raise exception 'No se puede eliminar: el tercero está en la configuración de la empresa.';
  end if;
  for t in
    select c.table_name from information_schema.columns c
    join information_schema.tables x on x.table_schema = c.table_schema and x.table_name = c.table_name and x.table_type = 'BASE TABLE'
    where c.table_schema = 'public' and c.column_name = 'empresa_id' and c.table_name not in ('terceros', 'miembros', 'empresas')
  loop
    execute format('select exists (select 1 from public.%I r where r.empresa_id = $1 and r::text like $2)', t) into usado using old.empresa_id, clave;
    if usado then raise exception 'No se puede eliminar: el tercero tiene movimientos o registros (%).', t; end if;
  end loop;
  return old;
end $$;

drop trigger if exists terceros_antes_de_borrar on public.terceros;
create trigger terceros_antes_de_borrar before delete on public.terceros
  for each row execute function public.terceros_antes_de_borrar();

notify pgrst, 'reload schema';
