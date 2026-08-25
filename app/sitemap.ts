import type { MetadataRoute } from "next";
import { business, consejos, services } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["", "/servicios", "/taller", "/contacto", "/consejos"].map((path) => ({
    url: `${business.url}${path}`,
    lastModified: now,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${business.url}/servicios/${s.slug}`,
    lastModified: now,
  }));

  const consejoRoutes = consejos.map((c) => ({
    url: `${business.url}/consejos/${c.slug}`,
    lastModified: new Date(c.date),
  }));

  return [...staticRoutes, ...serviceRoutes, ...consejoRoutes];
}
