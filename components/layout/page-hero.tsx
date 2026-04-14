import type { ReactNode } from "react";

type PageHeroProps = {
  title: string;
  description: string;
  actions?: ReactNode;
};

export function PageHero({ title, description, actions }: PageHeroProps) {
  return (
    <section className="container py-10 md:py-14">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
      <p className="mt-3 max-w-3xl text-slate-600 md:text-lg">{description}</p>
      {actions ? <div className="mt-6">{actions}</div> : null}
    </section>
  );
}
