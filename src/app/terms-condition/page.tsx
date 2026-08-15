import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Condition",
};

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms & Condition" />
      <section className="section-pad">
        <div className="container-site max-w-3xl space-y-4 text-sm leading-relaxed text-muted">
          <p>
            By using the {site.name} website, you agree to use the content for informational purposes
            related to our fire safety products and services.
          </p>
          <p>
            Project scope, pricing, and delivery timelines are confirmed only through formal
            quotations and agreements issued by {site.name}.
          </p>
          <p>
            For questions about these terms, contact {site.email} or call {site.phone}.
          </p>
        </div>
      </section>
    </>
  );
}
