"use client"

import Link from "next/link"
import { ShoppingCart, ArrowRight } from "lucide-react"
import { useCartStore } from "@/stores/cart-store"
import { CartItem } from "@/components/cart/cart-item"
import { CartSummary } from "@/components/cart/cart-summary"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function CartPageContent() {
  const items = useCartStore((s) => s.items)
  const totalItems = useCartStore((s) => s.totalItems)

  const count = totalItems()

  if (items.length === 0) {
    return (
      <div className="container mx-auto max-w-7xl px-4 py-16">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-6 flex size-24 items-center justify-center rounded-full bg-muted/50">
            <ShoppingCart className="size-10 text-muted-foreground/50" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Корзина пуста</h1>
          <p className="mt-2 max-w-sm text-muted-foreground">
            Добавьте автоковрики из каталога, чтобы оформить заказ
          </p>
          <Link
            href="/catalog"
            className={cn(buttonVariants(), "mt-6 h-10 gap-2")}
          >
            Перейти в каталог
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-bold text-foreground">
        Корзина
        <span className="ml-2 text-lg font-normal text-muted-foreground">
          {count} {pluralize(count, "товар", "товара", "товаров")}
        </span>
      </h1>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        {/* Items list */}
        <div className="flex-1 space-y-3">
          {items.map((item) => (
            <CartItem key={item.variantId} item={item} />
          ))}
        </div>

        {/* Summary sidebar */}
        <aside className="w-full shrink-0 lg:w-80">
          <div className="sticky top-20">
            <CartSummary />
          </div>
        </aside>
      </div>
    </div>
  )
}

function pluralize(
  n: number,
  one: string,
  few: string,
  many: string
): string {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod100 >= 11 && mod100 <= 19) return many
  if (mod10 === 1) return one
  if (mod10 >= 2 && mod10 <= 4) return few
  return many
}
