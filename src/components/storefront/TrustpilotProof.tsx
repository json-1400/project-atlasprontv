import { ExternalLink, ShieldCheck } from "lucide-react";
import { getPublicEnv } from "@/lib/env";

export function TrustpilotProof() {
  const trustpilotUrl = getPublicEnv().NEXT_PUBLIC_TRUSTPILOT_URL;

  return (
    <section className="rounded-xl border border-[#E3E3E3] bg-white p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#7410DA]" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-bold text-[#0F172A]">
              Retours clients vérifiables sur Trustpilot
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Consultez librement les avis publiés par les utilisateurs francophones
              directement sur notre page publique Trustpilot.
            </p>
          </div>
        </div>
        <a
          href={trustpilotUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:border-[#7410DA]"
        >
          <span>Voir la fiche Trustpilot</span>
          <ExternalLink className="h-4 w-4 text-[#7410DA]" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
