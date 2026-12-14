import { motion, AnimatePresence } from "framer-motion";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { projects } from "@/lib/portfolio-data";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ImageOff } from "lucide-react";
import SectionHeading, { fadeUp } from "@/components/ui/section-heading";
import ProjectModal from "./project-modal";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function ProjectsSection() {
  const { ref, isIntersecting } = useIntersectionObserver();
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<{
    title: string;
    description: string;
    longDescription?: string;
    media: Array<{
      type: "image" | "video" | "youtube" | "vimeo";
      url: string;
      thumbnail: string;
    }>;
    technologies: string[];
    liveUrl?: string;
    githubUrl?: string;
    features?: string[];
    alt?: string;
  } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleProjectClick = (project: any) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const visibleProjects = showAll ? projects : projects.slice(0, 6);

  return (
    <section
      id="projects"
      className="section-y section-x relative overflow-hidden"
      ref={ref}
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/4 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-primary/[0.06] blur-[130px]"
        aria-hidden="true"
      />

      <motion.div
        className="container-page relative z-10"
        initial="hidden"
        animate={isIntersecting ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <SectionHeading
          eyebrow="Selected Works"
          title={
            <>
              Featured <span className="gradient-text">Projects</span>
            </>
          }
          description="A showcase of digital products crafted with precision, focusing on user experience and scalable architecture."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
                <motion.article
                  key={project.title}
                  layout
                  variants={cardVariants}
                  className="project-card surface-card card-hover group flex cursor-pointer flex-col overflow-hidden"
                  onClick={() => handleProjectClick(project)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      handleProjectClick(project);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`View case study for ${project.title}`}
                  data-testid={`project-card-${project.title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {/* Media */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted/40">
                    {project.media.length > 0 &&
                    project.media[0].type === "video" ? (
                      <video
                        className="h-full w-full object-cover transition-transform duration-700 ease-out-quint group-hover:scale-105"
                        poster={project.media[0].thumbnail}
                        muted
                        preload="metadata"
                        playsInline
                      >
                        <source src={project.media[0].url} type="video/mp4" />
                      </video>
                    ) : project.media.length > 0 ? (
                      <img
                        src={project.media[0].url}
                        alt={project.alt || project.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out-quint group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
                        <ImageOff size={26} strokeWidth={1.5} />
                        <p className="text-xs font-medium">
                          No media available
                        </p>
                      </div>
                    )}

                    <div
                      className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent opacity-90"
                      aria-hidden="true"
                    />

                    {/* Tech chips + affordance */}
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                      <div className="flex max-w-[80%] flex-wrap gap-1.5">
                        {project.technologies
                          .slice(0, 3)
                          .map((tech: string) => (
                            <span
                              key={tech}
                              className="rounded-full border border-border/60 bg-background/70 px-2.5 py-1 text-[0.6875rem] font-medium text-foreground backdrop-blur-md"
                            >
                              {tech}
                            </span>
                          ))}
                        {project.technologies.length > 3 && (
                          <span className="rounded-full border border-border/60 bg-background/70 px-2.5 py-1 text-[0.6875rem] font-medium text-muted-foreground backdrop-blur-md">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>

                      <span className="grid h-9 w-9 shrink-0 translate-y-2 place-items-center rounded-full bg-primary text-primary-foreground opacity-0 shadow-glow-sm transition-all duration-300 ease-out-quint group-hover:translate-y-0 group-hover:opacity-100">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="line-clamp-1 text-lg font-bold transition-colors duration-300 group-hover:text-primary md:text-xl">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      View case study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </motion.article>
              ))}
        </div>

        {/* Empty state */}
        {projects.length === 0 && (
          <motion.div
            variants={fadeUp}
            className="surface-card p-14 text-center"
          >
            <ImageOff
              className="mx-auto mb-4 text-muted-foreground"
              size={30}
              strokeWidth={1.5}
            />
            <h3 className="text-lg font-bold">No projects yet</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Featured work will appear here.
            </p>
          </motion.div>
        )}

        <AnimatePresence>
          {projects.length > 6 && (
            <motion.div
              className="mt-14 text-center"
              initial={{ opacity: 0, y: 16 }}
              animate={
                isIntersecting ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
              }
              transition={{ delay: 0.3 }}
            >
              <Button
                onClick={() => setShowAll(!showAll)}
                variant="glass"
                size="xl"
                data-testid="button-toggle-projects"
              >
                {showAll ? "Show Less" : `View All ${projects.length} Projects`}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        <ProjectModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </motion.div>
    </section>
  );
}
