import { Project } from "@/types/project";

const GITHUB_USERNAME = "hardlywave";
const SINCE_YEAR = 2023;
const MAX_REPOS = 12;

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
      return t.replace(/^#\s+/, "").replace(/[*_`]/g, "").trim();
    }
  }
  return "";
}

function extractDescription(markdown: string): string {
  for (const line of markdown.split("\n")) {
    const t = line.trim();
    if (!t) continue;
    if (t.startsWith("#")) continue;
    if (t.startsWith("[![") || t.startsWith("![")) continue;
    if (t.startsWith("<") || t.startsWith("```") || t.startsWith("---")) continue;
    if (t.startsWith("|")) continue;

    const clean = t
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`]/g, "")
      .trim();

    if (clean.length < 15) continue;

    if (clean.length > 160) {
      return clean.substring(0, 160).replace(/\s\S*$/, "") + "…";
    }
    return clean;
  }
  return "";
}

interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  topics: string[];
  language: string | null;
  created_at: string;
  fork: boolean;
}

interface GitHubReadme {
  content: string;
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

export async function fetchPortfolioRepos(): Promise<Project[]> {
  const headers = getHeaders();

  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=100&type=owner`,
      { headers, next: { revalidate: 3600 } }
    );
    if (!res.ok) throw new Error(`GitHub repos API ${res.status}`);

    const repos: GitHubRepo[] = await res.json();
    const cutoff = new Date(`${SINCE_YEAR}-01-01`).getTime();

    const filtered = repos
      .filter((r) => !r.fork && new Date(r.created_at).getTime() >= cutoff)
      .slice(0, MAX_REPOS);

    const projects = await Promise.all(
      filtered.map(async (repo): Promise<Project> => {
        let title = "";
        let description = repo.description ?? "";

        try {
          const readmeRes = await fetch(
            `https://api.github.com/repos/${GITHUB_USERNAME}/${repo.name}/readme`,
            { headers, next: { revalidate: 3600 } }
          );
          if (readmeRes.ok) {
            const readme: GitHubReadme = await readmeRes.json();
            const content = Buffer.from(readme.content, "base64").toString("utf-8");
            title = extractTitle(content);
            const extracted = extractDescription(content);
            if (extracted) description = extracted;
          }
        } catch {
          // fall back to repo name + description
        }

        const tech =
          repo.topics.length > 0
            ? repo.topics.map(formatTech)
            : repo.language
              ? [repo.language]
              : [];

        return {
          title:
            title ||
            repo.name
              .replace(/[-_]/g, " ")
              .replace(/\b\w/g, (c) => c.toUpperCase()),
          description: description || "No description available.",
          tech,
          github: repo.html_url,
          demo: repo.homepage || undefined,
        };
      })
    );

    return projects;
  } catch (err) {
    console.error("Failed to fetch GitHub repos:", err);
    return [];
  }
}
