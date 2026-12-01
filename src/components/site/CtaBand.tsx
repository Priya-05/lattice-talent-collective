import type { ReactNode } from "react";
export function CtaBand({
  title,
  text,
  action,
}: {
  title: string;
  text?: string;
  action: ReactNode;
}) {
  return (
    <section className="bg-secondary py-16 md:py-20">
      <div className="wrap flex flex-wrap items-center justify-between gap-8">
        <div>
          <h2 className="display-lg max-w-3xl">{title}</h2>
          {text && <p className="mt-4 text-muted-foreground">{text}</p>}
        </div>
        {action}
      </div>
    </section>
  );
}
