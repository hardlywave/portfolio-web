import { redirect } from "next/navigation";
import { fetchPortfolioRepos } from "@/lib/github";

export const revalidate = 3600;

export default async function ProjectsPage() {
  const projects = await fetchPortfolioRepos();
  const first = projects.find((p) => p.repoName);
  if (first?.repoName) redirect(`/projects/${first.repoName}`);

  return (
    <div style={{ color: "var(--fg-dim)", fontSize: 12, letterSpacing: "0.3em", padding: 24 }}>
      &gt; NO.PROJECTS.FOUND
    </div>
  );
}
