"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { trustedCompanies } from "@/constants/data";

export default function HeroModule() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
    function update() {
      setTime(fmt.format(new Date()));
    }
    update();
    const i = setInterval(update, 1000);
    return () => clearInterval(i);
  }, []);

  return (
    <div className="module-inner hero-inner">
      <span className="frame-bg" />
      <span className="corner-tr" />
      <span className="corner-bl" />
      <div className="hero-tag">&gt; OPERATOR // FRONT-END ENGINEER</div>
      <div>
        <div className="hero-name">
          DENNIS <span className="accent">TSIMAFEYENKA</span>_
        </div>
      </div>
      <div className="hero-role">
        Front-end engineer specializing in React, Next.js, and TypeScript -
        expanding into backend architecture and cloud deployment. Master&apos;s
        in CS (in progress). Passionate about clean UI, performance, and system
        design.
      </div>
      <div className="hero-cta">
        <Link href="/projects" className="btn primary">
          VIEW_WORK →
        </Link>
        <Link href="/contact" className="btn">
          OPEN_CHANNEL
        </Link>
        <a
          href="/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
          style={{
            borderColor: "rgba(176,107,255,0.45)",
            color: "var(--neon-3)",
          }}
        >
          DOWNLOAD_CV ↓
        </a>
      </div>
      <div className="hero-stats">
        <div className="hero-stat">
          <div className="v">5+</div>
          <div className="l">YRS ACTIVE</div>
        </div>
        <div className="hero-stat">
          <div className="v">15+</div>
          <div className="l">SHIPS</div>
        </div>
        <div className="hero-stat">
          <div className="v">5+</div>
          <div className="l">STACKS</div>
        </div>
        <div className="hero-stat">
          <div className="v" style={{ fontSize: 18 }}>
            {time}
          </div>
          <div className="l">SYS.TIME EST</div>
        </div>
      </div>
      <div className="trusted-line">
        <span className="trusted-label">Trusted by</span>
        {trustedCompanies.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="trusted-chip"
          >
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}
