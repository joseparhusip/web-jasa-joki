import type { Project, ProjectCategory } from "@/types";
import type { Locale } from "@/i18n/config";

/* Real projects, taken from the portfolio at jose-elio-parhusip (MedCredix and SIMRS left out on purpose). */

const categoryLabels: Record<Locale, Record<ProjectCategory | "all", string>> = {
  en: { all: "All Projects", website: "Website", mobile: "Mobile Application", dashboard: "Dashboard", uiux: "UI/UX Design" },
  id: { all: "Semua Proyek", website: "Website", mobile: "Aplikasi Mobile", dashboard: "Dashboard", uiux: "Desain UI/UX" },
};

const filterOrder: (ProjectCategory | "all")[] = ["all", "website", "mobile", "dashboard", "uiux"];

export function getProjectCategories(locale: Locale): { value: ProjectCategory | "all"; label: string }[] {
  return filterOrder.map((value) => ({ value, label: categoryLabels[locale][value] }));
}

export function getCategoryLabels(locale: Locale): Record<ProjectCategory, string> {
  return categoryLabels[locale];
}

const shot = (src: string, caption: string, width = 1920, height = 1080) => ({ src, caption, alt: caption, width, height });

const projectsEn: Project[] = [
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

/* Indonesian text per project. Captions follow the gallery order. */
type ProjectText = Pick<Project, "kind" | "summary" | "overview" | "highlights"> & {
  cover: string;
  gallery: string[];
  demoLabel?: string;
};

const projectsId: Record<string, ProjectText> = {
  "toko-kelontong-online": {
    kind: "Full stack · E-commerce",
    summary:
      "Toko kelontong online dengan etalase untuk pembeli dan panel admin untuk tim toko, dengan pembayaran lewat Midtrans.",
    overview:
      "Toko kelontong online lengkap dengan dua sisi: etalase tempat pembeli melihat produk, memakai kode promo, dan membayar, serta panel admin tempat tim toko mengelola produk, stok, pesanan, dan hak akses. Frontend dan backend Go-nya dibuat khusus untuk proyek ini.",
    highlights: [
      "Pembeli daftar dengan kode OTP lewat email, mencari dan memfilter 44 produk, memakai kode promo, lalu membayar lewat Midtrans (QRIS, virtual account, e-wallet).",
      "Panel admin menampilkan pendapatan hari ini dan 7 hari terakhir, peringatan stok menipis, dan produk terlaris, serta mengelola produk, stok, pesanan, promo, kategori, dan pengguna.",
      "Hak akses untuk pelanggan, admin, dan superadmin. Izin bisa diubah dari panel dan langsung berlaku tanpa deploy ulang.",
      "Harga dihitung ulang di server, dan stok dikunci saat ada checkout bersamaan, jadi stok tidak pernah minus.",
      "Token login berumur pendek dengan refresh token di Redis, plus pembatasan percobaan login.",
      "REST API dengan Go, PostgreSQL, dan Redis, berjalan di Docker, dengan pengujian otomatis.",
    ],
    cover: "Etalase dengan promo, kategori, dan katalog produk",
    gallery: [
      "Etalase pembeli: promo, kategori, dan katalog",
      "Dashboard admin: pendapatan, stok menipis, dan produk terlaris",
      "Kelola produk dan stok",
      "Kelola pesanan dan statusnya",
      "Hak akses yang bisa diubah tanpa deploy ulang",
      "Kelola pengguna dan perannya",
      "Kelola kode promo",
      "Halaman masuk",
      "Daftar dengan verifikasi OTP email",
    ],
  },
  "mobile-jec": {
    kind: "Aplikasi mobile · Rumah sakit mata",
    summary:
      "Aplikasi Android untuk pasien rumah sakit mata JEC: janji temu, tes mata, cari fasilitas, dan baca KTP saat daftar.",
    overview:
      "Aplikasi Android untuk pasien JEC Eye Hospitals and Clinics. Kebutuhannya dikumpulkan lewat kuesioner ke pengguna baru, tampilannya didesain di Figma, lalu aplikasinya dibuat dengan Flutter di atas backend Node.js dan MySQL yang dipakai bersama dashboard admin JEC.",
    highlights: [
      "Kebutuhan dikumpulkan lewat kuesioner ke pengguna baru yang belum pernah memakai JEC.",
      "Tampilan didesain di Figma, dan sistemnya didokumentasikan dengan use case, activity diagram, class diagram, dan ERD.",
      "Aplikasi Android dengan Flutter dan Dart, login Google, serta fitur OCR yang membaca data KTP saat pendaftaran.",
      "Backend Node.js dan Express dengan autentikasi dan fitur keamanan untuk melindungi data pasien.",
      "Database MySQL relasional, dikembangkan dengan metode Waterfall dan pendekatan user-centered design.",
    ],
    cover: "Layar onboarding, masuk, dan beranda aplikasi JEC",
    gallery: [
      "Onboarding, masuk dengan face login, dan beranda",
      "Kotak masuk, halaman kontak, tes mata, dan pencari fasilitas",
    ],
    demoLabel: "Unduh APK",
  },
  "dashboard-kol": {
    kind: "Data & BI",
    summary:
      "Dashboard BI 5 halaman untuk kampanye kreator TikTok Shop, dengan alur pembersihan data dan rencana aksi yang ditulis AI.",
    overview:
      "Dashboard business intelligence dari data ekspor TikTok Shop (kampanye, kreator, video, produk). Pekerjaan dimulai dari pertanyaan bisnis, lalu alur Python untuk membersihkan data, dan berakhir di dashboard Streamlit yang interaktif.",
    highlights: [
      "Alur ETL dengan Python dan Pandas untuk membersihkan dan mengolah data ekspor TikTok Shop.",
      "Menemukan dan memperbaiki bug yang menghitung views dan likes kreator lebih dari sekali.",
      "Metrik turunan (GMV, conversion rate, GMV per view, engagement rate) dan skor kreator berbasis persentil yang tahan terhadap data ekstrem.",
      "Lima halaman dashboard: ringkasan, kampanye dan produk, analisis kreator, risiko dan anomali, serta insight AI.",
      "Gemini API menulis analisis strategi dan rencana aksi 30 hari dari ringkasan performa setiap bulan.",
    ],
    cover: "Command Center dengan ringkasan performa kampanye",
    gallery: [
      "Command Center: ringkasan performa",
      "Analisis kreator",
      "Analisis kampanye dan produk",
      "Dashboard risiko dan anomali",
      "Insight AI dan rencana aksi",
    ],
  },
  "dashboard-jec": {
    kind: "Web admin · Rumah sakit mata",
    summary: "Dashboard admin di balik aplikasi JEC: data pasien, jadwal, dan operasional klinik dalam satu tempat.",
    overview:
      "Web admin pasangan aplikasi Mobile JEC. Backend dan database MySQL-nya sama, jadi data pasien dan operasional tetap sama antara yang dilihat pasien di HP dan yang dikelola staf di web.",
    highlights: [
      "Tampilan admin dengan React untuk mengelola data pasien, jadwal, dan operasional klinik dalam satu tempat.",
      "Backend Node.js dan Express dalam ekosistem yang sama dengan backend Mobile JEC.",
      "Autentikasi dan fitur keamanan untuk melindungi akses ke data admin.",
      "Database MySQL yang dipakai bersama aplikasi mobile, jadi data tetap sama di kedua platform.",
      "Statistik, antrean pasien, dan pengelolaan data dalam satu layar untuk operasional sehari-hari.",
    ],
    cover: "Dashboard admin JEC dengan statistik dan data pasien",
    gallery: ["Ringkasan dashboard admin"],
  },
  "webotomatis-pencari-kerja": {
    kind: "Otomasi · Aplikasi web",
    summary:
      "Asisten cari kerja yang mengumpulkan lowongan dari sembilan sumber, menilai kecocokannya dengan CV, dan membuat draf surat lamaran.",
    overview:
      "Asisten pribadi untuk mencari kerja. Aplikasi ini mengumpulkan lowongan asli dari portal kerja dan akun Instagram, membaca CV pengguna, menilai kecocokan setiap lowongan, menulis surat lamaran yang disesuaikan, dan mencatat setiap lamaran sampai ada hasilnya.",
    highlights: [
      "Mengumpulkan lowongan dari JobStreet, Glints, Kalibrr, Dealls, Loker.id, KitaLulus, Traveloka Careers, Google Jobs, dan akun info loker di Instagram.",
      "Scraper berjalan setiap 3 jam di worker terpisah (arq dan Redis), hanya menyimpan lowongan 3 hari terakhir, dan menggabungkan lowongan yang sama dari beberapa portal.",
      "Membaca CV (PDF, termasuk hasil scan lewat Tesseract OCR) untuk menemukan bidang, level, dan kata kunci, lalu menilai setiap lowongan.",
      "Menulis surat lamaran untuk tiap lowongan dengan Gemini, dengan pengecekan nama perusahaan, posisi, placeholder yang tertinggal, dan kuota email sebelum dikirim.",
      "Mengirim lamaran lewat email dengan batas harian, lalu mencatatnya di papan status yang bisa diekspor ke Excel.",
    ],
    cover: "Daftar lowongan dengan filter dan skor kecocokan",
    gallery: [
      "Lowongan dengan filter dan skor kecocokan",
      "Detail lowongan dan keahlian yang cocok dengan CV",
      "Papan status lamaran",
      "Memeriksa surat lamaran sebelum dikirim",
      "Progres scraping per sumber",
    ],
  },
  "secura-kost": {
    kind: "Aplikasi web · Prototipe",
    summary:
      "Prototipe marketplace kost dengan pencarian pintar, virtual tour 360°, kontrak digital, dan rekening bersama (escrow).",
    overview:
      "Prototipe lengkap marketplace untuk menyewa kamar kost. Mencakup desain UI/UX, arsitektur komponen, dan navigasi antarhalaman untuk penyewa maupun pemilik kost.",
    highlights: [
      "Masuk dengan dua peran, penyewa dan pemilik kost, dengan validasi formulir yang interaktif.",
      "Virtual tour 360° di halaman kost supaya penyewa bisa melihat kamar sebelum datang.",
      "Dashboard pemilik, kelola kost, kontrak digital, deposit escrow, dan layar mediasi konflik.",
      "Landing page responsif dengan carousel, alur cara kerja, dan segmen pengguna.",
      "Dibuat dengan React dan React Router memakai komponen yang bisa dipakai ulang.",
    ],
    cover: "Landing page Secura Kost",
    gallery: [
      "Landing page",
      "Cari kost dengan filter dan pencocokan pintar",
      "Detail kost dengan virtual tour 360°",
      "Formulir pengajuan sewa",
      "Edukasi hukum untuk penyewa",
      "Dashboard pemilik",
      "Kelola kost saya",
      "Kontrak digital",
      "Escrow dan deposit",
      "Mediasi konflik",
    ],
  },
  "kindle-coffee": {
    kind: "Landing page · Prototipe",
    summary:
      "Website kedai kopi dengan menu yang bisa difilter, pilih meja saat checkout, dan struk pesanan yang bisa dicetak.",
    overview:
      "Prototipe frontend website kedai kopi Kindle Coffee, mencakup Beranda, Menu, Keranjang, Riwayat, dan Tentang. Isinya hanya tampilan dan belum terhubung ke backend; checkout menampilkan contoh alur Midtrans Snap.",
    highlights: [
      "Vue.js dengan Composition API dan Vue Router untuk seluruh tampilan.",
      "State Pinia untuk keranjang, pilihan meja atau kursi, dan riwayat pesanan.",
      "Halaman menu dengan filter kategori dan komponen kartu produk yang bisa dipakai ulang.",
      "Riwayat pesanan dengan filter rentang tanggal, hitung mundur untuk pesanan yang belum dibayar, dan struk PDF dengan jsPDF.",
    ],
    cover: "Beranda Kindle Coffee",
    gallery: ["Beranda", "Menu dengan filter kategori", "Cara pesan dan lokasi kedai", "Tentang Kindle Coffee"],
  },
};

const withCaption = <T extends { caption: string; alt: string }>(image: T, caption: string | undefined): T =>
  caption ? { ...image, caption, alt: caption } : image;

function translateProject(project: Project): Project {
  const text = projectsId[project.slug];
  if (!text) return project;
  return {
    ...project,
    kind: text.kind,
    summary: text.summary,
    overview: text.overview,
    highlights: text.highlights,
    demoLabel: text.demoLabel ?? project.demoLabel,
    cover: withCaption(project.cover, text.cover),
    gallery: project.gallery.map((image, i) => withCaption(image, text.gallery[i])),
  };
}

const byLocale: Record<Locale, Project[]> = { en: projectsEn, id: projectsEn.map(translateProject) };

export function getProjects(locale: Locale): Project[] {
  return byLocale[locale];
}

export function getProjectBySlug(slug: string, locale: Locale = "en"): Project | undefined {
  return byLocale[locale].find((project) => project.slug === slug);
}

/** Locale-independent list for routes and the sitemap. */
export const projectSlugs = projectsEn.map((project) => project.slug);
