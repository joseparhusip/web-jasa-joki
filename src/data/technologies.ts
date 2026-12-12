import type { Locale } from "@/i18n/config";

export type Technology = {
  /** Must match the name used in a project's `stack` so usage can be counted. */
  name: string;
  logo: string;
  /** True when this website itself is built with it. */
  onThisSite?: boolean;
};

export type TechnologyGroup = { id: string; label: string; note: string; items: Technology[] };

const groupsEn: TechnologyGroup[] = [
  {
    id: "interface",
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
    id: "mobile",
    label: "Mobile",
    note: "Android and iOS from one codebase",
    items: [
      { name: "Flutter", logo: "/tech/flutter.svg" },
      { name: "Dart", logo: "/tech/dart.svg" },
      { name: "Firebase", logo: "/tech/firebase.svg" },
    ],
  },
  {
    id: "backend",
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
    id: "data",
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
    id: "delivery",
    label: "Delivery & design",
    note: "From Figma file to running container",
    items: [
      { name: "Figma", logo: "/tech/figma.svg" },
      { name: "Docker", logo: "/tech/docker.svg" },
    ],
  },
];

const groupsId: Record<string, { label: string; note: string }> = {
  interface: { label: "Antarmuka", note: "Website, aplikasi web, dan dashboard" },
  mobile: { label: "Mobile", note: "Android dan iOS dari satu kode" },
  backend: { label: "Backend & API", note: "Logika bisnis, login, dan integrasi" },
  data: { label: "Data & AI", note: "Penyimpanan, analisis, dan otomasi" },
  delivery: { label: "Rilis & desain", note: "Dari file Figma sampai aplikasi berjalan di server" },
};

const byLocale: Record<Locale, TechnologyGroup[]> = {
  en: groupsEn,
  id: groupsEn.map((group) => ({ ...group, ...groupsId[group.id] })),
};

export function getTechnologyGroups(locale: Locale): TechnologyGroup[] {
  return byLocale[locale];
}

const logoByName = new Map(
  getTechnologyGroups("en").flatMap((group) => group.items.map((item) => [item.name.toLowerCase(), item.logo] as const)),
);

/** Logo path for a tool name used elsewhere (e.g. a service's stack), or null when there is none. */
export function techLogo(name: string): string | null {
  return logoByName.get(name.toLowerCase()) ?? null;
}
