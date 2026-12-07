import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  text: string;
}

export function PageHeader({ eyebrow, title, text }: PageHeaderProps) {
  return (
    <header className="bg-cream px-5 pb-8 pt-32 text-center md:px-8 md:pb-10 md:pt-40">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-text md:text-sm">
        {eyebrow}
      </p>
      <h1 className="mb-4 font-heading text-4xl font-semibold text-forest md:text-5xl">{title}</h1>
      <p className="mx-auto max-w-2xl text-lg text-muted-foreground">{text}</p>
    </header>
  );
}
