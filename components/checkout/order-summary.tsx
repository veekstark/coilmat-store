"use client"

import { Separator } from "@/components/ui/separator"
import { useCartStore } from "@/stores/cart-store"
import { formatPrice } from "@/lib/utils"
import { KIT_TYPES, MAT_COLORS } from "@/lib/constants"

export function OrderSummary() {
  const items = useCartStore((s) => s.items)
  const totalPrice = useCartStore((s) => s.totalPrice)

  const subtotal = totalPrice()

  return (
    <div className="rounded-xl border border-border/50 bg-card/50 p-5">
      <h2 className="text-lg font-semibold text-foreground">Ваш заказ</h2>

      <div className="mt-4 space-y-3">
        {items.map((item) => {
          const colorName =
            MAT_COLORS.find((c) => c.id === item.color)?.name ?? item.color
          const kitTypeName =
            KIT_TYPES[item.kitType as keyof typeof KIT_TYPES] ?? item.kitType

          return (
            <div
              key={item.variantId}
              className="flex items-start justify-between gap-3 text-sm"
            >
              <div className="min-w-0 flex-1">
                <p className="font-medium text-foreground truncate">
                  {item.productName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {kitTypeName}, {colorName} &times; {item.quantity}
                </p>
              </div>
              <span className="shrink-0 font-medium text-foreground">
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          )
        })}
      </div>

      <Separator className="my-4" />

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Подытог</span>
          <span className="text-foreground">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Доставка</span>
          <span className="text-muted-foreground text-xs">Рассчитывается</span>
        </div>
      </div>

      <Separator className="my-4" />

      <div className="flex items-center justify-between">
        <span className="text-base font-semibold text-foreground">Итого</span>
        <span className="text-xl font-bold text-foreground">
          {formatPrice(subtotal)}
        </span>
      </div>
    </div>
  )
}
