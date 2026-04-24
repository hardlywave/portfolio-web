import { expertiseColumns } from "@/constants/data";

export default function ExpertiseSection() {
  return (
    <section id="expertise" className="py-14">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-6 text-2xl font-semibold text-[var(--accent)]">
          Technical Expertise
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {expertiseColumns.map((col) => (
            <div
              key={col.title}
              className="rounded-xl bg-white/5 p-5 ring-1 ring-white/10"
            >
              <h3 className="mb-2 font-bold">{col.title}</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-white/75">
                {col.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
