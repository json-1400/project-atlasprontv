-- ============================================================================
-- Phase 7 — CRM, Orders Timeline, Payment Link & Canned Replies Upgrade
-- Idempotent: safe to run on existing Supabase database
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. Orders: saved payment_url
alter table public.orders
  add column if not exists payment_url text;

-- 2. Customers: CRM tags array
alter table public.customers
  add column if not exists tags text[] not null default '{}';

create index if not exists idx_customers_tags_gin
  on public.customers using gin (tags);

-- 3. Order Activity Timeline
create table if not exists public.order_events (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  event_type text not null,
  summary text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_order_events_order_created
  on public.order_events (order_id, created_at desc);

alter table public.order_events enable row level security;

-- 4. Canned Quick-Reply Templates (for Chat & Tickets)
create table if not exists public.canned_replies (
  id uuid primary key default gen_random_uuid(),
  title text not null unique,
  body text not null,
  created_at timestamptz not null default now()
);

alter table public.canned_replies enable row level security;

insert into public.canned_replies (title, body) values
  ('Downloader 822648 (Android/Fire TV)', 'Installez l''application gratuite Downloader by AFTVnews puis saisissez le code officiel 822648 pour télécharger Atlas Pro ONTV v4.0.2.'),
  ('Samsung Tizen / LG webOS', 'Les TV Samsung (Tizen) et LG (webOS) n''installent pas de fichiers APK. Installez IBO Player ou HOT Player depuis le store de votre TV (via Xtream/M3U) ou branchez un Fire TV Stick / boîtier Android TV.'),
  ('PIN 12 chiffres vs Smarters Pro', 'Le code PIN à 12 chiffres ne fonctionne pas dans IPTV Smarters Pro (qui utilise uniquement Xtream Codes API ou M3U). Utilisez Atlas Pro ONTV (822648) pour le code PIN, ou demandez vos accès Xtream.'),
  ('DNS 1.1.1.1 (Coupures / Serveur)', 'Dans les paramètres réseau de votre TV/box, passez le DNS manuel sur 1.1.1.1 (primaire) et 1.0.0.1 (secondaire), videz le cache de l''application et redémarrez votre box internet.'),
  ('Prolongation sans compte client', 'Aucune connexion à un espace client n''est nécessaire pour prolonger : passez directement commande sur https://www.atlasprontv.net/abonnements/prolongation')
on conflict (title) do nothing;
