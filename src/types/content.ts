import { z } from "zod";

export const LinkSchema = z.object({
  label: z.string().min(1).max(50),
  href: z.string().url(),
  icon: z.string().optional(),
  ariaLabel: z.string().optional(),
});

export const ProjectSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1).max(100),
  blurb: z.string().min(10).max(200),
  description: z.string().min(50).max(2000),
  tech: z.array(z.string()).min(1).max(10),
  highlights: z.array(z.string().max(200)).max(5).optional(),
  links: z.array(LinkSchema).max(4).optional(),
  image: z.string().optional(),
  featured: z.boolean().default(false),
  year: z.string().regex(/^\d{4}$/),
});

export const ExperienceSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  company: z.string().min(1).max(100),
  role: z.string().min(1).max(100),
  location: z.string().max(100).optional(),
  start: z.string().regex(/^\d{2}-\d{4}$/),
  end: z.union([z.string().regex(/^\d{2}-\d{4}$/), z.literal("Present")]),
  blurb: z.string().min(10).max(200),
  details: z.array(z.string().max(300)).min(1).max(6),
  skills: z.array(z.string()).max(10).optional(),
  links: z.array(LinkSchema).max(3).optional(),
  logo: z.string().optional(),
});

export const ProfileSchema = z.object({
  name: z.string().min(1).max(100),
  title: z.string().min(1).max(100),
  tagline: z.string().min(10).max(200),
  bio: z.string().min(100).max(1000),
  headshot: z.string(),
  heroBanner: z.string(),
  email: z.string().email(),
  location: z.string().optional(),
  socials: z.array(LinkSchema).min(1).max(6),
  skills: z.array(z.string()).max(20).optional(),
  resumeUrl: z.string().optional(),
});

export type Link = z.infer<typeof LinkSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type Experience = z.infer<typeof ExperienceSchema>;
export type Profile = z.infer<typeof ProfileSchema>;
