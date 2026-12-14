import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "gold"
  | "forest"
  | "light"
  | "outline"
  | "outlineLight"
  | "ghost"
  | "whatsapp";

export type ButtonSize = "sm" | "md" | "lg";

type SharedStyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  icon?: ReactNode;
  showArrow?: boolean;
};

export function buttonStyles({
  variant = "gold",
  size = "md",
  className,
}: SharedStyleProps) {
  return cn(
    "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-sans text-[0.6875rem] font-semibold uppercase tracking-label transition-[color,background-color,border-color,transform,box-shadow] duration-500 ease-silk",
    "disabled:pointer-events-none disabled:opacity-50",
    "active:scale-[0.985]",
    size === "sm" && "h-10 px-5 text-[0.625rem]",
    size === "md" && "h-12 px-7",
    size === "lg" && "h-14 px-8 sm:px-9",
    variant === "gold" &&
      "bg-gold text-forest-deep shadow-[0_16px_38px_-20px_rgba(229,184,75,0.9)] hover:bg-gold-light hover:shadow-[0_20px_44px_-18px_rgba(229,184,75,0.75)]",
    variant === "forest" &&
      "bg-forest text-cream shadow-[0_18px_40px_-22px_rgba(36,92,56,0.75)] hover:bg-forest-deep hover:shadow-[0_22px_46px_-20px_rgba(36,92,56,0.65)]",
    variant === "light" && "bg-cream text-forest-deep hover:bg-white",
    variant === "outline" &&
      "border border-forest/30 bg-transparent text-forest-deep hover:border-forest hover:bg-forest hover:text-cream",
    variant === "outlineLight" &&
      "border border-cream/35 bg-cream/[0.06] text-cream backdrop-blur-sm hover:border-gold hover:bg-cream/[0.12] hover:text-gold-light",
    variant === "ghost" &&
      "h-auto rounded-none px-0 text-current hover:text-gold-dark",
    variant === "whatsapp" &&
      "border border-forest/25 bg-forest/[0.04] text-forest-deep hover:border-forest hover:bg-forest hover:text-cream",
    className,
  );
}

type ButtonContentProps = {
  children: ReactNode;
  icon?: ReactNode;
  showArrow?: boolean;
};

function ButtonContent({ children, icon, showArrow }: ButtonContentProps) {
  return (
    <>
      {icon ? (
        <span className="flex size-4 shrink-0 items-center justify-center">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
      {showArrow ? (
        <ArrowUpRight
          className="size-4 shrink-0 transition-transform duration-500 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
          strokeWidth={1.5}
        />
      ) : null}
    </>
  );
}

type ButtonLinkProps = SharedStyleProps & {
  href: string;
  children: ReactNode;
  external?: boolean;
  target?: string;
  rel?: string;
  onClick?: () => void;
  "aria-label"?: string;
  title?: string;
  prefetch?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "gold",
  size = "md",
  className,
  icon,
  showArrow = true,
  external = false,
  target,
  rel,
  onClick,
  prefetch,
  ...rest
}: ButtonLinkProps) {
  const classes = buttonStyles({ variant, size, className });
  const content = (
    <ButtonContent icon={icon} showArrow={showArrow}>
      {children}
    </ButtonContent>
  );

  if (external || href.startsWith("http")) {
    return (
      <a
        href={href}
        className={classes}
        target={target ?? "_blank"}
        rel={rel ?? "noopener noreferrer"}
        onClick={onClick}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={classes}
      onClick={onClick}
      prefetch={prefetch}
      {...rest}
    >
      {content}
    </Link>
  );
}

type ButtonProps = SharedStyleProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    children: ReactNode;
  };

export function Button({
  children,
  variant = "gold",
  size = "md",
  className,
  icon,
  showArrow = false,
  ...props
}: ButtonProps) {
  return (
    <button className={buttonStyles({ variant, size, className })} {...props}>
      <ButtonContent icon={icon} showArrow={showArrow}>
        {children}
      </ButtonContent>
    </button>
  );
}
