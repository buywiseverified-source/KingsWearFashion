"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { user, loading, loginWithGoogle, logout } = useAuth();
  const { count } = useCart();
  const [error, setError] = useState("");

  const onGoogle = (r: CredentialResponse) => {
    setError("");
    if (r.credential) loginWithGoogle(r.credential).catch((e) => setError(e.message));
  };

  return (
    <header className="sticky top-0 z-20 border-b border-gold-400/30 bg-ink text-neutral-200">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3">
        <Link href="/" className="flex items-center gap-3 whitespace-nowrap" aria-label="Kings Wear Fashion home">
          <Image src="/brand/mark.png" alt="" width={34} height={48} priority className="h-10 w-auto sm:h-12" />
          {/* Two lines of the same size and width, like the logo: the top line sets the width and
              PREMIUM APPAREL spreads its letters evenly across it. */}
          <span className="inline-flex flex-col text-sm leading-tight sm:text-base">
            {/* Negative margin cancels the letter-spacing after the last letter so both lines end flush */}
            <span className="-mr-[0.2em] font-medium tracking-[0.2em] text-gold-400">KINGS WEAR FASHION</span>
            <span className="hidden justify-between text-gold-400/70 sm:flex" aria-hidden="true">
              {Array.from("PREMIUM APPAREL").map((ch, i) => (
                <span key={i}>{ch === " " ? "\u00a0" : ch}</span>
              ))}
            </span>
          </span>
        </Link>

        {/* Wraps under the logo on narrow phones instead of overflowing the screen */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium sm:gap-x-5">
          <Link href="/shop" className="hover:text-gold-400">
            Shop
          </Link>
          <Link href="/#style-guide" className="hover:text-gold-400">
            Style guide
          </Link>
          <Link href="/about" className="hover:text-gold-400">
            About
          </Link>
          {user && (
            <Link href="/orders" className="hover:text-gold-400">
              Orders
            </Link>
          )}
          {user?.role === "admin" && (
            <Link href="/admin" className="hover:text-gold-400">
              Admin
            </Link>
          )}
          <Link href="/cart" className="hover:text-gold-400">
            Cart{count > 0 && <span className="ml-1 rounded-full bg-gold-400 px-2 py-0.5 text-xs font-semibold text-black">{count}</span>}
          </Link>

          {loading ? null : user ? (
            <div className="flex items-center gap-2">
              {user.avatar && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.avatar} alt="" className="h-8 w-8 rounded-full" referrerPolicy="no-referrer" />
              )}
              <button onClick={logout} className="text-neutral-400 hover:text-gold-400">
                Sign out
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-end">
              {/* Full "Sign in with Google" button on wider screens, the compact icon button on phones */}
              <div className="hidden sm:block">
                <GoogleLogin size="medium" onSuccess={onGoogle} onError={() => setError("Google sign-in failed")} />
              </div>
              <div className="sm:hidden">
                <GoogleLogin
                  type="icon"
                  size="medium"
                  onSuccess={onGoogle}
                  onError={() => setError("Google sign-in failed")}
                />
              </div>
              {error && <span className="text-xs text-red-400">{error}</span>}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
