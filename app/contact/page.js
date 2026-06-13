import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact | Surat Fire Safety",
  description:
    "Partner with Surat Fire Safety for uncompromised safety implementation. Submit your project inquiry today.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Secure Your Next Development."
        subtitle="Partner with Surat Fire Safety for uncompromised safety implementation."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <h2 className="section-heading">Let&apos;s Start Your Project</h2>
              <p className="mt-4 text-gray-600">
                Fill out the inquiry form and our team will respond with a
                tailored consultation plan for your development.
              </p>

              <div className="mt-10 space-y-6">
                <ContactDetail
                  label="Email"
                  value="projects@agnix.in"
                  href="mailto:projects@agnix.in"
                />
                <ContactDetail
                  label="Headquarters"
                  value="Surat, Gujarat, India"
                />
              </div>
            </div>

            <div className="rounded-xl border border-gray-100 bg-white p-8 shadow-sm">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactDetail({ label, value, href }) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-wider text-agnix-primary">
        {label}
      </p>
      {href ? (
        <a
          href={href}
          className="mt-1 block text-lg text-agnix-dark hover:text-agnix-primary"
        >
          {value}
        </a>
      ) : (
        <p className="mt-1 text-lg text-agnix-dark">{value}</p>
      )}
    </div>
  );
}
