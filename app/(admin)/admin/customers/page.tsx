import { Users } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function AdminCustomersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-100">Клиенты</h1>
        <p className="text-sm text-zinc-500">
          База клиентов магазина
        </p>
      </div>

      <div className="rounded-lg border border-zinc-800 bg-zinc-900">
        <Table>
          <TableHeader>
            <TableRow className="border-zinc-800 hover:bg-transparent">
              <TableHead className="text-zinc-400">Имя</TableHead>
              <TableHead className="text-zinc-400">Email</TableHead>
              <TableHead className="text-zinc-400">Телефон</TableHead>
              <TableHead className="text-zinc-400">Заказов</TableHead>
              <TableHead className="text-zinc-400">Сумма покупок</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="border-zinc-800">
              <TableCell
                colSpan={5}
                className="h-40 text-center"
              >
                <div className="flex flex-col items-center justify-center">
                  <Users className="size-10 text-zinc-600" />
                  <p className="mt-3 text-base font-medium text-zinc-400">
                    Клиенты появятся после первых заказов
                  </p>
                  <p className="mt-1 text-sm text-zinc-600">
                    Здесь будет отображаться информация о покупателях
                  </p>
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
