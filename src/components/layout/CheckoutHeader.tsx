import Image from "next/image";
import Link from "next/link";
import { Lock } from "lucide-react";

export function CheckoutHeader() {
  return (
    <header className="border-b border-[#E3E3E3] bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-base font-bold text-[#0F172A]"
        >
          <Image
            src="/images/atlasprontv-logo.webp"
            alt="Logo Atlas Pro ONTV Net"
            width={32}
            height={32}
            sizes="32px"
            priority
            className="h-8 w-8 rounded-lg object-contain"
          />
          <span>ATLASPRONTV</span>
        </Link>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569]">
          <Lock className="h-3.5 w-3.5 text-[#7410DA]" aria-hidden="true" />
          Demande sécurisée sans débit immédiat
        </span>
      </div>
    </header>
  );
}
