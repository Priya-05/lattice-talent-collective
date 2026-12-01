import { createFileRoute } from "@tanstack/react-router";
import { LivingLattice } from "@/components/site/LivingLattice";
import { PageHero } from "@/components/site/PageHero";
import { pageHead } from "@/lib/seo";
import people from "@/assets/lattice-people.jpg.asset.json";
export const Route = createFileRoute("/who-we-are")({
  head: () =>
    pageHead(
      "Who We Are",
      "We believe meaningful connections create extraordinary possibilities. The identity, philosophy and purpose behind Lattice.",
    ),
  component: About,
});
function About() {
  return (
    <div className="relative">
      <LivingLattice />
      <div className="relative z-3">
        <PageHero
          eyebrow="Who We Are"
          title="Where Possibilities Meet Purpose."
          text="We believe meaningful connections create extraordinary possibilities."
        />
        <section className="py-16 md:py-20">
          <div className="wrap grid items-center gap-12 md:grid-cols-2">
            <div>
              <p className="section-top">What Lattice Stands For</p>
              <h2 className="display-lg mt-6">What Lattice Stands For</h2>
              <p className="mt-6 text-muted-foreground">
                A lattice draws its strength from its connections. Every connection contributes to
                something greater.
              </p>
              <p className="mt-5 text-muted-foreground">
                At Lattice, we embrace the same philosophy — bringing people, ideas and expertise
                together to create shared success.
              </p>
            </div>
            <img
              src={people.url}
              alt="People sharing ideas in a collaborative workplace"
              className="w-full"
              loading="lazy"
            />
          </div>
        </section>
        <section className="border-y border-border py-16 md:py-20">
          <div className="wrap grid gap-12 md:grid-cols-2">
            <div>
              <p className="eyebrow">Our Mission</p>
              <h2 className="mt-5 max-w-md text-3xl font-medium">
                Create meaningful connections that unlock potential and drive progress.
              </h2>
            </div>
            <div>
              <p className="eyebrow">Our Vision</p>
              <h2 className="mt-5 max-w-md text-3xl font-medium">
                A future where collaboration turns possibilities into lasting impact.
              </h2>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-20">
          <div className="wrap">
            <h2 className="display-lg">What Drives Us</h2>
            <div className="difference-grid mt-12">
              {["People", "Connection", "Collaboration", "Integrity"].map((s) => (
                <div key={s}>
                  <span className="difference-node" />
                  <h3>{s}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
