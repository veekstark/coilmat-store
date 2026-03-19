"use client"

import Link from "next/link"
import type { Product } from "@/types/database"
import { formatPrice } from "@/lib/utils"
import { Car, Package } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface ProductCardProps {
  product: Product
  brandName: string
  modelName: string
  generationName: string
}

export function ProductCard({
  product,
  brandName,
  modelName,
  generationName,
}: ProductCardProps) {
  return (
    <Link
      href={`/catalog/${product.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/50 bg-card transition-all duration-300 hover:scale-[1.02] hover:border-primary/40 hover:shadow-[0_0_30px_rgba(200,170,80,0.1)]"
    >
      {/* Image placeholder */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-900">
        <div className="flex size-full items-center justify-center transition-transform duration-500 group-hover:scale-105">
          <Car
            className="size-16 text-muted-foreground/25"
            strokeWidth={1}
          />
        </div>
        {/* Badge */}
        <div className="absolute top-3 left-3">
          <Badge
            variant="secondary"
            className="bg-emerald-600/90 text-white border-0 text-[11px] backdrop-blur-sm"
          >
            <Package className="size-3 mr-0.5" />
            В наличии
          </Badge>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="text-xs text-muted-foreground">
          {brandName} / {modelName} / {generationName}
        </div>
        <h3 className="text-sm font-semibold leading-snug text-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <div className="mt-auto pt-3 flex items-baseline justify-between">
          <span className="text-lg font-bold text-primary">
            {formatPrice(product.base_price)}
          </span>
          <span className="text-xs text-muted-foreground">
            полный комплект
          </span>
        </div>
      </div>
    </Link>
  )
}
