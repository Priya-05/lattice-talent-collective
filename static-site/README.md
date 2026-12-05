# Lattice website: static redesign

Single-file site (`index.html`) plus `privacy.html`. Open `index.html` in a browser; keep both files together.

- `index.html`: Home, Talent Solutions, Industrial Solutions, Who We Are, Opportunities, Connect (hash-routed, images embedded)
- `privacy.html`: standalone Privacy Policy (effective December 4, 2026)
- `images/`: source images and `CREDITS.md`
- `worker/`: optional Cloudflare Worker (Resend) for automatic form email; not used by the site as is
- `PRIVACY-CHECKLIST.md`: internal privacy checklist (not complete)

Forms currently open the visitor's email app. The main app in this repo already has `/api/public/inquiry` and `/api/public/candidate` routes; wiring this design to them is the way to get real, stored submissions.
The privacy policy needs legal review before launch.
