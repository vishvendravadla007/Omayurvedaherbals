"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Logo } from "@/components/brand/Logo";
import { CartLink } from "@/components/cart/CartLink";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ButtonLink } from "@/components/ui/Button";
import { isActiveRoute, mainNavigation } from "@/config/navigation";
import { getWhatsAppEnquiryLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type NavbarProps = {
  businessName?: string;
  logoUrl?: string;
  whatsappNumber?: string;
  phoneDisplay?: string;
};

/**
 * Clean commercial sticky header: OM AYURVEDA HERBALS logo, core navigation
 * links, and direct WhatsApp ordering trigger (no member/franchise logins).
 */
export function Navbar({
  businessName,
  logoUrl,
  whatsappNumber,
  phoneDisplay = "+91 98488 78029",
}: NavbarProps = {}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Apply the active navigation state only after hydration so the prerendered
  // HTML and the first client render always produce identical markup.
  const activePathname = mounted ? pathname : null;

  const whatsapp = getWhatsAppEnquiryLink({
    context: "your Ayurvedic and herbal products",
    whatsappNumber,
    businessName,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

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
        "sticky top-0 z-50 border-b border-forest/10 bg-white/95 backdrop-blur-md transition-shadow duration-150",
        scrolled && "shadow-sm",
      )}
    >
      <div className="container-site flex h-16 items-center justify-between gap-2 sm:h-[4.5rem] sm:gap-4">
        <Logo size="sm" priority src={logoUrl} alt={businessName} />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {mainNavigation.map((item) => {
            const active =
              activePathname !== null &&
              isActiveRoute(activePathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative whitespace-nowrap py-2 text-sm font-medium transition-colors duration-150",
                  active
                    ? "text-forest"
                    : "text-ink/80 hover:text-forest",
                )}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-forest"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <CartLink />

          <ButtonLink
            href={whatsapp.href}
            external={whatsapp.external}
            variant="forest"
            size="sm"
            icon={<WhatsAppIcon className="size-4" />}
            aria-label="Order on WhatsApp"
            className="hidden whitespace-nowrap sm:inline-flex"
          >
            Order on WhatsApp
          </ButtonLink>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-forest/20 bg-white text-forest transition-colors hover:border-forest lg:hidden"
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
          className="fixed inset-x-0 top-16 z-40 flex h-[calc(100svh-4rem)] flex-col justify-between overflow-y-auto border-t border-forest/10 bg-cream px-5 py-6 sm:top-[4.5rem] sm:h-[calc(100svh-4.5rem)] lg:hidden"
        >
          <nav aria-label="Mobile navigation">
            <ul className="divide-y divide-forest/10 border-y border-forest/10">
              {mainNavigation.map((item) => {
                const active =
                  activePathname !== null &&
                  isActiveRoute(activePathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center justify-between py-3.5 text-base font-medium transition-colors",
                        active ? "text-forest" : "text-ink hover:text-forest",
                      )}
                    >
                      <span>{item.label}</span>
                      {active ? (
                        <span className="size-2 rounded-full bg-forest" aria-hidden="true" />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-8 space-y-3 border-t border-forest/10 pt-5">
            <div className="grid grid-cols-2 gap-2.5">
              <ButtonLink
                href="/cart"
                variant="outline"
                size="lg"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                View Cart
              </ButtonLink>
              <ButtonLink
                href="/checkout"
                variant="gold"
                size="lg"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Checkout
              </ButtonLink>
            </div>
            <ButtonLink
              href={whatsapp.href}
              external={whatsapp.external}
              variant="forest"
              size="lg"
              icon={<WhatsAppIcon className="size-4" />}
              className="w-full"
              onClick={() => setOpen(false)}
            >
              Order on WhatsApp
            </ButtonLink>
            <p className="text-center text-xs text-ink-muted">
              Direct WhatsApp orders &amp; product enquiries: {phoneDisplay}
            </p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
