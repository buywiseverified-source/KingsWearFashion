import { formatPrice } from "@/lib/api";

/** Subtotal / delivery / total lines, with the VAT included in the total. */
export default function OrderTotals({
  subtotal,
  shippingFee,
  total,
  vat,
  toFreeDelivery = 0,
}: {
  subtotal: number;
  shippingFee: number;
  total: number;
  vat?: number;
  toFreeDelivery?: number;
}) {
  return (
    <div className="space-y-1 text-sm">
      <div className="flex justify-between">
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <div className="flex justify-between">
        <span>Delivery</span>
        <span>{shippingFee ? formatPrice(shippingFee) : "Free"}</span>
      </div>
      {toFreeDelivery > 0 && (
        <p className="text-xs text-gold-700">Add {formatPrice(toFreeDelivery)} more for free delivery.</p>
      )}
      <div className="flex justify-between border-t border-black/10 pt-2 text-base font-semibold">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>
      {vat ? <p className="text-xs text-gray-500">Includes VAT of {formatPrice(vat)}</p> : null}
    </div>
  );
}
