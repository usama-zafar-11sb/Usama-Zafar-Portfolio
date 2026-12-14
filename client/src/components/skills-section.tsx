import { motion } from "framer-motion";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import SectionHeading from "@/components/ui/section-heading";
import { skills } from "@/lib/portfolio-data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, staggerChildren: 0.06 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function SkillsSection() {
  const { ref, isIntersecting } = useIntersectionObserver();

  return (
    <section
      id="skills"
      className="section-y section-x relative overflow-hidden"
      ref={ref}
    >
      <div
        className="pointer-events-none absolute left-0 top-0 h-[34rem] w-[34rem] rounded-full bg-accent/[0.07] blur-[130px]"
        aria-hidden="true"
      />

      <motion.div
        className="container-page relative z-10"
        initial="hidden"
        animate={isIntersecting ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <SectionHeading
          eyebrow="Capabilities"
          title={
            <>
              Technical <span className="gradient-text">Skills</span>
            </>
          }
          description="A comprehensive skill set combining core mathematical expertise with modern web engineering and problem-solving architectures."
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {skills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill._id}
                    variants={cardVariants}
                    className="skill-card surface-card card-hover group relative flex aspect-square flex-col items-center justify-center overflow-hidden p-4 text-center sm:p-6"
                    data-testid={`skill-card-${skill.name.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {/* Hover wash */}
                    <div
                      className="absolute inset-0 bg-gradient-to-b from-primary/[0.08] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      aria-hidden="true"
                    />

                    <div className="relative z-10 flex flex-col items-center">
                      {/* Fixed-size icon slot keeps the skill grid aligned. */}
                      <span className="skill-icon mb-4 grid h-11 w-11 place-items-center">
                        <Icon
                          className={skill.color || "text-primary"}
                          size={44}
                          aria-hidden="true"
                        />
                      </span>

                      <h3 className="text-sm font-semibold leading-tight transition-colors duration-300 group-hover:text-primary sm:text-base">
                        {skill.name}
                      </h3>

                      {skill.description && (
                        <p className="mt-1.5 line-clamp-2 max-w-full text-xs leading-snug text-muted-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          {skill.description}
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
        </div>
      </motion.div>
    </section>
  );
}
