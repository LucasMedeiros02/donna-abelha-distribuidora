import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { BrandMark } from "@/components/site/BrandMark";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { NAV_ITEMS } from "@/data/site";
import { MESSAGES } from "@/lib/whatsapp";

const linkClass =
  "rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-accent-foreground";
const activeClass = "bg-accent text-accent-foreground";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm">
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="rounded-md text-primary"
          aria-label="Donna Abelha — página inicial"
          onClick={() => setOpen(false)}
        >
          <BrandMark />
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={linkClass}
              activeProps={{ className: activeClass, "aria-current": "page" }}
              activeOptions={{ exact: true, includeSearch: false }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppLink message={MESSAGES.quote} className="hidden sm:inline-flex">
            Solicitar orçamento
          </WhatsAppLink>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md border bg-card text-foreground lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="menu-mobile"
          aria-label="Navegação principal (celular)"
          className="border-t bg-background lg:hidden"
        >
          <div className="container-site flex flex-col gap-1 py-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`${linkClass} flex min-h-11 items-center text-base`}
                activeProps={{ className: activeClass, "aria-current": "page" }}
                activeOptions={{ exact: true, includeSearch: false }}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <WhatsAppLink message={MESSAGES.quote} className="mt-2 sm:hidden">
              Solicitar orçamento
            </WhatsAppLink>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
