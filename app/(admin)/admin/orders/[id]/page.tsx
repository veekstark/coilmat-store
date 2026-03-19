import Link from "next/link"
import { ArrowLeft, Truck } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getOrderById } from "@/lib/data/orders"
import { cn, formatPrice } from "@/lib/utils"
import { ORDER_STATUSES } from "@/lib/constants"

const statusColors: Record<string, string> = {
  pending: "bg-yellow-500/15 text-yellow-400",
  confirmed: "bg-blue-500/15 text-blue-400",
  paid: "bg-green-500/15 text-green-400",
  processing: "bg-purple-500/15 text-purple-400",
  shipped: "bg-indigo-500/15 text-indigo-400",
  delivered: "bg-emerald-500/15 text-emerald-400",
  cancelled: "bg-red-500/15 text-red-400",
}

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const order = await getOrderById(id)

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/admin/orders"
          className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-zinc-200"
        >
          <ArrowLeft className="size-4" />
          Заказы
        </Link>
        <h1 className="text-xl font-bold text-zinc-100">
          Заказ #{id.startsWith("ord-") ? id.replace("ord-", "") : id.slice(0, 8)}
        </h1>
      </div>

      {!order ? (
        <Card className="bg-zinc-900 ring-zinc-800">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Truck className="size-12 text-zinc-600" />
            <p className="mt-4 text-lg font-medium text-zinc-400">
              Заказ не найден
            </p>
            <p className="mt-1 text-sm text-zinc-500">
              Этот заказ не существует или был удалён
            </p>
            <Link href="/admin/orders" className={cn(buttonVariants({ variant: "outline" }), "mt-6")}>
              Вернуться к заказам
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Customer info */}
          <Card className="bg-zinc-900 ring-zinc-800 lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-zinc-100">
                Информация о клиенте
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label className="text-xs text-zinc-500">Имя</Label>
                  <p className="text-zinc-200">{order.customer_name}</p>
                </div>
                <div>
                  <Label className="text-xs text-zinc-500">Телефон</Label>
                  <p className="text-zinc-200">{order.customer_phone}</p>
                </div>
                <div>
                  <Label className="text-xs text-zinc-500">Email</Label>
                  <p className="text-zinc-200">{order.customer_email}</p>
                </div>
                <div>
                  <Label className="text-xs text-zinc-500">
                    Способ доставки
                  </Label>
                  <p className="text-zinc-200">{order.delivery_company}</p>
                </div>
              </div>
              <div>
                <Label className="text-xs text-zinc-500">Адрес доставки</Label>
                <p className="text-zinc-200">{order.delivery_address}</p>
              </div>
            </CardContent>
          </Card>

          {/* Order status / actions */}
          <Card className="bg-zinc-900 ring-zinc-800">
            <CardHeader>
              <CardTitle className="text-zinc-100">Управление</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-xs text-zinc-500">Текущий статус</Label>
                <div className="mt-1">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${statusColors[order.status] ?? "bg-zinc-500/15 text-zinc-400"}`}
                  >
                    {ORDER_STATUSES[order.status as keyof typeof ORDER_STATUSES] ??
                      order.status}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-zinc-300">Изменить статус</Label>
                <select
                  defaultValue={order.status}
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-300"
                >
                  {Object.entries(ORDER_STATUSES).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label className="text-zinc-300">Трек-номер</Label>
                <Input
                  defaultValue={order.tracking_number ?? ""}
                  placeholder="Введите трек-номер"
                  className="bg-zinc-950 border-zinc-800 text-zinc-200"
                />
              </div>

              <div className="border-t border-zinc-800 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Сумма заказа</span>
                  <span className="font-medium text-zinc-200">
                    {formatPrice(order.total)}
                  </span>
                </div>
                {order.discount_amount > 0 && (
                  <div className="mt-1 flex justify-between text-sm">
                    <span className="text-zinc-400">Скидка</span>
                    <span className="text-emerald-400">
                      -{formatPrice(order.discount_amount)}
                    </span>
                  </div>
                )}
              </div>

              <Button className="w-full">Сохранить</Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
