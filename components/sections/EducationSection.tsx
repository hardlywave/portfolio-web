export default function EducationSection() {
  return (
    <section id="education" className="py-14">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-6 text-2xl font-semibold text-[var(--accent)]">
          Education
        </h2>
        <div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-6 md:p-8">
          <ul className="space-y-4 text-base md:text-lg text-white/80 leading-relaxed">
            <li className="flex flex-col gap-1">
              <span className="font-semibold text-white/95">
                M.S. Computer Science — Software Engineering
              </span>
              <span>
                Southern New Hampshire University (SNHU) — in progress
              </span>
            </li>
            <li className="flex flex-col gap-1 pt-4 border-t border-white/10">
              <span className="font-semibold text-white/95">
                B.S. Computer Science
              </span>
              <span>
                Belarusian State University of Informatics and Radioelectronics
                — 2018–2022
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
