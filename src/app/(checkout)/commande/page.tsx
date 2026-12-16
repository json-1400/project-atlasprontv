import { redirect } from "next/navigation";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/commande",
  title: "Commande Atlas Pro ONTV — Sélection",
  description: "Accès au formulaire de commande sécurisé Atlas Pro ONTV Net.",
  noIndex: true,
});

export default function CommandeIndexPage() {
  redirect("/commande/12-mois");
}
