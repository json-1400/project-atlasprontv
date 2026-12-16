import { AdminChatWorkspace } from "@/components/admin/AdminChatWorkspace";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  path: "/admin/chat",
  title: "Chat en direct — Polaris Admin",
  description: "Boîte de réception et réponses en direct du chat visiteurs.",
  noIndex: true,
});

export default async function AdminChatPage({
  searchParams,
}: {
  searchParams: Promise<{ session?: string }>;
}) {
  const sp = await searchParams;
  return <AdminChatWorkspace initialSessionId={sp.session} />;
}
