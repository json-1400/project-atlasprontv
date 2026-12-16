-- ============================================================================
-- Atlas Pro ONTV Net — Supabase PostgreSQL Schema
-- Tables: customers, orders, tickets
-- Security: RLS enabled, server-side access only via SUPABASE_SERVICE_ROLE_KEY
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. Automatic updated_at trigger function
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 2. CUSTOMERS (deduplicated by lowercase email)
create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  full_name text not null,
  phone_e164 text not null,
  country_code text not null default 'FR',
  orders_count integer not null default 0 check (orders_count >= 0),
  total_spent_eur numeric(10, 2) not null default 0 check (total_spent_eur >= 0),
  last_order_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint customers_email_lowercase_chk check (email = lower(trim(email)))
);

create unique index if not exists idx_customers_email_unique
  on public.customers (lower(email));

create index if not exists idx_customers_ltv_desc
  on public.customers (total_spent_eur desc, last_order_at desc nulls last);

create index if not exists idx_customers_phone
  on public.customers (phone_e164);

drop trigger if exists trg_customers_updated_at on public.customers;
create trigger trg_customers_updated_at
  before update on public.customers
  for each row execute function public.set_updated_at();

-- 3. ORDERS (manual payment-link workflow)
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number bigint generated always as identity (start with 10001 increment by 1) not null unique,
  customer_id uuid not null references public.customers(id) on delete restrict,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  plan_slug text not null check (
    plan_slug in ('3-mois', '6-mois', '12-mois', '2-ecrans', '3-ecrans', '4-ecrans')
  ),
  plan_label text not null,
  duration_months integer not null check (duration_months in (3, 6, 12)),
  devices_count integer not null check (devices_count between 1 and 4),
  base_price_eur numeric(10, 2) not null check (base_price_eur >= 0),
  discount_eur numeric(10, 2) not null default 0 check (discount_eur >= 0),
  total_price_eur numeric(10, 2) not null check (total_price_eur >= 0),
  coupon_code text,
  payment_method text not null check (payment_method in ('card', 'paypal')),
  status text not null default 'nouvelle_demande' check (
    status in ('nouvelle_demande', 'lien_envoye', 'paiement_recu', 'activee', 'annulee')
  ),
  payment_ref text,
  activation_code text,
  xtream_host text,
  xtream_username text,
  xtream_password text,
  m3u_url text,
  activation_start timestamptz,
  activation_end timestamptz,
  reminder_sent boolean not null default false,
  reminder_sent_at timestamptz,
  notes text,
  admin_notes text,
  source_ip_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint orders_email_lowercase_chk check (customer_email = lower(trim(customer_email)))
);

create index if not exists idx_orders_customer_id
  on public.orders (customer_id);

create index if not exists idx_orders_lookup_number_email
  on public.orders (order_number, lower(customer_email));

create index if not exists idx_orders_status_created
  on public.orders (status, created_at desc);

create index if not exists idx_orders_created_desc
  on public.orders (created_at desc);

create index if not exists idx_orders_activation_end
  on public.orders (activation_end asc)
  where status = 'activee' and activation_end is not null;

create index if not exists idx_orders_activation_code
  on public.orders (activation_code)
  where activation_code is not null;

create index if not exists idx_orders_customer_phone
  on public.orders (customer_phone);

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

-- 4. TICKETS (support & SEO intelligence)
create table if not exists public.tickets (
  id uuid primary key default gen_random_uuid(),
  ticket_number bigint generated always as identity (start with 5001 increment by 1) not null unique,
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  order_number bigint,
  category text not null check (
    category in ('commande_paiement', 'installation', 'depannage', 'renouvellement', 'autre')
  ),
  subject text not null,
  message text not null,
  status text not null default 'ouvert' check (
    status in ('ouvert', 'en_cours', 'resolu', 'ferme')
  ),
  admin_notes text,
  source_ip_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint tickets_email_lowercase_chk check (customer_email = lower(trim(customer_email)))
);

create index if not exists idx_tickets_status_created
  on public.tickets (status, created_at desc);

create index if not exists idx_tickets_email_lower
  on public.tickets (lower(customer_email));

create index if not exists idx_tickets_order_number
  on public.tickets (order_number)
  where order_number is not null;

drop trigger if exists trg_tickets_updated_at on public.tickets;
create trigger trg_tickets_updated_at
  before update on public.tickets
  for each row execute function public.set_updated_at();

-- 5. ROW LEVEL SECURITY (Zero anon access; server uses SUPABASE_SERVICE_ROLE_KEY)
alter table public.customers enable row level security;
alter table public.orders enable row level security;
alter table public.tickets enable row level security;


-- ============================================================================
-- 6. CUSTOM LIVE CHAT TABLES (Phase 5)
-- ============================================================================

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

create index if not exists idx_chat_sessions_status_last_msg
  on public.chat_sessions (status, last_message_at desc);

create index if not exists idx_chat_sessions_unread_admin
  on public.chat_sessions (unread_admin_count)
  where status = 'open' and unread_admin_count > 0;

drop trigger if exists trg_chat_sessions_updated_at on public.chat_sessions;
create trigger trg_chat_sessions_updated_at
  before update on public.chat_sessions
  for each row execute function public.set_updated_at();

create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.chat_sessions(id) on delete cascade,
  sender_role text not null check (sender_role in ('visitor', 'admin')),
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index if not exists idx_chat_messages_session_created
  on public.chat_messages (session_id, created_at asc);

alter table public.chat_settings enable row level security;
alter table public.chat_sessions enable row level security;
alter table public.chat_messages enable row level security;


-- ============================================================================
-- 7. CRM, ORDER TIMELINE & CANNED REPLIES (Phase 7)
-- ============================================================================

alter table public.orders
  add column if not exists payment_url text;

alter table public.customers
  add column if not exists tags text[] not null default '{}';

create index if not exists idx_customers_tags_gin
  on public.customers using gin (tags);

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
