// Lattice forms -> email. Cloudflare Worker that sends through Resend (https://resend.com).
// Receives the website form (multipart/form-data) and emails it to Lattice, with the
// visitor's address as Reply-To. Resume files are attached.
// Secret needed: RESEND_API_KEY   (Worker > Settings > Variables and Secrets)

const ORIGINS = ["https://latticeconnections.com", "https://www.latticeconnections.com"];
const TO = { inquiry: "info@latticeconnections.com", resume: "careers@latticeconnections.com" };
const FROM = "Lattice Website <forms@send.latticeconnections.com>"; // must be on the domain you verify in Resend
const INQUIRY_SUBJECTS = ["Talent Solutions", "Industrial Solutions", "Business Collaboration", "General Inquiry"];
const MAX_FILE = 5 * 1024 * 1024;

const clean = (s, n = 200) => String(s || "").replace(/[\r\n]+/g, " ").trim().slice(0, n);
const b64 = (bytes) => { let s = "", c = 0x8000; for (let i = 0; i < bytes.length; i += c) s += String.fromCharCode(...bytes.subarray(i, i + c)); return btoa(s); };

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const cors = { "Access-Control-Allow-Origin": ORIGINS.includes(origin) ? origin : ORIGINS[0], "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" };
    const out = (status, text) => new Response(text, { status, headers: cors });
    if (req.method === "OPTIONS") return out(204, "");
    if (req.method !== "POST") return out(405, "Method not allowed");
    if (!ORIGINS.includes(origin)) return out(403, "Forbidden");

    let fd; try { fd = await req.formData(); } catch { return out(400, "Bad request"); }
    if (fd.get("hp_field")) return out(200, "ok"); // bot: pretend success

    const kind = fd.get("kind") === "resume" ? "resume" : "inquiry";
    const name = clean(fd.get("name"), 100), email = clean(fd.get("email"), 150);
    const body = String(fd.get("body") || "").slice(0, 5000);
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !body) return out(400, "Missing fields");

    let subject = clean(fd.get("subject"), 120);
    if (kind === "inquiry" && !INQUIRY_SUBJECTS.includes(subject)) subject = "Website inquiry";
    if (kind === "resume" && !subject.startsWith("Resume submission")) subject = "Resume submission";

    let file = null;
    if (kind === "resume") {
      const f = fd.get("resume");
      if (!f || typeof f === "string" || f.size === 0 || f.size > MAX_FILE || !/\.(pdf|docx)$/i.test(f.name)) return out(400, "Invalid resume file");
      file = { name: clean(f.name, 100).replace(/[^\w.\- ]/g, "_"), data: b64(new Uint8Array(await f.arrayBuffer())), type: /\.pdf$/i.test(f.name) ? "application/pdf" : "application/vnd.openxmlformats-officedocument.wordprocessingml.document" };
    }

    const payload = { from: FROM, to: [TO[kind]], reply_to: `${name.replace(/[<>",]/g, "")} <${email}>`, subject, text: body };
    if (file) payload.attachments = [{ filename: file.name, content: file.data }];
    try {
      const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!r.ok) return out(502, "Send failed");
    } catch (e) { return out(502, "Send failed"); }
    return out(200, "ok");
  },
};
