import type { MetadataRoute } from "next";
import regions from "../../data/regions.json";
import shops from "../../data/shops.json";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sunny-star.co.kr";
  const lastModified = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];

  const regionPages: MetadataRoute.Sitemap = regions.map((r) => ({
    url: `${baseUrl}/${r.sido}/${r.sigungu}/`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const shopPages: MetadataRoute.Sitemap = shops.map((s) => ({
    url: `${baseUrl}/shop/${s.slug}/`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticPages, ...regionPages, ...shopPages];
}