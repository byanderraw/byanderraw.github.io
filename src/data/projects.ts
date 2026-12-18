export interface Project {
  slug: string;
  title: string;
  year: string;
  role: string;
  status: "live" | "prototype" | "exhibited" | "in-progress";
  summary: string;
  outcome: string;
  stack: string[];
  preview?: {
    src: string;
    alt: string;
    type: "image" | "video";
  };
  links: {
    live?: string;
    repo?: string;
  };
}

export const PROJECTS: Project[] = [
  {
    slug: "cero-absoluto",
    title: "Cero Absoluto: Latencia de la Certeza",
    year: "2026",
    role: "Creative Technologist & Visual Artist",
    status: "prototype",
    summary:
      "Interactive 3D generative web scene and meteorological data visualization of the Sabana de Bogotá.",
    outcome:
      "Built an interactive 3D meteorological visualization of the Sabana de Bogotá with Three.js, developed as an exhibition proposal for the Voltaje festival.",
    stack: ["Three.js", "JavaScript", "WebGL", "Data Visualization"],
    links: {
      live: "https://byanderraw.github.io/cero-absoluto/",
      repo: "https://github.com/byanderraw/cero-absoluto",
    },
  },
  {
    slug: "byanderraw-v2",
    title: "byanderraw — Portfolio v2",
    year: "2026",
    role: "Frontend Developer & Designer",
    status: "in-progress",
    summary:
      "Modular React, TypeScript, and Vite portfolio housing selected creative tech work and an isolated experiment lab.",
    outcome:
      "Architected a modular React + TypeScript SPA with isolated legacy CSS for /links, semantic HTML, JSON-LD structured data, and a scalable registry for future experiments.",
    stack: ["React", "TypeScript", "Vite", "React Router"],
    links: {
      live: "https://byanderraw.github.io/",
      repo: "https://github.com/byanderraw/byanderraw.github.io",
    },
  },
];
