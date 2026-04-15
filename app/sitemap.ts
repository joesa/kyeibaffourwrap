import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/services", "/portfolio", "/fleet", "/process", "/about", "/contact"];

  return routes.map((route) => ({
    url: `https://example.com${route}`,
    lastModified: new Date(),
  }));
}
