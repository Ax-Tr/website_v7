import type { Transition, Variants } from "framer-motion";

// One easing curve everywhere = a consistent "feel". This is a soft, premium ease-out.
export const EASE = [0.22, 1, 0.36, 1] as const;

export const transition: Transition = { duration: 0.34, ease: EASE };
export const fastTransition: Transition = { duration: 0.22, ease: "easeOut" };

// Page-level enter/exit (used by PageShell under AnimatePresence mode="wait").
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0, transition },
  exit: { opacity: 0, y: -16, transition: { duration: 0.24, ease: EASE } }
};

// Section reveal on scroll (fade + slide up). Distance kept small to avoid layout thrash.
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition }
};

// Stagger container: children animate in sequence without per-child timers.
export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } }
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition }
};

// Shared viewport config so every reveal triggers consistently and only once.
export const viewportOnce = { once: true, amount: 0.2, margin: "0px 0px -10% 0px" };
