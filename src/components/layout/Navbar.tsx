"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Logo } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ButtonLink } from "@/components/ui/Button";
import { isActiveRoute, mainNavigation } from "@/config/navigation";
import { getWhatsAppEnquiryLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Floating ivory navigation. A soft, rounded bar sits above the page at every
 * scroll position; the shadow deepens once the page moves. The mobile menu is
 * a bright botanical sheet rather than a dark overlay.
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
    const handleScroll = () => setScrolled(window.scrollY > 24);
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

    // Keep the page behind the full-screen menu out of the focus order and
    // accessibility tree while the menu is open.
    const main = document.getElementById("main-content");
    const footer = document.querySelector<HTMLElement>("[data-site-footer]");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");

    const focusTimer = window.setTimeout(() => {
      const firstLink = menuRef.current?.querySelector<HTMLElement>("a");
      firstLink?.focus({ preventScroll: true });
    }, 160);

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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="mx-auto w-full max-w-site">
        <div
          className={cn(
            "relative z-50 rounded-[1.25rem] border bg-cream-light/95 backdrop-blur-xl transition-shadow duration-500 ease-silk",
            scrolled
              ? "border-forest/15 shadow-[0_20px_54px_-30px_rgba(36,92,56,0.45)]"
              : "border-forest/10 shadow-[0_12px_36px_-30px_rgba(36,92,56,0.3)]",
          )}
        >
          <div className="relative z-50 flex h-16 items-center justify-between gap-4 px-4 sm:px-5 lg:h-[4.5rem] lg:px-6">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
              className="relative z-10 shrink-0"
            >
              <Logo tone="dark" priority />
            </motion.div>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center justify-center xl:flex"
            >
              {mainNavigation.map((item) => {
                const active = isActiveRoute(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative px-2.5 py-3 text-[0.625rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 xl:px-3.5",
                      active
                        ? "text-forest-deep"
                        : "text-ink/65 hover:text-forest-deep",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "lime-signal absolute left-1/2 top-0 size-1 -translate-x-1/2 rounded-full transition-opacity duration-300",
                        active ? "opacity-100" : "opacity-0",
                      )}
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-2.5 bottom-0.5 h-[2px] origin-left rounded-full bg-gold transition-transform duration-500 ease-silk xl:inset-x-3.5",
                        active
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="relative z-10 flex items-center gap-2.5">
              <ButtonLink
                href={whatsapp.href}
                external={whatsapp.external}
                variant="forest"
                size="sm"
                showArrow={false}
                icon={<WhatsAppIcon className="size-3.5" />}
                className="hidden md:inline-flex"
                aria-label="WhatsApp enquiry"
                title={
                  whatsapp.external
                    ? undefined
                    : "The WhatsApp number is being confirmed. This opens the contact page."
                }
              >
                <span className="hidden xl:inline">WhatsApp Enquiry</span>
                <span className="xl:hidden">WhatsApp</span>
              </ButtonLink>

              <ButtonLink
                href={whatsapp.href}
                external={whatsapp.external}
                variant="forest"
                size="sm"
                showArrow={false}
                icon={<WhatsAppIcon className="size-4" />}
                className="w-10 px-0 md:hidden"
                aria-label="WhatsApp enquiry"
              >
                <span className="sr-only">WhatsApp enquiry</span>
              </ButtonLink>

              <button
                ref={triggerRef}
                type="button"
                onClick={() => setOpen((current) => !current)}
                aria-expanded={open}
                aria-controls="mobile-navigation"
                aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                className="relative flex size-11 flex-col items-center justify-center gap-[5px] rounded-full border border-forest/15 bg-white text-forest-deep transition-colors duration-300 hover:border-forest/40 hover:bg-sage-light xl:hidden"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "block h-px w-4 bg-current transition-transform duration-500 ease-silk",
                    open && "translate-y-[3px] rotate-45",
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "block h-px w-4 bg-current transition-transform duration-500 ease-silk",
                    open && "-translate-y-[3px] -rotate-45",
                  )}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            className="fixed inset-0 z-40 flex h-[100svh] flex-col overflow-y-auto overscroll-contain bg-cream pt-24 xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div className="absolute -right-24 -top-20 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.18),transparent_65%)]" />
              <div className="absolute -bottom-32 -left-24 size-[28rem] rounded-full bg-sage/60 blur-3xl" />
              <div className="absolute right-[-10%] top-[20%] h-[65%] w-[55%] text-forest opacity-[0.06]">
                <svg
                  viewBox="0 0 240 520"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.75"
                  className="h-full w-full"
                >
                  <path d="M121 505c9-82-15-143-2-214 12-66 44-119 29-218" />
                  <path d="M122 449c-23-30-57-39-83-22 17 26 51 35 83 22Z" />
                  <path d="M120 392c29-31 68-37 94-17-20 27-58 34-94 17Z" />
                  <path d="M121 334c-26-29-62-35-87-15 19 26 55 32 87 15Z" />
                  <path d="M126 274c28-27 64-29 86-7-20 24-55 27-86 7Z" />
                  <path d="M136 214c-20-26-51-34-74-18 14 24 45 33 74 18Z" />
                  <path d="M145 158c23-22 53-24 72-6-16 21-46 24-72 6Z" />
                  <path d="M153 108c-16-22-42-30-61-17 11 20 36 28 61 17Z" />
                </svg>
              </div>
            </div>

            <div
              ref={menuRef}
              className="container-site relative flex flex-1 flex-col justify-between pb-8 pt-4 sm:pt-8"
            >
              <nav aria-label="Mobile navigation" className="pt-4 sm:pt-8">
                <ul className="border-t border-forest/10">
                  {mainNavigation.map((item, index) => {
                    const active = isActiveRoute(pathname, item.href);
                    return (
                      <motion.li
                        key={item.href}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.6,
                          delay: 0.06 + index * 0.055,
                          ease: EASE,
                        }}
                        className="border-b border-forest/10"
                      >
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="group flex items-center gap-4 py-4 sm:py-5"
                        >
                          <span
                            className={cn(
                              "relative flex w-5 shrink-0 items-center justify-center font-sans text-[0.5rem] font-semibold tracking-[0.15em]",
                              active ? "text-forest" : "text-gold-dark/90",
                            )}
                          >
                            {item.index}
                            <span
                              aria-hidden="true"
                              className={cn(
                                "absolute -right-1 top-0 size-1 rounded-full transition-opacity duration-300",
                                active ? "lime-signal opacity-100" : "opacity-0",
                              )}
                            />
                          </span>
                          <span
                            className={cn(
                              "font-display text-[1.9rem] leading-none tracking-[-0.02em] transition-colors duration-300 sm:text-[2.4rem]",
                              active
                                ? "text-forest"
                                : "text-forest-deep group-hover:text-forest",
                            )}
                          >
                            {item.label}
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="ml-auto size-5 shrink-0 text-forest/45 transition-all duration-500 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest"
                            strokeWidth={1.25}
                          />
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.42,
                }}
                className="mt-10 space-y-5"
              >
                <ButtonLink
                  href={whatsapp.href}
                  external={whatsapp.external}
                  variant="forest"
                  size="lg"
                  icon={<WhatsAppIcon className="size-4" />}
                  className="w-full sm:w-auto"
                  onClick={() => setOpen(false)}
                >
                  WhatsApp Enquiry
                </ButtonLink>

                <div className="flex flex-col gap-2.5 text-[0.6875rem] leading-relaxed text-ink/70">
                  <p className="max-w-xs">
                    Product questions, prices and availability — the team is
                    here to help.
                  </p>
                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-2 text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-forest-deep transition-colors hover:text-forest"
                  >
                    <span className="lime-signal size-1 rounded-full" aria-hidden="true" />
                    Contact the team
                  </Link>
                  <p className="text-[0.625rem] uppercase tracking-[0.2em] text-ink/60">
                    Official details being confirmed
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
