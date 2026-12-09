"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Las animaciones de Framer Motion respetan prefers-reduced-motion del sistema. */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
