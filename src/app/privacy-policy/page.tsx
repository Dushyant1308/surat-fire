import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" />
      <section className="section-pad">
        <div className="container-site prose max-w-3xl space-y-4 text-sm leading-relaxed text-muted">
          <p>
            {site.name} respects your privacy. Any personal information shared through our website
            contact forms is used only to respond to your inquiries and provide requested services.
          </p>
          <p>
            We do not sell or rent personal data to third parties. Information may be shared with
            trusted partners only when required to deliver fire safety services you request.
          </p>
          <p>
            For privacy-related questions, contact us at {site.email}. Visit our Reg. Office at{" "}
            {site.registeredOffice} or our Godown at {site.godown}.
          </p>
        </div>
      </section>
    </>
  );
}
