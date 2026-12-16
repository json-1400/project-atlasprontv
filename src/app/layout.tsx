import type { Metadata } from "next";
import Script from "next/script";
import { getPublicEnv } from "@/lib/env";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.atlasprontv.net"),
  title: {
    default: "Atlas Pro ONTV Net France",
    template: "%s | Atlas Pro ONTV Net",
  },
  description:
    "Atlas Pro ONTV Net en France : abonnements IPTV 3 à 12 mois, offres multi-écrans, applications officielles et guides d'installation Smart TV.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = getPublicEnv().NEXT_PUBLIC_GA4_MEASUREMENT_ID.trim();

  return (
    <html lang="fr">
      <body className="min-h-screen bg-[#F6F6F7] text-[#0F172A] antialiased">
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
        {children}
      </body>
    </html>
  );
}
