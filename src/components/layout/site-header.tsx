"use client";

import {
  ChevronRight,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Logo } from "@/components/ui/logo";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const enquiryHref = whatsappUrl(siteConfig.contact.defaultMessage);

  return (
    <>
      <div className="border-b border-line/60 bg-sage-light/55 text-forest-soft">
        <div className="container flex h-9 items-center justify-between gap-4 text-[11px] tracking-[0.01em]">
          <p className="truncate">
            Ayurvedic wellness, presented from Nizamabad, Telangana
          </p>
          <div className="hidden items-center gap-5 sm:flex">
            <a
              href={`tel:${siteConfig.contact.phoneHref}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-ink"
            >
              <Phone size={12} aria-hidden="true" className="text-gold-ink" />
              {siteConfig.contact.phoneLocal}
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-ink"
            >
              <Mail size={12} aria-hidden="true" className="text-gold-ink" />
              {siteConfig.contact.email}
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-line/70 bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/85">
        <div className="container flex h-[72px] items-center justify-between gap-4 lg:h-[84px]">
          <Logo priority />

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {siteConfig.navigation.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative px-3 py-2 text-[13.5px] font-semibold tracking-[0.005em] transition-colors hover:text-forest-deep after:absolute after:-bottom-0.5 after:left-3 after:right-3 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-200 hover:after:scale-x-100",
                    active ? "text-forest-deep after:scale-x-100" : "text-forest-soft",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <ButtonLink
              href={enquiryHref}
              external
              size="sm"
              ariaLabel="Enquire on WhatsApp"
              className="gap-2 px-5"
            >
              <MessageCircle size={15} aria-hidden="true" />
              WhatsApp
            </ButtonLink>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 text-forest transition-colors hover:bg-sage-light/70 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>

        {open ? (
          <div
            id="mobile-navigation"
            className="max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-line/70 bg-cream lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="container py-2">
              {siteConfig.navigation.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between border-b border-line/60 py-4 text-[15px] font-semibold transition-colors last:border-b-0",
                      active ? "text-forest-deep" : "text-forest-soft",
                    )}
                  >
                    {item.label}
                    <ChevronRight
                      size={16}
                      aria-hidden="true"
                      className="text-gold-ink"
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="container space-y-3 pb-6 pt-2">
              <a
                href={enquiryHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className={buttonClass("primary", "md", "w-full")}
              >
                <MessageCircle size={16} aria-hidden="true" />
                Enquire on WhatsApp
              </a>
              <div className="flex flex-col gap-2 rounded-2xl border border-line/70 bg-ivory p-4 text-[13px] text-muted">
                <a
                  href={`tel:${siteConfig.contact.phoneHref}`}
                  className="inline-flex items-center gap-2 text-forest"
                >
                  <Phone size={14} aria-hidden="true" />
                  {siteConfig.contact.phoneDisplay}
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 break-all text-forest"
                >
                  <Mail size={14} aria-hidden="true" />
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
