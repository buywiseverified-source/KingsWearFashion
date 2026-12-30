import type { Metadata } from "next";
import Link from "next/link";
import { STORE, whatsappLink } from "@/lib/store";

export const metadata: Metadata = { title: "Contact – Kings Wear Fashion" };

export default function ContactPage() {
  const wa = whatsappLink("Hi Kings Wear Fashion, I'd like to book a consultation / I have a question about ");
  const hasAny = STORE.email || STORE.phone || wa || STORE.address;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-3xl font-semibold">Contact us</h1>
      <p className="text-gray-700">
        Every client begins with a private consultation. Contact our team to schedule an appointment at a time
        convenient to you, or for any question about sizing, fabrics or an order.
      </p>

      {hasAny ? (
        <dl className="grid gap-4 rounded-lg border border-black/10 p-6 sm:grid-cols-2">
          {STORE.email && (
            <Item label="Email">
              <a href={`mailto:${STORE.email}`} className="underline">
                {STORE.email}
              </a>
            </Item>
          )}
          {STORE.phone && (
            <Item label="Phone">
              <a href={`tel:${STORE.phone.replace(/\s/g, "")}`} className="underline">
                {STORE.phone}
              </a>
            </Item>
          )}
          {wa && (
            <Item label="WhatsApp">
              <a href={wa} target="_blank" rel="noreferrer" className="underline">
                Chat with us
              </a>
            </Item>
          )}
          {STORE.address && <Item label="Address">{STORE.address}</Item>}
          {STORE.hours && <Item label="Hours">{STORE.hours}</Item>}
        </dl>
      ) : (
        <p className="rounded-lg border border-dashed border-black/20 p-6 text-gray-500">
          Contact details coming soon.
        </p>
      )}

      <p className="text-sm text-gray-600">
        For returns and exchanges, see our <Link href="/returns" className="underline">returns policy</Link>.
      </p>
    </div>
  );
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-gray-500">{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}
