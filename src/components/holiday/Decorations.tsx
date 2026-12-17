import type { CSSProperties, ReactNode, SVGProps } from "react";

/**
 * Seasonal ornaments. All of them are decorative — each is aria-hidden and
 * none accepts pointer events, so they sit purely on top of the existing UI.
 */

const WIRE = { width: 750, arcs: 7, top: 4, sag: 28 };

/** Point on a quadratic Bezier at t. */
function quad(t: number, p0: number, c: number, p1: number) {
  const u = 1 - t;
  return u * u * p0 + 2 * u * t * c + t * t * p1;
}

/** Evenly spaced downward sags, so every bulb hangs off the wire it is on. */
function wireGeometry() {
  const { width, arcs, top, sag } = WIRE;
  const span = width / arcs;
  let d = `M0 ${top}`;
  const bulbs: { x: number; y: number }[] = [];

  for (let i = 0; i < arcs; i++) {
    const x0 = i * span;
    const x1 = x0 + span;
    const cx = x0 + span / 2;
    d += ` Q ${cx} ${sag} ${x1} ${top}`;
    // Three bulbs per arc, positioned on the curve itself.
    for (const t of [0.17, 0.5, 0.83]) {
      bulbs.push({ x: quad(t, x0, cx, x1), y: quad(t, top, sag, top) });
    }
  }
  return { d, bulbs };
}

/**
 * Five on purpose. Every other bulb is hidden below md, and an even-length
 * palette would collapse to half its colours there; an odd length keeps the
 * full cycle visible at both widths.
 */
const BULB_COLORS = [
  "var(--color-gold)",
  "var(--color-mint-400)",
  "var(--color-berry)",
  "#4f9ad6",
  "#f2e4c4",
];

/**
 * One Christmas bulb: brass screw cap, teardrop glass, highlight and a soft
 * halo. Drawn at a fixed pixel size rather than inside the stretched wire
 * SVG, so it keeps its shape at every viewport width and can rotate about
 * its cap without shearing.
 */
function Bulb({ color }: { color: string }) {
  return (
    <svg width="17" height="30" viewBox="0 0 16 28" fill="none" aria-hidden="true">
      {/* Halo. Sits behind the glass so the bulb reads as lit. */}
      <ellipse cx="8" cy="17.5" rx="8.5" ry="9.5" fill={color} opacity="0.2" />
      {/* Contact tip and screw cap. */}
      <rect x="6.7" y="0" width="2.6" height="2.4" rx="0.8" fill="var(--color-teal-800)" />
      <rect x="4.9" y="2.2" width="6.2" height="5.2" rx="1.3" fill="#b9a46a" />
      <path
        d="M5.1 3.9h5.8M5.1 5.6h5.8"
        stroke="var(--color-teal-900)"
        strokeOpacity="0.35"
        strokeWidth="0.7"
      />
      {/* Teardrop glass. */}
      <path
        d="M5.6 7.2C5.6 10.1 1.5 12.1 1.5 18c0 5.3 3.1 8.8 6.5 8.8s6.5-3.5 6.5-8.8c0-5.9-4.1-7.9-4.1-10.8z"
        fill={color}
      />
      {/* Cartoon glass highlight. */}
      <ellipse
        cx="5.5"
        cy="15.2"
        rx="1.3"
        ry="3.1"
        fill="#fff"
        opacity="0.5"
        transform="rotate(-16 5.5 15.2)"
      />
      <circle cx="9.9" cy="22.2" r="1" fill="#fff" opacity="0.28" />
    </svg>
  );
}

/**
 * Bulbs strung along a sagging wire, hung from the bottom edge of the header.
 *
 * Two layers on purpose: the wire is one SVG stretched edge to edge
 * (`preserveAspectRatio="none"`), while each bulb is its own fixed-size SVG
 * placed by percentage. Putting the bulbs inside the stretched SVG would
 * squash them and turn their swing into a shear.
 */
