import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}

/**
 * Shared section header so every section on the page keeps the same
 * eyebrow → title → description rhythm and entrance animation.
 * Inherits `initial`/`animate` from the parent motion container.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn("mx-auto mb-14 max-w-2xl text-center sm:mb-20", className)}
    >
      <motion.span variants={fadeUp} className="eyebrow">
        {eyebrow}
      </motion.span>

      <motion.h2
        variants={fadeUp}
        className="mt-5 text-display-sm sm:text-display-md lg:text-[3.5rem] lg:leading-[1.05]"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          variants={fadeUp}
          className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

export { fadeUp };
