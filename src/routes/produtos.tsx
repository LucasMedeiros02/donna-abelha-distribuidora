import { createFileRoute } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { ProductCard } from "@/components/site/ProductCard";
import { PageHeader } from "@/components/site/Sections";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { Input } from "@/components/ui/input";
import { CATEGORIES, getCategory, PRODUCTS } from "@/data/catalog";
import { filterProducts } from "@/lib/search";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { MESSAGES } from "@/lib/whatsapp";

const searchSchema = z.object({
  q: z.string().optional(),
  categoria: z.string().optional(),
});

export const Route = createFileRoute("/produtos")({
  validateSearch: searchSchema,
  head: () => ({
    meta: pageMeta(
      "Produtos | Catálogo Donna Abelha Distribuidora",
      "Catálogo completo de açaí, linha premium, combinados, cremes, iogurte grego e gelatos para estabelecimentos. Pesquise e consulte cada produto pelo WhatsApp.",
    ),
  }),
  component: ProdutosPage,
});

const chipClass =
  "inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 text-sm font-medium transition-colors";

function ProdutosPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeCategory = getCategory(search.categoria);
  const [text, setText] = useState(search.q ?? "");

  function update(query: string, categoryId: string | undefined) {
    const next: { q?: string; categoria?: string } = {};
    if (query.trim()) next.q = query;
    if (categoryId) next.categoria = categoryId;
    void navigate({ to: ".", search: next, replace: true, resetScroll: false });
  }

  function onQueryChange(value: string) {
    setText(value);
    update(value, activeCategory?.id);
  }

  const results = filterProducts(PRODUCTS, { query: text, categoryId: activeCategory?.id });
  const groups = CATEGORIES.map((category) => ({
    category,
    products: results.filter((product) => product.categoryId === category.id),
  })).filter((group) => group.products.length > 0);

  return (
    <>
      <PageHeader
        eyebrow="Produtos"
        title="Catálogo completo"
        description="Pesquise pelo nome, filtre por categoria e consulte cada produto diretamente com nossa equipe pelo WhatsApp."
      />

      <section className="container-site py-10 sm:py-14">
        <div className="rounded-lg border bg-card p-4 sm:p-5">
          <label htmlFor="pesquisa-produto" className="text-sm font-semibold">
            Pesquisar produto
          </label>
          <div className="relative mt-2">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="pesquisa-produto"
              type="search"
              inputMode="search"
              autoComplete="off"
              maxLength={60}
              placeholder="Ex.: açaí morango, pistache, 500 ml"
              value={text}
              onChange={(event) => onQueryChange(event.target.value)}
              className="h-12 bg-background pl-9 pr-11 text-base"
            />
            {text ? (
              <button
                type="button"
                onClick={() => onQueryChange("")}
                aria-label="Limpar pesquisa"
                className="absolute right-1 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            ) : null}
          </div>

          <div
            role="group"
            aria-label="Filtrar por categoria"
            className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          >
            <button
              type="button"
              aria-pressed={!activeCategory}
              onClick={() => update(text, undefined)}
              className={cn(
                chipClass,
                !activeCategory
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-background hover:bg-accent",
              )}
            >
              Todas
            </button>
            {CATEGORIES.map((category) => {
              const active = activeCategory?.id === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => update(text, active ? undefined : category.id)}
                  className={cn(
                    chipClass,
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-background hover:bg-accent",
                  )}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground" role="status" aria-live="polite">
          {results.length === 1 ? "1 produto encontrado" : `${results.length} produtos encontrados`}
          {activeCategory ? ` em ${activeCategory.name}` : ""}.
        </p>

        {groups.length === 0 ? (
          <div className="mt-6 rounded-lg border border-dashed border-input bg-card p-8 text-center">
            <h2 className="text-lg font-bold">Nenhum produto encontrado</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              Revise a pesquisa ou o filtro, ou pergunte diretamente à nossa equipe.
            </p>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setText("");
                  update("", undefined);
                }}
                className="inline-flex h-11 items-center justify-center rounded-md border bg-background px-5 text-sm font-medium hover:bg-accent"
              >
                Limpar pesquisa e filtros
              </button>
              <WhatsAppLink message={MESSAGES.seller}>Perguntar pelo WhatsApp</WhatsAppLink>
            </div>
          </div>
        ) : (
          groups.map(({ category, products }) => (
            <section key={category.id} aria-labelledby={`cat-${category.id}`} className="mt-10">
              <div className="flex items-baseline justify-between gap-4 border-b pb-3">
                <h2 id={`cat-${category.id}`} className="text-xl font-bold sm:text-2xl">
                  {category.name}
                </h2>
                <span className="shrink-0 text-sm text-muted-foreground">
                  {products.length} {products.length === 1 ? "produto" : "produtos"}
                </span>
              </div>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} category={category} />
                ))}
              </ul>
            </section>
          ))
        )}

        <p className="mt-8 text-xs text-muted-foreground">
          As imagens são ilustrativas das categorias e não representam exatamente cada produto.
        </p>
      </section>

      <section className="border-t bg-card">
        <div className="container-site flex flex-col items-start gap-5 py-12 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-xl font-bold sm:text-2xl">Complementos</h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              Precisa de complementos para o seu estabelecimento? Consulte nossa equipe pelo
              WhatsApp.
            </p>
          </div>
          <WhatsAppLink message={MESSAGES.complements} size="xl" className="shrink-0">
            Consultar complementos
          </WhatsAppLink>
        </div>
      </section>
    </>
  );
}
