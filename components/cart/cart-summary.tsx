"use client"

import Link from "next/link"
import { ArrowRight, ShoppingBag } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { useCartStore } from "@/stores/cart-store"
import { formatPrice, cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export function CartSummary() {
  const totalPrice = useCartStore((s) => s.totalPrice)
  const totalItems = useCartStore((s) => s.totalItems)

  const subtotal = totalPrice()

  return (
    <div className="rounded-xl border border-border/50 bg-card/50 p-5">
      <h2 className="text-lg font-semibold text-foreground">Итого</h2>

      <div className="mt-4 space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Товары ({totalItems()})
          </span>
          <span className="text-foreground">{formatPrice(subtotal)}</span>
        </div>

        {/* Discount placeholder */}
        {/* <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Скидка</span>
          <span className="text-emerald-500">-{formatPrice(0)}</span>
        </div> */}
      </div>

      <Separator className="my-4" />

      <div className="flex items-center justify-between">
        <span className="text-base font-semibold text-foreground">
          К оплате
        </span>
        <span className="text-xl font-bold text-foreground">
          {formatPrice(subtotal)}
        </span>
      </div>

      <div className="mt-5 space-y-2.5">
        <Link
          href="/checkout"
          className={cn(
            buttonVariants(),
            "h-11 w-full gap-2 text-sm font-semibold"
          )}
        >
          <ShoppingBag className="size-4" />
          Оформить заказ
        </Link>

        <Link
          href="/catalog"
          className={cn(
            buttonVariants({ variant: "ghost" }),
            "w-full gap-1.5 text-sm text-muted-foreground"
          )}
        >
          Продолжить покупки
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </div>
  )
}
