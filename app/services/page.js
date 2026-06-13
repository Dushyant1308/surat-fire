import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Services | Surat Fire Safety",
  description:
    "End-to-end safety ecosystems — strategic blueprinting, system engineering, turnkey implementation, and operational auditing.",
};

const services = [
  {
    title: "Strategic Blueprinting",
    body: "Before a single brick is laid, we engineer the safety DNA of your project, conducting rigorous risk modeling and pre-construction design.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "System Engineering",
    body: "Designing the mechanical and electrical nervous system of your fire protection, tailored to the specific architectural demands of the structure.",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Turnkey Implementation",
    body: "The heavy lifting. Full-scale deployment of precision-engineered water suppression, detection networks, and gas-based systems, managed entirely by the Surat Fire Safety team.",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Operational Auditing & Renewal",
    body: "Continuous system resilience checks, legal certifications, and maintenance to ensure your infrastructure remains a fortress long after the handover.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
  },
];

const sectors = [
  {
    title: "Commercial Hubs",
    body: "High-performance safety systems for IT parks, massive retail spaces, and corporate headquarters.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Industrial & Manufacturing",
    body: "Heavy-duty protection for high-risk chemical plants, textile factories, and national logistics centers.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "High-Rise Residential",
    body: "Large-scale safety grids for premium vertical developments and sprawling townships.",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Institutional",
    body: "Fail-safe environments for hospitals, educational campuses, and critical public infrastructure.",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80",
  },
];

const compliancePoints = [
  "Total alignment with the National Building Code (NBC) of India.",
  "Seamless navigation of local municipal fire audits and NOC clearances.",
  "Deployment of globally recognized, certified hardware.",
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="End-to-End Safety Ecosystems."
        subtitle="A holistic approach to risk mitigation and infrastructure protection."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.title}
                className="overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm"
              >
                <motionBarInnerService service={service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="section-heading">
              Securing India&apos;s High-Stakes Assets
            </h2>
            <p className="section-subheading mx-auto">
              Scalable safety infrastructure engineered for specific operational
              realities.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {sectors.map((sector) => (
              <div
                key={sector.title}
                className="group relative h-64 overflow-hidden rounded-lg"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${sector.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-agnix-dark/90 via-agnix-dark/50 to-transparent" />
                <div className="absolute bottom-0 p-6 text-white">
                  <h3 className="text-lg font-bold">{sector.title}</h3>
                  <p className="mt-2 text-sm text-gray-300">{sector.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-agnix-dark py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold tracking-executive uppercase">
              Navigating the Code
            </h2>
            <p className="mt-6 text-gray-300">
              Regulatory compliance should never delay a project. Surat Fire Safety bridges
              the gap between local municipal mandates and international safety
              benchmarks.
            </p>
          </div>

          <motionBarInnerCompliance points={compliancePoints} />
        </div>
      </section>
    </>
  );
}

function motionBarInnerService({ service }) {
  return (
    <>
      <motionBarInnerServiceImage service={service} />
      <div className="p-8">
        <h3 className="text-xl font-bold text-agnix-dark">{service.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-gray-600">
          {service.body}
        </p>
      </div>
    </>
  );
}

function motionBarInnerServiceImage({ service }) {
  return (
    <div
      className="h-48 bg-cover bg-center"
      style={{ backgroundImage: `url('${service.image}')` }}
    />
  );
}

function motionBarInnerCompliance({ points }) {
  return (
    <div className="mt-12 grid gap-12 lg:grid-cols-2">
      <div>
        <h3 className="text-xl font-bold uppercase tracking-wider">
          Uncompromising Standards
        </h3>
        <ul className="mt-6 space-y-4">
          {points.map((point) => (
            <li key={point} className="flex gap-3 text-gray-300">
              <span className="mt-1 text-agnix-primary">&#10003;</span>
              {point}
            </li>
          ))}
        </ul>
      </div>
      <p className="self-end text-gray-400">
        We speak the language of the regulators so our partners don&apos;t have
        to. Every Surat Fire Safety project is delivered as a benchmark for legal and
        physical security.
      </p>
    </div>
  );
}
