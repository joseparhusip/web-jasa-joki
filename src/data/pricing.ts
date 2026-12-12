import type { Locale } from "@/i18n/config";

/*
  Starting prices, set by the owner slightly below public "starting from"
  prices of Indonesian web/app studios checked in November 2026:
  landing page Rp1-2.5jt, company profile Rp1.7-5jt, online store Rp2.5-4.5jt,
  Flutter app Rp0.8-3.5jt (freelance) / Rp8jt+ (studio), UI/UX Rp35-150rb per
  screen, admin dashboard Rp1-5jt, maintenance Rp275-500rb per month.

  The English site shows US dollars, the Indonesian site shows Rupiah.
  USD prices are fixed numbers (about Rp16,000 per dollar, rounded to a clean
  price), not a live exchange rate, so a quote never changes on its own.
  Edit priceIdr and priceUsd together. Final prices are quoted after the scope
  is written down.
*/

export type PricingUnit = "one-time" | "per screen" | "per month";

export type PricingPackage = {
  id: string;
  name: string;
  serviceId: string;
  /** null = quoted per project, shown honestly instead of inventing a number. */
  priceIdr: number | null;
  priceUsd: number | null;
  unit: PricingUnit;
  description: string;
  /** Revision rounds included. Always a fixed number; extra rounds are quoted separately. */
  revisions?: number;
  /** Shown instead of revisions for services where rounds do not apply. */
  allowance?: string;
  includes: string[];
};

export type PricingGroup = { id: string; label: string; note: string; packages: PricingPackage[] };

const groupsEn: PricingGroup[] = [
  {
    id: "websites",
    label: "Websites",
    note: "One-time build. You own the code.",
    packages: [
      {
        id: "landing",
        name: "Landing Page",
        serviceId: "web-development",
        priceIdr: 900_000,
        priceUsd: 59,
        unit: "one-time",
        description: "One focused page for a campaign, product or event.",
        revisions: 2,
        includes: ["Up to 6 sections", "Phone and desktop layouts", "WhatsApp or contact form button", "Basic SEO setup"],
      },
      {
        id: "company-profile",
        name: "Company Profile",
        serviceId: "web-development",
        priceIdr: 1_500_000,
        priceUsd: 99,
        unit: "one-time",
        description: "A small business website that explains what you do.",
        revisions: 3,
        includes: ["Up to 5 pages", "Content you can edit later", "SEO title and description per page", "Map and contact page"],
      },
      {
        id: "online-store",
        name: "Online Store",
        serviceId: "web-development",
        priceIdr: 3_000_000,
        priceUsd: 189,
        unit: "one-time",
        description: "Catalogue, cart and checkout for selling online.",
        revisions: 3,
        includes: ["Product catalogue with variants", "Cart and checkout", "Payment gateway connection", "Admin for products and orders"],
      },
    ],
  },
  {
    id: "apps",
    label: "Apps & systems",
    note: "For work your team or customers do every day.",
    packages: [
      {
        id: "mobile-app",
        name: "Mobile App",
        serviceId: "mobile-development",
        priceIdr: 3_000_000,
        priceUsd: 189,
        unit: "one-time",
        description: "A Flutter app for Android, with iOS available on request.",
        revisions: 3,
        includes: ["Up to 8 screens", "Firebase or your existing API", "Android release build", "Play Store listing preparation"],
      },
      {
        id: "dashboard",
        name: "Dashboard & Admin Panel",
        serviceId: "dashboard-development",
        priceIdr: 1_250_000,
        priceUsd: 79,
        unit: "one-time",
        description: "A web admin for managing your data in one place.",
        revisions: 2,
        includes: ["Login with user roles", "Up to 3 data modules", "Search, filters and Excel export", "Summary charts"],
      },
    ],
  },
  {
    id: "care",
    label: "Design, data & care",
    note: "On their own or added to a build.",
    packages: [
      {
        id: "uiux",
        name: "UI/UX Design",
        serviceId: "ui-ux-design",
        priceIdr: 75_000,
        priceUsd: 5,
        unit: "per screen",
        description: "Figma screens for web or mobile, minimum 5 screens.",
        revisions: 2,
        includes: ["High-fidelity Figma design", "Clickable prototype", "Reusable components", "Developer handover notes"],
      },
      {
        id: "data",
        name: "Data & Reporting",
        serviceId: "data-analytics",
        priceIdr: null,
        priceUsd: null,
        unit: "one-time",
        description: "Price depends on how many sources and how clean the data is.",
        revisions: 2,
        includes: ["Free review of your data first", "Cleaning and combining sources", "Reports or interactive dashboard"],
      },
      {
        id: "maintenance",
        name: "Maintenance",
        serviceId: "maintenance",
        priceIdr: 250_000,
        priceUsd: 15,
        unit: "per month",
        description: "Keep a live website or app working and up to date.",
        allowance: "4 hours / month",
        includes: ["Bug fixes and small changes", "Updates and backups", "Monthly change report"],
      },
    ],
  },
];

