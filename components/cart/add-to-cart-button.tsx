"use client"

import { useState } from "react"
import { ShoppingCart, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCartStore, type CartItem } from "@/stores/cart-store"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

interface AddToCartButtonProps {
  item: Omit<CartItem, "quantity"> | null
  disabled?: boolean
}

export function AddToCartButton({ item, disabled }: AddToCartButtonProps) {
  const [isAdded, setIsAdded] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  const handleClick = () => {
    if (!item) return
    addItem(item)
    setIsAdded(true)
    toast.success("Добавлено в корзину", {
      description: item.productName,
    })
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <Button
      size="lg"
      onClick={handleClick}
      disabled={disabled || !item}
      className={cn(
        "h-12 w-full gap-2 text-base font-semibold transition-all duration-300",
        isAdded
          ? "bg-emerald-600 hover:bg-emerald-600 text-white border-emerald-500"
          : "bg-primary text-primary-foreground hover:bg-primary/90"
      )}
    >
      {isAdded ? (
        <>
          <Check className="size-5" />
          Добавлено
        </>
      ) : (
        <>
          <ShoppingCart className="size-5" />
          В корзину
        </>
      )}
    </Button>
  )
}
