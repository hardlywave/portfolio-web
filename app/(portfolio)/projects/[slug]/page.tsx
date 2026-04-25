import { fetchPortfolioRepos } from "@/lib/github";
import ModuleTransition from "@/components/cyberpunk/ModuleTransition";
import ProjectsModule from "@/components/cyberpunk/modules/ProjectsModule";

export const revalidate = 3600;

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

  return (
    <ModuleTransition>
      <ProjectsModule projects={projects} activeSlug={slug} />
    </ModuleTransition>
  );
}
