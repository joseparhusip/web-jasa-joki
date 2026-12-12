import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getI18n } from "@/i18n/server";
import { localizedAlternates } from "@/i18n/metadata";
import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { TechStack } from "@/components/sections/TechStack";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { Pricing } from "@/components/sections/Pricing";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBanner } from "@/components/sections/CtaBanner";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    title: { absolute: `${siteConfig.name} | ${t.site.homeTitle}` },
    alternates: localizedAlternates(locale, "/"),
  };
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <FeaturedProjects />
      <ProcessTimeline />
      <WhyChooseUs />
      <Pricing />
      <TechStack />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
