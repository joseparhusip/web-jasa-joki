import type { FaqItem, ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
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

export const principles: { title: string; description: string }[] = [
  {
    title: "User-centered approach",
    description: "Screens are designed around the task your user is trying to finish, then tested with people who do that task.",
  },
  {
    title: "Scalable development",
    description: "Features are built as reusable parts, so adding the tenth page costs less than the first.",
  },
  {
    title: "Modern technology",
    description: "Maintained frameworks like Next.js and Flutter, chosen for the project, not for the trend.",
  },
  {
    title: "Clean code & architecture",
    description: "Typed, reviewed code with a folder structure another developer can follow without us.",
  },
  {
    title: "Responsive design",
    description: "Phone, tablet and desktop layouts are each designed, not one layout squeezed to fit.",
  },
  {
    title: "Quality assurance",
    description: "Every release is checked on real devices, with keyboard navigation and error states included.",
  },
];

/* Answers describe how this site and the listed services work; no pricing or timing promises. */
export const faqs: FaqItem[] = [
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
