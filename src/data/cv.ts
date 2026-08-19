// Single source of truth for the CV site and the printable / downloadable CV.
// Edit this file only — every section of the site and the print view reads from it.

export const profile = {
  name: "Israel Eberendu",
  shortName: "Izy",
  title: "Computer Science Student",
  summary:
    "Final-year Computer Science student building toward data analysis — currently developing SQL and Python skills for data work, backed by a software development background and hands-on experience with industrial network systems (SCADA/Modbus).",
  location: "Lagos, Nigeria — open to remote",
  email: "ieberendu.official@gmail.com",
  phone: "+234 704 338 6913",
  initials: "IE",
  links: {
    github: "https://github.com/izyfxtech",
    linkedin: "https://www.linkedin.com/in/izyfxtech/",
    // No portfolio site yet — add one here (e.g. "https://yoursite.com") and it
    // will automatically appear in the nav, contact section and page metadata.
    portfolio: undefined as string | undefined,
  },
};

export const about = {
  bio: [
    "I'm a Computer Science student moving toward data analysis — turning raw, messy data into something clear enough to act on. Most of my hands-on experience so far comes from building the software and systems that data actually lives in: web apps, databases, and industrial network infrastructure.",
    "I'm currently building out SQL and Python for data work through coursework, alongside personal projects that already involve real data — from a multi-year forex strategy backtest to trading and finance tools I've built from scratch.",
  ],
  academicStatus: "Final-year undergraduate, B.Sc. Computer Science — Covenant University",
  interests: [
    "Data analysis and statistical thinking",
    "SQL and database design",
    "Dashboards and data visualisation",
    "Systems and network design",
    "Developer tooling and automation",
  ],
  goals:
    "Short term: finish my current data analysis coursework and apply it on a project I'm starting now. Longer term: still deciding between data analytics and staying on the broader software/CS path.",
};

export type Education = {
  institution: string;
  degree: string;
  field: string;
  start: string;
  end: string;
  expected?: string;
  coursework?: string[];
};

export const education: Education[] = [
  {
    institution: "Covenant University",
    degree: "B.Sc. (in progress)",
    field: "Computer Science",
    start: "2023",
    end: "Present",
    expected: "Expected graduation: 2027",
    coursework: [
      "Data Structures & Algorithms",
      "Database Systems",
      "Computer Networks",
      "Operating Systems",
      "Software Engineering",
    ],
  },
];

export type Experience = {
  organization: string;
  position: string;
  employmentType: string;
  start: string;
  end: string;
  location: string;
  responsibilities: string[];
  achievements: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    organization: "Quantum Basics",
    position: "Industrial Networking Intern",
    employmentType: "Internship",
    start: "April 2026",
    end: "Present", // scheduled through Aug 31, 2026 but likely extending until school resumes — update once it wraps
    location: "Nigeria",
    responsibilities: [
      "Worked hands-on with SCADA systems and the Modbus protocol across industrial network environments.",
      "Configured and supported industrial networking hardware, including Teltonika RUT906 routers and Netbiter/Argos remote monitoring.",
      "Designed and documented network schemas for substation and remote-site infrastructure.",
    ],
    achievements: [
      "Delivered a formal IP addressing plan and corrected network diagrams for a substation client, identifying and resolving schema mismatches across multiple sites.",
    ],
    stack: ["SCADA", "Modbus", "Teltonika RUT906", "Netbiter/Argos", "Network Design"],
  },
];

export type SkillGroup = {
  category: string;
  skills: { name: string; level: "Advanced" | "Proficient" | "Working knowledge" | "Familiar" }[];
};

export const skills: SkillGroup[] = [
  {
    category: "Data Analysis",
    skills: [
      { name: "SQL & relational databases", level: "Proficient" },
      { name: "Python (pandas, NumPy)", level: "Working knowledge" },
      { name: "Data cleaning & transformation", level: "Working knowledge" },
      { name: "Statistical analysis", level: "Familiar" },
    ],
  },
  {
    category: "Programming",
    skills: [
      { name: "TypeScript / JavaScript", level: "Advanced" },
      { name: "Python", level: "Working knowledge" },
      { name: "Rust", level: "Familiar" },
    ],
  },
  {
    category: "Web & Systems",
    skills: [
      { name: "React", level: "Advanced" },
      { name: "Node.js", level: "Proficient" },
      { name: "REST API design", level: "Proficient" },
      { name: "Tauri (desktop apps)", level: "Working knowledge" },
    ],
  },
  {
    category: "Networking",
    skills: [
      { name: "SCADA & Modbus", level: "Proficient" },
      { name: "Industrial network design", level: "Working knowledge" },
    ],
  },
  {
    category: "Tools & Platforms",
    skills: [
      { name: "Git & GitHub", level: "Advanced" },
      { name: "PostgreSQL / Supabase", level: "Proficient" },
      { name: "Docker", level: "Familiar" },
    ],
  },
];

export type Certification = {
  name: string;
  issuer: string;
  date?: string; // add once you know when it was earned — omitted from display until then
  credentialId?: string;
  url?: string;
};

export const certifications: Certification[] = [
  {
    name: "Certified in Cybersecurity (CC)",
    issuer: "ISC2",
  },
];

export type Achievement = { title: string; detail: string; year: string };

// Left empty on purpose — add real awards/achievements as they happen.
export const achievements: Achievement[] = [];

export type Project = {
  name: string;
  description: string;
  tech: string[];
  url?: string;
};

export const projects: Project[] = [
  {
    name: "curated-trades",
    description:
      "Personal trading journal web app for logging trades, tracking P&L, and analysing performance across timeframes.",
    tech: ["TypeScript", "React", "Supabase", "TanStack Query", "Recharts"],
  },
  {
    name: "LedgerOne",
    description:
      "Local-first personal finance desktop app with end-to-end encrypted cross-device sync.",
    tech: ["Tauri", "React", "TypeScript", "Rust", "SQLite"],
  },
  {
    name: "GBP/USD Strategy Backtest",
    description:
      "Multi-year backtest and interactive analytics dashboard for a forex trading strategy — win rate, profit factor, and drawdown analysis.",
    tech: ["Python", "Data Analysis", "Dashboarding"],
  },
];

export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
