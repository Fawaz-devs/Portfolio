"use client"

import type React from "react"
import { MotionConfig } from "framer-motion"

/** Honors the OS "reduce motion" setting for every framer-motion animation. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
