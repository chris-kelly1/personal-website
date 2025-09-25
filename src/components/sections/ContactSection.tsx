import React from "react";
import profile from "../../content/profile";

export default function ContactSection() {
  return (
    <div>
      <h2 className="text-2xl font-semibold">Contact</h2>
      <p className="mt-2">
        Email:{" "}
        <a
          className="text-blue-600 underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
          href={`mailto:${profile.email}`}
        >
          {profile.email}
        </a>
      </p>
      <ul className="mt-2 flex gap-3 flex-wrap">
        {profile.socials.map((s) => (
          <li key={s.href}>
            <a
              className="underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
              href={s.href}
              aria-label={s.ariaLabel ?? s.label}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
