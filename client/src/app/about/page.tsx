import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About – Kings Wear Fashion",
  description:
    "Kings Wear Fashion is a fashion house dedicated to refined design, personalised tailoring and exceptional style. We tailor kings.",
};

export default function AboutPage() {
  return (
    <div className="space-y-14">
      <section className="overflow-hidden rounded-2xl bg-ink">
        <Image
          src="/brand/logo.jpg"
          alt="Kings Wear Fashion: Premium Apparel"
          width={1120}
          height={560}
          priority
          className="mx-auto h-auto w-full max-w-3xl"
        />
      </section>

      <article className="mx-auto max-w-2xl space-y-14 text-[16px] leading-relaxed text-gray-800">
        <Section eyebrow="Kings Wear Fashion" title="We tailor kings.">
          <p className="text-lg text-black">
            Style is personal. Presence is unmistakable. And true distinction begins with what you wear.
          </p>
          <p>
            Kings Wear Fashion was founded on the belief that clothing should do more than complement your
            appearance. It should reflect your identity, command attention and express the confidence of the
            individual.
          </p>
          <p>
            We are a fashion house dedicated to refined design, personalised tailoring and exceptional style. Our
            creations are for individuals who value elegance, appreciate quality and refuse to be defined by ordinary
            standards.
          </p>
        </Section>

        <Section eyebrow="Our standard" title="The Kings Wear Standard">
          <p>
            We believe exceptional clothing is found in the details: the precision of a cut, the character of a
            fabric, the balance of a silhouette and the confidence of a perfect fit.
          </p>
          <p>
            From distinguished business attire and sophisticated formalwear to contemporary fashion and traditional
            ensembles, every creation reflects our appreciation for individuality, refinement and timeless elegance.
          </p>
        </Section>

        <Section eyebrow="By appointment" title="The Kings Wear Experience">
          <p>Excellence deserves attention. That is why we offer a personalised, appointment-based experience.</p>
          <p>
            Every client begins with a private consultation, where we take the time to understand their preferences,
            discuss design possibilities, explore fabric selections and establish the finer details of their desired
            look.
          </p>
          <p>
            To arrange your consultation, simply contact our team and schedule an appointment at a time convenient to
            you.
          </p>
          <Link href="/contact" className="btn bg-black hover:bg-gold-600">
            Book a consultation
          </Link>
        </Section>

        <Section eyebrow="Our philosophy" title="Dressed with purpose. Defined by distinction.">
          <p>We do not believe style should be dictated by trends or limited by convention.</p>
          <p>
            We believe in dressing with intention. In making an impression without saying a word. In wearing clothing
            that reflects not only who you are, but the standard you choose to uphold.
          </p>
          <p className="text-black">
            At Kings Wear Fashion, we create more than an appearance. We celebrate the individual behind it.
          </p>
        </Section>
      </article>

      <p className="text-center text-sm tracking-[0.35em] text-gold-700">KINGS WEAR FASHION</p>
    </div>
  );
}

function Section({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <p className="text-xs uppercase tracking-[0.35em] text-gold-700">{eyebrow}</p>
      <h2 className="text-3xl font-semibold text-black">{title}</h2>
      {children}
    </section>
  );
}
