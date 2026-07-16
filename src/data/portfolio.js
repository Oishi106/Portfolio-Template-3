export const profile = {
  name: "Aryan Sharma",
  firstName: "Aryan",
  lastName: "Sharma",
  role: "Computer Science & Engineering Student",
  tagline: "I build thoughtful software at the intersection of design and engineering.",
  location: "Bengaluru, India",
  email: "aryan.sharma@example.com",
  phone: "+91 98765 43210",
  resumeUrl: "/resume.pdf",
  github: "https://github.com/aryan",
  linkedin: "https://linkedin.com/in/aryan",
  twitter: "https://twitter.com/aryan",
  portrait:
    "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=900",
};

export const heroLabels = ["React", "Node", "JavaScript", "C++", "Git"];

export const aboutCards = [
  {
    id: "objective",
    title: "Career Objective",
    span: "md:col-span-2",
    body: "Aspiring software engineer focused on building reliable, human-centered products. I care about clean architecture, thoughtful interfaces, and shipping work that holds up under real use.",
  },
  {
    id: "facts",
    title: "Quick Facts",
    span: "",
    items: ["Based in Bengaluru, IN", "CSE — 2026 cohort", "Coffee-driven", "Open to internships"],
  },
  {
    id: "interests",
    title: "Interests",
    span: "",
    items: ["Distributed systems", "Developer tooling", "Type design", "Open source", "Chess"],
  },
  {
    id: "strengths",
    title: "Strengths",
    span: "md:col-span-2",
    items: [
      { label: "Problem solving", value: "Breaking ambiguous problems into shippable steps." },
      { label: "Ownership", value: "End-to-end from spec to deploy to monitoring." },
      { label: "Communication", value: "Clear written docs and calm code reviews." },
    ],
  },
];

export const aboutStats = [
  { label: "Projects shipped", value: 12, suffix: "+" },
  { label: "GitHub commits", value: 840, suffix: "" },
  { label: "Certifications", value: 9, suffix: "" },
  { label: "Hackathons", value: 5, suffix: "" },
];

export const skillCategories = [
  {
    id: "languages",
    title: "Languages",
    span: "md:col-span-2",
    skills: [
      { name: "JavaScript", level: 92 },
      { name: "TypeScript", level: 82 },
      { name: "C++", level: 85 },
      { name: "Python", level: 78 },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    span: "",
    skills: [
      { name: "React", level: 90 },
      { name: "Tailwind", level: 88 },
      { name: "Framer Motion", level: 80 },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    span: "",
    skills: [
      { name: "Node.js", level: 84 },
      { name: "Express", level: 80 },
      { name: "PostgreSQL", level: 75 },
    ],
  },
  {
    id: "tools",
    title: "Tools & DevOps",
    span: "md:col-span-2",
    skills: [
      { name: "Git", level: 90 },
      { name: "Docker", level: 70 },
      { name: "CI/CD", level: 68 },
      { name: "Linux", level: 82 },
    ],
  },
];

export const projects = [
  {
    id: "p1",
    title: "Lumen — Realtime Collaborative Editor",
    description:
      "A realtime collaborative document editor with CRDT-based conflict resolution, presence cursors, and offline-first sync. Built to stay fast with 50+ concurrent editors.",
    tech: ["React", "Node.js", "WebSocket", "PostgreSQL", "Redis"],
    github: "https://github.com/aryan/lumen",
    demo: "https://lumen.example.com",
    image:
      "https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=1200",
    featured: true,
  },
  {
    id: "p2",
    title: "Atlas — Design System",
    description:
      "A themeable, accessible component library with 40+ primitives and a docs site. Built for teams that ship fast without sacrificing consistency.",
    tech: ["React", "TypeScript", "Tailwind", "Storybook"],
    github: "https://github.com/aryan/atlas",
    demo: "https://atlas.example.com",
    image:
      "https://images.pexels.com/photos/1966452/pexels-photo-1966452.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    id: "p3",
    title: "Pulse — DevOps Dashboard",
    description:
      "A monitoring dashboard aggregating CI metrics, deploy health, and incident timelines into one calm, actionable surface.",
    tech: ["Node.js", "Express", "PostgreSQL", "Docker"],
    github: "https://github.com/aryan/pulse",
    demo: "https://pulse.example.com",
    image:
      "https://images.pexels.com/photos/325153/pexels-photo-325153.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    id: "p4",
    title: "Orbit — CLI Task Runner",
    description:
      "A parallel task runner for monorepos with smart caching and a tiny footprint. Cuts CI times by up to 40%.",
    tech: ["Node.js", "TypeScript", "SQLite"],
    github: "https://github.com/aryan/orbit",
    demo: "https://github.com/aryan/orbit",
    image:
      "https://images.pexels.com/photos/1089440/pexels-photo-1089440.jpeg?auto=compress&cs=tinysrgb&w=900",
    featured: true,
  },
  {
    id: "p5",
    title: "Mosaic — Image Gallery",
    description:
      "A masonry gallery with lazy loading, blur-up placeholders, and full keyboard navigation. Smooth on ten thousand images.",
    tech: ["React", "Vite", "Framer Motion"],
    github: "https://github.com/aryan/mosaic",
    demo: "https://mosaic.example.com",
    image:
      "https://images.pexels.com/photos/2258536/pexels-photo-2258536.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
];

export const education = [
  {
    id: "e1",
    period: "2022 — 2026",
    title: "B.Tech, Computer Science & Engineering",
    place: "Indian Institute of Technology",
    detail: "Coursework in algorithms, operating systems, distributed systems, and HCI. GPA 8.7/10.",
  },
  {
    id: "e2",
    period: "2020 — 2022",
    title: "Higher Secondary (PCM + CS)",
    place: "Delhi Public School",
    detail: "Topper in computer science; founded the school's coding club.",
  },
];

export const certifications = [
  { id: "c1", title: "Meta Front-End Developer", issuer: "Coursera", year: "2024", url: "#" },
  { id: "c2", title: "AWS Cloud Practitioner", issuer: "Amazon", year: "2024", url: "#" },
  { id: "c3", title: "JavaScript Algorithms", issuer: "freeCodeCamp", year: "2023", url: "#" },
  { id: "c4", title: "MongoDB Developer", issuer: "MongoDB University", year: "2023", url: "#" },
  { id: "c5", title: "Responsive Web Design", issuer: "freeCodeCamp", year: "2022", url: "#" },
  { id: "c6", title: "C++ Programming", issuer: "HackerRank", year: "2022", url: "#" },
];
