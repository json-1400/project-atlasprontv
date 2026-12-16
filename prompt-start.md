# MASTER BUILD PROMPT — `https://www.atlasprontv.net` (Shopify-Style IPTV E-Commerce + SEO/GEO Engine)

You are a principal Next.js 15 engineer, CRO architect, and 2026 SEO/GEO specialist.
Build a **brand-new, production-ready French (`fr-FR`) e-commerce and authority website from scratch** for the domain **`https://www.atlasprontv.net`** (`Atlas Pro ONTV Net`).

---

## 1. NON-NEGOTIABLE ENGINEERING, DESIGN & ANTI-DUPLICATION RULES

### Visual Identity (Shopify Dawn Storefront + Shopify Polaris Admin)
- **Performance-first flat design:** Core Web Vitals → Semantic HTML → Accessibility → Visual polish. Mobile Lighthouse **≥ 92**, CLS **0.00**.
- **Palette (distinct from other sites):** Clean white `#FFFFFF` cards, `#F6F6F7` canvas, `#0F172A` Slate headings, `#008060` Shopify Emerald primary commerce CTAs (`hover: #006E52`), `#1E293B` accents, `1px solid #E3E3E3` borders.
- **Strictly forbidden:** glassmorphism, backdrop-blur, heavy JS animations, layout-shift transitions, decorative gradients, inline styles (except email templates), CSS-in-JS.
- **100% original content:** Every heading, paragraph, table, FAQ, alt text, metadata tag, image, and slug must be written fresh in natural French — zero copied text, zero duplicated templates from any external domain.

### Code Standards
- **Framework:** Next.js 15 App Router + TypeScript strict mode (`any` is strictly forbidden — use `unknown` + type guards or Zod).
- **Styling:** Tailwind CSS utility classes only.
- **Components:** Functional components only; named exports only (except Next.js `page.tsx`/`layout.tsx`/`route.ts`); Server Components by default; mark every Client Component on line 2 with `// CLIENT: [reason]`.
- **Modularity:** Split files > 300 lines; refactor functions > 30 lines; cyclomatic complexity ≤ 10; no barrel `index.ts` re-exports in feature folders.
- **Validation & Safety:** Zod schemas on every API input and external response (no raw `as Type` casting); try/catch with typed error handling on all API calls; rate limiting on all public POST routes; never commit `.env*` or secrets.
- **Images:** `next/image` with explicit `width`, `height`, `sizes`, descriptive `alt`, and WebP format for all hero/banner visuals.

### SEO, GEO & Factual Integrity Non-Negotiables
- Every `page.tsx` exports `generateMetadata()` via `lib/seo.ts` (`title: { absolute }`, explicit `canonical`, `hreflang` `fr-FR` + `x-default`, OG/Twitter, `robots`).
- Exactly one `<h1>` per page; logical `h1 → h2 → h3` hierarchy; primary keyword in H1, title, meta description, first 100 words, and at least one H2.
- JSON-LD `@graph` in every page head built from `lib/schema*.ts` referencing exact `@id` values in `entities.json` (`https://www.atlasprontv.net/#organization`, `#website`, etc.).
- **Single source of truth (`lib/app-facts.ts`, Zod-validated):**
  - `ontv`: v4.0.2 (2026), Downloader `822648`
  - `max`: v7.0.0, Downloader `388685` (mirror `999217`)
  - `nineX`: v9.8.0, Downloader `4858164` (mirror `1003269`)
  - `ibo`: v3.8.0, Downloader `2681120` (mirror `135290`)
  - `windows`: v2.4.1 | `ios`: App Store third-party players guide
  - **Never fabricate** SHA-256 hashes, fake reviews, fake `AggregateRating` JSON-LD, or absolute promises (`garantie anti-freeze`).
- **Mandatory Domain Facts (never contradict anywhere on the site):**
  1. **Samsung (Tizen OS) & LG (webOS)** cannot install Android APKs directly. Always explain both solutions: (a) TV store player (`IBO Player`, `HOT Player`, `Smart IPTV` depending on TV year/region) via MAC/Xtream/M3U, OR (b) external HDMI box/stick (`Fire TV Stick`, `Android TV`, `Google TV`).
  2. **12-digit Atlas Pro PIN codes do NOT work in IPTV Smarters Pro** (no PIN field). Only **Xtream Codes API** or **M3U playlist links** work in IPTV Smarters Pro; also note Smarters Pro availability varies on Samsung/LG stores.
  3. **Renewals require NO customer account login** — direct order on `/abonnements/prolongation` only.
  4. **Never link to competitor sites or third-party APK mirrors** (apkpure, uptodown, etc.). Every `<a target="_blank">` must include `rel="noopener noreferrer"`.

