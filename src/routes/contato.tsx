import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { PageHeader } from "@/components/site/Sections";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SITE } from "@/data/site";
import { buildQuoteMessage, quoteSchema, type QuoteInput } from "@/lib/quote";
import { pageMeta } from "@/lib/seo";
import { MESSAGES, whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: pageMeta(
      "Contato e orçamento | Donna Abelha Distribuidora",
      "Fale com a Donna Abelha em Iraquara, Bahia. Solicite um orçamento pelo WhatsApp (75) 99860-3155. Atendimento de segunda a sexta, das 8h às 18h.",
    ),
  }),
  component: ContatoPage,
});

type Field = keyof QuoteInput;

const EMPTY: QuoteInput = {
  nome: "",
  estabelecimento: "",
  cidade: "",
  telefone: "",
  produtos: "",
  mensagem: "",
};

const FIELDS: {
  name: Field;
  label: string;
  required: boolean;
  multiline?: boolean;
  type?: string;
  autoComplete?: string;
  maxLength: number;
  placeholder?: string;
}[] = [
  { name: "nome", label: "Nome", required: true, autoComplete: "name", maxLength: 80 },
  {
    name: "estabelecimento",
    label: "Nome do estabelecimento",
    required: true,
    autoComplete: "organization",
    maxLength: 100,
  },
  { name: "cidade", label: "Cidade", required: true, autoComplete: "address-level2", maxLength: 80 },
  {
    name: "telefone",
    label: "Telefone",
    required: true,
    type: "tel",
    autoComplete: "tel",
    maxLength: 25,
    placeholder: "(75) 90000-0000",
  },
  {
    name: "produtos",
    label: "Produtos de interesse",
    required: true,
    multiline: true,
    maxLength: 500,
    placeholder: "Ex.: açaí em caixa 5L, cremes, gelatos",
  },
  { name: "mensagem", label: "Mensagem (opcional)", required: false, multiline: true, maxLength: 800 },
];

function QuoteForm() {
  const [values, setValues] = useState<QuoteInput>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [openedUrl, setOpenedUrl] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = quoteSchema.safeParse(values);
    if (!result.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as Field | undefined;
        if (field && !next[field]) next[field] = issue.message;
      }
      setErrors(next);
      setOpenedUrl(null);
      const first = FIELDS.find((field) => next[field.name]);
      if (first) document.getElementById(`campo-${first.name}`)?.focus();
      return;
    }
    setErrors({});
    const url = whatsappUrl(buildQuoteMessage(result.data));
    setOpenedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-lg border bg-card p-5 sm:p-8">
      <h2 className="text-xl font-bold sm:text-2xl">Solicite um orçamento</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Preencha os dados e abriremos o WhatsApp com a mensagem pronta. O envio só acontece quando
        você confirmar dentro da conversa.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {FIELDS.map((field) => {
          const id = `campo-${field.name}`;
          const error = errors[field.name];
          const shared = {
            id,
            name: field.name,
            value: values[field.name],
            maxLength: field.maxLength,
            required: field.required,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `${id}-erro` : undefined,
            placeholder: field.placeholder,
          };
          return (
            <div key={field.name} className={field.multiline ? "sm:col-span-2" : undefined}>
              <Label htmlFor={id}>{field.label}</Label>
              {field.multiline ? (
                <Textarea
                  {...shared}
                  rows={field.name === "mensagem" ? 4 : 3}
                  onChange={(event) =>
                    setValues((prev) => ({ ...prev, [field.name]: event.target.value }))
                  }
                  className="mt-2 bg-background text-base"
                />
              ) : (
                <Input
                  {...shared}
                  type={field.type ?? "text"}
                  autoComplete={field.autoComplete}
                  onChange={(event) =>
                    setValues((prev) => ({ ...prev, [field.name]: event.target.value }))
                  }
                  className="mt-2 h-11 bg-background text-base"
                />
              )}
              {error ? (
                <p id={`${id}-erro`} className="mt-1.5 text-sm font-medium text-destructive">
                  {error}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      <Button type="submit" variant="whatsapp" size="xl" className="mt-6 w-full sm:w-auto">
        Continuar no WhatsApp
      </Button>

      <div role="status" aria-live="polite">
        {openedUrl ? (
          <p className="mt-4 rounded-md border border-brand-green/40 bg-brand-green-soft p-4 text-sm leading-relaxed">
            Abrimos o WhatsApp com a sua mensagem preenchida. Para concluir, confirme o envio
            dentro da conversa.{" "}
            <a
              href={openedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline underline-offset-4"
            >
              O WhatsApp não abriu? Abrir conversa
            </a>
          </p>
        ) : null}
      </div>
    </form>
  );
}

function ContatoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contato"
        title="Fale com a nossa equipe comercial"
        description="Solicite um orçamento, consulte produtos e conheça as condições de fornecimento para o seu estabelecimento."
      />

      <section className="container-site grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
        <div className="space-y-8">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-violet">
              WhatsApp comercial principal
            </h2>
            <p className="mt-2 font-display text-2xl font-bold">{SITE.whatsappPrimary.display}</p>
            <WhatsAppLink message={MESSAGES.quote} className="mt-3 w-full sm:w-auto">
              Conversar no WhatsApp
            </WhatsAppLink>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-violet">
              WhatsApp secundário
            </h2>
            <p className="mt-2 font-display text-xl font-bold">{SITE.whatsappSecondary.display}</p>
            <a
              href={whatsappUrl(MESSAGES.quote, SITE.whatsappSecondary.number)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-primary underline underline-offset-4"
            >
              Conversar pelo número secundário
            </a>
          </div>

          <dl className="space-y-6">
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wider text-brand-violet">
                Instagram
              </dt>
              {SITE.instagram.map((profile) => (
                <dd key={profile.handle} className="mt-1">
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center rounded-sm font-medium text-primary underline underline-offset-4"
                  >
                    {profile.handle}
                  </a>
                </dd>
              ))}
            </div>
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wider text-brand-violet">
                Localização
              </dt>
              <dd className="mt-1">{SITE.location}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wider text-brand-violet">
                Horário de atendimento
              </dt>
              <dd className="mt-1">{SITE.hours}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wider text-brand-violet">
                Entregas
              </dt>
              <dd className="mt-1">{SITE.deliveryNote}</dd>
            </div>
          </dl>
        </div>

        <QuoteForm />
      </section>
    </>
  );
}
