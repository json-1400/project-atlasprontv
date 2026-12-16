import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";

const NAV_LINKS = [
  { href: "/abonnements", label: "Abonnements" },
  { href: "/abonnements/multi-ecrans", label: "Multi-Écrans" },
  { href: "/abonnements/prolongation", label: "Prolongation" },
  { href: "/applications", label: "Applications & APK" },
  { href: "/guides", label: "Guides TV" },
  { href: "/suivi", label: "Suivi" },
  { href: "/support", label: "Support" },
] as const;

export function StorefrontHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E3E3E3] bg-white">
      <div className="bg-[#0F172A] px-4 py-2 text-center text-xs font-medium text-white">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[#7410DA]" aria-hidden="true" />
          Paiement sécurisé par lien envoyé par e-mail &amp; WhatsApp — aucun prélèvement immédiat
        </span>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-bold tracking-tight text-[#0F172A]"
        >
          <Image
            src="/images/atlasprontv-logo.webp"
            alt="Logo Atlas Pro ONTV Net"
            width={36}
            height={36}
            sizes="36px"
            priority
            className="h-9 w-9 rounded-lg object-contain"
          />
          <span className="text-base sm:text-lg">ATLASPRONTV</span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#1E293B] hover:text-[#7410DA]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/commande/12-mois"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#7410DA] px-4 py-2 text-sm font-semibold text-white hover:bg-[#5E0DB3]"
          >
            <span>Commander 12 Mois</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <nav
        aria-label="Navigation mobile"
        className="flex gap-4 overflow-x-auto border-t border-[#E3E3E3] bg-[#F6F6F7] px-4 py-2 lg:hidden"
      >
        {NAV_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="shrink-0 text-xs font-medium text-[#1E293B] hover:text-[#7410DA]"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
