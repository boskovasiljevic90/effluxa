"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import EffluxaBrand from "@/components/EffluxaBrand";
import { useAppLocale } from "@/lib/i18n/useAppLocale";

type PaddleCheckoutEvent = {
  name?: string;
  data?: {
    transaction_id?: string;
  };
};

declare global {
  interface Window {
    Paddle?: {
      Environment: {
        set: (environment: "sandbox" | "production") => void;
      };
      Initialize: (options: {
        token: string;
        eventCallback?: (event: PaddleCheckoutEvent) => void;
      }) => void;
      Checkout: {
        open: (options: { transactionId: string; settings?: { locale?: string } }) => void;
      };
    };
  }
}

const CHECKOUT_COPY = {
  en: { secure: "Secure checkout", title: "Complete your payment", body: "{copy.body}", loading: "Loading checkout…", error: "Checkout is temporarily unavailable. Please try again later." },
  de: { secure: "Sichere Zahlung", title: "Zahlung abschließen", body: "Paddle übernimmt sicher Zahlung, Steuern, Belege und Aboverwaltung.", loading: "Checkout wird geladen…", error: "Checkout ist vorübergehend nicht verfügbar. Bitte versuchen Sie es später erneut." },
  nl: { secure: "Veilige betaling", title: "Rond uw betaling af", body: "Paddle verwerkt veilig betaling, belasting, bonnen en abonnementsbeheer.", loading: "Checkout wordt geladen…", error: "Checkout is tijdelijk niet beschikbaar. Probeer het later opnieuw." },
} as const;

export default function CheckoutPage() {
  const locale = useAppLocale();
  const copy = CHECKOUT_COPY[locale];
  const [error, setError] = useState<string | null>(null);
  const initialized = useRef(false);
  const token = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN?.replace(/\\[rn]/g, "").trim();
  const environment =
    process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT?.replace(/\\[rn]/g, "").trim() === "sandbox"
      ? "sandbox"
      : "production";

  function initializePaddle() {
    if (initialized.current) {
      return;
    }

    if (!token || !window.Paddle?.Checkout) {
      setError(copy.error);
      return;
    }

    initialized.current = true;

    try {
      if (environment === "sandbox") {
        window.Paddle.Environment.set("sandbox");
      }

      window.Paddle.Initialize({
        token,
        eventCallback: (event) => {
          if (event.name === "checkout.error") {
            setError(copy.error);
            return;
          }

          if (event.name !== "checkout.completed") {
            return;
          }

          const transactionId = event.data?.transaction_id;

          if (transactionId) {
            window.location.href = `/billing/success?transaction_id=${encodeURIComponent(transactionId)}`;
            return;
          }

          window.location.href = "/dashboard?billing=success";
        },
      });

      const transactionId = new URLSearchParams(window.location.search).get("_ptxn");

      if (transactionId) {
        window.Paddle.Checkout.open({ transactionId, settings: { locale } });
      }
    } catch {
      initialized.current = false;
      setError(copy.error);
    }
  }

  useEffect(() => {
    const pollForPaddle = window.setInterval(() => {
      if (window.Paddle?.Checkout) {
        initializePaddle();
      }

      if (initialized.current) {
        window.clearInterval(pollForPaddle);
      }
    }, 200);

    const timeout = window.setTimeout(() => {
      if (!initialized.current && !error) {
        setError(copy.error);
      }
    }, 10000);

    return () => {
      window.clearInterval(pollForPaddle);
      window.clearTimeout(timeout);
    };
  }, [error]);

  return (
    <main className="public-dark-page" style={{ minHeight: "100vh", padding: "48px 24px", background: "#f8fafc" }}>
      <Script
        src="https://cdn.paddle.com/paddle/v2/paddle.js"
        strategy="afterInteractive"
        onReady={initializePaddle}
        onError={() => setError("Checkout is temporarily unavailable. Please try again later.")}
      />

      <div style={{ maxWidth: "760px", margin: "0 auto", textAlign: "center" }}>
        <EffluxaBrand className="checkout-brand" />
        <p style={{ color: "#2563eb", fontWeight: 700 }}>{copy.secure}</p>
        <h1 style={{ fontSize: "40px", margin: "16px 0" }}>{copy.title}</h1>
        <p style={{ color: "#475569", lineHeight: 1.7 }}>
          Paddle securely handles payment, tax, receipts and subscription management.
        </p>
        {!error && <p style={{ marginTop: "32px", color: "#64748b" }}>{copy.loading}</p>}
        {error && <p style={{ marginTop: "32px", color: "#b91c1c" }}>{error}</p>}
      </div>
    </main>
  );
}
