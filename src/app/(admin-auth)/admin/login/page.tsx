import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/admin/login",
  title: "Connexion Polaris Admin — Atlas Pro ONTV Net",
  description: "Accès réservé à l'administration Atlas Pro ONTV Net.",
  noIndex: true,
});

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F6F6F7] px-4">
      <AdminLoginForm />
    </div>
  );
}
