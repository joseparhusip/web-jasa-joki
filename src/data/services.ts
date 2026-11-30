import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "web-development",
    title: "Website Development",
    shortTitle: "Web Development",
    icon: "web",
    tier: "core",
    summary:
      "Company sites, landing pages, online stores and custom web apps, built to load fast on a mid-range phone.",
    description:
      "We build websites the way we would want to maintain them: typed code, a small set of reusable components, and content you can update without calling us. A landing page and a full web application go through the same review for speed, accessibility and mobile layout.",
    offerings: [
      {
        title: "Company Profile Website",
        description: "Pages that explain what you do, show your work and make it easy to get in touch.",
      },
      {
        title: "Landing Page",
        description: "A single focused page for a campaign, a product launch or an event registration.",
      },
      {
        title: "E-Commerce Website",
        description: "Catalogue, cart and checkout connected to the payment and shipping providers you use.",
      },
      {
        title: "Custom Web Application",
        description: "Booking systems, portals and internal tools shaped around how your team already works.",
      },
    ],
    features: [
      "Responsive layouts designed separately for phone, tablet and desktop",
      "SEO metadata, sitemap and Open Graph previews set up per page",
      "Content structure you can edit, with or without a CMS",
      "Analytics and form tracking connected before launch",
    ],
    benefits: [
      "Visitors on slow connections still see your content quickly",
      "Search engines can read and index every page",
      "New pages reuse existing components, so later changes cost less",
    ],
    technologies: ["Next.js", "React", "Vue.js", "TypeScript", "Tailwind CSS", "Node.js"],
  },
  {
    id: "mobile-development",
    title: "Mobile Application Development",
    shortTitle: "Mobile App Development",
    icon: "mobile",
    tier: "core",
    summary:
      "Android and cross-platform apps in Flutter, from the first clickable prototype to the store listing.",
    description:
      "Most of our mobile work is cross-platform Flutter, so one codebase serves Android and iOS. We start from the tasks your users repeat every day, test on real devices early, and prepare the store assets and release builds with you.",
    offerings: [
      {
        title: "Android Application",
        description: "Native-feeling Android apps published to Google Play under your developer account.",
      },
      {
        title: "Cross-Platform Application",
        description: "One codebase for Android and iOS when you need both without doubling the budget.",
      },
      {
        title: "Flutter Development",
        description: "New Flutter builds, or taking over and stabilising an existing Flutter project.",
      },
    ],
    features: [
      "Offline-friendly screens for users with unstable connections",
      "Push notifications, camera, location and other device features",
      "Integration with your existing API or a new backend we build",
      "Release builds and store listing preparation",
    ],
    benefits: [
      "Android and iOS users get the same features at the same time",
      "You own the source code and the store accounts",
      "A tested prototype lets you validate the flow before full development",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Node.js", "PostgreSQL"],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    icon: "design",
    tier: "supporting",
    summary:
      "Research, wireframes and interface design in Figma, handed over as a component library developers can build from.",
    description:
      "Design work starts with the people who will use the product: what they are trying to finish and where they get stuck. We turn that into wireframes, test a clickable prototype, then design the final interface as a documented component system rather than a folder of disconnected screens.",
    offerings: [
      {
        title: "User Research",
        description: "Interviews and reviews of your current product to find where users drop off.",
      },
      {
        title: "Wireframing",
        description: "Low-detail layouts to agree on structure and flow before visual design begins.",
      },
      {
        title: "Prototyping",
        description: "Clickable Figma prototypes you can put in front of real users.",
      },
      {
        title: "Interface Design",
        description: "Final screens built from shared components, colors and type styles.",
      },
    ],
    features: [
      "Figma files organised by flow, with components and variants",
      "Design tokens for color, type and spacing",
      "Accessibility checks on contrast and touch target size",
      "Developer handover notes for every interactive state",
    ],
    benefits: [
      "Problems are found in a prototype, where they are cheap to fix",
      "Developers build from a system, so screens stay consistent",
      "Your brand looks the same across web and mobile",
    ],
    technologies: ["Figma", "FigJam", "Design tokens"],
  },
  {
    id: "dashboard-development",
    title: "Dashboard & Admin Panel",
    shortTitle: "Dashboard Development",
    icon: "dashboard",
    tier: "supporting",
    summary:
      "Admin panels and management systems where the first screen answers the question your team asks most.",
    description:
      "A dashboard is useful when it helps someone decide what to do next. We start by listing the decisions your team makes each day, then design tables, filters and charts around those decisions, with roles and permissions for who can see and change what.",
    offerings: [
      {
        title: "Business Dashboard",
        description: "A daily overview of orders, stock, revenue or whatever your business runs on.",
      },
      {
        title: "Management System",
        description: "Admin panels for managing products, members, bookings or field staff.",
      },
      {
        title: "Reporting Dashboard",
        description: "Scheduled and on-demand reports that replace manual spreadsheet work.",
      },
      {
        title: "Data Visualization",
        description: "Charts that answer one named question each, readable at a glance.",
      },
    ],
    features: [
      "Role-based access for admins, staff and viewers",
      "Search, filters and exports on every data table",
      "Empty, loading and error states designed for each view",
      "Audit trail for changes to important records",
    ],
    benefits: [
      "Less time collecting numbers, more time acting on them",
      "Everyone works from the same source instead of separate sheets",
      "Permissions keep sensitive data with the right people",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "MySQL"],
  },
  {
    id: "data-analytics",
    title: "Data & Analytics",
    shortTitle: "Data & Analytics",
    icon: "data",
    tier: "supporting",
    summary:
      "Cleaning, combining and reporting on the data you already have, so reports stop depending on one person's spreadsheet.",
    description:
      "Many businesses already collect the data they need, spread across exports, sheets and app databases. We clean it, combine it into one model, and build the reports and interactive dashboards that your team will actually open.",
    offerings: [
      {
        title: "Data Processing",
        description: "Scripts and pipelines that clean and merge data from your existing sources.",
      },
      {
        title: "Business Intelligence",
        description: "A shared data model with clear definitions for each metric.",
      },
      {
        title: "Interactive Dashboard",
        description: "Filterable dashboards for exploring trends by period, region or product.",
      },
      {
        title: "Reporting Solutions",
        description: "Recurring reports delivered in the format your team already reads.",
      },
    ],
    features: [
      "Data audit to find gaps and duplicates before analysis",
      "Documented metric definitions, so numbers mean the same thing to everyone",
      "Automated refresh instead of manual copy and paste",
      "Exports to spreadsheet and PDF",
    ],
    benefits: [
      "Reports are ready on time without manual preparation",
      "Decisions are based on one agreed version of the numbers",
      "The pipeline is documented, so it does not depend on one person",
    ],
    technologies: ["Python", "PostgreSQL", "MySQL", "SQL", "Pandas"],
  },
  {
    id: "maintenance",
    title: "Maintenance & Optimization",
    shortTitle: "Maintenance & Optimization",
    icon: "maintenance",
    tier: "supporting",
    summary:
      "Bug fixes, speed work and new features for websites and apps that are already live, including ones we did not build.",
    description:
      "Software keeps changing after launch: libraries need updates, browsers change, and users ask for new features. We start with a review of the codebase, fix what is broken first, and then work through improvements in small, tested releases.",
    offerings: [
      {
        title: "Bug Fixing",
        description: "Reproduce, fix and test reported issues, starting with the ones that block users.",
      },
      {
        title: "Performance Optimization",
        description: "Measure what makes pages or screens slow, then fix the largest causes first.",
      },
      {
        title: "Feature Improvements",
        description: "New features added to an existing product without rewriting it.",
      },
      {
        title: "Technical Support",
        description: "Ongoing help with updates, hosting questions and urgent issues.",
      },
    ],
    features: [
      "Codebase review with a written list of risks and priorities",
      "Dependency and security updates",
      "Measured before-and-after results for performance work",
      "Small releases with notes on what changed",
    ],
    benefits: [
      "Your product stays usable while browsers and devices change",
      "Fixes are prioritised by how much they affect users",
      "You get a clear record of what changed and why",
    ],
    technologies: ["Next.js", "React", "Vue.js", "Flutter", "Node.js", "MySQL"],
  },
];

export function getServiceById(id: string): Service | undefined {
  return services.find((service) => service.id === id);
}
