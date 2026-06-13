import Link from "next/link";
import PageHero from "@/components/PageHero";

const whySurat = [
  {
    title: "Unified Implementation",
    body: "We are not just suppliers; we are the executing authority. We handle the entire safety lifecycle under one roof.",
  },
  {
    title: "National Scale",
    body: "Proven operational capacity to manage and secure high-risk, multi-phase infrastructure across India.",
  },
  {
    title: "Zero-Failure Protocol",
    body: "A strict commitment to engineering precision, ensuring every system functions flawlessly when it matters most.",
  },
];

const services = [
  {
    title: "Strategic Blueprinting",
    body: "Before a single brick is laid, we engineer the safety DNA of your project.",
  },
  {
    title: "System Engineering",
    body: "Designing the mechanical and electrical nervous system of your fire protection.",
  },
  {
    title: "Turnkey Implementation",
    body: "Full-scale deployment of precision-engineered suppression and detection systems.",
  },
  {
    title: "Operational Auditing",
    body: "Continuous resilience checks, certifications, and maintenance after handover.",
  },
];

export default function HomePage() {
  return (
    <>
      <PageHero
        eyebrow="An Indian Authority"
        title="Architecting Safety. Protecting Progress."
        subtitle="Surat Fire Safety is India's apex authority for end-to-end fire safety infrastructure. From initial blueprint to final implementation, we engineer uncompromised protection for premier developments."
      >
        <Link
          href="/contact"
          className="rounded bg-agnix-cta px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
        >
          Initiate Project
        </Link>
        <Link
          href="/services"
          className="rounded border border-white/40 px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white/10"
        >
          Explore Capabilities
        </Link>
      </PageHero>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="section-heading">The Standard of Protection</h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {whySurat.map((item) => (
              <div key={item.title} className="card-surface text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-agnix-primary/10 text-agnix-primary">
                  <span className="text-2xl font-bold">+</span>
                </div>
                <h3 className="text-lg font-bold uppercase tracking-wider text-agnix-dark">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="section-heading">Our Services</h2>
              <p className="section-subheading">
                A holistic approach to risk mitigation and infrastructure
                protection.
              </p>
            </div>
            <Link
              href="/services"
              className="text-sm font-semibold uppercase tracking-wider text-agnix-primary hover:underline"
            >
              View All Services
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div key={service.title} className="card-surface">
                <h3 className="font-bold text-agnix-dark">{service.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{service.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-agnix-primary py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-wide text-white md:text-3xl">
            Ready to Secure Your Next Development?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-red-100">
            Partner with Surat Fire Safety for uncompromised safety implementation.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded bg-agnix-cta px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
          >
            Initiate Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
