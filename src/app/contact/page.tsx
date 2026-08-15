import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
};

const serviceOptions = [
  "Fire Safety Design & Consultation",
  "Fire Safety Projects & Installation",
  "Fire Safety Services & Maintenance",
  "Training, Audit and Liasioning for NOC",
  "Fire Hydrant Systems",
  "Fire Alarm and Detection Systems",
  "Fire Suppression Systems",
];

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" />

      <section className="section-pad">
        <div className="container-site grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <p className="eyebrow">Work With Us</p>
            <h2 className="heading-display text-3xl">Contact Information</h2>
            <p className="text-sm leading-relaxed text-muted">
              Thank you for your interest in {site.name}. We&apos;re excited to hear from you and
              discuss how we can protect your spaces with reliable fire safety solutions.
            </p>

            <div className="grid gap-4 pt-2">
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="card-soft transition hover:border-brand/40"
              >
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
                  Call Us For Query
                </p>
                <p className="mt-2 text-lg font-bold text-charcoal">{site.phone}</p>
                <p className="mt-1 text-sm text-muted">{site.tollFree}</p>
              </a>
              <a
                href={`mailto:${site.email}`}
                className="card-soft transition hover:border-brand/40"
              >
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
                  Email Us Anytime
                </p>
                <p className="mt-2 text-lg font-bold text-charcoal">{site.email}</p>
              </a>
              <div className="card-soft">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
                  Reg. Office
                </p>
                <p className="mt-2 text-base font-semibold leading-relaxed text-charcoal">
                  {site.registeredOffice}
                </p>
              </div>
              <div className="card-soft">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
                  Godown
                </p>
                <p className="mt-2 text-base font-semibold leading-relaxed text-charcoal">
                  {site.godown}
                </p>
              </div>
            </div>
          </div>

          <form className="card-soft space-y-4" action="#" method="post">
            <h3 className="text-2xl font-bold text-charcoal">Send a Message</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                className="rounded-xl border border-line bg-surface-soft px-4 py-3 text-sm outline-none focus:border-brand"
                placeholder="First name"
                name="firstName"
                required
              />
              <input
                className="rounded-xl border border-line bg-surface-soft px-4 py-3 text-sm outline-none focus:border-brand"
                placeholder="Last name"
                name="lastName"
                required
              />
            </div>
            <input
              className="w-full rounded-xl border border-line bg-surface-soft px-4 py-3 text-sm outline-none focus:border-brand"
              placeholder="Email address"
              type="email"
              name="email"
              required
            />
            <input
              className="w-full rounded-xl border border-line bg-surface-soft px-4 py-3 text-sm outline-none focus:border-brand"
              placeholder="Phone number"
              type="tel"
              name="phone"
            />
            <select
              className="w-full rounded-xl border border-line bg-surface-soft px-4 py-3 text-sm outline-none focus:border-brand"
              name="service"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select Service
              </option>
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <textarea
              className="min-h-32 w-full rounded-xl border border-line bg-surface-soft px-4 py-3 text-sm outline-none focus:border-brand"
              placeholder="Tell us about your project"
              name="message"
              required
            />
            <button type="submit" className="btn-primary">
              Subscribe Now
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
