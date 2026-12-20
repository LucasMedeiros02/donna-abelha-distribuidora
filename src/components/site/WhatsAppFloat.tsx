import { MessageCircle } from "lucide-react";

import { MESSAGES, whatsappUrl } from "@/lib/whatsapp";

/** Botão flutuante discreto, sempre no WhatsApp comercial principal. */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl(MESSAGES.quote)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Donna Abelha pelo WhatsApp (abre em nova aba)"
      className="fixed bottom-4 right-4 z-30 inline-flex size-13 items-center justify-center rounded-full bg-whatsapp text-primary-foreground shadow-lg ring-2 ring-background transition-transform hover:scale-105"
    >
      <MessageCircle aria-hidden="true" className="size-6" />
    </a>
  );
}
