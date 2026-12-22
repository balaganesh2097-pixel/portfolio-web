import { motion, useMotionTemplate, useTransform } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/src/lib/utils";
import { usePointerTilt } from "@/src/hooks/usePointerTilt";

type TiltCardProps = {
  children: ReactNode;
  /** Classes for the card itself (the element that tilts). */
  className?: string;
  /** Classes for the outer wrapper, e.g. `h-full` inside a grid. */
  containerClassName?: string;
  /** Maximum rotation in degrees on each axis. */
  maxTilt?: number;
  /** Soft light reflection that follows the pointer. */
  glare?: boolean;
};

/**
 * Card that tilts gently toward the mouse pointer.
 * Children can use `transform: translateZ(...)` to sit slightly above the surface
 * (only when the card itself does not use `overflow-hidden`).
 */
export function TiltCard({
  children,
  className,
  containerClassName,
  maxTilt = 6,
  glare = true,
}: TiltCardProps) {
  const { x, y, rotateX, rotateY, active, handlers } = usePointerTilt(maxTilt);

  const glareX = useTransform(x, (v) => `${v * 100}%`);
  const glareY = useTransform(y, (v) => `${v * 100}%`);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.07), transparent 55%)`;

  return (
    <div className={containerClassName} style={{ perspective: 1200 }} {...handlers}>
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={cn("relative h-full", className)}
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{ background: glareBackground, opacity: active }}
          />
        )}
      </motion.div>
    </div>
  );
}
