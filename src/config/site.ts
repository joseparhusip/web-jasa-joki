/*
  Owner-editable brand and contact settings. Environment variables (see
  .env.example) override the defaults below. Contact runs on email only.
*/

export type SocialLink = { label: string; href: string };

const env = (value: string | undefined) => (value ?? "").trim();

/*
  Canonical URL for metadata, sitemap and share images. A placeholder copied from
  an example file is ignored; on Vercel, the project's production domain is used.
*/
function resolveSiteUrl() {
  const configured = env(process.env.NEXT_PUBLIC_SITE_URL).replace(/\/+$/, "");
  if (configured && !/your-domain/i.test(configured)) return configured;
  const vercelDomain = env(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  if (vercelDomain) return `https://${vercelDomain}`;
  return "http://localhost:3000";
}

const socialCandidates: SocialLink[] = [
  { label: "Instagram", href: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL) || "https://www.instagram.com/joseparhusip_/" },
  { label: "LinkedIn", href: env(process.env.NEXT_PUBLIC_LINKEDIN_URL) || "https://www.linkedin.com/in/joseparhusip/" },
  { label: "GitHub", href: env(process.env.NEXT_PUBLIC_GITHUB_URL) || "https://github.com/joseparhusip" },
];

export const siteConfig = {
  name: env(process.env.NEXT_PUBLIC_STUDIO_NAME) || "Forvex",
  shortName: env(process.env.NEXT_PUBLIC_STUDIO_SHORT_NAME) || "Forvex",
  tagline: "Engineered to move you forward.",
  url: resolveSiteUrl(),
  // Shown on the About page. Rewrite or set to "" if the name changes.
  nameStory:
    "Forvex joins forward and vertex. A vertex is where two lines meet and change direction, and that is the job: take what your business does today and turn it into software that moves it forward.",
  description:
    "Forvex designs and builds websites, mobile apps, dashboards and data tools for businesses that need them to work on day one.",
  contact: {
    email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL) || "joseparhusip174@gmail.com",
    location: env(process.env.NEXT_PUBLIC_STUDIO_LOCATION),
  },
  social: socialCandidates.filter((link) => link.href.length > 0),
} as const;

export const isEmailConfigured = siteConfig.contact.email.length > 0;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
