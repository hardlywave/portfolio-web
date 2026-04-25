import { notFound } from "next/navigation";
import { fetchPortfolioRepos } from "@/lib/github";
import ModuleTransition from "@/components/cyberpunk/ModuleTransition";
import ProjectDetail from "@/components/cyberpunk/modules/ProjectDetail";

export const revalidate = 3600;

export async function generateStaticParams() {
  const projects = await fetchPortfolioRepos();
  return projects
    .filter((p) => p.repoName)
    .map((p) => ({ slug: p.repoName! }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projects = await fetchPortfolioRepos();
  const project = projects.find((p) => p.repoName === slug);

  if (!project) notFound();

  return (
    <ModuleTransition>
      <ProjectDetail project={project} />
    </ModuleTransition>
  );
}
