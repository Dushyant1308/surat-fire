import PageHero from "@/components/PageHero";

export const metadata = {
  title: "About Us | Surat Fire Safety",
  description:
    "Born in India, Surat Fire Safety bridges the gap between complex safety mandates and real-world execution.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="The Firm"
        title="The DNA of Protection."
        subtitle="Born in India, Surat Fire Safety was founded to bridge the critical gap between complex safety mandates and real-world execution."
      />

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-lg leading-relaxed text-gray-700">
            With nearly two decades of deep industry expertise, we operate at
            the intersection of heavy engineering and strict regulatory
            compliance. We do not view safety as a checklist; it is the
            fundamental foundation of every structure we touch.
          </p>
        </div>
      </section>

      <section className="bg-agnix-dark py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-executive uppercase">
                Built for the Builder.
              </h2>
              <p className="mt-6 leading-relaxed text-gray-300">
                Developers choose Surat Fire Safety because we eliminate friction. By
                providing single-point accountability, streamlined
                communication, and absolute technical precision, we ensure that
                your project&apos;s safety infrastructure is an asset, never a
                liability.
              </p>
            </div>
            <div
              className="h-72 rounded-lg bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80')",
              }}
            />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="section-heading">Why Choose Surat Fire Safety?</h2>
            <p className="section-subheading mx-auto">
              We are dedicated to protecting lives, property, and developments
              through top-quality fire safety solutions.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "High-Quality Systems",
                body: "All fire protection systems meet stringent safety certifications to guarantee reliability when it matters most.",
              },
              {
                title: "End-to-End Accountability",
                body: "Single-point responsibility from blueprinting through implementation, auditing, and renewal.",
              },
              {
                title: "Regulatory Expertise",
                body: "We navigate NBC compliance, municipal audits, and NOC clearances so our partners don't have to.",
              },
            ].map((item) => (
              <div key={item.title} className="card-surface">
                <h3 className="font-bold text-agnix-dark">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
