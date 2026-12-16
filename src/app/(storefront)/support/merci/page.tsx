import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/support/merci",
  title: "Ticket support enregistré — Atlas Pro ONTV Net",
  description: "Confirmation de réception de votre demande auprès de notre équipe support.",
  noIndex: true,
});

interface SupportMerciProps {
  searchParams: Promise<{ ticket?: string }>;
}

export default async function SupportMerciPage({ searchParams }: SupportMerciProps) {
  const sp = await searchParams;
  const ticketNum = (sp.ticket ?? "").replace(/\D/g, "") || "EN-COURS";
  const breadcrumbs = [
    { label: "Accueil", href: "/" },
    { label: "Support", href: "/support" },
    { label: "Confirmation" },
  ] as const;

  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-12 sm:px-6">
      <Breadcrumbs items={breadcrumbs} />
      <section className="rounded-xl border border-[#E3E3E3] bg-white p-6 text-center sm:p-8">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#15803D]" aria-hidden="true" />
        <h1 className="mt-4 text-2xl font-bold text-[#0F172A]">
          Ticket support #{ticketNum} bien envoyé
        </h1>
        <p className="mt-2 text-sm text-[#475569]">
          Un accusé de réception vient d&apos;être envoyé à votre adresse e-mail.
          Notre équipe technique vous répondra dans les plus brefs délais.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/guides"
            className="rounded-lg bg-[#7410DA] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5E0DB3]"
          >
            Consulter nos guides
          </Link>
          <Link
            href="/suivi"
            className="rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-5 py-2.5 text-sm font-semibold text-[#0F172A]"
          >
            Suivi de commande
          </Link>
        </div>
      </section>
    </div>
  );
}
