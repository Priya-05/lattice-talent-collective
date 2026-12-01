import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { Button } from "@/components/ui/button";
import { ENGINEERING_CAPABILITIES, ENGINEERING_INDUSTRIES, RESULT_FOCUS } from "@/lib/services";
import { pageHead } from "@/lib/seo";
import engineering from "@/assets/lattice-engineering.jpg.asset.json";
export const Route = createFileRoute("/engineering-services")({
  head: () =>
    pageHead(
      "Engineering Services",
      "Practical expertise. Measurable improvement. Industrial engineering, manufacturing optimization and strategic consulting.",
      engineering.url,
    ),
  component: Engineering,
});
function Engineering() {
  return (
    <>
      <PageHero
        eyebrow="Engineering Services"
        title="Engineered for Performance."
        text="Practical expertise. Measurable improvement."
        image={{ url: engineering.url, alt: "Engineers reviewing advanced manufacturing robotics" }}
        actions={
          <Button asChild size="lg">
            <Link to="/lets-connect">
              Discuss Your Project
              <ArrowUpRight />
            </Link>
          </Button>
        }
      />
      <section className="py-16 md:py-20">
        <div className="wrap">
          <p className="section-top">Our Capabilities</p>
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {ENGINEERING_CAPABILITIES.map((s, i) => (
              <li key={s} className="flex items-center gap-5 border-t border-border py-6">
                <span className="text-xs text-teal">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="text-xl font-medium">{s}</h2>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-muted py-16 md:py-20">
        <div className="wrap">
          <h2 className="display-lg">Our Industry Focus</h2>
          <ul className="mt-9 grid gap-8 md:grid-cols-3">
            {ENGINEERING_INDUSTRIES.map((s) => (
              <li key={s} className="border-t border-border pt-6 text-lg font-medium">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="py-16 md:py-20">
        <div className="wrap">
          <h2 className="display-lg">Focused on Results</h2>
          <ul className="mt-10 grid gap-x-10 md:grid-cols-3">
            {RESULT_FOCUS.map((s) => (
              <li key={s} className="flex items-center gap-3 border-b border-border py-5">
                <span className="size-1.5 rounded-full bg-primary" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand
        title="Let's Move Your Business Forward."
        action={
          <Button asChild size="lg">
            <Link to="/lets-connect">
              Discuss Your Project
              <ArrowUpRight />
            </Link>
          </Button>
        }
      />
    </>
  );
}
