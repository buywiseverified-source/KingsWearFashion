// Store-wide pricing settings, read from env so they can change without a code change.
// Prices in the catalogue INCLUDE VAT (normal for South African retail), so VAT is reported, not added.

const num = (v, fallback) => {
  const n = Number(v);
  return v !== undefined && v !== "" && Number.isFinite(n) && n >= 0 ? n : fallback;
};

export function storeSettings() {
  return {
    storeName: process.env.STORE_NAME || "Kings Wear Fashion",
    currency: "ZAR",
    shippingFee: num(process.env.SHIPPING_FEE, 100), // flat delivery fee in rand
    freeShippingThreshold: num(process.env.FREE_SHIPPING_THRESHOLD, 1500), // 0 = never free
    vatRate: num(process.env.VAT_RATE, 0.15), // South African VAT is 15%
  };
}

const round2 = (n) => Math.round(n * 100) / 100;

/** Totals for an order whose items subtotal (VAT-inclusive) is known. */
export function computeTotals(subtotal, settings = storeSettings()) {
  const free = settings.freeShippingThreshold > 0 && subtotal >= settings.freeShippingThreshold;
  const shippingFee = subtotal > 0 && !free ? settings.shippingFee : 0;
  const total = round2(subtotal + shippingFee);
  const vat = round2(total - total / (1 + settings.vatRate)); // VAT contained in the total
  return { subtotal: round2(subtotal), shippingFee, total, vat };
}
