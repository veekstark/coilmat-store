import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getAllOrders } from "@/lib/data/orders"
import { formatPrice } from "@/lib/utils"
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

// Mock orders for display since the in-memory store starts empty
const mockOrders = [
  {
    id: "ord-001",
    customer_name: "Иванов Алексей",
    customer_email: "ivanov@mail.ru",
    total: 4500,
    status: "paid" as const,
    created_at: "2026-03-19T10:30:00Z",
  },
  {
    id: "ord-002",
    customer_name: "Петрова Мария",
    customer_email: "petrova@gmail.com",
    total: 6200,
    status: "shipped" as const,
    created_at: "2026-03-18T14:15:00Z",
  },
  {
    id: "ord-003",
    customer_name: "Сидоров Кирилл",
    customer_email: "sidorov@yandex.ru",
    total: 3500,
    status: "pending" as const,
    created_at: "2026-03-18T09:00:00Z",
  },
  {
    id: "ord-004",
    customer_name: "Козлова Елена",
    customer_email: "kozlova@mail.ru",
    total: 5800,
    status: "delivered" as const,
    created_at: "2026-03-17T16:45:00Z",
  },
  {
    id: "ord-005",
    customer_name: "Новиков Дмитрий",
    customer_email: "novikov@gmail.com",
    total: 4200,
    status: "pending" as const,
    created_at: "2026-03-17T11:20:00Z",
  },
  {
    id: "ord-006",
    customer_name: "Морозова Анна",
    customer_email: "morozova@yandex.ru",
    total: 5500,
    status: "cancelled" as const,
    created_at: "2026-03-16T08:30:00Z",
  },
]

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export default async function AdminOrdersPage() {
  const liveOrders = await getAllOrders()

  // Use live orders if available, otherwise show mock data
  const orders =
    liveOrders.length > 0
      ? liveOrders.map((o) => ({
          id: o.id,
          customer_name: o.customer_name,
          customer_email: o.customer_email,
          total: o.total,
          status: o.status,
          created_at: o.created_at,
        }))
      : mockOrders

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-100">Заказы</h1>
        <p className="text-sm text-zinc-500">{orders.length} заказов</p>
      </div>

      <div className="rounded-lg border border-zinc-800 bg-zinc-900">
        <Table>
          <TableHeader>
            <TableRow className="border-zinc-800 hover:bg-transparent">
              <TableHead className="text-zinc-400">Номер</TableHead>
              <TableHead className="text-zinc-400">Клиент</TableHead>
              <TableHead className="text-zinc-400">Сумма</TableHead>
              <TableHead className="text-zinc-400">Статус</TableHead>
              <TableHead className="text-zinc-400">Дата</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.length === 0 ? (
              <TableRow className="border-zinc-800">
                <TableCell
                  colSpan={5}
                  className="h-32 text-center text-zinc-500"
                >
                  <ShoppingBag className="mx-auto size-8 text-zinc-600" />
                  <p className="mt-2">Заказов пока нет</p>
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order) => (
                <TableRow
                  key={order.id}
                  className="border-zinc-800 hover:bg-zinc-800/50"
                >
                  <TableCell>
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="font-medium text-zinc-200 hover:text-zinc-100 hover:underline"
                    >
                      {order.id.startsWith("ord-")
                        ? `#${order.id.replace("ord-", "")}`
                        : `#${order.id.slice(0, 8)}`}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="text-zinc-200">{order.customer_name}</div>
                      <div className="text-xs text-zinc-500">
                        {order.customer_email}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-zinc-300">
                    {formatPrice(order.total)}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[order.status] ?? "bg-zinc-500/15 text-zinc-400"}`}
                    >
                      {ORDER_STATUSES[order.status as keyof typeof ORDER_STATUSES] ??
                        order.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-zinc-400">
                    {formatDate(order.created_at)}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
