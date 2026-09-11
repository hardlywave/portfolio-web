"use client";
import { useState } from "react";
import { moduleFontProps, type FontOverrides } from "@/constants/fonts";

const CHANNELS = [
  { label: "MAIL",     val: "denistsimafeyenka@gmail.com", href: "mailto:denistsimafeyenka@gmail.com" },
  { label: "GITHUB",   val: "github.com/hardlywave",        href: "https://github.com/hardlywave" },
  { label: "LINKEDIN", val: "in/denis-tsimafeyenka",        href: "https://www.linkedin.com/in/denis-tsimafeyenka/" },
];

/** `fonts` overrides the global font roles for this module only. */
export default function ContactModule({ fonts }: { fonts?: FontOverrides }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  }

  return (
    <div {...moduleFontProps(fonts, "module-inner")}>
      <div className="mod-head">
        <div>
          <div className="mod-eyebrow">&gt; 04 // TRANSMISSION</div>
          <div className="mod-title">
            <span className="gl" data-text="CONTACT">CONTACT</span>
          </div>
        </div>
        <div className="mod-meta">CHANNELS: 03 · ENCRYPTED</div>
      </div>

      <div className="contact-grid">
        <div className="contact-left">
          <div className="kicker">
            Let&apos;s build<br />something <span>real.</span>
          </div>
          <p>
            Open to new roles, freelance projects, and interesting collaborations.
            Front-end focused, full-stack capable. Async-first, responsive,
            and timezone-flexible.
          </p>
          <div className="channels">
            {CHANNELS.map(({ label, val, href }) => (
              <a key={label} className="channel" href={href} target="_blank" rel="noopener noreferrer">
                <span className="label">{label}</span>
                <span className="val">{val}</span>
                <span className="arrow">→</span>
              </a>
            ))}
          </div>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <div className="field">
            <label>YOUR_NAME</label>
            <input placeholder="ENTER_NAME" required />
          </div>
          <div className="field">
            <label>RETURN_ADDR</label>
            <input type="email" placeholder="you@domain.com" required />
          </div>
          <div className="field">
            <label>MESSAGE</label>
            <textarea placeholder="// describe the project…" required />
          </div>
          <div className="send-row">
            <div className={`ok${sent ? " show" : ""}`}>&gt; PACKET_SENT · THANK YOU</div>
            <button className="btn primary" type="submit">TRANSMIT →</button>
          </div>
        </form>
      </div>
    </div>
  );
}
