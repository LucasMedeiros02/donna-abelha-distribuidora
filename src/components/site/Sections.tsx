import type { ReactNode } from "react";

import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "text-xs font-semibold uppercase tracking-[0.18em] text-brand-violet",
        className,
      )}
    >
      {children}
    </p>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{title}</h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}

/** Cabeçalho das páginas internas. */
export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="on-dark bg-primary text-primary-foreground">
      <div className="container-site py-12 sm:py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl font-extrabold sm:text-4xl lg:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}

/** Chamada comercial padronizada com botão de WhatsApp. */
export function CtaBand({
  title,
  text,
  buttonLabel,
  message,
}: {
  title: string;
  text: string;
  buttonLabel: string;
  message: string;
}) {
  return (
    <section className="on-dark bg-primary text-primary-foreground">
      <div className="container-site flex flex-col items-start gap-6 py-12 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
          <p className="mt-3 text-base leading-relaxed text-primary-foreground/85">{text}</p>
        </div>
        <WhatsAppLink message={message} variant="gold" size="xl" className="w-full shrink-0 sm:w-auto">
          {buttonLabel}
        </WhatsAppLink>
      </div>
    </section>
  );
}
