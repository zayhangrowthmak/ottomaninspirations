import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProduct,
  products,
  productReviews,
  productFaqs,
} from "@/lib/content";
import { Gallery } from "@/components/pdp/Gallery";
import { BuyBox } from "@/components/pdp/BuyBox";
import { Faq } from "@/components/pdp/Faq";
import {
  Check,
  Crescent,
  ShieldCheck,
  Star,
  Truck,
  Quote,
} from "@/components/ui/icons";

type Params = { handle: string };

export function generateStaticParams() {
  return products.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) return { title: "Ottoman Inspirations" };
  return {
    title: `${product.name} — ${product.price} | Ottoman Inspirations`,
    description: product.blurb,
  };
}

const benefits = [
  { Icon: ShieldCheck, title: "Solid brass", note: "Built to be passed down" },
  { Icon: Check, title: "Conical steel burr", note: "Even, repeatable grind" },
  { Icon: Crescent, title: "Handmade in Istanbul", note: "By the Sözen family since 1870" },
  { Icon: Truck, title: "Free US shipping", note: "On orders over $60" },
];

export default async function ProductPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) notFound();

  const related = products.filter((p) => p.handle !== handle).slice(0, 3);

  return (
    <div className="pb-28 pt-28 md:pt-32">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        {/* breadcrumb */}
        <nav className="text-[0.8rem] text-cream-faint">
          <Link href="/" className="hover:text-cream">Home</Link>
          <span className="mx-2 text-brass/60">/</span>
          <Link href="/#collection" className="hover:text-cream">Grinders</Link>
          <span className="mx-2 text-brass/60">/</span>
          <span className="text-cream-soft">{product.name}</span>
        </nav>

        {/* gallery + buy box */}
        <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Gallery images={product.images} name={product.name} />
          <BuyBox product={product} />
        </div>
      </div>

      {/* benefits strip */}
      <div className="mt-16 border-y border-grounds-line/60 bg-espresso-2">
        <div className="mx-auto grid max-w-[1100px] grid-cols-2 gap-6 px-5 py-8 md:grid-cols-4 md:px-8">
          {benefits.map(({ Icon, title, note }) => (
            <div key={title} className="flex items-start gap-3">
              <Icon className="h-6 w-6 shrink-0 text-brass" />
              <div>
                <p className="text-sm font-medium text-cream">{title}</p>
                <p className="text-[0.78rem] leading-snug text-cream-faint">{note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* description + specs */}
      <div className="mx-auto mt-16 grid max-w-[1100px] gap-12 px-5 md:px-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h2 className="font-display text-3xl text-cream">The story</h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-cream-faint">
            {product.description}
          </p>
        </div>
        <div>
          <h2 className="font-display text-3xl text-cream">Specifications</h2>
          <dl className="mt-4 divide-y divide-grounds-line/60 rounded-[20px] border border-grounds-line/60 bg-grounds/30">
            {product.specs.map((s) => (
              <div key={s.label} className="flex items-baseline justify-between gap-4 px-5 py-3">
                <dt className="text-[0.85rem] text-cream-faint">{s.label}</dt>
                <dd className="text-right text-[0.9rem] text-cream">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* reviews */}
      <div id="reviews" className="mx-auto mt-20 max-w-[1100px] px-5 md:px-8">
        <div className="flex flex-col gap-6 rounded-[28px] border border-grounds-line/60 bg-grounds/30 p-7 md:flex-row md:items-center md:justify-between md:p-9">
          <div className="flex items-center gap-5">
            <p className="font-display text-5xl text-cream">{product.rating.toFixed(1)}</p>
            <div>
              <span className="inline-flex gap-0.5 text-brass">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.round(product.rating) ? "" : "opacity-25"}`} />
                ))}
              </span>
              <p className="mt-1 text-[0.85rem] text-cream-faint">
                Based on {product.reviews.toLocaleString()} verified reviews
              </p>
            </div>
          </div>
          <p className="text-[0.85rem] text-cream-faint">
            {Math.round((product.rating / 5) * 100)}% would recommend to a friend
          </p>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {productReviews.map((r) => (
            <figure key={r.name} className="flex h-full flex-col rounded-[24px] border border-grounds-line/60 bg-grounds/40 p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex gap-0.5 text-brass">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-3.5 w-3.5 ${i < r.rating ? "" : "opacity-25"}`} />
                  ))}
                </span>
                <Quote className="h-5 w-5 text-brass/50" />
              </div>
              <p className="mt-3 font-display text-lg text-cream">{r.title}</p>
              <p className="mt-2 flex-1 text-[0.9rem] leading-relaxed text-cream-soft">{r.body}</p>
              <figcaption className="mt-5 flex items-center gap-2 border-t border-grounds-line/60 pt-4 text-[0.78rem]">
                <span className="font-medium text-cream">{r.name}</span>
                <span className="text-cream-faint">· {r.city}</span>
                {r.verified && (
                  <span className="ml-auto inline-flex items-center gap-1 text-iznik">
                    <Check className="h-3 w-3" /> Verified
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="mx-auto mt-20 max-w-[820px] px-5 md:px-8">
        <h2 className="text-center font-display text-3xl text-cream md:text-4xl">
          Questions, answered
        </h2>
        <div className="mt-8">
          <Faq items={productFaqs} />
        </div>
      </div>

      {/* cross-sell */}
      <div className="mx-auto mt-20 max-w-[1240px] px-5 md:px-8">
        <h2 className="font-display text-3xl text-cream md:text-4xl">Complete your ritual</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {related.map((p) => (
            <Link
              key={p.handle}
              href={`/products/${p.handle}`}
              className="group overflow-hidden rounded-[24px] border border-grounds-line/60 bg-grounds/40 transition-colors hover:border-brass/50"
            >
              <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-b from-[#f4e7d3] to-[#e3d2b6]">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="h-[88%] w-auto object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1.5 text-[0.74rem] text-cream-faint">
                  <Star className="h-3 w-3 text-brass" />
                  {p.rating.toFixed(1)} · {p.reviews.toLocaleString()}
                </div>
                <h3 className="mt-1.5 font-display text-lg leading-snug text-cream group-hover:text-brass-bright">
                  {p.name}
                </h3>
                <p className="mt-1 font-display text-base text-brass-bright">{p.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
