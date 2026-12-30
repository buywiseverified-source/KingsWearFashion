"use client";

import { useApi } from "@/lib/useApi";

export type StoreSettings = {
  storeName: string;
  currency: string;
  shippingFee: number;
  freeShippingThreshold: number;
  vatRate: number;
};

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Mirrors computeTotals in server/src/config/store.js. The server's figures are the ones charged. */
export function computeTotals(subtotal: number, s: StoreSettings) {
  const free = s.freeShippingThreshold > 0 && subtotal >= s.freeShippingThreshold;
  const shippingFee = subtotal > 0 && !free ? s.shippingFee : 0;
  const total = round2(subtotal + shippingFee);
  const vat = round2(total - total / (1 + s.vatRate));
  const toFreeDelivery = s.freeShippingThreshold > 0 && !free ? round2(s.freeShippingThreshold - subtotal) : 0;
  return { subtotal: round2(subtotal), shippingFee, total, vat, toFreeDelivery };
}

export function useStoreSettings() {
  return useApi<StoreSettings>("/settings");
}
