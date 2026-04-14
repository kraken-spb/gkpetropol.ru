import type { ReactNode } from "react";

type SectionShellProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export function SectionShell({ id, eyebrow, title, description, children }: SectionShellProps) {
  return (
    <section id={id} className="py-16 md:py-24">
      <div className="container">
        <div className="mb-8 max-w-3xl">
          {eyebrow ? <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-cyan-700">{eyebrow}</p> : null}
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{title}</h2>
          {description ? <p className="mt-3 text-slate-600 md:text-lg">{description}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
