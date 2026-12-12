import { getServices } from "@/data/services";
import { fill, type Locale } from "@/i18n/config";

/*
  Shared by the form (client) and /api/inquiry (server), so both enforce the same rules.
  Option values are the same in every language; only the labels change. The English
  site quotes budgets in US dollars and the Indonesian site in Rupiah, like the prices.
*/

export type InquiryValues = {
  fullName: string;
  email: string;
  phone: string;
  category: string;
  budget: string;
  deadline: string;
  description: string;
  hasDesigns: boolean;
};

export type InquiryErrors = Partial<Record<keyof InquiryValues, string>>;

type Option = { value: string; label: string };

const copy = {
  en: {
    notSure: "Not sure yet",
    budget: [
      { value: "under-2", label: "Under $150" },
      { value: "2-5", label: "$150 to $350" },
      { value: "5-15", label: "$350 to $1,000" },
      { value: "15-50", label: "$1,000 to $3,000" },
      { value: "over-50", label: "Over $3,000" },
      { value: "unsure", label: "I need advice on budget" },
    ],
    deadline: [
      { value: "under-1-month", label: "Within 1 month" },
      { value: "1-3-months", label: "1 to 3 months" },
      { value: "3-6-months", label: "3 to 6 months" },
      { value: "over-6-months", label: "More than 6 months" },
      { value: "flexible", label: "Flexible" },
    ],
    errors: {
      nameShort: "Enter your full name.",
      nameLong: "Keep your name under {max} characters.",
      emailEmpty: "Enter your email address so we can reply.",
      emailInvalid: "Enter an email address in the format name@example.com.",
      phone: "Enter a phone number with 9 to 15 digits, or leave it empty.",
      category: "Choose the type of project.",
      budget: 'Choose an estimated budget, or pick "I need advice on budget".',
      deadline: "Choose when you need the project finished.",
      descriptionShort: "Describe the project in at least {min} characters ({length} so far).",
      descriptionLong: "Keep the description under {max} characters ({length} now).",
    },
    text: {
      greeting: "Hello {studio}, I'd like to discuss a project.",
      name: "Name",
      email: "Email",
      phone: "Phone",
      category: "Project type",
      budget: "Estimated budget",
      deadline: "Deadline",
      hasDesigns: "Existing designs or references",
      yes: "Yes",
      no: "No",
      description: "Project description:",
    },
  },
  id: {
    notSure: "Belum yakin",
    budget: [
      { value: "under-2", label: "Di bawah Rp 2 juta" },
      { value: "2-5", label: "Rp 2 sampai 5 juta" },
      { value: "5-15", label: "Rp 5 sampai 15 juta" },
      { value: "15-50", label: "Rp 15 sampai 50 juta" },
      { value: "over-50", label: "Di atas Rp 50 juta" },
      { value: "unsure", label: "Saya butuh saran soal budget" },
    ],
    deadline: [
      { value: "under-1-month", label: "Dalam 1 bulan" },
      { value: "1-3-months", label: "1 sampai 3 bulan" },
      { value: "3-6-months", label: "3 sampai 6 bulan" },
      { value: "over-6-months", label: "Lebih dari 6 bulan" },
      { value: "flexible", label: "Fleksibel" },
    ],
    errors: {
      nameShort: "Isi nama lengkap Anda.",
      nameLong: "Nama maksimal {max} karakter.",
      emailEmpty: "Isi alamat email supaya kami bisa membalas.",
      emailInvalid: "Isi email dengan format nama@contoh.com.",
      phone: "Isi nomor HP 9 sampai 15 digit, atau kosongkan.",
      category: "Pilih jenis proyek.",
      budget: 'Pilih perkiraan budget, atau pilih "Saya butuh saran soal budget".',
      deadline: "Pilih kapan proyek harus selesai.",
      descriptionShort: "Jelaskan proyek minimal {min} karakter (sekarang {length}).",
      descriptionLong: "Deskripsi maksimal {max} karakter (sekarang {length}).",
    },
    text: {
      greeting: "Halo {studio}, saya ingin mendiskusikan sebuah proyek.",
      name: "Nama",
      email: "Email",
      phone: "Nomor HP",
      category: "Jenis proyek",
      budget: "Perkiraan budget",
      deadline: "Target selesai",
      hasDesigns: "Sudah ada desain atau referensi",
      yes: "Ya",
      no: "Tidak",
      description: "Deskripsi proyek:",
    },
  },
} satisfies Record<Locale, unknown>;

