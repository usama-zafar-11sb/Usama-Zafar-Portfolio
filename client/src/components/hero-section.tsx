import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/portfolio-data";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const transition = (delay: number) => ({
  duration: 0.8,
  delay,
  ease: [0.22, 1, 0.36, 1] as const,
});

export default function HeroSection() {
  const [typingText, setTypingText] = useState("");
  const fullText = profile.heroTitle;

  useEffect(() => {
    let index = 0;
    let timer: ReturnType<typeof setInterval>;

    const startTyping = () => {
      timer = setInterval(() => {
        if (index <= fullText.length) {
          setTypingText(fullText.slice(0, index));
          index++;
        } else {
          clearInterval(timer);
        }
      }, 70);
    };

    startTyping();

    return () => {
      if (timer) {
        clearInterval(timer);
      }
    };
  }, [fullText]);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      className="section-x grain relative flex min-h-[100svh] items-center justify-center overflow-hidden pb-16 pt-28 lg:pb-20 lg:pt-32"
    >
      {/* Layered background: grid → aurora → vignette */}
      <div className="grid-backdrop" aria-hidden="true" />
      <div className="aurora" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background"
        aria-hidden="true"
      />

      {/*
        One grid drives both layouts. Mobile keeps DOM order (image → copy) as a
        single centred column; from `lg` up the image is pushed to column two so
        the hero reads left-copy / right-portrait. Two columns also mean the
        section height is max(copy, portrait) rather than their sum, which is
        what keeps both CTAs above the fold on a ~800px viewport.
      */}
      <div className="container-page relative z-10 grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Portrait */}
        <motion.div
          className="flex justify-center lg:order-2"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={transition(0)}
        >
          <div className="group relative h-36 w-36 sm:h-44 sm:w-44 lg:h-72 lg:w-72 xl:h-80 xl:w-80">
            {/* Wider radius + lower opacity: a softer falloff that reads as
                ambient light rather than a halo competing with the face. */}
            <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-primary via-accent to-primary opacity-[0.22] blur-3xl transition-opacity duration-700 group-hover:opacity-40" />
            <div className="absolute inset-0 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,hsl(var(--primary)),hsl(var(--accent)),transparent_55%,hsl(var(--primary)))] p-[2px] motion-reduce:animate-none">
              <div className="h-full w-full rounded-full bg-background" />
            </div>
            <div className="absolute inset-[5px] overflow-hidden rounded-full bg-muted ring-1 ring-border">
              <img
                  src={profile.avatar}
                  alt={profile.heroName}
                  width={320}
                  height={320}
                  // React 18 passes unknown lowercase attributes straight to the
                  // DOM; the camelCase `fetchPriority` prop is React 19+ only and
                  // warns here.
                  {...{ fetchpriority: "high" }}
                  className="h-full w-full rounded-full object-cover transition-transform duration-700 ease-out-quint group-hover:scale-[1.08]"
                />
            </div>
          </div>
        </motion.div>

        {/* Copy */}
        <div className="flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
          {/* Availability pill */}
          <motion.div
            className="inline-flex items-center gap-2.5 rounded-full border border-border/60 bg-background/60 px-4 py-2.5 text-[0.8125rem] font-medium leading-none tracking-[0.01em] text-muted-foreground shadow-sm backdrop-blur-xl"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={transition(0.15)}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-success" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            Available for new opportunities
          </motion.div>

          {/* Greeting + name */}
          <motion.h1
            className="mt-7 text-display-sm sm:text-display-md xl:text-display-lg"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={transition(0.25)}
          >
            {/*
              `tracking-normal` is load-bearing: the display scale sets
              letter-spacing in `em`, which computes to an absolute -2.24px at
              the h1's 64px size and then inherits down to this 20px span —
              roughly -11% of its own size, which visibly crushes the letters.
              Resetting it lets the greeting breathe at its own scale.
            */}
            <span className="mb-2.5 block text-lg font-medium leading-snug tracking-normal text-muted-foreground/85 sm:text-xl">
              Hi, I'm
            </span>
            <span className="gradient-text animate-gradient-pan motion-reduce:animate-none">
              {profile.heroName}
            </span>
          </motion.h1>

          {/* Typed role */}
          <motion.div
            className="mt-5 flex min-h-[2.25rem] items-center text-lg font-medium text-foreground/85 sm:text-xl md:min-h-[2.75rem] md:text-2xl"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={transition(0.35)}
          >
            {/*
              The visual text is rebuilt one character at a time, so exposing it
              to assistive tech would announce a new partial string on every
              tick. The animation is presentational; the full title is offered
              once, statically, instead.
            */}
            <span className="sr-only">{fullText}</span>
            <span className="font-mono tracking-tight" aria-hidden="true">
              {typingText}
            </span>
            <span
              className="ml-0.5 inline-block h-[1.1em] w-[2px] rounded-full bg-primary align-middle animate-blink-caret"
              aria-hidden="true"
            />
          </motion.div>

          {/* Subtitle */}
          <motion.p
            className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:max-w-xl"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={transition(0.45)}
          >
            {profile.heroSubtitle}
          </motion.p>

          {/* Actions */}
          <motion.div
            className="mt-10 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:gap-3.5"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={transition(0.55)}
          >
            <button
              onClick={() => scrollToSection("projects")}
              // `pr-6` against `pl-7`: the trailing icon carries its own optical
              // whitespace, so equal padding would read as right-heavy.
              className="group inline-flex h-[3.25rem] w-full items-center justify-center gap-2 rounded-2xl bg-primary pl-7 pr-6 text-base font-semibold tracking-[-0.01em] text-primary-foreground shadow-glow-sm transition-all duration-300 ease-out-quint hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] motion-reduce:hover:translate-y-0 sm:w-auto"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out-quint group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0" />
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              // Held one step back from the primary (softer border, slightly
              // dimmed label) so the pair reads as a clear hierarchy rather than
              // two competing buttons; both resolve to full strength on hover.
              className="group inline-flex h-[3.25rem] w-full items-center justify-center gap-2 rounded-2xl border border-border/70 bg-foreground/[0.03] pl-7 pr-6 text-base font-semibold tracking-[-0.01em] text-foreground/90 backdrop-blur-xl transition-all duration-300 ease-out-quint hover:-translate-y-0.5 hover:border-primary/40 hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] motion-reduce:hover:translate-y-0 sm:w-auto"
            >
              Contact Me
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out-quint group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