type PackageText = Pick<PricingPackage, "name" | "description" | "includes"> & { allowance?: string };

const groupsId: Record<string, { label: string; note: string }> = {
  websites: { label: "Website", note: "Dibuat sekali. Kodenya jadi milik Anda." },
  apps: { label: "Aplikasi & sistem", note: "Untuk pekerjaan harian tim atau pelanggan Anda." },
  care: { label: "Desain, data & perawatan", note: "Bisa dipesan sendiri atau ditambahkan ke proyek." },
};

const packagesId: Record<string, PackageText> = {
  landing: {
    name: "Landing Page",
    description: "Satu halaman fokus untuk kampanye, produk, atau acara.",
    includes: ["Hingga 6 bagian", "Tampilan HP dan desktop", "Tombol WhatsApp atau formulir kontak", "Pengaturan SEO dasar"],
  },
  "company-profile": {
    name: "Company Profile",
    description: "Website bisnis kecil yang menjelaskan apa yang Anda kerjakan.",
    includes: ["Hingga 5 halaman", "Konten bisa Anda ubah nanti", "Judul dan deskripsi SEO per halaman", "Halaman peta dan kontak"],
  },
  "online-store": {
    name: "Toko Online",
    description: "Katalog, keranjang, dan checkout untuk jualan online.",
    includes: ["Katalog produk dengan varian", "Keranjang dan checkout", "Terhubung ke payment gateway", "Admin untuk produk dan pesanan"],
  },
  "mobile-app": {
    name: "Aplikasi Mobile",
    description: "Aplikasi Flutter untuk Android, bisa ditambah iOS.",
    includes: ["Hingga 8 layar", "Firebase atau API yang sudah Anda punya", "Versi rilis Android", "Persiapan halaman Play Store"],
  },
  dashboard: {
    name: "Dashboard & Panel Admin",
    description: "Admin web untuk mengelola data Anda di satu tempat.",
    includes: ["Login dengan peran pengguna", "Hingga 3 modul data", "Pencarian, filter, dan ekspor Excel", "Grafik ringkasan"],
  },
  uiux: {
    name: "Desain UI/UX",
    description: "Desain layar Figma untuk web atau mobile, minimal 5 layar.",
    includes: ["Desain Figma yang detail", "Prototipe yang bisa diklik", "Komponen yang bisa dipakai ulang", "Catatan serah terima untuk developer"],
  },
  data: {
    name: "Data & Laporan",
    description: "Harga tergantung jumlah sumber data dan seberapa rapi datanya.",
    includes: ["Cek data Anda dulu, gratis", "Membersihkan dan menggabungkan sumber data", "Laporan atau dashboard interaktif"],
  },
  maintenance: {
    name: "Maintenance",
    description: "Menjaga website atau aplikasi yang sudah online tetap jalan dan terbarui.",
    allowance: "4 jam / bulan",
    includes: ["Perbaikan bug dan perubahan kecil", "Update dan backup", "Laporan perubahan bulanan"],
  },
};

const byLocale: Record<Locale, PricingGroup[]> = {
  en: groupsEn,
  id: groupsEn.map((group) => ({
    ...group,
    ...groupsId[group.id],
    packages: group.packages.map((item) => ({ ...item, ...packagesId[item.id] })),
  })),
};

export function getPricingGroups(locale: Locale): PricingGroup[] {
  return byLocale[locale];
}

export type Currency = "usd" | "idr";

const formatters: Record<Currency, Intl.NumberFormat> = {
  usd: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }),
  idr: new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }),
};

/** "$59" or "Rp 900.000"; null when the package is quoted per project. */
export function formatPrice(item: PricingPackage, currency: Currency): string | null {
  const value = currency === "idr" ? item.priceIdr : item.priceUsd;
  return value === null ? null : formatters[currency].format(value);
}