export function StringLights({ className = "" }: { className?: string }) {
  const { d, bulbs } = wireGeometry();

  return (
    <div className={className} aria-hidden="true">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox={`0 0 ${WIRE.width} 46`}
        preserveAspectRatio="none"
        focusable="false"
      >
        <path
          d={d}
          fill="none"
          stroke="var(--color-teal-800)"
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
        />
        {/* Short vertical stubs. A vertical line stays vertical under a
            horizontal-only stretch, so these survive the distortion. */}
        {bulbs.map((b, i) => (
          <line
            key={i}
            className={i % 2 === 1 ? "max-md:hidden" : undefined}
            x1={b.x}
            y1={b.y}
            x2={b.x}
            y2={b.y + 4}
            stroke="var(--color-teal-800)"
            strokeWidth="1.3"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      {bulbs.map((b, i) => (
        <span
          key={i}
          className={`bulb-sway absolute block${i % 2 === 1 ? " max-md:hidden" : ""}`}
          style={{
            left: `${(b.x / WIRE.width) * 100}%`,
            top: `${((b.y + 3) / 46) * 100}%`,
            marginLeft: "-8.5px",
            // Neighbouring bulbs are offset so the string ripples along its
            // length instead of swinging as one rigid block.
            animationDelay: `${(i % 6) * 0.42 - 1.2}s`,
          }}
        >
          {/* Sway lives on the wrapper, twinkle on the inner node, so the two
              never overwrite each other's transform. */}
          <span className="twinkle block" style={{ animationDelay: `${(i % 7) * 0.33}s` }}>
            <Bulb color={BULB_COLORS[i % BULB_COLORS.length]} />
          </span>
        </span>
      ))}
    </div>
  );
}

/** Two holly leaves and three berries. Used beside the logo and headings. */
export function HollySprig({ className = "", ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 34 26" className={className} aria-hidden="true" focusable="false" {...rest}>
      <path
        d="M3 14c3-6 8-9 13-9-1 4-3 6-5 7 3 0 6 1 8 3-4 2-9 2-13 0-1 0-2-1-3-1Z"
        fill="var(--color-teal-700)"
      />
      <path
        d="M31 9c-3 5-8 8-13 8 1-4 3-6 5-7-3 0-6-1-8-3 4-2 9-2 13 0 1 1 2 1 3 2Z"
        fill="var(--color-teal-600)"
      />
      <circle cx="17" cy="19" r="3" fill="var(--color-berry)" />
      <circle cx="22.5" cy="21" r="2.4" fill="var(--color-berry-deep)" />
      <circle cx="12" cy="21.5" r="2.2" fill="var(--color-berry-deep)" />
    </svg>
  );
}

/** A hanging bauble. `drop` is how far below its anchor the ball sits. */
export function Ornament({
  color = "var(--color-berry)",
  drop = 54,
  className = "",
}: {
  color?: string;
  drop?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 26 90"
      className={className}
      aria-hidden="true"
      focusable="false"
      style={{ overflow: "visible" }}
    >
      <line x1="13" y1="0" x2="13" y2={drop - 8} stroke="var(--color-teal-600)" strokeWidth="1.2" />
      <rect x="10" y={drop - 9} width="6" height="5" rx="1.5" fill="var(--color-gold)" />
      <circle cx="13" cy={drop + 5} r="9" fill={color} />
      <circle cx="10" cy={drop + 2} r="2.6" fill="#ffffff" opacity="0.45" />
    </svg>
  );
}

/** Snow piled along the top edge of a block. Stretches to any width. */
const CAP_PATH = (() => {
  // Irregular but deterministic mounds, so server and client render the same.
  const w = 400;
  const h = 24;
  const bumps = [7, 13, 9, 16, 6, 12, 18, 8, 14, 10, 15, 7];
  const step = w / bumps.length;
  let d = `M0 ${h} V${h - bumps[0]}`;
  bumps.forEach((peak, i) => {
    const x0 = i * step;
    const next = bumps[(i + 1) % bumps.length];
    d += ` Q ${x0 + step / 2} ${h - peak - 5} ${x0 + step} ${h - next}`;
  });
  return `${d} V${h} Z`;
})();

export function SnowCap({
  className = "",
  fill = "var(--color-snow)",
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      viewBox="0 0 400 24"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d={CAP_PATH} fill={fill} />
    </svg>
  );
}

/** A six-point flake. */
/**
 * A settled drift: tapered to nothing at both ends, irregular humps along
 * the top, flat where it meets the text. Reusing the roof-style SnowCap here
 * gave a hard vertical cut at each end and read as a bar, not a pile.
 */
const DRIFT_PATH = (() => {
  const w = 400;
  const h = 22;
  const bumps = [2, 9, 14, 8, 17, 11, 19, 7, 15, 10, 16, 6, 12, 2];
  const step = w / (bumps.length - 1);
  let d = `M0 ${h}`;
  for (let i = 0; i < bumps.length - 1; i++) {
    const x0 = i * step;
    // Control point lifted above both ends makes a rounded mound rather
    // than the sawtooth a straight quadratic would give.
    const peak = Math.max(bumps[i], bumps[i + 1]) + 4;
    d += ` Q ${x0 + step / 2} ${h - peak} ${x0 + step} ${h - bumps[i + 1]}`;
  }
  return `${d} V${h} Z`;
})();

/** Each clump gets its own fall, drift and offset, so none break off in step. */
const SNOW_BITS = [
  { left: "9%", size: 3.4, fall: 88, drift: 7, delay: "0s" },
  { left: "27%", size: 2.4, fall: 112, drift: -6, delay: "2.6s" },
  { left: "46%", size: 3, fall: 76, drift: 9, delay: "4.3s" },
  { left: "64%", size: 2.1, fall: 98, drift: -5, delay: "1.4s" },
  { left: "83%", size: 2.7, fall: 84, drift: 6, delay: "5.9s" },
] as const;

/**
 * Wraps a dark heading in a drift of snow, with the odd clump breaking off
 * and tumbling away. The wrapper is inline-block so the pile is as wide as
 * the heading's longest line instead of its whole column, and it adds no
 * text of its own.
 */
export function SnowyTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`relative block ${className}`}>
      <span
        className="pointer-events-none absolute inset-x-0 -top-3 block h-4 md:-top-3.5 md:h-[1.15rem]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 400 22"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          focusable="false"
        >
          <defs>
            {/* Shading inside the pile, so it has depth without a grey bar
                showing underneath it. */}
            <linearGradient id="drift-shade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.62" stopColor="#f4f9fb" />
              <stop offset="1" stopColor="#d6e4ea" />
            </linearGradient>
          </defs>
          <path d={DRIFT_PATH} fill="url(#drift-shade)" />
        </svg>
        {SNOW_BITS.map((bit) => (
          <span
            key={bit.left}
            className="snow-bit absolute top-full block rounded-full bg-white"
            style={
              {
                left: bit.left,
                width: `${bit.size}px`,
                height: `${bit.size}px`,
                animationDelay: bit.delay,
                "--fall": `${bit.fall}px`,
                "--drift": `${bit.drift}px`,
              } as CSSProperties
            }
          />
        ))}
      </span>
      {children}
    </span>
  );
}

