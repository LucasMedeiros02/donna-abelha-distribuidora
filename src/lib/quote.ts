import { z } from "zod";

function stripControl(value: string, keepLineBreaks: boolean): string {
  let out = "";
  for (const char of value) {
    const code = char.charCodeAt(0);
    const isControl = code < 32 || code === 127;
    if (!isControl) out += char;
    else if (char === "\n" && keepLineBreaks) out += "\n";
    else if (char === "\n" || char === "\t") out += " ";
  }
  return out;
}

const singleLine = (value: string) => stripControl(value, false).replace(/\s+/g, " ").trim();
const multiLine = (value: string) =>
  stripControl(value.replace(/\r\n?/g, "\n"), true)
    .replace(/\n{3,}/g, "\n\n")
    .trim();

const text = (min: number, max: number, required: string) =>
  z
    .string()
    .transform(singleLine)
    .pipe(z.string().min(min, required).max(max, `Use no máximo ${max} caracteres.`));

export const quoteSchema = z.object({
  nome: text(2, 80, "Informe seu nome."),
  estabelecimento: text(2, 100, "Informe o nome do estabelecimento."),
  cidade: text(2, 80, "Informe a cidade."),
  telefone: z
    .string()
    .transform(singleLine)
    .pipe(
      z
        .string()
        .min(1, "Informe um telefone com DDD.")
        .max(25, "Informe um telefone válido com DDD.")
        .regex(/^[\d\s()+.-]+$/, "Use apenas números no telefone.")
        .refine((value) => {
          const digits = value.replace(/\D/g, "").length;
          return digits >= 10 && digits <= 13;
        }, "Informe um telefone válido com DDD."),
    ),
  produtos: z
    .string()
    .transform(multiLine)
    .pipe(
      z
        .string()
        .min(2, "Informe os produtos de interesse.")
        .max(500, "Use no máximo 500 caracteres."),
    ),
  mensagem: z
    .string()
    .transform(multiLine)
    .pipe(z.string().max(800, "Use no máximo 800 caracteres.")),
});

export type QuoteInput = z.input<typeof quoteSchema>;
export type QuoteData = z.output<typeof quoteSchema>;

export function buildQuoteMessage(data: QuoteData): string {
  const lines = [
    "Olá! Gostaria de solicitar um orçamento.",
    "",
    `Nome: ${data.nome}`,
    `Estabelecimento: ${data.estabelecimento}`,
    `Cidade: ${data.cidade}`,
    `Telefone: ${data.telefone}`,
    `Produtos de interesse: ${data.produtos}`,
  ];
  if (data.mensagem) lines.push(`Mensagem: ${data.mensagem}`);
  return lines.join("\n");
}
