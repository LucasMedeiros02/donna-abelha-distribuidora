import { Link } from "@tanstack/react-router";

import { BrandMark } from "@/components/site/BrandMark";
import { NAV_ITEMS, SITE } from "@/data/site";
import { MESSAGES, whatsappUrl } from "@/lib/whatsapp";

const linkClass =
  "inline-flex min-h-11 items-center rounded-sm underline-offset-4 hover:text-brand-gold hover:underline sm:min-h-0 sm:py-1";

export function Footer() {
  return (
    <footer className="on-dark bg-brand-graphite text-primary-foreground">
      <div className="container-site grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <BrandMark />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/75">
            Distribuição de açaí, cremes de frutas, iogurte grego e gelatos para estabelecimentos
            do segmento alimentício.
          </p>
        </div>

        <nav aria-label="Navegação do rodapé">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-gold">
            Navegação
          </h2>
          <ul className="mt-3 text-sm sm:space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-gold">
            Contato
          </h2>
          <ul className="mt-3 text-sm sm:space-y-1">
            <li>
              <a
                href={whatsappUrl(MESSAGES.quote)}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                WhatsApp comercial: {SITE.whatsappPrimary.display}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl(MESSAGES.quote, SITE.whatsappSecondary.number)}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                WhatsApp: {SITE.whatsappSecondary.display}
              </a>
            </li>
            {SITE.instagram.map((profile) => (
              <li key={profile.handle}>
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Instagram: {profile.handle}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-gold">
            Atendimento
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/85">
            <li>{SITE.location}</li>
            <li>{SITE.hours}</li>
            <li>{SITE.deliveryNote}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <p className="container-site py-5 pr-20 text-xs text-primary-foreground/65">
          {SITE.brand} · {SITE.company} · {SITE.location}
        </p>
      </div>
    </footer>
  );
}
