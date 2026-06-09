import Link from "next/link";
import { products } from "@/lib/content";
import { AmazonGlyph, ArrowRight, CoffeeBean, Star } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/* "Our Signature Grinders" — the source's signature-dishes rail, recast
   as a product grid with Add-to-Cart + the brief's "Buy on Amazon"
   secondary action on every card. */
export function Collection() {
  return (
    <section id="collection" className="relative bg-espresso-2 py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <SectionHeading
          eyebrow="From the Workshop"
          title="Our Signature Grinders"
          subtitle="A small, deliberate range. Each mill is turned, engraved and burr-fitted by hand — then calibrated for exactly one job."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal as="article" key={p.name} delay={i * 70}>
              <div className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-grounds-line/60 bg-grounds/50 transition-colors duration-500 hover:border-brass/50">
                {/* visual — real product photo on a light tile; white photo
                    backgrounds blend into the cream via mix-blend-multiply */}
                <Link
                  href={`/products/${p.handle}`}
                  className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-b from-[#f4e7d3] to-[#e3d2b6]"
                >
                  {p.badge && (
                    <span className="absolute left-4 top-4 z-10 rounded-full bg-espresso px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-wider text-brass-bright">
                      {p.badge}
                    </span>
                  )}
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="relative h-[90%] w-auto object-contain mix-blend-multiply transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.04] drop-shadow-[0_18px_22px_rgba(70,40,15,0.22)]"
                  />
                </Link>

                {/* body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <Link href={`/products/${p.handle}`}>
                      <h3 className="font-display text-xl text-cream transition-colors group-hover:text-brass-bright">
                        {p.name}
                      </h3>
                    </Link>
                    <span className="shrink-0 font-display text-lg text-brass-bright">
                      {p.price}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-[0.74rem] text-cream-faint">
                    <Star className="h-3 w-3 text-brass" />
                    {p.rating.toFixed(1)} · {p.reviews.toLocaleString()} reviews
                  </div>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-cream-faint">
                    {p.tagline}
                  </p>

                  <div className="mt-auto flex items-center gap-2.5 pt-5">
                    <Link
                      href={`/products/${p.handle}`}
                      className="btn-pill btn-primary flex-1 px-4 py-2.5 text-[0.8rem]"
                    >
                      View Details <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={p.amazon}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-pill btn-amazon px-3.5 py-2.5 text-[0.76rem]"
                      title="Buy on Amazon"
                    >
                      <AmazonGlyph className="h-4 w-4" /> Amazon
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="#collection"
            className="btn-pill btn-outline px-7 py-3 text-sm"
          >
            <CoffeeBean className="h-3.5 w-3.5 text-brass" /> View Full Collection
          </a>
        </div>
      </div>
    </section>
  );
}
