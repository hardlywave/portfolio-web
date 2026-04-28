"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Project } from "@/types/project";

export default function ProjectsShell({
  projects,
  children,
}: {
  projects: Project[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isDetail = pathname.endsWith("/detail");

  // Detail page: pass through without sidebar wrapper
  if (isDetail) return <>{children}</>;

  const activeSlug = pathname.split("/")[2] ?? "";
  const displayIdx = Math.max(0, projects.findIndex((p) => p.repoName === activeSlug));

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
          {String(displayIdx + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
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

        {/* Right panel — updates on each slug change */}
        {children}
      </div>
    </div>
  );
}
