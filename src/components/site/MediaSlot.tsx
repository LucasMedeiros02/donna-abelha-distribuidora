import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface MediaSlotProps {
  /** URL do material oficial; `null` mostra o espaço reservado. */
  src: string | null;
  alt: string;
  /** Texto exibido enquanto o material não foi fornecido. */
  placeholder: string;
  className?: string;
  fit?: "cover" | "contain";
}

/** Espaço reservado para materiais oficiais (logotipos e fotografias). */
export function MediaSlot({ src, alt, placeholder, className, fit = "cover" }: MediaSlotProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={cn(
          "rounded-lg",
          fit === "cover" ? "object-cover" : "object-contain",
          className,
        )}
      />
    );
  }
  return (
    <div
      data-placeholder="material-oficial"
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-input bg-secondary/60 p-4 text-center text-sm text-muted-foreground",
        className,
      )}
    >
      <ImageIcon aria-hidden="true" className="size-5" />
      <span>{placeholder}</span>
    </div>
  );
}
