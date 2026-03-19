import type { Metadata } from "next"
import { Suspense } from "react"
import { getAllProducts, getProductVariants } from "@/lib/data/products"
import {
  getBrands,
  getAllModels,
  getAllGenerations,
  getGenerationById,
  getModelById,
  getBrandById,
  getBrandBySlug,
  getModelBySlug,
  getGenerationBySlug,
  getModelsByBrand,
  getGenerationsByModel,
} from "@/lib/data/cars"
import { SITE_NAME } from "@/lib/constants"
import { ProductCard } from "@/components/catalog/product-card"
import { CatalogFilters } from "@/components/catalog/catalog-filters"
import { Search } from "lucide-react"

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams
  const brandSlug = typeof params.brand === "string" ? params.brand : undefined
  const modelSlug = typeof params.model === "string" ? params.model : undefined

  let title = `Каталог автоковриков`
  if (brandSlug) {
    const brand = await getBrandBySlug(brandSlug)
    if (brand) {
      title = `Коврики для ${brand.name}`
      if (modelSlug) {
        const model = await getModelBySlug(modelSlug)
        if (model) {
          title = `Коврики для ${brand.name} ${model.name}`
        }
      }
    }
  }

  return {
    title: `${title} | ${SITE_NAME}`,
    description: `${title} CoilMat из переплетённых ПВХ-нитей. Премиальное качество, точная подгонка, доставка по всей России.`,
  }
}

export default async function CatalogPage({ searchParams }: Props) {
  const params = await searchParams

  const brandSlug = typeof params.brand === "string" ? params.brand : undefined
  const modelSlug = typeof params.model === "string" ? params.model : undefined
  const generationSlug = typeof params.generation === "string" ? params.generation : undefined
  const colorFilter = typeof params.color === "string" ? params.color : undefined
  const kitTypeFilter = typeof params.kit_type === "string" ? params.kit_type : undefined

  const [products, brands, allModels, allGenerations] = await Promise.all([
    getAllProducts(),
    getBrands(),
    getAllModels(),
    getAllGenerations(),
  ])

  // Filter products based on search params
  let filteredProducts = products

  if (brandSlug) {
    const brand = brands.find((b) => b.slug === brandSlug)
    if (brand) {
      const brandModels = allModels.filter((m) => m.brand_id === brand.id)
      const brandModelIds = brandModels.map((m) => m.id)

      let validGenerationIds: string[]

      if (modelSlug) {
        const model = brandModels.find((m) => m.slug === modelSlug)
        if (model) {
          const modelGenerations = allGenerations.filter(
            (g) => g.model_id === model.id
          )
          if (generationSlug) {
            const gen = modelGenerations.find((g) => g.slug === generationSlug)
            validGenerationIds = gen ? [gen.id] : []
          } else {
            validGenerationIds = modelGenerations.map((g) => g.id)
          }
        } else {
          validGenerationIds = []
        }
      } else {
        const brandGenerations = allGenerations.filter((g) =>
          brandModelIds.includes(g.model_id)
        )
        validGenerationIds = brandGenerations.map((g) => g.id)
      }

      filteredProducts = filteredProducts.filter((p) =>
        validGenerationIds.includes(p.generation_id)
      )
    }
  }

  // For color/kit_type filters, check if any variant matches
  if (colorFilter || kitTypeFilter) {
    const productsWithVariants = await Promise.all(
      filteredProducts.map(async (p) => {
        const variants = await getProductVariants(p.id)
        const hasMatch = variants.some(
          (v) =>
            (!colorFilter || v.color === colorFilter) &&
            (!kitTypeFilter || v.kit_type === kitTypeFilter)
        )
        return hasMatch ? p : null
      })
    )
    filteredProducts = productsWithVariants.filter(Boolean) as typeof products
  }

  // Build lookup maps for brand/model/generation names
  const generationMap = new Map(allGenerations.map((g) => [g.id, g]))
  const modelMap = new Map(allModels.map((m) => [m.id, m]))
  const brandMap = new Map(brands.map((b) => [b.id, b]))

  function resolveNames(generationId: string) {
    const gen = generationMap.get(generationId)
    const model = gen ? modelMap.get(gen.model_id) : null
    const brand = model ? brandMap.get(model.brand_id) : null
    return {
      brandName: brand?.name || "",
      modelName: model?.name || "",
      generationName: gen?.name || "",
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Каталог</h1>
        <p className="mt-2 text-muted-foreground">
          Автоковрики CoilMat для {filteredProducts.length}{" "}
          {pluralize(filteredProducts.length, "модели", "моделей", "моделей")} автомобилей
        </p>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Filters sidebar */}
        <aside className="w-full shrink-0 lg:w-64">
          <div className="sticky top-20 rounded-2xl border border-border/50 bg-card/50 p-5">
            <Suspense fallback={null}>
              <CatalogFilters
                brands={brands}
                models={allModels}
                generations={allGenerations}
              />
            </Suspense>
          </div>
        </aside>

        {/* Product grid */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => {
                const { brandName, modelName, generationName } = resolveNames(
                  product.generation_id
                )
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    brandName={brandName}
                    modelName={modelName}
                    generationName={generationName}
                  />
                )
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <Search className="size-16 text-muted-foreground/30 mb-4" />
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Ничего не найдено
              </h2>
              <p className="text-muted-foreground max-w-md">
                Попробуйте изменить параметры фильтрации или сбросить все фильтры
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function pluralize(n: number, one: string, few: string, many: string): string {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod100 >= 11 && mod100 <= 19) return many
  if (mod10 === 1) return one
  if (mod10 >= 2 && mod10 <= 4) return few
  return many
}
