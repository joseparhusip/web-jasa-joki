import { services } from "@/data/services";

/* Shared by the form (client) and /api/inquiry (server), so both enforce the same rules. */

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

export const categoryOptions = [
  ...services.map((service) => ({ value: service.id, label: service.title })),
  { value: "not-sure", label: "Not sure yet" },
];

export const budgetOptions = [
  { value: "under-2", label: "Under Rp 2 million" },
  { value: "2-5", label: "Rp 2 to 5 million" },
  { value: "5-15", label: "Rp 5 to 15 million" },
  { value: "15-50", label: "Rp 15 to 50 million" },
  { value: "over-50", label: "Over Rp 50 million" },
  { value: "unsure", label: "I need advice on budget" },
];

export const deadlineOptions = [
  { value: "under-1-month", label: "Within 1 month" },
  { value: "1-3-months", label: "1 to 3 months" },
  { value: "3-6-months", label: "3 to 6 months" },
  { value: "over-6-months", label: "More than 6 months" },
  { value: "flexible", label: "Flexible" },
];

export const fieldOrder: (keyof InquiryValues)[] = ["fullName", "email", "phone", "category", "budget", "deadline", "description"];

export const MIN_DESCRIPTION = 30;
export const MAX_LENGTH = { fullName: 100, email: 200, phone: 30, description: 5000 } as const;

const isOption = (options: { value: string }[], value: string) => options.some((option) => option.value === value);

export function validateInquiry(values: InquiryValues): InquiryErrors {
  const errors: InquiryErrors = {};
  const name = values.fullName.trim();
  if (name.length < 2) errors.fullName = "Enter your full name.";
  else if (name.length > MAX_LENGTH.fullName) errors.fullName = `Keep your name under ${MAX_LENGTH.fullName} characters.`;

  const email = values.email.trim();
  if (!email) errors.email = "Enter your email address so we can reply.";
  else if (email.length > MAX_LENGTH.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = "Enter an email address in the format name@example.com.";

  const phoneDigits = values.phone.replace(/\D/g, "");
  if (phoneDigits && (phoneDigits.length < 9 || phoneDigits.length > 15))
    errors.phone = "Enter a phone number with 9 to 15 digits, or leave it empty.";

  if (!isOption(categoryOptions, values.category)) errors.category = "Choose the type of project.";
  if (!isOption(budgetOptions, values.budget)) errors.budget = "Choose an estimated budget, or pick \"I need advice on budget\".";
  if (!isOption(deadlineOptions, values.deadline)) errors.deadline = "Choose when you need the project finished.";

  const length = values.description.trim().length;
  if (length < MIN_DESCRIPTION)
    errors.description = `Describe the project in at least ${MIN_DESCRIPTION} characters (${length} so far).`;
  else if (length > MAX_LENGTH.description)
    errors.description = `Keep the description under ${MAX_LENGTH.description} characters (${length} now).`;
  return errors;
}

export function labelOf(options: { value: string; label: string }[], value: string) {
  return options.find((option) => option.value === value)?.label ?? value;
}

/** Plain-text summary, used for the review step, the email body and the copy fallback. */
export function composeInquiryText(values: InquiryValues, studioName: string) {
  return [
    `Hello ${studioName}, I'd like to discuss a project.`,
    "",
    `Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim() || "-"}`,
    `Project type: ${labelOf(categoryOptions, values.category)}`,
    `Estimated budget: ${labelOf(budgetOptions, values.budget)}`,
    `Deadline: ${labelOf(deadlineOptions, values.deadline)}`,
    `Existing designs or references: ${values.hasDesigns ? "Yes" : "No"}`,
    "",
    "Project description:",
    values.description.trim(),
  ].join("\n");
}
