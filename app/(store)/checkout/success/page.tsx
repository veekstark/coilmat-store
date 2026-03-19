import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2, Home, ShoppingBag } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Заказ оформлен — CoilMat",
}

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function CheckoutSuccessPage({ searchParams }: Props) {
  const params = await searchParams
  const orderId = typeof params.orderId === "string" ? params.orderId : null

  return (
    <div className="container mx-auto max-w-7xl px-4 py-16">
      <div className="mx-auto flex max-w-lg flex-col items-center text-center">
        <div className="flex size-20 items-center justify-center rounded-full bg-emerald-500/10">
          <CheckCircle2 className="size-10 text-emerald-500" />
        </div>

        <h1 className="mt-6 text-3xl font-bold text-foreground">
          Заказ успешно оформлен!
        </h1>

        {orderId && (
          <p className="mt-3 rounded-lg bg-muted/50 px-4 py-2 font-mono text-sm text-muted-foreground">
            Заказ #{orderId.slice(0, 8).toUpperCase()}
          </p>
        )}

        <p className="mt-4 text-muted-foreground">
          Мы свяжемся с вами для подтверждения заказа и уточнения деталей
          доставки.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className={cn(buttonVariants(), "h-10 gap-2")}
          >
            <Home className="size-4" />
            На главную
          </Link>
          <Link
            href="/catalog"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-10 gap-2"
            )}
          >
            <ShoppingBag className="size-4" />
            В каталог
          </Link>
        </div>
      </div>
    </div>
  )
}
