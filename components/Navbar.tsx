"use client";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-black/20 backdrop-blur border-b border-white/5">
      <div className=" flex items-center py-4 px-4 justify-between">
        <a href="#hero" className="flex items-center gap-3">
          <div
            className=" rounded-xl
            hover:border-[var(--accent)]
            hover:shadow-[0_0_15px_var(--accent)] transition-all duration-300
            bg-transparent backdrop-blur-sm"
          >
            <Image
              src="/logo.svg"
              alt="DT Logo"
              width={60}
              height={60}
              className="rounded-lg hover:scale-110 transition-transform duration-300 ease-in-out"
            />
          </div>
          <span className="text-xl font-semibold text-[var(--cta-pink)] tracking-wide">
            Denis
          </span>
        </a>

        <a
          href="/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-6 py-2 text-sm font-semibold text-white
          hover:shadow-[0_0_12px_var(--accent)]
          transition-all duration-300 ease-in-out"
        >
          Download CV
        </a>
      </div>
    </header>
  );
}
