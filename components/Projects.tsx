"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FolderGit2,
  X,
  ArrowLeft,
  Image as ImageIcon,
  CheckCircle2,
} from "lucide-react";
import { projects } from "@/app/data/projects";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[number] | null
  >(null);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <section id="projects" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-500">
            Portfolio
          </p>

          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            Featured Projects<span className="text-blue-500">.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-[var(--muted)]">
            A selection of projects combining electrical engineering,
            automation, data center operations, and software development.
          </p>
        </motion.div>

        {/* PROJECT CARDS */}
        <motion.div
          animate={{
            scale: selectedProject ? 0.96 : 1,
            opacity: selectedProject ? 0.25 : 1,
          }}
          transition={{ duration: 0.35 }}
          className="grid gap-6 md:grid-cols-2"
        >
          {projects.map((project, index) => (
            <motion.button
              type="button"
              key={project.number}
              onClick={() => setSelectedProject(project)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
              className="group w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 text-left transition-colors duration-300 hover:border-blue-500/50"
            >
              {/* PROJECT PREVIEW IMAGE */}
              <div className="mb-7 flex h-52 w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-black/5 p-2">
                {project.images.length > 0 ? (
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <FolderGit2 size={42} className="text-[var(--muted)]" />
                )}
              </div>
              <div className="mb-8 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                  <FolderGit2 size={23} />
                </div>

                <span className="text-sm font-medium text-[var(--muted)]">
                  {project.number}
                </span>
              </div>

              <p className="mb-2 text-sm font-medium text-blue-500">
                {project.category}
              </p>

              <h3 className="mb-4 text-2xl font-bold">{project.title}</h3>

              <p className="min-h-20 text-sm leading-7 text-[var(--muted)]">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--muted)]"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[var(--border)] pt-5">
                <span className="text-xs font-medium text-[var(--muted)]">
                  {project.status}
                </span>

                <span className="text-sm font-semibold text-blue-500 transition group-hover:translate-x-1">
                  Explore Project →
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* PROJECT DETAIL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-detail"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.65,
                rotateY: 35,
                y: 60,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                rotateY: 0,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.7,
                rotateY: -25,
                y: 40,
              }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 18,
              }}
              onClick={(event) => event.stopPropagation()}
              className="relative my-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--background)] shadow-2xl"
            >
              {/* CLOSE BUTTON */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project detail"
                className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition hover:bg-blue-500 hover:text-white"
              >
                <X size={21} />
              </button>

              <div className="max-h-[85vh] overflow-y-auto">
                {/* HEADER */}
                <div className="border-b border-[var(--border)] p-7 md:p-10">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="mb-8 flex items-center gap-2 text-sm font-medium text-[var(--muted)] transition hover:text-blue-500"
                  >
                    <ArrowLeft size={17} />
                    Back to Projects
                  </button>

                  <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-500">
                    {selectedProject.category}
                  </p>

                  <h3 className="max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
                    {selectedProject.title}
                    <span className="text-blue-500">.</span>
                  </h3>

                  <p className="mt-5 max-w-3xl leading-8 text-[var(--muted)]">
                    {selectedProject.description}
                  </p>

                  <div className="mt-6">
                    <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-500">
                      {selectedProject.status}
                    </span>
                  </div>
                </div>

                {/* PROJECT PHOTOS */}
                <div className="p-7 md:p-10">
                  <div className="mb-6 flex items-center gap-3">
                    <ImageIcon className="text-blue-500" size={22} />
                    <h4 className="text-xl font-bold">Project Gallery</h4>
                  </div>

                  {selectedProject.images.length > 0 ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {selectedProject.images.map((image, index) => (
                        <div
                          key={image}
                          className="flex items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-black/5 p-2"
                        >
                          <img
                            src={image}
                            alt={`${selectedProject.title} documentation ${index + 1}`}
                            className="h-auto max-h-[650px] w-full object-contain transition duration-500"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-8 text-center">
                      <ImageIcon
                        size={40}
                        className="mb-4 text-[var(--muted)]"
                      />
                      <p className="font-semibold">Project Documentation</p>
                      <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--muted)]">
                        Project photos and documentation will be displayed here.
                      </p>
                    </div>
                  )}

                  {/* PROJECT FUNCTIONS */}
                  <div className="mt-12">
                    <h4 className="mb-6 text-xl font-bold">
                      Key Features & Functions
                    </h4>

                    <div className="grid gap-4 md:grid-cols-2">
                      {selectedProject.functions.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                        >
                          <CheckCircle2
                            size={19}
                            className="mt-0.5 shrink-0 text-blue-500"
                          />
                          <p className="text-sm leading-7 text-[var(--muted)]">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* TECHNOLOGIES */}
                  <div className="mt-12">
                    <h4 className="mb-5 text-xl font-bold">
                      Technologies Used
                    </h4>

                    <div className="flex flex-wrap gap-3">
                      {selectedProject.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-medium"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* FOOTER */}
                <div className="border-t border-[var(--border)] px-7 py-6 text-center md:px-10">
                  <p className="text-sm text-[var(--muted)]">
                    Project {selectedProject.number} — Portfolio
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
