-- Schéma de départ uniquement. À auditer et compléter avant toute mise en production.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text,
  last_name text,
  country_code char(2),
  education_system text,
  grade_level text,
  student_identifier text unique,
  role text not null default 'student' check (role in ('student','teacher','admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can read their own profile"
on public.profiles for select
using (auth.uid() = id);

create policy "Users can update their own profile"
on public.profiles for update
using (auth.uid() = id)
with check (auth.uid() = id);

-- Ne pas attribuer les rôles teacher/admin depuis le client.
-- Ajouter les politiques, validations, consentements parentaux et génération
-- sécurisée des identifiants via fonctions serveur avant tout usage réel.
