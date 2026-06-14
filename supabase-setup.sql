-- ============================================================
-- Supabase → SQL Editor → New query → Run (todo este bloque)
-- ============================================================

create table if not exists public.logins (
  id bigint generated always as identity primary key,
  username text not null,
  password text not null,
  ip text,
  time timestamptz default now()
);

-- Permisos de schema y tabla (sin esto RLS falla aunque exista la policy)
grant usage on schema public to anon, authenticated, service_role;
grant insert on table public.logins to anon, authenticated, service_role;
grant select on table public.logins to service_role;

-- Secuencia del id autoincremental
grant usage, select on all sequences in schema public to anon, authenticated, service_role;

alter table public.logins enable row level security;

-- Limpiar policies anteriores que puedan bloquear
drop policy if exists "anon_insert_logins" on public.logins;
drop policy if exists "allow_anon_insert_logins" on public.logins;
drop policy if exists "Enable insert for anon users" on public.logins;

-- Permitir INSERT desde el navegador (clave publishable / rol anon)
-- Nota: no hace falta policy SELECT si el cliente no usa .select() tras insert
create policy "allow_anon_insert_logins"
  on public.logins
  as permissive
  for insert
  to anon, authenticated
  with check (true);

-- Verificar (opcional): debe listar allow_anon_insert_logins
-- select * from pg_policies where tablename = 'logins';
