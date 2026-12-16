import { ChevronDown } from "lucide-react";
import type { FaqEntry } from "@/lib/schema-core";

export function FaqAccordion({
  title = "Questions fréquentes",
  items,
}: {
  title?: string;
  items: readonly FaqEntry[];
}) {
  return (
    <section className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
      <h2 className="text-xl font-bold text-[#0F172A] sm:text-2xl">{title}</h2>
      <div className="mt-5 divide-y divide-[#E3E3E3]">
        {items.map((item, idx) => (
          <details key={idx} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-[#0F172A]">
              <span>{item.question}</span>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-[#475569] group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
