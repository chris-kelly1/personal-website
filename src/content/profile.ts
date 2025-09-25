import { ProfileSchema, type Profile } from "../types/content";

const data: Profile = ProfileSchema.parse({
  name: "Chris Kelly's Site",
  title: "New grad",
  tagline: "Learn more about me and my work",
  bio: "Hello! My name is Chris Kelly. I grew up in El Segundo, CA and recently graduated from Stanford with my Master’s in Computer Science. I like turning ambiguous problems into simple, useful products. I thrive in roles that mix product strategy and code—Product Management, Software Engineering, or Forward Deployed Engineering—where impact matters more than title. Outside of work, I’m a lifelong athlete; four years on Stanford Men’s Volleyball taught me how to compete, communicate, and win as a team and now I’m excited to bring that same team-first energy to building products that matter. ",
  headshot: "/images/headshot.jpg",
  heroBanner: "/images/hero-banner.jpg",
  email: "chrisjkelly753@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/chris-kelly1" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/chris-kelly-91b425233/",
    },
  ],
  skills: [
    "Python",
    "TypeScript",
    "React Native",
    "Product Management",
    "Communication",
  ],
  resumeUrl:
    "https://drive.google.com/file/d/1FeenPZZZ2uXi_yQmUCXWy1lb9ovkoEJQ/view?usp=sharing",
});

export default data;
