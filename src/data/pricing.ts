/*
  Starting prices, set by the owner slightly below public "starting from"
  prices of Indonesian web/app studios checked in November 2026:
  landing page Rp1-2.5jt, company profile Rp1.7-5jt, online store Rp2.5-4.5jt,
  Flutter app Rp0.8-3.5jt (freelance) / Rp8jt+ (studio), UI/UX Rp35-150rb per
  screen, admin dashboard Rp1-5jt, maintenance Rp275-500rb per month.
  Final prices are quoted after the scope is written down.
*/

export type PricingPackage = {
  name: string;
  serviceId: string;
  /** null = quoted per project, shown honestly instead of inventing a number. */
  price: number | null;
  unit: "one-time" | "per screen" | "per month";
  description: string;
  /** Revision rounds included. Always a fixed number; extra rounds are quoted separately. */
  revisions?: number;
  /** Shown instead of revisions for services where rounds do not apply. */
  allowance?: string;
  includes: string[];
};

export type PricingGroup = { label: string; note: string; packages: PricingPackage[] };

export const pricingGroups: PricingGroup[] = [
  {
    label: "Websites",
    note: "One-time build. You own the code.",
    packages: [
      {
        name: "Landing Page",
        serviceId: "web-development",
        price: 900_000,
        unit: "one-time",
        description: "One focused page for a campaign, product or event.",
        revisions: 2,
        includes: ["Up to 6 sections", "Phone and desktop layouts", "WhatsApp or contact form button", "Basic SEO setup"],
      },
      {
        name: "Company Profile",
        serviceId: "web-development",
        price: 1_500_000,
        unit: "one-time",
        description: "A small business website that explains what you do.",
        revisions: 3,
        includes: ["Up to 5 pages", "Content you can edit later", "SEO title and description per page", "Map and contact page"],
      },
      {
        name: "Online Store",
        serviceId: "web-development",
        price: 3_000_000,
        unit: "one-time",
        description: "Catalogue, cart and checkout for selling online.",
        revisions: 3,
        includes: ["Product catalogue with variants", "Cart and checkout", "Payment gateway connection", "Admin for products and orders"],
      },
    ],
  },
  {
    label: "Apps & systems",
    note: "For work your team or customers do every day.",
    packages: [
      {
        name: "Mobile App",
        serviceId: "mobile-development",
        price: 3_000_000,
        unit: "one-time",
        description: "A Flutter app for Android, with iOS available on request.",
        revisions: 3,
        includes: ["Up to 8 screens", "Firebase or your existing API", "Android release build", "Play Store listing preparation"],
      },
      {
        name: "Dashboard & Admin Panel",
        serviceId: "dashboard-development",
        price: 1_250_000,
        unit: "one-time",
        description: "A web admin for managing your data in one place.",
        revisions: 2,
        includes: ["Login with user roles", "Up to 3 data modules", "Search, filters and Excel export", "Summary charts"],
      },
    ],
  },
  {
    label: "Design, data & care",
    note: "On their own or added to a build.",
    packages: [
      {
        name: "UI/UX Design",
        serviceId: "ui-ux-design",
        price: 75_000,
        unit: "per screen",
        description: "Figma screens for web or mobile, minimum 5 screens.",
        revisions: 2,
        includes: ["High-fidelity Figma design", "Clickable prototype", "Reusable components", "Developer handover notes"],
      },
      {
        name: "Data & Reporting",
        serviceId: "data-analytics",
        price: null,
        unit: "one-time",
        description: "Price depends on how many sources and how clean the data is.",
        revisions: 2,
        includes: ["Free review of your data first", "Cleaning and combining sources", "Reports or interactive dashboard"],
      },
      {
        name: "Maintenance",
        serviceId: "maintenance",
        price: 250_000,
        unit: "per month",
        description: "Keep a live website or app working and up to date.",
        allowance: "Up to 4 hours of fixes a month",
        includes: ["Bug fixes and small changes", "Updates and backups", "Monthly change report"],
      },
    ],
  },
];

export const pricingNotes = [
  "Prices are starting points. The final quotation follows the scope we agree in writing.",
  "One revision round is one batch of feedback sent together. Rounds are fixed per package; extra rounds are quoted before any work on them starts.",
  "Domain, hosting, paid plugins and app store fees are billed separately at cost.",
];

const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

export function formatRupiah(value: number): string {
  return rupiah.format(value);
}
