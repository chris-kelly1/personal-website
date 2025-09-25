import React, { useMemo, useRef, useState, Suspense } from "react";
import projects from "../../content/projects";
import type { Project } from "../../types/content";
const ProjectDialog = React.lazy(() => import("../dialogs/ProjectDialog"));
import { motion, useReducedMotion } from "framer-motion";

function ProjectCard({
  project,
  onOpen,
  buttonRef,
}: {
  project: Project;
  onOpen: () => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const motionInteractions = prefersReducedMotion
    ? {}
    : { whileHover: { scale: 1.01, y: -2 }, whileTap: { scale: 0.995 } };
  return (
    <motion.button
      ref={buttonRef}
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`${project.title} details`}
      className="text-left w-full rounded-lg border p-4 shadow-sm transition-shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-accent"
      {...motionInteractions}
    >
      <div className="h-48 rounded mb-4 overflow-hidden">
        <img
          src={project.image ?? "/images/projects/placeholder.svg"}
          alt={`${project.title} preview`}
          className="h-full w-full object-contain"
          loading="lazy"
          decoding="async"
          onError={(e) => {
            if (
              e.currentTarget.src.endsWith("/images/projects/placeholder.svg")
            )
              return;
            e.currentTarget.src = "/images/projects/placeholder.svg";
          }}
        />
      </div>
      <div className="flex flex-col h-32">
        <h3 className="font-medium text-lg mb-2">{project.title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 flex-grow">
          {project.blurb}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] text-slate-700 dark:text-slate-300"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.button>
  );
}

export default function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const gridVariants = useMemo(
    () => ({
      hidden: {},
      visible: { transition: { staggerChildren: 0.05 } },
    }),
    []
  );
  const itemVariants = useMemo(
    () => ({
      hidden: { opacity: 0, y: 8 },
      visible: { opacity: 1, y: 0 },
    }),
    []
  );

  function handleOpen(p: Project) {
    setSelected(p);
    setOpen(true);
  }
  function handleClose() {
    setOpen(false);
    // Restore focus to the triggering button if possible
    if (selected) {
      const ref = triggerRefs.current[selected.id];
      ref?.focus();
    }
    setSelected(null);
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold">Projects</h2>
      <motion.div
        className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={gridVariants}
      >
        {projects.map((p) => (
          <motion.div key={p.id} variants={itemVariants}>
            <ProjectCard
              project={p}
              onOpen={() => handleOpen(p)}
              buttonRef={(el) => (triggerRefs.current[p.id] = el)}
            />
          </motion.div>
        ))}
      </motion.div>
      <Suspense fallback={null}>
        <ProjectDialog project={selected} open={open} onClose={handleClose} />
      </Suspense>
    </div>
  );
}
