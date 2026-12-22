import { motion } from "motion/react";
import { Terminal, Server, Cloud, Brain, Verified, Users, Workflow, Rocket } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { TiltCard } from "@/src/components/TiltCard";
import { reveal3D } from "@/src/lib/motion3d";

const EXPERIENCE = [
  {
    title: "Backend Developer",
    company: "Trionova Innovation Private Limited",
    period: "SEP 2026 — PRESENT",
    achievements: [
      {
        icon: Workflow,
        title: "CI/CD with GitHub Actions",
        desc: "Building automated pipelines that lint, test, build and ship every change.",
      },
      {
        icon: Rocket,
        title: "AWS Deployments",
        desc: "Deploying and running backend services on AWS with repeatable, zero-touch releases.",
      },
      {
        icon: Terminal,
        title: "Node.js / Express.js",
        desc: "Developing production-grade backend services and APIs in TypeScript.",
      },
      {
        icon: Server,
        title: "RESTful Architecture",
        desc: "Designing scalable, secure APIs backed by PostgreSQL and Prisma ORM.",
      },
    ],
    deepDive: "At Trionova, I own the path from commit to production. I build CI/CD pipelines with GitHub Actions and manage AWS deployments, while continuing to design and build Node.js services, so that every release is automated, consistent and reliable.",
    tags: ["CI/CD", "GitHub Actions", "GitHub", "AWS Cloud", "Node.js", "Express.js", "TypeScript", "JavaScript", "PostgreSQL", "Prisma ORM"],
  },
  {
    title: "Backend Developer",
    company: "Apzzo Technologies PVT limited",
    period: "MAR 2024 — MAY 2026",
    achievements: [
      {
        icon: Terminal,
        title: "Node.js / Express.js",
        desc: "Architecting production-grade services with strict type safety.",
      },
      {
        icon: Server,
        title: "RESTful Architecture",
        desc: "Designing robust, scalable APIs following strict MVC design patterns.",
      },
      {
        icon: Cloud,
        title: "AWS Deployments",
        desc: "Managing cloud infrastructure and containerized deployments.",
      },
      {
        icon: Brain,
        title: "AI-Assisted Dev",
        desc: "Integrating intelligent tools into the backend development lifecycle.",
      },
    ],
    deepDive: "At Apzzo, I evolved complex backend systems from monoliths into streamlined services. My day-to-day involved optimizing database queries, implementing secure authentication flows, and keeping our Node.js ecosystem maintainable and high-performing.",
    tags: ["Node.js", "Express.js", "TypeScript", "Javascript", "PostgreSQL", "MongoDB", "ORM", "AWS Cloud", "Redis"],
  },
];

