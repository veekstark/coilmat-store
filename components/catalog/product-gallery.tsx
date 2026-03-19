"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Car } from "lucide-react"

const PLACEHOLDER_COLORS = [
  "from-zinc-800 to-zinc-900",
  "from-zinc-700 to-zinc-800",
  "from-neutral-800 to-neutral-900",
  "from-stone-800 to-stone-900",
]

interface ProductGalleryProps {
  productName: string
  images?: string[]
}

export function ProductGallery({ productName, images }: ProductGalleryProps) {
  const placeholders = PLACEHOLDER_COLORS.map((gradient, i) => ({
    id: `placeholder-${i}`,
    gradient,
  }))

  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div className="group relative aspect-square overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-zinc-800 to-zinc-900">
        <div
          className={cn(
            "flex size-full items-center justify-center bg-gradient-to-br transition-transform duration-500 group-hover:scale-105",
            placeholders[activeIndex]?.gradient || placeholders[0].gradient
          )}
        >
          <div className="flex flex-col items-center gap-3 text-muted-foreground/40">
            <Car className="size-20" strokeWidth={1} />
            <span className="text-sm text-center px-8 leading-relaxed">
              {productName}
            </span>
          </div>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2">
        {placeholders.map((placeholder, index) => (
          <button
            key={placeholder.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={cn(
              "relative aspect-square w-20 overflow-hidden rounded-lg border transition-all duration-200",
              activeIndex === index
                ? "border-primary ring-1 ring-primary/50"
                : "border-border/50 opacity-60 hover:opacity-100"
            )}
          >
            <div
              className={cn(
                "flex size-full items-center justify-center bg-gradient-to-br",
                placeholder.gradient
              )}
            >
              <Car
                className="size-6 text-muted-foreground/30"
                strokeWidth={1}
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
