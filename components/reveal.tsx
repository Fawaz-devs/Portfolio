"use client"

import type React from "react"
import { motion } from "framer-motion"

const tags = {
  div: motion.div,
  header: motion.header,
  li: motion.li,
  article: motion.article,
  section: motion.section,
} as const

/** Small, quiet fade-up on first scroll into view. Reduced motion is handled by MotionProvider. */
export function Reveal({
  as = "div",
  delay = 0,
  className,
  children,
}: {
  as?: keyof typeof tags
  delay?: number
  className?: string
  children: React.ReactNode
}) {
  const Tag = tags[as]
  return (
    <Tag
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Tag>
  )
}
