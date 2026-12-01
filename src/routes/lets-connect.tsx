import { createFileRoute } from "@tanstack/react-router";
import { SubmissionForm } from "@/components/forms/SubmissionForm";
import { CONTACT } from "@/lib/site";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/lets-connect")({
  head: () =>
    pageHead(
      "Let's Connect",
      "Great partnerships begin here. Contact Lattice about staffing solutions, engineering services or business collaboration.",
    ),
  component: Connect,
});
function Connect() {
  return (
    <section className="py-16 md:py-24">
      <div className="wrap grid items-start gap-14 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="section-top">Let's Connect</p>
          <h1 className="display-xl mt-7">Great Partnerships Begin Here.</h1>
          <p className="mt-6 text-lg text-muted-foreground">Tell us what you're looking for.</p>
          <div className="mt-12 space-y-6 border-t border-border pt-7">
            <div>
              <h2 className="text-xs font-semibold">Business & General Inquiries</h2>
              <a className="mt-2 block break-all text-primary" href={`mailto:${CONTACT.general}`}>
                {CONTACT.general}
              </a>
            </div>
            <div>
              <h2 className="text-xs font-semibold">Career & Resume Inquiries</h2>
              <a className="mt-2 block break-all text-primary" href={`mailto:${CONTACT.careers}`}>
                {CONTACT.careers}
              </a>
            </div>
            <div>
              <h2 className="text-xs font-semibold">Location</h2>
              <p className="mt-2 text-sm text-muted-foreground">{CONTACT.location}</p>
            </div>
          </div>
        </div>
        <SubmissionForm kind="inquiry" />
      </div>
    </section>
  );
}
