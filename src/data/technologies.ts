import { projects } from "./projects";

export type Technology = {
  /** Must match the name used in a project's `stack` so usage can be counted. */
  name: string;
  logo: string;
  /** True when this website itself is built with it. */
  onThisSite?: boolean;
};

export type TechnologyGroup = { label: string; note: string; items: Technology[] };

export const technologyGroups: TechnologyGroup[] = [
  {
    label: "Interface",
    note: "Websites, web apps and dashboards",
    items: [
      { name: "Next.js", logo: "/tech/nextjs.svg", onThisSite: true },
      { name: "React", logo: "/tech/react.svg" },
      { name: "Vue.js", logo: "/tech/vue.svg" },
      { name: "TypeScript", logo: "/tech/typescript.svg", onThisSite: true },
      { name: "Tailwind CSS", logo: "/tech/tailwind.svg", onThisSite: true },
      { name: "Vite", logo: "/tech/vite.svg" },
    ],
  },
  {
    label: "Mobile",
    note: "Android and iOS from one codebase",
    items: [
      { name: "Flutter", logo: "/tech/flutter.svg" },
      { name: "Dart", logo: "/tech/dart.svg" },
      { name: "Firebase", logo: "/tech/firebase.svg" },
    ],
  },
  {
    label: "Backend & APIs",
    note: "Business logic, auth and integrations",
    items: [
      { name: "Node.js", logo: "/tech/nodejs.svg" },
      { name: "Express", logo: "/tech/express.svg" },
      { name: "Go", logo: "/tech/go.svg" },
      { name: "Python", logo: "/tech/python.svg" },
      { name: "FastAPI", logo: "/tech/fastapi.svg" },
      { name: "Midtrans", logo: "/tech/midtrans.svg" },
    ],
  },
  {
    label: "Data & AI",
    note: "Storage, analysis and automation",
    items: [
      { name: "PostgreSQL", logo: "/tech/postgresql.webp" },
      { name: "MySQL", logo: "/tech/mysql.svg" },
      { name: "Redis", logo: "/tech/redis.svg" },
      { name: "Pandas", logo: "/tech/pandas.svg" },
      { name: "Streamlit", logo: "/tech/streamlit.svg" },
      { name: "Plotly", logo: "/tech/plotly.svg" },
      { name: "Gemini API", logo: "/tech/gemini.svg" },
      { name: "Tesseract OCR", logo: "/tech/ocr.svg" },
    ],
  },
  {
    label: "Delivery & design",
    note: "From Figma file to running container",
    items: [
      { name: "Figma", logo: "/tech/figma.svg" },
      { name: "Docker", logo: "/tech/docker.svg" },
    ],
  },
];

/** Projects on this site whose stack lists the technology. */
export function projectsUsing(name: string): number {
  return projects.filter((project) => project.stack.includes(name)).length;
}

export const technologyCount = technologyGroups.reduce((sum, group) => sum + group.items.length, 0);
