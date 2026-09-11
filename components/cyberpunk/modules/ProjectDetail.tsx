"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Project } from "@/types/project";
import { moduleFontProps, type FontOverrides } from "@/constants/fonts";

function AnimatedPlaceholder({ title }: { title: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    let raf: number;

    function resize() {
      const r = c!.getBoundingClientRect();
      c!.width = r.width * devicePixelRatio;
      c!.height = r.height * devicePixelRatio;
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);

    let t = 0;
    function draw() {
      t += 0.006;
      const W = c!.width,
        H = c!.height;
      ctx.fillStyle = "rgba(4,5,10,0.6)";
      ctx.fillRect(0, 0, W, H);
      const step = 40 * devicePixelRatio;
      ctx.strokeStyle = "rgba(0,240,255,0.07)";
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y < H; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      const cx = W / 2,
        cy = H / 2;
      for (let ring = 0; ring < 3; ring++) {
        const r =
          (50 + ring * 30) * devicePixelRatio + Math.sin(t + ring * 1.2) * 8;
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const a = (i / 80) * Math.PI * 2 + t * (ring % 2 ? -0.4 : 0.4);
          const rr = r + Math.sin(a * 4 + t) * 5;
          const x = cx + Math.cos(a) * rr;
          const y = cy + Math.sin(a) * rr * 0.5;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `hsla(${ring === 1 ? 310 : 190}, 100%, 60%, ${0.25 + ring * 0.1})`;
        ctx.lineWidth = devicePixelRatio;
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(0,240,255,0.06)";
      const sy = ((t * 60) % (H / devicePixelRatio)) * devicePixelRatio;
      ctx.fillRect(0, sy, W, 2 * devicePixelRatio);
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: "100%", display: "block" }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(9px, 1vw, 12px)",
            letterSpacing: "0.3em",
            color: "var(--neon-2)",
            textShadow: "0 0 12px var(--neon-2)",
            textAlign: "center",
            padding: "0 12px",
            opacity: 0.7,
          }}
        >
          {title.toUpperCase()}
        </div>
        <div
          style={{
            fontSize: 9,
            letterSpacing: "0.4em",
            color: "var(--fg-dim)",
          }}
        >
          NO.PREVIEW
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 8,
          left: 8,
          width: 14,
          height: 14,
          borderTop: "1px solid var(--neon-2)",
          borderLeft: "1px solid var(--neon-2)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 8,
          right: 8,
          width: 14,
          height: 14,
          borderBottom: "1px solid var(--neon-1)",
          borderRight: "1px solid var(--neon-1)",
        }}
      />
    </div>
  );
}

