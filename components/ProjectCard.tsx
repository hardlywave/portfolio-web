import { Project } from "@/types/project";

export default function ProjectCard({
  title,
  description,
  tech,
  github,
  demo,
}: Project) {
  return (
    <article
      className="
        group relative rounded-2xl border border-white/10 bg-white/5
        p-5 shadow-lg transition
        hover:border-accent/50 hover:shadow-accent/20 hover:shadow-[0_0_10px]
        duration-300 ease-in-out hover:scale-[1.02]
      "
    >
      <h3 className="text-lg md:text-xl font-semibold tracking-tight">
        {title}
      </h3>

      <p className="mt-2 text-sm text-white/70 leading-relaxed">
        {description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {tech.map((t, i) => (
          <span
            key={i}
            className="
              rounded-full border border-white/10 bg-white/5
              px-2.5 py-1 text-xs text-white/80
              ring-1 ring-inset ring-white/5
              group-hover:border-accent/40 group-hover:ring-accent/10
            "
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-5 flex gap-3">
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-2 rounded-lg border border-white/10
              bg-white/5 px-3 py-2 text-sm font-medium
              hover:border-accent/60 hover:bg-accent/10 hover:shadow-[0_0_10px] focus:outline-none
              focus-visible:ring-2 focus-visible:ring-accent/60
            "
            aria-label={`Open GitHub repo for ${title}`}
          >
            {/* simple GH mark */}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              className="opacity-80"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="M12 .5A12 12 0 0 0 0 12.7c0 5.4 3.4 10 8.2 11.6.6.1.8-.3.8-.6v-2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1.7 2 .7 2 1.9.4 3.9-.5 4.9-1.3-.2-.6-.3-1.2-.3-1.9-3.4.8-4.1-1.7-4.1-1.7-.6-1.5-1.5-1.9-1.5-1.9-1.2-.8.1-.8.1-.8 1.3.1 2 .9 2 .9 1 .1 1.6-1.5 1.6-1.5.9-1.7 2.4-1.2 3-.9.1-.7.4-1.2.7-1.5-2.7-.3-5.6-1.4-5.6-6.1 0-1.3.5-2.5 1.2-3.4-.1-.3-.5-1.6.1-3.4 0 0 1-.3 3.4 1.3a11.5 11.5 0 0 1 6.1 0C19.7.8 20.7 1 20.7 1c.6 1.8.2 3.1.1 3.4.8.9 1.2 2.1 1.2 3.4 0 4.7-2.9 5.8-5.6 6.1.4.3.7 1 .7 2v3c0 .3.2.7.8.6A12.2 12.2 0 0 0 24 12.7 12 12 0 0 0 12 .5Z"
              />
            </svg>
            GitHub
          </a>
        )}

        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-2 rounded-lg bg-accent/20
              px-3 py-2 text-sm font-semibold text-accent
              hover:shadow-[0_0_10px_var(--accent)]
              hover:bg-accent/30 focus:outline-none
              focus-visible:ring-2 focus-visible:ring-accent/60
            "
            aria-label={`Open live demo for ${title}`}
          >
            Live Demo
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              className="opacity-90"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3ZM5 5h5v2H7v10h10v-3h2v5H5V5Z"
              />
            </svg>
          </a>
        )}
      </div>

      {/* subtle highlight ring on hover */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/10 group-hover:ring-accent/40" />
    </article>
  );
}
