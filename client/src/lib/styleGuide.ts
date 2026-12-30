/**
 * Kings Wear colour guide: the event sets the dress code (which colours are correct at all),
 * the skin tone then decides which of those shades flatter most and which to avoid.
 * Based on classic European formal-wear conventions.
 */

export type SkinId = "fair" | "light" | "medium" | "olive" | "brown" | "deep";

export const SKIN_TONES: { id: SkinId; label: string; hex: string; advice: string }[] = [
  {
    id: "fair",
    label: "Fair",
    hex: "#f4dac6",
    advice:
      "Fair skin is flattered by mid-to-dark colours that give clear definition. Very pale greys, beige and ivory sit too close to the skin and can wash you out.",
  },
  {
    id: "light",
    label: "Light",
    hex: "#e6bf9c",
    advice:
      "Light skin carries almost every classic colour. Navy, charcoal and mid-grey look sharp; soft blues and burgundy add warmth.",
  },
  {
    id: "medium",
    label: "Medium",
    hex: "#cf9f72",
    advice:
      "Medium skin with warm undertones suits navy, charcoal and earthy browns. Avoid camel and tan close to your own tone.",
  },
  {
    id: "olive",
    label: "Olive",
    hex: "#b38959",
    advice:
      "Olive skin glows in navy, charcoal and lighter greys. Avoid olive and khaki suits, which mirror your undertone and flatten the complexion.",
  },
  {
    id: "brown",
    label: "Brown",
    hex: "#8a5a3b",
    advice:
      "Brown skin wears contrast beautifully: crisp white shirts, light greys and rich jewel-tone ties. Avoid browns that match your skin.",
  },
  {
    id: "deep",
    label: "Deep",
    hex: "#4a2d1f",
    advice:
      "Deep skin is striking with high contrast and saturated colour: white and ivory shirts, light grey or ivory suits for day, and jewel-tone ties. Avoid dark browns that blend with the skin.",
  },
];

export type Swatch = { id: string; label: string; hex: string; flatters?: SkinId[]; avoid?: SkinId[] };

const ALL: SkinId[] = ["fair", "light", "medium", "olive", "brown", "deep"];

export const SUITS: Record<string, Swatch> = {
  navy: { id: "navy", label: "Navy", hex: "#1f2a44", flatters: ALL },
  midnight: { id: "midnight", label: "Midnight blue", hex: "#151c2e", flatters: ALL },
  charcoal: { id: "charcoal", label: "Charcoal", hex: "#36393f", flatters: ALL },
  midgrey: { id: "midgrey", label: "Mid-grey", hex: "#6b6f76", flatters: ["fair", "light", "medium", "olive"] },
  lightgrey: {
    id: "lightgrey",
    label: "Light grey",
    hex: "#a9acb1",
    flatters: ["medium", "olive", "brown", "deep"],
    avoid: ["fair"],
  },
  black: { id: "black", label: "Black", hex: "#0d0d0f", flatters: ["olive", "brown", "deep"] },
  brown: {
    id: "brown",
    label: "Chocolate brown",
    hex: "#4f3626",
    flatters: ["light", "medium", "olive"],
    avoid: ["brown", "deep"],
  },
  tan: { id: "tan", label: "Tan", hex: "#b08657", flatters: ["brown", "deep"], avoid: ["fair", "medium", "olive"] },
  olive: { id: "olive", label: "Olive", hex: "#55553a", flatters: ["fair", "light"], avoid: ["olive"] },
  burgundy: { id: "burgundy", label: "Burgundy", hex: "#5a1f2a", flatters: ["fair", "light", "brown", "deep"] },
  ivory: { id: "ivory", label: "Ivory", hex: "#ebe2cd", flatters: ["olive", "brown", "deep"], avoid: ["fair"] },
};

export const SHIRTS: Record<string, Swatch> = {
  white: { id: "white", label: "White", hex: "#fbfbf8", flatters: ["brown", "deep", "olive"] },
  lightblue: { id: "lightblue", label: "Light blue", hex: "#cddff1", flatters: ["fair", "light", "medium"] },
  pink: { id: "pink", label: "Pale pink", hex: "#f0d6da", flatters: ["olive", "medium", "brown", "deep"], avoid: ["fair"] },
  ivory: { id: "ivory", label: "Ivory", hex: "#f3ecdb", flatters: ["fair", "light", "deep"] },
  lavender: { id: "lavender", label: "Lavender", hex: "#dcd5eb", flatters: ["olive", "medium", "brown", "deep"] },
};

export const TIES: Record<string, Swatch> = {
  burgundy: { id: "burgundy", label: "Burgundy", hex: "#6d1f2c", flatters: ["fair", "light", "deep"] },
  navy: { id: "navy", label: "Navy", hex: "#1d2a4a", flatters: ALL },
  silver: { id: "silver", label: "Silver", hex: "#b9bcc0", flatters: ["fair", "light", "brown", "deep"] },
  forest: { id: "forest", label: "Forest green", hex: "#2f4a35", flatters: ["fair", "light", "medium"] },
  gold: { id: "gold", label: "Gold", hex: "#c9a24f", flatters: ["medium", "olive", "brown", "deep"], avoid: ["fair"] },
  black: { id: "black", label: "Black", hex: "#0b0b0c", flatters: ALL },
  royal: { id: "royal", label: "Royal blue", hex: "#2a4f9e", flatters: ["medium", "olive", "brown", "deep"] },
  emerald: { id: "emerald", label: "Emerald", hex: "#1f6b4f", flatters: ["fair", "olive", "brown", "deep"] },
  blush: { id: "blush", label: "Blush", hex: "#d9a3a8", flatters: ["olive", "brown", "deep"], avoid: ["fair"] },
  purple: { id: "purple", label: "Aubergine", hex: "#4b2a5e", flatters: ["light", "brown", "deep"] },
};

