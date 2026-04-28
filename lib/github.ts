import { Project } from "@/types/project";

const GITHUB_USERNAME = "hardlywave";

export const FEATURED_REPOS = [
  "valorant-portfolio",
  "TextPrintingAnimation",
  "Banking_Full_Stack_Project",
  "project_5_defense_in_depth",
  "portfolio-web",
];

const TECH_LABELS: Record<string, string> = {
  typescript: "TypeScript",
  javascript: "JavaScript",
  nextjs: "Next.js",
  "next-js": "Next.js",
  nodejs: "Node.js",
  "node-js": "Node.js",
  mongodb: "MongoDB",
  postgresql: "PostgreSQL",
  mysql: "MySQL",
  reactjs: "React",
  "react-js": "React",
  tailwindcss: "Tailwind CSS",
  tailwind: "Tailwind CSS",
  mui: "MUI",
  scss: "SCSS",
  express: "Express",
  aws: "AWS",
  docker: "Docker",
};

function formatTech(topic: string): string {
  return (
    TECH_LABELS[topic.toLowerCase()] ??
    topic.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
  );
}

function extractTitle(markdown: string): string {
  for (const line of markdown.split("\n")) {
    const t = line.trim();
    if (t.startsWith("# ")) {
      return t.replace(/^#\s+/, "").replace(/[*_`]/g, " ").trim();
    }
  }
  return "";
}

function repoNameToTitle(name: string): string {
  return name.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function getHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  topics: string[];
  language: string | null;
}

export async function fetchPortfolioRepos(): Promise<Project[]> {
  const headers = getHeaders();

  const projects = await Promise.all(
    FEATURED_REPOS.map(async (repoName): Promise<Project> => {
      let repo: GitHubRepo | null = null;
      let readmeContent = "";
      let title = "";

      try {
        const repoRes = await fetch(
          `https://api.github.com/repos/${GITHUB_USERNAME}/${repoName}`,
          { headers, next: { revalidate: 3600 } },
        );
        if (repoRes.ok) repo = await repoRes.json();
      } catch {
        // fall through to defaults
      }

      try {
        const readmeRes = await fetch(
          `https://api.github.com/repos/${GITHUB_USERNAME}/${repoName}/readme`,
          { headers, next: { revalidate: 3600 } },
        );
        if (readmeRes.ok) {
          const raw = await readmeRes.json();
          const content = Buffer.from(raw.content, "base64").toString("utf-8");
          title = extractTitle(content);
          readmeContent = content;
        }
      } catch {
        // no readme
      }

      const tech =
        repo && repo.topics.length > 0
          ? repo.topics.map(formatTech)
          : repo?.language
            ? [repo.language]
            : [];

      return {
        title:
          title ||
          (repo ? repoNameToTitle(repo.name) : repoNameToTitle(repoName)),
        description: repo?.description || "No description available.",
        tech,
        github: repo?.html_url,
        demo: repo?.homepage || undefined,
        repoName,
        imageUrl: `https://opengraph.githubassets.com/1/${GITHUB_USERNAME}/${repoName}`,
        readmeContent: readmeContent || undefined,
      };
    }),
  );

  return projects;
}
