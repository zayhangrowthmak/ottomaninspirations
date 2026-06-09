import { CoffeeBean } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

/* The repeated section rhythm from the source: a small rounded label-pill,
   a large serif headline, then a muted one-line subtitle. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const isCenter = align === "center";
  return (
    <Reveal
      className={isCenter ? "flex flex-col items-center text-center" : "text-left"}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-grounds-line/70 bg-grounds/50 px-4 py-1.5">
        <CoffeeBean className="h-3.5 w-3.5 text-brass" />
        <span className="eyebrow text-[0.66rem] text-brass-bright">{eyebrow}</span>
      </span>
      <h2
        className={`mt-5 font-display text-4xl font-semibold leading-[1.04] tracking-tight text-cream md:text-[3.25rem] ${
          isCenter ? "max-w-2xl" : ""
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-[1rem] leading-relaxed text-cream-faint ${
            isCenter ? "max-w-xl" : "max-w-lg"
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
