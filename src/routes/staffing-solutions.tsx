import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero, Steps } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import {
  STAFFING_MODELS,
  IT_EXPERTISE,
  INDUSTRIAL_EXPERTISE,
  STAFFING_INDUSTRIES,
} from "@/lib/services";
import { pageHead } from "@/lib/seo";
import people from "@/assets/lattice-people.jpg.asset.json";
export const Route = createFileRoute("/staffing-solutions")({
  head: () =>
    pageHead(
      "Staffing Solutions",
      "Specialized recruitment. Flexible staffing. Lasting impact. IT, engineering and industrial recruitment.",
      people.url,
    ),
  component: Staffing,
});
function Staffing() {
  return (
    <>
      <PageHero
        eyebrow="Staffing Solutions"
        title="Talent That Drives Progress."
        text="Specialized recruitment. Flexible staffing. Lasting impact."
        image={{ url: people.url, alt: "Technology professionals collaborating at work" }}
        actions={
          <Button asChild size="lg">
            <Link to="/lets-connect">
              Find Talent
              <ArrowUpRight />
            </Link>
          </Button>
        }
      />
      <section className="py-16 md:py-20">
        <div className="wrap">
          <p className="section-top">Staffing Models</p>
          <div className="mt-10 grid gap-7 md:grid-cols-4">
            {STAFFING_MODELS.map((m, i) => (
              <div key={m.title} className="border-t border-border pt-6">
                <span className="text-xs text-teal">0{i + 1}</span>
                <h2 className="mt-5 text-xl font-semibold">{m.title}</h2>
                <p className="mt-4 text-sm text-muted-foreground">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-muted py-16 md:py-20">
        <div className="wrap">
          <p className="section-top">Areas of Expertise</p>
          <div className="mt-10 grid gap-12 md:grid-cols-2">
            {[
              ["Information Technology", IT_EXPERTISE],
              ["Engineering & Industrial", INDUSTRIAL_EXPERTISE],
            ].map(([title, items]) => (
              <div key={String(title)}>
                <h2 className="mb-7 text-3xl font-semibold">{title}</h2>
                <ul className="grid grid-cols-2 gap-x-6">
                  {Array.isArray(items) &&
                    items.map((s) => (
                      <li key={s} className="border-t border-border py-3 text-sm">
                        {s}
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-20">
        <div className="wrap">
          <h2 className="display-lg">Our Industry Focus</h2>
          <ul className="mt-9 grid gap-x-10 md:grid-cols-3">
            {STAFFING_INDUSTRIES.map((s) => (
              <li key={s} className="border-b border-border py-5 font-medium">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="border-t border-border py-16 md:py-20">
        <div className="wrap">
          <h2 className="display-lg mb-10">Our Approach</h2>
          <Steps
            items={["Understand", "Source", "Evaluate", "Deliver"].map((title) => ({
              title,
              text: "",
            }))}
          />
        </div>
      </section>
      <CtaBand
        title="Build Your Next Great Team."
        action={
          <Button asChild size="lg">
            <Link to="/lets-connect">
              Find Talent
              <ArrowUpRight />
            </Link>
          </Button>
        }
      />
    </>
  );
}
