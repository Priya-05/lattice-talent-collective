import type { ReactNode } from "react";
export function PageHero({
  eyebrow,
  title,
  text,
  actions,
  image,
}: {
  eyebrow?: string;
  title: string;
  text: string;
  actions?: ReactNode;
  image?: { url: string; alt: string };
}) {
  return (
    <section className={`page-hero ${image ? "photo-hero" : ""}`}>
      {image && (
        <>
          <img src={image.url} alt={image.alt} className="hero-image" />
          <div className="hero-scrim" />
        </>
      )}
      <div className="wrap relative z-10 py-20 md:py-28">
        {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
        <h1 className="display-xl max-w-3xl">{title}</h1>
        <p className="mt-6 max-w-xl text-lg opacity-80">{text}</p>
        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </section>
  );
}
export function Steps({ items }: { items: Array<{ title: string; text: string }> }) {
  return (
    <ol className="process-grid">
      {items.map((s, i) => (
        <li key={s.title}>
          <span className="process-node">{String(i + 1).padStart(2, "0")}</span>
          <h3>{s.title}</h3>
          {s.text && <p>{s.text}</p>}
        </li>
      ))}
    </ol>
  );
}
export function InfoCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t border-border py-6">
      <h3 className="text-xl font-semibold">{title}</h3>
      <div className="mt-3 text-muted-foreground">{children}</div>
    </div>
  );
}
