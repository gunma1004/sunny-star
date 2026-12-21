import type { MetadataRoute } from "next";
import regions from "../../data/regions.json";
import shops from "../../data/shops.json";
import guides from "../../data/guides.json";

export const dynamic = "force-static";

const BASE_URL = "https://sunny-star.co.kr";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/guide/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  const regionPages: MetadataRoute.Sitemap = regions.map((r) => ({
    url: `${BASE_URL}/${r.sido}/${r.sigungu}/`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const shopPages: MetadataRoute.Sitemap = shops.map((s) => ({
    url: `${BASE_URL}/shop/${s.slug}/`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const guidePages: MetadataRoute.Sitemap = guides.map((g) => ({
    url: `${BASE_URL}/guide/${g.slug}/`,
    lastModified: new Date(g.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...regionPages, ...shopPages, ...guidePages];
}