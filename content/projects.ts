const GH = "https://github.com/tubakhxn";

export type LiveDemo = {
  title: string;
  domain: string;
  url: string;
  code: string;
  tech: string[];
  blurb: string;
};

/** Deployed web apps, embedded as interactive live previews. */
export const liveDemos: LiveDemo[] = [
  {
    title: "3D To-Do Universe",
    domain: "3dtodouniverse.vercel.app",
    url: "https://3dtodouniverse.vercel.app",
    code: `${GH}/3dtodouniverse`,
    tech: ["Next.js", "Three.js", "React"],
    blurb: "A task manager reimagined as an explorable 3D universe, tasks as planets you orbit and organise.",
  },
  {
    title: "DronePath",
    domain: "drone-path.vercel.app",
    url: "https://drone-path.vercel.app",
    code: `${GH}/DronePath`,
    tech: ["React", "Three.js", "Mapping"],
    blurb: "Interactive drone flight-path planning with real-time 3D route visualisation.",
  },
  {
    title: "Inventory System",
    domain: "inventory-system-sage-zeta.vercel.app",
    url: "https://inventory-system-sage-zeta.vercel.app",
    code: `${GH}/inventory-system`,
    tech: ["Next.js", "TypeScript", "Dashboard"],
    blurb: "A full-stack inventory management dashboard with live stock tracking.",
  },
];

export type RepoProject = {
  title: string;
  category: "Computer Vision" | "Quant & ML";
  blurb: string;
  tech: string[];
  stars: number;
  code: string;
};

/** Standout research/engineering repos, shown as case cards. */
export const repoProjects: RepoProject[] = [
  {
    title: "Market Regime Detection System",
    category: "Quant & ML",
    blurb: "Detects shifting market regimes (trending, mean-reverting, volatile) using statistical and machine-learning models.",
    tech: ["Python", "ML", "Pandas"],
    stars: 110,
    code: `${GH}/Market-Regime-Detection-System`,
  },
  {
    title: "Monte-Carlo Option Pricing Simulator",
    category: "Quant & ML",
    blurb: "Prices derivatives by simulating thousands of Monte-Carlo price paths, with convergence and Greeks analysis.",
    tech: ["Python", "NumPy", "Quant"],
    stars: 99,
    code: `${GH}/Monte-Carlo-Option-Pricing-Simulator`,
  },
  {
    title: "AI Face Emotion & Persona Overlay",
    category: "Computer Vision",
    blurb: "Real-time facial emotion detection that drives animated persona overlays on the live camera feed.",
    tech: ["Python", "OpenCV", "Deep Learning"],
    stars: 41,
    code: `${GH}/-AI-Face-Emotion-Persona-Overlay`,
  },
  {
    title: "Hand-Tracking AR UI",
    category: "Computer Vision",
    blurb: "Control a floating augmented-reality interface entirely through real-time hand and finger tracking.",
    tech: ["Python", "MediaPipe", "OpenCV"],
    stars: 31,
    code: `${GH}/Hand-Tracking-AR-UI`,
  },
  {
    title: "AirSwipe Music Controller",
    category: "Computer Vision",
    blurb: "Conduct your music library with mid-air hand gestures, play, pause and skip without touching a thing.",
    tech: ["Python", "OpenCV"],
    stars: 26,
    code: `${GH}/AirSwipe-Music-Controller`,
  },
  {
    title: "Cybernetic AR HUD",
    category: "Computer Vision",
    blurb: "A futuristic augmented-reality heads-up display that overlays live cybernetic telemetry on the camera.",
    tech: ["Python", "OpenCV"],
    stars: 16,
    code: `${GH}/Cybernetic-AR-HUD`,
  },
];
