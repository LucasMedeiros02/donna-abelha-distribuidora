/**
 * CATÁLOGO CENTRALIZADO
 *
 * Fonte única dos produtos exibidos no site. Nomes, variações, unidades e
 * registros duplicados seguem exatamente a lista fornecida pela empresa:
 * não renomear, corrigir ou consolidar itens.
 * Sem preços: o site não é loja virtual.
 */
import acaiImg from "@/assets/cat-acai.jpg.asset.json";
import premiumImg from "@/assets/cat-premium.jpg.asset.json";
import combinadosImg from "@/assets/cat-combinados.jpg.asset.json";
import cremesImg from "@/assets/cat-cremes.jpg.asset.json";
import iogurteImg from "@/assets/cat-iogurte.jpg.asset.json";
import gelatosImg from "@/assets/cat-gelatos.jpg.asset.json";

export interface Category {
  id: string;
  name: string;
  summary: string;
  /** Imagem ilustrativa da categoria (substituível por fotografia oficial). */
  image: string;
  imageAlt: string;
}

export interface Product {
  id: string;
  name: string;
  /** Apresentação ou peso informado. */
  presentation: string;
  categoryId: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "linha-acai",
    name: "Linha Açaí",
    summary: "Açaí em diferentes sabores, em caixa 5L, 1 kg e 500 ml.",
    image: acaiImg.url,
    imageAlt: "Imagem ilustrativa de açaí sendo servido",
  },
  {
    id: "linha-premium",
    name: "Linha Premium",
    summary: "Açaí Black e açaí zero açúcar em caixa 5L.",
    image: premiumImg.url,
    imageAlt: "Imagem ilustrativa de açaí escuro em tigela",
  },
  {
    id: "linha-combinados",
    name: "Linha Combinados",
    summary: "Açaí combinado com sabores como grego, chocolate belga e paçoca.",
    image: combinadosImg.url,
    imageAlt: "Imagem ilustrativa de açaí mesclado com creme",
  },
  {
    id: "cremes",
    name: "Cremes",
    summary: "Cremes de frutas e sabores variados em caixa 5L.",
    image: cremesImg.url,
    imageAlt: "Imagem ilustrativa de cremes de frutas em tigelas",
  },
  {
    id: "iogurte-grego",
    name: "Iogurte Grego",
    summary: "Iogurte grego natural e em sabores de frutas.",
    image: iogurteImg.url,
    imageAlt: "Imagem ilustrativa de iogurte grego com frutas",
  },
  {
    id: "gelatos",
    name: "Gelatos",
    summary: "Gelatos em sabores como chocolate belga, baunilha e café.",
    image: gelatosImg.url,
    imageAlt: "Imagem ilustrativa de gelatos em cubas",
  },
];

const BOX = "Caixa 5L (4,5 kg)";
type Entry = readonly [name: string, presentation: string];

const RAW: Record<string, Entry[]> = {
  "linha-acai": [
    ["Açaí guaraná/Natural", BOX],
    ["Açaí morango", BOX],
    ["Açaí banana", BOX],
    ["Açaí abacaxi", BOX],
    ["Açaí laranja", BOX],
    ["Açaí maracujá", BOX],
    ["Açaí guaraná/Natural 1kg", "1 kg"],
    ["Açaí morango 1kg", "1 kg"],
    ["Açaí banana 1kg", "1 kg"],
    ["Açaí creminho de leite 1kg", "1 kg"],
    ["Açaí casadinho 1kg", "1 kg"],
    ["Açaí grego 1kg", "1 kg"],
    ["Napolitano 1kg", "1 kg"],
    ["Creminho de leite 1kg", "1 kg"],
    ["Maracujá 1kg", "1 kg"],
    ["Açaí guaraná/Natural 500ml", "500 ml"],
    ["Açaí morango 500ml", "500 ml"],
    ["Açaí banana 500ml", "500 ml"],
    ["Açaí creminho de leite 500ml", "500 ml"],
    ["Açaí casadinho 500ml", "500 ml"],
    ["Açaí grego 500ml", "500 ml"],
    ["Napolitano 500ml", "500 ml"],
    ["Creminho de Leite 500ml", "500 ml"],
    ["Maracujá 500ml", "500 ml"],
    ["Frozen 500ml", "500 ml"],
  ],
  "linha-premium": [
    ["Açaí Black", BOX],
    ["Açaí zero açúcar", BOX],
  ],
  "linha-combinados": [
    ["Açaí grego", BOX],
    ["Açaí grego c/ morango", BOX],
    ["Açaí grego c/ maracujá", BOX],
    ["Açaí casadinho", BOX],
    ["Açaí creminho de leite", BOX],
    ["Açaí chocolate belga", BOX],
    ["Açaí creme de avelã", BOX],
    ["Açaí trufado", BOX],
    ["Açaí trufado branco", BOX],
    ["Açaí paçoca", BOX],
  ],
  cremes: [
    ["Cupuaçu", BOX],
    ["Graviola", BOX],
    ["Tapioca c/ coco", BOX],
    ["Chiclete", BOX],
    ["Abacaxi ao vinho", BOX],
    ["Floresta negra", BOX],
    ["Pistache", BOX],
    ["Amarena", BOX],
    ["Nata c/ flocos", BOX],
    ["Creme", BOX],
    ["Creme de coco", BOX],
    ["Creme de banana", BOX],
    ["Pitaya", BOX],
    ["Napolitano", BOX],
    ["Doce de leite", BOX],
    ["Creme Banana", BOX],
    ["Algodão doce", BOX],
    ["Unicórnio", BOX],
    ["Banana Trufada c/ avelã", BOX],
    ["Chocomenta", BOX],
    ["Manga", BOX],
    ["Milho", BOX],
    ["Creme Morango", "Caixa 5L (4,6 kg)"],
  ],
  "iogurte-grego": [
    ["Iogurte natural / Frozen", BOX],
    ["Morango", BOX],
    ["Maracujá", BOX],
    ["Abacaxi", BOX],
    ["Goiaba", BOX],
    ["Limão", BOX],
    ["Coco", BOX],
  ],
  gelatos: [
    ["Creminho de leite", BOX],
    ["Chocolate belga", BOX],
    ["Creme de avelã", BOX],
    ["Trufa", BOX],
    ["Trufa branca", BOX],
    ["Paçoca", BOX],
    ["Baunilha", BOX],
    ["Chocolate c/ coco", BOX],
    ["Carioca", BOX],
    ["Café COM LEITE / TANTO FAZ", "Caixa 5L (4,4 kg)"],
    ["Café", BOX],
    ["Capuccino", BOX],
  ],
};

export const PRODUCTS: Product[] = CATEGORIES.flatMap((category) =>
  (RAW[category.id] ?? []).map(([name, presentation], index) => ({
    id: `${category.id}-${index + 1}`,
    name,
    presentation,
    categoryId: category.id,
  })),
);

export function getCategory(id: string | undefined): Category | undefined {
  return CATEGORIES.find((category) => category.id === id);
}
