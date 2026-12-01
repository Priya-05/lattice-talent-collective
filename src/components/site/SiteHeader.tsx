import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV } from "@/lib/site";
import { LatticeMark } from "./LatticeMark";
export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Link
          to="/"
          aria-label="Lattice home"
          className="flex shrink-0 items-center gap-2.5 font-display text-2xl font-extrabold"
        >
          <LatticeMark size={34} />
          LATTICE<span className="self-start pt-1 text-[9px] font-normal">LLC</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="nav-link"
              activeProps={{ className: "nav-active" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Button asChild size="lg">
          <Link to="/lets-connect">
            Let's Connect
            <ArrowUpRight />
          </Link>
        </Button>
      </div>
      <nav aria-label="Main tabs" className="mobile-tabs lg:hidden">
        {NAV.map((n) => (
          <Link key={n.to} to={n.to} activeProps={{ className: "nav-active" }}>
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
