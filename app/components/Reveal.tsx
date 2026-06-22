"use client";

import { m } from "framer-motion";
import type { ElementType, ReactNode } from "react";
import {
  revealVariants,
  staggerContainer,
  staggerItem,
  viewportOnce
} from "../lib/motion";

type RevealProps = {
  children: ReactNode;
  /** Render as any element (section, article, div…) while keeping motion. */
  as?: ElementType;
  className?: string;
  /** Small per-element offset when not using a Stagger parent. */
  delay?: number;
  /** Add `layout` only when this element's size/position actually changes. */
  layout?: boolean;
};

/**
 * Drop-in scroll reveal. Uses whileInView so nothing animates off-screen,
 * and triggers once so re-scrolling doesn't re-run (no jank, no repaint storms).
 *
 *   <Reveal as="section" className="contact-section">…</Reveal>
 */
export function Reveal({
  children,
  as = "div",
  className,
  delay = 0,
  layout = false
}: RevealProps) {
  const MotionTag = m[as as keyof typeof m] as typeof m.div;
  return (
    <MotionTag
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={delay ? { delay } : undefined}
      layout={layout}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Parent that staggers its <StaggerItem> children in as the group scrolls in.
 * Children share ONE container animation — no nested independent timelines.
 *
 *   <Stagger className="metric-strip">
 *     {items.map(i => <StaggerItem key={i}>…</StaggerItem>)}
 *   </Stagger>
 */
export function Stagger({
  children,
  as = "div",
  className
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}) {
  const MotionTag = m[as as keyof typeof m] as typeof m.div;
  return (
    <MotionTag
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </MotionTag>
  );
}

export function StaggerItem({
  children,
  as = "div",
  className
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}) {
  const MotionTag = m[as as keyof typeof m] as typeof m.div;
  return (
    <MotionTag className={className} variants={staggerItem}>
      {children}
    </MotionTag>
  );
}
