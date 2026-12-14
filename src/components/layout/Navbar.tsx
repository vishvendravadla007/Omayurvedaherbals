"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Logo } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ButtonLink } from "@/components/ui/Button";
import { isActiveRoute, mainNavigation } from "@/config/navigation";
import { getWhatsAppEnquiryLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/**
 * Clean sticky navigation bar on an ivory/white surface.
 * Desktop navigation is shown from `md` (768px+) upward so tablet and laptop
 * visitors can navigate directly without opening a drawer.
 */
export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const whatsapp = getWhatsAppEnquiryLink({
    context: "your Ayurvedic and herbal products",
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const main = document.getElementById("main-content");
    const footer = document.querySelector<HTMLElement>("[data-site-footer]");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");

    const focusTimer = window.setTimeout(() => {
      const firstLink = menuRef.current?.querySelector<HTMLElement>("a");
      firstLink?.focus({ preventScroll: true });
    }, 80);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-forest/10 bg-cream-light/95 backdrop-blur-md transition-shadow duration-200",
        scrolled && "shadow-[0_8px_24px_-18px_rgba(41,45,41,0.22)]",
      )}
    >
      <div className="container-site flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <Logo size="sm" priority />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {mainNavigation.map((item) => {
            const active = isActiveRoute(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-2 text-sm font-medium transition-colors duration-200",
                  active
                    ? "text-forest"
                    : "text-ink/75 hover:text-forest",
                )}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-gold"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <ButtonLink
            href={whatsapp.href}
            external={whatsapp.external}
            variant="forest"
            size="sm"
            icon={<WhatsAppIcon className="size-4" />}
            aria-label="WhatsApp enquiry"
            title={
              whatsapp.external
                ? undefined
                : "The WhatsApp number is being confirmed. This opens the contact page."
            }
            className="hidden sm:inline-flex"
          >
            Enquire
          </ButtonLink>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex size-10 items-center justify-center rounded-full border border-forest/20 bg-white text-forest transition-colors hover:border-forest md:hidden"
          >
            {open ? (
              <X className="size-5" aria-hidden="true" strokeWidth={1.75} />
            ) : (
              <Menu className="size-5" aria-hidden="true" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-navigation"
          ref={menuRef}
          className="fixed inset-x-0 top-16 z-40 flex h-[calc(100svh-4rem)] flex-col justify-between overflow-y-auto border-t border-forest/10 bg-cream px-5 py-6 sm:top-[4.5rem] sm:h-[calc(100svh-4.5rem)] md:hidden"
        >
          <nav aria-label="Mobile navigation">
            <ul className="divide-y divide-forest/10 border-y border-forest/10">
              {mainNavigation.map((item) => {
                const active = isActiveRoute(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center justify-between py-4 text-lg font-medium transition-colors",
                        active ? "text-forest" : "text-ink hover:text-forest",
                      )}
                    >
                      <span>{item.label}</span>
                      {active ? (
                        <span className="size-2 rounded-full bg-gold" aria-hidden="true" />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-8 space-y-4 border-t border-forest/10 pt-6">
            <ButtonLink
              href={whatsapp.href}
              external={whatsapp.external}
              variant="forest"
              size="lg"
              icon={<WhatsAppIcon className="size-4" />}
              className="w-full"
              onClick={() => setOpen(false)}
            >
              WhatsApp Enquiry
            </ButtonLink>
            <p className="text-center text-xs leading-relaxed text-ink-muted">
              Ask about products, prices, or label details.
            </p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
