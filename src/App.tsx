import Header from "./components/layout/Header";
import Section from "./components/layout/Section";
import Footer from "./components/layout/Footer";
import { Suspense, lazy } from "react";
const Hero = lazy(() => import("./components/sections/Hero"));
const About = lazy(() => import("./components/sections/About"));
const ProjectsSection = lazy(
  () => import("./components/sections/ProjectsSection")
);
const ExperienceSection = lazy(
  () => import("./components/sections/ExperienceSection")
);
const ContactSection = lazy(
  () => import("./components/sections/ContactSection")
);

export default function App() {
  return (
    <div className="font-sans text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900">
      <Header />
      <main>
        <Suspense
          fallback={<div className="container mx-auto px-4 py-8">Loading…</div>}
        >
          <Section id="home" className="py-0">
            <Hero />
          </Section>
          <Section id="about">
            <About />
          </Section>
          <Section id="projects">
            <ProjectsSection />
          </Section>
          <Section id="experience">
            <ExperienceSection />
          </Section>
          <Section id="contact">
            <ContactSection />
          </Section>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
