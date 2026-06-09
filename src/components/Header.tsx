"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CoffeeBean } from "@/components/ui/icons";

const nav = [
  { label: "Grinders", href: "#collection" },
  { label: "Heritage", href: "#heritage" },
  { label: "The Grind Guide", href: "#guide" },
  { label: "Journal", href: "#journal" },
];

/* Floating rounded "pill" masthead that tightens on scroll — the same
   tic as the source café template, restyled in espresso + brass. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <div
        className={`mx-auto flex max-w-[1240px] items-center justify-between rounded-[22px] border border-grounds-line/70 px-4 transition-all duration-500 md:px-6 ${
          scrolled
            ? "bg-grounds/80 py-2.5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)] backdrop-blur-xl"
            : "bg-grounds/40 py-3.5 backdrop-blur-md"
        }`}
      >
        {/* wordmark */}
        <Link href="#hero" className="flex items-center gap-2.5">
          <CoffeeBean className="h-5 w-5 text-brass" />
          <span className="font-display text-lg leading-none tracking-tight text-cream md:text-xl">
            Ottoman <span className="italic text-brass-bright">Inspirations</span>
          </span>
        </Link>

        {/* center nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              className="text-[0.82rem] font-medium text-cream-soft transition-colors hover:text-brass-bright"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        {/* cta */}
        <div className="flex items-center gap-2">
          <Link
            href="#collection"
            className="btn-pill btn-primary px-4 py-2 text-[0.8rem] md:px-5"
          >
            Shop Collection
          </Link>
          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-grounds-line/70 text-cream lg:hidden"
          >
            <span className="text-lg leading-none">{open ? "×" : "≡"}</span>
          </button>
        </div>
      </div>

      {/* mobile sheet */}
      {open && (
        <div className="mx-auto mt-2 max-w-[1240px] rounded-[22px] border border-grounds-line/70 bg-grounds/95 p-3 backdrop-blur-xl lg:hidden">
          {nav.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm text-cream-soft hover:bg-espresso-2 hover:text-brass-bright"
            >
              {n.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
