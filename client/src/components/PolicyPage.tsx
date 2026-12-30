import { STORE } from "@/lib/store";

/** Shared layout for the text pages (returns, privacy, terms). */
export default function PolicyPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-2xl space-y-4 text-[15px] leading-relaxed text-gray-800 [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-black [&_ul]:ml-5 [&_ul]:list-disc [&_ul]:space-y-1 [&_a]:underline">
      <h1 className="text-3xl font-semibold text-black">{title}</h1>
      <p className="text-sm text-gray-500">Last updated {STORE.policiesUpdated}</p>
      {children}
    </article>
  );
}

/** "Contact us at …" using whichever details are filled in. */
export function ContactLine() {
  const parts = [
    STORE.email && (
      <a key="e" href={`mailto:${STORE.email}`}>
        {STORE.email}
      </a>
    ),
    STORE.phone && (
      <a key="p" href={`tel:${STORE.phone.replace(/\s/g, "")}`}>
        {STORE.phone}
      </a>
    ),
  ].filter(Boolean);
  if (!parts.length) return <>through our contact page</>;
  return (
    <>
      at{" "}
      {parts.map((p, i) => (
        <span key={i}>
          {i > 0 && " or "}
          {p}
        </span>
      ))}
    </>
  );
}
