import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return [
    {
      url: siteUrl,
      lastModified: "2026-12-29",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/resumes/akshaya-genai-resume.pdf`,
      lastModified: "2026-12-29",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/resumes/akshaya-data-analytics-resume.pdf`,
      lastModified: "2026-12-29",
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
