"use client"

import { cn } from "@/lib/utils"
import { formatPrice } from "@/lib/utils"
import { KIT_TYPES } from "@/lib/constants"
import type { ProductVariant } from "@/types/database"
import { RectangleHorizontal, LayoutGrid, Car, Package } from "lucide-react"

const KIT_ICONS: Record<string, React.ReactNode> = {
  front: <RectangleHorizontal className="size-5" />,
  rear: <RectangleHorizontal className="size-5" />,
  full: <LayoutGrid className="size-5" />,
  trunk: <Package className="size-5" />,
}

interface KitTypeSelectorProps {
  variants: ProductVariant[]
  selectedColor: string
  selectedKitType: string
  onChange: (kitType: string) => void
}

export function KitTypeSelector({
  variants,
  selectedColor,
  selectedKitType,
  onChange,
}: KitTypeSelectorProps) {
  const kitTypes = (Object.keys(KIT_TYPES) as Array<keyof typeof KIT_TYPES>)

  return (
    <div className="grid grid-cols-2 gap-3">
      {kitTypes.map((type) => {
        const variant = variants.find(
          (v) => v.kit_type === type && v.color === selectedColor
        )
        const isAvailable = !!variant
        const isSelected = selectedKitType === type

        return (
          <button
            key={type}
            type="button"
            onClick={() => isAvailable && onChange(type)}
            disabled={!isAvailable}
            className={cn(
              "relative flex flex-col items-center gap-2 rounded-xl border p-4 transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isSelected
                ? "border-primary bg-primary/10 text-foreground shadow-[0_0_20px_rgba(200,170,80,0.15)]"
                : isAvailable
                  ? "border-border bg-card hover:border-primary/50 hover:bg-card/80 text-muted-foreground hover:text-foreground"
                  : "border-border/50 bg-card/30 text-muted-foreground/50 cursor-not-allowed opacity-50"
            )}
          >
            <span className={cn(
              "transition-colors",
              isSelected ? "text-primary" : ""
            )}>
              {KIT_ICONS[type] || <Car className="size-5" />}
            </span>
            <span className="text-sm font-medium">
              {KIT_TYPES[type]}
            </span>
            {variant ? (
              <span className={cn(
                "text-sm font-semibold",
                isSelected ? "text-primary" : "text-foreground"
              )}>
                {formatPrice(variant.price)}
              </span>
            ) : (
              <span className="text-xs text-muted-foreground/50">
                Нет в наличии
              </span>
            )}
            {variant && variant.stock_quantity > 0 && variant.stock_quantity <= 5 && (
              <span className="text-[10px] text-amber-500">
                Осталось {variant.stock_quantity} шт.
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
