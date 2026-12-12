import type { Service } from "@/types";
import type { Locale } from "@/i18n/config";

/* English is the base; Indonesian text below replaces the text fields by id. */
const servicesEn: Service[] = [
  {
    id: "web-development",
    oneLiner: "Company sites, stores and web apps that load fast.",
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
    oneLiner: "Android and iOS apps from one Flutter codebase.",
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
    oneLiner: "Research, prototypes and Figma design systems.",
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
    oneLiner: "Admin panels built around daily decisions.",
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
    oneLiner: "Clean data and reports your team will open.",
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
    oneLiner: "Fixes, speed work and new features for live products.",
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

type ServiceText = Omit<Service, "id" | "icon" | "tier" | "technologies">;

const servicesId: Record<string, ServiceText> = {
  "web-development": {
    oneLiner: "Website perusahaan, toko online, dan aplikasi web yang cepat dibuka.",
    title: "Pembuatan Website",
    shortTitle: "Pembuatan Website",
    summary:
      "Website perusahaan, landing page, toko online, dan aplikasi web khusus yang tetap cepat dibuka di HP kelas menengah.",
    description:
      "Kami membuat website yang mudah dirawat: kode yang rapi, komponen yang bisa dipakai ulang, dan konten yang bisa Anda ubah sendiri tanpa harus menghubungi kami. Landing page maupun aplikasi web lengkap sama-sama kami cek kecepatan, aksesibilitas, dan tampilannya di HP.",
    offerings: [
      {
        title: "Website Company Profile",
        description: "Halaman yang menjelaskan bisnis Anda, menampilkan hasil kerja, dan memudahkan orang menghubungi Anda.",
      },
      { title: "Landing Page", description: "Satu halaman fokus untuk kampanye, peluncuran produk, atau pendaftaran acara." },
      {
        title: "Website Toko Online",
        description: "Katalog, keranjang, dan checkout yang terhubung ke layanan pembayaran dan pengiriman yang Anda pakai.",
      },
      {
        title: "Aplikasi Web Khusus",
        description: "Sistem booking, portal, dan aplikasi internal yang mengikuti cara kerja tim Anda.",
      },
    ],
    features: [
      "Tampilan dirancang terpisah untuk HP, tablet, dan desktop",
      "Pengaturan SEO, sitemap, dan pratinjau link di setiap halaman",
      "Struktur konten yang bisa Anda ubah sendiri, dengan atau tanpa CMS",
      "Analytics dan pelacakan formulir terpasang sebelum website tayang",
    ],
    benefits: [
      "Pengunjung dengan internet lambat tetap bisa melihat konten dengan cepat",
      "Mesin pencari bisa membaca dan mengindeks setiap halaman",
      "Halaman baru memakai komponen yang sudah ada, jadi perubahan berikutnya lebih hemat",
    ],
  },
  "mobile-development": {
    oneLiner: "Aplikasi Android dan iOS dari satu kode Flutter.",
    title: "Pembuatan Aplikasi Mobile",
    shortTitle: "Aplikasi Mobile",
    summary: "Aplikasi Android dan lintas platform dengan Flutter, dari prototipe pertama sampai terbit di Play Store.",
    description:
      "Sebagian besar aplikasi mobile kami dibuat dengan Flutter, jadi satu kode bisa dipakai untuk Android dan iOS. Kami mulai dari tugas yang dilakukan pengguna Anda setiap hari, mengetes di HP sungguhan sejak awal, lalu menyiapkan versi rilis dan halaman toko aplikasinya bersama Anda.",
    offerings: [
      {
        title: "Aplikasi Android",
        description: "Aplikasi Android yang terasa native, diterbitkan di Google Play dengan akun developer Anda.",
      },
      {
        title: "Aplikasi Lintas Platform",
        description: "Satu kode untuk Android dan iOS saat Anda butuh keduanya tanpa biaya dua kali lipat.",
      },
      {
        title: "Pengembangan Flutter",
        description: "Membuat aplikasi Flutter baru, atau melanjutkan dan merapikan proyek Flutter yang sudah ada.",
      },
    ],
    features: [
      "Layar yang tetap bisa dipakai saat sinyal tidak stabil",
      "Notifikasi, kamera, lokasi, dan fitur HP lainnya",
      "Terhubung ke API yang sudah Anda punya, atau backend baru yang kami buat",
      "Versi rilis dan persiapan halaman di toko aplikasi",
    ],
    benefits: [
      "Pengguna Android dan iOS mendapat fitur yang sama di waktu yang sama",
      "Kode sumber dan akun toko aplikasi menjadi milik Anda",
      "Prototipe yang sudah dites membantu memastikan alurnya sebelum pengembangan penuh",
    ],
  },
  "ui-ux-design": {
    oneLiner: "Riset, prototipe, dan design system di Figma.",
    title: "Desain UI/UX",
    shortTitle: "Desain UI/UX",
    summary:
      "Riset, wireframe, dan desain tampilan di Figma, diserahkan sebagai kumpulan komponen yang siap dipakai developer.",
    description:
      "Desain dimulai dari orang yang akan memakai produknya: apa yang ingin mereka selesaikan dan di mana mereka kesulitan. Dari situ kami buat wireframe, mengetes prototipe yang bisa diklik, lalu mendesain tampilan akhir sebagai sistem komponen yang terdokumentasi, bukan kumpulan layar yang terpisah-pisah.",
    offerings: [
      { title: "Riset Pengguna", description: "Wawancara dan tinjauan produk Anda saat ini untuk menemukan di mana pengguna berhenti." },
      { title: "Wireframe", description: "Kerangka tata letak sederhana untuk menyepakati struktur dan alur sebelum desain visual dimulai." },
      { title: "Prototipe", description: "Prototipe Figma yang bisa diklik dan dicoba oleh pengguna sungguhan." },
      { title: "Desain Tampilan", description: "Layar akhir yang dibangun dari komponen, warna, dan gaya huruf yang sama." },
    ],
    features: [
      "File Figma tersusun per alur, lengkap dengan komponen dan variannya",
      "Design token untuk warna, huruf, dan jarak",
      "Pengecekan aksesibilitas untuk kontras dan ukuran area sentuh",
      "Catatan serah terima untuk developer di setiap kondisi interaktif",
    ],
    benefits: [
      "Masalah ditemukan di prototipe, saat masih murah untuk diperbaiki",
      "Developer membangun dari satu sistem, jadi tampilan tetap konsisten",
      "Brand Anda terlihat sama di web dan mobile",
    ],
  },
  "dashboard-development": {
    oneLiner: "Panel admin yang dibuat untuk keputusan sehari-hari.",
    title: "Dashboard & Panel Admin",
    shortTitle: "Dashboard & Admin",
    summary:
      "Panel admin dan sistem manajemen yang layar pertamanya langsung menjawab pertanyaan yang paling sering ditanyakan tim Anda.",
    description:
      "Dashboard berguna kalau membantu orang memutuskan langkah berikutnya. Kami mulai dengan mendata keputusan yang diambil tim Anda setiap hari, lalu merancang tabel, filter, dan grafik untuk keputusan itu, lengkap dengan hak akses siapa yang boleh melihat dan mengubah apa.",
    offerings: [
      { title: "Dashboard Bisnis", description: "Ringkasan harian pesanan, stok, pendapatan, atau apa pun yang menggerakkan bisnis Anda." },
      { title: "Sistem Manajemen", description: "Panel admin untuk mengelola produk, anggota, booking, atau petugas lapangan." },
      { title: "Dashboard Laporan", description: "Laporan terjadwal dan sesuai permintaan yang menggantikan kerja manual di spreadsheet." },
      { title: "Visualisasi Data", description: "Grafik yang masing-masing menjawab satu pertanyaan jelas, mudah dibaca sekilas." },
    ],
    features: [
      "Hak akses berbeda untuk admin, staf, dan pembaca",
      "Pencarian, filter, dan ekspor di setiap tabel data",
      "Tampilan saat data kosong, sedang dimuat, dan error di setiap halaman",
      "Riwayat perubahan untuk data yang penting",
    ],
    benefits: [
      "Lebih sedikit waktu mengumpulkan angka, lebih banyak waktu untuk bertindak",
      "Semua orang memakai sumber data yang sama, bukan file terpisah",
      "Hak akses menjaga data sensitif tetap di tangan orang yang tepat",
    ],
  },
  "data-analytics": {
    oneLiner: "Data yang rapi dan laporan yang benar-benar dibuka tim Anda.",
    title: "Data & Analitik",
    shortTitle: "Data & Analitik",
    summary:
      "Membersihkan, menggabungkan, dan melaporkan data yang sudah Anda punya, supaya laporan tidak lagi bergantung pada spreadsheet satu orang.",
    description:
      "Banyak bisnis sebenarnya sudah mengumpulkan data yang dibutuhkan, tapi tersebar di file ekspor, spreadsheet, dan database aplikasi. Kami membersihkannya, menggabungkannya jadi satu, lalu membuat laporan dan dashboard interaktif yang benar-benar dibuka tim Anda.",
    offerings: [
      { title: "Pengolahan Data", description: "Script dan alur otomatis yang membersihkan dan menggabungkan data dari sumber yang sudah ada." },
      { title: "Business Intelligence", description: "Satu model data bersama dengan definisi yang jelas untuk setiap angka." },
      { title: "Dashboard Interaktif", description: "Dashboard dengan filter untuk melihat tren per periode, wilayah, atau produk." },
      { title: "Solusi Laporan", description: "Laporan rutin dalam format yang sudah biasa dibaca tim Anda." },
    ],
    features: [
      "Pemeriksaan data untuk menemukan data kosong dan ganda sebelum dianalisis",
      "Definisi setiap angka tertulis, jadi artinya sama untuk semua orang",
      "Pembaruan otomatis, bukan salin-tempel manual",
      "Ekspor ke spreadsheet dan PDF",
    ],
    benefits: [
      "Laporan siap tepat waktu tanpa persiapan manual",
      "Keputusan diambil dari satu versi angka yang disepakati",
      "Alur datanya terdokumentasi, jadi tidak bergantung pada satu orang",
    ],
  },
  maintenance: {
    oneLiner: "Perbaikan, percepatan, dan fitur baru untuk produk yang sudah berjalan.",
    title: "Maintenance & Optimasi",
    shortTitle: "Maintenance & Optimasi",
    summary:
      "Perbaikan bug, percepatan, dan fitur baru untuk website dan aplikasi yang sudah berjalan, termasuk yang bukan buatan kami.",
    description:
      "Software terus berubah setelah diluncurkan: library perlu diperbarui, browser berubah, dan pengguna meminta fitur baru. Kami mulai dengan meninjau kodenya, memperbaiki yang rusak lebih dulu, lalu mengerjakan perbaikan lain dalam rilis kecil yang sudah dites.",
    offerings: [
      { title: "Perbaikan Bug", description: "Mencari penyebab, memperbaiki, dan mengetes masalah yang dilaporkan, dimulai dari yang menghambat pengguna." },
      { title: "Optimasi Kecepatan", description: "Mengukur apa yang membuat halaman atau layar lambat, lalu memperbaiki penyebab terbesar lebih dulu." },
      { title: "Penambahan Fitur", description: "Fitur baru ditambahkan ke produk yang sudah ada tanpa harus membuat ulang." },
      { title: "Dukungan Teknis", description: "Bantuan rutin untuk update, pertanyaan hosting, dan masalah mendesak." },
    ],
    features: [
      "Tinjauan kode dengan daftar risiko dan prioritas tertulis",
      "Update library dan keamanan",
      "Hasil sebelum dan sesudah yang terukur untuk pekerjaan percepatan",
      "Rilis kecil dengan catatan perubahan",
    ],
    benefits: [
      "Produk Anda tetap bisa dipakai meski browser dan perangkat terus berubah",
      "Perbaikan diprioritaskan sesuai dampaknya ke pengguna",
      "Anda punya catatan jelas tentang apa yang berubah dan alasannya",
    ],
  },
};

const byLocale: Record<Locale, Service[]> = {
  en: servicesEn,
  id: servicesEn.map((service) => ({ ...service, ...servicesId[service.id] })),
};

export function getServices(locale: Locale): Service[] {
  return byLocale[locale];
}

export function getServiceById(id: string, locale: Locale = "en"): Service | undefined {
  return byLocale[locale].find((service) => service.id === id);
}
