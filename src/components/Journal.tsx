import { journal } from "@/lib/content";
import { ArrowRight, CoffeeBean } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/* "Stories From the Coffee House" — the source's blog/journal section,
   first card featured, the rest stacked. */
export function Journal() {
  const [lead, ...rest] = journal;
  return (
    <section id="journal" className="relative bg-espresso py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <SectionHeading
          eyebrow="From the Journal"
          title="Stories From the Coffee House"
          subtitle="On ritual, brass and the small ceremonies of a well-made cup. Written slowly, like the coffee."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* lead */}
          <Reveal as="article">
            <a
              href="#journal"
              className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-grounds-line/60 bg-grounds/40 transition-colors duration-500 hover:border-brass/50"
            >
              <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-grounds-2 to-espresso-2 md:h-80">
                <div className="ottoman-lattice absolute inset-0 opacity-60" />
                <CoffeeBean className="relative h-24 w-24 text-brass/60 transition-transform duration-700 group-hover:scale-110" />
                {lead.badge && (
                  <span className="absolute left-5 top-5 rounded-full bg-brass px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-wider text-espresso">
                    {lead.badge}
                  </span>
                )}
              </div>
              <div className="p-7">
                <div className="flex items-center gap-3 text-[0.72rem] text-cream-faint">
                  <span>{lead.date}</span>
                  <span className="h-1 w-1 rounded-full bg-brass/60" />
                  <span>{lead.read}</span>
                </div>
                <h3 className="mt-3 font-display text-3xl text-cream">
                  {lead.title}
                </h3>
                <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-cream-faint">
                  {lead.excerpt}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[0.85rem] font-medium text-brass-bright">
                  Read story <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>
          </Reveal>

          {/* stacked rest */}
          <div className="flex flex-col gap-6">
            {rest.map((p, i) => (
              <Reveal as="article" key={p.title} delay={i * 90}>
                <a
                  href="#journal"
                  className="group flex gap-5 rounded-[24px] border border-grounds-line/60 bg-grounds/40 p-5 transition-colors duration-500 hover:border-brass/50"
                >
                  <div className="relative flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-grounds-2 to-espresso-2">
                    <div className="ottoman-lattice absolute inset-0 opacity-60" />
                    <CoffeeBean className="relative h-10 w-10 text-brass/60" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-[0.7rem] text-cream-faint">
                      <span>{p.date}</span>
                      <span className="h-1 w-1 rounded-full bg-brass/60" />
                      <span>{p.read}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl leading-snug text-cream group-hover:text-brass-bright">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[0.85rem] leading-relaxed text-cream-faint">
                      {p.excerpt}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
