import Link from "next/link";
import { aboutHighlights } from "@/lib/site";

export function AboutSection() {
  return (
    <section className="section-pad bg-white">
      <div className="container-site grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="on-dark relative overflow-hidden rounded-[2rem] bg-[linear-gradient(160deg,#33383c,#1c1f22)] p-8 sm:p-10">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/40 blur-2xl" />
          <p className="text-soft relative text-xs font-bold uppercase tracking-[0.2em]">About Us</p>
          <h2 className="heading-display relative mt-4 text-3xl sm:text-4xl">
            Safety Transformation: The Key to Competitive Advantage.
          </h2>
          <p className="text-soft relative mt-5 max-w-md text-sm leading-relaxed">
            We design and install advanced fire protection systems with precision, compliance, and
            long-term reliability for every sector we serve.
          </p>
          <Link href="/about/" className="btn-primary relative mt-8">
            Learn More
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-1">
          {aboutHighlights.map((item) => (
            <article key={item.title} className="card-soft">
              <h3 className="text-lg font-bold text-charcoal">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              <Link href="/about/" className="mt-4 inline-flex text-sm font-bold text-brand">
                Learn More →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
