"use client"

import { useSearchParams, useRouter, usePathname } from "next/navigation"
import { useCallback, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { MAT_COLORS, KIT_TYPES } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { X, SlidersHorizontal } from "lucide-react"
import type { Brand, Model, Generation } from "@/types/database"

interface CatalogFiltersProps {
  brands: Brand[]
  models: Model[]
  generations: Generation[]
}

export function CatalogFilters({
  brands,
  models,
  generations,
}: CatalogFiltersProps) {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const currentBrand = searchParams.get("brand") || ""
  const currentModel = searchParams.get("model") || ""
  const currentGeneration = searchParams.get("generation") || ""
  const currentColor = searchParams.get("color") || ""
  const currentKitType = searchParams.get("kit_type") || ""

  const setParam = useCallback(
    (key: string, value: string, clearKeys?: string[]) => {
      const params = new URLSearchParams(searchParams.toString())
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
      if (clearKeys) {
        clearKeys.forEach((k) => params.delete(k))
      }
      router.push(`${pathname}?${params.toString()}`)
    },
    [searchParams, router, pathname]
  )

  const filteredModels = useMemo(() => {
    if (!currentBrand) return []
    const brand = brands.find((b) => b.slug === currentBrand)
    if (!brand) return []
    return models.filter((m) => m.brand_id === brand.id)
  }, [currentBrand, brands, models])

  const filteredGenerations = useMemo(() => {
    if (!currentModel) return []
    const model = filteredModels.find((m) => m.slug === currentModel)
    if (!model) return []
    return generations.filter((g) => g.model_id === model.id)
  }, [currentModel, filteredModels, generations])

  const hasFilters =
    currentBrand || currentModel || currentGeneration || currentColor || currentKitType

  const resetFilters = () => {
    router.push(pathname)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
        <SlidersHorizontal className="size-4" />
        <span>Фильтры</span>
        {hasFilters && (
          <Button
            variant="ghost"
            size="xs"
            onClick={resetFilters}
            className="ml-auto text-muted-foreground hover:text-destructive"
          >
            <X className="size-3" />
            Сбросить
          </Button>
        )}
      </div>

      {/* Brand */}
      <div className="space-y-2">
        <label className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
          Марка
        </label>
        <select
          value={currentBrand}
          onChange={(e) => setParam("brand", e.target.value, ["model", "generation"])}
          className="w-full h-9 rounded-lg border border-input bg-transparent px-3 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/50 dark:bg-input/30"
        >
          <option value="">Все марки</option>
          {brands.map((brand) => (
            <option key={brand.id} value={brand.slug}>
              {brand.name}
            </option>
          ))}
        </select>
      </div>

      {/* Model */}
      <div className="space-y-2">
        <label className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
          Модель
        </label>
        <select
          value={currentModel}
          onChange={(e) => setParam("model", e.target.value, ["generation"])}
          disabled={!currentBrand}
          className="w-full h-9 rounded-lg border border-input bg-transparent px-3 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/50 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-input/30"
        >
          <option value="">Все модели</option>
          {filteredModels.map((model) => (
            <option key={model.id} value={model.slug}>
              {model.name}
            </option>
          ))}
        </select>
      </div>

      {/* Generation */}
      <div className="space-y-2">
        <label className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
          Поколение
        </label>
        <select
          value={currentGeneration}
          onChange={(e) => setParam("generation", e.target.value)}
          disabled={!currentModel}
          className="w-full h-9 rounded-lg border border-input bg-transparent px-3 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/50 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-input/30"
        >
          <option value="">Все поколения</option>
          {filteredGenerations.map((gen) => (
            <option key={gen.id} value={gen.slug}>
              {gen.name}
            </option>
          ))}
        </select>
      </div>

      {/* Color */}
      <div className="space-y-3">
        <label className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
          Цвет
        </label>
        <div className="flex flex-wrap gap-2">
          {MAT_COLORS.map((color) => (
            <button
              key={color.id}
              type="button"
              onClick={() =>
                setParam("color", currentColor === color.id ? "" : color.id)
              }
              title={color.name}
              className={cn(
                "size-8 rounded-full border-2 transition-all duration-200",
                currentColor === color.id
                  ? "border-primary scale-110 ring-2 ring-primary/30"
                  : "border-transparent hover:border-muted-foreground/50 hover:scale-105"
              )}
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>
      </div>

      {/* Kit type */}
      <div className="space-y-3">
        <label className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
          Комплект
        </label>
        <div className="flex flex-wrap gap-2">
          {(Object.entries(KIT_TYPES) as [string, string][]).map(
            ([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() =>
                  setParam("kit_type", currentKitType === key ? "" : key)
                }
                className={cn(
                  "rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200",
                  currentKitType === key
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                )}
              >
                {label}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  )
}