export const SHOES: Record<string, Swatch> = {
  black: { id: "black", label: "Black oxford", hex: "#121212" },
  patent: { id: "patent", label: "Black patent", hex: "#050505" },
  darkbrown: { id: "darkbrown", label: "Dark brown", hex: "#3b2618" },
  oxblood: { id: "oxblood", label: "Oxblood", hex: "#4a1a1c" },
};

export type EventId = "business" | "interview" | "blacktie" | "groom" | "guest" | "cocktail" | "funeral";

export type StyleEvent = {
  id: EventId;
  label: string;
  dressCode: string;
  /** Bow tie instead of a long tie */
  bowTie?: boolean;
  suits: string[];
  shirts: string[];
  ties: string[];
  shoes: string[];
  rules: string[];
};

export const EVENTS: StyleEvent[] = [
  {
    id: "business",
    label: "Business",
    dressCode: "Business formal",
    suits: ["navy", "charcoal", "midgrey", "brown"],
    shirts: ["white", "lightblue", "pink", "lavender"],
    ties: ["navy", "burgundy", "forest", "silver", "royal"],
    shoes: ["black", "darkbrown", "oxblood"],
    rules: [
      "Plain or subtly patterned worsted wool; a fine stripe or check is acceptable.",
      "Black oxfords for boardrooms and finance; dark brown is correct with navy and grey elsewhere.",
      "Bottom button of the jacket always undone; tie tip just reaching the belt.",
    ],
  },
  {
    id: "interview",
    label: "Interview",
    dressCode: "Conservative business",
    suits: ["navy", "charcoal"],
    shirts: ["white", "lightblue"],
    ties: ["navy", "burgundy", "royal", "silver"],
    shoes: ["black"],
    rules: [
      "Navy or charcoal, plain cloth: you want to be remembered, not your suit.",
      "Solid or micro-pattern tie, no novelty prints.",
      "Polished black oxfords and a belt that matches.",
    ],
  },
  {
    id: "blacktie",
    label: "Black tie",
    dressCode: "Black tie (dinner suit)",
    bowTie: true,
    suits: ["black", "midnight"],
    shirts: ["white"],
    ties: ["black"],
    shoes: ["patent"],
    rules: [
      "A single-breasted dinner suit with satin or grosgrain peak or shawl lapels.",
      "Midnight blue reads deeper than black under evening light, the traditional European choice.",
      "White dress shirt with a turndown collar, black self-tie bow tie, black patent or highly polished shoes.",
    ],
  },
  {
    id: "groom",
    label: "Groom",
    dressCode: "Wedding: groom",
    suits: ["navy", "midnight", "charcoal", "lightgrey", "ivory"],
    shirts: ["white", "ivory"],
    ties: ["silver", "gold", "burgundy", "blush", "navy"],
    shoes: ["black", "darkbrown"],
    rules: [
      "European tradition: morning dress for a day ceremony, a dinner suit after six.",
      "A three-piece suit sets the groom apart from the guests.",
      "Pick up the wedding colours in the tie or pocket square.",
    ],
  },
  {
    id: "guest",
    label: "Wedding guest",
    dressCode: "Lounge suit",
    suits: ["navy", "midgrey", "lightgrey", "brown", "tan"],
    shirts: ["white", "lightblue", "pink", "lavender"],
    ties: ["royal", "emerald", "blush", "burgundy", "gold", "purple"],
    shoes: ["darkbrown", "black", "oxblood"],
    rules: [
      "Never upstage the groom: avoid black, white and ivory suits.",
      "Lighter greys and tan suit daytime and summer ceremonies.",
      "This is the occasion for colour in the tie and pocket square.",
    ],
  },
  {
    id: "cocktail",
    label: "Cocktail",
    dressCode: "Cocktail / evening",
    suits: ["midnight", "charcoal", "burgundy", "black"],
    shirts: ["white", "lavender"],
    ties: ["burgundy", "emerald", "purple", "silver"],
    shoes: ["black", "oxblood"],
    rules: [
      "Darker, richer cloths after dark; velvet or a burgundy jacket is appropriate.",
      "Sharper tailoring and a slimmer tie or no tie with an open collar, depending on the invitation.",
      "Polished black or oxblood shoes.",
    ],
  },
  {
    id: "funeral",
    label: "Funeral",
    dressCode: "Mourning",
    suits: ["black", "charcoal", "navy"],
    shirts: ["white"],
    ties: ["black", "navy"],
    shoes: ["black"],
    rules: [
      "Black or the darkest charcoal; navy only where tradition allows.",
      "White shirt, black or very dark plain tie.",
      "No pocket square colour, no shine: quiet and respectful.",
    ],
  },
];

/** Event colours, best for the skin tone first; colours to avoid for that skin tone are dropped. */
export function rank(ids: string[], palette: Record<string, Swatch>, skin: SkinId): Swatch[] {
  const options = ids.map((id) => palette[id]).filter((s) => !s.avoid?.includes(skin));
  // If every option is on the avoid list (never happens with the data above), fall back to the dress code.
  const list = options.length ? options : ids.map((id) => palette[id]);
  return list
    .map((s, i) => ({ s, score: (s.flatters?.includes(skin) ? 0 : 1) * 100 + i }))
    .sort((a, b) => a.score - b.score)
    .map(({ s }) => s);
}

/** Colours from the dress code that this skin tone should avoid, to explain why they're missing. */
export function avoided(ids: string[], palette: Record<string, Swatch>, skin: SkinId): Swatch[] {
  return ids.map((id) => palette[id]).filter((s) => s.avoid?.includes(skin));
}
