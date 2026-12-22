import { motion, useReducedMotion } from "motion/react";
import { Cloud, Layers, Terminal } from "lucide-react";
import { usePointerTilt } from "@/src/hooks/usePointerTilt";
import { flipUp, flipInView } from "@/src/lib/motion3d";

const TECH_BADGES = [
  "Node.js",
  "Express.js",
  "TypeScript",
  "Javascript",
  "AWS Cloud",
  "PostgreSQL",
  "MongoDB",
  "ORM",
  "CI/CD",
  "GitHub",
  "GitHub Actions",
];

const STATS = [
  { value: "3+ YEARS", label: "Industry Experience" },
  { value: "3+", label: "Projects Delivered" },
  { value: "99.9%", label: "System Uptime Focus" },
  { value: "CLEAN CODE", label: "Priority Principle" },
];

/**
 * Desktop only: lift the small stat cards 24px toward the viewer so they move with
 * parallax when the bento tilts. scale() cancels the perspective enlargement
 * (1400 / (1400 - 24)) so card edges line up with the image at rest.
 */
const CARD_DEPTH = "lg:[transform:translateZ(24px)_scale(0.983)]";

export function Home() {
  const reduceMotion = useReducedMotion();
  // Hero bento follows the mouse anywhere in the hero section (desktop mouse only).
  const { rotateX, rotateY, handlers: tiltHandlers } = usePointerTilt(5);

  return (
    <main className="relative pt-24 md:pt-32 lg:min-h-screen overflow-hidden" {...tiltHandlers}>
      {/* Abstract Background Element */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-8 md:py-20 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 md:gap-12 items-center">
          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 lg:row-start-1 space-y-6 md:space-y-10 text-center lg:text-left"
          >
            <div className="space-y-3 md:space-y-4">
              <span className="inline-block py-1 px-3 bg-secondary-container text-on-secondary-container rounded-full text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase">
                Backend Developer
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-7xl xl:text-8xl font-black font-headline tracking-tighter leading-[0.9] text-on-surface">
                <motion.span className="block" {...flipUp(0.2)}>
                  BALAGANESH
                </motion.span>{" "}
                <motion.span className="text-primary block" {...flipUp(0.35)}>
                  MAHADEVAN.
                </motion.span>
              </h1>
            </div>

            <div className="max-w-xl mx-auto lg:mx-0">
              <p className="text-sm md:text-lg lg:text-xl text-on-surface-variant leading-relaxed">
                Crafting the invisible backbone of modern web applications.
                Specialized in{" "}
                <span className="text-tertiary font-medium">REST APIs</span> and{" "}
                <span className="text-tertiary font-medium">
                  Real-time Services
                </span>{" "}
                with 3+ years of production-grade expertise in Node.js,
                Express.js, TypeScript, Javascript, PostgreSQL, MongoDB, ORM,
                and AWS cloud architecture.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 md:gap-4 pt-2 md:pt-4">
              <button
                onClick={() => {
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full sm:w-auto bg-primary text-on-primary px-8 md:px-10 py-3.5 md:py-4 rounded-xl font-headline font-extrabold uppercase tracking-widest text-xs md:text-sm hover:brightness-110 transition-all active:scale-95 shadow-xl shadow-primary/20"
              >
                View Projects
              </button>
            </div>

            {/* Tech Badges */}
          </motion.div>

          {/* Tech Badges (Core Stack) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-12 lg:row-start-2 pt-6 md:pt-8 border-t border-outline-variant/20 flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-center lg:justify-start"
          >
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-on-surface-variant whitespace-nowrap shrink-0">
              Core Stack
            </span>
            <div className="flex flex-wrap justify-center gap-2 md:gap-3">
              {TECH_BADGES.map((tech) => (
                <span
                  key={tech}
                  className="px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-surface-container-high text-on-surface text-[10px] md:text-xs font-medium accent-glow"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Bento Stats Column: slow float + 3D tilt toward the mouse, cards layered in depth */}
          <motion.div
            className="lg:col-span-5 lg:col-start-8 lg:row-start-1"
            style={{ perspective: 1400 }}
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4"
            >
              <div className="sm:col-span-2 aspect-[16/9] bg-surface-container rounded-2xl overflow-hidden relative group">
                <img
                  src="/assets/dev-desk.png"
                  alt="Development desk with code"
                  className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
                <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6">
                  <div className="flex items-center gap-2 mb-1 md:mb-2">
                    <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-tertiary">
                      Real-time Deployment
                    </span>
                  </div>
                  <p className="text-xs md:text-sm font-medium text-on-surface">
                    Architecting systems that scale with your users.
                  </p>
                </div>
              </div>

              <div
                className={`bg-surface-container-high p-5 md:p-6 rounded-2xl flex flex-col justify-between h-32 md:h-40 shadow-lg shadow-black/20 ${CARD_DEPTH}`}
              >
                <Cloud className="text-primary w-6 h-6 md:w-8 md:h-8" />
                <div>
                  <div className="text-lg md:text-2xl lg:text-xl xl:text-2xl font-black font-headline text-on-surface leading-tight">
                    AWS
                  </div>
                  <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                    EC2 • S3 • RDS
                  </div>
                </div>
              </div>

              <div
                className={`bg-surface-container-high p-5 md:p-6 rounded-2xl flex flex-col justify-between h-32 md:h-40 shadow-lg shadow-black/20 ${CARD_DEPTH}`}
              >
                <Layers className="text-tertiary w-6 h-6 md:w-8 md:h-8" />
                <div>
                  <div className="text-lg md:text-2xl lg:text-xl xl:text-2xl font-black font-headline text-on-surface leading-tight">
                    Microservices
                  </div>
                  <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                    Distributed Logic
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Horizontal Stats Strip */}
      <div className="mt-12 md:mt-20 py-8 md:py-10 bg-surface-container/40 border-y border-outline-variant/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-2 lg:flex lg:flex-row justify-between items-center gap-8 lg:gap-0">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="flex items-center gap-4 md:gap-8 justify-center lg:justify-start"
            >
              <motion.div className="text-center lg:text-left" {...flipInView(idx * 0.12)}>
                <div className="text-xl md:text-3xl font-black font-headline text-on-surface">
                  {stat.value}
                </div>
                <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">
                  {stat.label}
                </div>
              </motion.div>
              {idx < STATS.length - 1 && (
                <div className="h-10 w-px bg-outline-variant/30 hidden lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
