import { Link } from "@tanstack/react-router";
import { CONTACT, SLOGAN } from "@/lib/site";
import { LatticeMark } from "./LatticeMark";
export function SiteFooter() {
  return (
    <footer className="site-footer relative">
      <div className="footer-network" aria-hidden="true" />
      <div className="wrap relative grid gap-10 py-16 md:grid-cols-[1.5fr_1fr_1fr_1.5fr]">
        <div>
          <Link to="/" className="flex items-center gap-3 font-display text-3xl font-extrabold">
            <LatticeMark size={38} />
            LATTICE
          </Link>
          <p className="mt-5 max-w-56 text-sm text-band-muted">{SLOGAN}</p>
        </div>
        <div>
          <h2 className="footer-heading">Expertise</h2>
          <Link to="/staffing-solutions">Staffing Solutions</Link>
          <Link to="/engineering-services">Engineering Services</Link>
        </div>
        <div>
          <h2 className="footer-heading">Company</h2>
          <Link to="/who-we-are">Who We Are</Link>
          <Link to="/opportunities">Opportunities</Link>
        </div>
        <div>
          <h2 className="footer-heading">Connect</h2>
          <Link to="/lets-connect">Let's Connect</Link>
          <a href={`mailto:${CONTACT.general}`}>{CONTACT.general}</a>
          <a href={`mailto:${CONTACT.careers}`}>{CONTACT.careers}</a>
        </div>
      </div>
      <div className="wrap relative flex flex-wrap justify-between gap-4 border-t border-band-border py-6 text-xs text-band-muted">
        <span>© Lattice LLC. All rights reserved.</span>
        <div className="flex gap-5">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-of-use">Terms of Use</Link>
        </div>
      </div>
    </footer>
  );
}
