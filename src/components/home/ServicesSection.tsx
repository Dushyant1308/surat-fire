import Link from "next/link";
import { services } from "@/lib/site";

export function ServicesSection() {
  const featured = services.slice(0, 4);

  return (
    <section id="service-sec" className="section-pad">
      <div className="container-site">
        <div className="mb-10 max-w-2xl">
          <p className="eyebrow">Services We&apos;re Offering</p>
          <h2 className="heading-display mt-3 text-3xl sm:text-4xl">
            We Provide our Clients Best Fire Safety Solution
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((service, index) => (
            <article
              key={service.title}
              className="group card-soft transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_18px_40px_rgba(226,62,68,0.08)]"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-lg font-bold text-brand">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="text-xl font-bold text-charcoal">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>
              <Link
                href="/services/"
                className="mt-5 inline-flex text-sm font-bold text-brand transition group-hover:gap-2"
              >
                View Details →
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link href="/services/" className="btn-primary">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
