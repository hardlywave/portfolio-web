"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { Project } from "@/types/project";
import { moduleFontProps, type FontOverrides } from "@/constants/fonts";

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

/** `fonts` overrides the global font roles for this module only. */
export default function ProjectPanel({
  project,
  hue,
  fonts,
}: {
  project: Project;
  hue: number;
  fonts?: FontOverrides;
}) {
  return (
    <div {...moduleFontProps(fonts, "proj-detail")}>
      <div className="proj-info">
        <div className="sub">{project.tech.slice(0, 2).join(" · ") || "PROJECT"}</div>
        <div className="ttl">{project.title}</div>
        <p>{project.description}</p>
        <div className="stack">
          {project.tech.map((s) => <span className="chip" key={s}>{s}</span>)}
        </div>
        <div className="links">
          {project.repoName && (
            <Link href={`/projects/${project.repoName}/detail`} className="btn primary">
              DETAILS →
            </Link>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn">
              GITHUB →
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn">
              LIVE_DEMO
            </a>
          )}
        </div>
      </div>
      <div className="proj-art">
        <ProjectArt hue={hue} />
      </div>
    </div>
  );
}
