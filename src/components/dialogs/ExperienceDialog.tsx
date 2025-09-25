import React, { useEffect, useId, useMemo, useRef } from "react";
import FocusTrap from "focus-trap-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import type { Experience } from "../../types/content";

type ExperienceDialogProps = {
  experience: Experience | null;
  open: boolean;
  onClose: () => void;
};

export default function ExperienceDialog({
  experience,
  open,
  onClose,
}: ExperienceDialogProps) {
  const prefersReducedMotion = useReducedMotion();
  const titleId = useId();
  const descId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [open]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && open) {
        e.preventDefault();
        onClose();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const containerVariants: Variants = useMemo(
    () => ({
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
      exit: { opacity: 0 },
    }),
    []
  );

  const contentVariants: Variants = useMemo(() => {
    if (prefersReducedMotion) {
      return {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
        exit: { opacity: 0 },
      };
    }
    return {
      hidden: { opacity: 0, y: 8, scale: 0.98 },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: "spring" as const, stiffness: 400, damping: 30 },
      },
      exit: { opacity: 0, y: 8, scale: 0.98 },
    };
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {open && experience && (
        <FocusTrap
          active={open}
          focusTrapOptions={{
            initialFocus: () => closeButtonRef.current ?? document.body,
            returnFocusOnDeactivate: true,
            allowOutsideClick: true,
          }}
        >
          <motion.div
            className="fixed inset-0 z-50"
            role="presentation"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={containerVariants}
          >
            <div
              className="absolute inset-0 bg-black/60"
              onClick={onClose}
              aria-hidden="true"
            />
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <motion.div
                className="w-full max-w-2xl rounded-lg bg-white dark:bg-slate-900 shadow-xl ring-1 ring-black/10 dark:ring-white/10"
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                aria-describedby={descId}
                variants={contentVariants}
              >
                <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-5 py-4">
                  <div>
                    <h2 id={titleId} className="text-lg font-semibold">
                      {experience.role} · {experience.company}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {experience.start} – {experience.end}
                      {experience.location ? ` • ${experience.location}` : ""}
                    </p>
                  </div>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    className="rounded-md p-2 text-slate-500 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent"
                    aria-label="Close dialog"
                  >
                    ✕
                  </button>
                </div>
                <div id={descId} className="px-5 py-4 space-y-4">
                  <section>
                    <h3 className="text-sm font-semibold tracking-wide uppercase text-slate-500">
                      Summary
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-700 dark:text-slate-200">
                      {experience.blurb}
                    </p>
                  </section>
                  {experience.details?.length ? (
                    <section>
                      <h3 className="text-sm font-semibold tracking-wide uppercase text-slate-500">
                        Details
                      </h3>
                      <ul className="mt-2 list-disc pl-5 text-sm space-y-1">
                        {experience.details.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </section>
                  ) : null}
                  {experience.skills?.length ? (
                    <section>
                      <h3 className="text-sm font-semibold tracking-wide uppercase text-slate-500">
                        Skills
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {experience.skills.map((t) => (
                          <span
                            key={t}
                            className="inline-flex items-center rounded-full bg-accent-muted px-3 py-1 text-xs font-medium text-slate-800 dark:text-slate-900"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </section>
                  ) : null}
                  {experience.links?.length ? (
                    <section>
                      <h3 className="text-sm font-semibold tracking-wide uppercase text-slate-500">
                        Links
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-3">
                        {experience.links.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center rounded-md border px-3 py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-accent"
                            aria-label={l.ariaLabel ?? l.label}
                          >
                            {l.label}
                          </a>
                        ))}
                      </div>
                    </section>
                  ) : null}
                </div>
                <div className="border-t border-slate-200 dark:border-slate-800 px-5 py-3 flex justify-end">
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center rounded-md bg-accent px-4 py-2 text-white shadow hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </FocusTrap>
      )}
    </AnimatePresence>
  );
}
