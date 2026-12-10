type AuthSignalPanelProps = {
  mode: "login" | "signup";
  locale?: "en" | "de" | "nl";
};

const copy = {
  login: {
    eyebrow: "WELCOME BACK // SIGNALS ONLINE",
    title: "See where the money moves.",
    description:
      "Return to a clearer view of your financial operations with fast, explainable AI audits.",
  },
  signup: {
    eyebrow: "START FREE // FIRST SIGNAL IN MINUTES",
    title: "Turn financial noise into clear action.",
    description:
      "Upload a financial file and let Effluxa surface the patterns, leakage, and opportunities worth your attention.",
  },
} as const;

const localized = {
  de: {
    login: { eyebrow: "WILLKOMMEN ZURÜCK // SIGNALE ONLINE", title: "Sehen Sie, wohin das Geld fließt.", description: "Zurück zu einem klareren Blick auf Ihre Finanzen — mit schnellen, erklärbaren KI-Prüfungen." },
    signup: { eyebrow: "KOSTENLOS STARTEN // ERSTES SIGNAL IN MINUTEN", title: "Aus Finanzrauschen wird klare Entscheidung.", description: "Laden Sie eine Finanzdatei hoch und Effluxa zeigt Muster, Leckagen und Chancen, die Aufmerksamkeit verdienen." },
  },
  nl: {
    login: { eyebrow: "WELKOM TERUG // SIGNALEN ONLINE", title: "Zie waar het geld naartoe gaat.", description: "Terug naar een helderder beeld van uw financiën met snelle, uitlegbare AI-controles." },
    signup: { eyebrow: "GRATIS STARTEN // EERSTE SIGNAAL BINNEN MINUTEN", title: "Van financiële ruis naar duidelijke actie.", description: "Upload een financieel bestand en Effluxa toont patronen, lekken en kansen die aandacht verdienen." },
  },
} as const;

export default function AuthSignalPanel({ mode, locale = "en" }: AuthSignalPanelProps) {
  const content = locale === "en" ? copy[mode] : localized[locale][mode];

  return (
    <section className={`auth-signal auth-signal-${mode}`} aria-labelledby="auth-signal-title">
      <div className="auth-signal-copy">
        <div className="auth-signal-eyebrow">
          <span className="auth-signal-eyebrow-dot" aria-hidden="true" />
          {content.eyebrow}
        </div>
        <h1 id="auth-signal-title">{content.title}</h1>
        <p>{content.description}</p>
      </div>

      <div
        className="auth-signal-visual"
        role="img"
        aria-label="Illustrative animated financial audit signal showing spending movement and potential leakage"
      >
        <div className="auth-signal-visual-header">
          <span>ILLUSTRATIVE AUDIT SIGNAL</span>
          <span className="auth-signal-live">
            <span aria-hidden="true" /> LIVE
          </span>
        </div>

        <div className="auth-signal-chart">
          <div className="auth-signal-chart-glow" aria-hidden="true" />
          <svg viewBox="0 0 720 300" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id={`signal-line-${mode}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#60A5FA" />
                <stop offset="55%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#34D399" />
              </linearGradient>
              <linearGradient id={`signal-fill-${mode}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
              </linearGradient>
              <filter id={`signal-glow-${mode}`} x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <g className="auth-signal-grid-lines">
              <path d="M0 44H720" />
              <path d="M0 104H720" />
              <path d="M0 164H720" />
              <path d="M0 224H720" />
              <path d="M86 0V300" />
              <path d="M214 0V300" />
              <path d="M342 0V300" />
              <path d="M470 0V300" />
              <path d="M598 0V300" />
            </g>

            <path
              className="auth-signal-area"
              fill={`url(#signal-fill-${mode})`}
              d="M0 254C47 245 63 206 103 212C142 218 155 178 196 187C239 197 246 136 285 149C326 162 333 111 375 126C420 142 424 82 468 101C510 119 531 76 570 89C615 104 625 47 720 54V300H0V254Z"
            />
            <path
              className="auth-signal-line auth-signal-line-shadow"
              d="M0 254C47 245 63 206 103 212C142 218 155 178 196 187C239 197 246 136 285 149C326 162 333 111 375 126C420 142 424 82 468 101C510 119 531 76 570 89C615 104 625 47 720 54"
              filter={`url(#signal-glow-${mode})`}
            />
            <path
              className="auth-signal-line"
              stroke={`url(#signal-line-${mode})`}
              d="M0 254C47 245 63 206 103 212C142 218 155 178 196 187C239 197 246 136 285 149C326 162 333 111 375 126C420 142 424 82 468 101C510 119 531 76 570 89C615 104 625 47 720 54"
            />
            <circle className="auth-signal-point auth-signal-point-one" cx="285" cy="149" r="7" />
            <circle className="auth-signal-point auth-signal-point-two" cx="468" cy="101" r="7" />
            <circle className="auth-signal-point auth-signal-point-three" cx="625" cy="68" r="7" />
          </svg>

          <div className="auth-signal-metric auth-signal-metric-primary">
            <span>Potential leakage</span>
            <strong>€18.7k</strong>
            <small>example review signal</small>
          </div>

          <div className="auth-signal-metric auth-signal-metric-secondary">
            <span>Cost drift</span>
            <strong>12.4%</strong>
            <small>pattern detected</small>
          </div>
        </div>

        <div className="auth-signal-footer">
          <span className="auth-signal-footer-status">
            <span aria-hidden="true" />
            PATTERN ENGINE READY
          </span>
          <span className="auth-signal-steps" aria-hidden="true">
            SCAN <i /> NORMALIZE <i /> VERIFY
          </span>
        </div>
      </div>

      <div className="auth-signal-proof" aria-hidden="true">
        <span>AI FINANCIAL AUDITS</span>
        <span>LEAKAGE DETECTION</span>
        <span>EXECUTIVE CLARITY</span>
      </div>
    </section>
  );
}
