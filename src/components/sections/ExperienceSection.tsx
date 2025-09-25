import React, { useMemo, useRef, useState, Suspense } from "react";
import experience from "../../content/experience";
import type { Experience } from "../../types/content";
const ExperienceDialog = React.lazy(
  () => import("../dialogs/ExperienceDialog")
);
import { motion, useReducedMotion } from "framer-motion";

function ExperienceItem({
  item,
  onOpen,
  buttonRef,
}: {
  item: Experience;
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
      aria-label={`${item.role} at ${item.company} details`}
      className="w-full text-left rounded-lg border p-4 shadow-sm transition-shadow transition-colors hover:shadow-md hover:bg-slate-50 dark:hover:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer group"
      {...motionInteractions}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-medium">
            {item.role} · {item.company}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-300">
            {item.start} – {item.end} • {item.location ?? "—"}
          </div>
        </div>
        <svg
          className="mt-1 h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-600 dark:group-hover:text-slate-300"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M9 5l7 7-7 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <p className="mt-2 text-sm">{item.blurb}</p>
      <div className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent">
        <span>View details</span>
        <svg
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M9 5l7 7-7 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </motion.button>
  );
}

export default function ExperienceSection() {
  const [selected, setSelected] = useState<Experience | null>(null);
  const [open, setOpen] = useState(false);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const listVariants = useMemo(
    () => ({
      hidden: {},
      visible: { transition: { staggerChildren: 0.05 } },
    }),
    []
  );
  const itemVariants = useMemo(
    () => ({ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }),
    []
  );

  function handleOpen(e: Experience) {
    setSelected(e);
    setOpen(true);
  }
  function handleClose() {
    setOpen(false);
    if (selected) {
      const ref = triggerRefs.current[selected.id];
      ref?.focus();
    }
    setSelected(null);
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold">Experience</h2>
      <motion.ul
        className="mt-4 space-y-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={listVariants}
      >
        {experience.map((e) => (
          <motion.li key={e.id} variants={itemVariants}>
            <ExperienceItem
              item={e}
              onOpen={() => handleOpen(e)}
              buttonRef={(el) => (triggerRefs.current[e.id] = el)}
            />
          </motion.li>
        ))}
      </motion.ul>
      <Suspense fallback={null}>
        <ExperienceDialog
          experience={selected}
          open={open}
          onClose={handleClose}
        />
      </Suspense>
    </div>
  );
}
