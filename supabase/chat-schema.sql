-- ============================================================================
-- Phase 5 / 5.1 — Custom Live Chat Tables (chat_settings, chat_sessions, chat_messages)
-- Run this in Supabase SQL Editor to create or upgrade the live chat module
-- RLS enabled, server-side access only via SUPABASE_SERVICE_ROLE_KEY
-- ============================================================================

create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Singleton settings table (Online / Offline toggle)
create table if not exists public.chat_settings (
  id smallint primary key default 1 check (id = 1),
  is_online boolean not null default true,
  welcome_message text not null default 'Bonjour ! Posez votre question (compatibilité TV, commande ou prolongation).',
  offline_message text not null default 'Équipe momentanément hors ligne — laissez votre message, nous vous répondons rapidement par e-mail ou WhatsApp.',
  updated_at timestamptz not null default now()
);

insert into public.chat_settings (id, is_online)
values (1, true)
on conflict (id) do nothing;

-- 2. Chat sessions (lead-captured visitor threads + live presence)
create table if not exists public.chat_sessions (
  id uuid primary key default gen_random_uuid(),
  visitor_token_hash text not null unique,
  visitor_name text not null,
  visitor_email text not null,
  visitor_phone text,
  page_path text not null default '/',
  status text not null default 'open' check (status in ('open', 'closed')),
  unread_admin_count integer not null default 1 check (unread_admin_count >= 0),
  unread_visitor_count integer not null default 0 check (unread_visitor_count >= 0),
  last_message_preview text,
  last_message_at timestamptz not null default now(),
  visitor_last_seen_at timestamptz not null default now(),
  source_ip_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint chat_sessions_email_lower_chk check (visitor_email = lower(trim(visitor_email)))
);

-- Idempotent upgrade if chat_sessions was already created earlier
alter table public.chat_sessions
  add column if not exists visitor_last_seen_at timestamptz not null default now();

create index if not exists idx_chat_sessions_status_last_msg
  on public.chat_sessions (status, last_message_at desc);

create index if not exists idx_chat_sessions_unread_admin
  on public.chat_sessions (unread_admin_count)
  where status = 'open' and unread_admin_count > 0;

drop trigger if exists trg_chat_sessions_updated_at on public.chat_sessions;
create trigger trg_chat_sessions_updated_at
  before update on public.chat_sessions
  for each row execute function public.set_updated_at();

-- 3. Chat messages
create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.chat_sessions(id) on delete cascade,
  sender_role text not null check (sender_role in ('visitor', 'admin')),
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index if not exists idx_chat_messages_session_created
  on public.chat_messages (session_id, created_at asc);

-- 4. Row Level Security (server-only access via service_role)
alter table public.chat_settings enable row level security;
alter table public.chat_sessions enable row level security;
alter table public.chat_messages enable row level security;
