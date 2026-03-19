import type { Product, ProductVariant, ProductImage } from "@/types/database"
import productsData from "./mock/products.json"
import variantsData from "./mock/variants.json"

export async function getProducts(filters?: {
  generationId?: string
  brandSlug?: string
  color?: string
  kitType?: string
}): Promise<Product[]> {
  let products = productsData as Product[]
  if (filters?.generationId) {
    products = products.filter(
      (p) => p.generation_id === filters.generationId
    )
  }
  return products.filter((p) => p.is_active)
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return (productsData as Product[]).find((p) => p.slug === slug) || null
}

export async function getProductById(id: string): Promise<Product | null> {
  return (productsData as Product[]).find((p) => p.id === id) || null
}

export async function getProductVariants(
  productId: string
): Promise<ProductVariant[]> {
  return (variantsData as ProductVariant[]).filter(
    (v) => v.product_id === productId
  )
}

export async function getProductImages(
  productId: string
): Promise<ProductImage[]> {
  // Mock: return empty array, will use placeholder images
  return []
}

export async function getAllProducts(): Promise<Product[]> {
  return (productsData as Product[]).filter((p) => p.is_active)
}
