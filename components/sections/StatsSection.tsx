import { stats } from "@/constants/data";

export default function StatsSection() {
  return (
    <section className="border-t border-white/10 bg-white/[.03]">
      <div className="mx-auto grid max-w-6xl grid-cols-3 gap-6 px-4 py-10">
        {stats.map(({ value, label }) => (
          <div
            key={label}
            className="rounded-xl bg-white/5 p-5 text-center ring-1 ring-white/10"
          >
            <div className="text-3xl font-extrabold text-[var(--accent)]">
              {value}
            </div>
            <div className="mt-1 text-sm text-[var(--muted)]">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
