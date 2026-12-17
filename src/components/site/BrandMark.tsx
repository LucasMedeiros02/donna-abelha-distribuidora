import { MEDIA } from "@/data/media";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";

/** Marca no cabeçalho e no rodapé. Mostra o logotipo oficial quando informado em src/data/media.ts. */
export function BrandMark({ className }: { className?: string }) {
  if (MEDIA.logoDonnaAbelha) {
    return (
      <img
        src={MEDIA.logoDonnaAbelha}
        alt={`${SITE.brand} — ${SITE.company}`}
        className={cn("h-10 w-auto", className)}
      />
    );
  }
  return (
    <span className={cn("flex flex-col leading-none", className)}>
      <span className="font-display text-xl font-extrabold tracking-tight">{SITE.brand}</span>
      <span className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] opacity-75">
        {SITE.company}
      </span>
    </span>
  );
}
