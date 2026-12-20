import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { BrandMark } from "@/components/site/BrandMark";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { NAV_ITEMS } from "@/data/site";
import { MESSAGES } from "@/lib/whatsapp";

const linkClass =
  "rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-accent-foreground";
const activeClass = "bg-accent text-accent-foreground";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });

  // Nunca fica preso aberto: fecha ao trocar de página.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Enquanto aberto: trava a rolagem do fundo, fecha com Esc e ao passar para tela larga.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="container-site flex h-16 items-center justify-between gap-3">
        <Link
          to="/"
          className="min-w-0 rounded-md text-primary"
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

        <div className="flex shrink-0 items-center gap-2">
          <WhatsAppLink message={MESSAGES.quote} className="hidden sm:inline-flex">
            Solicitar orçamento
          </WhatsAppLink>
          <button
            type="button"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md border border-input bg-card px-3 text-sm font-semibold text-foreground lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
            <span aria-hidden="true">Menu</span>
          </button>
        </div>
      </div>

      {open ? (
        <>
          {/* Toque fora do menu fecha. */}
          <div
            data-testid="menu-fundo"
            aria-hidden="true"
            className="absolute inset-x-0 top-full h-dvh bg-brand-graphite/50 lg:hidden"
            onClick={() => setOpen(false)}
          />
          <nav
            id="menu-mobile"
            aria-label="Navegação principal (celular)"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t bg-background shadow-lg lg:hidden"
          >
            <div className="container-site flex flex-col gap-1 py-3">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`${linkClass} flex min-h-12 items-center text-base`}
                  activeProps={{ className: activeClass, "aria-current": "page" }}
                  activeOptions={{ exact: true, includeSearch: false }}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <WhatsAppLink message={MESSAGES.quote} size="xl" className="mt-2 w-full sm:hidden">
                Solicitar orçamento
              </WhatsAppLink>
            </div>
          </nav>
        </>
      ) : null}
    </header>
  );
}
