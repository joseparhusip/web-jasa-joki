import type { FaqItem, ProcessStep } from "@/types";
import type { Locale } from "@/i18n/config";

const processStepsEn: ProcessStep[] = [
  {
    title: "Discovery & Consultation",
    description: "A call or chat about what you want to build, who it is for and what has to be true at launch.",
    deliverable: "A short written summary of goals and constraints",
  },
  {
    title: "Requirement Analysis",
    description: "We turn the conversation into a feature list, split into what launches first and what can wait.",
    deliverable: "Scope document and quotation",
  },
  {
    title: "UI/UX Design",
    description: "Wireframes first, then a clickable prototype and final screens you can review before any code.",
    deliverable: "Figma prototype and design system",
  },
  {
    title: "Development",
    description: "Built in short cycles. You get a preview link to try each finished part as it lands.",
    deliverable: "Working preview builds",
  },
  {
    title: "Testing & Quality Assurance",
    description: "Checked on phones, tablets and desktop browsers, with keyboard use and form errors tested too.",
    deliverable: "Test notes and fixed issues",
  },
  {
    title: "Deployment & Handover",
    description: "We launch on your hosting or app store account and hand over source code, access and notes.",
    deliverable: "Live product, source code and documentation",
  },
];

type Principle = { title: string; description: string };

const principlesEn: Principle[] = [
  {
    title: "User-centered approach",
    description: "Screens built around the task your users need to finish.",
  },
  {
    title: "Scalable development",
    description: "Reusable parts, so every new page costs less than the last.",
  },
  {
    title: "Modern technology",
    description: "Maintained frameworks, picked for the project, not the trend.",
  },
  {
    title: "Clean code & architecture",
    description: "Typed, reviewed code any developer can pick up after us.",
  },
  {
    title: "Responsive design",
    description: "Phone, tablet and desktop each get a designed layout.",
  },
  {
    title: "Quality assurance",
    description: "Every release checked on real devices before it ships.",
  },
];

/* Answers describe how this site and the listed services work; no pricing or timing promises. */
const faqsEn: FaqItem[] = [
  {
    question: "What happens after I send the inquiry form?",
    answer:
      "You review your answers, press Send, and they arrive in our inbox as an email. We reply to the address you entered. Nothing is stored on this website.",
  },
  {
    question: "How is the price of a project decided?",
    answer:
      "The pricing section lists what each type of project starts at. Your fixed quotation comes after the Requirement Analysis step, once the features and launch scope are written down. The budget range you choose in the form helps us suggest a scope that fits it.",
  },
  {
    question: "Can you work on an app or website we already have?",
    answer:
      "Yes. Maintenance & Optimization covers products built by other teams. We start with a codebase review so we can tell you what we found before quoting any changes.",
  },
  {
    question: "Can I hire you for design only, or development only?",
    answer:
      "Yes. UI/UX Design can be a separate engagement that ends with a Figma handover, and we can also build from designs your team already has.",
  },
  {
    question: "Who owns the source code when the project is finished?",
    answer:
      "You do. At handover you receive the source code, the accounts we set up on your behalf, and notes on how to run and deploy the project.",
  },
  {
    question: "What should I prepare before we talk?",
    answer:
      "A short description of the problem, who will use the product, and any examples you like. Existing designs, documents or spreadsheets help, but you do not need a full specification.",
  },
];

