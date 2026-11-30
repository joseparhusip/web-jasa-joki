import { cn } from "@/lib/utils";
import { Container, Skeleton, SkeletonPage, SkeletonText } from "@/components/ui";
import {
  SkeletonButton,
  SkeletonField,
  SkeletonHeadingLines,
  SkeletonProjectCard,
  SkeletonSectionHeading,
} from "./parts";

/* Each skeleton copies the container, grid and spacing classes of its page, so nothing jumps when content arrives. */

export function HomeSkeleton() {
  return (
    <SkeletonPage label="Loading home page">
      <Container className="grid items-center gap-14 pt-10 pb-section-sm sm:pt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pt-16 lg:pb-section">
        <div className="flex flex-col gap-7">
          <SkeletonText lines={1} size="caption" className="w-56" />
          <SkeletonHeadingLines
            lines={4}
            className="text-[clamp(2.375rem,1.7rem+2.9vw,4rem)] leading-[1.04]"
            widths={["w-11/12", "w-full", "w-full", "w-1/2"]}
          />
          <SkeletonText lines={3} size="lead" className="max-w-lg" />
          <div className="flex flex-col gap-3 sm:flex-row">
            <SkeletonButton size="lg" className="w-full sm:w-48" />
            <SkeletonButton size="lg" className="w-full sm:w-52" />
          </div>
          <div className="flex min-h-11 items-center border-t border-border pt-5 sm:w-56">
            <SkeletonText lines={1} size="small" className="w-48" />
          </div>
        </div>
        <div>
          <div className="relative aspect-[10/8.6] w-full">
            {[
              "top-0 left-0 w-[74%]",
              "top-[24%] left-[13%] w-[74%]",
            ].map((position) => (
              <div key={position} className={cn("absolute overflow-hidden rounded-md border border-border bg-background", position)}>
                <div className="flex h-7 items-center gap-2 border-b border-border bg-surface px-3">
                  <Skeleton className="size-2.5 rotate-45" />
                  <Skeleton className="h-2.5 w-40" />
                </div>
                <Skeleton className="aspect-video w-full rounded-none" />
              </div>
            ))}
            <Skeleton className="absolute right-0 bottom-0 aspect-[266/574] w-[25%] rounded-[16%/7.4%]" />
          </div>
          <SkeletonText lines={1} size="caption" className="mt-5 w-4/5" />
        </div>
      </Container>
      <div className="bg-surface py-section">
        <Container className="flex flex-col gap-12">
          <SkeletonSectionHeading index />
          <div className="grid gap-6 md:grid-cols-2">
            {[0, 1].map((i) => (
              <div key={i} className="flex flex-col gap-5 rounded-md border border-border bg-background p-6 sm:p-8">
                <Skeleton className="size-12 rounded-md" />
                <SkeletonHeadingLines lines={1} className="text-h2" widths={["w-2/3"]} />
                <SkeletonText lines={3} size="lead" />
                <span className="mt-1 flex flex-wrap gap-2">
                  {["w-36", "w-24", "w-32", "w-36"].map((w, j) => (
                    <Skeleton key={j} className={cn("h-[1.6rem] rounded-sm", w)} />
                  ))}
                </span>
                <SkeletonText lines={1} size="small" className="mt-4 w-28" />
              </div>
            ))}
          </div>
        </Container>
      </div>
    </SkeletonPage>
  );
}

