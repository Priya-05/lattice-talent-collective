# Lattice forms: send email automatically (Cloudflare Worker + Resend)

Your mail stays on Microsoft 365. Do NOT enable Cloudflare Email Routing.

1. resend.com: create a free account, add domain  send.latticeconnections.com  (a subdomain), and add the DNS
   records it shows in Cloudflare DNS. They are on the "send" subdomain, so your Microsoft records are untouched.
2. Resend > API Keys > create a key (sending access).
3. Cloudflare: Workers & Pages > Create > Hello World > name it lattice-forms > Deploy > Edit code > paste
   lattice-forms-worker.js > Deploy.
4. Worker > Settings > Variables and Secrets > add secret RESEND_API_KEY = your key.
5. Copy the Worker URL and set window.FORM_ENDPOINT in index.html to it.
