import type { SVGProps } from "react";

/* ============================================================
   Ottoman Inspirations — icon & illustration set
   Brass grinders are drawn (not photographed) so the mockup is
   fully self-contained; swap for real Sözen photography later.
   ============================================================ */

/* Shared brass gradient defs — referenced by every grinder. */
export function BrassDefs() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <defs>
        <linearGradient id="brassBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7a4e1f" />
          <stop offset="0.18" stopColor="#b9823c" />
          <stop offset="0.4" stopColor="#f3d79b" />
          <stop offset="0.5" stopColor="#fbedc6" />
          <stop offset="0.62" stopColor="#e7b768" />
          <stop offset="0.82" stopColor="#a96f2c" />
          <stop offset="1" stopColor="#6e451c" />
        </linearGradient>
        <linearGradient id="brassCap" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6e451c" />
          <stop offset="0.45" stopColor="#e6bd74" />
          <stop offset="0.55" stopColor="#f7e7bf" />
          <stop offset="1" stopColor="#7a4e1f" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* Tall cylindrical Turkish coffee grinder. variant tweaks proportions. */
export function Grinder({
  variant = "coffee",
  ...props
}: { variant?: "coffee" | "pepper" | "blackseed" } & SVGProps<SVGSVGElement>) {
  // pepper = shorter & wider, blackseed = slimmest
  const w = variant === "pepper" ? 86 : variant === "blackseed" ? 58 : 70;
  const bodyTop = variant === "pepper" ? 96 : 70;
  const cx = 120;
  const left = cx - w / 2;
  const right = cx + w / 2;
  return (
    <svg
      viewBox="0 0 240 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* crank handle */}
      <g stroke="url(#brassCap)" strokeWidth="6" strokeLinecap="round">
        <path d={`M${cx} ${bodyTop - 34} h44`} />
        <circle
          cx={cx + 48}
          cy={bodyTop - 34}
          r="9"
          fill="url(#brassCap)"
          stroke="none"
        />
      </g>
      <rect
        x={cx - 5}
        y={bodyTop - 42}
        width="10"
        height="18"
        rx="3"
        fill="url(#brassCap)"
      />
      {/* domed lid */}
      <path
        d={`M${left + 6} ${bodyTop} Q${cx} ${bodyTop - 30} ${right - 6} ${bodyTop} Z`}
        fill="url(#brassCap)"
      />
      <ellipse cx={cx} cy={bodyTop} rx={w / 2 - 4} ry="7" fill="url(#brassBody)" />
      {/* body cylinder */}
      <rect
        x={left}
        y={bodyTop}
        width={w}
        height={300 - bodyTop}
        rx="6"
        fill="url(#brassBody)"
      />
      {/* engraved bands */}
      <g stroke="#5e3a16" strokeWidth="2" opacity="0.55">
        <line x1={left} y1={bodyTop + 40} x2={right} y2={bodyTop + 40} />
        <line x1={left} y1={bodyTop + 50} x2={right} y2={bodyTop + 50} />
        <line x1={left} y1={264} x2={right} y2={264} />
        <line x1={left} y1={274} x2={right} y2={274} />
      </g>
      {/* central diamond motif */}
      <g stroke="#5e3a16" strokeWidth="1.6" opacity="0.5" fill="none">
        <path
          d={`M${cx} ${bodyTop + 80} l14 26 l-14 26 l-14 -26 Z`}
        />
        <circle cx={cx} cy={bodyTop + 106} r="6" />
      </g>
      {/* base */}
      <rect
        x={left - 6}
        y="300"
        width={w + 12}
        height="16"
        rx="4"
        fill="url(#brassCap)"
      />
      <rect
        x={left - 2}
        y="316"
        width={w + 4}
        height="10"
        rx="3"
        fill="url(#brassBody)"
      />
      {/* highlight sheen */}
      <rect
        x={left + 6}
        y={bodyTop + 6}
        width="6"
        height={288 - bodyTop}
        rx="3"
        fill="#fdf1d4"
        opacity="0.5"
      />
    </svg>
  );
}

/* Eight-point Ottoman star (Rub el Hizb) — the brand ornament. */
export function OttomanStar(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M24 2 L29 13 L41 13 L31.5 21 L36 33 L24 26 L12 33 L16.5 21 L7 13 L19 13 Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <rect
        x="15"
        y="15"
        width="18"
        height="18"
        transform="rotate(45 24 24)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/* Brass divider rule with a center coffee bean — used between sections. */
export function BeanDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <span className="brass-rule h-px w-16 md:w-28" />
      <CoffeeBean className="h-3.5 w-3.5 text-brass" />
      <span className="brass-rule h-px w-16 md:w-28" />
    </div>
  );
}

