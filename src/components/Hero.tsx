import Link from "next/link";
import {
  ArrowRight,
  CoffeeBean,
  Steam,
  Tulip,
  TurkishBorder,
} from "@/components/ui/icons";
import { HeroGrinder } from "@/components/HeroGrinder";

/* Hero — giant two-line couplet + supporting line + dual CTAs, set in an
   Ottoman calligraphic face. Background is a scattered coffee-bean field;
   Turkish tulip ornaments + a tulip-vine border carry the heritage motif. */
export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden coffee-beans">
      <div className="absolute inset-0 brass-glow" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-espresso to-transparent" />

      <div className="relative mx-auto grid max-w-[1240px] gap-10 px-5 pb-20 pt-36 md:px-8 md:pt-44 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-28">
        {/* copy */}
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-grounds-line/70 bg-grounds/40 px-4 py-1.5 text-cream-soft">
            <CoffeeBean className="h-3.5 w-3.5 text-brass" />
            <span className="eyebrow text-[0.66rem] text-brass-bright">
              Handmade in Istanbul since 1870
            </span>
          </div>

          <h1 className="mt-6 font-ottoman text-[3rem] font-normal leading-[1.04] tracking-tight text-cream sm:text-[4.2rem] lg:text-[5rem]">
            Grind by Hand.
            <span className="mt-1 block text-brass-foil">Brew by Heart.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-md text-[1.02rem] leading-relaxed text-cream-faint lg:mx-0">
            Solid-brass coffee, pepper and black-seed grinders — forged by the
            Sözen family for five generations. Built for the slow, deliberate
            ritual of Turkish coffee, made to outlive the kitchen it sits in.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <Link
              href="#collection"
              className="btn-pill btn-primary px-7 py-3.5 text-sm"
            >
              Shop the Grinders <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#heritage"
              className="btn-pill btn-outline px-7 py-3.5 text-sm"
            >
              Our Heritage
            </Link>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6 text-[0.78rem] text-cream-faint lg:justify-start">
            <span>★★★★★ 4.8 · 2,400+ reviews</span>
            <span className="hidden h-3 w-px bg-grounds-line sm:block" />
            <span className="hidden sm:inline">Free US shipping over $60</span>
          </div>
        </div>

        {/* grinder centerpiece under a keyhole arch */}
        <div className="relative mx-auto flex w-full max-w-sm items-end justify-center">
          {/* steam */}
          <div className="steam pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 text-cream-faint/40">
            <Steam className="h-14 w-6" />
          </div>

          {/* tulip corner ornaments */}
          <Tulip className="pointer-events-none absolute -left-1 top-10 z-10 h-7 w-7 -rotate-12 text-brass/70" />
          <Tulip className="pointer-events-none absolute -right-1 top-10 z-10 h-7 w-7 rotate-12 text-brass/70" />

          {/* Ottoman keyhole arch frame */}
          <div className="relative w-full">
            <div className="mx-auto aspect-[3/4.2] w-full rounded-t-[999px] rounded-b-[28px] border border-brass/40 bg-gradient-to-b from-grounds-2 via-grounds to-espresso-2 shadow-[var(--shadow-brass)]">
              <div className="coffee-beans pointer-events-none absolute inset-0 rounded-t-[999px] rounded-b-[28px] opacity-70" />
              <div className="absolute inset-0 flex items-center justify-center">
                <HeroGrinder className="h-[78%] w-auto drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]" />
              </div>
              {/* inner arch hairline */}
              <div className="pointer-events-none absolute inset-4 rounded-t-[999px] rounded-b-[20px] border border-brass/20" />
            </div>
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-grounds-line bg-grounds px-4 py-1.5 text-[0.72rem] font-medium text-brass-bright">
              The Istanbul Coffee Mill
            </span>
          </div>
        </div>
      </div>

      {/* Turkish tulip-vine border band */}
      <div className="relative mx-auto max-w-[1240px] px-5 pb-12 md:px-8 text-brass">
        <TurkishBorder className="opacity-80" />
      </div>
    </section>
  );
}
