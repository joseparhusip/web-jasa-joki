import { notFound } from "next/navigation";

/* Any unknown path inside a language renders that language's not-found page with the site layout. */
export default function MissingPage() {
  notFound();
}
