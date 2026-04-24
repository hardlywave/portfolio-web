import { fetchPortfolioRepos } from "@/lib/github";
import ProjectCard from "@/components/ui/ProjectCard";

export default async function ProjectsSection() {
  const projects = await fetchPortfolioRepos();

  return (
    <section id="projects" className="py-14">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-6 text-2xl font-semibold text-[var(--accent)]">
          Projects
        </h2>
        {projects.length === 0 ? (
          <p className="text-white/50">Could not load projects right now.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((proj) => (
              <ProjectCard key={proj.title} {...proj} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
