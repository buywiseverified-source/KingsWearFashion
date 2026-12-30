import { SHIRTS, SUITS, TIES } from "@/lib/styleGuide";

/**
 * Drawn stand-in for products without photos: a suit, shirt, tie, bow tie, pocket square or cufflinks
 * in the product's colour, on a light stone backdrop (so black and navy garments stay visible).
 */

const EXTRA: Record<string, string> = {
  gold: "#c9a24f",
  "gold-tone": "#c9a24f",
  silver: "#b9bcc0",
  grey: "#6b6f76",
  blue: "#2a4f9e",
};

const PALETTE = [...Object.values(SUITS), ...Object.values(SHIRTS), ...Object.values(TIES)];

/** Hex for a colour name such as "Navy" or "Midnight blue"; charcoal when unknown. */
export function colourHex(name?: string): string {
  const n = (name ?? "").trim().toLowerCase();
  if (!n) return "#36393f";
  const exact = PALETTE.find((s) => s.label.toLowerCase() === n);
  if (exact) return exact.hex;
  if (EXTRA[n]) return EXTRA[n];
  const partial = PALETTE.find((s) => n.includes(s.label.toLowerCase()) || s.label.toLowerCase().includes(n));
  return partial?.hex ?? "#36393f";
}

type Kind = "suit" | "dinner" | "shirt" | "tie" | "bowtie" | "square" | "cufflinks" | "other";

export function garmentKind(name: string, category?: string): Kind {
  const n = name.toLowerCase();
  if (n.includes("bow tie")) return "bowtie";
  if (n.includes("pocket square")) return "square";
  if (n.includes("cufflink")) return "cufflinks";
  if (/\btie\b/.test(n)) return "tie";
  if (category === "shirts" || n.includes("shirt")) return "shirt";
  if (/dinner|tuxedo|evening/.test(n)) return "dinner";
  if (category === "suits" || /suit|jacket|blazer/.test(n)) return "suit";
  return "other";
}

/** Light colours need a darker outline to stand out from the light backdrop. */
const isLight = (hex: string) => {
  const v = parseInt(hex.slice(1), 16);
  return 0.299 * (v >> 16) + 0.587 * ((v >> 8) & 255) + 0.114 * (v & 255) > 150;
};

export default function GarmentArt({
  name,
  category,
  color,
  className = "",
}: {
  name: string;
  category?: string;
  color?: string;
  className?: string;
}) {
  const kind = garmentKind(name, category);
  const hex = colourHex(color);
  const edge = isLight(hex) ? "rgba(0,0,0,0.28)" : "rgba(0,0,0,0.35)";

  return (
    <div className={`flex h-full w-full items-center justify-center bg-gradient-to-b from-[#f4f1eb] to-[#e4dfd5] ${className}`}>
      <svg viewBox="0 0 200 260" className="h-4/5 w-4/5" role="img" aria-label={`${color ? `${color} ` : ""}${name}`}>
        {(kind === "suit" || kind === "dinner") && <Jacket hex={hex} edge={edge} bowTie={kind === "dinner"} />}
        {kind === "shirt" && <Shirt hex={hex} edge={edge} />}
        {kind === "tie" && <Tie hex={hex} edge={edge} />}
        {kind === "bowtie" && <BowTie hex={hex} edge={edge} />}
        {kind === "square" && <PocketSquare hex={hex} edge={edge} />}
        {kind === "cufflinks" && <Cufflinks hex={hex} />}
        {kind === "other" && <Hanger />}
      </svg>
    </div>
  );
}

function Jacket({ hex, edge, bowTie }: { hex: string; edge: string; bowTie: boolean }) {
  return (
    <g>
      {/* Shirt and tie in the opening */}
      <path d="M70 40 L100 52 L130 40 L130 200 L70 200 Z" fill="#fbfbf8" />
      {bowTie ? (
        <g fill="#0b0b0c">
          <path d="M100 52 L84 44 L84 62 Z" />
          <path d="M100 52 L116 44 L116 62 Z" />
          <rect x="96" y="47" width="8" height="10" rx="2" />
        </g>
      ) : (
        <g fill="#6d1f2c">
          <path d="M95 50 H105 L103 62 H97 Z" />
          <path d="M97 62 H103 L109 140 L100 152 L91 140 Z" />
        </g>
      )}
      {/* Jacket body, open in a V */}
      <path
        d="M30 250 V82 Q30 50 74 40 L100 158 L126 40 Q170 50 170 82 V250 Z"
        fill={hex}
        stroke={edge}
        strokeWidth="1.5"
      />
      {/* Lapels (satin-faced on a dinner jacket) */}
      <path d="M74 40 L100 158 L86 116 L66 92 L80 78 Z" fill={bowTie ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.22)"} />
      <path d="M126 40 L100 158 L114 116 L134 92 L120 78 Z" fill={bowTie ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.22)"} />
      <path d="M130 106 H152 V110 H130 Z" fill="rgba(0,0,0,0.25)" />
      <path d="M133 106 L138 99 L143 103 L148 98 L150 106 Z" fill="#f5f2ea" />
      <circle cx="100" cy="174" r="3" fill="rgba(0,0,0,0.45)" />
      {!bowTie && <circle cx="100" cy="196" r="3" fill="rgba(0,0,0,0.45)" />}
      <path d="M30 110 V250 M170 110 V250" stroke="rgba(0,0,0,0.25)" strokeWidth="2" />
    </g>
  );
}

