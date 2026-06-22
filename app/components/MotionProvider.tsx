"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { EASE } from "../lib/motion";

/**
 * Wrap the app once.
 * - LazyMotion + domAnimation: ships the smaller feature bundle (~5kb vs ~34kb)
 *   for the `m` component instead of the full `motion` component.
 * - MotionConfig reducedMotion="user": all m.* animations auto-disable when the
 *   OS "reduce motion" setting is on (the CSS @media block only covered CSS).
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={{ ease: EASE }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
