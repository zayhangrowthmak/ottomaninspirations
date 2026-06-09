"use client";

import { useState } from "react";
import { ChevronDown } from "@/components/ui/icons";
import type { Faq as FaqItem } from "@/lib/content";

/* FAQ accordion — reduces pre-purchase anxiety (a core CRO lever). */
export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-grounds-line/60 overflow-hidden rounded-[24px] border border-grounds-line/60 bg-grounds/30">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left md:px-6"
            >
              <span className="font-display text-lg text-cream">{item.q}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-brass transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-300 ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-[0.95rem] leading-relaxed text-cream-faint md:px-6">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
