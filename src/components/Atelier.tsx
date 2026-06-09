import { Grinder, CoffeeBean, Crescent } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

/* "Moments from the Atelier" — the source's photo marquee, recast as a
   craft moodboard strip. Tiles are patterned panels (placeholders for
   real workshop photography) that scroll in a slow, pausable loop. */

const tiles = [
  { label: "The brass turners", sub: "Eminönü, Istanbul", kind: "pattern" },
  { label: "Burr-fitting by hand", sub: "Step 04", kind: "grinder" },
  { label: "Engraving the bands", sub: "Step 06", kind: "pattern" },
  { label: "The first turn", sub: "Quality check", kind: "crescent" },
  { label: "Powder-fine", sub: "Calibrated grind", kind: "grinder" },
  { label: "Boxed in cloth", sub: "Ready to ship", kind: "pattern" },
];

function Tile({ label, sub, kind }: (typeof tiles)[number]) {
  return (
    <div className="relative h-64 w-72 shrink-0 overflow-hidden rounded-[24px] border border-grounds-line/60 bg-gradient-to-br from-grounds-2 to-espresso-2 sm:w-80">
      <div className="ottoman-lattice absolute inset-0 opacity-60" />
      <div className="absolute inset-0 flex items-center justify-center text-brass/70">
        {kind === "grinder" ? (
          <Grinder variant="coffee" className="h-40 w-auto opacity-90" />
        ) : kind === "crescent" ? (
          <Crescent className="h-16 w-16" />
        ) : (
          <CoffeeBean className="h-20 w-20" />
        )}
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso to-transparent p-4 pt-10">
        <p className="font-display text-base text-cream">{label}</p>
        <p className="text-[0.72rem] text-cream-faint">{sub}</p>
      </div>
    </div>
  );
}

export function Atelier() {
  const doubled = [...tiles, ...tiles];
  return (
    <section className="relative overflow-hidden bg-espresso py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <SectionHeading
          eyebrow="Inside the Atelier"
          title="Moments Beyond the Mill"
          subtitle="A glimpse at the hands, the brass and the slow steps that turn raw metal into an heirloom."
        />
      </div>

      <div className="relative mt-14">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-espresso to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-espresso to-transparent" />
        <div className="flex w-max gap-5 marquee-track">
          {doubled.map((t, i) => (
            <Tile key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
