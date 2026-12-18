export type LabCategory =
  | "TouchDesigner"
  | "Creative Coding"
  | "Audio-Reactive"
  | "Physical Computing"
  | "CSS / UI";

export type LabFormat =
  | "study"
  | "tutorial-breakdown"
  | "prototype"
  | "sandbox";

export interface LabExperiment {
  slug: string;
  title: string;
  year: string;
  category: LabCategory;
  format: LabFormat;
  summary: string;
  tech: string[];
  /** Si el experimento es web y tiene demo interactiva o repo */
  links?: {
    live?: string;
    repo?: string;
    post?: string; // Instagram, X, Behance, etc.
  };
  /** Opcional: para cuando agregues imágenes o loops de video */
  preview?: {
    src: string;
    alt: string;
    type: "image" | "video";
  };
}

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    slug: "td-audio-reactive-particles",
    title: "Audio-Reactive 3D Particle Cloud",
    year: "2026",
    category: "Audio-Reactive",
    format: "study",
    summary:
      "TouchDesigner particle cloud synchronized to audio frequencies, exploring real-time visual feedback and dynamics.",
    tech: ["TouchDesigner", "Audio Analysis", "3D Particles"],
    links: {
      // Agrega aquí tu reel, video o post si quieres enlazarlo
    },
  },
  {
    slug: "js-canvas-geometric-series",
    title: "Generative Geometric Series",
    year: "2026",
    category: "Creative Coding",
    format: "study",
    summary:
      "Procedural geometric compositions built with pure JavaScript Canvas API, canvas-sketch, and custom HSL gradients.",
    tech: ["JavaScript", "Canvas API", "canvas-sketch"],
    links: {
      // Agrega aquí el repo o link si lo tienes publicado
    },
  },
  {
    slug: "hydra-audio-analysis",
    title: "Hydra Live Audio-Analysis Bridge",
    year: "2026",
    category: "Audio-Reactive",
    format: "prototype",
    summary:
      "Browser-based Hydra visuals driven by custom frequency-band analysis (bass, mids, highs, energy) via jsDelivr.",
    tech: ["Hydra", "Web Audio API", "JavaScript"],
    links: {
      // Agrega aquí el repo o script si quieres mostrarlo
    },
  },
];
