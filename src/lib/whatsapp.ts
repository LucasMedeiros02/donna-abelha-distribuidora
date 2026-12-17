import { SITE } from "@/data/site";

/** Monta um link wa.me com a mensagem codificada para URL. */
export function whatsappUrl(message?: string, phone: string = SITE.whatsappPrimary.number): string {
  const base = `https://wa.me/${phone}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function productMessage(product: { name: string; presentation: string }): string {
  return `Olá! Gostaria de informações e condições comerciais sobre o produto: ${product.name} — ${product.presentation}.`;
}

export const MESSAGES = {
  quote: "Olá! Gostaria de solicitar um orçamento.",
  seller: "Olá! Gostaria de falar com um vendedor sobre os produtos e as condições de fornecimento.",
  partner: "Olá! Tenho interesse em ser parceiro da Donna Abelha. Gostaria de mais informações.",
  complements:
    "Olá! Gostaria de consultar os complementos disponíveis para o meu estabelecimento.",
  delivery: "Olá! Gostaria de consultar a disponibilidade de entrega para a minha região.",
} as const;
