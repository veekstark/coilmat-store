import type { Brand, Model, Generation } from "@/types/database"
import brandsData from "./mock/brands.json"
import modelsData from "./mock/models.json"
import generationsData from "./mock/generations.json"

export async function getBrands(): Promise<Brand[]> {
  // TODO: Replace with Supabase query
  return brandsData as Brand[]
}

export async function getBrandBySlug(slug: string): Promise<Brand | null> {
  const brands = await getBrands()
  return brands.find((b) => b.slug === slug) || null
}

export async function getModelsByBrand(brandId: string): Promise<Model[]> {
  return (modelsData as Model[]).filter((m) => m.brand_id === brandId)
}

export async function getModelBySlug(slug: string): Promise<Model | null> {
  return (modelsData as Model[]).find((m) => m.slug === slug) || null
}

export async function getGenerationsByModel(
  modelId: string
): Promise<Generation[]> {
  return (generationsData as Generation[]).filter(
    (g) => g.model_id === modelId
  )
}

export async function getGenerationBySlug(
  slug: string
): Promise<Generation | null> {
  return (generationsData as Generation[]).find((g) => g.slug === slug) || null
}

export async function getGenerationById(
  id: string
): Promise<Generation | null> {
  return (generationsData as Generation[]).find((g) => g.id === id) || null
}

export async function getBrandById(id: string): Promise<Brand | null> {
  return (brandsData as Brand[]).find((b) => b.id === id) || null
}

export async function getModelById(id: string): Promise<Model | null> {
  return (modelsData as Model[]).find((m) => m.id === id) || null
}

export async function getAllModels(): Promise<Model[]> {
  return modelsData as Model[]
}

export async function getAllGenerations(): Promise<Generation[]> {
  return generationsData as Generation[]
}
