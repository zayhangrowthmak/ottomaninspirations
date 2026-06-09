"use client";

import { useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/content";
import {
  AmazonGlyph,
  ArrowRight,
  Check,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Truck,
} from "@/components/ui/icons";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-brass">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < Math.round(rating) ? "" : "opacity-25"}`}
        />
      ))}
    </span>
  );
}

const trust = [
  { Icon: Truck, label: "Free US shipping over $60" },
  { Icon: ShieldCheck, label: "Lifetime burr guarantee" },
  { Icon: ArrowRight, label: "30-day easy returns" },
  { Icon: Lock, label: "Secure checkout" },
];

export function BuyBox({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [showSticky, setShowSticky] = useState(false);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => setShowSticky(!e.isIntersecting && e.boundingClientRect.top < 0),
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function addToCart() {
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  const saving =
    product.compareAt &&
    Number(product.compareAt.replace(/[^0-9.]/g, "")) -
      Number(product.price.replace(/[^0-9.]/g, ""));

  return (
    <div>
      {product.badge && (
        <span className="inline-block rounded-full bg-brass px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-wider text-espresso">
          {product.badge}
        </span>
      )}

      <h1 className="mt-3 font-display text-3xl leading-tight text-cream md:text-4xl">
        {product.name}
      </h1>

      {/* rating + social proof */}
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-cream-faint">
        <Stars rating={product.rating} />
        <span className="font-medium text-cream">{product.rating.toFixed(1)}</span>
        <a href="#reviews" className="underline-offset-2 hover:underline">
          {product.reviews.toLocaleString()} reviews
        </a>
        <span className="h-3 w-px bg-grounds-line" />
        <span className="text-iznik">In stock</span>
      </div>

      {/* price */}
      <div className="mt-5 flex items-end gap-3">
        <span className="font-display text-4xl text-cream">{product.price}</span>
        {product.compareAt && (
          <span className="mb-1 text-lg text-cream-faint line-through">
            {product.compareAt}
          </span>
        )}
        {saving ? (
          <span className="mb-1.5 rounded-full bg-iznik-deep/30 px-2.5 py-1 text-[0.72rem] font-semibold text-iznik">
            Save ${saving}
          </span>
        ) : null}
      </div>
      <p className="mt-1 text-[0.78rem] text-cream-faint">
        Tax included. Shipping calculated at checkout.
      </p>

      <p className="mt-5 text-[1.02rem] leading-relaxed text-cream-soft">
        {product.blurb}
      </p>

      {/* highlights */}
      <ul className="mt-5 space-y-2.5">
        {product.highlights.map((h) => (
          <li key={h} className="flex items-start gap-2.5 text-[0.92rem] text-cream-soft">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-iznik-deep/25 text-iznik">
              <Check className="h-3 w-3" />
            </span>
            {h}
          </li>
        ))}
      </ul>

      {/* quantity + CTAs */}
      <div ref={ctaRef} className="mt-7">
        <div className="flex items-stretch gap-3">
          <div className="flex items-center rounded-full border border-grounds-line">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="flex h-12 w-11 items-center justify-center text-cream-faint transition-colors hover:text-cream"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-8 text-center font-display text-lg text-cream tabular-nums">
              {qty}
            </span>
            <button
              onClick={() => setQty((q) => Math.min(9, q + 1))}
              aria-label="Increase quantity"
              className="flex h-12 w-11 items-center justify-center text-cream-faint transition-colors hover:text-cream"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            onClick={addToCart}
            className="btn-pill btn-primary flex-1 px-6 py-3.5 text-sm"
          >
            {added ? (
              <>
                <Check className="h-4 w-4" /> Added to cart
              </>
            ) : (
              <>Add to Cart · {product.price}</>
            )}
          </button>
        </div>

        <a
          href={product.amazon}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pill btn-amazon mt-3 w-full px-6 py-3.5 text-sm"
        >
          <AmazonGlyph className="h-4 w-4" /> Buy on Amazon
        </a>
      </div>

      {/* trust row */}
      <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-grounds-line/60 pt-6">
        {trust.map(({ Icon, label }) => (
          <li key={label} className="flex items-center gap-2.5 text-[0.82rem] text-cream-faint">
            <Icon className="h-4 w-4 shrink-0 text-brass" />
            {label}
          </li>
        ))}
      </ul>

      {/* sticky add-to-cart bar */}
      <div
        className={`fixed inset-x-0 bottom-0 z-50 border-t border-grounds-line/70 bg-grounds/90 backdrop-blur-xl transition-transform duration-300 ${
          showSticky ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="mx-auto flex max-w-[1100px] items-center gap-4 px-5 py-3 md:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="hidden h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#f4e7d3] to-[#e3d2b6] sm:flex">
              <img src={product.image} alt="" className="h-9 w-9 object-contain mix-blend-multiply" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-cream">{product.name}</span>
              <span className="text-[0.78rem] text-cream-faint">
                {product.price}
                {product.compareAt && (
                  <span className="ml-1.5 line-through">{product.compareAt}</span>
                )}
              </span>
            </span>
          </div>
          <button onClick={addToCart} className="btn-pill btn-primary shrink-0 px-6 py-3 text-sm">
            {added ? "Added ✓" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
