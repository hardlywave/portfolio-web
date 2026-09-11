"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";
import { moduleFontProps, type FontOverrides } from "@/constants/fonts";

const Scene      = dynamic(() => import("./Scene"),      { ssr: false });
const SceneDebug = dynamic(() => import("./SceneDebug"), { ssr: false });

const NAV = [
  { key: "hero",      label: "INTRO",     num: "01", href: "/" },
  { key: "expertise", label: "EXPERTISE", num: "02", href: "/expertise" },
  { key: "projects",  label: "PROJECTS",  num: "03", href: "/projects" },
  { key: "contact",   label: "CONTACT",   num: "04", href: "/contact" },
  { key: "about",     label: "ABOUT",     num: "05", href: "/about" },
];

function pathnameToModule(p: string): string {
  if (p === "/")                  return "hero";
  if (p.startsWith("/expertise")) return "expertise";
  if (p.startsWith("/projects"))  return "projects";
  if (p.startsWith("/contact"))   return "contact";
  if (p.startsWith("/about"))     return "about";
  return "hero";
}

/** `fonts` overrides the global font roles for the whole shell (nav + HUD). */
export default function PortfolioLayout({
  children,
  fonts,
}: {
  children: React.ReactNode;
  fonts?: FontOverrides;
}) {
  const pathname  = usePathname();
  const router    = useRouter();
  const glitchRef = useRef<HTMLDivElement>(null);
  const isFirst   = useRef(true);
  const [booted, setBooted]           = useState(false);
  const [tick, setTick]               = useState(0);
  const [mobileOpen, setMobileOpen]   = useState(false);

  const moduleKey = pathnameToModule(pathname);

  // Boot splash
  useEffect(() => {
    const t = setTimeout(() => setBooted(true), 1700);
    return () => clearTimeout(t);
  }, []);

  // HUD ticker
  useEffect(() => {
    const i = setInterval(() => setTick((n) => n + 1), 1000);
    return () => clearInterval(i);
  }, []);

  // Close mobile menu + fire glitch on route change
  useEffect(() => {
    setMobileOpen(false);
    if (isFirst.current) { isFirst.current = false; return; }
    const g = glitchRef.current;
    if (g) { g.classList.remove("run"); void g.offsetWidth; g.classList.add("run"); }
  }, [pathname]);

  // Keyboard nav
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) return;
      const idx = NAV.findIndex((n) => pathnameToModule(pathname) === n.key);
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        router.push(NAV[(idx + 1) % NAV.length].href);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        router.push(NAV[(idx - 1 + NAV.length) % NAV.length].href);
      } else {
        const n = parseInt(e.key, 10);
        if (!isNaN(n) && n >= 1 && n <= NAV.length) router.push(NAV[n - 1].href);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pathname, router]);

  return (
    <>
      {!booted && (
        <div className="boot">
          <div className="b-title">BOOT · TSIMAFEYENKA</div>
          <div className="b-bar"><i /></div>
          <div className="b-log">&gt; loading scene · calibrating 3D uniforms</div>
        </div>
      )}

      <div id="app" {...moduleFontProps(fonts, "crt")}>
        <header className="topnav" style={{ position: "relative" }}>
          <div className="brand">
            <span className="mark" />
            <span className="word">DENIS_T</span>
            <span className="sub">PORTFOLIO · v1.0</span>
          </div>

          {/* Desktop nav */}
          <nav className="top-nav">
            {NAV.map((n) => {
              const isActive = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
              return (
                <Link key={n.key} href={n.href} className={`top-btn${isActive ? " active" : ""}`}>
                  <span className="num">{n.num}</span>
                  <span>{n.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="status">
            <span><span className="dot" />ONLINE</span>
            <span>SYS // {moduleKey.toUpperCase()}</span>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`mobile-menu-btn${mobileOpen ? " open" : ""}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            <span /><span /><span />
          </button>

          {/* Mobile nav dropdown */}
          {mobileOpen && (
            <nav className="mobile-nav">
              {NAV.map((n) => {
                const isActive = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
                return (
                  <Link
                    key={n.key}
                    href={n.href}
                    className={`mobile-nav-link${isActive ? " active" : ""}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    <span className="num">{n.num}</span>
                    <span>{n.label}</span>
                  </Link>
                );
              })}
            </nav>
          )}
        </header>

        <section className="stage">
          <Scene moduleKey={moduleKey} />

          <div className="hud-corner tl">
            <div>&gt; <span className="accent">SYS.FEED</span> · {moduleKey.toUpperCase()}</div>
            <div style={{ marginTop: 4 }}>SOFTWARE ENGINEER · REACT / NEXT.JS</div>
          </div>
          <div className="hud-corner tr">
            <div>REC <span className="mag">●</span> 00:{String(tick % 60).padStart(2, "0")}:42</div>
            <div style={{ marginTop: 4 }}>SIGNAL // NOMINAL</div>
          </div>
          <div className="hud-corner bl"><div>⟨ / ⟩ · 1-5 · ARROWS</div></div>
          <div className="hud-corner br"><div className="accent">TSIMAFEYENKA // v1.0</div></div>

          <div className="module-host">{children}</div>
          <div className="fx-glitch" ref={glitchRef} />
        </section>
      </div>

      <SceneDebug />
    </>
  );
}
