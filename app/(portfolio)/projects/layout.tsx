import { fetchPortfolioRepos } from "@/lib/github";
import ModuleTransition from "@/components/cyberpunk/ModuleTransition";
import ProjectsShell from "@/components/cyberpunk/modules/ProjectsShell";

export const revalidate = 3600;

export default async function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const projects = await fetchPortfolioRepos();
  return (
    <ModuleTransition>
      <ProjectsShell projects={projects}>{children}</ProjectsShell>
    </ModuleTransition>
  );
}
