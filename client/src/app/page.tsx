import Link from "next/link";
import StyleGuide from "@/components/StyleGuide";
import TapeMeasure from "@/components/TapeMeasure";
import { CATEGORIES } from "@/lib/categories";

const OCCASIONS = ["Business", "Black tie", "Weddings", "Evening", "Ceremony"];

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="rounded-2xl bg-ink px-6 py-20 text-white sm:px-12 sm:py-24">
        <p className="text-xs tracking-[0.35em] text-gold-400 sm:text-sm">KINGS WEAR FASHION · FORMAL WEAR</p>
        <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-wide text-gold-300 sm:text-6xl">
          We tailor kings.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-neutral-200">
          Formal wear cut and finished to international standards: business suits, black tie and wedding attire,
          tailored to the European tradition.
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs tracking-[0.25em] text-neutral-400">
          {OCCASIONS.map((o) => (
            <li key={o} className="uppercase">
              {o}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/shop?category=suits" className="btn bg-gold-400 text-black hover:bg-gold-300">
            Shop suits
          </Link>
          <Link
            href="#style-guide"
            className="btn border border-white/50 bg-transparent hover:bg-white hover:text-black"
          >
            Find your colours
          </Link>
          <Link
            href="/contact"
            className="btn border border-gold-400/60 bg-transparent text-gold-300 hover:bg-gold-400 hover:text-black"
          >
            Book a consultation
          </Link>
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-center text-xs tracking-[0.35em] text-gold-700">MADE TO MEASURE</p>
        <TapeMeasure className="-mx-4 sm:mx-0 sm:rounded-sm" />
      </section>

      <section id="style-guide" className="scroll-mt-24 space-y-6">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.35em] text-gold-700">THE KINGS WEAR COLOUR GUIDE</p>
          <h2 className="mt-2 text-3xl font-semibold">Dressed for the occasion. Coloured for you.</h2>
          <p className="mt-3 text-gray-700">
            The event decides the dress code; your skin tone decides the shades that flatter. Choose both to see the
            suit, shirt, tie and shoes we would recommend.
          </p>
        </div>
        <StyleGuide />
      </section>

      <section className="grid gap-6 rounded-2xl border border-gold-400/40 px-6 py-10 sm:grid-cols-2 sm:px-12">
        <div>
          <p className="text-xs tracking-[0.35em] text-gold-700">THE KINGS WEAR STANDARD</p>
          <h2 className="mt-2 text-2xl font-semibold">Exceptional clothing is found in the details.</h2>
        </div>
        <div className="space-y-4 text-gray-700">
          <p>
            The precision of a cut, the character of a fabric, the balance of a silhouette and the confidence of a
            perfect fit. Every client begins with a private consultation to shape their look.
          </p>
          <Link href="/about" className="inline-block text-sm font-medium text-gold-700 underline hover:text-black">
            Discover the Kings Wear experience
          </Link>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Shop by category</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/shop?category=${c.slug}`}
              className="group rounded-lg border border-black/10 px-5 py-6 hover:border-gold-600"
            >
              <span className="font-medium group-hover:text-gold-700">{c.label}</span>
              <span className="mt-1 block text-sm text-gray-500">{c.blurb}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
