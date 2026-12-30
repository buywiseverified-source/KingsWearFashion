import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: "Kings Wear Fashion | We Tailor Kings",
  description:
    "Kings Wear Fashion: formal wear tailored to international standards. Business suits, black tie and wedding attire, with a colour guide for every skin tone and occasion.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Providers>
          <Navbar />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
          <footer className="border-t border-gold-400/30 bg-ink px-4 py-8 text-center text-sm text-neutral-400">
            <p className="mb-4 text-xs tracking-[0.35em] text-gold-400">WE TAILOR KINGS.</p>
            <nav className="mb-3 flex flex-wrap justify-center gap-x-5 gap-y-1">
              <Link href="/about" className="hover:text-gold-400">
                About
              </Link>
              <Link href="/contact" className="hover:text-gold-400">
                Contact
              </Link>
              <Link href="/returns" className="hover:text-gold-400">
                Returns
              </Link>
              <Link href="/privacy" className="hover:text-gold-400">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-gold-400">
                Terms
              </Link>
            </nav>
            <p>© Kings Wear Fashion · Premium Apparel</p>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
