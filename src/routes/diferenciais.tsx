import { createFileRoute, Link } from "@tanstack/react-router";

import { CtaBand, PageHeader } from "@/components/site/Sections";
import { buttonVariants } from "@/components/ui/button";
import { CATEGORIES } from "@/data/catalog";
import { DIFFERENTIALS } from "@/data/differentials";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { MESSAGES } from "@/lib/whatsapp";

export const Route = createFileRoute("/diferenciais")({
  head: () => ({
    meta: pageMeta(
      "Diferenciais | Donna Abelha Distribuidora",
      "Distribuição exclusiva Fruta Brasileira na região de atuação, variedade de produtos, atendimento personalizado, agilidade nas entregas e condições comerciais negociadas.",
    ),
  }),
  component: DiferenciaisPage,
});

function DiferenciaisPage() {
  return (
    <>
      <PageHeader
        eyebrow="Diferenciais"
        title="Um fornecedor próximo do seu negócio"
        description="Conheça os diferenciais comerciais da Donna Abelha para açaiterias, sorveterias e outros estabelecimentos do segmento alimentício."
      />

      <section className="container-site py-14 sm:py-20">
        <ol className="grid gap-6 md:grid-cols-2">
          {DIFFERENTIALS.map((item, index) => (
            <li
              key={item.id}
              className={cn(
                "rounded-lg border bg-card p-6 sm:p-8",
                item.green && "border-brand-green/40 bg-brand-green-soft",
              )}
            >
              <span
                className={cn(
                  "font-display text-sm font-bold",
                  item.green ? "text-brand-green" : "text-brand-violet",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-2 text-xl font-bold sm:text-2xl">{item.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{item.text}</p>
              {item.id === "variedade" ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {CATEGORIES.map((category) => (
                    <li key={category.id}>
                      <Link
                        to="/produtos"
                        search={{ categoria: category.id }}
                        className={buttonVariants({ variant: "outline", size: "sm" })}
                      >
                        {category.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      <CtaBand
        title="Seja nosso parceiro."
        text="Fale com nossa equipe e conheça as condições de fornecimento para o seu estabelecimento."
        buttonLabel="Seja nosso parceiro"
        message={MESSAGES.partner}
      />
    </>
  );
}
