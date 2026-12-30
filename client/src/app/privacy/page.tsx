import type { Metadata } from "next";
import PolicyPage, { ContactLine } from "@/components/PolicyPage";
import { STORE } from "@/lib/store";

export const metadata: Metadata = { title: "Privacy policy – Kings Wear Fashion" };

export default function PrivacyPage() {
  return (
    <PolicyPage title="Privacy policy">
      <p>
        {STORE.legalEntity || STORE.name} (&ldquo;we&rdquo;) respects your privacy and processes your personal
        information in line with the Protection of Personal Information Act, 2013 (POPIA). This policy explains what we
        collect, why, and your rights.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <b>Your Google account details</b> when you sign in: your name, email address and profile picture. We never
          see or store your Google password.
        </li>
        <li>
          <b>Order details</b>: the items you buy, and the delivery name, phone number and address you give at
          checkout.
        </li>
        <li>
          <b>Your cart</b>, which is saved only in your own browser until you check out.
        </li>
        <li>
          <b>Basic technical data</b> such as your IP address, which our hosting provider records in server logs.
        </li>
      </ul>

      <h2>Why we use it</h2>
      <ul>
        <li>To process, deliver and support your orders, and to email you about them.</li>
        <li>To keep you signed in, and to prevent fraud and abuse of the site.</li>
        <li>To meet our legal obligations, for example tax records.</li>
      </ul>
      <p>We do not sell your information or use it for marketing without your consent.</p>

      <h2>Who we share it with</h2>
      <p>Only the service providers needed to run the store, who process it on our behalf:</p>
      <ul>
        <li>Google (sign-in), Vercel (website hosting), MongoDB Atlas (database), Cloudinary (product images).</li>
        <li>Our email provider (order emails) and our courier (deliveries).</li>
      </ul>
      <p>
        Some of these providers store data outside South Africa. We use only providers that protect personal
        information to a standard comparable to POPIA.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep order records for as long as the law requires (generally 5 years for tax purposes). We keep your
        account details until you ask us to delete them.
      </p>

      <h2>Your rights</h2>
      <p>
        You may ask to see the personal information we hold about you, to correct it, or to delete it. You may also
        object to how we process it. Contact us <ContactLine />.
        {STORE.informationOfficer && <> Our Information Officer is {STORE.informationOfficer}.</>}
      </p>
      <p>
        If you&apos;re unhappy with our response, you can complain to the Information Regulator (South Africa) at{" "}
        <a href="https://inforegulator.org.za" target="_blank" rel="noreferrer">
          inforegulator.org.za
        </a>
        .
      </p>

      <h2>Cookies and storage</h2>
      <p>
        We use only what&apos;s needed for the site to work: a sign-in session, and your cart, which is saved in your
        browser. We don&apos;t use advertising or tracking cookies.
      </p>
    </PolicyPage>
  );
}