export function ServicesSkeleton() {
  return (
    <SkeletonPage label="Loading services">
      <Container className="pt-12 pb-section-sm sm:pt-16 lg:pt-20">
        <SkeletonSectionHeading page descriptionLines={3} />
      </Container>
      <Container className="grid gap-12 pb-section lg:grid-cols-[14rem_1fr] lg:gap-16">
        <div className="min-w-0">
          <SkeletonText lines={1} size="caption" className="mb-3 w-24" />
          <div className="flex gap-2 overflow-hidden lg:flex-col lg:gap-0">
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-11 w-40 shrink-0 rounded-sm lg:w-full lg:rounded-none" />
            ))}
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-section-sm">
          {[0, 1].map((i) => (
            <div key={i} className="flex flex-col gap-10 border-t border-border pt-12">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex w-full max-w-2xl flex-col gap-4">
                  <SkeletonText lines={1} size="caption" className="w-14" />
                  <SkeletonHeadingLines lines={1} className="text-h2" widths={["w-3/4"]} />
                  <SkeletonText lines={3} size="lead" />
                </div>
                <SkeletonButton className="w-48" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {Array.from({ length: 4 }, (_, j) => (
                  <div key={j} className="flex flex-col gap-2 rounded-md bg-surface p-5 sm:p-6">
                    <SkeletonText lines={1} size="lead" className="w-1/2" />
                    <SkeletonText lines={2} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </SkeletonPage>
  );
}

export function ProjectsSkeleton() {
  return (
    <SkeletonPage label="Loading projects">
      <Container className="flex flex-col gap-12 pt-12 pb-section sm:pt-16 lg:pt-20">
        <SkeletonSectionHeading page descriptionLines={2} />
        <div className="flex flex-col gap-10">
          <div className="-mx-gutter flex gap-2 overflow-hidden px-gutter sm:mx-0 sm:flex-wrap sm:px-0">
            {["w-32", "w-28", "w-48", "w-32", "w-36"].map((w, i) => (
              <Skeleton key={i} className={cn("h-11 shrink-0 rounded-md", w)} />
            ))}
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <SkeletonProjectCard key={i} />
            ))}
          </div>
        </div>
      </Container>
    </SkeletonPage>
  );
}

export function ProjectDetailSkeleton() {
  return (
    <SkeletonPage label="Loading project">
      <Container className="flex flex-col gap-10 pt-8 pb-section sm:pt-12">
        <div className="flex h-11 items-center">
          <SkeletonText lines={1} size="small" className="w-24" />
        </div>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div className="flex flex-col gap-5">
            <div className="flex gap-2">
              <Skeleton className="h-[1.6rem] w-24 rounded-sm" />
              <Skeleton className="h-[1.6rem] w-28 rounded-sm" />
            </div>
            <SkeletonHeadingLines lines={1} className="text-h1" widths={["w-3/4"]} />
            <SkeletonText lines={2} size="lead" />
            <div className="flex flex-col gap-3 sm:flex-row">
              <SkeletonButton className="w-full sm:w-48" />
              <SkeletonButton className="w-full sm:w-48" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            {[0, 1].map((i) => (
              <div key={i} className="flex flex-col gap-1">
                <SkeletonText lines={1} size="small" className="w-16" />
                <SkeletonText lines={1} className="w-28" />
              </div>
            ))}
            <div className="col-span-2 flex flex-col gap-2">
              <SkeletonText lines={1} size="small" className="w-28" />
              <div className="flex flex-wrap gap-1.5">
                {["w-16", "w-14", "w-10", "w-14", "w-24", "w-14", "w-20", "w-16"].map((w, i) => (
                  <Skeleton key={i} className={cn("h-[1.6rem] rounded-sm", w)} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <Skeleton className="aspect-video w-full rounded-lg" />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="flex flex-col gap-4">
            <SkeletonHeadingLines lines={1} className="text-h3" widths={["w-32"]} />
            <SkeletonText lines={6} size="lead" />
          </div>
          <div className="flex flex-col gap-5">
            <SkeletonHeadingLines lines={1} className="text-h3" widths={["w-40"]} />
            <div className="flex flex-col gap-4">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="flex gap-3">
                  <Skeleton className="mt-1.5 size-4 shrink-0" />
                  <SkeletonText lines={2} className="w-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6 border-t border-border pt-10">
          <SkeletonHeadingLines lines={1} className="text-h3" widths={["w-28"]} />
          <div className="grid gap-x-6 gap-y-8 md:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col gap-3">
                <Skeleton className="aspect-video w-full rounded-md" />
                <SkeletonText lines={1} size="small" className="w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </SkeletonPage>
  );
}

export function AboutSkeleton() {
  return (
    <SkeletonPage label="Loading about page">
      <Container className="grid gap-12 pt-12 pb-section sm:pt-16 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:pt-20">
        <SkeletonSectionHeading page titleLines={2} descriptionLines={3} />
        <div className="flex flex-col gap-2 rounded-lg bg-surface p-8">
          <SkeletonHeadingLines lines={3} className="text-h3 leading-snug" widths={["w-full", "w-full", "w-2/3"]} />
        </div>
      </Container>
      <div className="on-dark bg-primary py-section">
        <Container className="grid gap-12 md:grid-cols-2 md:gap-16">
          {[0, 1].map((i) => (
            <div key={i} className="flex flex-col gap-4">
              <SkeletonText lines={1} size="caption" className="w-16" />
              <SkeletonHeadingLines lines={2} className="text-h2" />
            </div>
          ))}
        </Container>
      </div>
    </SkeletonPage>
  );
}

export function ContactSkeleton() {
  return (
    <SkeletonPage label="Loading contact page">
      <Container className="grid gap-14 pt-12 pb-section sm:pt-16 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:pt-20">
        <div className="flex flex-col gap-10">
          <SkeletonSectionHeading page titleLines={2} descriptionLines={3} />
          <div className="flex flex-col divide-y divide-border border-y border-border">
            <div className="flex items-start gap-4 py-5">
              <Skeleton className="mt-0.5 size-5 shrink-0" />
              <div className="flex w-full flex-col gap-0.5">
                <SkeletonText lines={1} size="small" className="w-12" />
                <Skeleton className="h-11 w-56 rounded-sm" />
              </div>
            </div>
            <div className="flex flex-col gap-2 py-5">
              <SkeletonText lines={1} size="small" className="w-24" />
              <div className="flex gap-2">
                {[0, 1, 2].map((i) => (
                  <Skeleton key={i} className="size-11 rounded-md" />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-8 rounded-lg border border-border p-6 sm:p-10">
          <SkeletonHeadingLines lines={1} className="text-h2" widths={["w-1/2"]} />
          <SkeletonText lines={2} size="small" />
          <div className="grid gap-6 sm:grid-cols-2">
            {/* Same order as the form: name, email (hint), phone (hint), category, budget, deadline. */}
            {[false, true, true, false, false, false].map((hint, i) => (
              <SkeletonField key={i} hint={hint} />
            ))}
            <SkeletonField tall hint className="sm:col-span-2" />
          </div>
          <div className="flex items-start gap-3 py-2">
            <Skeleton className="mt-0.5 size-5 shrink-0 rounded-[4px]" />
            <SkeletonText lines={2} className="w-full max-w-md" />
          </div>
          <SkeletonButton size="lg" className="w-full sm:w-56" />
        </div>
      </Container>
      <div className="bg-surface py-section">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <SkeletonSectionHeading titleLines={2} descriptionLines={2} />
          <div className="divide-y divide-border border-y border-border">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="flex min-h-14 items-center justify-between gap-6 py-4">
                <SkeletonText lines={1} size="lead" className={i % 2 ? "w-3/5" : "w-2/3"} />
                <Skeleton className="size-8 shrink-0 rounded-sm" />
              </div>
            ))}
          </div>
        </Container>
      </div>
    </SkeletonPage>
  );
}
