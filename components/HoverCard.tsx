"use client";

import { motion, useReducedMotion } from "motion/react";

export default function HoverCard({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <motion.div className="h-full" whileHover={reduce ? undefined : { y: -4 }}>
      {children}
    </motion.div>
  );
}
