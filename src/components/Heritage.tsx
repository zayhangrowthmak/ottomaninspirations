import Link from "next/link";
import { stats } from "@/lib/content";
import { ArrowRight, Crescent, Grinder, CoffeeBean } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";

/* "Our Story" — split layout with a mihrab-framed grinder stack on the
   left and the Sözen heritage narrative + count-up stats on the right. */
export function Heritage() {
  return (
    <section id="heritage" className="relative bg-espresso-2 py-20 md:py-28">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
        {/* visual side */}
        <Reveal className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[24px] border border-brass/40 bg-gradient-to-b from-grounds-2 to-espresso">
              <div className="ottoman-lattice absolute inset-0 opacity-60" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Grinder variant="coffee" className="h-[80%] w-auto" />
              </div>
            </div>
            <div className="grid gap-4">
              <div className="relative aspect-square overflow-hidden rounded-[24px] border border-grounds-line/60 bg-gradient-to-br from-grounds to-espresso-2">
                <div className="ottoman-lattice absolute inset-0 opacity-60" />
                <div className="absolute inset-0 flex items-center justify-center text-brass/70">
                  <CoffeeBean className="h-16 w-16" />
                </div>
              </div>
              <div className="relative aspect-square overflow-hidden rounded-[24px] border border-grounds-line/60 bg-gradient-to-br from-iznik-deep/40 to-espresso-2">
                <div className="ottoman-lattice absolute inset-0 opacity-50" />
                <div className="absolute inset-0 flex items-center justify-center text-iznik">
                  <Crescent className="h-14 w-14" />
                </div>
              </div>
            </div>
          </div>
          {/* est. badge */}
          <div className="absolute -bottom-5 left-6 rounded-2xl border border-brass/40 bg-grounds px-5 py-3 shadow-[var(--shadow-brass)]">
            <p className="font-display text-2xl text-brass-bright">Est. 1870</p>
            <p className="text-[0.7rem] uppercase tracking-wider text-cream-faint">
              Sözen Family · Istanbul
            </p>
          </div>
        </Reveal>

        {/* copy side */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-grounds-line/70 bg-grounds/50 px-4 py-1.5">
            <CoffeeBean className="h-3.5 w-3.5 text-brass" />
            <span className="eyebrow text-[0.66rem] text-brass-bright">Our Heritage</span>
          </span>

          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-cream md:text-[3.25rem]">
            More Than Just a Grinder
          </h2>

          <p className="mt-5 max-w-lg text-[1rem] leading-relaxed text-cream-faint">
            On a corner of Eminönü, by the spice market, the Sözen family has
            been turning brass into grinders since 1870. Five generations later,
            the burrs are still set by hand and tested by ear — the same way a
            good cezve of coffee has always been judged.
          </p>
          <p className="mt-4 max-w-lg text-[1rem] leading-relaxed text-cream-faint">
            Ottoman Inspirations brings that workshop to your counter, as the
            family&rsquo;s exclusive home in North America.
          </p>

          {/* stats */}
          <div className="mt-9 grid grid-cols-3 gap-4 border-y border-grounds-line/60 py-6">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl text-brass-bright md:text-4xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-[0.74rem] leading-snug text-cream-faint">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="#guide" className="btn-pill btn-primary px-6 py-3 text-sm">
              Discover the Craft <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="#journal" className="btn-pill btn-outline px-6 py-3 text-sm">
              Read the Journal
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
