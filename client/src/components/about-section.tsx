import { motion } from "framer-motion";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { GraduationCap, Code2, Check, Sparkles } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import SectionHeading, { fadeUp } from "@/components/ui/section-heading";
import SpotlightCard from "@/components/ui/spotlight-card";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, staggerChildren: 0.12 },
  },
};

export default function AboutSection() {
  const { ref, isIntersecting } = useIntersectionObserver();

  const achievements = profile.aboutAchievements;

  const pillars = [
    {
      icon: GraduationCap,
      title: "Education & Logic",
      body: profile.aboutEducation,
      testId: "card-education",
      tint: "text-primary",
      tintBg: "bg-primary/10",
    },
    {
      icon: Code2,
      title: "Experience & Engineering",
      body: profile.aboutExperience,
      testId: "card-experience",
      tint: "text-accent",
      tintBg: "bg-accent/10",
    },
  ];

  const stats = [
    { value: "3+", label: "Years Experience", tint: "text-primary" },
    { value: "50+", label: "Projects Shipped", tint: "text-accent" },
  ];

  return (
    <section
      id="about"
      className="section-y section-x relative overflow-hidden"
      ref={ref}
    >
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-[32rem] w-[32rem] rounded-full bg-primary/[0.07] blur-[120px]"
        aria-hidden="true"
      />

      <motion.div
        className="container-page relative z-10"
        initial="hidden"
        animate={isIntersecting ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <SectionHeading
          eyebrow="Discover"
          title={
            <>
              About <span className="gradient-text">Me</span>
            </>
          }
          description="A blend of mathematical logic and creative engineering, focused on building robust and scalable digital experiences."
        />

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Pillars */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {pillars.map((pillar) => (
              <motion.div
                key={pillar.title}
                variants={fadeUp}
                className="group h-full"
              >
                <SpotlightCard
                  className="h-full p-7 md:p-9"
                  data-testid={pillar.testId}
                >
                  <div className="flex items-start gap-5">
                    <div
                      className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${pillar.tintBg} ${pillar.tint} transition-transform duration-500 ease-spring group-hover:scale-110`}
                    >
                      <pillar.icon size={26} strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="mb-3 text-xl font-bold md:text-2xl">
                        {pillar.title}
                      </h3>
                      <p className="leading-relaxed text-muted-foreground">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          {/* Highlights */}
          <motion.div variants={fadeUp} className="lg:col-span-5">
            <SpotlightCard
              className="flex h-full flex-col p-7 md:p-9"
              data-testid="card-achievements"
            >
              <div className="mb-7 flex items-center gap-3">
                <Sparkles className="text-primary" size={22} />
                <h3 className="text-xl font-bold md:text-2xl">What I Bring</h3>
              </div>

              <ul className="flex-1 space-y-4">
                {achievements.map((achievement: string, index: number) => (
                      <motion.li
                        key={index}
                        className="group/item flex items-start gap-3.5"
                        initial={{ opacity: 0, x: -16 }}
                        animate={
                          isIntersecting
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: -16 }
                        }
                        transition={{
                          delay: 0.4 + index * 0.08,
                          duration: 0.5,
                        }}
                      >
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover/item:bg-primary group-hover/item:text-primary-foreground">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        <span className="leading-snug text-muted-foreground transition-colors duration-300 group-hover/item:text-foreground">
                          {achievement}
                        </span>
                      </motion.li>
                    ))}
              </ul>

              <div className="hairline my-7" aria-hidden="true" />

              <div className="grid grid-cols-2 gap-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-border/60 bg-foreground/[0.02] p-4 text-center"
                  >
                    <div
                      className={`font-display text-3xl font-bold ${stat.tint}`}
                    >
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
