import { CheckoutHeader } from "@/components/layout/CheckoutHeader";
import { CheckoutFooter } from "@/components/layout/CheckoutFooter";

export default function CheckoutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F6F6F7]">
      <CheckoutHeader />
      <main className="flex-1">{children}</main>
      <CheckoutFooter />
    </div>
  );
}
