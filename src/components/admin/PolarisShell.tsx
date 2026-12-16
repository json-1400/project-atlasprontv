"use client";
// CLIENT: Interactive Shopify Polaris shell with topbar search, logout and mobile sidebar drawer

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  LayoutDashboard,
  ShoppingBag,
  Users,
  RefreshCw,
  MessageSquare,
  MessageCircle,
  Package,
  Search,
  LogOut,
  Menu,
  X,
} from "lucide-react";

export function PolarisShell({
  pendingOrdersCount,
  openTicketsCount,
  unreadChatsCount = 0,
  children,
}: {
  pendingOrdersCount: number;
  openTicketsCount: number;
  unreadChatsCount?: number;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [searchValue, setSearchValue] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);

  const totalAlerts =
    pendingOrdersCount + openTicketsCount + unreadChatsCount;

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.title =
      totalAlerts > 0
        ? `(${totalAlerts}) Atlas Pro Polaris`
        : "Atlas Pro Polaris";
  }, [totalAlerts]);

  const navItems = [
    { href: "/admin", label: "Accueil KPIs", icon: LayoutDashboard, badge: null },
    {
      href: "/admin/orders",
      label: "Commandes",
      icon: ShoppingBag,
      badge: pendingOrdersCount > 0 ? pendingOrdersCount : null,
    },
    { href: "/admin/customers", label: "Clients", icon: Users, badge: null },
    { href: "/admin/renewals", label: "Renouvellements", icon: RefreshCw, badge: null },
    {
      href: "/admin/chat",
      label: "Chat en direct",
      icon: MessageCircle,
      badge: unreadChatsCount > 0 ? unreadChatsCount : null,
    },
    {
      href: "/admin/tickets",
      label: "Tickets",
      icon: MessageSquare,
      badge: openTicketsCount > 0 ? openTicketsCount : null,
    },
    { href: "/admin/products", label: "Produits & Codes", icon: Package, badge: null },
  ];

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = searchValue.trim();
    router.push(q ? `/admin/orders?q=${encodeURIComponent(q)}` : "/admin/orders");
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F6F6F7] text-[#0F172A]">
      {/* Dark #1A1A1A Polaris Topbar (56px) */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-3 bg-[#1A1A1A] px-4 text-white">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Menu admin"
            className="rounded p-1.5 text-white hover:bg-[#333333] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <Link href="/admin" className="text-sm font-bold tracking-tight text-white">
            Atlas Pro Polaris
          </Link>
        </div>

        <form onSubmit={handleSearch} className="hidden flex-1 max-w-md sm:block">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#94A3B8]" />
            <input
              type="search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Rechercher #commande, e-mail, tél, code..."
              className="w-full rounded-lg border border-[#334155] bg-[#262626] py-1.5 pl-9 pr-3 text-xs text-white placeholder:text-[#94A3B8] focus:border-[#008060] focus:outline-none"
            />
          </div>
        </form>

        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              type="button"
              onClick={() => setBellOpen((p) => !p)}
              aria-label="Notifications"
              className="relative rounded-lg border border-[#334155] p-1.5 text-white hover:bg-[#262626]"
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
              {totalAlerts > 0 ? (
                <span className="absolute -right-1.5 -top-1.5 rounded-full bg-[#008060] px-1.5 text-[10px] font-bold text-white">
                  {totalAlerts}
                </span>
              ) : null}
            </button>

            {bellOpen ? (
              <div className="absolute right-0 z-50 mt-2 w-64 rounded-xl border border-[#E3E3E3] bg-white p-3 text-xs text-[#0F172A] shadow-lg">
                <p className="mb-2 font-bold">À traiter maintenant</p>
                <div className="space-y-1.5">
                  <Link
                    href="/admin/orders?tab=a_traiter"
                    onClick={() => setBellOpen(false)}
                    className="flex items-center justify-between rounded-lg p-2 hover:bg-[#F6F6F7]"
                  >
                    <span>Commandes en attente</span>
                    <span className="font-bold text-[#008060]">{pendingOrdersCount}</span>
                  </Link>
                  <Link
                    href="/admin/chat"
                    onClick={() => setBellOpen(false)}
                    className="flex items-center justify-between rounded-lg p-2 hover:bg-[#F6F6F7]"
                  >
                    <span>Chats non lus</span>
                    <span className="font-bold text-[#008060]">{unreadChatsCount}</span>
                  </Link>
                  <Link
                    href="/admin/tickets?status=ouvert"
                    onClick={() => setBellOpen(false)}
                    className="flex items-center justify-between rounded-lg p-2 hover:bg-[#F6F6F7]"
                  >
                    <span>Tickets ouverts</span>
                    <span className="font-bold text-[#008060]">{openTicketsCount}</span>
                  </Link>
                </div>
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#262626]"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Déconnexion</span>
          </button>
        </div>
      </header>

      <div className="flex">
        {/* #EBEBEB Left Sidebar (240px desktop / mobile drawer) */}
        <aside
          className={`${
            mobileOpen ? "fixed inset-y-14 left-0 z-30 block" : "hidden"
          } w-60 shrink-0 border-r border-[#D4D4D8] bg-[#EBEBEB] p-3 lg:block lg:min-h-[calc(100vh-3.5rem)]`}
        >
          <nav aria-label="Menu administration" className="space-y-1">
            {navItems.map((item) => {
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={
                    active
                      ? "flex items-center justify-between rounded-lg bg-white px-3 py-2 text-sm font-semibold text-[#0F172A] shadow-sm"
                      : "flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[#1E293B] hover:bg-[#E2E2E2]"
                  }
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-[#008060]" aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== null ? (
                    <span className="rounded-full bg-[#008060] px-2 py-0.5 text-[11px] font-bold text-white">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 border-t border-[#D4D4D8] pt-4">
            <Link
              href="/"
              className="block rounded-lg px-3 py-2 text-xs font-semibold text-[#475569] hover:text-[#0F172A]"
            >
              ← Retour à la boutique
            </Link>
          </div>
        </aside>

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
