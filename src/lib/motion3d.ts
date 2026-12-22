import type { MotionProps } from "motion/react";

/** Smooth "ease-out-quint" curve shared by all 3D entrances. */
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * `once: false` → the animation replays every time the element re-enters the
 * viewport (scrolling down OR back up), and resets when it fully leaves.
 */
const REPEAT = { once: false } as const;

/**
 * Scroll-triggered 3D entrance: the element starts leaning back (hinged at its
 * bottom edge) and stands up into place each time it scrolls into view.
 * Spread onto any `motion.*` element: `<motion.div {...reveal3D(0.1)} />`.
 */
export function reveal3D(delay = 0, angle = 18): MotionProps {
  return {
    initial: { opacity: 0, y: 48, rotateX: angle },
    whileInView: { opacity: 1, y: 0, rotateX: 0 },
    viewport: { ...REPEAT, margin: "-60px" },
    transition: { duration: 0.9, delay, ease: EASE_OUT },
    style: { transformPerspective: 1200, transformOrigin: "50% 100%" },
  };
}

/**
 * 3D flip for headline lines: each line swings up from lying flat.
 * Plays on page load (it starts in view) and again whenever it scrolls back into view.
 * Use on block-level `motion.span`s inside a heading.
 */
export function flipUp(delay = 0): MotionProps {
  return {
    initial: { opacity: 0, rotateX: 80, y: 20 },
    whileInView: { opacity: 1, rotateX: 0, y: 0 },
    viewport: REPEAT,
    transition: { duration: 1, delay, ease: EASE_OUT },
    style: { transformPerspective: 800, transformOrigin: "50% 100%" },
  };
}

/**
 * Scroll-triggered "scoreboard" flip around the horizontal centre line,
 * replayed each time it scrolls into view.
 */
export function flipInView(delay = 0): MotionProps {
  return {
    initial: { opacity: 0, rotateX: -90 },
    whileInView: { opacity: 1, rotateX: 0 },
    viewport: { ...REPEAT, margin: "-40px" },
    transition: { duration: 0.8, delay, ease: EASE_OUT },
    style: { transformPerspective: 600 },
  };
}
