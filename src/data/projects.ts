import type { Project, ProjectCategory } from "@/types";

/* Real projects, taken from the portfolio at jose-elio-parhusip (MedCredix and SIMRS left out on purpose). */

export const projectCategories: { value: ProjectCategory | "all"; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "website", label: "Website" },
  { value: "mobile", label: "Mobile Application" },
  { value: "dashboard", label: "Dashboard" },
  { value: "uiux", label: "UI/UX Design" },
];

export const categoryLabel: Record<ProjectCategory, string> = {
  website: "Website",
  mobile: "Mobile Application",
  dashboard: "Dashboard",
  uiux: "UI/UX Design",
};

const shot = (src: string, caption: string, width = 1920, height = 1080) => ({ src, caption, alt: caption, width, height });

export const projects: Project[] = [
  {
    slug: "toko-kelontong-online",
    name: "Toko Kelontong Online",
    categories: ["website", "dashboard"],
    kind: "Full stack · E-commerce",
    featured: true,
    summary:
      "An online grocery store with a storefront for shoppers and an admin panel for the store team, paid through Midtrans.",
    overview:
      "A complete online grocery store with two sides: a storefront where shoppers browse, apply promo codes and pay, and an admin panel where the store team manages products, stock, orders and access. Both the frontend and the Go backend were built for this project.",
    highlights: [
      "Shoppers sign up with an email OTP code, search and filter 44 products, apply promo codes, and pay through Midtrans (QRIS, virtual accounts, e-wallets).",
      "The admin panel shows today's and 7-day revenue, low-stock alerts and best sellers, and manages products, stock, orders, promos, categories and users.",
      "Role-based access for customer, admin and superadmin. Permissions can be changed from the panel and apply immediately, without a redeploy.",
      "Prices are recalculated on the server, and stock rows are locked during concurrent checkouts so stock never goes negative.",
      "Short-lived login tokens with refresh tokens in Redis, plus login rate limiting.",
      "Go REST API with PostgreSQL and Redis, running on Docker, with automated tests.",
    ],
    stack: ["Vue.js", "Pinia", "Go", "GORM", "PostgreSQL", "Redis", "Midtrans", "Docker"],
    cover: shot("/projects/toko-kelontong/img-toko-beranda.webp", "Storefront with promos, categories and the product catalogue"),
    gallery: [
      shot("/projects/toko-kelontong/img-toko-beranda.webp", "Customer storefront: promos, categories and catalogue"),
      shot("/projects/toko-kelontong/img-toko-admin-dashboard.webp", "Admin dashboard: revenue, low stock and best sellers"),
      shot("/projects/toko-kelontong/img-toko-admin-produk.webp", "Manage products and stock"),
      shot("/projects/toko-kelontong/img-toko-admin-pesanan.webp", "Manage orders and their status"),
      shot("/projects/toko-kelontong/img-toko-admin-role.webp", "Roles and access, editable without redeploying"),
      shot("/projects/toko-kelontong/img-toko-admin-pengguna.webp", "Manage users and roles"),
      shot("/projects/toko-kelontong/img-toko-admin-promo.webp", "Manage promo codes"),
      shot("/projects/toko-kelontong/img-toko-masuk.webp", "Sign-in page"),
      shot("/projects/toko-kelontong/img-toko-daftar.webp", "Sign-up with email OTP verification"),
    ],
    demoUrl: "https://toko-kelontong-online.vercel.app/",
    codeUrl: "https://github.com/joseparhusip/toko-kelontong-online",
  },
  {
    slug: "mobile-jec",
    name: "Mobile JEC",
    categories: ["mobile", "uiux"],
    kind: "Mobile app · Eye hospital",
    featured: true,
    summary:
      "An Android app for JEC eye hospital patients: appointments, eye tests, facility search and KTP reading at sign-up.",
    overview:
      "An Android app for patients of JEC Eye Hospitals and Clinics. The requirements came from questionnaires with new users, the screens were designed in Figma, and the app was built in Flutter on top of a Node.js and MySQL backend shared with the JEC admin dashboard.",
    highlights: [
      "Requirements gathered through questionnaires with new non-JEC users.",
      "UI designed in Figma, with the system documented in use case, activity and class diagrams and an ERD.",
      "Android app built with Flutter and Dart, with Google sign-in and an OCR feature that reads ID card (KTP) data during registration.",
      "Backend in Node.js and Express with authentication and security features to protect patient data.",
      "Relational MySQL database, developed with the Waterfall method and a user-centered design approach.",
    ],
    stack: ["Flutter", "Dart", "Node.js", "Express", "MySQL", "Firebase", "Tesseract OCR", "Figma"],
    cover: shot("/projects/jec/IMG-JEC-1.jpeg", "Onboarding, sign-in and home screens of the JEC app", 1200, 627),
    gallery: [
      shot("/projects/jec/IMG-JEC-1.jpeg", "Onboarding, sign-in with face login, and the home screen", 1200, 627),
      shot("/projects/jec/IMG-JEC-2.jpeg", "Inbox, contact page, eye tests and the facility finder", 1200, 627),
    ],
    demoUrl: "https://drive.google.com/file/d/1oze0Swrzc9JgRU-l0gX_ZiuBRP6WWuNV/view?usp=sharing",
    demoLabel: "Download the APK",
    codeUrl: "https://github.com/joseparhusip/application_jec",
  },
  {
    slug: "dashboard-kol",
    name: "Dashboard KOL",
    categories: ["dashboard"],
    kind: "Data & BI",
    featured: true,
    summary:
      "A 5-page BI dashboard for TikTok Shop creator campaigns, with a cleaned data pipeline and AI-written action plans.",
    overview:
      "A business intelligence dashboard built on TikTok Shop export data (campaigns, creators, videos, products). The work started with the business questions, then a Python pipeline to clean the data, and ended in an interactive Streamlit dashboard.",
    highlights: [
      "ETL pipeline in Python and Pandas to clean and transform TikTok Shop export data.",
      "Found and fixed a double-counting bug that counted creator views and likes more than once.",
      "Derived metrics (GMV, conversion rate, GMV per view, engagement rate) and a percentile-based creator score that holds up against outliers.",
      "Five dashboard pages: overview, campaigns and products, creator intelligence, risk and anomalies, and AI insights.",
      "Gemini API writes a strategy analysis and a 30-day action plan from each month's performance summary.",
    ],
    stack: ["Python", "Pandas", "NumPy", "Streamlit", "Plotly", "Gemini API"],
    cover: shot("/projects/bisnis-intelegence/img-savvy-overview.webp", "Command Center with the campaign performance overview"),
    gallery: [
      shot("/projects/bisnis-intelegence/img-savvy-overview.webp", "Command Center: performance overview"),
      shot("/projects/bisnis-intelegence/img-savvy-creator.webp", "Creator intelligence"),
      shot("/projects/bisnis-intelegence/img-savvy-campaign.webp", "Campaign and product intelligence"),
      shot("/projects/bisnis-intelegence/img-savvy-risk.webp", "Risk and anomaly dashboard"),
      shot("/projects/bisnis-intelegence/img-savvy-ai.webp", "AI insights and action plan"),
    ],
    demoUrl: "https://dashboard-savvy.streamlit.app/",
    codeUrl: "https://github.com/joseparhusip/dashboard-savvy",
  },
  {
    slug: "dashboard-jec",
    name: "Dashboard JEC",
    categories: ["dashboard"],
    kind: "Web admin · Eye hospital",
    summary:
      "The admin dashboard behind the JEC app: patient data, schedules and clinic operations in one place.",
    overview:
      "The web admin that pairs with the Mobile JEC app. It shares the same backend and MySQL database, so patient and operational data stay consistent between what patients see on their phones and what staff manage on the web.",
    highlights: [
      "Admin interface in React to manage patient data, schedules and clinic operations in one place.",
      "Node.js and Express backend in the same ecosystem as the Mobile JEC backend.",
      "Authentication and security features to protect access to admin data.",
      "Shared MySQL database with the mobile app, so data stays consistent across both platforms.",
      "Statistics, the patient queue and data management on one screen for day-to-day operations.",
    ],
    stack: ["React", "Vite", "Recharts", "Leaflet", "Node.js", "Express", "MySQL"],
    cover: shot("/projects/admin-jec/img-admin-jec-1.webp", "JEC admin dashboard with statistics and patient data", 1902, 861),
    gallery: [shot("/projects/admin-jec/img-admin-jec-1.webp", "Admin dashboard overview", 1902, 861)],
    demoUrl: "https://administrator-jec.vercel.app/",
    codeUrl: "https://github.com/joseparhusip/administrator-jec",
  },
  {
    slug: "webotomatis-pencari-kerja",
    name: "Webotomatis Pencari Kerja",
    categories: ["website"],
    kind: "Automation · Web app",
    summary:
      "A job-hunting assistant that collects listings from nine sources, scores them against a CV and drafts cover letters.",
    overview:
      "A personal job-hunting assistant. It gathers real listings from job portals and Instagram accounts, reads the user's CV, scores every listing for fit, writes a tailored cover letter, and tracks each application through to the outcome.",
    highlights: [
      "Collects listings from JobStreet, Glints, Kalibrr, Dealls, Loker.id, KitaLulus, Traveloka Careers, Google Jobs and Instagram job-info accounts.",
      "Scrapers run every 3 hours in a separate worker (arq and Redis), keep only listings from the last 3 days, and merge duplicates across portals.",
      "Reads the CV (PDF, including scans via Tesseract OCR) to find fields, level and keywords, then scores each listing.",
      "Writes a cover letter per listing with Gemini, with checks for company name, position, leftover placeholders and email quota before sending.",
      "Sends applications by email with a daily limit, and tracks them on a status board with Excel export.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "HTMX", "Gemini API", "Tesseract OCR", "Docker"],
    cover: shot("/projects/webotomatis/img-webotomatis-lowongan.webp", "Job listings with filters and match scores"),
    gallery: [
      shot("/projects/webotomatis/img-webotomatis-lowongan.webp", "Listings with filters and match scores"),
      shot("/projects/webotomatis/img-webotomatis-detail.webp", "Listing detail and the skills that match the CV"),
      shot("/projects/webotomatis/img-webotomatis-lamaran.webp", "Application status board"),
      shot("/projects/webotomatis/img-webotomatis-review.webp", "Reviewing a cover letter before sending"),
      shot("/projects/webotomatis/img-webotomatis-pengaturan.webp", "Scraping progress per source"),
    ],
    codeUrl: "https://github.com/joseparhusip/webotomatis-pencari-kerja",
  },
  {
    slug: "secura-kost",
    name: "Secura Kost",
    categories: ["website", "uiux"],
    kind: "Web app · Prototype",
    status: "Prototype",
    summary:
      "A boarding house (kost) marketplace prototype with smart search, a 360° virtual tour, digital contracts and escrow.",
    overview:
      "An end-to-end prototype of a marketplace for renting boarding rooms (kost). It covers the UI/UX design, the component architecture and the navigation between pages for both tenants and property owners.",
    highlights: [
      "Two-role sign-in for tenants and property owners, with interactive form validation.",
      "360° virtual tour on listing pages so tenants can check a room before visiting.",
      "Owner dashboard, listing management, digital contracts, escrow deposits and conflict mediation screens.",
      "Responsive landing page with a hero carousel, how-it-works timeline and audience segments.",
      "Built in React and React Router with reusable components.",
    ],
    stack: ["React", "React Router", "Vite", "CSS", "Vercel"],
    cover: shot("/projects/securakost/img-securakost-beranda.webp", "Secura Kost landing page"),
    gallery: [
      shot("/projects/securakost/img-securakost-beranda.webp", "Landing page"),
      shot("/projects/securakost/img-securakost-cari.webp", "Kost search with filters and smart matching"),
      shot("/projects/securakost/img-securakost-detail.webp", "Listing detail with a 360° virtual tour"),
      shot("/projects/securakost/img-securakost-pengajuan.webp", "Rental application form"),
      shot("/projects/securakost/img-securakost-edukasi.webp", "Tenant legal education"),
      shot("/projects/securakost/img-securakost-dashboard.webp", "Owner dashboard"),
      shot("/projects/securakost/img-securakost-kost-saya.webp", "Manage my listings"),
      shot("/projects/securakost/img-securakost-kontrak.webp", "Digital contracts"),
      shot("/projects/securakost/img-securakost-escrow.webp", "Escrow and deposits"),
      shot("/projects/securakost/img-securakost-mediasi.webp", "Conflict mediation"),
    ],
    demoUrl: "https://secura-kost.vercel.app/",
    codeUrl: "https://github.com/joseparhusip/secura-kost",
  },
  {
    slug: "kindle-coffee",
    name: "Kindle Coffee",
    categories: ["website", "uiux"],
    kind: "Landing page · Prototype",
    status: "Prototype",
    summary:
      "A coffee shop website with a filterable menu, table selection at checkout and printable order receipts.",
    overview:
      "A front-end prototype of the Kindle Coffee coffee shop website, covering Home, Menu, Cart, History and About. It is UI only and not connected to a real backend; checkout shows a sample Midtrans Snap flow.",
    highlights: [
      "Vue.js with the Composition API and Vue Router for the whole interface.",
      "Pinia state for the cart, table or seat selection, and order history.",
      "Menu page with category filters and a reusable product card component.",
      "Order history with a date range filter, a countdown for pending orders and PDF receipts with jsPDF.",
    ],
    stack: ["Vue.js", "Vue Router", "Pinia", "Tailwind CSS", "jsPDF"],
    cover: shot("/projects/kindle-coffee/img-kindle-beranda.webp", "Kindle Coffee home page"),
    gallery: [
      shot("/projects/kindle-coffee/img-kindle-beranda.webp", "Home"),
      shot("/projects/kindle-coffee/img-kindle-menu.webp", "Menu with category filters"),
      shot("/projects/kindle-coffee/img-kindle-cara-pesan.webp", "How to order and shop location"),
      shot("/projects/kindle-coffee/img-kindle-tentang.webp", "About Kindle Coffee"),
    ],
    demoUrl: "https://kindle-coffeeid.vercel.app/",
    codeUrl: "https://github.com/joseparhusip/kindle-coffee.id",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
