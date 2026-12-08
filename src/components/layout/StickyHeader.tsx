"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, Sparkles, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ActionLink } from "@/components/ui/Button";

const NAV_LINKS = [
  { label: "Serviços", href: "/#servicos" },
  { label: "Antes e Depois", href: "/#antes-e-depois" },
  { label: "Diferenciais", href: "/#diferenciais" },
  { label: "Depoimentos", href: "/#depoimentos" },
  { label: "Dúvidas Frequentes", href: "/#faq" },
] as const;

export function StickyHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const whatsappUrl = buildWhatsAppUrl();

  useEffect(() => {
    if (!mobileOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-outline-subtle bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-[80rem] items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-navy-authority focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hygiene-cyan rounded-md"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-navy-authority text-on-navy-authority">
            <Sparkles className="h-5 w-5 text-whatsapp-emerald" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-extrabold tracking-tight text-navy-authority">
              {siteConfig.name}
            </span>
            <span className="text-[0.6875rem] font-semibold uppercase tracking-wider text-hygiene-cyan-text">
              Limpeza Técnica • DDD {siteConfig.ddd}
            </span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-on-surface-muted hover:text-navy-authority transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center">
          <ActionLink href={whatsappUrl} external variant="whatsapp" size="md">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Solicitar Orçamento</span>
          </ActionLink>
        </div>

        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-outline-subtle bg-surface-subtle text-navy-authority lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navegação mobile"
          className="border-t border-outline-subtle bg-surface px-4 pb-6 pt-4 shadow-md lg:hidden"
        >
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-3 py-3 text-base font-semibold text-navy-authority hover:bg-surface-subtle"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t border-outline-subtle">
            <ActionLink
              href={whatsappUrl}
              external
              variant="whatsapp"
              size="lg"
              className="w-full"
              onClick={() => setMobileOpen(false)}
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Orçamento Rápido no WhatsApp</span>
            </ActionLink>
          </div>
        </nav>
      )}
    </header>
  );
}
