import React from "react";
import profile from "../../content/profile";
import { academics } from "../../content/academics";

export default function About() {
  return (
    <div className="grid md:grid-cols-[2fr,1fr] gap-8">
      <div>
        <h2 className="text-2xl font-semibold">About Me</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">{profile.bio}</p>
        {profile.skills && profile.skills.length > 0 && (
          <div className="mt-4">
            <h3 className="text-sm font-semibold tracking-wide uppercase text-slate-500">
              Skills
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center rounded-full bg-accent-muted px-3 py-1 text-xs font-medium text-slate-800 dark:text-slate-900"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
        {profile.resumeUrl && (
          <div className="mt-4">
            <a
              href={profile.resumeUrl}
              className="inline-flex items-center rounded-md bg-accent px-4 py-2 text-white shadow hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
            >
              Resume
            </a>
          </div>
        )}
      </div>
      <div className="flex items-start gap-2 mt-8">
        <img
          src={academics.logo}
          alt={`${academics.university} Logo`}
          className="h-[122px] w-[122px] shrink-0 object-contain"
        />
        <div>
          <p className="font-semibold text-lg">{academics.university}</p>
          {academics.degrees.map((degree, i) => (
            <p key={i} className="font-medium">
              {degree}
            </p>
          ))}
          <p className="text-sm text-slate-500">
            Concentration in {academics.concentration}
          </p>
        </div>
      </div>
    </div>
  );
}
