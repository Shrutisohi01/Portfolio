"use client";
import {
  AnimatePresence,
  useMotionValueEvent,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Filter,
  Github,
  Mail,
  MapPin,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  Code2,
  ShoppingBag,
  Wrench,
  Bot,
  Compass,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useState, useRef, type ReactNode } from "react";
import { AnimatedBackdrop } from "./components/AnimatedBackdrop";
import { Badge } from "./components/Badge";
import { Button } from "./components/Button";
import { ContactForm } from "./components/ContactForm";
import CustomCursor from "./components/CustomCursor";
import ProjectPreviewVideo from "./components/ProjectPreviewVedio";
import ScrollVelocity from "./components/ScrollVelocity";
import DetailSection from "./components/DetailSection";
import SwarmCursor from "./components/SwarmCursor";
import { ProjectCard } from "./components/ProjectCard";
import { RotatedCard } from "./components/RotatedCard";
import { SectionHeading } from "./components/SectionHeading";
import {
  brand,
  engineerTimeline,
  expertise,
  featuredProjects,
  githubStatsFallback,
  processSteps,
  services,
} from "./data/portfolio";
import { useGithubRepos } from "./hooks/useGithubRepos";
 

function usePathname() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPop = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return pathname;
}

function navigate(to: string) {
  window.history.pushState({}, "", to);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

function ScribbleArrow({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="150"
      height="56"
      viewBox="0 0 150 56"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 36C30 18 53 18 76 28C92 35 110 37 140 24"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M132 18L140 24L131 31"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ScribbleCircle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="100"
      height="100"
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M19 49C22 31 39 18 57 18C74 18 87 30 88 47C89 68 74 82 53 83C33 84 13 70 12 51C11 39 16 30 25 24"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LayeredWord({
  word,
  align = "left",
  className = "",
}: {
  word: string;
  align?: "left" | "right";
  className?: string;
}) {
  return (
    <span
      className={[
        "hero-name-word",
        align === "right" ? "text-right" : "text-left",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="hero-name-word__shadow" aria-hidden="true">
        {word}
      </span>
      <span className="hero-name-word__fill">{word}</span>
    </span>
  );
}

function HeroName() {
  const shouldReduceMotion = useReducedMotion();

  const wordVariants = {
    hidden: { opacity: 0, y: 40, rotate: -2, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      rotate: 0,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1] as const , // confident, slightly overshooting ease
      },
    },
  };

  return (
    <div className="relative z-10">
      <motion.div initial="hidden" animate="visible" variants={wordVariants}>
        <LayeredWord
          word="SHRUTI"
          className="text-[clamp(4.8rem,18vw,11rem)] leading-[0.72] tracking-[-0.1em] text-pink sm:text-[clamp(5.8rem,17vw,12rem)]"
        />
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={wordVariants}
        transition={{ delay: shouldReduceMotion ? 0 : 0.15 }}
      >
        <LayeredWord
          word="SOHI"
          align="right"
          className="mt-[-0.08em] text-[clamp(4.9rem,19vw,11.5rem)] leading-[0.72] tracking-[-0.1em] text-pink-strong sm:text-[clamp(6rem,18vw,12.5rem)]"
        />
      </motion.div>
    </div>
  );
}

function HeroContactPill() {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <a
      href="#contact"
      aria-label="Go to contact page"
      onClick={handleClick}
      className="hero-contact-cta group inline-flex items-center overflow-hidden rounded-full border border-ink/10 bg-ink px-3 py-2 text-sm font-medium text-paper shadow-[0_18px_50px_rgba(43,38,32,0.14)] outline-none transition-[width,background-color,color,border-color,box-shadow,transform] duration-200 ease-out focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
    >
      <span className="hero-contact-cta__short whitespace-nowrap">
        Say hello
      </span>
      <span className="hero-contact-cta__expanded inline-flex items-center gap-2 whitespace-nowrap">
        <span>Get in touch</span>
        <ArrowRight className="h-4 w-4" />
      </span>
    </a>
  );
}

function HeroPhotoFallback() {
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // moves from 0px to 40px right over the first 250px of scrolling — fast and visible
  const x = useTransform(scrollY, [0, 250], [0, shouldReduceMotion || isMobile ? 0 : 80]);

  return (
    <motion.div
      style={{ x }}
      className="hero-photo-slot relative overflow-hidden border-ink/12 shadow-[0_30px_80px_rgba(43,38,32,0.16)]"
    >
      <img
        src="/images/shruti-hero.png"
        alt="Shruti Sohi"
        className="absolute inset-0 h-full w-full object-cover grayscale contrast-125"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.2),rgba(255,255,255,0)_45%,rgba(43,38,32,0.12))]" />
    </motion.div>
  );
}

