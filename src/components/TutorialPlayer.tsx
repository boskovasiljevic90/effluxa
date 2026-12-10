"use client";

import { useRef } from "react";
import Link from "next/link";

export type TutorialChapter = { start: number; title: string };

const LANGS = [
  { code: "en", label: "English" },
  { code: "de", label: "Deutsch" },
  { code: "nl", label: "Nederlands" },
];

function clock(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function TutorialPlayer({
  lang,
  chapters,
  captions,
}: {
  lang: string;
  chapters: TutorialChapter[];
  captions: { chapters: string; note: string; cta: string };
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  function seek(seconds: number) {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = seconds;
    video.play().catch(() => {});
  }

  return (
    <div>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
        {LANGS.map((item) => (
          <Link
            key={item.code}
            href={item.code === "en" ? "/how-it-works" : `/how-it-works?lang=${item.code}`}
            className="instant-ghost"
            style={{
              padding: "10px 16px",
              borderColor: item.code === lang ? "rgba(129,140,248,0.9)" : undefined,
              background: item.code === lang ? "rgba(37,99,235,0.18)" : undefined,
            }}
          >
            {item.label}
          </Link>
        ))}
      </div>

      <video
        ref={videoRef}
        controls
        playsInline
        preload="metadata"
        poster={`/video/tutorial-${lang}-poster.jpg`}
        style={{ display: "block", width: "100%", marginTop: "18px", borderRadius: "20px", border: "1px solid rgba(148,163,184,0.28)", background: "#0f172a" }}
      >
        <source src={`/video/tutorial-${lang}-full.mp4`} type="video/mp4" />
      </video>

      <p style={{ marginTop: "12px", color: "#94a3b8", fontSize: "13.5px" }}>{captions.note}</p>

      <div style={{ marginTop: "26px" }}>
        <div className="eyebrow" style={{ color: "#c7d2fe" }}>{captions.chapters}</div>
        <div style={{ marginTop: "12px", display: "grid", gap: "8px" }}>
          {chapters.map((chapter) => (
            <button
              key={`${chapter.start}-${chapter.title}`}
              type="button"
              className="tutorial-chapter"
              onClick={() => seek(chapter.start)}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "16px",
                padding: "14px 18px",
                borderRadius: "14px",
                border: "1px solid rgba(148,163,184,0.22)",
                background: "rgba(255,255,255,0.04)",
                color: "#e2e8f0",
                boxShadow: "none",
                cursor: "pointer",
                textAlign: "left",
                fontSize: "15px",
              }}
            >
              <span>{chapter.title}</span>
              <span style={{ color: "#93c5fd", fontVariantNumeric: "tabular-nums" }}>{clock(chapter.start)}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginTop: "26px" }}>
        <Link href="/instant" className="primary-button" style={{ display: "inline-flex", padding: "15px 22px" }}>
          {captions.cta}
        </Link>
      </div>
    </div>
  );
}
