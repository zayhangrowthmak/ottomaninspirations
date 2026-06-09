"use client";

import { useEffect, useRef } from "react";

/* Autonomous hero mill — a looping "grind story", no user interaction:
   1) the lid + crank lift off the body
   2) coffee beans pour into the open top
   3) the lid closes
   4) the crank spins (horizontal orbit)
   5) ground coffee pours out of the base
   …then it repeats. Everything is positioned per-frame via setAttribute
   off a single master clock, so it's one cheap rAF loop. */

const TOTAL = 8600; // full cycle, ms

// crank orbit geometry (matches the static Grinder)
const PIVOT_X = 120;
const PIVOT_Y = 36;
const ARM = 48;
const SQUASH = 0.34;
const KNOB = 8;

const BEANS = [
  { delay: 1300, x: -9, rot: 18 },
  { delay: 1465, x: 7, rot: -22 },
  { delay: 1630, x: -4, rot: 33 },
  { delay: 1795, x: 9, rot: -14 },
  { delay: 1960, x: -7, rot: 25 },
  { delay: 2125, x: 3, rot: -30 },
  { delay: 2290, x: -1, rot: 12 },
];

const POWDER = [
  { delay: 5000, x: -9 },
  { delay: 5150, x: -5 },
  { delay: 5300, x: -1 },
  { delay: 5450, x: 3 },
  { delay: 5600, x: 7 },
  { delay: 5750, x: 10 },
  { delay: 5900, x: -7 },
  { delay: 6050, x: 5 },
  { delay: 6200, x: 1 },
];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a), 0, 1);
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const ease = (p: number) => p * p * (3 - 2 * p); // smoothstep
const smoother = (p: number) => p * p * p * (p * (p * 6 - 15) + 10);