export function Experience() {
  return (
    <main className="pt-24 md:pt-32 pb-16 px-6 md:px-12 max-w-7xl mx-auto">
      <header className="mb-12 md:mb-20 text-center lg:text-left">
        <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-on-surface tracking-tighter leading-none mb-4 uppercase">
          EXPERIENCE
        </h1>
        <p className="font-body text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto lg:mx-0 leading-relaxed">
          Building scalable digital backbones and architectural foundations with precision and modern engineering patterns.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-16 relative">
          <div className="absolute left-0 top-4 bottom-4 w-px bg-outline-variant/30 hidden md:block" />
          
          {EXPERIENCE.map((role, idx) => (
            <motion.div 
              key={role.company}
              {...reveal3D(idx * 0.15)}
              className="relative md:pl-12"
            >
              <div className="absolute left-[-5px] top-2 w-[10px] h-[10px] rounded-full bg-tertiary shadow-[0_0_12px_#3cddc7] hidden md:block" />
              <TiltCard
                maxTilt={4}
                className="bg-surface-container rounded-xl p-8 transition-colors hover:bg-surface-container-high group border-l-4 border-tertiary shadow-xl"
              >
                <div
                  className="flex flex-wrap items-center justify-between gap-4 mb-8"
                  style={{ transform: "translateZ(24px)" }}
                >
                  <div>
                    <h2 className="font-headline text-3xl font-bold text-primary group-hover:text-primary-fixed transition-colors">
                      {role.title}
                    </h2>
                    <p className="font-headline text-xl text-on-surface flex items-center gap-2">
                      {role.company}
                      <Verified className="text-tertiary w-5 h-5 shrink-0" />
                    </p>
                  </div>
                  <div>
                    <span className="inline-block whitespace-nowrap bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
                      {role.period}
                    </span>
                  </div>
                </div>

                <div className="space-y-8">
                  <section>
                    <h3 className="text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-4 font-bold">Core Focus & Achievements</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {role.achievements.map((achievement) => (
                        <li key={achievement.title} className="flex items-start gap-3 p-4 rounded-lg bg-surface-container-low border border-outline-variant/10">
                          <achievement.icon className="text-primary w-5 h-5 shrink-0" />
                          <div className="text-sm">
                            <strong className="block text-on-surface">{achievement.title}</strong>
                            <span className="text-on-surface-variant">{achievement.desc}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="bg-surface-container-lowest p-6 rounded-xl overflow-hidden relative">
                    <h3 className="text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-4 font-bold">Deep Dive</h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
                      {role.deepDive}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {role.tags.map((tag) => (
                        <span key={tag} className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </section>
                </div>
              </TiltCard>
            </motion.div>
          ))}      
        </div>

        {/* Side Bento Column */}
        <div className="lg:col-span-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-8 lg:sticky lg:top-28 lg:self-start">
          <TiltCard
            maxTilt={8}
            containerClassName="md:h-full lg:h-auto"
            className="aspect-[16/10] md:aspect-auto md:min-h-64 lg:aspect-square bg-surface-container rounded-xl shadow-2xl group"
          >
            {/* Image layer is clipped separately so the text can float above it in 3D */}
            <div className="absolute inset-0 rounded-xl overflow-hidden">
              <img
                src="https://picsum.photos/seed/code/600/600"
                alt="Backend Code"
                className="w-full h-full object-cover opacity-40 mix-blend-luminosity group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
            </div>
            <div className="absolute bottom-6 left-6 right-6" style={{ transform: "translateZ(40px)" }}>
              <h4 className="font-headline text-xl font-bold text-white mb-1">Architecture over Code</h4>
              <p className="text-on-surface-variant text-xs font-bold tracking-widest">Architect | Optimize | Secure | Scale</p>
            </div>
          </TiltCard>

          <div className="bg-surface-container-high rounded-xl p-8">
            <h3 className="font-headline text-xl font-bold mb-6 flex items-center gap-2">
              <span className="text-primary">⚡</span> Tech Stack
            </h3>
            <div className="space-y-6">
              {[
                { label: "Core Node.js", level: "Expert", width: "95%", color: "bg-primary" },
                { label: "AWS Infrastructure", level: "Proficient", width: "80%", color: "bg-tertiary" },
                { label: "TypeScript System", level: "Advanced", width: "90%", color: "bg-primary" },
                { label: "CI/CD · GitHub Actions", level: "Proficient", width: "80%", color: "bg-tertiary" },
              ].map((skill) => (
                <div key={skill.label}>
                  <div className="flex justify-between text-xs font-bold mb-2 uppercase tracking-widest">
                    <span>{skill.label}</span>
                    <span className={skill.color.replace('bg-', 'text-')}>{skill.level}</span>
                  </div>
                  <div className="h-1 bg-outline-variant/20 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: skill.width }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className={cn("h-full", skill.color)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* <div className="bg-primary/5 p-8 rounded-xl flex flex-col items-center text-center border border-primary/10">
            <Users className="text-primary w-10 h-10 mb-4" />
            <h4 className="font-headline text-lg font-bold text-on-surface mb-2">Interested in my process?</h4>
            <p className="text-on-surface-variant text-sm mb-6">Let's discuss how I can help build your backend architecture.</p>
            <button
              className="w-full py-3 bg-primary text-on-primary font-bold text-xs uppercase tracking-widest rounded-lg transition-transform active:scale-95"
              onClick={() => {
                const contactSection = document.getElementById("contact");
                contactSection?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              Get In Touch
            </button>
          </div> */}
        </div>
      </div>
    </main>
  );
}
