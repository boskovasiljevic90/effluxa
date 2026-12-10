"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { normalizeReferralCode } from "@/lib/referrals";
import EffluxaBrand from "@/components/EffluxaBrand";

const NAV_COPY = {
  en: { freeCheck: "Free check", how: "How it works", tools: "Free tools", companies: "For Companies", whiteLabel: "White-label for firms", resources: "Resources", pricing: "Pricing", login: "Login" },
  de: { freeCheck: "Kostenlose Prüfung", how: "So funktioniert es", tools: "Kostenlose Werkzeuge", companies: "Für Unternehmen", whiteLabel: "White-Label für Kanzleien", resources: "Ressourcen", pricing: "Preise", login: "Anmelden" },
  nl: { freeCheck: "Gratis controle", how: "Hoe het werkt", tools: "Gratis instrumenten", companies: "Voor bedrijven", whiteLabel: "White-label voor kantoren", resources: "Bronnen", pricing: "Prijzen", login: "Inloggen" },
} as const;

export default function PublicHeader({ locale = "en" }: { locale?: keyof typeof NAV_COPY }) {
  const copy = NAV_COPY[locale] || NAV_COPY.en;
  const [menuOpen, setMenuOpen] = useState(false);
  const [signupHref, setSignupHref] = useState("/signup");

  useEffect(() => {
    const referralCode = normalizeReferralCode(
      new URLSearchParams(window.location.search).get("ref")
    );

    if (referralCode) {
      setSignupHref(`/signup?ref=${encodeURIComponent(referralCode)}`);
    }
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="public-header">
      <Link href="/" className="public-brand" onClick={closeMenu} aria-label="Effluxa home">
        <EffluxaBrand />
      </Link>

      <nav className="public-desktop-nav">
        <Link href="/instant">{copy.freeCheck}</Link>
        <Link href="/#how-it-works">{copy.how}</Link>
        <Link href="/tools">{copy.tools}</Link>
        <Link href="/for-accounting-firms">{copy.companies}</Link>
        <Link href="/partners/white-label">{copy.whiteLabel}</Link>
        <Link href="/resources">{copy.resources}</Link>
        <Link href="/#pricing">{copy.pricing}</Link>
        <Link href="/login">{copy.login}</Link>
        <Link href={signupHref}>
          <button className="public-primary-cta">
            {copy.freeCheck}
          </button>
        </Link>
      </nav>

      <button
        type="button"
        className="public-menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="public-mobile-menu"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
        <span>{menuOpen ? "Close" : "Menu"}</span>
      </button>

      {menuOpen && (
        <nav id="public-mobile-menu" className="public-mobile-menu" aria-label="Mobile navigation">
          <Link href="/instant" onClick={closeMenu}>Free check</Link>
          <Link href="/#how-it-works" onClick={closeMenu}>How it works</Link>
          <Link href="/tools" onClick={closeMenu}>Free tools</Link>
          <Link href="/for-accounting-firms" onClick={closeMenu}>For Companies</Link>
          <Link href="/partners/white-label" onClick={closeMenu}>White-label for firms</Link>
          <Link href="/resources" onClick={closeMenu}>Resources</Link>
          <Link href="/#pricing" onClick={closeMenu}>Pricing</Link>
          <Link href="/contact" onClick={closeMenu}>Contact</Link>
          <Link href="/login" onClick={closeMenu}>Login</Link>
          <Link href={signupHref} className="public-mobile-cta" onClick={closeMenu}>
            Start Free
          </Link>
        </nav>
      )}
    </header>
  );
}
