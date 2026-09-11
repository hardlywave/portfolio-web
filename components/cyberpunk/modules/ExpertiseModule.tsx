import { moduleFontProps, type FontOverrides } from "@/constants/fonts";

const EXPERTISE = [
  {
    num: "001",
    title: "Frontend",
    body: "HTML5/CSS3, TypeScript, React, Next.js, and Tailwind CSS. Focus on accessible, responsive, component-driven UIs that scale.",
    tags: ["React", "Next.js", "TypeScript", "A11y"],
    level: 5,
  },
  {
    num: "002",
    title: "UI Engineering",
    body: "Design system implementation, animation, micro-interactions, and performance. Interfaces that feel precise and alive.",
    tags: ["Tailwind", "CSS", "Framer", "Perf"],
    level: 4,
  },
  {
    num: "003",
    title: "Backend",
    body: "Node.js, Express, REST APIs, authentication flows, and session management. Full request lifecycle ownership.",
    tags: ["Node.js", "Express", "REST", "Auth"],
    level: 4,
  },
  {
    num: "004",
    title: "Cloud & AWS",
    body: "AWS Elastic Beanstalk deployments, environment config, and free-tier optimization for production-grade workloads.",
    tags: ["AWS", "EB", "EC2", "S3"],
    level: 2,
  },
  {
    num: "005",
    title: "DevOps",
    body: "Deployment automation, log management, monitoring pipelines, and CI/CD. Keeping systems observable and reliable.",
    tags: ["CI/CD", "Docker", "Logs", "Git"],
    level: 3,
  },
  {
    num: "006",
    title: "Tooling",
    body: "TypeScript strict mode, ESLint, Prettier, Git workflows, and DX tooling. Clean repo, clean team, clean output.",
    tags: ["TS", "ESLint", "Prettier", "GitHub"],
    level: 4,
  },
];

/** `fonts` overrides the global font roles for this module only. */
export default function ExpertiseModule({ fonts }: { fonts?: FontOverrides }) {
  return (
    <div {...moduleFontProps(fonts, "module-inner")}>
      <div className="mod-head">
        <div>
          <div className="mod-eyebrow">&gt; 02 // CAPABILITY.MATRIX</div>
          <div className="mod-title">
            <span className="gl" data-text="EXPERTISE">
              EXPERTISE
            </span>
          </div>
        </div>
        <div className="mod-meta">06 DOMAINS · ALL SYSTEMS ONLINE</div>
      </div>
      <div className="expertise-grid">
        {EXPERTISE.map((e) => (
          <div className="expert-card" key={e.num}>
            <div className="num">{e.num}</div>
            <h3>{e.title}</h3>
            <p>{e.body}</p>
            <div className="tags">
              {e.tags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <div className="level">
              {[0, 1, 2, 3, 4].map((i) => (
                <i key={i} className={i < e.level ? "on" : ""} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
