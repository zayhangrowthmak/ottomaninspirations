"use client";

import { useState } from "react";
import { ArrowRight, Grinder, CoffeeBean, Steam } from "@/components/ui/icons";

/* The source's "Save Your Spot" reservation banner — recast as the email
   capture the brief calls for (Klaviyo welcome-flow entry point). */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="relative overflow-hidden bg-espresso px-5 py-16 md:px-8 md:py-24">
      <div className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[36px] border border-brass/40 bg-gradient-to-br from-grounds-2 via-grounds to-espresso-2">
        <div className="ottoman-lattice absolute inset-0 opacity-50" />
        <div className="absolute inset-0 brass-glow" />

        <div className="relative grid items-center gap-8 p-8 md:grid-cols-[1.2fr_0.8fr] md:p-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-grounds-line/70 bg-espresso/50 px-4 py-1.5">
              <CoffeeBean className="h-3.5 w-3.5 text-brass" />
              <span className="eyebrow text-[0.66rem] text-brass-bright">
                Join the Ritual
              </span>
            </span>

            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-cream md:text-5xl">
              Bring the Ritual Home
            </h2>
            <p className="mt-4 max-w-md text-[1rem] leading-relaxed text-cream-faint">
              Sign up for the brewing guide, early access to new mills, and
              <span className="text-brass-bright"> 10% off</span> your first
              order. Slow coffee, straight to your inbox.
            </p>

            {done ? (
              <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-iznik/50 bg-iznik-deep/20 px-5 py-3 text-sm text-cream">
                <CoffeeBean className="h-4 w-4 text-iznik" />
                Hoş geldiniz — welcome. Check your inbox for the code.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.includes("@")) setDone(true);
                }}
                className="mt-7 flex flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full rounded-full border border-grounds-line bg-espresso/60 px-5 py-3.5 text-sm text-cream placeholder:text-cream-faint/70 outline-none transition-colors focus:border-brass"
                />
                <button
                  type="submit"
                  className="btn-pill btn-primary shrink-0 px-6 py-3.5 text-sm"
                >
                  Get 10% Off <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
            <p className="mt-3 text-[0.72rem] text-cream-faint/80">
              No spam, just coffee. Unsubscribe anytime.
            </p>
          </div>

          {/* ornament */}
          <div className="relative hidden justify-center md:flex">
            <div className="steam absolute left-1/2 top-0 -translate-x-1/2 text-cream-faint/40">
              <Steam className="h-12 w-5" />
            </div>
            <Grinder
              variant="coffee"
              className="h-64 w-auto drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
