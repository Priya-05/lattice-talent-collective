import { createFileRoute } from "@tanstack/react-router";
import { CONTACT } from "@/lib/site";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/terms-of-use")({
  head: () =>
    pageHead(
      "Terms of Use",
      "Terms for using the Lattice website. Draft for final business and legal review before launch.",
    ),
  component: Terms,
});
function Terms() {
  return (
    <section className="py-16 md:py-24">
      <div className="wrap max-w-3xl legal-copy">
        <p className="eyebrow">Draft · For final review before launch</p>
        <h1 className="display-xl mt-6">Terms of Use</h1>
        <p className="mt-6">
          These draft terms cover the Lattice LLC website and require final business and legal
          review before launch.
        </p>
        <h2>Website information</h2>
        <p>
          The website describes Lattice’s staffing solutions and engineering services. Engineering
          objectives are areas of focus, not guaranteed performance results. Detailed service
          capabilities are subject to final business approval.
        </p>
        <h2>Inquiries and candidate submissions</h2>
        <p>
          A business inquiry is a request to discuss your needs, not a service agreement. A
          candidate submission registers your interest and professional experience; it is not an
          offer or guarantee of employment.
        </p>
        <h2>Responsible use</h2>
        <p>
          Provide accurate information and upload only a resume you are entitled to share. Do not
          submit malicious files, spam, or information belonging to another person without
          permission.
        </p>
        <h2>Privacy</h2>
        <p>
          Read the Privacy Policy before submitting personal information. Contact{" "}
          <a className="text-primary underline" href={`mailto:${CONTACT.general}`}>
            {CONTACT.general}
          </a>{" "}
          with questions.
        </p>
        <h2>Items requiring final review</h2>
        <p>
          Lattice must approve final terms, intellectual property provisions, liability language,
          governing law, and any engagement-specific requirements before launch. This draft does not
          establish additional commercial terms.
        </p>
      </div>
    </section>
  );
}
