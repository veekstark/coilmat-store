"use client"

import { Minus, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCartStore, type CartItem as CartItemType } from "@/stores/cart-store"
import { formatPrice } from "@/lib/utils"
import { KIT_TYPES, MAT_COLORS } from "@/lib/constants"

interface CartItemProps {
  item: CartItemType
}

export function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeItem = useCartStore((s) => s.removeItem)

  const colorName =
    MAT_COLORS.find((c) => c.id === item.color)?.name ?? item.color
  const kitTypeName =
    KIT_TYPES[item.kitType as keyof typeof KIT_TYPES] ?? item.kitType

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border/50 bg-card/50 p-4 sm:flex-row sm:items-center sm:gap-6">
      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-foreground truncate">
          {item.productName}
        </h3>
        <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <span>{kitTypeName}</span>
          <span className="hidden sm:inline">&middot;</span>
          <span className="flex items-center gap-1.5">
            <span
              className="inline-block size-3 rounded-full ring-1 ring-foreground/10"
              style={{
                backgroundColor:
                  MAT_COLORS.find((c) => c.id === item.color)?.hex ?? "#888",
              }}
            />
            {colorName}
          </span>
        </div>
        <p className="mt-2 text-base font-semibold text-foreground sm:hidden">
          {formatPrice(item.price * item.quantity)}
        </p>
      </div>

      {/* Quantity controls */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon-sm"
          onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
          aria-label="Уменьшить количество"
        >
          <Minus className="size-3.5" />
        </Button>
        <span className="w-8 text-center text-sm font-medium tabular-nums">
          {item.quantity}
        </span>
        <Button
          variant="outline"
          size="icon-sm"
          onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
          aria-label="Увеличить количество"
        >
          <Plus className="size-3.5" />
        </Button>
      </div>

      {/* Price (desktop) */}
      <div className="hidden w-28 text-right sm:block">
        <p className="text-base font-semibold text-foreground">
          {formatPrice(item.price * item.quantity)}
        </p>
        {item.quantity > 1 && (
          <p className="text-xs text-muted-foreground">
            {formatPrice(item.price)} / шт.
          </p>
        )}
      </div>

      {/* Remove */}
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={() => removeItem(item.variantId)}
        className="text-muted-foreground hover:text-destructive self-start sm:self-center"
        aria-label="Удалить"
      >
        <Trash2 className="size-4" />
      </Button>
    </div>
  )
}
