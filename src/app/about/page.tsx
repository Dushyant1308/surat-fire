import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
// import { StatsSection } from "@/components/home/StatsSection";
// import { TeamSection } from "@/components/home/TeamSection";
// import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { processSteps, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" />

      <section className="section-pad">
        <div className="container-site grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow">About Us</p>
            <h2 className="heading-display mt-3 text-3xl sm:text-4xl">
              Driving Innovation, Building Trust — The {site.name} Way
            </h2>
            <h3 className="mt-6 text-xl font-bold text-charcoal">On-Time Project Delivery</h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              At {site.name}, we specialize in delivering end-to-end engineering, installation, and
              safety solutions. With a focus on innovation, precision, and client satisfaction, we
              bring ideas to life through expert planning and reliable execution.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "Quality at Our Core",
                  text: "We ensure every project meets the highest engineering standards — combining technology, safety, and sustainability.",
                },
                {
                  title: "Seamless Project Execution",
                  text: "From design to installation, our team manages every stage with precision and transparency.",
                },
                {
                  title: "Simplifying Complex Systems",
                  text: "We transform complex engineering challenges into efficient, practical, and future-ready solutions.",
                },
              ].map((item) => (
                <article key={item.title} className="card-soft">
                  <h4 className="font-bold text-charcoal">{item.title}</h4>
                  <p className="mt-2 text-sm text-muted">{item.text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            {[
              {
                title: "Our Mission",
                text: "To educate, empower, and protect lives, properties, and the environment by delivering intelligent fire safety products, services, and consultancy—driven by quality, compliance, and expert guidance that upholds international fire codes and standards.",
              },
              {
                title: "Our Vision",
                text: "To become the most trusted and leading provider of comprehensive fire safety solutions by 2030, setting new benchmarks in safety, innovation, and reliability.",
              },
              {
                title: "Our Goal",
                text: "To ensure every project we undertake contributes to a safer world through continuous innovation, timely execution, and uncompromised commitment to safety excellence.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="on-dark rounded-[1.5rem] bg-[linear-gradient(145deg,#33383c,#1f2326)] p-6"
              >
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-soft mt-3 text-sm leading-relaxed">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-site">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">Work Process</p>
            <h2 className="heading-display mt-3 text-3xl sm:text-4xl">
              From Concept to Completion — We Deliver Precision at Every Step
            </h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {processSteps.map((step) => (
              <article key={step.step} className="card-soft">
                <span className="text-sm font-bold text-brand">{step.step}</span>
                <h3 className="mt-3 text-xl font-bold text-charcoal">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* <StatsSection /> */}
      {/* <TeamSection /> */}
      {/* <TestimonialsSection /> */}
    </>
  );
}
