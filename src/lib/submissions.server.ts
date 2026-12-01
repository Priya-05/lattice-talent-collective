import { candidateSchema, inquirySchema, MAX_RESUME_BYTES } from "./contact";
import { validateResumeContents } from "./resume.server";
export async function handleSubmission(request: Request, kind: "inquiry" | "candidate") {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin)
    return Response.json({ error: "Please submit using the website form." }, { status: 403 });
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_RESUME_BYTES + 100000)
    return Response.json({ error: "Your file is too large." }, { status: 413 });
  try {
    // Read with a hard cap, including chunked uploads.
    const reader = request.body?.getReader();
    if (!reader) return Response.json({ error: "Please complete the form." }, { status: 400 });
    const chunks: Uint8Array[] = [];
    let total = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      total += value.length;
      if (total > MAX_RESUME_BYTES + 100000) {
        await reader.cancel();
        return Response.json({ error: "Your file is too large." }, { status: 413 });
      }
      chunks.push(value);
    }
    const body = new Uint8Array(total);
    let offset = 0;
    for (const c of chunks) {
      body.set(c, offset);
      offset += c.length;
    }
    const form = await new Response(body, {
      headers: { "content-type": request.headers.get("content-type") ?? "" },
    }).formData();
    if (
      form.get("website") ||
      Date.now() - Number(form.get("started_at")) < 2000 ||
      !Number.isFinite(Number(form.get("started_at")))
    )
      return Response.json({ error: "Please wait a moment and try again." }, { status: 400 });
    const raw = Object.fromEntries(form.entries());
    const input = { ...raw, privacy_consent: form.get("privacy_consent") === "true" };
    const parsed = (kind === "inquiry" ? inquirySchema : candidateSchema).safeParse(input);
    if (!parsed.success)
      return Response.json(
        { error: parsed.error.issues[0]?.message ?? "Please check the form." },
        { status: 400 },
      );
    const identity = request.headers.get("cf-connecting-ip") ?? parsed.data.email.toLowerCase();
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(identity));
    const key = `${kind}:${Array.from(new Uint8Array(digest))
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")}`;
    // Public write-only endpoint: origin, input, payload, honeypot and rate checks precede privileged writes.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const limit = await supabaseAdmin.rpc("consume_form_limit", { limit_key: key });
    if (limit.error) throw new Error("Could not validate the submission. Please try again.");
    if (!limit.data)
      return Response.json(
        { error: "Too many submissions. Please try again in an hour." },
        { status: 429 },
      );
    const id = crypto.randomUUID();
    if (kind === "inquiry") {
      const data = inquirySchema.parse(input);
      const result = await supabaseAdmin.from("contact_submissions").insert({ id, ...data });
      if (result.error) throw new Error("Your inquiry could not be saved. Please try again.");
    } else {
      const data = candidateSchema.parse(input);
      const file = form.get("resume");
      if (!(file instanceof File)) throw new Error("Please choose your resume.");
      const bytes = new Uint8Array(await file.arrayBuffer());
      const contentType = validateResumeContents(file.name, bytes);
      const path = `${id}/resume.${/\.pdf$/i.test(file.name) ? "pdf" : "docx"}`;
      const upload = await supabaseAdmin.storage
        .from("candidate-resumes")
        .upload(path, bytes, { contentType, upsert: false });
      if (upload.error) throw new Error("Your resume could not be saved. Please try again.");
      const result = await supabaseAdmin
        .from("candidate_submissions")
        .insert({ id, ...data, resume_path: path, resume_name: file.name.slice(0, 200) });
      if (result.error) {
        await supabaseAdmin.storage.from("candidate-resumes").remove([path]);
        throw new Error("Your submission could not be saved. Please try again.");
      }
    }
    return Response.json({ success: true, id });
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof Error && !error.message.includes("Supabase")
            ? error.message
            : "We could not process your submission. Please try again.",
      },
      { status: 400 },
    );
  }
}
