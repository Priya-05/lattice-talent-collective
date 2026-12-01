import { createFileRoute } from "@tanstack/react-router";
import { CONTACT } from "@/lib/site";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead(
      "Privacy Policy",
      "How Lattice handles business inquiries, candidate details and resumes. Draft for final review before launch.",
    ),
  component: Privacy,
});
function Privacy() {
  return (
    <section className="py-16 md:py-24">
      <div className="wrap max-w-3xl legal-copy">
        <p className="eyebrow">Draft · For final review before launch</p>
        <h1 className="display-xl mt-6">Privacy Policy</h1>
        <p className="mt-6">
          This draft describes the information collected through the Lattice LLC website. It
          requires final business and legal review before launch.
        </p>
        <h2>Information you provide</h2>
        <p>
          Business inquiries collect your name, company, business email, phone number, area of
          interest and message. Talent network submissions collect your name, email, phone number,
          current location, area of expertise and resume. Each form records your consent and the
          time of submission.
        </p>
        <h2>How information is used</h2>
        <p>
          Your information is used to review and respond to your inquiry or consider your
          professional experience for relevant opportunities. You may use the same candidate form to
          submit an updated resume.
        </p>
        <h2>Storage and protection</h2>
        <p>
          Submissions are stored privately in Lovable Cloud. Resumes are not publicly accessible.
          Visitors cannot view, edit or delete other submissions. A hashed submission identifier is
          used to limit spam.
        </p>
        <h2>Requests and questions</h2>
        <p>
          For questions about your information, or to request access, correction or deletion,
          contact{" "}
          <a className="text-primary underline" href={`mailto:${CONTACT.general}`}>
            {CONTACT.general}
          </a>
          . Career-related requests may also be sent to{" "}
          <a className="text-primary underline" href={`mailto:${CONTACT.careers}`}>
            {CONTACT.careers}
          </a>
          .
        </p>
        <h2>Items requiring final review</h2>
        <p>
          Lattice must confirm retention periods, authorized access, applicable privacy rights,
          service provider disclosures and any future analytics or cookies before launch. This draft
          does not set a retention period or promise a response timeframe.
        </p>
      </div>
    </section>
  );
}