/** `fonts` overrides the global font roles for this module only. */
export default function ProjectDetail({
  project,
  fonts,
}: {
  project: Project;
  fonts?: FontOverrides;
}) {
  return (
    <div {...moduleFontProps(fonts, "module-inner")}>
      <Link
        href={`/projects/${project.repoName}`}
        className="btn"
        style={{ whiteSpace: "nowrap", alignSelf: "flex-start" }}
      >
        ← BACK
      </Link>
      <div className="mod-head">
        <div>
          <div className="mod-eyebrow">&gt; 03 // PROJECT.DETAIL</div>
          <div className="mod-title">
            <span className="gl" data-text={project.title.toUpperCase()}>
              {project.title.toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      <div className="detail-grid">
        {/* Left — animated visual + meta */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            minHeight: 0,
          }}
        >
          <div
            style={{
              position: "relative",
              border: "1px solid rgba(0,240,255,0.2)",
              overflow: "hidden",
              background: "#04050a",
              height: 180,
              flexShrink: 0,
            }}
          >
            <AnimatedPlaceholder title={project.title} />
          </div>

          {project.tech.length > 0 && (
            <div>
              <div
                style={{
                  fontSize: 9,
                  letterSpacing: "0.35em",
                  color: "var(--neon-1)",
                  marginBottom: 8,
                }}
              >
                TECH.STACK
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {project.tech.map((t) => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              marginTop: "auto",
            }}
          >
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{ textAlign: "center" }}
              >
                GITHUB →
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn primary"
                style={{ textAlign: "center" }}
              >
                LIVE_DEMO
              </a>
            )}
          </div>
        </div>

        {/* Right — README preview */}
        <div
          style={{
            border: "1px solid rgba(0,240,255,0.12)",
            background:
              "linear-gradient(180deg, rgba(0,240,255,0.02), transparent)",
            padding: "18px 20px",
            overflow: "auto",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 5,
              left: 14,
              fontSize: 9,
              letterSpacing: "0.3em",
              color: "var(--neon-1)",
              background: "var(--bg)",
              padding: "0 8px",
            }}
          >
            {"// README.MD"}
          </div>

          {project.readmeContent ? (
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => (
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.1em",
                      color: "var(--neon-2)",
                      marginBottom: 14,
                      marginTop: 4,
                      letterSpacing: "0.08em",
                      textShadow: "0 0 8px rgba(0,240,255,0.3)",
                    }}
                  >
                    {children}
                  </div>
                ),
                h2: ({ children }) => (
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.85em",
                      color: "var(--neon-1)",
                      marginBottom: 10,
                      marginTop: 20,
                      letterSpacing: "0.08em",
                      borderBottom: "1px solid rgba(255,43,214,0.2)",
                      paddingBottom: 6,
                    }}
                  >
                    {children}
                  </div>
                ),
                h3: ({ children }) => (
                  <div
                    style={{
                      fontSize: "0.8em",
                      color: "var(--neon-3)",
                      marginBottom: 8,
                      marginTop: 14,
                      letterSpacing: "0.06em",
                    }}
                  >
                    {children}
                  </div>
                ),
                p: ({ children }) => (
                  <p
                    style={{
                      fontSize: 12,
                      color: "var(--fg-dim)",
                      lineHeight: 1.75,
                      marginBottom: 10,
                    }}
                  >
                    {children}
                  </p>
                ),
                a: ({ children, href }) => (
                  <a
                    href={href ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "var(--neon-2)",
                      textDecoration: "underline",
                      textUnderlineOffset: 3,
                    }}
                  >
                    {children}
                  </a>
                ),
                code: ({ children }) => (
                  <code
                    style={{
                      background: "rgba(0,240,255,0.08)",
                      border: "1px solid rgba(0,240,255,0.18)",
                      padding: "1px 5px",
                      fontSize: 11,
                      color: "var(--neon-2)",
                      borderRadius: 2,
                    }}
                  >
                    {children}
                  </code>
                ),
                pre: ({ children }) => (
                  <pre
                    style={{
                      background: "rgba(0,240,255,0.04)",
                      border: "1px solid rgba(0,240,255,0.15)",
                      padding: "12px 14px",
                      fontSize: 11,
                      overflowX: "auto",
                      marginBottom: 12,
                      lineHeight: 1.6,
                    }}
                  >
                    {children}
                  </pre>
                ),
                ul: ({ children }) => (
                  <ul style={{ paddingLeft: 18, marginBottom: 10 }}>
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol style={{ paddingLeft: 18, marginBottom: 10 }}>
                    {children}
                  </ol>
                ),
                li: ({ children }) => (
                  <li
                    style={{
                      fontSize: 12,
                      color: "var(--fg-dim)",
                      lineHeight: 1.7,
                      marginBottom: 3,
                    }}
                  >
                    {children}
                  </li>
                ),
                hr: () => (
                  <hr
                    style={{
                      border: "none",
                      borderTop: "1px dashed rgba(0,240,255,0.2)",
                      margin: "16px 0",
                    }}
                  />
                ),
                strong: ({ children }) => (
                  <strong style={{ color: "var(--fg)", fontWeight: 600 }}>
                    {children}
                  </strong>
                ),
                em: ({ children }) => (
                  <em style={{ color: "var(--neon-3)", fontStyle: "italic" }}>
                    {children}
                  </em>
                ),
                blockquote: ({ children }) => (
                  <blockquote
                    style={{
                      borderLeft: "2px solid var(--neon-1)",
                      paddingLeft: 12,
                      marginLeft: 0,
                      marginBottom: 10,
                      opacity: 0.8,
                    }}
                  >
                    {children}
                  </blockquote>
                ),
                table: ({ children }) => (
                  <div style={{ overflowX: "auto", marginBottom: 12 }}>
                    <table
                      style={{
                        borderCollapse: "collapse",
                        fontSize: 11,
                        width: "100%",
                      }}
                    >
                      {children}
                    </table>
                  </div>
                ),
                th: ({ children }) => (
                  <th
                    style={{
                      padding: "6px 10px",
                      borderBottom: "1px solid rgba(0,240,255,0.3)",
                      color: "var(--neon-2)",
                      textAlign: "left",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                    }}
                  >
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td
                    style={{
                      padding: "5px 10px",
                      borderBottom: "1px solid rgba(255,255,255,0.05)",
                      color: "var(--fg-dim)",
                    }}
                  >
                    {children}
                  </td>
                ),
              }}
            >
              {project.readmeContent}
            </ReactMarkdown>
          ) : (
            <p
              style={{
                fontSize: 12,
                color: "var(--fg-dim)",
                letterSpacing: "0.2em",
              }}
            >
              &gt; NO.README.FOUND
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