export function HeroGrinder({ className = "" }: { className?: string }) {
  const capRef = useRef<SVGGElement>(null);
  const armRef = useRef<SVGPathElement>(null);
  const knobRef = useRef<SVGCircleElement>(null);
  const beanEls = useRef<(SVGElement | null)[]>([]);
  const powderEls = useRef<(SVGElement | null)[]>([]);
  const pileRef = useRef<SVGEllipseElement>(null);

  useEffect(() => {
    let raf = 0;
    let start: number | null = null;

    const renderCrank = (angle: number) => {
      const a = (angle * Math.PI) / 180;
      const kx = PIVOT_X + ARM * Math.cos(a);
      const ky = PIVOT_Y + ARM * SQUASH * Math.sin(a);
      const depth = Math.sin(a);
      armRef.current?.setAttribute(
        "d",
        `M${PIVOT_X} ${PIVOT_Y} L${kx.toFixed(2)} ${ky.toFixed(2)}`
      );
      const knob = knobRef.current;
      if (knob) {
        knob.setAttribute("cx", kx.toFixed(2));
        knob.setAttribute("cy", ky.toFixed(2));
        knob.setAttribute("r", (KNOB * (1 + 0.28 * depth)).toFixed(2));
      }
    };

    const frame = (t: number) => {
      // 1) LID lift + tilt (open 0.3–1.2s, close 3.0–3.8s)
      const openP = ease(seg(t, 300, 1200));
      const closeP = ease(seg(t, 3000, 3800));
      const lift = clamp(openP - closeP, 0, 1);

      // 4) CRANK spin during grind (4.1–6.6s, 5 eased turns)
      const grindP = seg(t, 4100, 6600);
      renderCrank(1800 * smoother(grindP));
      // subtle grind wobble, peaks mid-grind
      const wobble = 1.1 * Math.sin(t / 50) * Math.sin(Math.PI * grindP);
      capRef.current?.setAttribute(
        "transform",
        `translate(${(18 * lift).toFixed(2)} ${(-40 * lift).toFixed(2)}) rotate(${(
          -16 * lift +
          wobble
        ).toFixed(2)} 120 58)`
      );

      // 2) BEANS pour into the open top
      BEANS.forEach((b, i) => {
        const el = beanEls.current[i];
        if (!el) return;
        const p = seg(t, b.delay, b.delay + 650);
        if (p <= 0 || p >= 1) {
          el.setAttribute("opacity", "0");
          return;
        }
        const y = lerp(4, 74, p * p); // gravity-ish accel
        const x = 120 + b.x * (1 - 0.7 * p); // funnel toward the mouth
        el.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
        const op = p < 0.1 ? p / 0.1 : p > 0.88 ? (1 - p) / 0.12 : 1;
        el.setAttribute("opacity", clamp(op, 0, 1).toFixed(2));
      });

      // 5) POWDER pours from the base
      POWDER.forEach((d, i) => {
        const el = powderEls.current[i];
        if (!el) return;
        const p = seg(t, d.delay, d.delay + 720);
        if (p <= 0 || p >= 1) {
          el.setAttribute("opacity", "0");
          return;
        }
        const y = lerp(322, 352, p * p);
        el.setAttribute(
          "transform",
          `translate(${(120 + d.x).toFixed(2)} ${y.toFixed(2)})`
        );
        const op = p < 0.12 ? p / 0.12 : p > 0.8 ? (1 - p) / 0.2 : 1;
        el.setAttribute("opacity", clamp(op, 0, 1).toFixed(2));
      });

      // ground-coffee pile grows, then fades before the loop restarts
      const pileGrow = ease(seg(t, 5200, 6800));
      const pileFade = ease(seg(t, 7700, 8300));
      const s = 0.15 + 0.85 * pileGrow;
      if (pileRef.current) {
        pileRef.current.setAttribute(
          "transform",
          `translate(120 352) scale(${s.toFixed(2)})`
        );
        pileRef.current.setAttribute(
          "opacity",
          (pileGrow * (1 - pileFade)).toFixed(2)
        );
      }
    };

    const tick = (now: number) => {
      if (start === null) start = now;
      frame((now - start) % TOTAL);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <svg
      viewBox="0 0 240 360"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Animated Turkish coffee mill grinding"
    >
      {/* body cylinder */}
      <rect x="85" y="70" width="70" height="230" rx="6" fill="url(#brassBody)" />

      {/* engraved bands */}
      <g stroke="#5e3a16" strokeWidth="2" opacity="0.55">
        <line x1="85" y1="110" x2="155" y2="110" />
        <line x1="85" y1="120" x2="155" y2="120" />
        <line x1="85" y1="264" x2="155" y2="264" />
        <line x1="85" y1="274" x2="155" y2="274" />
      </g>

      {/* central diamond motif */}
      <g stroke="#5e3a16" strokeWidth="1.6" opacity="0.5" fill="none">
        <path d="M120 150 l14 26 l-14 26 l-14 -26 Z" />
        <circle cx="120" cy="176" r="6" />
      </g>

      {/* open mouth (revealed when the lid lifts) */}
      <ellipse cx="120" cy="71" rx="27" ry="6" fill="#0f0906" />
      <ellipse cx="120" cy="71" rx="27" ry="6" fill="none" stroke="#5e3a16" strokeWidth="1.5" opacity="0.6" />

      {/* base */}
      <rect x="79" y="300" width="82" height="16" rx="4" fill="url(#brassCap)" />
      <rect x="83" y="316" width="74" height="10" rx="3" fill="url(#brassBody)" />

      {/* highlight sheen */}
      <rect x="91" y="76" width="6" height="218" rx="3" fill="#fdf1d4" opacity="0.5" />

      {/* ground-coffee pile under the base */}
      <ellipse
        ref={pileRef}
        cx="0"
        cy="0"
        rx="15"
        ry="3.6"
        fill="#4a2f17"
        transform="translate(120 352) scale(0.15)"
        opacity="0"
      />

      {/* falling ground coffee */}
      {POWDER.map((_, i) => (
        <circle
          key={i}
          ref={(el) => {
            powderEls.current[i] = el;
          }}
          r="1.7"
          fill="#6b4423"
          opacity="0"
        />
      ))}

      {/* lid + crank assembly (lifts, tilts, then the crank spins) */}
      <g ref={capRef}>
        {/* spindle / rod */}
        <rect x="115" y="28" width="10" height="18" rx="3" fill="url(#brassCap)" />
        {/* domed lid */}
        <path d="M91 70 Q120 40 149 70 Z" fill="url(#brassCap)" />
        <ellipse cx="120" cy="70" rx="31" ry="7" fill="url(#brassBody)" />
        {/* crank */}
        <path
          ref={armRef}
          d="M120 36 L168 36"
          stroke="url(#brassCap)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle ref={knobRef} cx="168" cy="36" r="8" fill="url(#brassCap)" />
      </g>

      {/* pouring coffee beans */}
      {BEANS.map((b, i) => (
        <g
          key={i}
          ref={(el) => {
            beanEls.current[i] = el;
          }}
          opacity="0"
        >
          <g transform={`rotate(${b.rot})`}>
            <ellipse cx="0" cy="0" rx="3.4" ry="4.8" fill="#7c4a25" />
            <path
              d="M0 -3.6 C1.6 -1.4 -1.6 1.4 0 3.6"
              stroke="#2a1810"
              strokeWidth="0.9"
              fill="none"
            />
          </g>
        </g>
      ))}
    </svg>
  );
}
