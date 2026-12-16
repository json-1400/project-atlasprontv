import Image from "next/image";
import Link from "next/link";
import { buildPublicWhatsAppUrl } from "@/lib/whatsapp";

export function StorefrontFooter() {
  const waHref = buildPublicWhatsAppUrl(
    "Bonjour Atlas Pro ONTV Net, j'ai une question avant de commander."
  );

  return (
    <footer className="mt-16 border-t border-[#E3E3E3] bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <Image
              src="/images/atlasprontv-logo.webp"
              alt="Logo Atlas Pro ONTV Net"
              width={32}
              height={32}
              sizes="32px"
              className="h-8 w-8 rounded-lg object-contain"
            />
            <p className="text-base font-bold text-[#0F172A]">ATLASPRONTV</p>
          </div>
          <p className="mt-2 text-sm text-[#475569]">
            Boutique francophone d&apos;abonnements Atlas Pro ONTV, guides
            d&apos;installation Smart TV et assistance technique 7j/7.
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#7410DA]"
          >
            Contacter sur WhatsApp
          </a>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[#0F172A]">
            Abonnements
          </p>
          <ul className="mt-3 space-y-2 text-sm text-[#475569]">
            <li>
              <Link href="/abonnements/12-mois" className="hover:text-[#7410DA]">
                Atlas Pro 12 Mois (40 €)
              </Link>
            </li>
            <li>
              <Link href="/abonnements/6-mois" className="hover:text-[#7410DA]">
                Atlas Pro 6 Mois (30 €)
              </Link>
            </li>
            <li>
              <Link href="/abonnements/3-mois" className="hover:text-[#7410DA]">
                Atlas Pro 3 Mois (20 €)
              </Link>
            </li>
            <li>
              <Link href="/abonnements/multi-ecrans" className="hover:text-[#7410DA]">
                Offres Multi-Écrans (2 à 4 TV)
              </Link>
            </li>
            <li>
              <Link href="/abonnements/prolongation" className="hover:text-[#7410DA]">
                Prolongation sans compte
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[#0F172A]">
            Applications &amp; Guides
          </p>
          <ul className="mt-3 space-y-2 text-sm text-[#475569]">
            <li>
              <Link href="/applications/ontv-apk" className="hover:text-[#7410DA]">
                Atlas Pro ONTV APK (822648)
              </Link>
            </li>
            <li>
              <Link href="/applications/max-apk" className="hover:text-[#7410DA]">
                Atlas Pro Max APK (388685)
              </Link>
            </li>
            <li>
              <Link href="/applications/ibo-apk" className="hover:text-[#7410DA]">
                IBO Player &amp; Smart TV
              </Link>
            </li>
            <li>
              <Link href="/guides/categorie/smart-tv-boitiers" className="hover:text-[#7410DA]">
                Guides Smart TV &amp; Boîtiers
              </Link>
            </li>
            <li>
              <Link href="/guides/categorie/depannage" className="hover:text-[#7410DA]">
                Dépannage &amp; Erreurs
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[#0F172A]">
            Service &amp; Informations
          </p>
          <ul className="mt-3 space-y-2 text-sm text-[#475569]">
            <li>
              <Link href="/suivi" className="hover:text-[#7410DA]">
                Suivi de commande
              </Link>
            </li>
            <li>
              <Link href="/support" className="hover:text-[#7410DA]">
                Ouvrir un ticket support
              </Link>
            </li>
            <li>
              <Link href="/cgv" className="hover:text-[#7410DA]">
                Conditions Générales de Vente
              </Link>
            </li>
            <li>
              <Link href="/confidentialite" className="hover:text-[#7410DA]">
                Politique de Confidentialité
              </Link>
            </li>
            <li>
              <Link href="/remboursement" className="hover:text-[#7410DA]">
                Politique de Remboursement
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#E3E3E3] bg-[#F6F6F7] px-4 py-4 text-center text-xs text-[#475569]">
        © {new Date().getFullYear()} Atlas Pro ONTV Net — https://www.atlasprontv.net — Tous droits réservés.
      </div>
    </footer>
  );
}
