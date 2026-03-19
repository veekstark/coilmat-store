import {
  ShoppingBag,
  DollarSign,
  Package,
  TrendingUp,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { StatsCard } from "@/components/admin/stats-card"
import { getAllProducts } from "@/lib/data/products"
import { formatPrice } from "@/lib/utils"

const mockOrders = [
  {
    id: "ORD-001",
    customer: "Иванов А.С.",
    total: 4500,
    status: "paid" as const,
    date: "19.03.2026",
  },
  {
    id: "ORD-002",
    customer: "Петрова М.В.",
    total: 6200,
    status: "shipped" as const,
    date: "18.03.2026",
  },
  {
    id: "ORD-003",
    customer: "Сидоров К.Л.",
    total: 3500,
    status: "pending" as const,
    date: "18.03.2026",
  },
  {
    id: "ORD-004",
    customer: "Козлова Е.А.",
    total: 5800,
    status: "delivered" as const,
    date: "17.03.2026",
  },
  {
    id: "ORD-005",
    customer: "Новиков Д.И.",
    total: 4200,
    status: "confirmed" as const,
    date: "17.03.2026",
  },
]

const statusColors: Record<string, string> = {
  pending: "bg-yellow-500/15 text-yellow-400",
  confirmed: "bg-blue-500/15 text-blue-400",
  paid: "bg-green-500/15 text-green-400",
  shipped: "bg-indigo-500/15 text-indigo-400",
  delivered: "bg-emerald-500/15 text-emerald-400",
  cancelled: "bg-red-500/15 text-red-400",
}

const statusLabels: Record<string, string> = {
  pending: "Ожидает",
  confirmed: "Подтверждён",
  paid: "Оплачен",
  shipped: "Отправлен",
  delivered: "Доставлен",
  cancelled: "Отменён",
}

export default async function AdminDashboardPage() {
  const products = await getAllProducts()

  const totalOrders = mockOrders.length
  const totalRevenue = mockOrders.reduce((sum, o) => sum + o.total, 0)
  const averageCheck = Math.round(totalRevenue / totalOrders)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-100">Dashboard</h1>
        <p className="text-sm text-zinc-500">
          Обзор магазина CoilMat
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Заказы"
          value={String(totalOrders)}
          icon={ShoppingBag}
          description="За текущий месяц"
        />
        <StatsCard
          title="Выручка"
          value={formatPrice(totalRevenue)}
          icon={DollarSign}
          description="За текущий месяц"
        />
        <StatsCard
          title="Товаров"
          value={String(products.length)}
          icon={Package}
          description="Активных позиций"
        />
        <StatsCard
          title="Средний чек"
          value={formatPrice(averageCheck)}
          icon={TrendingUp}
          description="За текущий месяц"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent orders */}
        <Card className="bg-zinc-900 ring-zinc-800">
          <CardHeader>
            <CardTitle className="text-zinc-100">Последние заказы</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-zinc-800 hover:bg-transparent">
                  <TableHead className="text-zinc-400">Номер</TableHead>
                  <TableHead className="text-zinc-400">Клиент</TableHead>
                  <TableHead className="text-zinc-400">Сумма</TableHead>
                  <TableHead className="text-zinc-400">Статус</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockOrders.map((order) => (
                  <TableRow
                    key={order.id}
                    className="border-zinc-800 hover:bg-zinc-800/50"
                  >
                    <TableCell className="font-medium text-zinc-300">
                      {order.id}
                    </TableCell>
                    <TableCell className="text-zinc-300">
                      {order.customer}
                    </TableCell>
                    <TableCell className="text-zinc-300">
                      {formatPrice(order.total)}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[order.status]}`}
                      >
                        {statusLabels[order.status]}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Charts placeholder */}
        <Card className="bg-zinc-900 ring-zinc-800">
          <CardHeader>
            <CardTitle className="text-zinc-100">Аналитика продаж</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-[280px] items-center justify-center rounded-lg border border-dashed border-zinc-700">
              <div className="text-center">
                <TrendingUp className="mx-auto size-10 text-zinc-600" />
                <p className="mt-2 text-sm text-zinc-500">
                  Графики появятся после подключения аналитики
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
