"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import AuthSignalPanel from "@/components/AuthSignalPanel";
import { trackClientEvent } from "@/lib/clientAnalytics";
import { useAppLocale } from "@/lib/i18n/useAppLocale";
import { t as appT } from "@/lib/i18n";

export default function LoginPage() {
  const router = useRouter();
  const locale = useAppLocale();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleLogin(e: any) {
    e.preventDefault();

    try {
      setLoading(true);
      trackClientEvent("login_started");

      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Login failed");
        setLoading(false);
        return;
      }

      trackClientEvent("login_completed");

      const returnTo = new URLSearchParams(window.location.search).get("returnTo");
      const safeReturnTo =
        returnTo && returnTo.startsWith("/") && !returnTo.startsWith("//")
          ? returnTo
          : "/dashboard";

      window.location.href = safeReturnTo;
    } catch (err) {
      console.error(err);
      alert("Login failed");
      setLoading(false);
    }
  }

  return (
    <div className="page-container">
      <PublicHeader locale={locale} />
      <div
        className="auth-grid"
        style={{
          minHeight: "100vh",
          display: "grid",
          gridTemplateColumns: "1fr 520px",
        }}
      >
        <div className="auth-hero">
          <AuthSignalPanel mode="login" locale={locale} />
        </div>

        <div
          className="auth-panel"
          style={{
            background: "rgba(255,255,255,0.04)",
            borderLeft: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px",
            backdropFilter: "blur(20px)",
          }}
        >
          <div
            className="card"
            style={{
              width: "100%",
              maxWidth: "420px",
            }}
          >
            <div
              style={{
                fontSize: "34px",
                fontWeight: "bold",
                marginBottom: "10px",
              }}
            >
              {appT(locale, "auth.welcomeBack")}
            </div>

            <p className="gray" style={{ marginBottom: "30px" }}>
              {appT(locale, "auth.loginSubtitle")}
            </p>

            <form onSubmit={handleLogin}>
              <div style={{ marginBottom: "18px" }}>
                <div
                  style={{
                    marginBottom: "10px",
                    fontSize: "14px",
                  }}
                >
                  {appT(locale, "auth.email")}
                </div>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{
                    width: "100%",
                    padding: "16px",
                    borderRadius: "14px",
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "rgba(255,255,255,0.04)",
                    color: "white",
                    fontSize: "16px",
                  }}
                />
              </div>

              <div style={{ marginBottom: "24px" }}>
                <div
                  style={{
                    marginBottom: "10px",
                    fontSize: "14px",
                  }}
                >
                  {appT(locale, "auth.password")}
                </div>

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{
                    width: "100%",
                    padding: "16px",
                    borderRadius: "14px",
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "rgba(255,255,255,0.04)",
                    color: "white",
                    fontSize: "16px",
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="primary-button"
                style={{
                  width: "100%",
                  padding: "18px",
                  fontSize: "16px",
                }}
              >
                {loading ? appT(locale, "auth.signingIn") : appT(locale, "auth.loginButton")}
              </button>
            </form>

            <Link href="/forgot-password">
              <div
                style={{
                  marginTop: "24px",
                  textAlign: "center",
                  color: "#60a5fa",
                  cursor: "pointer",
                  fontWeight: 700,
                }}
              >
                {appT(locale, "auth.forgot")}
              </div>
            </Link>

            <Link href="/">
              <div
                style={{
                  marginTop: "18px",
                  textAlign: "center",
                  color: "#60a5fa",
                  cursor: "pointer",
                }}
              >
                {appT(locale, "auth.backHome")}
              </div>
            </Link>
          </div>
        </div>
      </div>
          <PublicFooter />
    </div>
  );
}
