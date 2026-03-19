"use client"

import { useState, useMemo } from "react"
import type { Product, ProductVariant } from "@/types/database"
import { MAT_COLORS, KIT_TYPES } from "@/lib/constants"
import { formatPrice } from "@/lib/utils"
import { ColorPicker } from "@/components/catalog/color-picker"
import { KitTypeSelector } from "@/components/catalog/kit-type-selector"
import { AddToCartButton } from "@/components/cart/add-to-cart-button"
import { Shield, Truck, Droplets, Ruler } from "lucide-react"

interface ProductDetailProps {
  product: Product
  variants: ProductVariant[]
}

export function ProductDetail({ product, variants }: ProductDetailProps) {
  const availableColors = useMemo(() => {
    const colorIds = [...new Set(variants.map((v) => v.color))]
    return MAT_COLORS.filter((c) => colorIds.includes(c.id))
  }, [variants])

  const [selectedColor, setSelectedColor] = useState<string>(
    availableColors[0]?.id || "black"
  )
  const [selectedKitType, setSelectedKitType] = useState("full")

  const currentVariant = useMemo(
    () =>
      variants.find(
        (v) => v.color === selectedColor && v.kit_type === selectedKitType
      ) || null,
    [variants, selectedColor, selectedKitType]
  )

  const currentPrice = currentVariant?.price ?? product.base_price

  const cartItem = currentVariant
    ? {
        variantId: currentVariant.id,
        productId: product.id,
        productName: product.name,
        productSlug: product.slug,
        color: selectedColor,
        kitType: selectedKitType,
        price: currentVariant.price,
      }
    : null

  return (
    <div className="flex flex-col gap-8">
      {/* Price */}
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold text-primary">
          {formatPrice(currentPrice)}
        </span>
        {currentVariant && currentVariant.stock_quantity > 0 && (
          <span className="text-sm text-emerald-500 font-medium">
            В наличии
          </span>
        )}
        {currentVariant && currentVariant.stock_quantity === 0 && (
          <span className="text-sm text-amber-500 font-medium">
            Под заказ
          </span>
        )}
      </div>

      {/* Color picker */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-foreground">
          Цвет:{" "}
          <span className="text-muted-foreground">
            {MAT_COLORS.find((c) => c.id === selectedColor)?.name || selectedColor}
          </span>
        </h3>
        <ColorPicker
          colors={availableColors}
          selected={selectedColor}
          onChange={setSelectedColor}
        />
      </div>

      {/* Kit type */}
      <div className="space-y-4 pt-2">
        <h3 className="text-sm font-medium text-foreground">
          Комплект:{" "}
          <span className="text-muted-foreground">
            {KIT_TYPES[selectedKitType as keyof typeof KIT_TYPES] || selectedKitType}
          </span>
        </h3>
        <KitTypeSelector
          variants={variants}
          selectedColor={selectedColor}
          selectedKitType={selectedKitType}
          onChange={setSelectedKitType}
        />
      </div>

      {/* Add to cart */}
      <div className="pt-2">
        <AddToCartButton
          item={cartItem}
          disabled={!currentVariant || currentVariant.stock_quantity === 0}
        />
      </div>

      {/* Features */}
      <div className="grid grid-cols-2 gap-3 pt-2">
        {[
          { icon: Shield, text: "Гарантия 1 год" },
          { icon: Truck, text: "Доставка по РФ" },
          { icon: Droplets, text: "Водоотталкивающие" },
          { icon: Ruler, text: "Точные лекала" },
        ].map(({ icon: Icon, text }) => (
          <div
            key={text}
            className="flex items-center gap-2 rounded-lg border border-border/50 bg-card/50 p-3"
          >
            <Icon className="size-4 text-primary shrink-0" />
            <span className="text-xs text-muted-foreground">{text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
