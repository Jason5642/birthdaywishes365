import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://birthdaywishes365.com";
  const updatedToday = new Date("2026-12-21");
  const initialDate = new Date("2026-12-18");

  return [
    {
      url: `${baseUrl}/`,
      lastModified: updatedToday,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/birthday-prayer`,
      lastModified: updatedToday,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/surprise`,
      lastModified: initialDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: updatedToday,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: initialDate,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: initialDate,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];
}
