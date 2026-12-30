/**
 * Decorative gold tailor's tape measure, drawn as SVG so it matches the brand colours and needs no photo licence.
 * Drawn at a fixed scale and cropped by its container, so on narrow screens the tape simply runs off the edge
 * instead of shrinking its numbers.
 */
const CM = 40; // px per centimetre
const LENGTH_CM = 60;
const TIP = 34; // metal end tab width
const H = 56; // tape height

export default function TapeMeasure({ className = "" }: { className?: string }) {
  const width = TIP + LENGTH_CM * CM;
  const numbers = Array.from({ length: LENGTH_CM }, (_, i) => i + 1);

  return (
    <div className={`overflow-hidden ${className}`} aria-hidden="true">
      <svg
        width={width}
        height={H + 8}
        viewBox={`0 0 ${width} ${H + 8}`}
        className="tape-unroll block max-w-none drop-shadow-[0_2px_3px_rgba(0,0,0,0.25)]"
      >
        <defs>
          <linearGradient id="tape-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ecd9a8" />
            <stop offset="0.45" stopColor="#dfbe71" />
            <stop offset="1" stopColor="#c9a24f" />
          </linearGradient>
          <linearGradient id="tape-metal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8d8d8d" />
            <stop offset="0.5" stopColor="#e6e6e6" />
            <stop offset="1" stopColor="#9a9a9a" />
          </linearGradient>
          {/* One centimetre of markings: a long line at 0, a medium one at 5 mm, short ones for each millimetre */}
          <pattern id="tape-ticks-top" width={CM} height={H} patternUnits="userSpaceOnUse" x={TIP} y="4">
            <rect x="0" y="0" width="1.4" height="16" fill="#070707" />
            <rect x={CM / 2} y="0" width="1" height="11" fill="#070707" />
            {[1, 2, 3, 4, 6, 7, 8, 9].map((mm) => (
              <rect key={mm} x={(mm * CM) / 10} y="0" width="0.8" height="6" fill="#070707" />
            ))}
          </pattern>
          <pattern id="tape-ticks-bottom" width={CM} height={H} patternUnits="userSpaceOnUse" x={TIP} y="4">
            <rect x="0" y={H - 16} width="1.4" height="16" fill="#070707" />
            <rect x={CM / 2} y={H - 11} width="1" height="11" fill="#070707" />
            {[1, 2, 3, 4, 6, 7, 8, 9].map((mm) => (
              <rect key={mm} x={(mm * CM) / 10} y={H - 6} width="0.8" height="6" fill="#070707" />
            ))}
          </pattern>
        </defs>

        {/* Tape */}
        <rect x={TIP - 2} y="4" width={width - TIP + 2} height={H} fill="url(#tape-gold)" />
        <rect x={TIP} y="4" width={width - TIP} height={H} fill="url(#tape-ticks-top)" />
        <rect x={TIP} y="4" width={width - TIP} height={H} fill="url(#tape-ticks-bottom)" />

        {/* Centimetre numbers; every 10 cm in dark red, like a real tailor's tape */}
        {numbers.map((n) => (
          <text
            key={n}
            x={TIP + n * CM}
            y={4 + H / 2 + 5}
            textAnchor="middle"
            fontSize={n % 10 === 0 ? 15 : 13}
            fontWeight={n % 10 === 0 ? 700 : 500}
            fill={n % 10 === 0 ? "#7a1f1f" : "#070707"}
            fontFamily="var(--font-geist-sans), Arial, sans-serif"
          >
            {n}
          </text>
        ))}

        {/* Metal end tab with rivets */}
        <rect x="0" y="2" width={TIP} height={H + 4} rx="3" fill="url(#tape-metal)" />
        <rect x={TIP - 4} y="2" width="4" height={H + 4} fill="#7c7c7c" />
        <circle cx={TIP / 2 - 2} cy={4 + H / 3} r="3" fill="#6e6e6e" />
        <circle cx={TIP / 2 - 2} cy={4 + (2 * H) / 3} r="3" fill="#6e6e6e" />
      </svg>
    </div>
  );
}
