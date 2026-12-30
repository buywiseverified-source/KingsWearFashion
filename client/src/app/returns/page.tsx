import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage, { ContactLine } from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Returns & exchanges – Kings Wear Fashion" };

export default function ReturnsPage() {
  return (
    <PolicyPage title="Returns & exchanges">
      <p>
        We want you to love what you wear. If something isn&apos;t right, here&apos;s how returns work. This policy
        doesn&apos;t limit your rights under the Consumer Protection Act (CPA) or the Electronic Communications and
        Transactions Act (ECTA).
      </p>

      <h2>Changed your mind (7-day cooling-off)</h2>
      <ul>
        <li>You may cancel an online purchase and return it within 7 days of receiving it, for any reason.</li>
        <li>Items must be unworn, unwashed and in their original condition with tags attached.</li>
        <li>We refund the full price within 30 days of receiving the return. You pay the cost of sending it back.</li>
      </ul>

      <h2>Wrong size</h2>
      <p>
        Contact us within 7 days of delivery and we&apos;ll exchange it for another size, subject to stock. Items must be
        unworn with tags attached.
      </p>

      <h2>Faulty or damaged items</h2>
      <ul>
        <li>
          If an item is defective, you may return it within 6 months of delivery for a repair, replacement or
          refund. You choose which.
        </li>
        <li>We cover the delivery cost for returns of faulty or incorrect items.</li>
        <li>Normal wear and tear, or damage from misuse or not following the care label, isn&apos;t a defect.</li>
      </ul>

      <h2>Items we can&apos;t take back</h2>
      <ul>
        <li>Garments altered or tailored to your measurements, unless faulty.</li>
        <li>Earrings and other pierced jewellery, for hygiene reasons, unless faulty.</li>
      </ul>

      <h2>How to return</h2>
      <ol className="ml-5 list-decimal space-y-1">
        <li>
          Contact us <ContactLine /> with your order number (shown on your{" "}
          <Link href="/orders">orders page</Link> and confirmation email).
        </li>
        <li>We&apos;ll confirm the return and send you the return address.</li>
        <li>Pack the item securely and send it with proof of postage.</li>
      </ol>
    </PolicyPage>
  );
}
