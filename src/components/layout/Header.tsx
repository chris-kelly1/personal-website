import React, { useMemo } from "react";
import useActiveSection from "../../hooks/useActiveSection";
import { scrollToHash } from "../../lib/scroll";

export default function Header() {
  const links = useMemo(
    () => [
      { id: "home", label: "CK", bold: true },
      { id: "about", label: "About" },
      { id: "projects", label: "Projects" },
      { id: "experience", label: "Experience" },
      { id: "contact", label: "Contact" },
    ],
    []
  );
  const active = useActiveSection(links.map((l) => l.id));

  return (
    <header
      className={
        "sticky top-0 z-30 border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur"
      }
    >
      <nav className="container mx-auto px-4 py-5 flex items-center justify-between">
        <div className="flex items-center gap-6">
          {links.slice(0, 1).map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToHash(`#${l.id}`);
              }}
              className={
                (l.bold ? "font-semibold " : "") +
                (active === l.id ? "text-accent" : "hover:underline") +
                " text-lg"
              }
            >
              {l.label}
            </a>
          ))}
        </div>
        <input id="nav-toggle" type="checkbox" className="peer hidden" />
        <label
          htmlFor="nav-toggle"
          className="sm:hidden p-2 rounded border cursor-pointer select-none"
          aria-label="Toggle navigation menu"
        >
          ☰
        </label>
        <div className="hidden sm:flex items-center gap-6">
          {links.slice(1).map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToHash(`#${l.id}`);
              }}
              className={
                (active === l.id ? "text-accent" : "hover:underline") +
                " text-lg"
              }
            >
              {l.label}
            </a>
          ))}
        </div>
      </nav>
      <div className="sm:hidden peer-checked:block border-t">
        <div className="container mx-auto px-4 py-2 flex flex-col gap-2">
          {links.slice(1).map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault();
                const checkbox = document.getElementById(
                  "nav-toggle"
                ) as HTMLInputElement | null;
                if (checkbox) checkbox.checked = false;
                scrollToHash(`#${l.id}`);
              }}
              className={active === l.id ? "text-accent" : "hover:underline"}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
