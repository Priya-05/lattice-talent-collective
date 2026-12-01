import { createFileRoute } from "@tanstack/react-router";
import { SubmissionForm } from "@/components/forms/SubmissionForm";
import { CONTACT } from "@/lib/site";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/opportunities")({
  head: () =>
    pageHead(
      "Opportunities",
      "Discover opportunities aligned with your ambitions. Join the Lattice talent network and securely submit your resume.",
    ),
  component: Opportunities,
});
function Opportunities() {
  return (
    <section className="py-16 md:py-24">
      <div className="wrap grid items-start gap-14 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="section-top">Opportunities</p>
          <h1 className="display-xl mt-7">
            Your Potential.
            <br />
            Your Possibilities.
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            Discover opportunities aligned with your ambitions.
          </p>
          <div className="mt-12 border-t border-border pt-6">
            <h2 className="text-sm font-semibold">Career Inquiries</h2>
            <a className="mt-3 block break-all text-primary" href={`mailto:${CONTACT.careers}`}>
              {CONTACT.careers}
            </a>
          </div>
        </div>
        <div>
          <h2 className="mb-9 text-2xl font-semibold">Join Our Talent Network</h2>
          <SubmissionForm kind="candidate" />
        </div>
      </div>
    </section>
  );
}