// function Hero() {
//   return (
//     <section className="relative overflow-hidden bg-paper text-ink">
//       <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.8),transparent_34%),radial-gradient(circle_at_15%_12%,rgba(232,160,196,0.14),transparent_18%),radial-gradient(circle_at_85%_18%,rgba(43,38,32,0.08),transparent_20%)]" />
//       <div className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(43,38,32,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(43,38,32,0.03)_1px,transparent_1px)] [background-size:72px_72px]" />

//       {/* signature: oversized braces, quiet in the background */}
//       <div className="pointer-events-none absolute inset-0 z-0 flex select-none items-center justify-between px-2 font-mono text-[28vw] font-bold leading-none text-ink/[0.05] sm:text-[22vw]">
//         <span>{"{"}</span>
//         <span>{"}"}</span>
//       </div>

//       <div className="relative z-10 mx-auto flex min-h-[92svh] max-w-5xl flex-col justify-between px-5 py-8 sm:min-h-[100svh] sm:px-8 sm:py-8 lg:py-10">
//         <div className="hidden sm:block" />

//         <div className="flex flex-1 flex-col justify-center gap-6 py-10 sm:gap-8 sm:py-16">
//           <p className="hero-fade font-mono text-[0.72rem] font-medium uppercase tracking-[0.3em] text-pink-strong sm:text-[0.8rem]">
//             <span className="cursor-blink mr-2 inline-block h-5 w-[2px] translate-y-[2px] bg-pink-strong align-middle" />
//             Available for new projects
//           </p>

//           <h1 className="hero-fade hero-fade-1 max-w-3xl text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-ink sm:text-[4rem] lg:text-[5rem]">
//             I build fast, thoughtful software.
//           </h1>

//           <p className="hero-fade hero-fade-2 max-w-md text-[1rem] leading-relaxed text-ink/65 sm:text-[1.1rem]">
//             Full-stack developer focused on clean code, considered interfaces,
//             and shipping things that actually work.
//           </p>
//         </div>

//         <div className="flex items-end justify-between gap-4 pb-1">
//           <p className="max-w-[14rem] text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-ink/72 sm:max-w-none sm:text-[0.68rem]">
//             Software Developer
//           </p>
//           <HeroContactPill />
//         </div>
//       </div>
//     </section>
//   );
// }


function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper text-ink">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.8),transparent_34%),radial-gradient(circle_at_15%_12%,rgba(232,160,196,0.14),transparent_18%),radial-gradient(circle_at_85%_18%,rgba(43,38,32,0.08),transparent_20%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(43,38,32,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(43,38,32,0.03)_1px,transparent_1px)] [background-size:72px_72px]" />

      <div className="relative z-10 mx-auto flex min-h-[92svh] flex-col justify-between px-5 py-8 sm:min-h-[100svh] sm:px-8 sm:py-8 lg:py-10">
        <div className="hidden sm:block" />

        <div className="flex flex-1 flex-col justify-center gap-8 py-10 sm:py-16">
          <ScrollVelocity
            texts={["First Make Something", "Then Make It Beautiful","First Make Something", "Then Make It Beautiful"]}
            velocity={40}
            numCopies={4}
            damping={40}
            stiffness={300}
            className="hero-scroll-text"
          />
        </div>
         <div className="flex items-end justify-between gap-4 pb-1">
          <p className="max-w-[14rem] text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-ink/72 sm:max-w-none sm:text-[0.68rem]">
           Software Developer
        </p>
         <HeroContactPill />
       </div>
      </div>
    </section>
  );
}

// function Hero() {
//   return (
//     <section className="relative overflow-hidden bg-paper text-ink min-h-[92svh] sm:min-h-[100svh]">
//   <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.8),transparent_34%),radial-gradient(circle_at_15%_12%,rgba(232,160,196,0.14),transparent_18%),radial-gradient(circle_at_85%_18%,rgba(43,38,32,0.08),transparent_20%)]" />
//   <div className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(43,38,32,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(43,38,32,0.03)_1px,transparent_1px)] [background-size:72px_72px]" />

