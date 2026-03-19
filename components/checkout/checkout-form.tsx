"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { Loader2, Send, Tag } from "lucide-react"
import { toast } from "sonner"

import { checkoutSchema, type CheckoutFormData } from "@/lib/validators"
import { DELIVERY_COMPANIES } from "@/lib/constants"
import { useCartStore } from "@/stores/cart-store"
import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { OrderSummary } from "@/components/checkout/order-summary"

export function CheckoutForm() {
  const router = useRouter()
  const items = useCartStore((s) => s.items)
  const totalPrice = useCartStore((s) => s.totalPrice)
  const clearCart = useCartStore((s) => s.clearCart)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [promoInput, setPromoInput] = useState("")

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      deliveryAddress: "",
      deliveryCompany: "",
      promoCode: "",
    },
  })

  const deliveryCompany = watch("deliveryCompany")

  const onSubmit = async (data: CheckoutFormData) => {
    if (items.length === 0) {
      toast.error("Корзина пуста")
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          items: items.map((i) => ({
            variantId: i.variantId,
            quantity: i.quantity,
            price: i.price,
          })),
          total: totalPrice(),
        }),
      })

      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || "Ошибка оформления заказа")
      }

      const { orderId } = await res.json()
      clearCart()
      router.push(`/checkout/success?orderId=${orderId}`)
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Что-то пошло не так"
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleApplyPromo = () => {
    if (!promoInput.trim()) return
    setValue("promoCode", promoInput.trim())
    toast.info("Промокод будет применён при оформлении")
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto max-w-7xl px-4 py-16">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground">
            Корзина пуста
          </h1>
          <p className="mt-2 text-muted-foreground">
            Добавьте товары в корзину для оформления заказа
          </p>
          <a
            href="/catalog"
            className={cn(buttonVariants(), "mt-6")}
          >
            Перейти в каталог
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-bold text-foreground">Оформление заказа</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 flex flex-col gap-8 lg:flex-row"
      >
        {/* Form fields */}
        <div className="flex-1 space-y-6">
          {/* Contact info */}
          <div className="rounded-xl border border-border/50 bg-card/50 p-5">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Контактные данные
            </h2>
            <div className="space-y-4">
              <FieldGroup label="ФИО" error={errors.customerName?.message}>
                <Input
                  {...register("customerName")}
                  placeholder="Иванов Иван Иванович"
                  aria-invalid={!!errors.customerName}
                  className="h-10"
                />
              </FieldGroup>

              <FieldGroup
                label="Телефон"
                error={errors.customerPhone?.message}
              >
                <Input
                  {...register("customerPhone")}
                  placeholder="+79991234567"
                  type="tel"
                  aria-invalid={!!errors.customerPhone}
                  className="h-10"
                />
              </FieldGroup>

              <FieldGroup label="Email" error={errors.customerEmail?.message}>
                <Input
                  {...register("customerEmail")}
                  placeholder="email@example.com"
                  type="email"
                  aria-invalid={!!errors.customerEmail}
                  className="h-10"
                />
              </FieldGroup>
            </div>
          </div>

          {/* Delivery */}
          <div className="rounded-xl border border-border/50 bg-card/50 p-5">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Доставка
            </h2>
            <div className="space-y-4">
              <FieldGroup
                label="Транспортная компания"
                error={errors.deliveryCompany?.message}
              >
                <div className="grid grid-cols-2 gap-2">
                  {DELIVERY_COMPANIES.map((company) => (
                    <button
                      key={company}
                      type="button"
                      onClick={() =>
                        setValue("deliveryCompany", company, {
                          shouldValidate: true,
                        })
                      }
                      className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                        deliveryCompany === company
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border/50 bg-transparent text-muted-foreground hover:border-border hover:text-foreground"
                      }`}
                    >
                      {company}
                    </button>
                  ))}
                </div>
                <input type="hidden" {...register("deliveryCompany")} />
              </FieldGroup>

              <FieldGroup
                label="Адрес доставки"
                error={errors.deliveryAddress?.message}
              >
                <Textarea
                  {...register("deliveryAddress")}
                  placeholder="Город, улица, дом, квартира, индекс"
                  aria-invalid={!!errors.deliveryAddress}
                  rows={3}
                />
              </FieldGroup>
            </div>
          </div>

          {/* Promo code */}
          <div className="rounded-xl border border-border/50 bg-card/50 p-5">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Промокод
            </h2>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Введите промокод"
                  className="h-10 pl-9"
                />
              </div>
              <Button
                type="button"
                variant="outline"
                className="h-10"
                onClick={handleApplyPromo}
              >
                Применить
              </Button>
            </div>
          </div>

          {/* Submit button (mobile) */}
          <div className="lg:hidden">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-12 w-full gap-2 text-base font-semibold"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  Оформляем...
                </>
              ) : (
                <>
                  <Send className="size-5" />
                  Оформить заказ
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Order summary sidebar */}
        <aside className="w-full shrink-0 lg:w-80">
          <div className="sticky top-20 space-y-4">
            <OrderSummary />
            <Button
              type="submit"
              disabled={isSubmitting}
              className="hidden h-12 w-full gap-2 text-base font-semibold lg:inline-flex"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  Оформляем...
                </>
              ) : (
                <>
                  <Send className="size-5" />
                  Оформить заказ
                </>
              )}
            </Button>
          </div>
        </aside>
      </form>
    </div>
  )
}

function FieldGroup({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}
