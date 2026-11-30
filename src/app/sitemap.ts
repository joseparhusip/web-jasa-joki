import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/projects", "/about", "/contact"].map((path) => ({
    url: `${siteConfig.url}${path}`,
  }));
  const projectPages = projects.map((project) => ({ url: `${siteConfig.url}/projects/${project.slug}` }));
  return [...pages, ...projectPages];
}
