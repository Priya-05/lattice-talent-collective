import { describe, expect, it } from "vitest";
import { CONTACT, NAV } from "./site";
import { inquirySchema, candidateSchema, validateResumeMeta } from "./contact";
import { validateResumeContents } from "./resume.server";
import { zipSync, strToU8 } from "fflate";
const base = {
  full_name: "Ana Ruiz",
  email: "ana@example.com",
  phone: "+1 615 555 0100",
  privacy_consent: true,
};
describe("Approved Lattice submission rules", () => {
  it("routes business contact to the approved inbox", () =>
    expect(CONTACT.general).toBe("info@latticeconnections.com"));
  it("routes career contact to the approved inbox", () =>
    expect(CONTACT.careers).toBe("careers@latticeconnections.com"));
  it("requires business privacy consent", () =>
    expect(
      inquirySchema.safeParse({
        ...base,
        company: "Acme",
        interest: "Staffing Solutions",
        message: "We need engineers.",
        privacy_consent: false,
      }).success,
    ).toBe(false));
  it("requires candidate privacy consent", () =>
    expect(
      candidateSchema.safeParse({
        ...base,
        location: "Tennessee",
        expertise: "Information Technology",
        privacy_consent: false,
      }).success,
    ).toBe(false));
  it("accepts the four approved business interests", () => {
    for (const interest of [
      "Staffing Solutions",
      "Engineering Services",
      "Business Collaboration",
      "General Inquiry",
    ])
      expect(
        inquirySchema.safeParse({
          ...base,
          company: "Acme",
          interest,
          message: "Let us discuss a project.",
        }).success,
      ).toBe(true);
  });
  it("rejects invalid email input", () =>
    expect(
      candidateSchema.safeParse({
        ...base,
        email: "not-an-email",
        location: "Tennessee",
        expertise: "Information Technology",
      }).success,
    ).toBe(false));
  it("only allows PDF and DOCX resume extensions", () => {
    expect(validateResumeMeta("resume.pdf", 100)).toBeNull();
    expect(validateResumeMeta("resume.docx", 100)).toBeNull();
    expect(validateResumeMeta("resume.exe", 100)).not.toBeNull();
  });
  it("rejects disguised non-PDF content", () =>
    expect(() =>
      validateResumeContents("resume.pdf", new TextEncoder().encode("not a pdf")),
    ).toThrow());
  it("requires actual DOCX document structure", () => {
    expect(() =>
      validateResumeContents("resume.docx", zipSync({ "fake.txt": strToU8("fake") })),
    ).toThrow();
    expect(
      validateResumeContents(
        "resume.docx",
        zipSync({
          "[Content_Types].xml": strToU8("<Types/>"),
          "word/document.xml": strToU8("<document/>"),
        }),
      ),
    ).toBe("application/vnd.openxmlformats-officedocument.wordprocessingml.document");
  });
  it("does not add a separate home nav item", () =>
    expect(NAV.some((n) => String(n.to) === "/")).toBe(false));
});
