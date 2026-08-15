import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CtaSection } from "@/components/home/CtaSection";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Services",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Our Services" />

      <section className="section-pad">
        <div className="container-site">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">What We&apos;re Offering</p>
            <h2 className="heading-display mt-3 text-3xl sm:text-4xl">
              Delivering Complete Fire Safety Solutions
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <article key={service.title} className="card-soft">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">
                  {service.category}
                </p>
                <h3 className="mt-4 text-xl font-bold text-charcoal">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>
                <div className="mt-6 flex items-center justify-between">
                  <Link href="/contact/" className="text-sm font-bold text-brand">
                    View Details →
                  </Link>
                  <span className="text-sm font-bold text-charcoal/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
