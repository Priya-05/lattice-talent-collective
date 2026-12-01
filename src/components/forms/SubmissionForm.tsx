import { useState, useEffect, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Upload, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  candidateSchema,
  inquirySchema,
  INTERESTS,
  EXPERTISE,
  validateResumeMeta,
} from "@/lib/contact";
export function SubmissionForm({ kind }: { kind: "inquiry" | "candidate" }) {
  const [started, setStarted] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [filename, setFilename] = useState("");
  useEffect(() => {
    setStarted(Date.now());
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    const parsed = (kind === "inquiry" ? inquirySchema : candidateSchema).safeParse({
      ...Object.fromEntries(form.entries()),
      privacy_consent: form.get("privacy_consent") === "on",
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    if (kind === "candidate") {
      const file = form.get("resume");
      if (!(file instanceof File)) {
        setError("Please choose your resume.");
        return;
      }
      const issue = validateResumeMeta(file.name, file.size);
      if (issue) {
        setError(issue);
        return;
      }
    }
    form.set("privacy_consent", "true");
    form.set("started_at", String(started));
    setBusy(true);
    try {
      const response = await fetch(`/api/public/${kind}`, { method: "POST", body: form });
      const result = (await response.json()) as { success?: boolean; error?: string };
      if (!response.ok || !result.success)
        throw new Error(result.error ?? "Your submission could not be saved. Please try again.");
      setSuccess(true);
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Your submission could not be saved. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  if (success)
    return (
      <div className="border-t border-primary py-8" role="status">
        <CheckCircle2 className="mb-5 size-8 text-primary" />
        <h2 className="text-2xl font-semibold">
          {kind === "candidate"
            ? "Your resume has been received."
            : "Your inquiry has been received."}
        </h2>
        <p className="mt-4 text-muted-foreground">
          {kind === "candidate"
            ? "Your details and resume have been securely saved with Lattice."
            : "Your message has been securely saved with Lattice."}
        </p>
        <Button
          variant="outline"
          className="mt-7"
          onClick={() => {
            setSuccess(false);
            setStarted(Date.now());
            setFilename("");
          }}
        >
          {kind === "candidate" ? "Submit an Updated Resume" : "Submit Another Inquiry"}
        </Button>
      </div>
    );
  const field = (name: string, label: string, type = "text", autoComplete?: string) => (
    <div className="form-field">
      <label htmlFor={`${kind}-${name}`}>{label}</label>
      <Input
        id={`${kind}-${name}`}
        name={name}
        type={type}
        required
        maxLength={name === "email" ? 255 : name === "phone" ? 30 : 150}
        {...(autoComplete ? { autoComplete } : {})}
      />
    </div>
  );
  return (
    <form
      aria-label={kind === "candidate" ? "Candidate registration" : "Business inquiry"}
      onSubmit={submit}
    >
      <fieldset disabled={busy}>
        <div className="form-grid">
          {field("full_name", "Full Name", "text", "name")}
          {kind === "inquiry" && field("company", "Company Name", "text", "organization")}
          {field(
            "email",
            kind === "candidate" ? "Email Address" : "Business Email",
            "email",
            "email",
          )}
          {field("phone", "Phone Number", "tel", "tel")}
          {kind === "candidate" && field("location", "Current Location", "text", "address-level2")}
          <div className="form-field">
            <label htmlFor={`${kind}-choice`}>
              {kind === "inquiry" ? "Interested In" : "Area of Expertise"}
            </label>
            <select
              id={`${kind}-choice`}
              name={kind === "inquiry" ? "interest" : "expertise"}
              required
              defaultValue=""
            >
              <option value="" disabled>
                Select an option
              </option>
              {(kind === "inquiry" ? INTERESTS : EXPERTISE).map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          {kind === "inquiry" ? (
            <div className="form-field full">
              <label htmlFor="inquiry-message">Message</label>
              <Textarea name="message" id="inquiry-message" required rows={5} maxLength={2000} />
            </div>
          ) : (
            <div className="form-field full">
              <label htmlFor="candidate-resume">Resume Upload</label>
              <label
                htmlFor="candidate-resume"
                className="flex cursor-pointer items-center gap-4 rounded border border-dashed border-input px-5 py-6"
              >
                <Upload className="size-5 shrink-0 text-primary" />
                <span>
                  {filename || "Choose your resume"}
                  <span className="mt-1 block text-xs text-muted-foreground">
                    PDF or DOCX · Up to 5 MB
                  </span>
                </span>
                <Input
                  className="sr-only"
                  type="file"
                  id="candidate-resume"
                  name="resume"
                  accept=".pdf,.docx"
                  required
                  onChange={(e) => setFilename(e.target.files?.[0]?.name ?? "")}
                />
              </label>
            </div>
          )}
        </div>
        <div className="hidden" aria-hidden="true">
          <label>
            Website
            <Input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <label className="mt-6 flex items-start gap-3 text-xs text-muted-foreground">
          <input
            className="mt-1 size-4 shrink-0 accent-primary"
            type="checkbox"
            name="privacy_consent"
            required
          />{" "}
          <span className="min-w-0 break-all">
            I agree to the{" "}
            <Link to="/privacy-policy" className="text-primary underline">
              Privacy Policy
            </Link>{" "}
            and consent to Lattice processing my{" "}
            {kind === "candidate" ? "details and resume" : "inquiry"}.
          </span>
        </label>
        {error && (
          <p role="alert" className="mt-5 text-sm text-destructive">
            {error}
          </p>
        )}
        <Button type="submit" size="lg" className="mt-7 h-12" disabled={busy || !started}>
          {busy ? "Submitting…" : kind === "candidate" ? "Submit Resume" : "Submit Inquiry"}
          <ArrowUpRight />
        </Button>
      </fieldset>
    </form>
  );
}
