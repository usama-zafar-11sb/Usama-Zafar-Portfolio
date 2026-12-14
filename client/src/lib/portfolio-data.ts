import type { IconType } from "react-icons";
import { FaCalculator, FaMobileAlt } from "react-icons/fa";
import {
  SiCss3,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiTypescript,
} from "react-icons/si";

/** Portfolio content bundled with the frontend so the site needs no API. */
export const profile = {
  heroName: "Usama Zafar",
  heroTitle: "Full Stack Developer & Mathematics Expert",
  heroSubtitle:
    "MPhil in Mathematics with 3+ years of experience in MERN stack development, Shopify customization, WordPress solutions, and Meta Ads management.",
  avatar: "/images/logo.png",
  aboutEducation:
    "MPhil in Mathematics with a strong foundation in analytical thinking, problem-solving, and logical reasoning that translates perfectly into software development and algorithm optimization.",
  aboutExperience:
    "3+ years of hands-on experience in full-stack web development, e-commerce solutions, and digital marketing. Specialized in creating scalable applications and optimizing business processes.",
  aboutAchievements: [
    "Mathematical precision in code architecture",
    "Full-stack MERN development expertise",
    "E-commerce platform optimization",
    "Digital marketing and Meta Ads proficiency",
    "WordPress custom development",
  ],
  contactEmail: "swiftieworkers@gmail.com",
  contactPhone: "+92 348 534 2142",
  contactLocation: "Baldia Town, Kot Momin, Pakistan",
  socialFacebook: "",
  socialInstagram: "",
  socialGithub: "https://github.com/usama-zafar-11sb",
  socialLinkedin: "",
  socialTwitter: "",
  socialUpwork: "",
  socialFiverr: "",
};

export interface Skill {
  _id: string;
  name: string;
  description: string;
  color: string;
  icon: IconType;
  order: number;
}

export const skills: Skill[] = [
  { _id: "html5", name: "HTML5", description: "Semantic markup", color: "text-[#E44D26]", icon: SiHtml5, order: 0 },
  { _id: "css3", name: "CSS3", description: "Modern styling", color: "text-[#1572B6]", icon: SiCss3, order: 1 },
  { _id: "javascript", name: "JavaScript", description: "Modern web development", color: "text-[#F7DF1E]", icon: SiJavascript, order: 2 },
  { _id: "react", name: "React.js", description: "Component-based UI", color: "text-[#61DAFB]", icon: SiReact, order: 3 },
  { _id: "nodejs", name: "Node.js", description: "JavaScript runtime", color: "text-[#339933]", icon: SiNodedotjs, order: 4 },
  { _id: "expressjs", name: "Express.js", description: "Web application framework", color: "text-[#EF4444]", icon: SiExpress, order: 5 },
  { _id: "mongodb", name: "MongoDB", description: "Document database", color: "text-[#47A248]", icon: SiMongodb, order: 6 },
  { _id: "react-native", name: "React Native", description: "Cross-platform mobile apps", color: "text-[#06B6D4]", icon: SiReact, order: 7 },
  { _id: "typescript", name: "TypeScript", description: "Typed JavaScript", color: "text-[#3178C6]", icon: SiTypescript, order: 8 },
  { _id: "responsive", name: "Responsive", description: "Responsive web design", color: "text-[#14B8A6]", icon: FaMobileAlt, order: 9 },
  { _id: "mathematics", name: "Mathematics", description: "Mathematical reasoning", color: "text-[#A855F7]", icon: FaCalculator, order: 10 },
];

export interface PortfolioProject {
  title: string;
  description: string;
  longDescription?: string;
  media: Array<{
    type: "image" | "video" | "youtube" | "vimeo";
    url: string;
    thumbnail: string;
  }>;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  features?: string[];
  alt?: string;
}

const project = (
  title: string,
  description: string,
  images: string[],
  technologies: string[],
): PortfolioProject => ({
  title,
  description,
  longDescription: description,
  media: images.map((image) => ({
    type: "image",
    url: `/images/${image}`,
    thumbnail: `/images/${image}`,
  })),
  technologies,
  alt: title,
});

// These image groups are included in client/public/images and ship with the app.
export const projects: PortfolioProject[] = [
  project("Creative Studio", "A clean, image-led digital experience with a focus on clear presentation and intuitive navigation.", ["c1.png", "c2.png", "c3.png"], ["React", "TypeScript", "Tailwind CSS"]),
  project("Interactive Interface", "A responsive web interface designed to make exploring content simple and engaging.", ["i1.png", "i2.png", "i3.png"], ["React", "JavaScript", "CSS"]),
  project("Portfolio Website", "A polished portfolio experience that brings project work and personal branding together.", ["p1.png", "p2.png", "p3.png"], ["React", "Vite", "Tailwind CSS", "HTML5"]),
  project("Product Showcase", "A product focused experience combining visual storytelling with a straightforward user journey.", ["pp1.png", "pp2.png", "pp3.png"], ["React", "JavaScript", "Responsive UI"]),
  project("Project Showcase", "A modern project presentation built around clear details, strong visuals and responsive layouts.", ["ps1.png", "ps2.png", "ps3.png"], ["React", "TypeScript", "UI Design"]),
  project("Web Application", "A practical web application interface designed for everyday use across devices.", ["s1.png", "s2.png", "s3.png"], ["React", "Node.js", "MongoDB"]),
];

