import { stats } from "@/lib/site";

export function StatsSection() {
  return (
    <section className="on-dark bg-charcoal py-12">
      <div className="container-site grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-white/20 bg-white/10 p-6 text-center"
          >
            <p className="heading-display text-4xl sm:text-5xl">{stat.value}</p>
            <p className="text-soft mt-2 text-sm font-semibold uppercase tracking-[0.12em]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
