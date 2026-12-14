"use client";

import { motion, useScroll } from "framer-motion";

/** Slim gold reading-progress line, fixed above the navigation. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-gold-dark via-gold to-gold-light"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
