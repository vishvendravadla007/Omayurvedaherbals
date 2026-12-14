"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import type { ReactNode } from "react";

type TiltProps = {
  children: ReactNode;
  className?: string;
  /** Maximum rotation in degrees at the card edges. */
  max?: number;
};

/**
 * Pointer-driven 2.5D tilt for supplied pack photography. Movement is disabled
 * for reduced-motion visitors and touch pointers, where it would add nothing
 * but distraction.
 */
export function Tilt({ children, className, max = 4 }: TiltProps) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 140, damping: 18, mass: 0.4 });
  const rotateY = useSpring(0, { stiffness: 140, damping: 18, mass: 0.4 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateY.set((px - 0.5) * max * 2);
    rotateX.set(-(py - 0.5) * max * 2);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
