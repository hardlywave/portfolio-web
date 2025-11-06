import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import { Project } from "@/types/project";
import { Stats } from "@/types/stats";

const stats: Stats[] = [
  { value: "3+", label: "Years Experience" },
  { value: "15+", label: "Projects" },
  { value: "5+", label: "Stacks" },
];

const projects: Project[] = [
  {
    title: "MERN Blog Portfolio",
    description:
      "Full-stack blog with user registration, article views, and clean MUI design.",
    tech: ["MongoDB", "Express", "React", "Node.js", "MUI", "SCSS"],
    github:
      "https://github.com/hardlywave/mern-personal-blog-portfolio-fullstack",
    demo: "https://timkinblog.vercel.app",
  },
  {
    title: "Valorant Wikipedia",
    description:
      "React + TypeScript app with Valorant data, styled with MUI and SCSS.",
    tech: ["React", "TypeScript", "Axios", "React Router", "SCSS", "MUI"],
    github: "https://github.com/hardlywave/valorant-portfolio",
    demo: "https://valorant-wikipedia.vercel.app",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <Navbar />

      {/* HERO */}
      <section id="hero" className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,.18),transparent_60%)] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-[-10%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,77,184,.12),transparent_60%)] blur-3xl" />

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-16 md:grid-cols-2 md:items-center">
          {/* Avatar */}
          <div className="order-2 md:order-1 relative mx-auto md:mx-0">
            <div
              className="mx-auto w-72 md:w-80 aspect-square rounded-2xl bg-white/5 ring-1 ring-white/10 grid place-items-center overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,.25)]"
              style={{
                boxShadow:
                  "0 0 0 6px rgba(56,189,248,.15), 0 0 80px rgba(56,189,248,.28)",
              }}
            >
              <img
                src="/Avatar_transparent.png"
                alt="Denis"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Text */}
          <div className="order-1 md:order-2 text-center md:text-left">
            <span className="inline-block text-xs font-semibold tracking-widest text-[var(--accent)]/90">
              SOFTWARE ENGINEER
            </span>
            <h1 className="mt-3 text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Denis <span className="text-[var(--accent)]">Tsimafeyenka</span>
            </h1>
            <p className="mt-4 text-[var(--muted)] max-w-xl md:max-w-none mx-auto md:mx-0">
              Front-end engineer specializing in React, Next.js, and TypeScript
              — expanding into backend architecture and cloud deployment.
              Master’s in Computer Science (in progress). Passionate about clean
              UI, performance, and system design.
            </p>

            <div className="mt-6 flex gap-4 justify-center md:justify-start">
              <a
                href="#contact"
                className="rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white
                hover:scale-105 hover:shadow-[0_0_12px_var(--accent)]
                transition-transform duration-300"
              >
                Hire Me
              </a>
              <a
                href="#projects"
                className="rounded-lg border
                border-white/12 bg-white/5 px-5 py-3 text-sm font-semibold
                  hover:shadow-[0_0_12px_var(--accent)]
                text-white hover:scale-105 transition-transform duration-300"
              >
                View Projects
              </a>
            </div>

            {/* Trusted Line */}
            <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-6 opacity-80">
              <span className="text-[11px] uppercase tracking-widest text-[var(--muted)]">
                Trusted by
              </span>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://legion.co/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/10 text-white/80 text-sm hover:text-[var(--accent)] hover:shadow-[0_0_8px_var(--accent)] transition-all duration-300 ease-in-out"
                >
                  legion.co
                </a>
                <a
                  href="https://xfuturum.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/10 text-white/80 text-sm hover:text-[var(--accent)] hover:shadow-[0_0_8px_var(--accent)] transition-all duration-300 ease-in-out"
                >
                  xfuturum.com
                </a>
                <a
                  href="https://scale.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/10 text-white/80 text-sm hover:text-[var(--accent)] hover:shadow-[0_0_8px_var(--accent)] transition-all duration-300 ease-in-out"
                >
                  scale.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-t border-white/10 bg-white/[.03]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 md:grid-cols-3">
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="rounded-xl bg-white/5 p-5 text-center ring-1 ring-white/10"
            >
              <div className="text-3xl font-extrabold text-[var(--accent)]">
                {value}
              </div>
              <div className="mt-1 text-sm text-[var(--muted)]">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERTISE */}
      <section id="expertise" className="py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-6 text-2xl font-semibold text-[var(--accent)]">
            Technical Expertise
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: "Frontend",
                items: [
                  "HTML5 / CSS3",
                  "JavaScript / TypeScript",
                  "React / Next.js",
                  "Accessibility & UI Engineering",
                ],
              },
              {
                title: "Backend",
                items: [
                  "Node.js / Express",
                  "REST APIs",
                  "Auth & Sessions",
                  "AWS Elastic Beanstalk",
                ],
              },
              {
                title: "DevOps",
                items: [
                  "Free-Tier Optimization",
                  "Deployment Automation",
                  "Log Management & Monitoring",
                ],
              },
            ].map((col) => (
              <div
                key={col.title}
                className="rounded-xl bg-white/5 p-5 ring-1 ring-white/10"
              >
                <h3 className="mb-2 font-bold">{col.title}</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-white/75">
                  {col.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-6 text-2xl font-semibold text-[var(--accent)]">
            Projects
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((proj, i) => (
              <ProjectCard key={i} {...proj} />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-4 text-2xl font-semibold text-[var(--accent)]">
            About Me
          </h2>
          <p className="max-w-2xl text-sm md:text-base text-white/75">
            I build scalable, responsive web apps with React, Next.js, and
            TypeScript. My core strength is front-end/UI, and I’m expanding into
            backend architecture and AWS deployment workflows.
          </p>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-4 text-2xl font-semibold text-[var(--accent)]">
            Education
          </h2>
          <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-white/75">
            <li>
              Master of Science in Computer Science — Software Engineering (in
              progress) — Southern New Hampshire University (SNHU)
            </li>
            <li>
              B.S. in Computer Science — Belarusian State University of
              Informatics and Radioelectronics (2018–2022)
            </li>
          </ul>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-14">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h2 className="mb-4 text-2xl font-semibold text-[var(--accent)]">
            Contact
          </h2>
          <p className="text-sm md:text-base text-white/80">
            📧{" "}
            <a
              className="underline decoration-[color:var(--accent)]/60 underline-offset-4 hover:text-[var(--accent)]"
              href="mailto:denistsimafeyenka@gmail.com"
            >
              denistsimafeyenka@gmail.com
            </a>
          </p>
          <p className="mt-2 text-sm md:text-base text-white/80">
            🔗{" "}
            <a
              className="underline decoration-[color:var(--accent)]/60 underline-offset-4 hover:text-[var(--accent)]"
              href="https://github.com/hardlywave"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
