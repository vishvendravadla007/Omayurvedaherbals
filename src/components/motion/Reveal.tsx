import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
};

/**
 * Lightweight section wrapper. Content renders immediately visible without
 * scroll-triggered opacity traps so pages are readable even before scripts
 * run or during fast scrolling.
 */
export function Reveal({ children, className }: RevealProps) {
  return <div className={className}>{children}</div>;
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
};

export function Stagger({ children, className }: StaggerProps) {
  return <div className={className}>{children}</div>;
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  y?: number;
};

export function StaggerItem({ children, className }: StaggerItemProps) {
  return <div className={className}>{children}</div>;
}

export function RevealRule({ className }: { className?: string; delay?: number }) {
  return (
    <span
      className={`block h-px w-full bg-current opacity-20 ${className ?? ""}`}
      aria-hidden="true"
    />
  );
}
