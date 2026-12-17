import type { VariantProps } from "class-variance-authority";
import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";

interface WhatsAppLinkProps extends VariantProps<typeof buttonVariants> {
  message: string;
  children: ReactNode;
  className?: string;
  /** Número alternativo; por padrão usa o WhatsApp comercial principal. */
  phone?: string;
  showIcon?: boolean;
}

/** Botão padronizado que abre uma conversa no WhatsApp com a mensagem preenchida. */
export function WhatsAppLink({
  message,
  children,
  className,
  phone,
  variant = "whatsapp",
  size = "touch",
  showIcon = true,
}: WhatsAppLinkProps) {
  return (
    <a
      href={whatsappUrl(message, phone)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonVariants({ variant, size }), className)}
    >
      {showIcon ? <MessageCircle aria-hidden="true" /> : null}
      {children}
      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
    </a>
  );
}