const processStepsId: ProcessStep[] = [
  {
    title: "Diskusi & Konsultasi",
    description: "Ngobrol lewat telepon atau chat tentang apa yang ingin dibuat, untuk siapa, dan apa yang harus siap saat diluncurkan.",
    deliverable: "Ringkasan tertulis tentang tujuan dan batasan",
  },
  {
    title: "Analisis Kebutuhan",
    description: "Hasil diskusi kami ubah jadi daftar fitur, dibagi antara yang diluncurkan dulu dan yang bisa menyusul.",
    deliverable: "Dokumen lingkup kerja dan penawaran harga",
  },
  {
    title: "Desain UI/UX",
    description: "Wireframe dulu, lalu prototipe yang bisa diklik dan desain akhir yang bisa Anda cek sebelum coding dimulai.",
    deliverable: "Prototipe Figma dan design system",
  },
  {
    title: "Pengembangan",
    description: "Dikerjakan dalam siklus pendek. Anda dapat link preview untuk mencoba setiap bagian yang sudah jadi.",
    deliverable: "Versi preview yang bisa dicoba",
  },
  {
    title: "Pengujian & Kontrol Kualitas",
    description: "Dicek di HP, tablet, dan browser desktop, termasuk pemakaian keyboard dan pesan error formulir.",
    deliverable: "Catatan pengujian dan masalah yang sudah diperbaiki",
  },
  {
    title: "Peluncuran & Serah Terima",
    description: "Kami luncurkan di hosting atau akun toko aplikasi Anda, lalu serahkan kode sumber, akses, dan catatannya.",
    deliverable: "Produk online, kode sumber, dan dokumentasi",
  },
];

const principlesId: Principle[] = [
  { title: "Berpusat pada pengguna", description: "Setiap layar dibuat untuk tugas yang harus diselesaikan pengguna Anda." },
  { title: "Mudah dikembangkan", description: "Komponen dipakai ulang, jadi halaman berikutnya makin hemat biaya." },
  { title: "Teknologi modern", description: "Framework yang terawat, dipilih sesuai proyek, bukan karena tren." },
  { title: "Kode & arsitektur rapi", description: "Kode yang rapi dan diperiksa, bisa dilanjutkan developer mana pun." },
  { title: "Desain responsif", description: "HP, tablet, dan desktop masing-masing punya tata letak sendiri." },
  { title: "Kontrol kualitas", description: "Setiap rilis dicek di perangkat asli sebelum diluncurkan." },
];

const faqsId: FaqItem[] = [
  {
    question: "Apa yang terjadi setelah saya mengirim formulir?",
    answer:
      "Anda cek dulu jawaban Anda, tekan Kirim, lalu pesan masuk ke inbox kami sebagai email. Kami membalas ke alamat email yang Anda isi. Tidak ada data yang disimpan di website ini.",
  },
  {
    question: "Bagaimana harga proyek ditentukan?",
    answer:
      "Bagian harga menunjukkan harga mulai untuk setiap jenis proyek. Harga tetap untuk proyek Anda keluar setelah tahap Analisis Kebutuhan, saat fitur dan lingkup peluncuran sudah ditulis. Kisaran budget yang Anda pilih di formulir membantu kami menyarankan lingkup yang pas.",
  },
  {
    question: "Bisa mengerjakan aplikasi atau website yang sudah ada?",
    answer:
      "Bisa. Layanan Maintenance & Optimasi juga mencakup produk buatan tim lain. Kami mulai dengan meninjau kodenya, lalu menyampaikan temuan kami sebelum memberi penawaran harga.",
  },
  {
    question: "Bisa pesan desain saja, atau pengembangan saja?",
    answer:
      "Bisa. Desain UI/UX bisa dipesan terpisah dan selesai dengan serah terima file Figma. Kami juga bisa membangun dari desain yang sudah dimiliki tim Anda.",
  },
  {
    question: "Siapa pemilik kode sumber setelah proyek selesai?",
    answer:
      "Anda. Saat serah terima, Anda menerima kode sumber, akun yang kami buat atas nama Anda, dan catatan cara menjalankan serta meluncurkan proyeknya.",
  },
  {
    question: "Apa yang perlu saya siapkan sebelum diskusi?",
    answer:
      "Penjelasan singkat tentang masalahnya, siapa yang akan memakai produknya, dan contoh yang Anda suka. Desain, dokumen, atau spreadsheet yang sudah ada akan membantu, tapi Anda tidak perlu spesifikasi lengkap.",
  },
];

export const getProcessSteps = (locale: Locale): ProcessStep[] => (locale === "id" ? processStepsId : processStepsEn);
export const getPrinciples = (locale: Locale): Principle[] => (locale === "id" ? principlesId : principlesEn);
export const getFaqs = (locale: Locale): FaqItem[] => (locale === "id" ? faqsId : faqsEn);
