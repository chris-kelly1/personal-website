import React from "react";
import { scrollToHash } from "../../lib/scroll";

export default function Footer() {
  return (
    <footer className="border-t py-6 text-center text-sm">
      <button
        className="fixed bottom-6 right-6 rounded-full bg-accent text-white px-4 py-2 shadow hover:bg-accent-hover"
        onClick={() => scrollToHash("#home")}
        aria-label="Back to top"
      >
        ↑ Top
      </button>
      © {new Date().getFullYear()} Your Name
    </footer>
  );
}
