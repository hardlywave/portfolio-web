import Image from "next/image";

const navLinks = [
  { href: "#expertise", label: "Expertise" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-black/20 backdrop-blur border-b border-white/5">
      <div className="flex items-center py-4 px-4 justify-between gap-4">
        <a href="#hero" className="flex items-center gap-3 flex-shrink-0">
          <div className="rounded-xl hover:border-[var(--accent)] hover:shadow-[0_0_15px_var(--accent)] transition-all duration-300 bg-transparent backdrop-blur-sm">
            <Image
              src="/logo.svg"
              alt="DT Logo"
              width={60}
              height={60}
              className="rounded-lg hover:scale-110 transition-transform duration-300 ease-in-out"
            />
          </div>
          <span className="text-xl font-semibold text-[var(--accent)] tracking-wide">
            Denis
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-white/70">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="relative py-1 text-white/70 hover:text-[var(--accent)] transition-colors duration-200
                after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:rounded-full
                after:bg-[var(--accent)] after:transition-all after:duration-300
                hover:after:w-full"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href="/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-6 py-2 text-sm font-semibold text-white hover:shadow-[0_0_12px_var(--accent)] transition-all duration-300 ease-in-out flex-shrink-0"
        >
          Download CV
        </a>
      </div>
    </header>
  );
}
