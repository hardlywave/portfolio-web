"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { Project } from "@/types/project";

const HUES = [190, 310, 270, 20, 150, 60, 120, 200, 300, 240];

function ProjectArt({ hue }: { hue: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    let raf: number;

    function resize() {
      const r = c!.getBoundingClientRect();
      c!.width  = r.width  * devicePixelRatio;
      c!.height = r.height * devicePixelRatio;
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);

    let t = 0;
    function draw() {
      t += 0.012;
      const W = c!.width, H = c!.height;
      ctx.fillStyle = "rgba(4,5,10,0.35)";
      ctx.fillRect(0, 0, W, H);
      const cx = W / 2, cy = H / 2;
      for (let ring = 0; ring < 5; ring++) {
        const r = (30 + ring * 22) * devicePixelRatio + Math.sin(t + ring) * 6;
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const a = (i / 60) * Math.PI * 2 + t * (ring % 2 ? -0.5 : 0.5);
          const rr = r + Math.sin(a * 6 + t * 2) * 4;
          const x = cx + Math.cos(a) * rr;
          const y = cy + Math.sin(a) * rr * 0.55;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `hsla(${hue + ring * 12}, 100%, 60%, ${0.35 + ring * 0.08})`;
        ctx.lineWidth = devicePixelRatio;
        ctx.stroke();
      }
      ctx.fillStyle = `hsla(${hue}, 100%, 70%, 0.15)`;
      const sy = ((t * 80) % (H / devicePixelRatio)) * devicePixelRatio;
      ctx.fillRect(0, sy, W, 2 * devicePixelRatio);
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [hue]);

  return <canvas ref={ref} style={{ width: "100%", height: "100%", display: "block" }} />;
}

type Props = { projects: Project[]; activeSlug: string };

export default function ProjectsModule({ projects, activeSlug }: Props) {
  const activeIdx = projects.findIndex((p) => p.repoName === activeSlug);
  const displayIdx = activeIdx >= 0 ? activeIdx : 0;
  const p = projects[displayIdx];

  if (!projects.length) {
    return (
      <div className="module-inner">
        <div className="mod-head">
          <div>
            <div className="mod-eyebrow">&gt; 03 // CASE.ARCHIVE</div>
            <div className="mod-title">
              <span className="gl" data-text="PROJECTS">PROJECTS</span>
            </div>
          </div>
        </div>
        <p style={{ color: "var(--fg-dim)", marginTop: 24 }}>
          Could not load projects.
        </p>
      </div>
    );
  }

  return (
    <div className="module-inner">
      <div className="mod-head">
        <div>
          <div className="mod-eyebrow">&gt; 03 // CASE.ARCHIVE</div>
          <div className="mod-title">
            <span className="gl" data-text="PROJECTS">PROJECTS</span>
          </div>
        </div>
        <div className="mod-meta">
          {String(displayIdx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </div>
      </div>

      <div className="projects-wrap">
        <div className="proj-list">
          {projects.map((pr, idx) => (
            <Link
              key={pr.repoName ?? pr.title}
              href={`/projects/${pr.repoName}`}
              className={`proj-tab${pr.repoName === activeSlug ? " active" : ""}`}
            >
              <span className="idx">{String(idx + 1).padStart(2, "0")}</span>
              <span>{pr.title}</span>
            </Link>
          ))}
        </div>

        {p && (
          <div className="proj-detail" key={p.repoName}>
            <div className="proj-info">
              <div className="sub">{p.tech.slice(0, 2).join(" · ") || "PROJECT"}</div>
              <div className="ttl">{p.title}</div>
              <p>{p.description}</p>
              <div className="stack">
                {p.tech.map((s) => <span className="chip" key={s}>{s}</span>)}
              </div>
              <div className="links">
                {p.repoName && (
                  <Link href={`/projects/${p.repoName}/detail`} className="btn primary">
                    DETAILS →
                  </Link>
                )}
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn">
                    GITHUB →
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn">
                    LIVE_DEMO
                  </a>
                )}
              </div>
            </div>
            <div className="proj-art">
              <ProjectArt hue={HUES[displayIdx % HUES.length]} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
