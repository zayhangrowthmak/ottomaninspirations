import { grindGuide } from "@/lib/content";
import { ArrowRight, Grinder } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/* The source's three "Brewing Stations" location cards — repurposed as
   the three things a Sözen mill is built to grind. Same 3-up card visual,
   relevant content. */
export function GrindGuide() {
  return (
    <section id="guide" className="relative bg-espresso py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <SectionHeading
          eyebrow="One Mill, Many Rituals"
          title="The Grind Guide"
          subtitle="Every grinder is calibrated for a single texture. Choose by what you reach for most."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {grindGuide.map((g, i) => (
            <Reveal as="article" key={g.title} delay={i * 90}>
              <div className="group h-full overflow-hidden rounded-[26px] border border-grounds-line/60 bg-grounds/40 transition-colors duration-500 hover:border-brass/50">
                <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-b from-grounds-2 to-espresso-2">
                  <div className="ottoman-lattice absolute inset-0 opacity-50" />
                  <Grinder
                    variant={g.variant}
                    className="relative h-[80%] w-auto transition-transform duration-700 group-hover:scale-105 drop-shadow-[0_20px_28px_rgba(0,0,0,0.5)]"
                  />
                  <span className="absolute right-4 top-4 rounded-full border border-grounds-line bg-espresso/70 px-3 py-1 text-[0.66rem] uppercase tracking-wider text-brass-bright backdrop-blur">
                    {g.origin}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl text-cream">{g.title}</h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-cream-faint">
                    {g.note}
                  </p>
                  <button className="mt-5 inline-flex items-center gap-1.5 text-[0.82rem] font-medium text-brass-bright transition-colors hover:text-cream">
                    Shop this grind <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
