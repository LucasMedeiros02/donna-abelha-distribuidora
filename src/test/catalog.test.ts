import { NAV_ITEMS } from "@/data/site";
import { describe, expect, it } from "vitest";

import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { buildQuoteMessage, quoteSchema } from "@/lib/quote";
import { filterProducts } from "@/lib/search";
import { productMessage, whatsappUrl } from "@/lib/whatsapp";

const count = (categoryId: string) => PRODUCTS.filter((p) => p.categoryId === categoryId).length;

describe("catálogo", () => {
  it("cadastra todos os produtos de cada categoria", () => {
    expect(CATEGORIES.map((c) => c.name)).toEqual([
      "Linha Açaí",
      "Linha Premium",
      "Linha Combinados",
      "Cremes",
      "Iogurte Grego",
      "Gelatos",
    ]);
    expect(count("linha-acai")).toBe(25);
    expect(count("linha-premium")).toBe(2);
    expect(count("linha-combinados")).toBe(10);
    expect(count("cremes")).toBe(23);
    expect(count("iogurte-grego")).toBe(7);
    expect(count("gelatos")).toBe(12);
    expect(PRODUCTS).toHaveLength(79);
  });

  it("preserva nomes, variações e registros parecidos", () => {
    const has = (name: string, presentation: string) =>
      PRODUCTS.some((p) => p.name === name && p.presentation === presentation);
    expect(has("Creme de banana", "Caixa 5L (4,5 kg)")).toBe(true);
    expect(has("Creme Banana", "Caixa 5L (4,5 kg)")).toBe(true);
    expect(has("Creme Morango", "Caixa 5L (4,6 kg)")).toBe(true);
    expect(has("Café COM LEITE / TANTO FAZ", "Caixa 5L (4,4 kg)")).toBe(true);
    expect(has("Creminho de Leite 500ml", "500 ml")).toBe(true);
    expect(new Set(PRODUCTS.map((p) => p.id)).size).toBe(79);
  });
});

describe("pesquisa e filtros", () => {
  it("ignora maiúsculas, minúsculas e acentos", () => {
    const names = filterProducts(PRODUCTS, { query: "ACAI MARACUJA" }).map((p) => p.name);
    expect(names).toEqual(["Açaí maracujá", "Açaí grego c/ maracujá"]);
    expect(filterProducts(PRODUCTS, { query: "cupuacu" })).toHaveLength(1);
  });

  it("combina pesquisa com categoria", () => {
    expect(filterProducts(PRODUCTS, { query: "morango" }).length).toBeGreaterThan(1);
    const result = filterProducts(PRODUCTS, { query: "morango", categoryId: "iogurte-grego" });
    expect(result.map((p) => p.name)).toEqual(["Morango"]);
    expect(filterProducts(PRODUCTS, { query: "pistache", categoryId: "gelatos" })).toEqual([]);
  });
});

describe("WhatsApp", () => {
  it("identifica o produto na mensagem e usa o número principal", () => {
    const message = productMessage({ name: "Açaí guaraná/Natural", presentation: "Caixa 5L (4,5 kg)" });
    expect(message).toBe(
      "Olá! Gostaria de informações e condições comerciais sobre o produto: Açaí guaraná/Natural — Caixa 5L (4,5 kg).",
    );
    const url = new URL(whatsappUrl(message));
    expect(url.origin + url.pathname).toBe("https://wa.me/5575998603155");
    expect(url.searchParams.get("text")).toBe(message);
  });

  it("monta a mensagem do orçamento com os dados validados", () => {
    const parsed = quoteSchema.parse({
      nome: "  Maria   Silva ",
      estabelecimento: "Açaí & Cia",
      cidade: "Iraquara",
      telefone: "(75) 99999-0000",
      produtos: "Açaí 5L\u0000 e gelatos",
      mensagem: "",
    });
    expect(buildQuoteMessage(parsed)).toBe(
      [
        "Olá! Gostaria de solicitar um orçamento.",
        "",
        "Nome: Maria Silva",
        "Estabelecimento: Açaí & Cia",
        "Cidade: Iraquara",
        "Telefone: (75) 99999-0000",
        "Produtos de interesse: Açaí 5L e gelatos",
      ].join("\n"),
    );
  });

  it("recusa campos obrigatórios vazios e telefone inválido", () => {
    const result = quoteSchema.safeParse({
      nome: "",
      estabelecimento: "",
      cidade: "",
      telefone: "123",
      produtos: "",
      mensagem: "",
    });
    expect(result.success).toBe(false);
    const fields = result.success ? [] : result.error.issues.map((issue) => issue.path[0]);
    expect(new Set(fields)).toEqual(
      new Set(["nome", "estabelecimento", "cidade", "telefone", "produtos"]),
    );
  });
});

describe("navegação principal", () => {
  it("tem somente Início, A empresa, Produtos e Contato", () => {
    expect(NAV_ITEMS.map((item) => item.label)).toEqual([
      "Início",
      "A empresa",
      "Produtos",
      "Contato",
    ]);
  });
});