export function Crescent(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M17 3a9 9 0 1 0 4 11 7 7 0 0 1-4-11z"
        fill="currentColor"
      />
    </svg>
  );
}

/* Single coffee bean — filled, with the signature center seam. */
export function CoffeeBean(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <g transform="rotate(-20 12 12)">
        <ellipse cx="12" cy="12" rx="6.4" ry="9.4" fill="currentColor" />
        <path
          d="M12 3.4C14.6 7.8 9.4 16.2 12 20.6"
          stroke="#160e09"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/* Ottoman tulip (lale) — the emblematic flower of Turkish art. */
export function Tulip(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M12 13C8 12 6.8 6 9 2.8 9.6 7 10.8 7 12 3.6" />
      <path d="M12 13C16 12 17.2 6 15 2.8 14.4 7 13.2 7 12 3.6" />
      <path d="M12 3.6V13" />
      <path d="M12 13v8" />
      <path d="M12 18c-3 0-4-2-4-4" />
      <path d="M12 18c3 0 4-2 4-4" />
    </svg>
  );
}

/* Repeating Ottoman tulip-vine border band — scales to any width. */
export function TurkishBorder({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      className={className}
      width="100%"
      height="30"
      aria-hidden
      style={flip ? { transform: "scaleY(-1)" } : undefined}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="ottoman-vine"
          width="64"
          height="30"
          patternUnits="userSpaceOnUse"
        >
          <g
            fill="none"
            stroke="#c2873f"
            strokeWidth="1.2"
            strokeOpacity="0.55"
            strokeLinecap="round"
          >
            <path d="M0 15C16 4 16 4 32 15 48 26 48 26 64 15" />
            <path d="M16 9C13 8 12.4 4.5 14 2.5" />
            <path d="M16 9C19 8 19.6 4.5 18 2.5" />
            <path d="M16 9V2.5" />
            <circle cx="48" cy="21.5" r="1.2" fill="#c2873f" stroke="none" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="30" fill="url(#ottoman-vine)" />
    </svg>
  );
}

export function ArrowRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AmazonGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M3 16.5c3.5 2.4 9.5 3 14 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M18 14c1 .3 1.4 1 1 2.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M8 11.2c0-2 0-3.4 2-3.4 1.6 0 2 .9 2 2.4v2.2c0 .7.3 1 .8 1.4M12 12c-3.2 0-4 1.4-4 2.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Star(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.4l1.1-6.5L2.6 9.3l6.5-.9L12 2.5z" />
    </svg>
  );
}

export function Quote(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M13 8c-3.9 1.6-6 4.7-6 9.2V24h7v-7H9.4c.2-2.2 1.5-3.6 3.6-4.5L13 8zm12 0c-3.9 1.6-6 4.7-6 9.2V24h7v-7h-4.6c.2-2.2 1.5-3.6 3.6-4.5L25 8z" />
    </svg>
  );
}

/* Steam wisp for hero ornament. */
export function Steam(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 60" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M12 56c-4-6 4-10 0-16s4-10 0-16 4-10 0-16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Check(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M4 12.5l5 5 11-11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function Truck(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M2 6h10v9H2z M12 9h5l3 3v3h-8z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="6" cy="18" r="1.8" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="18" r="1.8" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
export function ShieldCheck(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M12 3l7 3v5c0 4.4-3 8.3-7 9.5C8 19.3 5 15.4 5 11V6z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 11.5l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function Lock(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
export function Plus(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
export function Minus(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
export function ChevronDown(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* social glyphs */
export function Instagram(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}
export function Pinterest(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7c-2.2 0-3.6 1.5-3.6 3.4 0 1 .5 2 1.4 2.3.1 0 .2 0 .2-.2l.2-.7c0-.1 0-.2-.1-.3-.3-.3-.4-.7-.4-1.2 0-1.4 1-2.5 2.6-2.5 1.4 0 2.2.9 2.2 2.1 0 1.6-.7 2.9-1.7 2.9-.6 0-1-.5-.9-1.1.2-.7.5-1.4.5-1.9 0-.5-.3-.9-.8-.9-.6 0-1.1.7-1.1 1.5 0 .5.2.9.2.9l-.7 3c-.2.9-.1 2 0 2.1 0 .1.1.1.2 0 .1-.1.9-1.1 1.1-2.1l.4-1.5c.3.5 1 .9 1.7.9 2.2 0 3.7-2 3.7-4.6C16.8 8.7 14.9 7 12 7z" fill="currentColor" />
    </svg>
  );
}
export function YouTube(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="3" y="6" width="18" height="12" rx="4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M11 9.5l3.5 2.5L11 14.5z" fill="currentColor" />
    </svg>
  );
}
