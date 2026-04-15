"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

/**
 * Respects the user's `prefers-reduced-motion` setting for all Framer
 * Motion descendants.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