export function getInquiryOptions(locale: Locale): {
  categoryOptions: Option[];
  budgetOptions: Option[];
  deadlineOptions: Option[];
} {
  return {
    categoryOptions: [
      ...getServices(locale).map((service) => ({ value: service.id, label: service.title })),
      { value: "not-sure", label: copy[locale].notSure },
    ],
    budgetOptions: copy[locale].budget,
    deadlineOptions: copy[locale].deadline,
  };
}

export const fieldOrder: (keyof InquiryValues)[] = ["fullName", "email", "phone", "category", "budget", "deadline", "description"];

export const MIN_DESCRIPTION = 30;
export const MAX_LENGTH = { fullName: 100, email: 200, phone: 30, description: 5000 } as const;

const isOption = (options: Option[], value: string) => options.some((option) => option.value === value);

export function validateInquiry(values: InquiryValues, locale: Locale = "en"): InquiryErrors {
  const errors: InquiryErrors = {};
  const m = copy[locale].errors;
  const { categoryOptions, budgetOptions, deadlineOptions } = getInquiryOptions(locale);

  const name = values.fullName.trim();
  if (name.length < 2) errors.fullName = m.nameShort;
  else if (name.length > MAX_LENGTH.fullName) errors.fullName = fill(m.nameLong, { max: MAX_LENGTH.fullName });

  const email = values.email.trim();
  if (!email) errors.email = m.emailEmpty;
  else if (email.length > MAX_LENGTH.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = m.emailInvalid;

  const phoneDigits = values.phone.replace(/\D/g, "");
  if (phoneDigits && (phoneDigits.length < 9 || phoneDigits.length > 15)) errors.phone = m.phone;

  if (!isOption(categoryOptions, values.category)) errors.category = m.category;
  if (!isOption(budgetOptions, values.budget)) errors.budget = m.budget;
  if (!isOption(deadlineOptions, values.deadline)) errors.deadline = m.deadline;

  const length = values.description.trim().length;
  if (length < MIN_DESCRIPTION) errors.description = fill(m.descriptionShort, { min: MIN_DESCRIPTION, length });
  else if (length > MAX_LENGTH.description)
    errors.description = fill(m.descriptionLong, { max: MAX_LENGTH.description, length });

  return errors;
}

export function labelOf(options: Option[], value: string) {
  return options.find((option) => option.value === value)?.label ?? value;
}

/** Plain-text summary in the visitor's language, used for the review step, the email body and the copy fallback. */
export function composeInquiryText(values: InquiryValues, studioName: string, locale: Locale = "en") {
  const t = copy[locale].text;
  const { categoryOptions, budgetOptions, deadlineOptions } = getInquiryOptions(locale);
  return [
    fill(t.greeting, { studio: studioName }),
    "",
    `${t.name}: ${values.fullName.trim()}`,
    `${t.email}: ${values.email.trim()}`,
    `${t.phone}: ${values.phone.trim() || "-"}`,
    `${t.category}: ${labelOf(categoryOptions, values.category)}`,
    `${t.budget}: ${labelOf(budgetOptions, values.budget)}`,
    `${t.deadline}: ${labelOf(deadlineOptions, values.deadline)}`,
    `${t.hasDesigns}: ${values.hasDesigns ? t.yes : t.no}`,
    "",
    t.description,
    values.description.trim(),
  ].join("\n");
}
