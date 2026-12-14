import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { profile } from "@/lib/portfolio-data";

const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Footer() {
  const name = profile.heroName;

  const scrollToSection = (sectionId: string) => {
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer
      className="section-x relative overflow-hidden border-t border-border/60 py-12"
      data-testid="footer"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
        aria-hidden="true"
      />

      <div className="container-page flex flex-col items-center gap-8 md:flex-row md:justify-between md:gap-6">
        {/* Identity */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex items-center gap-3"
        >
          <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-gradient-to-tr from-primary to-accent p-[1.5px]">
              <img
                src={profile.avatar}
                alt=""
                loading="lazy"
                className="h-full w-full rounded-full object-cover"
              />
          </div>
          <div>
            <p className="font-display text-base font-bold leading-tight">
              {name}
            </p>
            <p className="text-xs text-muted-foreground">Full-stack engineer</p>
          </div>
        </motion.div>

        {/* Quick links */}
        <motion.nav
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          aria-label="Footer"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              {link.label}
            </button>
          ))}
        </motion.nav>

        {/* Copyright + back to top */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex items-center gap-4"
        >
          <p
            className="text-center text-xs text-muted-foreground"
            data-testid="footer-copyright"
          >
            &copy; {new Date().getFullYear()}{" "}
            {name}
            . All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border/70 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-foreground"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={15} />
          </button>
        </motion.div>
      </div>
    </footer>
  );
}