//   <SwarmCursor
//     color="#2b2620"
//     accentColor="#e8a0c4"
//     count={14}
//     size={9}
//     merge={0.75}
//     glow={0.7}
//     opacity={0.9}
//     spread={110}
//     separation={0.18}
//     speed={2.2}
//     wander={0.3}
//     trail={0.7}
//     className="absolute inset-0 z-0"
//   >
//     <div className="relative z-10 mx-auto flex h-full w-full max-w-5xl flex-col justify-between px-5 py-8 sm:px-8 sm:py-8 lg:py-10">
//       <div className="hidden sm:block" />

//       <div className="flex flex-1 flex-col justify-center gap-8 py-10 sm:py-16">
//         <ScrollVelocity
//           texts={["First Make Something", "Then Make It Beautiful"]}
//           velocity={40}
//           numCopies={4}
//           damping={40}
//           stiffness={300}
//           className="hero-scroll-text"
//         />
//       </div>
//     </div>
//   </SwarmCursor>
// </section>
//   );
// }


// function Shell({ children }: { children: ReactNode }) {
//   const pathname = usePathname();
//   const isProjectsPage = pathname.startsWith("/projects");

//   return (
//     <div className="relative min-h-screen overflow-hidden bg-paper text-ink transition-colors duration-300">
//       <AnimatedBackdrop />
//       <div
//         className="pointer-events-none fixed inset-0 grain-overlay"
//         aria-hidden
//       />
//       <header className="sticky top-0 z-40 border-b border-border bg-card/82 backdrop-blur-xl transition-colors duration-300">
//         <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
//           <button
//             type="button"
//             onClick={() => navigate("/")}
//             className="flex items-baseline gap-3 text-left"
//           >
//             <span className="text-base font-semibold tracking-tight text-ink">
//               {brand.name}
//             </span>
//             <span className="hidden text-xs text-ink-muted sm:inline"></span>
//           </button>
//           <div className="flex items-center gap-3">
//             <button
//               type="button"
//               onClick={() => navigate(isProjectsPage ? "/" : "/projects")}
//               className="hidden rounded-full border border-border bg-card px-4 py-2 text-sm text-ink-soft transition hover:border-border-strong hover:text-ink sm:inline-flex"
//             >
//               {isProjectsPage ? "Home" : "Projects"}
//             </button>
//           </div>
//         </div>
//       </header>
//       {children}
//     </div>
//   );
// }

function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isProjectsPage = pathname.startsWith("/projects");

  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (current > previous && current > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <div className="relative min-h-screen overflow-hidden bg-paper text-ink transition-colors duration-300">
      <AnimatedBackdrop />
      <div
        className="pointer-events-none fixed inset-0 grain-overlay"
        aria-hidden
      />
      <motion.header
        className="fixed top-0 z-40 w-full border-b border-border bg-card/82 backdrop-blur-xl transition-colors duration-300"
        animate={{
          y: hidden ? -140 : 0,
          opacity: hidden ? 0 : 1,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-baseline gap-3 text-left"
          >
            <span className="text-base font-semibold tracking-tight text-ink">
              {brand.name}
            </span>
            <span className="hidden text-xs text-ink-muted sm:inline"></span>
          </button>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(isProjectsPage ? "/" : "/projects")}
              className="hidden rounded-full border border-border bg-card px-4 py-2 text-sm text-ink-soft transition hover:border-border-strong hover:text-ink sm:inline-flex"
            >
              {isProjectsPage ? "Home" : "Projects"}
            </button>
          </div>
        </div>
      </motion.header>
      {children}
    </div>
  );
}

function TimelineSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-paper-alt text-ink">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="max-w-xl">
              <p className="font-script text-4xl leading-none text-pink sm:text-5xl">
                Meet the Engineer
              </p>
              <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
                A path of small, careful steps that keeps the work clear.
              </h2>
              <p className="mt-4 text-base leading-7 text-ink-soft sm:text-lg">
                I like projects that move with a visible rhythm: listen, sketch,
                shape, refine. The goal is not just a polished website, but a
                process that feels calm and easy to follow.
              </p>
            </div>
            <div className="mt-8 rounded-[28px] border border-border bg-card p-6 shadow-glow">
              <div className="flex items-start gap-3 text-sm text-ink-soft">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pink-strong" />
                <p>{brand.location}</p>
              </div>
              <div className="mt-4 flex items-start gap-3 text-sm text-ink-soft">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-pink" />
                <p>
                  Regularly collaborates directly with clients throughout
                  discovery, design, build, and refinement.
                </p>
              </div>
            </div>
          </div>

          <div className="relative min-h-[44rem] rounded-[36px] border border-border bg-card p-6 shadow-glow sm:p-8">
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 900 760"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M110 145C210 85 325 95 410 170C492 243 587 250 680 190C732 157 780 150 835 160"
                stroke="rgba(43,38,32,0.25)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="2 14"
                initial={
                  prefersReducedMotion ? false : { pathLength: 0, opacity: 0.7 }
                }
                whileInView={
                  prefersReducedMotion
                    ? undefined
                    : { pathLength: 1, opacity: 1 }
                }
                viewport={{ once: true }}
                transition={{ duration: 1.8, ease: "easeOut" }}
              />
              <motion.path
                d="M110 145C210 85 325 95 410 170C492 243 587 250 680 190C732 157 780 150 835 160"
                stroke="rgba(232,160,196,0.7)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="12 18"
                initial={
                  prefersReducedMotion
                    ? false
                    : { pathLength: 0, opacity: 0.85 }
                }
                whileInView={
                  prefersReducedMotion
                    ? undefined
                    : { pathLength: 1, opacity: 1 }
                }
                viewport={{ once: true }}
                transition={{ duration: 2.2, ease: "easeOut", delay: 0.05 }}
              />
            </svg>

            <div className="relative grid h-full gap-6 lg:grid-cols-2">
              {engineerTimeline.map((item, index) => {
                const leftAligned = index % 2 === 0;

                return (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-8% 0px" }}
                    transition={{ duration: 0.45, delay: index * 0.06 }}
                    className={[
                      "relative rounded-[28px] border border-border bg-paper p-5 shadow-glow",
                      leftAligned ? "lg:mt-2 lg:mr-10" : "lg:mt-20 lg:ml-10",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "absolute -top-3 h-7 w-7 rounded-full border-4 border-card bg-pink shadow-[0_0_0_10px_rgba(232,160,196,0.18)]",
                        leftAligned ? "-right-3" : "-left-3",
                      ].join(" ")}
                    />
                    <div className="flex items-center gap-3">
                      <Badge>{item.timeframe}</Badge>
                      <span className="text-xs uppercase tracking-[0.3em] text-ink-muted">
                        Milestone
                      </span>
                    </div>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-ink-soft">
                      {item.summary}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
  featured = false,
}: {
  service: (typeof services)[number];
  index: number;
  featured?: boolean;
}) {
  const Icon = service.icon;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={[
        "group relative overflow-hidden rounded-[28px] border border-border-subtle bg-bg-elevated p-6 shadow-glow backdrop-blur-xl",
        featured ? "min-h-[100px] lg:min-h-[100px]" : "min-h-[100px]",
      ].join(" ")}
    >
      <div className="absolute inset-0 bg-hero-gradient opacity-0 transition duration-300 group-hover:opacity-100" />
      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <span className="text-sm font-medium text-text-muted">
            0{index + 1}
          </span>
          <Icon className="h-5 w-5 text-accent-blue" />
        </div>
        <div className="mt-8">
          <div className="h-px w-16 bg-gradient-to-r from-accent-blue via-accent-cyan to-transparent" />
          <h3 className="mt-5 text-xl font-semibold text-text-primary">
            {service.title}
          </h3>
          <p className="mt-3 max-w-md text-sm leading-7 text-text-secondary">
            {service.description}
          </p>
        </div>
        <button
          type="button"
          className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-text-primary transition group-hover:translate-x-1"
        >
          {service.cta}
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </motion.article>
  );
}

function ServicesSection() {
  return (
    <section className="bg-paper text-ink">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-10">
        <SectionHeading
          eyebrow="How I Can Help"
          title="A focused set of services for businesses that want a better web presence."
          description="Each card is designed to feel like a premium studio capability, not a generic list of tasks."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <ServiceCard service={services[0]!} index={0} featured />
          <div className="grid gap-6 sm:grid-cols-2">
            {services.slice(1, 3).map((service, index) => (
              <ServiceCard
                key={service.title}
                service={service}
                index={index + 1}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {services.slice(3).map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index + 3}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatementSection() {
  return (
    // <section className="bg-paper-alt text-ink">
    <section className="bg-section-sand text-section-dark">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-10">
        <div className="grid gap-8 rounded-[36px] border border-border bg-card p-8 shadow-glow lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:p-12">
          <div>
            <p className="font-script text-4xl leading-none text-pink sm:text-5xl">
              In my work, the details do the talking.
            </p>
            <h2 className="mt-5 max-w-4xl text-balance text-4xl font-semibold leading-[0.96] tracking-tight text-ink sm:text-6xl">
              I build sites that feel calm,{" "}
              <span className="text-pink-strong">clear</span>, and ready to
              carry a brand with confidence.
            </h2>
          </div>
          <div className="rounded-[28px] border border-border bg-paper p-6">
            <p className="text-sm uppercase tracking-[0.32em] text-ink-muted">
              What it means
            </p>
            <p className="mt-4 text-base leading-8 text-ink-soft">
              The structure should guide the visitor, the motion should soften
              the transitions, and the palette should stay memorable without
              shouting.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

type CategoryMeta = {
  label: string;
  icon: LucideIcon;
  accent: string;
  iconBg: string;
  iconColor: string;
};

const CATEGORY_META: Record<keyof typeof expertise, CategoryMeta> = {
  webDevelopment: {
    label: "Web Development",
    icon: Code2,
    accent: "border-pink/30",
    iconBg: "bg-pink-soft",
    iconColor: "text-pink-deep",
  },
  cmsCommerce: {
    label: "CMS & Commerce",
    icon: ShoppingBag,
    accent: "border-amber-300/30",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-700",
  },
  tools: {
    label: "Tools",
    icon: Wrench,
    accent: "border-sky-300/30",
    iconBg: "bg-sky-100",
    iconColor: "text-sky-700",
  },
  aiWorkflow: {
    label: "AI Workflow",
    icon: Bot,
    accent: "border-violet-300/30",
    iconBg: "bg-violet-100",
    iconColor: "text-violet-700",
  },
  exploring: {
    label: "Currently Exploring",
    icon: Compass,
    accent: "border-emerald-300/30",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-700",
  },
};

function ExpertiseSection() {
  const categories = Object.entries(expertise) as [
    keyof typeof expertise,
    string[],
  ][];

  return (
    <section className="bg-paper text-ink">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-10">
        <div className="grid gap-8 lg:items-center">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-script text-4xl leading-none text-pink sm:text-5xl">
              skills &amp; tools
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
              A loose collage of the tools I reach for most often.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-ink-soft">
              The stack is practical, not performative. I keep the toolkit small
              enough to stay focused and broad enough to move from strategy to
              shipping without changing gears too much.
            </p>
          </div>
        </div>
        <div className="mt-14 space-y-12">
          {categories.map(([key, items], groupIndex) => {
            const meta = CATEGORY_META[key];
            const Icon = meta.icon;

            return (
              <div key={key}>
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${meta.iconBg} ${meta.iconColor}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-ink-muted">
                    {meta.label}
                  </h3>
                  <div className="h-px flex-1 bg-border" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {items.map((item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, y: 12, rotate: 0 }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                        rotate: (index % 5) - 2,
                      }}
                      viewport={{ once: true, margin: "-8% 0px" }}
                      transition={{ duration: 0.35, delay: index * 0.03 }}
                      className={`rounded-[22px] border ${meta.accent} bg-card px-4 py-4 shadow-glow`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-full ${meta.iconBg} ${meta.iconColor}`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <p className="text-sm font-medium text-ink">{item}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectShowcase({
  project,
  reversed = false,
  large = false,
}: {
  project: (typeof featuredProjects)[number];
  reversed?: boolean;
  large?: boolean;
}) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={[
        "overflow-hidden rounded-[32px] border border-border-subtle bg-bg-elevated shadow-glow backdrop-blur-xl",
        large ? "p-0" : "p-0",
      ].join(" ")}
    >
      <div
        className={[
          large ? "grid gap-0 lg:grid-cols-2" : "grid gap-0 lg:grid-cols-2",
          "lg:items-center",
        ].join(" ")}
      >
        <div className={["p-6 sm:p-8", reversed ? "lg:order-2" : ""].join(" ")}>
          <Badge className="border-accent-blue/20 bg-accent-blue/10 text-text-primary">
            {project.category}
          </Badge>
          <div className="relative mt-5 flex items-center gap-3 text-sm text-text-muted">
            <span className="relative">
              {project.year}
              {large ? (
                <ScribbleCircle className="absolute -right-8 -top-8 h-16 w-16 text-accent-blue/80" />
              ) : null}
            </span>
            <span>•</span>
            <span>{project.features[0]}</span>
          </div>
          <h3 className="mt-5 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-4 text-sm leading-7 text-text-secondary">
            {project.summary}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={project.liveUrl} target="_blank" rel="noreferrer">
              Live Demo
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div
          className={[
            "border-border-subtle p-6 sm:p-8",
            reversed
              ? "lg:order-1 lg:border-r lg:border-l-0"
              : "border-t lg:border-t-0 lg:border-l",
          ].join(" ")}
        >
          {project.previewVideo ? (
            <div className="aspect-video w-full overflow-hidden border border-border-subtle">
              <ProjectPreviewVideo
                src={project.previewVideo}
                poster={project.previewPoster}
              />
            </div>
          ) : (
            <div className="grid gap-4">
              {project.screenshots.map((shot, shotIndex) => (
                <div
                  key={shot}
                  className="rounded-3xl border border-border-subtle bg-bg-base p-4"
                >
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.28em] text-text-muted">
                    <span>Preview 0{shotIndex + 1}</span>
                    <span className="h-2 w-2 rounded-full bg-accent-blue" />
                  </div>
                  <div className="mt-4 h-36 rounded-2xl border border-dashed border-border-subtle bg-hero-gradient" />
                  <p className="mt-4 text-sm text-text-secondary">{shot}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function SelectedWorkSection() {
  return (
    <section className="bg-section-blush text-section-dark">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-10">
        <div className="flex flex-col gap-5">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Real-world products built to solve real business challenges."
            description="Each project showcases clean architecture, modern design principles, and a meticulous attention to detail that ensures polished user experiences."
          />
        </div>

        <div className="mt-14 grid gap-6">
          <ProjectShowcase project={featuredProjects[0]!} large />
          {featuredProjects.slice(1, 3).map((project, index) => (
            <ProjectShowcase
              key={project.slug}
              project={project}
              reversed={index % 2 === 1}
            />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Button
            href="/projects"
            onClick={(event) => {
              event.preventDefault();
              navigate("/projects");
            }}
          >
            View All Projects
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="bg-section-lavender text-section-dark">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-10">
        <SectionHeading
          eyebrow="My Process"
          title="A clear, collaborative workflow that keeps projects moving."
          description="The process is intentionally simple so you always know what happens next."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="rounded-[28px] border border-border-subtle bg-bg-elevated p-6 shadow-glow transition-shadow"
            >
              <motion.p
                initial={{ opacity: 0, rotate: -8 }}
                whileInView={{ opacity: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.15 }}
                className="font-script text-4xl text-accent-blue"
              >
                0{index + 1}
              </motion.p>
              <h3 className="mt-3 text-xl font-semibold text-text-primary">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-text-secondary">
                {step.detail}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="bg-section-sand text-section-dark">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-10">
        <SectionHeading
          eyebrow="Testimonials"
          title="A few words from clients, presented with room to grow later."
          description="These are placeholders for now so the structure is ready without pretending we have finalized social proof."
        />
        {/* TODO: replace with real testimonial */}
        <div className="mt-12 flex gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[
            "Clear communication and strong follow-through.",
            "The final site felt premium and easy to manage.",
            "The collaboration was calm, fast, and practical.",
          ].map((quote, index) => (
            <div
              key={quote}
              className="min-w-[280px] flex-1 snap-center md:min-w-[360px]"
            >
              <RotatedCard index={index}>
                <article className="rounded-[28px] border border-border-subtle bg-bg-elevated p-6 shadow-glow">
                  <p className="font-script text-3xl text-accent-blue">note</p>
                  <p className="mt-4 text-sm leading-7 text-text-secondary">
                    “{quote}”
                  </p>
                  <div className="mt-6 h-px w-12 bg-gradient-to-r from-accent-blue to-transparent" />
                  <p className="mt-4 text-sm font-medium text-text-primary">
                    Client placeholder 0{index + 1}
                  </p>
                  <p className="font-script text-2xl text-text-muted">
                    — via email
                  </p>
                </article>
              </RotatedCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    [
      "How do projects start?",
      "We begin with a short discovery call to clarify the goal, audience, scope, and timeline before any design or build work begins.",
    ],
    [
      "Do you work directly with clients?",
      "Yes. I stay involved throughout the project so decisions stay aligned and communication stays simple.",
    ],
    [
      "What kinds of work do you take on?",
      "I focus on React applications, business websites, landing pages, WordPress, Shopify, and UI development.",
    ],
    [
      "How do revisions work?",
      "I prefer short feedback loops and structured check-ins so we can refine the work without losing momentum.",
    ],
  ];

  return (
    <section className="bg-section-blue text-section-dark">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <SectionHeading
          eyebrow="FAQ"
          title="Everything you might want to know."
          description="how we can collaborate, what to expect, and how to get started."
        />
        <div className="mt-10 grid gap-4">
          {faqs.map(([question, answer]) => (
            <details
              key={question}
              className="group rounded-[24px] border border-border-subtle bg-bg-elevated p-5 shadow-glow backdrop-blur-xl"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-text-primary">
                <span className="text-base font-medium">{question}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-text-muted transition group-open:rotate-180" />
              </summary>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-text-secondary">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function GithubSection() {
  const { repos, loading, error, hasUsername } = useGithubRepos();

  return (
    <section className="bg-section-lavender text-section-dark">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[32px] border border-border-subtle bg-bg-elevated p-6 shadow-glow backdrop-blur-xl sm:p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-text-muted">
              GitHub
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text-primary">
              Recent repositories
            </h2>
            <p className="mt-4 text-sm leading-7 text-text-secondary">
              {githubStatsFallback.openSourceLabel}
            </p>
            <div className="mt-6 flex items-center gap-3 text-sm text-text-secondary">
              <Github className="h-4 w-4 text-accent-blue" />
              <span>
                {hasUsername
                  ? "Live data is connected."
                  : "Add VITE_GITHUB_USERNAME to enable live data."}
              </span>
            </div>
            {loading ? (
              <Badge className="mt-6 inline-flex">
                Loading GitHub repos...
              </Badge>
            ) : null}
            {error ? (
              <p className="mt-6 text-sm text-text-secondary">{error}</p>
            ) : null}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {repos.slice(0, 4).map((repo) => (
              <a
                key={repo.name}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="rounded-[28px] border border-border-subtle bg-bg-elevated p-5 shadow-glow transition hover:-translate-y-1 hover:border-border-strong"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-base font-semibold text-text-primary">
                    {repo.name}
                  </h3>
                  <ExternalLink className="h-4 w-4 text-text-muted" />
                </div>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-text-secondary">
                  {repo.description || "No description provided."}
                </p>
                <div className="mt-4 flex items-center gap-3 text-xs text-text-muted">
                  <span>★ {repo.stargazers_count}</span>
                  <span>{repo.language || "N/A"}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 py-16 pb-24 sm:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-script text-4xl leading-none text-pink sm:text-5xl">
              let&apos;s build something great
            </p>
            <h2 className="mt-4 max-w-2xl text-balance text-4xl font-semibold tracking-tight text-paper sm:text-6xl">
              A good conversation is often the start of a better website.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-paper/75 sm:text-lg">
              If you want a site that feels warm, clear, and easy to trust, send
              a note and I&apos;ll take it from there.
            </p>
          </div>

          <div className="lg:col-span-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer className="bg-paper-alt text-ink">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>Designed and built for premium freelance work.</p>
        <div className="flex flex-wrap gap-4">
          <a href="mailto:shrutisohi43@gmail.com" className="hover:text-ink">
            Email
          </a>
          <a
            href="https://github.com/Shrutisohi01"
            target="_blank"
            rel="noreferrer"
            className="hover:text-ink"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/shruti-sohi"
            target="_blank"
            rel="noreferrer"
            className="hover:text-ink"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

function HomePage() {
  return (
    <Shell>
      <main>
        <Hero />
        <DetailSection />
        <SelectedWorkSection />
        <ExpertiseSection />
        <ServicesSection />
        <ProcessSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </Shell>
  );
}

function ProjectsPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const { repos, loading, error, hasUsername } = useGithubRepos();

  const filters = useMemo(
    () => [
      "All",
      ...new Set(featuredProjects.map((project) => project.category)),
    ],
    [],
  );

  const projects = featuredProjects.filter((project) => {
    const matchesFilter = filter === "All" || project.category === filter;
    const needle = query.trim().toLowerCase();
    const matchesSearch =
      needle.length === 0 ||
      [
        project.title,
        project.summary,
        project.category,
        ...project.technologies,
        ...project.features,
        ...project.challenges,
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    return matchesFilter && matchesSearch;
  });

  return (
    <Shell>
      <main className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 lg:pb-24 lg:pt-14">
        <div className="flex flex-col gap-5">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex w-fit items-center gap-2 text-sm text-text-secondary transition hover:text-text-primary"
          >
            <ChevronRight className="h-4 w-4 rotate-180" />
            Back to home
          </button>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-accent-cyan">
              Projects
            </p>
            <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-text-primary sm:text-6xl">
              A deeper look at featured work.
            </h1>
            {/* <p className="mt-5 text-base leading-7 text-text-secondary sm:text-lg">
              Search and filter the portfolio, then open each project to review the problem, solution, process, and lessons.
            </p> */}
          </div>
        </div>

        <div className="mt-10 grid gap-4 rounded-[28px] border border-border-subtle bg-bg-elevated p-4 shadow-glow backdrop-blur-xl lg:grid-cols-[1fr_auto] lg:items-center">
          <label className="flex items-center gap-3 rounded-2xl border border-border-subtle bg-bg-subtle px-4 py-3">
            <Search className="h-4 w-4 text-text-muted" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="w-full bg-transparent text-sm text-text-primary outline-none placeholder:text-text-muted"
              placeholder="Search projects, tools, features..."
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-text-muted transition hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </label>
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={
                  filter === item
                    ? "inline-flex items-center gap-2 rounded-full bg-text-primary px-4 py-2 text-sm font-medium text-bg-base"
                    : "inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-subtle px-4 py-2 text-sm text-text-secondary transition hover:bg-bg-elevated hover:text-text-primary"
                }
              >
                <Filter className="h-4 w-4" />
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6">
          <AnimatePresence mode="popLayout">
            {projects.map((project, index) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard project={project} featured={index === 0} />
                <div className="mt-4 grid gap-4 rounded-[28px] border border-border-subtle bg-bg-elevated p-6 text-sm text-text-secondary shadow-glow backdrop-blur-xl md:grid-cols-2 xl:grid-cols-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-text-muted">
                      Problem
                    </p>
                    <p className="mt-3 leading-7">{project.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-text-muted">
                      Solution
                    </p>
                    <p className="mt-3 leading-7">{project.solution}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-text-muted">
                      Features
                    </p>
                    <ul className="mt-3 space-y-2 leading-7">
                      {project.features.map((feature) => (
                        <li key={feature}>• {feature}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-text-muted">
                      Challenges
                    </p>
                    <ul className="mt-3 space-y-2 leading-7">
                      {project.challenges.map((challenge) => (
                        <li key={challenge}>• {challenge}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-text-muted">
                      Lessons Learned
                    </p>
                    <ul className="mt-3 space-y-2 leading-7">
                      {project.lessons.map((lesson) => (
                        <li key={lesson}>• {lesson}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-text-muted">
                      Technologies
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {projects.length === 0 ? (
            <div className="rounded-[28px] border border-border-subtle bg-bg-elevated p-10 text-center text-text-secondary">
              No projects match that search.
            </div>
          ) : null}
        </div>

        {/* <section className="mt-16 rounded-[32px] border border-border-subtle bg-bg-elevated p-6 shadow-glow backdrop-blur-xl sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-accent-cyan">GitHub API</p>
              <h2 className="mt-3 text-2xl font-semibold text-text-primary">Recent repositories</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-text-secondary">
                {hasUsername ? 'These are pulled from GitHub automatically.' : 'Set VITE_GITHUB_USERNAME to populate this area with live repositories.'}
              </p>
            </div>
            {loading ? <Badge>Loading GitHub repos...</Badge> : null}
          </div>
          {error ? <p className="mt-4 text-sm text-text-secondary">{error}</p> : null}
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {repos.slice(0, 6).map((repo) => (
              <a
                key={repo.name}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-border-subtle bg-bg-subtle p-5 transition hover:border-border-strong hover:bg-bg-elevated"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-base font-semibold text-text-primary">{repo.name}</h3>
                  <ExternalLink className="h-4 w-4 text-text-muted" />
                </div>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-text-secondary">{repo.description || 'No description provided.'}</p>
                <div className="mt-4 flex items-center gap-3 text-xs text-text-muted">
                  <span>★ {repo.stargazers_count}</span>
                  <span>{repo.language || 'N/A'}</span>
                </div>
              </a>
            ))}
          </div>
        </section> */}
      </main>
      <Footer />
    </Shell>
  );
}

export default function App() {
  const pathname = usePathname();

  return (
    <>
      <CustomCursor />
      {pathname.startsWith("/projects") ? <ProjectsPage /> : <HomePage />}
    </>
  );
}
