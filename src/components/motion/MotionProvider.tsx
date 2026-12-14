"use client";

import { MotionConfig } from "framer-motion";

/**
 * Applies the visitor's operating-system motion preference to every Framer
 * Motion animation. This must live in one place so server and client markup
 * stay identical — branching structure on `useReducedMotion` causes hydration
 * mismatches during server rendering.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );
}
