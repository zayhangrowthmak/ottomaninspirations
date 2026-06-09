import Link from "next/link";
import {
  AmazonGlyph,
  Instagram,
  CoffeeBean,
  Pinterest,
  BeanDivider,
  YouTube,
} from "@/components/ui/icons";

const shop = ["Coffee Grinders", "Pepper Mills", "Black-Seed Mills", "Gift Sets"];
const company = ["Our Heritage", "The Grind Guide", "Journal", "Contact"];
const policies = ["Shipping & Returns", "FAQ", "Privacy Policy", "Terms"];

export function Footer() {
  return (
    <footer className="relative border-t border-grounds-line/60 bg-espresso-2 px-5 pb-10 pt-16 md:px-8">
      <div className="mx-auto max-w-[1240px]">
        <BeanDivider className="pb-12" />

        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* brand */}
          <div>
            <Link href="#hero" className="flex items-center gap-2.5">
              <CoffeeBean className="h-5 w-5 text-brass" />
              <span className="font-display text-xl text-cream">
                Ottoman <span className="italic text-brass-bright">Inspirations</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-[0.88rem] leading-relaxed text-cream-faint">
              Hand-forged Turkish grinders, made by the Sözen family in Istanbul
              since 1870. The exclusive North American home of the workshop.
            </p>
            <a
              href="https://www.amazon.com/ottomaninspirations"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-amazon mt-5 px-4 py-2.5 text-[0.78rem]"
            >
              <AmazonGlyph className="h-4 w-4" /> Also on Amazon
            </a>
          </div>

          <FooterCol title="Shop" items={shop} />
          <FooterCol title="Company" items={company} />
          <FooterCol title="Support" items={policies} />
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-grounds-line/60 pt-7 sm:flex-row">
          <p className="text-[0.76rem] text-cream-faint">
            © 2026 Ottoman Inspirations. Crafted with brass &amp; patience.
          </p>
          <div className="flex items-center gap-3">
            {[Instagram, Pinterest, YouTube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-grounds-line/70 text-cream-faint transition-colors hover:border-brass hover:text-brass-bright"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="eyebrow text-[0.66rem] text-brass-bright">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {items.map((it) => (
          <li key={it}>
            <a
              href="#"
              className="text-[0.88rem] text-cream-faint transition-colors hover:text-cream"
            >
              {it}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
