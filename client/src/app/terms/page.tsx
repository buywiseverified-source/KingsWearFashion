import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage, { ContactLine } from "@/components/PolicyPage";
import { STORE } from "@/lib/store";

export const metadata: Metadata = { title: "Terms & conditions – Kings Wear Fashion" };

export default function TermsPage() {
  return (
    <PolicyPage title="Terms & conditions">
      <p>
        These terms apply when you shop at {STORE.name}
        {STORE.legalEntity && <> ({STORE.legalEntity})</>}. By placing an order you agree to them. Nothing here limits
        your rights under the Consumer Protection Act or the Electronic Communications and Transactions Act.
      </p>

      <h2>Prices</h2>
      <ul>
        <li>All prices are in South African rand (ZAR) and include VAT.</li>
        <li>
          Delivery is charged at checkout and shown before you place your order. Free delivery applies to orders over
          the amount shown in your cart.
        </li>
        <li>
          If a price is shown incorrectly because of an obvious error, we&apos;ll contact you before processing the
          order. You may then cancel the order.
        </li>
      </ul>

      <h2>Orders and payment</h2>
      <ul>
        <li>Placing an order is an offer to buy. We accept it when we confirm payment.</li>
        <li>
          After you order, we&apos;ll contact you to arrange payment. If we can&apos;t confirm payment within 7 days,
          we may cancel the order.
        </li>
        <li>If an item turns out to be unavailable, we&apos;ll tell you and refund anything you&apos;ve paid for it.</li>
      </ul>

      <h2>Delivery</h2>
      <ul>
        <li>We deliver within South Africa to the address you give at checkout.</li>
        <li>Delivery times are estimates. We&apos;ll let you know if there&apos;s a delay.</li>
        <li>Please check your parcel on arrival and tell us about any damage within 7 days.</li>
      </ul>

      <h2>Returns</h2>
      <p>
        See our <Link href="/returns">returns &amp; exchanges policy</Link>.
      </p>

      <h2>Product images and sizing</h2>
      <p>
        We try to show colours and fabrics accurately, but screens differ. Size guides are approximate. Contact us if
        you&apos;re unsure.
      </p>

      <h2>Your account</h2>
      <p>
        You sign in with your Google account. You&apos;re responsible for orders placed while you&apos;re signed in.
      </p>

      <h2>Privacy</h2>
      <p>
        How we handle your information is explained in our <Link href="/privacy">privacy policy</Link>.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Contact us <ContactLine />.
        {STORE.address && <> Our address is {STORE.address}.</>}
      </p>
    </PolicyPage>
  );
}
