-- ============================================================================
-- Phase 6 — Full CRUD Admin Schema Upgrade (products, coupons, customers/tickets columns)
-- Idempotent: safe to run on your existing Supabase project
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

-- 1. Extend CUSTOMERS with internal admin notes
alter table public.customers
  add column if not exists admin_notes text;

-- 2. Relax ORDERS constraints to allow manual payment methods & custom product slugs
alter table public.orders
  drop constraint if exists orders_payment_method_check;

alter table public.orders
  add constraint orders_payment_method_check
  check (payment_method in ('card', 'paypal', 'transfer', 'cash_other'));

alter table public.orders
  drop constraint if exists orders_plan_slug_check;

alter table public.orders
  drop constraint if exists orders_duration_months_check;

alter table public.orders
  add constraint orders_duration_months_check
  check (duration_months between 1 and 36);

alter table public.orders
  drop constraint if exists orders_devices_count_check;

alter table public.orders
  add constraint orders_devices_count_check
  check (devices_count between 1 and 10);

-- 3. Extend TICKETS with in-panel email reply tracking
alter table public.tickets
  add column if not exists last_reply_message text,
  add column if not exists last_replied_at timestamptz;

-- 4. PRODUCTS table (seeded with the 6 core SEO plans)
create table if not exists public.products (
  slug text primary key,
  sku text not null unique,
  name text not null,
  short_title text not null,
  badge text,
  duration_months integer not null check (duration_months between 1 and 36),
  devices_count integer not null check (devices_count between 1 and 10),
  price_eur numeric(10, 2) not null check (price_eur >= 1),
  compare_at_eur numeric(10, 2) not null check (compare_at_eur >= 1),
  image_path text not null default '/images/plans/12-mois.webp',
  image_alt text not null default 'Abonnement Atlas Pro ONTV',
  is_multi_screen boolean not null default false,
  is_active boolean not null default true,
  is_core_seo boolean not null default false,
  sort_order integer not null default 10,
  summary text not null,
  highlight_1 text not null,
  highlight_2 text not null,
  highlight_3 text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

insert into public.products (
  slug, sku, name, short_title, badge, duration_months, devices_count,
  price_eur, compare_at_eur, image_path, image_alt, is_multi_screen,
  is_active, is_core_seo, sort_order, summary, highlight_1, highlight_2, highlight_3
) values
  ('12-mois', 'ATLAS-12M-1E', 'Abonnement Atlas Pro ONTV 12 Mois (1 Écran)', '12 Mois — 1 Écran', 'Le plus choisi', 12, 1, 40, 60, '/images/plans/12-mois.webp', 'Formule Atlas Pro ONTV 12 mois pour 1 écran à 40 euros', false, true, true, 1, 'Notre formule annuelle phare pour un téléviseur ou boîtier : chaînes francophones et internationales, replay, VOD et support français 7j/7.', 'Accès complet pendant 12 mois sur 1 appareil actif', 'Code PIN 12 chiffres + accès Xtream Codes & M3U inclus', 'Lien de paiement sécurisé envoyé par e-mail et WhatsApp'),
  ('6-mois', 'ATLAS-6M-1E', 'Abonnement Atlas Pro ONTV 6 Mois (1 Écran)', '6 Mois — 6 Mois (1 Écran)', 'Intermédiaire', 6, 1, 30, 40, '/images/plans/6-mois.webp', 'Formule Atlas Pro ONTV 6 mois pour 1 écran à 30 euros', false, true, true, 2, 'Idéal pour profiter d''une saison sportive ou tester la stabilité du service sur 6 mois sans engagement automatique.', 'Accès complet pendant 6 mois sur 1 écran', 'Compatible Android TV, Fire TV, Smart TV via lecteur et PC', 'Aucun renouvellement automatique caché'),
  ('3-mois', 'ATLAS-3M-1E', 'Abonnement Atlas Pro ONTV 3 Mois (1 Écran)', '3 Mois — 1 Écran', 'Découverte', 3, 1, 20, 25, '/images/plans/3-mois.webp', 'Formule Atlas Pro ONTV 3 mois pour 1 écran à 20 euros', false, true, true, 3, 'Formule trimestrielle souple pour découvrir Atlas Pro ONTV sur votre installation principale avant de prolonger.', 'Accès complet pendant 3 mois sur 1 écran', 'Mise en route guidée par notre équipe francophone', 'Prolongation directe sans création de compte client'),
  ('2-ecrans', 'ATLAS-12M-2E', 'Abonnement Atlas Pro ONTV 2 Écrans — 12 Mois', '12 Mois — 2 Écrans', 'Duo Foyer', 12, 2, 60, 80, '/images/plans/2-ecrans.webp', 'Formule Atlas Pro ONTV 2 écrans simultanés 12 mois à 60 euros', true, true, true, 4, 'Regardez deux programmes différents en même temps sur deux téléviseurs ou appareils distincts pendant 12 mois.', '2 connexions simultanées garanties pendant 12 mois', 'Économisez 20 € par rapport à deux abonnements séparés', 'Compatible salon + chambre, ou TV + smartphone/PC'),
  ('3-ecrans', 'ATLAS-12M-3E', 'Abonnement Atlas Pro ONTV 3 Écrans — 12 Mois', '12 Mois — 3 Écrans', 'Famille', 12, 3, 80, 120, '/images/plans/3-ecrans.webp', 'Formule Atlas Pro ONTV 3 écrans simultanés 12 mois à 80 euros', true, true, true, 5, 'Conçu pour les familles multi-équipées souhaitant 3 flux simultanés sans coupure de session pendant 12 mois.', '3 connexions simultanées actives pendant 12 mois', '26,67 € par écran à l''année (soit 33 % de remise)', 'Identifiants indépendants pour chaque poste'),
  ('4-ecrans', 'ATLAS-12M-4E', 'Abonnement Atlas Pro ONTV 4 Écrans — 12 Mois', '12 Mois — 4 Écrans', 'Maxi Foyer', 12, 4, 100, 160, '/images/plans/4-ecrans.webp', 'Formule Atlas Pro ONTV 4 écrans simultanés 12 mois à 100 euros', true, true, true, 6, 'Notre forfait maximal 12 mois pour équiper jusqu''à 4 téléviseurs, boîtiers, PC ou tablettes en simultané.', '4 connexions simultanées pendant 12 mois complets', 'Tarif le plus bas par écran : 25 € l''année par poste', 'Assistance prioritaire pour la configuration multi-pièces')
on conflict (slug) do nothing;

update public.products
set short_title = '6 Mois — 1 Écran'
where slug = '6-mois' and short_title = '6 Mois — 6 Mois (1 Écran)';

-- 5. COUPONS table (seeded with default promo codes)
create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  discount_type text not null check (discount_type in ('percent', 'fixed')),
  discount_value numeric(10, 2) not null check (discount_value > 0),
  min_order_eur numeric(10, 2) not null default 0 check (min_order_eur >= 0),
  max_uses integer check (max_uses is null or max_uses > 0),
  used_count integer not null default 0 check (used_count >= 0),
  expires_at timestamptz,
  active boolean not null default true,
  description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint coupons_code_upper_chk check (code = upper(trim(code)))
);

drop trigger if exists trg_coupons_updated_at on public.coupons;
create trigger trg_coupons_updated_at
  before update on public.coupons
  for each row execute function public.set_updated_at();

insert into public.coupons (code, discount_type, discount_value, min_order_eur, active, description)
values
  ('ATLAS5', 'fixed', 5, 35, true, 'Remise fidélité 5 € dès 35 € de commande'),
  ('BIENVENUE10', 'percent', 10, 20, true, 'Remise de 10 % sur les formules Atlas Pro')
on conflict (code) do nothing;

-- 6. Row Level Security
alter table public.products enable row level security;
alter table public.coupons enable row level security;
