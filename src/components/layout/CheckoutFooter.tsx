import Link from "next/link";

export function CheckoutFooter() {
  return (
    <footer className="mt-12 border-t border-[#E3E3E3] bg-white px-4 py-6">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 text-xs text-[#475569]">
        <p>© {new Date().getFullYear()} Atlas Pro ONTV Net</p>
        <div className="flex flex-wrap gap-4">
          <Link href="/cgv" className="hover:text-[#7410DA]">
            CGV
          </Link>
          <Link href="/confidentialite" className="hover:text-[#7410DA]">
            Confidentialité
          </Link>
          <Link href="/remboursement" className="hover:text-[#7410DA]">
            Remboursement
          </Link>
          <Link href="/support" className="hover:text-[#7410DA]">
            Support
          </Link>
        </div>
      </div>
    </footer>
  );
}
