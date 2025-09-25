import React from "react";
import profile from "../../content/profile";
import useParallax from "../../hooks/useParallax";

export default function Hero() {
  const offset = useParallax({ ratio: 0.4 });

  return (
    <div className="relative min-h-[75vh] md:min-h-[85vh]">
      <div
        aria-hidden
        className="absolute -top-20 bottom-0 left-1/2 w-screen ml-[-50vw] z-0"
        style={{
          backgroundImage: `url(${profile.heroBanner})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: `translateY(${-(offset || 0) * 0.3}px)`,
          transition: "transform 0.1s linear",
          willChange: "transform",
          filter: "brightness(0.85)",
        }}
      />
      <div className="absolute -top-20 bottom-0 left-1/2 w-screen ml-[-50vw] z-10 bg-gradient-to-b from-black/30 to-black/10 dark:from-black/40 dark:to-black/20" />

      <div className="relative z-20 pt-20 pb-16 md:pt-24 md:pb-28">
        <div className="max-w-4xl">
          <div className="flex items-center gap-6 md:gap-10">
            <img
              src={profile.headshot}
              alt={`${profile.name} headshot`}
              className="h-64 w-48 md:h-80 md:w-64 rounded-lg shadow-lg object-cover"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div className="text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)]">
              <h1 className="text-3xl md:text-5xl font-bold text-white">
                {profile.name}
              </h1>
              <p className="mt-2 md:mt-3 text-lg md:text-xl opacity-95">
                {profile.tagline}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href="#about"
                  className="inline-flex items-center rounded-md bg-accent px-4 py-2 text-white shadow hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("about")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  More About Me
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-md bg-white/90 text-slate-900 px-4 py-2 shadow hover:bg-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
                >
                  Contact Me
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
