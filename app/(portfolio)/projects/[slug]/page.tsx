import { fetchPortfolioRepos } from "@/lib/github";
import ProjectPanel from "@/components/cyberpunk/modules/ProjectPanel";
import { notFound } from "next/navigation";

export const revalidate = 3600;

const HUES = [190, 310, 270, 20, 150, 60, 120, 200, 300, 240];

export async function generateStaticParams() {
  const projects = await fetchPortfolioRepos();
  return projects
    .filter((p) => p.repoName)
    .map((p) => ({ slug: p.repoName! }));
}

export default async function ProjectSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projects = await fetchPortfolioRepos();
  const idx = projects.findIndex((p) => p.repoName === slug);
  const project = projects[idx];

  if (!project) notFound();

  return <ProjectPanel project={project} hue={HUES[idx % HUES.length]} />;
}
