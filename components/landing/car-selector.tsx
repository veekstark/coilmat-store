"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight } from "lucide-react"
import brandsData from "@/lib/data/mock/brands.json"
import modelsData from "@/lib/data/mock/models.json"
import generationsData from "@/lib/data/mock/generations.json"
import type { Brand, Model, Generation } from "@/types/database"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"

const brands = brandsData as Brand[]
const models = modelsData as Model[]
const generations = generationsData as Generation[]

export function CarSelector() {
  const router = useRouter()
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null)
  const [selectedModel, setSelectedModel] = useState<string | null>(null)
  const [selectedGeneration, setSelectedGeneration] = useState<string | null>(
    null
  )

  const filteredModels = useMemo(
    () => (selectedBrand ? models.filter((m) => m.brand_id === selectedBrand) : []),
    [selectedBrand]
  )

  const filteredGenerations = useMemo(
    () =>
      selectedModel
        ? generations.filter((g) => g.model_id === selectedModel)
        : [],
    [selectedModel]
  )

  function handleBrandChange(value: string | null) {
    setSelectedBrand(value)
    setSelectedModel(null)
    setSelectedGeneration(null)
  }

  function handleModelChange(value: string | null) {
    setSelectedModel(value)
    setSelectedGeneration(null)
  }

  function handleSubmit() {
    if (!selectedBrand || !selectedModel || !selectedGeneration) return

    const brand = brands.find((b) => b.id === selectedBrand)
    const model = models.find((m) => m.id === selectedModel)
    const generation = generations.find((g) => g.id === selectedGeneration)

    if (!brand || !model || !generation) return

    const params = new URLSearchParams({
      brand: brand.slug,
      model: model.slug,
      generation: generation.slug,
    })

    router.push(`/catalog?${params.toString()}`)
  }

  const isComplete = selectedBrand && selectedModel && selectedGeneration

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 w-full max-w-2xl">
      <p className="text-sm font-medium text-white/60 uppercase tracking-widest mb-6">
        Подберите коврики для вашего автомобиля
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {/* Brand */}
        <div className="flex flex-col gap-2">
          <label className="text-xs text-white/40 font-medium">Марка</label>
          <Select value={selectedBrand} onValueChange={handleBrandChange}>
            <SelectTrigger className="w-full h-11 bg-white/5 border-white/10 text-white hover:bg-white/10 transition-colors">
              <SelectValue placeholder="Выберите" />
            </SelectTrigger>
            <SelectContent>
              {brands.map((brand) => (
                <SelectItem key={brand.id} value={brand.id}>
                  {brand.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Model */}
        <div className="flex flex-col gap-2">
          <label className="text-xs text-white/40 font-medium">Модель</label>
          <Select
            value={selectedModel}
            onValueChange={handleModelChange}
            disabled={!selectedBrand}
          >
            <SelectTrigger className="w-full h-11 bg-white/5 border-white/10 text-white hover:bg-white/10 transition-colors disabled:opacity-30">
              <SelectValue placeholder="Выберите" />
            </SelectTrigger>
            <SelectContent>
              {filteredModels.map((model) => (
                <SelectItem key={model.id} value={model.id}>
                  {model.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Generation */}
        <div className="flex flex-col gap-2">
          <label className="text-xs text-white/40 font-medium">
            Поколение
          </label>
          <Select
            value={selectedGeneration}
            onValueChange={setSelectedGeneration}
            disabled={!selectedModel}
          >
            <SelectTrigger className="w-full h-11 bg-white/5 border-white/10 text-white hover:bg-white/10 transition-colors disabled:opacity-30">
              <SelectValue placeholder="Выберите" />
            </SelectTrigger>
            <SelectContent>
              {filteredGenerations.map((gen) => (
                <SelectItem key={gen.id} value={gen.id}>
                  {gen.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button
        onClick={handleSubmit}
        disabled={!isComplete}
        size="lg"
        className="w-full h-12 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-30 transition-all duration-300 rounded-xl"
      >
        Подобрать коврики
        <ArrowRight className="ml-2 size-5" data-icon="inline-end" />
      </Button>
    </div>
  )
}
