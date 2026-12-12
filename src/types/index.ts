export type ServiceIconName =
  | "web"
  | "mobile"
  | "design"
  | "dashboard"
  | "data"
  | "maintenance";

export interface ServiceOffering {
  title: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  shortTitle: string;
  icon: ServiceIconName;
  summary: string;
  /** One short line for compact cards on the home page. */
  oneLiner: string;
  description: string;
  offerings: ServiceOffering[];
  features: string[];
  benefits: string[];
  technologies: string[];
  /** Core build services get more visual weight on the homepage. */
  tier: "core" | "supporting";
}

export type ProjectCategory = "website" | "mobile" | "dashboard" | "uiux";

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  name: string;
  /** First entry is the primary category shown on cards; the rest make the project appear under more filters. */
  categories: ProjectCategory[];
  kind: string;
  summary: string;
  overview: string;
  highlights: string[];
  stack: string[];
  cover: ProjectImage;
  gallery: ProjectImage[];
  demoUrl?: string;
  demoLabel?: string;
  codeUrl?: string;
  status?: "Prototype";
  featured?: boolean;
}

export interface Testimonial {
  quote: string;
  clientName: string;
  projectCategory: string;
  rating?: 1 | 2 | 3 | 4 | 5;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  title: string;
  description: string;
  deliverable: string;
}
