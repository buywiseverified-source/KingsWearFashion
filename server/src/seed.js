// Seeds the Kings Wear Fashion sample catalogue: formal wear, without photos.
// The shop draws each product in its colour until real photos are uploaded in Admin.
// Usage: npm run seed
// Re-running is safe: products are upserted by slug, and sample products that are no longer listed
// (including the earlier Unsplash-photo catalogue) are removed. Products created in Admin are never touched.
import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import Product from "./models/Product.js";

const SUIT_SIZES = ["36", "38", "40", "42", "44", "46", "48"]; // chest, inches
const SHIRT_SIZES = ["38", "39", "40", "41", "42", "43", "44"]; // collar, cm

const suit = (p) => ({ category: "suits", sizes: SUIT_SIZES, stock: 12, ...p });
const shirt = (p) => ({ category: "shirts", sizes: SHIRT_SIZES, stock: 30, ...p });
const accessory = (p) => ({ category: "accessories", sizes: [], stock: 40, ...p });

const products = [
  // ---------- Suits ----------
  suit({
    name: "Navy Worsted Two-Piece Suit",
    slug: "navy-worsted-two-piece-suit",
    description:
      "The cornerstone of a formal wardrobe. Fine worsted wool, jacket with notch lapels and two buttons, flat-front trousers.\n\nWear it to: business, interviews, weddings.",
    price: 4999,
    colors: ["Navy"],
    featured: true,
  }),
  suit({
    name: "Charcoal Three-Piece Suit",
    slug: "charcoal-three-piece-suit",
    description:
      "Jacket, waistcoat and trousers in charcoal wool. The waistcoat adds a formal finish, worn with or without the jacket.\n\nWear it to: business, weddings (an excellent groom's suit), funerals.",
    price: 5999,
    colors: ["Charcoal"],
    featured: true,
  }),
  suit({
    name: "Grey Business Suit",
    slug: "grey-business-suit",
    description:
      "A two-button business suit in a versatile grey. Mid-grey for the office; light grey for daytime and summer weddings.\n\nWear it to: business, wedding guest.",
    price: 4499,
    colors: ["Mid-grey", "Light grey"],
  }),
  suit({
    name: "Midnight Blue Shawl-Lapel Dinner Suit",
    slug: "midnight-blue-shawl-lapel-dinner-suit",
    description:
      "The traditional European black-tie choice: midnight blue reads deeper than black under evening light. Satin shawl lapel, single button, trousers with a satin side stripe.\n\nWear it to: black tie, galas, evening weddings.",
    price: 6499,
    colors: ["Midnight blue"],
    featured: true,
  }),
  suit({
    name: "Black Peak-Lapel Dinner Suit",
    slug: "black-peak-lapel-dinner-suit",
    description:
      "Classic black-tie dinner suit with grosgrain peak lapels and covered buttons. Pair with a white evening shirt and black silk bow tie.\n\nWear it to: black tie, evening events.",
    price: 6299,
    colors: ["Black"],
  }),
  suit({
    name: "Classic Black Suit",
    slug: "classic-black-suit",
    description:
      "A plain black two-piece in matt wool, for solemn and formal occasions where black is expected.\n\nWear it to: funerals and memorials.",
    price: 4799,
    colors: ["Black"],
  }),
  suit({
    name: "Ivory Wedding Suit",
    slug: "ivory-wedding-suit",
    description:
      "A light ivory suit for the groom at a summer or destination wedding. Best on olive, brown and deep skin tones.\n\nWear it to: your own wedding (guests should avoid ivory).",
    price: 5799,
    colors: ["Ivory"],
  }),
  suit({
    name: "Chocolate Brown Flannel Suit",
    slug: "chocolate-brown-flannel-suit",
    description:
      "Soft wool flannel in a rich brown, for cooler months. Flatters light, medium and olive skin.\n\nWear it to: business (outside the boardroom), autumn and winter weddings.",
    price: 4699,
    colors: ["Chocolate brown"],
  }),
  suit({
    name: "Tan Summer Suit",
    slug: "tan-summer-suit",
    description:
      "A lightweight tan suit for warm daytime occasions. Striking on brown and deep skin tones.\n\nWear it to: daytime and summer weddings as a guest.",
    price: 4299,
    colors: ["Tan"],
  }),
  suit({
    name: "Burgundy Velvet Dinner Jacket",
    slug: "burgundy-velvet-dinner-jacket",
    description:
      "Cotton velvet with a satin shawl lapel. Worn with black dinner trousers, a white shirt and a black bow tie.\n\nWear it to: cocktail parties, festive dinners, evening events.",
    price: 3999,
    colors: ["Burgundy"],
    stock: 8,
  }),

  // ---------- Shirts ----------
  shirt({
    name: "Poplin Dress Shirt",
    slug: "poplin-dress-shirt",
    description:
      "Crisp cotton poplin with a semi-spread collar and barrel cuffs. The everyday formal shirt.\n\nWear it to: business, interviews, weddings.",
    price: 899,
    colors: ["White", "Light blue", "Pale pink", "Lavender"],
    featured: true,
  }),
  shirt({
    name: "Twill Business Shirt",
    slug: "twill-business-shirt",
    description:
      "Cotton twill with a subtle diagonal weave that resists creasing through a long day. Double cuffs for cufflinks.\n\nWear it to: business, interviews.",
    price: 999,
    colors: ["White", "Light blue", "Ivory"],
  }),
  shirt({
    name: "Marcella Evening Shirt",
    slug: "marcella-evening-shirt",
    description:
      "White cotton marcella (piqué) bib front, turndown collar and double cuffs, the correct shirt for a dinner suit.\n\nWear it to: black tie.",
    price: 1199,
    colors: ["White"],
  }),

  // ---------- Accessories ----------
  accessory({
    name: "Silk Tie",
    slug: "silk-tie",
    description:
      "Woven silk with an 8 cm blade. Choose the colour with our colour guide: the event and your skin tone decide.\n\nWear it to: business, weddings, cocktail.",
    price: 499,
    colors: ["Burgundy", "Navy", "Forest green", "Royal blue", "Emerald", "Aubergine"],
    featured: true,
  }),
  accessory({
    name: "Grenadine Silk Tie",
    slug: "grenadine-silk-tie",
    description:
      "Open-weave silk grenadine with a textured finish. Understated and endlessly versatile.\n\nWear it to: business, interviews, funerals (black).",
    price: 599,
    colors: ["Navy", "Black", "Burgundy"],
  }),
  accessory({
    name: "Satin Wedding Tie",
    slug: "satin-wedding-tie",
    description: "Lustrous satin for the groom and groomsmen.\n\nWear it to: weddings.",
    price: 549,
    colors: ["Silver", "Gold", "Blush"],
  }),
  accessory({
    name: "Self-Tie Silk Bow Tie",
    slug: "self-tie-silk-bow-tie",
    description:
      "A proper self-tie bow tie in silk satin, adjustable to your collar size. Black for black tie; midnight blue to match a midnight dinner suit.\n\nWear it to: black tie.",
    price: 449,
    colors: ["Black", "Midnight blue"],
    featured: true,
  }),
  accessory({
    name: "Linen Pocket Square",
    slug: "linen-pocket-square",
    description:
      "Linen. White in a straight fold for black tie and funerals; colour in a puff fold for weddings and cocktail.",
    price: 249,
    colors: ["White", "Burgundy", "Navy"],
  }),
  accessory({
    name: "Knot Cufflinks",
    slug: "knot-cufflinks",
    description: "Classic knot cufflinks for double-cuff shirts. Gold-tone or silver-tone.",
    price: 399,
    colors: ["Gold", "Silver"],
  }),
].map((p) => ({ images: [], featured: false, ...p, sample: true }));

await connectDB(process.env.MONGODB_URI);

for (const p of products) {
  await Product.updateOne({ slug: p.slug }, { $set: p }, { upsert: true, runValidators: true });
}

// Remove sample products that are no longer listed: those marked `sample`, and the earlier
// Unsplash catalogue (its images have "seed/" ids). Products created in Admin have neither.
const removed = await Product.deleteMany({
  slug: { $nin: products.map((p) => p.slug) },
  $or: [{ sample: true }, { "images.publicId": /^seed\// }],
});

console.log(`Seeded ${products.length} formal-wear products, removed ${removed.deletedCount} old sample products`);
await mongoose.disconnect();
