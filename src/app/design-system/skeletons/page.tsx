import type { Metadata } from "next";
import {
  AboutSkeleton,
  ContactSkeleton,
  HomeSkeleton,
  ProjectDetailSkeleton,
  ProjectsSkeleton,
  ServicesSkeleton,
} from "@/components/skeletons/PageSkeletons";

export const metadata: Metadata = {
  title: "Skeletons (internal)",
  robots: { index: false, follow: false },
};

const skeletons = [
  { id: "home", label: "Home", Component: HomeSkeleton },
  { id: "services", label: "Services", Component: ServicesSkeleton },
  { id: "projects", label: "Projects", Component: ProjectsSkeleton },
  { id: "project-detail", label: "Project detail", Component: ProjectDetailSkeleton },
  { id: "about", label: "About", Component: AboutSkeleton },
  { id: "contact", label: "Contact", Component: ContactSkeleton },
];

/* Internal preview of every route's loading.tsx, for checking them against the real pages. */
export default function SkeletonsPage() {
  return (
    <div>
      <h1 className="sr-only">Loading skeletons</h1>
      {skeletons.map(({ id, label, Component }) => (
        <section key={id} id={id} aria-label={`${label} skeleton`} className="border-b-4 border-accent">
          <p className="bg-primary px-4 py-2 font-mono text-caption text-primary-foreground">{label} skeleton</p>
          <Component />
        </section>
      ))}
    </div>
  );
}
