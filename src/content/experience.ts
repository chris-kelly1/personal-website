import { ExperienceSchema, type Experience } from "../types/content";

const raw: Experience[] = [
  {
    id: "spectrum",
    company: "Spectrum",
    role: "Mobile Product Intern",
    location: "Denver, CO",
    start: "05-2024",
    end: "07-2024",
    blurb: "Helped develop Spectrum Mobile's 2025 device portfolio",
    details: [
      "Conducted gap analysis of smartphone portfolio through a detailed customer segmentation process to better inform portfolio decisions and identify key market opportunities",
      "Performed competitive analysis between Spectrum Mobile and other top carriers to benchmark performance and pinpoint successful product strategies",
      "Collaborated on the development of Spectrum Mobile's 2025 device portfolio, helping to determine device offerings and pricing strategies to meet the needs of over 7 million customers",
    ],
    skills: [
      "Product Strategy",
      "Customer Segmentation",
      "Competitive Analysis",
    ],
  },
  {
    id: "aurorain",
    company: "Aurorain",
    role: "Machine Learning Intern",
    location: "Remote",
    start: "07-2023",
    end: "09-2023",
    blurb:
      "Led research efforts on computer vision models and authored papers for ECCV 2024",
    details: [
      "Led efforts on two research papers detailing the methodologies, results, and innovations of our open-source computer vision model resulting in submissions to ECCV 2024 (European Conference on Computer Vision)",
      "Wrote Python test scripts to facilitate the integration of various computer vision models into one multi-modal platform",
      "Gained hands on experience with Computer Vision foundation models, including Meta's SAM and YOLOv8, and learned how to integrate them into one platform for vision-based AI applications",
    ],
    skills: ["Research", "Python", "Communication"],
  },
];

const experience = raw.map((e) => ExperienceSchema.parse(e));
export default experience;
