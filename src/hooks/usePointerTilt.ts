import { useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { PointerEvent } from "react";

const SPRING = { stiffness: 150, damping: 20, mass: 0.5 };

/**
 * Tracks the mouse over an element and returns spring-smoothed rotateX/rotateY
 * motion values for a subtle 3D tilt.
 *
 * - Ignores touch/pen input, so phones and tablets stay static.
 * - Does nothing for users who prefer reduced motion.
 * - Updates motion values only (no React re-renders), so it is cheap to run.
 */
export function usePointerTilt(maxTilt: number) {
  const reduceMotion = useReducedMotion();

  // Pointer position within the element, 0..1 on each axis (0.5 = centre).
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const active = useSpring(0, SPRING);

  const rotateX = useSpring(useTransform(y, [0, 1], [maxTilt, -maxTilt]), SPRING);
  const rotateY = useSpring(useTransform(x, [0, 1], [-maxTilt, maxTilt]), SPRING);

  function onPointerMove(e: PointerEvent<HTMLElement>) {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
    active.set(1);
  }

  function onPointerLeave() {
    x.set(0.5);
    y.set(0.5);
    active.set(0);
  }

  return { x, y, rotateX, rotateY, active, handlers: { onPointerMove, onPointerLeave } };
}
