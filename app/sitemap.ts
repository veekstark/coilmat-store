import type { MetadataRoute } from "next"
import { getAllProducts } from "@/lib/data/products"
import { getBrands } from "@/lib/data/cars"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://coilmat.ru"
  const products = await getAllProducts()
  const brands = await getBrands()

  const productUrls = products.map((p) => ({
    url: `${baseUrl}/catalog/${p.slug}`,
    lastModified: new Date(p.updated_at),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }))

  const brandUrls = brands.map((b) => ({
    url: `${baseUrl}/catalog?brand=${b.slug}`,
    lastModified: new Date(b.created_at),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/catalog`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    ...productUrls,
    ...brandUrls,
  ]
}
