import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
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
  variant = "forest",
  size = "md",
  className,
}: SharedStyleProps) {
  return cn(
    "group relative inline-flex items-center justify-center gap-2.5 rounded-full font-sans text-xs font-semibold uppercase tracking-label transition-colors duration-200",
    "disabled:pointer-events-none disabled:opacity-50",
    "active:scale-[0.99]",
    size === "sm" && "min-h-10 px-4 text-xs",
    size === "md" && "min-h-11 px-6",
    size === "lg" && "min-h-12 px-7",
    variant === "gold" &&
      "bg-gold text-ink hover:bg-gold-light",
    variant === "forest" &&
      "bg-forest text-cream hover:bg-forest-deep",
    variant === "light" &&
      "bg-cream-light text-forest hover:bg-cream-deep",
    variant === "outline" &&
      "border border-forest/30 bg-transparent text-forest hover:border-forest hover:bg-forest hover:text-cream",
    variant === "outlineLight" &&
      "border border-forest/25 bg-white text-forest hover:border-forest hover:bg-cream-deep",
    variant === "ghost" &&
      "h-auto rounded-none px-0 text-current hover:text-forest-deep",
    variant === "whatsapp" &&
      "border border-forest/25 bg-white text-forest hover:border-forest hover:bg-forest hover:text-cream",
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
        <ArrowRight
          className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
          strokeWidth={1.75}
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
  variant = "forest",
  size = "md",
  className,
  icon,
  showArrow = false,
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
  variant = "forest",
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