export function Snowflake({ className = "", ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" {...rest}>
      <g
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        transform="translate(12 12)"
      >
        {[0, 60, 120].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <line x1="0" y1="-9.5" x2="0" y2="9.5" />
            <path d="M-2.6 -6.4 0 -9.5l2.6 3.1M-2.6 6.4 0 9.5l2.6-3.1" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** A lit, snow-dusted tree. Tiers have curved skirts so it is not three triangles. */
export function ChristmasTree({ className = "" }: { className?: string }) {
  const tiers = [
    { d: "M60 18 L84 62 C74 68 66 63 60 68 C54 63 46 68 36 62 Z", snow: "M38 61 C47 66 54 63 60 66 C66 63 73 66 82 61" },
    { d: "M60 46 L94 100 C80 107 70 100 60 106 C50 100 40 107 26 100 Z", snow: "M28 99 C41 105 51 99 60 103 C69 99 79 105 92 99" },
    { d: "M60 78 L106 140 C88 148 73 140 60 146 C47 140 32 148 14 140 Z", snow: "M16 139 C33 146 48 139 60 144 C72 139 87 146 104 139" },
  ];
  const baubles = [
    { cx: 60, cy: 54, r: 3.4, c: "var(--color-berry)" },
    { cx: 46, cy: 86, r: 3.8, c: "var(--color-gold)" },
    { cx: 76, cy: 92, r: 3.6, c: "var(--color-mint-400)" },
    { cx: 38, cy: 124, r: 4, c: "var(--color-berry)" },
    { cx: 60, cy: 118, r: 3.6, c: "var(--color-mint-400)" },
    { cx: 84, cy: 128, r: 4, c: "var(--color-gold)" },
  ];

  return (
    <svg viewBox="0 0 120 172" className={className} aria-hidden="true" focusable="false">
      {/* snow mound the tree stands in */}
      <ellipse cx="60" cy="166" rx="42" ry="6" fill="var(--color-snow)" opacity="0.18" />
      <rect x="52" y="138" width="16" height="22" rx="3" fill="#6b4a2b" />

      {tiers.map((t, i) => (
        <g key={i}>
          <path d={t.d} fill={i === 0 ? "var(--color-teal-500)" : i === 1 ? "var(--color-teal-600)" : "var(--color-teal-700)"} />
          <path d={t.snow} fill="none" stroke="var(--color-snow)" strokeWidth="3.4" strokeLinecap="round" opacity="0.9" />
        </g>
      ))}

      {baubles.map((b, i) => (
        <circle key={i} cx={b.cx} cy={b.cy} r={b.r} fill={b.c} className="twinkle" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}

      {/* star */}
      <g className="twinkle">
        <path
          d="M60 0 L64.4 10.6 75.8 11.5 67.1 18.9 69.8 30 60 24 50.2 30 52.9 18.9 44.2 11.5 55.6 10.6 Z"
          fill="var(--color-gold)"
        />
        <circle cx="60" cy="15" r="13" fill="var(--color-gold-glow)" opacity="0.18" />
      </g>
    </svg>
  );
}

/** Gingerbread man with icing. Limbs are round-capped strokes, so he stays chunky. */
export function Gingerbread({ className = "" }: { className?: string }) {
  const dough = "#b9793c";
  const icing = "var(--color-snow)";
  return (
    <svg viewBox="0 0 104 126" className={className} aria-hidden="true" focusable="false">
      <g stroke={dough} strokeLinecap="round" fill="none">
        <line x1="52" y1="52" x2="52" y2="84" strokeWidth="30" />
        <line x1="24" y1="60" x2="80" y2="60" strokeWidth="17" />
        <line x1="36" y1="108" x2="48" y2="84" strokeWidth="16" />
        <line x1="68" y1="108" x2="56" y2="84" strokeWidth="16" />
      </g>
      <circle cx="52" cy="28" r="20" fill={dough} />

      {/* icing */}
      <g stroke={icing} strokeWidth="2.6" strokeLinecap="round" fill="none">
        <path d="M27 67 l4-4 4 4 4-4" />
        <path d="M69 67 l4-4 4 4 4-4" />
        <path d="M31 106 l4-4 4 4 4-4" />
        <path d="M61 106 l4-4 4 4 4-4" />
        <path d="M40 46 q12 7 24 0" />
      </g>

      {/* face */}
      <circle cx="45" cy="25" r="2.6" fill="#3b2412" />
      <circle cx="59" cy="25" r="2.6" fill="#3b2412" />
      <path d="M44 34 q8 6 16 0" stroke="#3b2412" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="52" cy="14" r="3.4" fill="var(--color-berry)" />

      {/* buttons */}
      <circle cx="52" cy="66" r="3.2" fill="var(--color-berry)" />
      <circle cx="52" cy="78" r="3.2" fill="var(--color-mint-400)" />
    </svg>
  );
}

/**
 * A gingerbread man peeking over the top of the hero mock, waving. Rises
 * once on load, then keeps a slow wave and an even slower bob going.
 *
 * Three nested nodes, each owning one transform: the outer rises, the middle
 * bobs, the arm group rotates. Stacking them on one node would mean each
 * animation overwrote the last.
 */
export function GingerbreadPeek({ className = "" }: { className?: string }) {
  const DOUGH = "#c07a3e";
  const DOUGH_DARK = "#a3612c";
  const ICING = "#fdf6ec";

  return (
    <div className={`gb-rise ${className}`} aria-hidden="true">
      <div className="gb-bob">
        <svg viewBox="0 0 140 124" fill="none" focusable="false" className="h-auto w-full">
          {/* ---- Torso, drawn first so the head and arms sit over it ---- */}
          <path
            d="M70 62c-18 0-30 9-30 22v40h60v-40c0-13-12-22-30-22z"
            fill={DOUGH}
            stroke={DOUGH_DARK}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Icing collar */}
          <path
            d="M46 80l6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5"
            stroke={ICING}
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="70" cy="96" r="4.6" fill="var(--color-berry)" />
          <circle cx="70" cy="112" r="4.6" fill="var(--color-mint-600)" />

          {/* ---- Resting arm ---- */}
          <g>
            <path
              d="M44 74c-10 2-18 8-22 17-2 5 1 9 6 10 5 1 8-2 10-6 3-6 7-9 13-10z"
              fill={DOUGH}
              stroke={DOUGH_DARK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M30 86l-3 5M25 90l-3 5"
              stroke={ICING}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>

          {/* ---- Waving arm. Pivots at the shoulder, in user units. ---- */}
          <g
            className="gb-wave"
            style={{ transformBox: "view-box", transformOrigin: "98px 76px" }}
          >
            <path
              d="M96 74c10-1 19-7 24-16 3-5 0-10-5-11-5-1-9 2-11 6-3 6-7 9-13 10z"
              fill={DOUGH}
              stroke={DOUGH_DARK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Mitten hand */}
            <circle cx="117" cy="51" r="9" fill={DOUGH} stroke={DOUGH_DARK} strokeWidth="2.4" />
            <path
              d="M110 62l3-5M116 65l3-5"
              stroke={ICING}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>

          {/* ---- Head ---- */}
          <circle cx="70" cy="40" r="30" fill={DOUGH} stroke={DOUGH_DARK} strokeWidth="2.4" />
          {/* Icing fringe across the brow */}
          <path
            d="M48 26c4-4 8-4 11 0s7 4 11 0 7-4 11 0 7 4 10 0"
            stroke={ICING}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            opacity="0.9"
          />
          <ellipse cx="51" cy="48" rx="6" ry="4" fill="var(--color-berry)" opacity="0.4" />
          <ellipse cx="89" cy="48" rx="6" ry="4" fill="var(--color-berry)" opacity="0.4" />
          <ellipse cx="60" cy="38" rx="4.2" ry="5" fill="#3a2211" />
          <ellipse cx="80" cy="38" rx="4.2" ry="5" fill="#3a2211" />
          <circle cx="61.6" cy="36.2" r="1.5" fill="#fff" />
          <circle cx="81.6" cy="36.2" r="1.5" fill="#fff" />
          <path
            d="M58 51c4 5 20 5 24 0"
            stroke="#3a2211"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
}
