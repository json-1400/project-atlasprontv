import { PolarisShell } from "@/components/admin/PolarisShell";
import { getAdminBadgeCounts } from "@/lib/admin-queries";

export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const counts = await getAdminBadgeCounts();

  return (
    <PolarisShell
      pendingOrdersCount={counts.pendingOrders}
      openTicketsCount={counts.openTickets}
      unreadChatsCount={counts.unreadChats}
    >
      {children}
    </PolarisShell>
  );
}
