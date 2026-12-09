import type { MetadataRoute } from "next";
import { careForKidsCaseStudyPath, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    { url: `${siteUrl}${careForKidsCaseStudyPath}` },
  ];
}
