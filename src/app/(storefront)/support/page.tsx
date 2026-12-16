import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { TicketForm } from "@/components/support/TicketForm";
import { buildSimplePageGraph } from "@/lib/schema-pages";
import { buildPageMetadata } from "@/lib/seo";
import { buildPublicWhatsAppUrl } from "@/lib/whatsapp";

export const metadata = buildPageMetadata({
  path: "/support",
  title: "Support Client & Assistance Technique — Atlas Pro ONTV Net",
  description:
    "Besoin d'aide pour une commande, un renouvellement ou une configuration TV ? Ouvrez un ticket auprès de notre équipe francophone.",
});

export default function SupportPage() {
  const breadcrumbs = [{ label: "Accueil", href: "/" }, { label: "Support" }] as const;
  const schemaGraph = buildSimplePageGraph({
    path: "/support",
    title: "Support Client & Assistance Technique — Atlas Pro ONTV Net",
    description:
      "Besoin d'aide pour une commande, un renouvellement ou une configuration TV ? Ouvrez un ticket auprès de notre équipe francophone.",
    breadcrumbs,
  });

  const waHref = buildPublicWhatsAppUrl(
    "Bonjour Support Atlas Pro ONTV Net, j'ai besoin d'assistance technique."
  );

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <JsonLdScript data={schemaGraph} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-[#0F172A] sm:text-3xl">
          Support Client Atlas Pro ONTV Net
        </h1>
        <p className="mt-2 text-sm text-[#475569]">
          Notre équipe francophone vous accompagne 7j/7 pour l&apos;installation sur
          téléviseur ou boîtier, le suivi d&apos;une demande ou la prolongation de
          votre accès.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
          <Link
            href="/guides/categorie/depannage"
            className="rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-3.5 py-2 text-[#0F172A] hover:border-[#7410DA]"
          >
            Consulter les guides de dépannage
          </Link>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-[#7410DA] bg-[#F3E8FF] px-3.5 py-2 text-[#7410DA]"
          >
            Assistance WhatsApp directe
          </a>
        </div>
      </header>

      <TicketForm />
    </div>
  );
}