---

## 2. EXACT 3-SILO URL ARCHITECTURE (NO CANNIBALIZATION)

Track 100% of indexable routes in `seo-agent/config/keyword-map.json`:

1. **Root Brand Hub (`/`)** — Owns `atlas pro ontv`, `atlas pro iptv`, `iptv france`, `atlas pro officiel`. Shopify-style hero, featured 12-month & multi-screen cards, device compatibility grid, activation timeline, and Google FR PAA FAQs.
2. **Silo 1 — Commercial / Store (`/abonnements/**`)**
   - `/abonnements` (`CollectionPage` + `ItemList` hub)
   - `/abonnements/12-mois` (`40€`, flagship PDP), `/abonnements/6-mois` (`30€`), `/abonnements/3-mois` (`20€`)
   - `/abonnements/multi-ecrans` (hub) + `/abonnements/2-ecrans` (`60€`), `/abonnements/3-ecrans` (`80€`), `/abonnements/4-ecrans` (`100€`) — **12-month only**
   - `/abonnements/prolongation` (renewal page with FAQ explicitly confirming no customer account login is needed)
3. **Silo 2 — Applications & Downloads (`/applications/**`)**
   - `/applications` (hub with prominent `AppConversionBridge` CTA above the app matrix)
   - `/applications/ontv-apk`, `/applications/max-apk`, `/applications/9x-apk`, `/applications/ibo-apk`, `/applications/pc-windows`, `/applications/apple-ios`
   - Every app page includes `AppConversionBridge` (bridging downloaders → `/commande/12-mois` & `/abonnements/prolongation`), verified specs from `lib/app-facts.ts`, `directAnswer` (40–70 words), comparison table, and ≥4 collapsible `<details>` FAQs (including iPhone/APK & MAC clarifications on IBO).
4. **Silo 3 — Guides & Troubleshooting (`/guides/**`)**
   - `/guides` (hub) + 4 category hubs (`/guides/categorie/[slug]`):
     - `smart-tv-boitiers` (Samsung Tizen, LG webOS, Fire TV Stick, Android TV, Box Android, TV TCL, Freebox, PC Windows)
     - `depannage` (connexion serveur impossible, code invalide / « détails non valides » & DNS, code expiré, écran noir / chargement infini, chaînes manquantes, application qui plante, retrouver/entrer code après mise à jour)
     - `qualite-4k-chaines` (buffering/coupures & DNS 1.1.1.1, liste des bouquets & VOD)
     - `comparatifs` (Atlas Pro ONTV vs Max, Meilleur abonnement IPTV France 2026 avis, Alternatives TV non compatible)
   - **GEO/AEO rule on every guide:** `directAnswer` strictly **40–70 words**, `keyTakeaways` (4 bullets), ≥1 structured comparison/diagnostic table, ≥3 FAQs (`FAQPage` JSON-LD), unique branded WebP hero image (`1200×675`).
5. **Utility, Legal & System Routes**
   - Transactional (`noIndex: true`): `/commande`, `/commande/[plan]`, `/confirmation`, `/suivi`
   - Support & Legal: `/support`, `/support/merci`, `/cgv`, `/confidentialite`, `/remboursement`
   - AI & Crawl: `/llms.txt` (dynamic `text/plain` route from `lib/app-facts.ts` + plans + guides), `/sitemap.xml`, `/robots.txt` (disallow `/api/`, `/admin`, `/admin/` only — never disallow `noindex` pages)
   - Private Admin (`noIndex: true`, protected by `middleware.ts`): `/admin/login`, `/admin`, `/admin/orders`, `/admin/orders/[id]`, `/admin/customers`, `/admin/renewals`, `/admin/tickets`, `/admin/products`.

---

## 3. SHOPIFY-STYLE E-COMMERCE & MANUAL PAYMENT-LINK FUNNEL

