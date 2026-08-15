import { testimonials } from "@/lib/site";

export function TestimonialsSection() {
  return (
    <section className="section-pad bg-white">
      <div className="container-site">
        <div className="mb-8 max-w-2xl">
          <p className="eyebrow">Testimonials</p>
          <h2 className="heading-display mt-3 text-3xl sm:text-4xl">
            Real Feedback from Real Clients
          </h2>
        </div>

        <div className="mb-8 overflow-hidden rounded-full bg-surface-soft py-3">
          <div className="marquee-track gap-10 px-4 text-xs font-bold uppercase tracking-[0.2em] text-muted">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i}>100% Trusted Clients *</span>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {testimonials.map((item) => (
            <article key={item.client} className="card-soft">
              <div className="mb-3 flex items-center gap-2 text-brand">
                <span className="text-sm font-bold">5.0</span>
                <span aria-hidden>★★★★★</span>
              </div>
              <p className="text-sm leading-relaxed text-muted">{item.text}</p>
              <h3 className="mt-5 text-lg font-bold text-charcoal">{item.client}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
