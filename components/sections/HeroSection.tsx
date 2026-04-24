import Image from "next/image";
import { trustedCompanies } from "@/constants/data";

export default function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,.18),transparent_60%)] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-[-10%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,77,184,.12),transparent_60%)] blur-3xl" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-16 md:grid-cols-2 md:items-center">
        <div className="order-2 md:order-1 relative mx-auto md:mx-0">
          <div
            className="mx-auto w-72 md:w-80 aspect-square rounded-2xl bg-white/5 ring-1 ring-white/10 overflow-hidden"
            style={{
              boxShadow:
                "0 0 0 6px rgba(56,189,248,.15), 0 0 80px rgba(56,189,248,.28)",
            }}
          >
            <Image
              src="/Avatar_transparent.png"
              alt="Denis Tsimafeyenka"
              width={320}
              height={320}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        </div>

        <div className="order-1 md:order-2 text-center md:text-left">
          <span className="inline-block text-xs font-semibold tracking-widest text-[var(--accent)]/90">
            SOFTWARE ENGINEER
          </span>
          <h1 className="mt-3 text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
            Denis <span className="text-[var(--accent)]">Tsimafeyenka</span>
          </h1>
          <p className="mt-4 text-[var(--muted)] max-w-xl md:max-w-none mx-auto md:mx-0">
            Front-end engineer specializing in React, Next.js, and TypeScript -
            expanding into backend architecture and cloud deployment.
            Master&apos;s in Computer Science (in progress). Passionate about
            clean UI, performance, and system design.
          </p>

          <div className="mt-6 flex gap-4 justify-center md:justify-start">
            <a
              href="#contact"
              className="rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white hover:scale-105 hover:shadow-[0_0_12px_var(--accent)] transition-transform duration-300"
            >
              Hire Me
            </a>
            <a
              href="#projects"
              className="rounded-lg border border-white/12 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:shadow-[0_0_12px_var(--accent)] hover:scale-105 transition-transform duration-300"
            >
              View Projects
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-6 opacity-80">
            <span className="text-[11px] uppercase tracking-widest text-[var(--muted)]">
              Trusted by
            </span>
            <div className="flex flex-wrap gap-3">
              {trustedCompanies.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/10 text-white/80 text-sm hover:text-[var(--accent)] hover:shadow-[0_0_8px_var(--accent)] transition-all duration-300 ease-in-out"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
