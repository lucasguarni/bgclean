import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { CITIES } from "@/data/cities";
import { SERVICES } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-08T00:00:00.000Z");

  const homeEntry: MetadataRoute.Sitemap = [
    {
      url: siteConfig.domain,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];

  const serviceEntries: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${siteConfig.domain}/servicos/${service.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const cityEntries: MetadataRoute.Sitemap = CITIES.map((city) => ({
    url: `${siteConfig.domain}/atendimento/${city.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...homeEntry, ...serviceEntries, ...cityEntries];
}
