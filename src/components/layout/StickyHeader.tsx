"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { TrackedWhatsAppLink } from "@/components/analytics/TrackedWhatsAppLink";
import { siteConfig } from "@/config/site";
import { resolveHeaderContext } from "@/lib/navigation";

export function StickyHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const { navLinks, whatsappUrl, serviceName, cityName } = resolveHeaderContext(pathname);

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
          className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hygiene-cyan"
        >
          <Image
            src={siteConfig.logo.defaultSrc}
            alt={siteConfig.logo.alt}
            width={100}
            height={56}
            priority
            className="h-[3.5rem] w-auto object-contain"
          />
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-7">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-semibold text-on-surface-muted hover:text-navy-authority transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center">
          <TrackedWhatsAppLink
            href={whatsappUrl}
            ctaLocation="header"
            serviceName={serviceName}
            cityName={cityName}
            variant="whatsapp"
            size="md"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Solicitar Orçamento</span>
          </TrackedWhatsAppLink>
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
            {navLinks.map((item) => (
              <li key={item.label}>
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
            <TrackedWhatsAppLink
              href={whatsappUrl}
              ctaLocation="header_mobile"
              serviceName={serviceName}
              cityName={cityName}
              variant="whatsapp"
              size="lg"
              className="w-full"
              onClick={() => setMobileOpen(false)}
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Orçamento Rápido no WhatsApp</span>
            </TrackedWhatsAppLink>
          </div>
        </nav>
      )}
    </header>
  );
}
