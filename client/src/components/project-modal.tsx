import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
} from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import MediaViewer from "./media-viewer";

interface MediaItem {
  type: "image" | "video" | "youtube" | "vimeo";
  url: string;
  thumbnail: string;
}

interface ProjectModalProps {
  project: {
    title: string;
    description: string;
    longDescription?: string;
    media: MediaItem[];
    technologies: string[];
    liveUrl?: string;
    githubUrl?: string;
    features?: string[];
    alt?: string;
  } | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({
  project,
  isOpen,
  onClose,
}: ProjectModalProps) {
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  // A ref, not state: this value is written and read only inside effects and
  // never influences the rendered output, so storing it in state forced a
  // pointless re-render on every open. Refs are also not reactive dependencies,
  // which resolves the exhaustive-deps warning honestly — adding the state
  // variable to the dependency array would have re-run the effect each time it
  // changed and re-entered the scroll-lock branch.
  const scrollPositionRef = useRef(0);

  useEffect(() => {
    if (isOpen) {
      scrollPositionRef.current = window.scrollY;
      setCurrentMediaIndex(0);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      requestAnimationFrame(() => {
        window.scrollTo(0, scrollPositionRef.current);
      });
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
      const currentScrollY = window.scrollY;
      requestAnimationFrame(() => {
        window.scrollTo(0, currentScrollY);
      });
    };
  }, []);

  const nextMedia = useCallback(() => {
    if (project && project.media.length > 0) {
      setCurrentMediaIndex((prev) => (prev + 1) % project.media.length);
    }
  }, [project]);

  const prevMedia = useCallback(() => {
    if (project && project.media.length > 0) {
      setCurrentMediaIndex(
        (prev) => (prev - 1 + project.media.length) % project.media.length,
      );
    }
  }, [project]);

  useEffect(() => {
    if (!isOpen || !project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape":
          onClose();
          break;
        case "ArrowLeft":
          e.preventDefault();
          prevMedia();
          break;
        case "ArrowRight":
          e.preventDefault();
          nextMedia();
          break;
        case "Tab":
          break;
        default:
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, project, onClose, nextMedia, prevMedia]);

  if (!project) return null;

  const goToMedia = (index: number) => {
    if (
      project.media.length > 0 &&
      index >= 0 &&
      index < project.media.length
    ) {
      setCurrentMediaIndex(index);
    }
  };

  const ensureAbsoluteUrl = (url: string) => {
    if (!url || url === "#") return "#";
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
    return `https://${url}`;
  };

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="absolute inset-0 bg-background/85 backdrop-blur-xl"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="glass-panel relative flex h-full w-full max-w-5xl flex-col items-center justify-center overflow-hidden rounded-3xl shadow-xl md:h-[90vh]"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ type: "spring", damping: 26, stiffness: 300 }}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-[60] grid h-10 w-10 place-items-center rounded-full border border-border/70 bg-background/70 text-foreground backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-primary/40"
              data-testid="modal-close-button"
              aria-label="Close project details"
            >
              <X size={18} />
            </button>

            <div className="flex flex-col lg:flex-row h-full w-full overflow-y-auto overflow-x-hidden p-2">
              <div className="lg:w-1/2 relative flex flex-col p-4">
                <div className="relative w-full rounded-2xl overflow-hidden bg-black/20 aspect-video lg:aspect-square flex items-center justify-center">
                  {project.media.length > 0 &&
                  project.media[currentMediaIndex] ? (
                    <MediaViewer
                      media={project.media[currentMediaIndex]}
                      alt={`${project.title} - Media ${currentMediaIndex + 1}`}
                      className="w-full h-full object-cover rounded-2xl"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground bg-black/10">
                      No media available
                    </div>
                  )}

                  {project.media.length > 1 && (
                    <>
                      <button
                        onClick={prevMedia}
                        className="absolute left-4 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-primary-foreground"
                        data-testid="prev-media-button"
                        aria-label="Previous media"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        onClick={nextMedia}
                        className="absolute right-4 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-primary-foreground"
                        data-testid="next-media-button"
                        aria-label="Next media"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </>
                  )}
                </div>

                {project.media.length > 1 && (
                  <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                    {project.media.map((media, index) => (
                      <button
                        key={index}
                        onClick={() => goToMedia(index)}
                        className={`relative flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden transition-all duration-300 ${
                          index === currentMediaIndex
                            ? "ring-2 ring-primary scale-105"
                            : "opacity-60 hover:opacity-100"
                        }`}
                        data-testid={`thumbnail-${index}`}
                        role="tab"
                        aria-selected={index === currentMediaIndex}
                      >
                        <img
                          src={media.thumbnail}
                          alt={`${project.title} thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        {(media.type === "video" ||
                          media.type === "youtube" ||
                          media.type === "vimeo") && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                            <div className="w-5 h-5 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center pl-0.5">
                              <div className="w-0 h-0 border-l-[6px] border-l-white border-y-[4px] border-y-transparent"></div>
                            </div>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:w-1/2 p-6 lg:p-10 flex flex-col">
                <div className="mb-8">
                  <h2
                    className="mb-4 text-3xl font-bold lg:text-4xl"
                    data-testid="modal-project-title"
                  >
                    {project.title}
                  </h2>
                  <p
                    className="text-lg leading-relaxed text-muted-foreground"
                    data-testid="modal-project-description"
                  >
                    {project.description}
                  </p>
                </div>

                <div
                  className="flex flex-wrap gap-2 mb-8"
                  data-testid="modal-project-technologies"
                >
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.longDescription && (
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold mb-3">
                      About This Project
                    </h3>
                    <p
                      className="text-muted-foreground leading-relaxed"
                      data-testid="modal-project-long-description"
                    >
                      {project.longDescription}
                    </p>
                  </div>
                )}

                {project.features && project.features.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold mb-4">Key Features</h3>
                    <ul
                      className="space-y-3"
                      data-testid="modal-project-features"
                    >
                      {project.features.map((feature, index) => (
                        <li
                          key={index}
                          className="flex items-start text-muted-foreground"
                        >
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                          <span className="leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap gap-4 mt-auto pt-4">
                  {project.liveUrl && (
                    <Button
                      onClick={() =>
                        window.open(
                          ensureAbsoluteUrl(project.liveUrl || ""),
                          "_blank",
                          "noopener,noreferrer",
                        )
                      }
                      size="lg"
                      className="rounded-full px-7"
                      data-testid="modal-live-demo-button"
                    >
                      <ExternalLink size={18} className="mr-2" />
                      Live Demo
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button
                      onClick={() =>
                        window.open(
                          ensureAbsoluteUrl(project.githubUrl || ""),
                          "_blank",
                          "noopener,noreferrer",
                        )
                      }
                      variant="glass"
                      size="lg"
                      className="rounded-full px-7"
                      data-testid="modal-github-button"
                    >
                      <Github size={18} className="mr-2" />
                      View Code
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}
