import { describe, expect, it } from "vitest";
import { NAV } from "@/lib/site";
describe("Direct primary navigation", () => {
  it("keeps both business divisions directly accessible", () => {
    expect(NAV.map((n) => n.to)).toContain("/staffing-solutions");
    expect(NAV.map((n) => n.to)).toContain("/engineering-services");
  });
  it("links company identity and candidate registration", () => {
    expect(NAV.map((n) => n.to)).toContain("/who-we-are");
    expect(NAV.map((n) => n.to)).toContain("/opportunities");
  });
});