function Shirt({ hex, edge }: { hex: string; edge: string }) {
  return (
    <g>
      {/* Folded dress shirt: body, collar and placket */}
      <rect x="35" y="40" width="130" height="200" rx="6" fill={hex} stroke={edge} strokeWidth="1.5" />
      <path d="M72 40 L100 70 L128 40 Z" fill="rgba(0,0,0,0.08)" />
      <path d="M72 40 L100 70 L82 84 L66 50 Z" fill={hex} stroke={edge} strokeWidth="1.5" />
      <path d="M128 40 L100 70 L118 84 L134 50 Z" fill={hex} stroke={edge} strokeWidth="1.5" />
      <path d="M100 70 V240" stroke={edge} strokeWidth="1.5" />
      {[100, 130, 160, 190, 220].map((y) => (
        <circle key={y} cx="106" cy={y} r="2.4" fill="rgba(0,0,0,0.25)" />
      ))}
      <path d="M48 150 H70 V176 H48 Z" fill="none" stroke={edge} strokeWidth="1.5" />
    </g>
  );
}

function Tie({ hex, edge }: { hex: string; edge: string }) {
  return (
    <g>
      <path d="M88 20 H112 L108 46 H92 Z" fill={hex} stroke={edge} strokeWidth="1.5" />
      <path d="M92 46 H108 L124 210 L100 240 L76 210 Z" fill={hex} stroke={edge} strokeWidth="1.5" />
      {/* Subtle diagonal texture */}
      <g stroke="rgba(255,255,255,0.08)" strokeWidth="3">
        {[70, 100, 130, 160, 190].map((y) => (
          <path key={y} d={`M84 ${y + 10} L116 ${y - 10}`} />
        ))}
      </g>
    </g>
  );
}

function BowTie({ hex, edge }: { hex: string; edge: string }) {
  return (
    <g fill={hex} stroke={edge} strokeWidth="1.5">
      <path d="M100 130 L30 92 Q22 130 30 168 Z" />
      <path d="M100 130 L170 92 Q178 130 170 168 Z" />
      <rect x="88" y="112" width="24" height="36" rx="6" />
    </g>
  );
}

function PocketSquare({ hex, edge }: { hex: string; edge: string }) {
  return (
    <g>
      {/* Puff fold rising out of a breast pocket */}
      <path d="M50 150 L70 70 L95 110 L120 60 L150 150 Z" fill={hex} stroke={edge} strokeWidth="1.5" />
      <rect x="36" y="146" width="128" height="74" rx="4" fill="#36393f" stroke="rgba(0,0,0,0.3)" />
      <path d="M36 152 H164" stroke="rgba(0,0,0,0.35)" strokeWidth="3" />
    </g>
  );
}

function Cufflinks({ hex }: { hex: string }) {
  return (
    <g>
      {[70, 130].map((cx, i) => (
        <g key={cx} transform={`rotate(${i ? 12 : -12} ${cx} 130)`}>
          <circle cx={cx} cy="130" r="26" fill={hex} />
          <circle cx={cx} cy="130" r="18" fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth="3" />
          <path d={`M${cx - 8} 130 q8 -12 16 0 q-8 12 -16 0`} fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth="2.5" />
          <rect x={cx - 3} y="156" width="6" height="22" fill={hex} />
        </g>
      ))}
    </g>
  );
}

function Hanger() {
  return (
    <path
      d="M100 60 q14 0 14 13 q0 10 -14 14 v12 L30 150 H170 L100 99"
      fill="none"
      stroke="#c9a24f"
      strokeWidth="5"
      strokeLinejoin="round"
    />
  );
}
