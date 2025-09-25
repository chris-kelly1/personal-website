import { ProjectSchema, type Project } from "../types/content";
import { z } from "zod";

const raw: Array<z.input<typeof ProjectSchema>> = [
  {
    id: "recomedia",
    title: "Recomedia",
    blurb: "AI-Powered media recommendations",
    description: `
      Designed, iterated and coded an app with 3 other Stanford
      students that brings personalized media recommendations to users based 
      on upcoming trips or events in their life. Our app syncs with a users calendar
      and uses AI to recommend media based on their location and calendar events. 
      Users can also input any search query and our app will return the most relevant
      movies, tv shows, and songs connected to that query. I contributed across the stack
      from designing and implementing the UI to setting up the core search functionality with
      Anthropic's Claude API.
    `,
    tech: ["React Native", "TypeScript", "Supabase"],
    year: "2024",
    links: [
      { label: "Website", href: "https://recomedia.app" },
      {
        label: "Demo Video",
        href: "https://www.youtube.com/watch?v=rxLBP99Ysp0",
      },
    ],
    image: "/images/projects/recomedia-logo.png",
  },
  {
    id: "snippets",
    title: "Snippets",
    blurb: "Communicate with your friends via song lyrics",
    description: `
      Built React Native app from scratch with a team of 4 students that allows users to communicate with their 
      friends via song lyrics. Users search for song lyrics, and our app finds matching lyrics
      and sends the relevant audio clip containing those lyrics. I primarily contributed to the
      backend and database setup. I set up a FastAPI backend that supported the core lyric search functionality.
      Relied on combination of APIs: Genius API for lyric search, LRC Lyrics API for timestamp extraction,
      and YouTube API for audio clip retrieval.
    `,
    tech: ["React Native", "TypeScript", "Python", "FastAPI", "Supabase"],
    year: "2025",
    links: [
      {
        label: "Demo Video",
        href: "https://drive.google.com/file/d/1PF_gEWwhE_El-QqYNqVkDmYFcvmoCkL3/view?usp=sharing",
      },
      { label: "GitHub", href: "https://github.com/chris-kelly1/snippets" },
    ],
    image: "/images/projects/snippets.png",
  },
  {
    id: "personal-website",
    title: "Portfolio Website",
    blurb: "Personal website showcasing my projects and experience",
    description: `
      Built and designed this personal website to showcase projects and
      experience. Focused on performance, accessibility, and maintainability.
      Uses Zod to strongly type and validate content models, Framer Motion for
      tasteful, reduced-motion–aware animations, and a clean, responsive UI
      powered by Tailwind CSS and React.
    `,
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    highlights: [
      "Accessible dialog with keyboard and focus management",
      "Respects reduced motion user preferences",
      "Responsive design with Tailwind CSS",
    ],
    year: "2025",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/chris-kelly1/personal-website",
      },
    ],
    image: "/images/projects/personal-website.png",
  },
];

const projects: Project[] = raw.map((p) => ProjectSchema.parse(p));
export default projects;
