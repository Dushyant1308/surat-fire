import Link from "next/link";
import { site } from "@/lib/site";

export function CtaSection() {
  return (
    <section className="section-pad">
      <div className="on-dark container-site overflow-hidden rounded-[2rem] bg-[linear-gradient(120deg,#e23e44_0%,#c6282e_45%,#33383c_100%)] p-8 sm:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em]">Work With Us</p>
        <h2 className="heading-display mt-4 max-w-3xl text-3xl sm:text-4xl">
          Together, We Make Safety a Standard — Not an Option.
        </h2>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href="/contact/" className="btn-light rounded-full px-5 py-3 text-sm font-bold">
            Start A Project
          </Link>
          <a href={`tel:${site.ctaPhone.replace(/\s/g, "")}`} className="text-sm font-bold">
            Call Us: {site.ctaPhone}
          </a>
        </div>
        <p className="text-soft mt-6 text-sm">
          Trusted by 700+ of India&apos;s most popular companies
        </p>
      </div>
    </section>
  );
}