1. **Shopify Dawn Product Detail Page (`/abonnements/[slug]`) — 0 KB extra client JS**
   - Single `<h1>`, responsive CSS grid: **Mobile** = `Badge + H1 + Gallery → PlanBuyBox → Features & Compatibility`; **Desktop (`lg:`)** = `Gallery + Details (7 cols)` + `Sticky PlanBuyBox (5 cols, lg:row-span-2 lg:sticky lg:top-24)`.
   - `PlanBuyBox`: price + strikethrough + `-%` badge, inline `<Link>` variant pills (`Formule 1 Écran: 3/6/12 Mois` + `Multi-Écrans 12 Mois: 2/3/4 Écrans`), 3-point value list, full-width primary CTA `Commander maintenant — {price}€`, renewal link, 3-icon reassurance strip.
   - `PlanMobileStickyBar` (`lg:hidden fixed bottom-0 inset-x-0 z-40` flat white bar).
   - Collapsible `<details>` FAQ accordion + honest Trustpilot proof section (links to public Trustpilot profile with `rel="noopener noreferrer"`, zero fabricated star schema).

2. **Distraction-Free Shopify Checkout (`/commande/[plan]`)**
   - Minimal checkout header/footer (hidden full nav on `/commande/*`).
   - 2-step progress indicator (`1. Coordonnées & Formule` → `2. Instructions de paiement`).
   - Mobile collapsible `<details>` order summary pinned at the **top** of checkout.
   - `CheckoutForm`: Name, Email, **International Phone/WhatsApp input defaulting to France `+33`** (covers FR/BE/CH/LU/CA/DZ/MA/TN/CI/SN/DE/ES/IT/PT/NL/UK/Other; strips leading `0` to clean E.164), 1–4 screens selector, 1-click **12-month upgrade bump** on 3M/6M plans, Carte Bancaire / PayPal preference, expandable server-validated promo code (`lib/coupons.ts` with neutral placeholder `"Saisissez votre code promo"` — **never expose active codes in placeholders!**), honeypot anti-spam. **Do NOT include an old-code / MAC input field.**
   - Submit button: `Recevoir le lien de paiement ({totalPrice}€)` with helper line: *« Aucun débit immédiat — le lien de paiement sécurisé vous est envoyé par e-mail et WhatsApp. »*

