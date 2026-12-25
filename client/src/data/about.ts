export type Experience = {
  period: string;
  role: string;
  company: string;
  description: string;
};

export type Education = {
  period: string;
  degree: string;
  school: string;
  description?: string;
};

export type Skill = {
  name: string;
  level: number;
};

export type Language = {
  name: string;
  level: string;
};

export type AboutProfile = {
  initials: string;
  avatarUrl?: string;
  name: string;
  role: string;
  location: string;
  experience: string;
};

export const aboutProfile: AboutProfile = {
  initials: "AK",
  avatarUrl: "/profile/ali.webp",
  name: "Ali Kheyirkhabarli",
  role: "Full-stack & Mobile Developer",
  location: "Baku, Azerbaijan",
  experience: "4+ years",
};

export const experiences: Experience[] = [
  {
    period: "Sep 2026 – Present",
    role: "Founder / Product Engineer",
    company: "Flare (FlareApp)",
    description: "On-demand roadside assistance marketplace.",
  },
  {
    period: "Jan – May 2026",
    role: "Frontend Developer",
    company: "Alievs Space",
    description:
      "Built production web and mobile apps with React, React Native and TypeScript. Most of my time went into app architecture, UI and performance.",
  },
  {
    period: "Nov 2025 – Feb 2026",
    role: "Full Stack Developer",
    company: "1kod.az",
    description:
      "Fixed difficult UI and UX problems, improved page performance and handled deployments from start to finish.",
  },
  {
    period: "Oct 2025 – Jan 2026",
    role: "Frontend Instructor",
    company: "Jet Academy",
    description:
      "Mentored new web development students and helped them after lectures with the parts that hadn’t clicked yet.",
  },
];

export const education: Education[] = [
  {
    period: "2025 – 2026",
    degree: "Full Stack Developer",
    school: "Jet Academy",
  },
  {
    period: "2019 – 2020",
    degree: "JavaScript/ES6 Developer",
    school: "İstanbul İşletme Enstitüsü",
  },
  {
    period: "2017 – 2021",
    degree: "Bachelor’s in Sports Theory and Methodology",
    school: "Azerbaijan State Academy of Physical Education and Sport",
  },
];

export const skills: Skill[] = [
  { name: "React", level: 95 },
  { name: "Next.js", level: 90 },
  { name: "React Native", level: 85 },
  { name: "Redux Toolkit", level: 80 },
  { name: "Python", level: 60 },
  { name: "Node.js / Express", level: 85 },
  { name: "NestJS", level: 80 },
  { name: "PostgreSQL", level: 80 },
  { name: "TypeScript", level: 75 },
  { name: "MongoDB", level: 90 },
  { name: "Supabase", level: 80 },
  { name: "GitHub / Git", level: 90 },
  { name: "UI / UX Design", level: 80 },
  { name: "Web Deployment & Hosting", level: 95 },
];

export const languages: Language[] = [
  { name: "Azerbaijani", level: "Native" },
  { name: "English", level: "B2" },
  { name: "Russian", level: "B1" },
];
