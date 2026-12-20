import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import heroImg from "@/assets/hero.jpg.asset.json";
import { MediaSlot } from "@/components/site/MediaSlot";
import { CtaBand, Eyebrow, SectionHeading } from "@/components/site/Sections";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { buttonVariants } from "@/components/ui/button";
import { CATEGORIES } from "@/data/catalog";
import { DIFFERENTIALS } from "@/data/differentials";
import { MEDIA } from "@/data/media";
import { SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { MESSAGES } from "@/lib/whatsapp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "Donna Abelha Distribuidora | Açaí, cremes, iogurte grego e gelatos",
      "Distribuidora de açaí, cremes de frutas, iogurte grego e gelatos para açaiterias, sorveterias e negócios do segmento alimentício. Solicite um orçamento pelo WhatsApp.",
    ),
  }),
  component: HomePage,
});

function HomePage() {
  const homeDifferentials = DIFFERENTIALS.filter((item) => item.id !== "empreendedores");

  return (
    <>
      {/* Seção 1: Hero */}
      <section className="on-dark bg-primary text-primary-foreground">
        <div className="container-site grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
              {SITE.brand} · {SITE.company}
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.5rem]">
              Abasteça seu negócio com qualidade e variedade.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
              Distribuímos açaí, cremes de frutas, iogurte grego e gelatos para açaiterias,
              sorveterias e negócios do segmento alimentício.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/produtos" className={buttonVariants({ variant: "gold", size: "xl" })}>
                Conheça nossos produtos
              </Link>
              <WhatsAppLink message={MESSAGES.quote} variant="onDark" size="xl">
                Solicite um orçamento
              </WhatsAppLink>
            </div>
            <p className="mt-6 text-sm text-primary-foreground/70">{SITE.deliveryNote}</p>
          </div>
          <figure className="mx-auto w-full max-w-md lg:max-w-none">
            <img
              src={heroImg.url}
              alt="Imagem ilustrativa: tigela de açaí com frutas, gelato e creme de frutas"
              width={960}
              height={1200}
              fetchPriority="high"
              className="aspect-4/5 w-full rounded-xl object-cover"
            />
            <figcaption className="mt-2 text-xs text-primary-foreground/60">
              Imagem ilustrativa.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Seção 2: Apresentação */}
      <section className="container-site grid gap-8 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <SectionHeading
          eyebrow="Quem somos"
          title="Distribuidora especializada em abastecer estabelecimentos alimentícios"
        />
        <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
          <p>
            A {SITE.brand}, identificada institucionalmente como {SITE.company}, fornece açaí,
            cremes de frutas, iogurte grego, gelatos e complementos para estabelecimentos do
            segmento alimentício, a partir de {SITE.location}.
          </p>
          <p>
            Nosso trabalho se apoia em proximidade comercial, variedade de produtos e atendimento
            personalizado para cada cliente.
          </p>
          <Link
            to="/empresa"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Conheça a empresa <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      {/* Seção 3: Categorias */}
      <section className="border-y bg-card">
        <div className="container-site py-14 sm:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Catálogo"
              title="Seis linhas para o seu cardápio"
              description="Escolha uma categoria para ver os produtos e consultar condições pelo WhatsApp."
            />
            <Link
              to="/produtos"
              className={cn(buttonVariants({ variant: "outline", size: "touch" }), "shrink-0")}
            >
              Ver catálogo completo
            </Link>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((category) => (
              <li key={category.id}>
                <Link
                  to="/produtos"
                  search={{ categoria: category.id }}
                  className="group block h-full overflow-hidden rounded-lg border bg-background transition-shadow hover:shadow-md"
                >
                  <img
                    src={category.image}
                    alt={category.imageAlt}
                    loading="lazy"
                    width={960}
                    height={720}
                    className="aspect-4/3 w-full object-cover"
                  />
                  <div className="p-5">
                    <h3 className="text-lg font-bold">{category.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {category.summary}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:underline">
                      Ver produtos <ArrowRight aria-hidden="true" className="size-4" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            Imagens ilustrativas das categorias.
          </p>
        </div>
      </section>

      {/* Seção 4: Fruta Brasileira */}
      <section className="bg-brand-green-soft">
        <div className="container-site grid items-center gap-8 py-14 sm:py-16 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-2xl">
            <Eyebrow className="text-brand-green">Parceria Fruta Brasileira</Eyebrow>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Qualidade e variedade com distribuição exclusiva Fruta Brasileira na nossa região de
              atuação.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              A {SITE.brand} trabalha com a distribuição exclusiva da marca Fruta Brasileira na
              sua região de atuação.
            </p>
          </div>
          <MediaSlot
            src={MEDIA.logoFrutaBrasileira}
            alt="Logotipo Fruta Brasileira"
            placeholder="Espaço reservado para o logotipo Fruta Brasileira"
            fit="contain"
            className="h-36 w-full border-brand-green/40 bg-card md:w-64"
          />
        </div>
      </section>

      {/* Seção 5: Diferenciais */}
      <section className="container-site py-14 sm:py-20">
        <SectionHeading eyebrow="Diferenciais" title="Por que comprar com a Donna Abelha" />
        <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {homeDifferentials.map((item, index) => (
            <li key={item.id} className="border-t-2 border-brand-gold pt-4">
              <span className="font-display text-sm font-bold text-brand-violet">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-1 text-lg font-bold">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.short}</p>
            </li>
          ))}
        </ol>
        <Link
          to="/empresa"
          hash="diferenciais"
          className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          Ver todos os diferenciais <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </section>

      {/* Seção 6: Operação e estoque */}
      <section className="border-t bg-card">
        <div className="container-site py-14 sm:py-20">
          <SectionHeading
            eyebrow="Operação e estoque"
            title="Nossa estrutura"
            description="Em breve, fotografias do nosso estoque e da nossa estrutura."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {MEDIA.operationPhotos.map((photo, index) => (
              <MediaSlot
                key={index}
                src={photo}
                alt={`Estoque e estrutura da ${SITE.brand} — fotografia ${index + 1}`}
                placeholder="Espaço reservado para fotografia do estoque"
                className="aspect-4/3 w-full"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Seção 7: Chamada comercial */}
      <CtaBand
        title="Encontre os produtos ideais para o seu negócio."
        text="Consulte nosso catálogo e converse com nossa equipe para conhecer os produtos e as condições de fornecimento."
        buttonLabel="Fale com um vendedor"
        message={MESSAGES.seller}
      />
    </>
  );
}
