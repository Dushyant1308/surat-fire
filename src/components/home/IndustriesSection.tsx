import { industries, site } from "@/lib/site";

export function IndustriesSection() {
  return (
    <section className="section-pad">
      <div className="container-site">
        <div className="mb-8 max-w-2xl">
          <p className="eyebrow">{site.name}</p>
          <h2 className="heading-display mt-3 text-3xl sm:text-4xl">
            Where Safety Meets Every Sector
          </h2>
          <p className="mt-3 text-muted">Industries We Serve!</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, index) => (
            <article
              key={industry}
              className="flex items-start justify-between gap-4 rounded-2xl border border-line bg-white p-5 transition hover:border-brand/40"
            >
              <div>
                <h3 className="font-bold text-charcoal">{industry}</h3>
                <p className="mt-2 text-sm text-muted">
                  Fire protection solutions ensuring complete safety and compliance.
                </p>
              </div>
              <span className="text-sm font-bold text-brand/70">
                {String(index + 1).padStart(2, "0")}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
