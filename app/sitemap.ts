import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/utils";
import { workItems } from "@/lib/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: absoluteUrl(),
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...workItems.map((item) => ({
      url: absoluteUrl(`/projects/${item.slug}`),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
