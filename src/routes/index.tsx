import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LivingLattice, highlightLattice } from "@/components/site/LivingLattice";
import { pageHead } from "@/lib/seo";
import people from "@/assets/lattice-people.jpg.asset.json";
import engineering from "@/assets/lattice-engineering.jpg.asset.json";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Where Possibilities Meet Purpose",
      "Connecting talent. Delivering solutions. Specialized staffing and engineering services from Lattice LLC.",
    ),
  component: Home,
});
const differences = [
  ["Industry Intelligence", "Real-world industry knowledge."],
  ["Strategic Alliances", "Established relationships. Complementary expertise."],
  ["Precision in Delivery", "Solutions aligned with your objectives."],
  ["Client Commitment", "Accountability beyond the engagement."],
];
function Home() {
  return (
    <div className="relative">
      <LivingLattice />
      <section className="home-hero">
        <div className="wrap hero-copy">
          <p className="eyebrow mb-7">Lattice</p>
          <h1 className="display-xl">
            Where Possibilities
            <br />
            Meet <span className="text-light-teal">Purpose.</span>
          </h1>
          <p className="mt-7 text-lg text-band-muted">Connecting talent. Delivering solutions.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 px-6">
              <Link to="/lets-connect">
                Partner With Us
                <ArrowUpRight />
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="lg"
              className="h-12 border border-band-border px-6 text-band-foreground hover:bg-band-border hover:text-band-foreground"
            >
              <Link to="/opportunities">
                Explore Opportunities
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <a
            href="#solutions"
            aria-label="Scroll to our solutions"
            className="mt-14 inline-flex items-center gap-3 text-xs text-band-muted"
          >
            <ArrowDown className="size-4" />
            Our Solutions
          </a>
        </div>
      </section>
      <section id="solutions" className="home-section py-16 md:py-24">
        <div className="wrap">
          <h2 className="display-lg mt-5">Our Solutions</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <article
              className="solution"
              onMouseEnter={() => highlightLattice("staffing")}
              onMouseLeave={() => highlightLattice(null)}
              onFocus={() => highlightLattice("staffing")}
              onBlur={() => highlightLattice(null)}
            >
              <Link to="/staffing-solutions" aria-label="Explore staffing solutions">
                <img
                  src={people.url}
                  alt="Technology professionals collaborating on a project"
                  className="solution-image"
                  loading="lazy"
                />
              </Link>
              <div className="flex items-start justify-between gap-4 pt-7">
                <div>
                  <h3>Staffing Solutions</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Specialized talent. Lasting impact.
                  </p>
                </div>
                <span className="text-xs text-teal">01</span>
              </div>
              <ul className="solution-list">
                <li>Information Technology</li>
                <li>Engineering</li>
                <li>Industrial Recruitment</li>
              </ul>
              <Button asChild variant="link" className="mt-6 h-auto p-0 text-sm">
                <Link to="/staffing-solutions">
                  Explore Solutions
                  <ArrowUpRight />
                </Link>
              </Button>
            </article>
            <article
              className="solution"
              onMouseEnter={() => highlightLattice("engineering")}
              onMouseLeave={() => highlightLattice(null)}
              onFocus={() => highlightLattice("engineering")}
              onBlur={() => highlightLattice(null)}
            >
              <Link to="/engineering-services" aria-label="Explore engineering services">
                <img
                  src={engineering.url}
                  alt="Engineers inspecting an advanced automotive production line"
                  className="solution-image"
                  loading="lazy"
                />
              </Link>
              <div className="flex items-start justify-between gap-4 pt-7">
                <div>
                  <h3>Engineering Services</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Technical expertise. Operational excellence.
                  </p>
                </div>
                <span className="text-xs text-teal">02</span>
              </div>
              <ul className="solution-list">
                <li>Industrial Engineering</li>
                <li>Process Optimization</li>
                <li>Strategic Consulting</li>
              </ul>
              <Button asChild variant="link" className="mt-6 h-auto p-0 text-sm">
                <Link to="/engineering-services">
                  Explore Services
                  <ArrowUpRight />
                </Link>
              </Button>
            </article>
          </div>
        </div>
      </section>
      <section className="home-section border-y border-border py-16 md:py-24">
        <div className="wrap">
          <p className="section-top">The Lattice Difference</p>
          <h2 className="display-lg mt-5">
            Built on Expertise.
            <br />
            Driven by Purpose.
          </h2>
          <div className="difference-grid mt-14">
            {differences.map(([title, text]) => (
              <div key={title}>
                <span className="difference-node" />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="home-section py-16 md:py-24">
        <div className="wrap grid gap-12 md:grid-cols-2">
          <div className="md:border-r md:border-border md:pr-12">
            <p className="eyebrow">For Businesses</p>
            <h2 className="display-lg mt-5">Build What's Next.</h2>
            <p className="mt-4 text-muted-foreground">Specialized talent. Strategic expertise.</p>
            <Button asChild size="lg" className="mt-7 h-12">
              <Link to="/lets-connect">
                Partner With Us
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <div className="md:pl-6">
            <p className="eyebrow">For Professionals</p>
            <h2 className="display-lg mt-5">Discover Your Potential.</h2>
            <p className="mt-4 text-muted-foreground">New opportunities. Meaningful careers.</p>
            <Button asChild variant="outline" size="lg" className="mt-7 h-12">
              <Link to="/opportunities">
                Explore Opportunities
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
