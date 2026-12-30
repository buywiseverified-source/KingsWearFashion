"use client";

import Link from "next/link";
import { useState } from "react";
import {
  EVENTS,
  SHIRTS,
  SHOES,
  SKIN_TONES,
  SUITS,
  TIES,
  avoided,
  rank,
  type EventId,
  type SkinId,
  type Swatch,
} from "@/lib/styleGuide";

type Picks = { suit: number; shirt: number; tie: number; shoes: number };
const FIRST: Picks = { suit: 0, shirt: 0, tie: 0, shoes: 0 };

/** Skin tone + event → recommended suit, shirt, tie and shoes, previewed on a drawn outfit (no photos). */
export default function StyleGuide() {
  const [skinId, setSkinId] = useState<SkinId>("medium");
  const [eventId, setEventId] = useState<EventId>("business");
  const [picks, setPicks] = useState<Picks>(FIRST);

  const skin = SKIN_TONES.find((s) => s.id === skinId)!;
  const event = EVENTS.find((e) => e.id === eventId)!;

  const suits = rank(event.suits, SUITS, skinId).slice(0, 3);
  const shirts = rank(event.shirts, SHIRTS, skinId).slice(0, 3);
  const ties = rank(event.ties, TIES, skinId).slice(0, 3);
  const shoes = event.shoes.map((id) => SHOES[id]);
  const avoid = [
    ...avoided(event.suits, SUITS, skinId).map((s) => `${s.label} suits`),
    ...avoided(event.shirts, SHIRTS, skinId).map((s) => `${s.label} shirts`),
    ...avoided(event.ties, TIES, skinId).map((s) => `${s.label} ties`),
  ];

  const suit = suits[Math.min(picks.suit, suits.length - 1)];
  const shirt = shirts[Math.min(picks.shirt, shirts.length - 1)];
  const tie = ties[Math.min(picks.tie, ties.length - 1)];
  const shoe = shoes[Math.min(picks.shoes, shoes.length - 1)];

  const choose = (changes: { skin?: SkinId; event?: EventId }) => {
    if (changes.skin) setSkinId(changes.skin);
    if (changes.event) setEventId(changes.event);
    setPicks(FIRST); // show the best match for the new combination
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
      <div className="space-y-7">
        <fieldset>
          <legend className="text-sm font-semibold">1. Your skin tone</legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {SKIN_TONES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => choose({ skin: s.id })}
                aria-pressed={s.id === skinId}
                className={`flex flex-col items-center gap-1.5 rounded-lg px-2 py-2 text-xs transition ${
                  s.id === skinId ? "bg-gold-100 font-semibold text-black" : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <span
                  className={`h-10 w-10 rounded-full border ${s.id === skinId ? "border-gold-600 ring-2 ring-gold-400 ring-offset-2" : "border-black/10"}`}
                  style={{ backgroundColor: s.hex }}
                />
                {s.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-semibold">2. The event</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {EVENTS.map((e) => (
              <button
                key={e.id}
                type="button"
                onClick={() => choose({ event: e.id })}
                aria-pressed={e.id === eventId}
                className={`rounded-full border px-4 py-1.5 text-sm transition ${
                  e.id === eventId
                    ? "border-ink bg-ink text-gold-300"
                    : "border-black/15 text-gray-700 hover:border-black"
                }`}
              >
                {e.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="space-y-3 rounded-lg border border-black/10 p-5 text-sm leading-relaxed text-gray-700">
          <p className="text-xs uppercase tracking-[0.25em] text-gold-700">{event.dressCode}</p>
          <ul className="ml-4 list-disc space-y-1">
            {event.rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p className="border-t border-black/10 pt-3">
            <span className="font-medium text-black">{skin.label} skin: </span>
            {skin.advice}
          </p>
          {avoid.length > 0 && (
            <p>
              <span className="font-medium text-black">Avoid for this combination: </span>
              {avoid.join(", ")}.
            </p>
          )}
        </div>
      </div>

      <div className="rounded-2xl bg-ink p-6 text-neutral-200 sm:p-8">
        <div className="grid gap-6 sm:grid-cols-[180px_1fr] sm:items-center">
          <Outfit skin={skin.hex} suit={suit.hex} shirt={shirt.hex} tie={tie.hex} bowTie={event.bowTie} />
          <div className="space-y-4">
            <Row title="Suit" options={suits} selected={suit.id} onPick={(i) => setPicks({ ...picks, suit: i })} />
            <Row title="Shirt" options={shirts} selected={shirt.id} onPick={(i) => setPicks({ ...picks, shirt: i })} />
            <Row
              title={event.bowTie ? "Bow tie" : "Tie"}
              options={ties}
              selected={tie.id}
              onPick={(i) => setPicks({ ...picks, tie: i })}
            />
            <Row title="Shoes" options={shoes} selected={shoe.id} onPick={(i) => setPicks({ ...picks, shoes: i })} />
          </div>
        </div>

        <p className="mt-6 border-t border-gold-400/20 pt-5 text-sm">
          Your look: <span className="text-gold-300">{suit.label}</span> {event.bowTie ? "dinner suit" : "suit"},{" "}
          <span className="text-gold-300">{shirt.label.toLowerCase()}</span> shirt,{" "}
          <span className="text-gold-300">{tie.label.toLowerCase()}</span> {event.bowTie ? "bow tie" : "tie"} and{" "}
          <span className="text-gold-300">{shoe.label.toLowerCase()}</span> shoes.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/shop?category=suits" className="btn bg-gold-400 text-black hover:bg-gold-300">
            Shop suits
          </Link>
          <Link
            href="/contact"
            className="btn border border-gold-400/60 bg-transparent text-gold-300 hover:bg-gold-400 hover:text-black"
          >
            Book a fitting
          </Link>
        </div>
      </div>
    </div>
  );
}

function Row({
  title,
  options,
  selected,
  onPick,
}: {
  title: string;
  options: Swatch[];
  selected: string;
  onPick: (index: number) => void;
}) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.25em] text-gold-400">{title}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o, i) => (
          <button
            key={o.id}
            type="button"
            onClick={() => onPick(i)}
            aria-pressed={o.id === selected}
            title={i === 0 ? `${o.label} (best match)` : o.label}
            className={`flex items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-xs transition ${
              o.id === selected ? "border-gold-400 text-white" : "border-white/15 text-neutral-400 hover:border-white/40"
            }`}
          >
            <span className="h-5 w-5 rounded-full border border-white/20" style={{ backgroundColor: o.hex }} />
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Flat illustration of a jacket front, shirt, tie and neck in the chosen colours. */
function Outfit({
  skin,
  suit,
  shirt,
  tie,
  bowTie,
}: {
  skin: string;
  suit: string;
  shirt: string;
  tie: string;
  bowTie?: boolean;
}) {
  return (
    <svg viewBox="0 0 200 230" className="mx-auto w-44 sm:w-full" role="img" aria-label="Outfit preview">
      {/* Neck */}
      <path d="M84 0 H116 V46 Q100 58 84 46 Z" fill={skin} />
      {/* Shirt front */}
      <path d="M64 50 L100 64 L136 50 L136 230 L64 230 Z" fill={shirt} />
      {/* Tie */}
      {bowTie ? (
        <g fill={tie}>
          <path d="M100 62 L80 52 L80 74 Z" />
          <path d="M100 62 L120 52 L120 74 Z" />
          <rect x="95" y="56" width="10" height="12" rx="2" />
        </g>
      ) : (
        <g fill={tie}>
          <path d="M94 60 H106 L104 74 H96 Z" />
          <path d="M96 74 H104 L111 160 L100 174 L89 160 Z" />
        </g>
      )}
      {/* Collar points */}
      <path d="M84 44 L100 64 L82 72 L76 50 Z" fill={shirt} stroke="rgba(0,0,0,0.12)" />
      <path d="M116 44 L100 64 L118 72 L124 50 Z" fill={shirt} stroke="rgba(0,0,0,0.12)" />
      {/* Jacket: shoulders and body, open in a V to the button */}
      <path
        d="M18 230 V96 Q18 62 70 50 L100 168 L130 50 Q182 62 182 96 V230 Z"
        fill={suit}
        stroke="rgba(255,255,255,0.08)"
      />
      {/* Lapels */}
      <path d="M70 50 L100 168 L84 124 L62 98 L76 84 Z" fill="rgba(0,0,0,0.22)" />
      <path d="M130 50 L100 168 L116 124 L138 98 L124 84 Z" fill="rgba(0,0,0,0.22)" />
      {/* Breast pocket with a white pocket square, and buttons */}
      <path d="M134 118 H160 V122 H134 Z" fill="rgba(0,0,0,0.25)" />
      <path d="M138 118 L144 110 L150 114 L156 109 L158 118 Z" fill="#f5f2ea" />
      <circle cx="100" cy="184" r="3.2" fill="rgba(0,0,0,0.45)" />
      <circle cx="100" cy="208" r="3.2" fill="rgba(0,0,0,0.45)" />
      {/* Arms */}
      <path d="M18 120 V230" stroke="rgba(0,0,0,0.25)" strokeWidth="2" />
      <path d="M182 120 V230" stroke="rgba(0,0,0,0.25)" strokeWidth="2" />
    </svg>
  );
}
