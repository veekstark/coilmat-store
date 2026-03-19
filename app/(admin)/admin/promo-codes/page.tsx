import { Plus, Ticket } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { PromoCode } from "@/types/database"

// Mock promo codes for display
const mockPromoCodes: PromoCode[] = [
  {
    id: "promo-1",
    code: "WELCOME10",
    discount_type: "percent",
    discount_value: 10,
    valid_from: "2026-01-01T00:00:00Z",
    valid_to: "2026-12-31T23:59:59Z",
    usage_limit: 100,
    usage_count: 23,
    is_active: true,
  },
  {
    id: "promo-2",
    code: "SPRING500",
    discount_type: "fixed",
    discount_value: 500,
    valid_from: "2026-03-01T00:00:00Z",
    valid_to: "2026-05-31T23:59:59Z",
    usage_limit: 50,
    usage_count: 8,
    is_active: true,
  },
  {
    id: "promo-3",
    code: "VIP20",
    discount_type: "percent",
    discount_value: 20,
    valid_from: "2026-01-01T00:00:00Z",
    valid_to: "2026-06-30T23:59:59Z",
    usage_limit: 10,
    usage_count: 10,
    is_active: false,
  },
]

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}

export default function AdminPromoCodesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Промокоды</h1>
          <p className="text-sm text-zinc-500">
            Управление скидочными промокодами
          </p>
        </div>
        <Button size="sm">
          <Plus className="size-4" />
          Создать промокод
        </Button>
      </div>

      <div className="rounded-lg border border-zinc-800 bg-zinc-900">
        <Table>
          <TableHeader>
            <TableRow className="border-zinc-800 hover:bg-transparent">
              <TableHead className="text-zinc-400">Код</TableHead>
              <TableHead className="text-zinc-400">Тип скидки</TableHead>
              <TableHead className="text-zinc-400">Значение</TableHead>
              <TableHead className="text-zinc-400">Период</TableHead>
              <TableHead className="text-zinc-400">Использований</TableHead>
              <TableHead className="text-zinc-400">Статус</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockPromoCodes.length === 0 ? (
              <TableRow className="border-zinc-800">
                <TableCell
                  colSpan={6}
                  className="h-32 text-center text-zinc-500"
                >
                  <Ticket className="mx-auto size-8 text-zinc-600" />
                  <p className="mt-2">Промокодов пока нет</p>
                </TableCell>
              </TableRow>
            ) : (
              mockPromoCodes.map((promo) => (
                <TableRow
                  key={promo.id}
                  className="border-zinc-800 hover:bg-zinc-800/50"
                >
                  <TableCell>
                    <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-sm font-medium text-zinc-200">
                      {promo.code}
                    </code>
                  </TableCell>
                  <TableCell className="text-zinc-300">
                    {promo.discount_type === "percent"
                      ? "Процент"
                      : "Фиксированная"}
                  </TableCell>
                  <TableCell className="text-zinc-300">
                    {promo.discount_type === "percent"
                      ? `${promo.discount_value}%`
                      : `${promo.discount_value} ₽`}
                  </TableCell>
                  <TableCell className="text-zinc-400 text-xs">
                    {formatDate(promo.valid_from)} —{" "}
                    {formatDate(promo.valid_to)}
                  </TableCell>
                  <TableCell>
                    <span className="text-zinc-300">
                      {promo.usage_count}
                    </span>
                    <span className="text-zinc-600">
                      {" "}
                      / {promo.usage_limit}
                    </span>
                  </TableCell>
                  <TableCell>
                    {promo.is_active ? (
                      <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-400">
                        Активен
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-zinc-500/15 px-2 py-0.5 text-xs font-medium text-zinc-400">
                        Неактивен
                      </span>
                    )}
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
