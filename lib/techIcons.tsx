import type { IconType } from "react-icons";
import {
  SiTypescript, SiReact, SiNextdotjs, SiNodedotjs, SiGo, SiRust,
  SiPython, SiPostgresql, SiRedis, SiGraphql, SiKubernetes, SiDocker,
  SiTerraform, SiGooglecloud, SiPytorch, SiTensorflow, SiSwift,
  SiKotlin, SiFlutter, SiTailwindcss, SiSnowflake, SiApachekafka,
  SiApacheairflow, SiFastapi, SiThreedotjs, SiWebgl,
} from "react-icons/si";

/** Tech name → brand icon (Simple Icons via react-icons). CodeLexer's
 *  real stack; rendered monochrome for a cohesive dark look. */
export const techIconMap: Record<string, IconType> = {
  TypeScript: SiTypescript,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "Node.js": SiNodedotjs,
  Go: SiGo,
  Rust: SiRust,
  Python: SiPython,
  PostgreSQL: SiPostgresql,
  Redis: SiRedis,
  GraphQL: SiGraphql,
  Kubernetes: SiKubernetes,
  Docker: SiDocker,
  Terraform: SiTerraform,
  "Google Cloud": SiGooglecloud,
  PyTorch: SiPytorch,
  TensorFlow: SiTensorflow,
  Swift: SiSwift,
  Kotlin: SiKotlin,
  Flutter: SiFlutter,
  "Tailwind CSS": SiTailwindcss,
  Snowflake: SiSnowflake,
  Kafka: SiApachekafka,
  Airflow: SiApacheairflow,
  FastAPI: SiFastapi,
  "Three.js": SiThreedotjs,
  WebGL: SiWebgl,
};

/** Flat ordered list for the marquee. */
export const marqueeTech: string[] = [
  "TypeScript", "React", "Next.js", "Node.js", "Go", "Rust", "Python",
  "PostgreSQL", "Redis", "GraphQL", "Kubernetes", "Docker", "Terraform",
  "Google Cloud", "PyTorch", "TensorFlow", "Swift", "Kotlin", "Flutter",
  "Tailwind CSS", "Snowflake", "Kafka", "Airflow", "FastAPI",
];

/** Grouped for the categorized grid. */
// Brand colours (simple-icons) for full-colour logos. Black-logo brands
// (Next.js, Kafka) use light so they read on the dark cards.
export const techColors: Record<string, string> = {
  TypeScript: "#3178C6", Go: "#00ADD8", Rust: "#F46A25", Python: "#4B8BBE", Swift: "#F05138", Kotlin: "#7F52FF",
  React: "#61DAFB", "Next.js": "#EDEDED", "Node.js": "#5FA04E", FastAPI: "#05998B", Flutter: "#47C5FB", "Tailwind CSS": "#38BDF8",
  PostgreSQL: "#5B9BD5", Redis: "#FF4438", Snowflake: "#29B5E8", Kafka: "#EDEDED", PyTorch: "#EE4C2C", TensorFlow: "#FF6F00",
  Kubernetes: "#326CE5", Docker: "#2496ED", Terraform: "#8B5CF6", "Google Cloud": "#4285F4", GraphQL: "#E10098", Airflow: "#17A5CB",
};

export const techGroups: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "Go", "Rust", "Python", "Swift", "Kotlin"] },
  { group: "Frameworks", items: ["React", "Next.js", "Node.js", "FastAPI", "Flutter", "Tailwind CSS"] },
  { group: "Data & AI", items: ["PostgreSQL", "Redis", "Snowflake", "Kafka", "PyTorch", "TensorFlow"] },
  { group: "Cloud & Infra", items: ["Kubernetes", "Docker", "Terraform", "Google Cloud", "GraphQL", "Airflow"] },
];
