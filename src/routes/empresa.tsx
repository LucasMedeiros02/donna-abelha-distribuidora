import { createFileRoute, Link } from "@tanstack/react-router";

import { MediaSlot } from "@/components/site/MediaSlot";
import { CtaBand, Eyebrow, PageHeader, SectionHeading } from "@/components/site/Sections";
import { buttonVariants } from "@/components/ui/button";
import { CATEGORIES } from "@/data/catalog";
import { DIFFERENTIALS } from "@/data/differentials";
import { MEDIA } from "@/data/media";
import { SEGMENTS, SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { MESSAGES } from "@/lib/whatsapp";

export const Route = createFileRoute("/empresa")({
  head: () => ({
    meta: pageMeta(
      "A empresa | Donna Abelha · CMF Distribuidora",
      "Conheça a Donna Abelha, marca comercial da CMF Distribuidora, em Iraquara, Bahia: distribuição exclusiva Fruta Brasileira, variedade de produtos, atendimento personalizado e agilidade nas entregas.",
    ),
  }),
  component: EmpresaPage,
});

function EmpresaPage() {
  // A distribuição exclusiva já tem seção própria (Fruta Brasileira).
  const differentials = DIFFERENTIALS.filter((item) => item.id !== "exclusividade");

  return (
    <>
      <PageHeader
        eyebrow="A empresa"
        title="Donna Abelha, a marca comercial da CMF Distribuidora"
        description="Distribuição de açaí, cremes de frutas, iogurte grego, gelatos e complementos para estabelecimentos do segmento alimentício."
      />

      <section className="container-site grid gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading eyebrow="Apresentação" title="Quem é a Donna Abelha" />
          <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              A {SITE.brand} é uma distribuidora sediada em {SITE.location}, voltada ao
              fornecimento de produtos para negócios do segmento alimentício.
            </p>
            <p>
              Trabalhamos com açaí, cremes de frutas, iogurte grego, gelatos e complementos,
              reunindo em um só fornecedor os itens de que açaiterias, sorveterias e outros
              estabelecimentos precisam.
            </p>
          </div>
        </div>
        <div className="rounded-lg border bg-card p-6">
          <Eyebrow>Identificação empresarial</Eyebrow>
          <h2 className="mt-2 text-xl font-bold">{SITE.company}</h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {SITE.brand} é a marca comercial; {SITE.company} é a identificação institucional da
            empresa.
          </p>
          <dl className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm">
            <dt className="font-semibold">Localização</dt>
            <dd className="text-muted-foreground">{SITE.location}</dd>
            <dt className="font-semibold">Atendimento</dt>
            <dd className="text-muted-foreground">{SITE.hours}</dd>
          </dl>
          <MediaSlot
            src={MEDIA.logoCmf}
            alt={`Logotipo ${SITE.company}`}
            placeholder="Espaço reservado para o logotipo CMF Distribuidora"
            fit="contain"
            className="mt-6 h-24 w-full"
          />
        </div>
      </section>

      <section className="border-y bg-card">
        <div className="container-site py-14 sm:py-20">
          <SectionHeading eyebrow="História" title="Nossa trajetória" />
          {MEDIA.companyHistory ? (
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
              {MEDIA.companyHistory}
            </p>
          ) : (
            <div
              data-placeholder="tempo-de-mercado"
              className="mt-6 max-w-3xl rounded-lg border border-dashed border-input bg-secondary/60 p-6 text-sm text-muted-foreground"
            >
              Espaço reservado para a história da empresa e o tempo de mercado, a serem informados
              pela {SITE.brand}.
            </div>
          )}
        </div>
      </section>

      <section className="container-site grid gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Atuação comercial"
            title="Para quem fornecemos"
            description={SITE.deliveryNote}
          />
        </div>
        <ul className="grid gap-x-8 gap-y-3 text-base sm:grid-cols-2">
          {SEGMENTS.map((segment) => (
            <li key={segment} className="border-b pb-3 font-medium last:sm:col-span-2">
              {segment}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-brand-green-soft">
        <div className="container-site grid items-center gap-8 py-14 sm:py-16 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-2xl">
            <Eyebrow className="text-brand-green">Parceria</Eyebrow>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Fruta Brasileira</h2>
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

      <section id="diferenciais" className="container-site py-14 sm:py-20">
        <SectionHeading
          eyebrow="Diferenciais"
          title="Um fornecedor próximo do seu negócio"
          description="O que oferecemos a açaiterias, sorveterias e outros estabelecimentos do segmento alimentício."
        />
        <ol className="mt-8 grid gap-5 md:grid-cols-2">
          {differentials.map((item, index) => (
            <li
              key={item.id}
              className="rounded-lg border bg-card p-5 last:odd:md:col-span-2 sm:p-6"
            >
              <span className="font-display text-sm font-bold text-brand-violet">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-1 text-lg font-bold sm:text-xl">{item.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{item.text}</p>
              {item.id === "variedade" ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {CATEGORIES.map((category) => (
                    <li key={category.id}>
                      <Link
                        to="/produtos"
                        search={{ categoria: category.id }}
                        className={buttonVariants({ variant: "outline", size: "touch" })}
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

      <section className="container-site py-14 sm:py-20">
        <SectionHeading
          eyebrow="Estoque e operação"
          title="Nossa estrutura"
          description="Em breve, fotografias do nosso estoque e da nossa operação."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {MEDIA.operationPhotos.map((photo, index) => (
            <MediaSlot
              key={index}
              src={photo}
              alt={`Estoque e operação da ${SITE.brand} — fotografia ${index + 1}`}
              placeholder="Espaço reservado para fotografia do estoque e da operação"
              className="aspect-4/3 w-full"
            />
          ))}
        </div>
      </section>

      <CtaBand
        title="Seja nosso parceiro."
        text="Converse com nossa equipe para conhecer os produtos e as condições de fornecimento para o seu estabelecimento."
        buttonLabel="Seja nosso parceiro"
        message={MESSAGES.partner}
      />
    </>
  );
}
