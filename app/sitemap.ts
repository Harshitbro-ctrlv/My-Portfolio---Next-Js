import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/utils";
import { workItems } from "@/lib/site-content";
import { navRoutes } from "@/lib/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: absoluteUrl(),
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    /* Every top-level page, straight from the nav config, so a new route can
       never be added to the header and forgotten here. */
    ...navRoutes.map((route) => ({
      url: absoluteUrl(route.href),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...workItems.map((item) => ({
      url: absoluteUrl(`/projects/${item.slug}`),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
