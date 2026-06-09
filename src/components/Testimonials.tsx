import { testimonials } from "@/lib/content";
import { Quote, Star } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/* "Loved Across the Table" — the source's testimonials block, restyled. */
export function Testimonials() {
  return (
    <section className="relative bg-espresso-2 py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <SectionHeading
          eyebrow="What People Say"
          title="Loved Across the Table"
          subtitle="From first-generation kitchens to brand-new ones — the cup tastes the same."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <figure className="flex h-full flex-col rounded-[26px] border border-grounds-line/60 bg-grounds/40 p-7">
                <Quote className="h-7 w-7 text-brass/70" />
                <div className="mt-3 flex gap-0.5 text-brass">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-cream-soft">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-grounds-line/60 pt-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-brass/40 bg-espresso font-display text-sm text-brass-bright">
                    {t.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-cream">
                      {t.name}
                    </span>
                    <span className="block text-[0.74rem] text-cream-faint">
                      {t.city}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