3. **Order API, `/confirmation`, & Order Confirmation Email (Exact Manual-Payment Flow)**
   - `POST /api/orders`: IP rate-limited (5/10min), Zod-validated, server-side price + coupon resolution (`lib/pricing.ts` + `lib/coupons.ts`), Supabase upsert `customers` + insert `orders` (`status: "nouvelle_demande"`, promo logged in `notes`), parallel Resend emails (`sendOrderConfirmationEmail` + `sendAdminNewOrderAlert`), returns `redirectUrl: /confirmation?orderId=...&plan=...&devices=...&coupon=...`.
   - `OrderConfirmationEmail.tsx` (Resend, subject: `Demande de commande #{orderId} enregistrée — Instructions de paiement`):
     - Explicitly states **« Aucun prélèvement n'a encore été effectué »**.
     - Contains **ONLY** the Order Details table (`#orderId`, `Formule`, `Connexions`, `Règlement souhaité`, `Statut : En attente de règlement`, `Montant TTC`), an amber **Instructions de paiement** box (*1. lien de paiement sécurisé envoyé d'ici quelques minutes par e-mail — vérifiez boîte de réception & spams — et par WhatsApp ; 2. identifiants envoyés immédiatement après paiement*), and a pre-filled emerald **WhatsApp CTA button** (`Recevoir mon lien pour #{orderId} sur WhatsApp`). **No `/suivi` button and no APK download button in this email.**
   - `/confirmation`: Amber `En attente de règlement` badge, `Demande de commande enregistrée !`, explicit no-charge notice, server-computed Order Summary strip, 3 steps (`Lien de paiement e-mail & WhatsApp` → `Validation règlement` → `Envoi immédiat identifiants`), pre-filled WhatsApp helper CTA, and utility links (`/suivi`, `/applications/ontv-apk`, `/guides`).
   - **Full GA4 E-Commerce Funnel (`lib/analytics.ts`):** `view_item` on PDPs, `begin_checkout` on checkout, deduplicated `purchase` (via `sessionStorage` + exact server-computed price & coupon) on `/confirmation`.

4. **Self-Service Lookup (`/suivi`) & Support (`/support`)**
   - `POST /api/orders/lookup`: rate-limited, Zod-validated numeric `order_number` + case-insensitive `customer_email` read-only Supabase lookup returning only safe status fields + 3-step visual timeline.
   - `/support` + `POST /api/tickets`: math anti-bot challenge + honeypot + IP rate limit + Supabase `tickets` insert + Resend confirmation.

---

## 4. SHOPIFY POLARIS ADMIN PANEL (`/admin/*`)

- **Security:** `lib/admin-auth.ts` (Web Crypto HMAC-SHA256 `HttpOnly`, `SameSite=Lax` cookie verified against `ADMIN_EMAIL` / `ADMIN_EMAILS`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`) + Edge `middleware.ts` protecting `/admin/:path*` and `/api/admin/:path*` + storefront Header/Footer hidden on `/admin/*`.
- **Shell:** Dark `#1A1A1A` topbar (56px) with global search (`#orderId`, email, phone, code) + logout; `#EBEBEB` left sidebar (240px desktop / mobile drawer) with live pending orders & open tickets counts.
- **Modules:**
  - `/admin`: 30-day KPIs (Revenue, Pending, Activated, AOV), "À traiter maintenant" queue, open tickets, plan breakdown.
  - `/admin/orders` & `/admin/orders/[id]`: Shopify status tabs (`Toutes`, `À traiter`, `En cours`, `Activées`, `Annulées`), search, pagination, and 2-column fulfillment panel (`activation_code`, `payment_ref`, `admin_notes`, optional Xtream/M3U, **« Activer & Envoyer par E-mail »** auto-setting `activation_start`/`activation_end` and calling `sendActivationEmail()`, plus 1-click pre-filled **WhatsApp delivery**).
  - `/admin/customers`: Deduplicated customers sorted by LTV + WhatsApp links.
  - `/admin/renewals`: Subscriptions expiring in J-14 or expired <30d + `reminder_sent` status + 1-click WhatsApp renewal nudge.
  - `/admin/tickets`: Support inbox with live status selector (`PATCH /api/admin/tickets/[id]`) + email/WhatsApp reply.
  - `/admin/products`: All 6 SKUs with live Supabase order count & revenue, verified `APP_FACTS` Downloader codes, and active promo codes.

---

## 5. PRE-PUSH SEO GATE & `seo-agent/` LIFECYCLE AUTOMATION

- **`scripts/export-seo-data.mjs` + `scripts/seo-gate.mjs` + `.githooks/pre-push`:**
  - Runs `tsc --noEmit`, `next build`, metadata length/uniqueness checks, `lib/app-facts.ts` facts guard, JSON-LD `@graph` + `entities.json` validator, internal link checker, external link policy checker (no banned mirrors, `rel="noopener"` on external `_blank`), WebP/alt media checker, and 100% `keyword-map.json` sync.
  - Provide npm scripts: `typecheck`, `seo:gate`, `seo:gate:fast`.
- **`seo-agent/` (Python 3 toolchain + `.github/workflows/seo-weekly.yml`):**
  - `AGENTS.md`, `config/keyword-map.json`, `crawl/gsc_fetch.py`, `ga4_fetch.py`, `pagespeed_crux_fetch.py`, `geo_ai_check.py`, `seo_scorecard.py` (5 pillars + French Kandel-Moles readability + IPTV LSI entities), `tickets_seo_intel.py`, `serp_aio_tracker.py`, `offpage_tracker.py`, `indexnow_ping.py`, `run_weekly_cycle.py`.
  - Keep `.env*.local`, `seo-agent/crawl/.venv/`, and `seo-agent/config/gsc-credentials.json` strictly in `.gitignore`.

---

## 6. EXECUTION PROTOCOL — START IN PLANNING MODE

1. **Do NOT write application code yet.** First create `plan-artifact.md` containing:
   - Exact phased build roadmap (Phase 0 Scaffold & Supabase SQL schema → Phase 1 SEO Core & Silos → Phase 2 Shopify PDPs & Checkout/Email Funnel → Phase 3 Shopify Polaris `/admin` → Phase 4 Pre-Push SEO Gate, `seo-agent/` & Verification).
   - Complete Supabase SQL schema (`customers`, `orders`, `tickets` with indexes) and `.env.local.example` template.
   - Exact verification commands and acceptance criteria for every phase.
2. **Wait for my approval on `plan-artifact.md`** before generating files.