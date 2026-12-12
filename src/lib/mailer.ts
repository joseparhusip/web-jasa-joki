import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";
import { fill, localeMeta, localePath, type Locale } from "@/i18n/config";
import { composeInquiryText, getInquiryOptions, labelOf, type InquiryValues } from "./inquiry";

/*
  Server-only: imported by the /api/inquiry route handler, never by client code,
  so SMTP credentials stay on the server. Values come from .env (or the hosting env settings).
*/

function smtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER?.trim();
  // Google shows app passwords in groups of four; the spaces are not part of the password.
  const pass = process.env.SMTP_PASSWORD?.replace(/\s+/g, "");
  const inbox = (process.env.CONTACT_INBOX || siteConfig.contact.email).trim();
  if (!host || !user || !pass || !inbox) return null;
  return { host, port, user, pass, inbox };
}

export const isMailerConfigured = () => smtpConfig() !== null;

function createTransporter(config: NonNullable<ReturnType<typeof smtpConfig>>) {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: { user: config.user, pass: config.pass },
  });
}

/* "forvex.joseparhusip.com" for display; the full URL is used for links. */
const siteHost = () => siteConfig.url.replace(/^https?:\/\//, "");
const siteUrl = (locale: Locale, path: string) => siteConfig.url + localePath(locale, path).replace(/^\/$/, "");
const siteLink = (href: string, label = siteHost()) =>
  `<a href="${escapeHtml(href)}" style="color:#141518;font-weight:600">${escapeHtml(label)}</a>`;

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/* Header values must not carry line breaks (header injection) or angle brackets. */
const headerSafe = (value: string) => value.replace(/[\r\n<>"]/g, " ").replace(/\s+/g, " ").trim();

/* The studio email stays in English; option labels show what the visitor actually picked on their page. */
function inquiryHtml(values: InquiryValues, locale: Locale) {
  const { categoryOptions, budgetOptions, deadlineOptions } = getInquiryOptions(locale);
  const rows: [string, string][] = [
    ["Name", values.fullName.trim()],
    ["Email", values.email.trim()],
    ["Phone", values.phone.trim() || "-"],
    ["Project type", labelOf(categoryOptions, values.category)],
    ["Estimated budget", labelOf(budgetOptions, values.budget)],
    ["Deadline", labelOf(deadlineOptions, values.deadline)],
    ["Has designs or references", values.hasDesigns ? "Yes" : "No"],
    ["Site language", localeMeta[locale].label],
  ];
  const cells = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 16px 8px 0;color:#5b5d63;white-space:nowrap;vertical-align:top">${label}</td>` +
        `<td style="padding:8px 0;color:#141518;font-weight:600">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  const description = escapeHtml(values.description.trim()).replace(/\n/g, "<br>");

  return `<!doctype html><html><body style="margin:0;background:#f4f4f1;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f1;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid #e4e4df;border-radius:10px;overflow:hidden">
<tr><td style="background:#141518;padding:20px 28px;color:#f7f7f4;font-size:18px;font-weight:700">
<span style="display:inline-block;width:10px;height:10px;background:#ff5a1f;transform:rotate(45deg);margin-right:10px"></span>${escapeHtml(siteConfig.name)} &middot; New project inquiry</td></tr>
<tr><td style="padding:24px 28px 8px;font-size:15px;color:#141518">
<p style="margin:0 0 16px">Reply to this email to answer <strong>${escapeHtml(values.fullName.trim())}</strong> directly.</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="font-size:14px">${cells}</table>
</td></tr>
<tr><td style="padding:8px 28px 28px;font-size:14px;color:#141518">
<p style="margin:16px 0 8px;color:#5b5d63">Project description</p>
<div style="background:#f4f4f1;border-radius:6px;padding:16px;line-height:1.6">${description}</div>
</td></tr>
<tr><td style="padding:16px 28px;border-top:1px solid #e4e4df;font-size:12px;color:#5b5d63">Sent from the inquiry form on ${siteLink(siteUrl(locale, "/contact"), siteHost() + localePath(locale, "/contact"))}</td></tr>
</table></td></tr></table></body></html>`;
}

/*
  Gmail only lets the authenticated account be the real sender, so the message is
  sent from SMTP_USER but shown under the client's name, with Reply-To set to the
  client: pressing Reply in Gmail answers the client, not the studio account.
*/
export async function sendInquiryEmail(values: InquiryValues, locale: Locale) {
  const config = smtpConfig();
  if (!config) throw new Error("SMTP is not configured");
  const transporter = createTransporter(config);
  const name = headerSafe(values.fullName);
  const category = labelOf(getInquiryOptions(locale).categoryOptions, values.category);
  const tag = locale === "id" ? " [ID]" : "";

  await transporter.sendMail({
    from: { name: `${name} via ${siteConfig.name}`, address: config.user },
    to: config.inbox,
    replyTo: { name, address: headerSafe(values.email) },
    subject: headerSafe(`New inquiry via ${siteHost()}${tag}: ${category} from ${name}`),
    text: composeInquiryText(values, siteConfig.name, locale),
    html: inquiryHtml(values, locale),
  });
}

/*
  Auto-reply to the client, in the language of the page they used. Anyone can type
  any address into the form, so this message must not carry text the visitor wrote
  (that would let the form send arbitrary content to strangers from the studio
  account). It only uses the first name, capped, and labels from the fixed option lists.
*/
const confirmationCopy = {
  en: {
    subject: "Thanks for contacting {name} ({host}), we received your inquiry",
    greeting: "Hi {name},",
    heading: "Thanks for reaching out, {name}.",
    intro: "Your project inquiry has reached us. Here is what you sent and what happens next.",
    thanks: "Thank you for contacting {studio}. Your project inquiry has reached us.",
    youSent: "What you sent:",
    next: "What happens next",
    steps: [
      ["We read your brief", "and reply by email with any questions we need answered to scope it properly."],
      ["You get a scope and a fixed quotation", "in writing, before any work starts."],
      ["Nothing is agreed until you say yes.", "You can ask questions or change the brief at any point before that."],
    ],
    labels: { category: "Project type", budget: "Estimated budget", deadline: "Deadline" },
    reply: "Want to add details, files or a reference site? Just reply to this email. It goes straight to",
    replyText: "If you want to add anything, reply to this email. It goes straight to {inbox}.",
    workButton: "See our recent work",
    on: "on",
    workText: "While you wait, see our recent work: {url}",
    footer: "You received this because this address was entered in the inquiry form on",
    fallbackName: "there",
  },
  id: {
    subject: "Terima kasih sudah menghubungi {name} ({host}), pesan Anda sudah kami terima",
    greeting: "Halo {name},",
    heading: "Terima kasih sudah menghubungi kami, {name}.",
    intro: "Pesan proyek Anda sudah kami terima. Berikut ringkasan yang Anda kirim dan langkah selanjutnya.",
    thanks: "Terima kasih sudah menghubungi {studio}. Pesan proyek Anda sudah kami terima.",
    youSent: "Yang Anda kirim:",
    next: "Langkah selanjutnya",
    steps: [
      ["Kami membaca pesan Anda", "lalu membalas lewat email jika ada pertanyaan untuk menentukan lingkup kerjanya."],
      ["Anda menerima lingkup kerja dan harga tetap", "secara tertulis, sebelum pekerjaan dimulai."],
      ["Belum ada kesepakatan sampai Anda setuju.", "Sebelum itu, Anda bebas bertanya atau mengubah isi permintaan."],
    ],
    labels: { category: "Jenis proyek", budget: "Perkiraan budget", deadline: "Target selesai" },
    reply: "Ingin menambah detail, file, atau contoh website? Cukup balas email ini. Balasan Anda langsung masuk ke",
    replyText: "Kalau ingin menambahkan sesuatu, balas email ini. Balasan Anda langsung masuk ke {inbox}.",
    workButton: "Lihat karya terbaru kami",
    on: "di",
    workText: "Sambil menunggu, lihat karya terbaru kami: {url}",
    footer: "Anda menerima email ini karena alamat ini diisi di formulir proyek pada",
    fallbackName: "",
  },
} as const;

export async function sendConfirmationEmail(values: InquiryValues, locale: Locale) {
  const config = smtpConfig();
  if (!config) throw new Error("SMTP is not configured");
  const c = confirmationCopy[locale];
  const firstName = headerSafe(values.fullName).split(" ")[0].slice(0, 40) || c.fallbackName;
  const { categoryOptions, budgetOptions, deadlineOptions } = getInquiryOptions(locale);
  const summary: [string, string][] = [
    [c.labels.category, labelOf(categoryOptions, values.category)],
    [c.labels.budget, labelOf(budgetOptions, values.budget)],
    [c.labels.deadline, labelOf(deadlineOptions, values.deadline)],
  ];
  const homeUrl = siteUrl(locale, "/");
  const workUrl = siteUrl(locale, "/projects");
  const contactUrl = siteUrl(locale, "/contact");

  const text = [
    fill(c.greeting, { name: firstName }).replace(" ,", ","),
    "",
    fill(c.thanks, { studio: siteConfig.name }),
    "",
    c.youSent,
    ...summary.map(([label, value]) => `- ${label}: ${value}`),
    "",
    `${c.next}:`,
    ...c.steps.map(([title, detail], i) => `${i + 1}. ${title} ${detail}`),
    "",
    fill(c.replyText, { inbox: config.inbox }),
    "",
    fill(c.workText, { url: workUrl }),
    "",
    siteConfig.name,
    siteConfig.tagline,
    homeUrl,
  ].join("\n");

  const rows = summary
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#5b5d63;white-space:nowrap">${label}</td>` +
        `<td style="padding:6px 0;color:#141518;font-weight:600">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  const steps = c.steps
    .map(
      ([title, detail], i) =>
        `<tr><td style="padding:10px 14px 10px 0;vertical-align:top;color:#ff5a1f;font-family:monospace;font-size:13px">0${i + 1}</td>` +
        `<td style="padding:10px 0;color:#141518;font-size:14px;line-height:1.55"><strong>${title}</strong> <span style="color:#5b5d63">${detail}</span></td></tr>`,
    )
    .join("");
  const heading = fill(c.heading, { name: escapeHtml(firstName) }).replace(" ,", ",").replace(/,\s*\./, ".");

  const html = `<!doctype html><html lang="${localeMeta[locale].htmlLang}"><body style="margin:0;background:#f4f4f1;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f1;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid #e4e4df;border-radius:10px;overflow:hidden">
<tr><td style="background:#141518;padding:20px 28px;color:#f7f7f4;font-size:18px;font-weight:700">
<span style="display:inline-block;width:10px;height:10px;background:#ff5a1f;transform:rotate(45deg);margin-right:10px"></span>${escapeHtml(siteConfig.name)}</td></tr>
<tr><td style="padding:28px 28px 8px;color:#141518">
<h1 style="margin:0 0 12px;font-size:22px">${heading}</h1>
<p style="margin:0;font-size:15px;line-height:1.6;color:#5b5d63">${c.intro}</p>
</td></tr>
<tr><td style="padding:16px 28px 0"><table role="presentation" cellpadding="0" cellspacing="0" style="font-size:14px;background:#f4f4f1;border-radius:6px;padding:12px 16px;width:100%">${rows}</table></td></tr>
<tr><td style="padding:20px 28px 8px">
<p style="margin:0 0 4px;font-size:13px;color:#5b5d63;font-family:monospace">${c.next}</p>
<table role="presentation" cellpadding="0" cellspacing="0">${steps}</table>
</td></tr>
<tr><td style="padding:8px 28px 28px;font-size:14px;line-height:1.6;color:#141518">
${c.reply} <a href="mailto:${escapeHtml(config.inbox)}" style="color:#141518">${escapeHtml(config.inbox)}</a>.
</td></tr>
<tr><td style="padding:0 28px 28px">
<a href="${escapeHtml(workUrl)}" style="display:inline-block;background:#141518;color:#f7f7f4;text-decoration:none;font-size:14px;font-weight:600;padding:12px 20px;border-radius:8px">${c.workButton}</a>
<span style="display:inline-block;padding:12px 0 12px 14px;font-size:13px;color:#5b5d63">${c.on} ${siteLink(homeUrl)}</span>
</td></tr>
<tr><td style="padding:16px 28px;border-top:1px solid #e4e4df;font-size:12px;color:#5b5d63"><strong style="color:#141518">${escapeHtml(siteConfig.name)}</strong> &middot; ${escapeHtml(siteConfig.tagline)} &middot; ${siteLink(homeUrl)}<br>${c.footer} ${siteLink(contactUrl, siteHost() + localePath(locale, "/contact"))}.</td></tr>
</table></td></tr></table></body></html>`;

  await createTransporter(config).sendMail({
    from: { name: siteConfig.name, address: config.user },
    to: headerSafe(values.email),
    replyTo: config.inbox,
    subject: fill(c.subject, { name: siteConfig.name, host: siteHost() }),
    text,
    html,
    headers: { "Auto-Submitted": "auto-replied" },
  });
}
