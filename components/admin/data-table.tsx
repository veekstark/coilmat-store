"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export interface Column<T> {
  key: string
  header: string
  render?: (item: T) => React.ReactNode
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  emptyMessage?: string
  onRowClick?: (item: T) => void
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  emptyMessage = "Нет данных",
  onRowClick,
}: DataTableProps<T>) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-zinc-800 hover:bg-transparent">
          {columns.map((col) => (
            <TableHead key={col.key} className="text-zinc-400">
              {col.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.length === 0 ? (
          <TableRow className="border-zinc-800 hover:bg-transparent">
            <TableCell
              colSpan={columns.length}
              className="h-24 text-center text-zinc-500"
            >
              {emptyMessage}
            </TableCell>
          </TableRow>
        ) : (
          data.map((item, idx) => (
            <TableRow
              key={idx}
              className={`border-zinc-800 ${onRowClick ? "cursor-pointer hover:bg-zinc-800/50" : "hover:bg-zinc-800/50"}`}
              onClick={() => onRowClick?.(item)}
            >
              {columns.map((col) => (
                <TableCell key={col.key} className="text-zinc-300">
                  {col.render
                    ? col.render(item)
                    : (item[col.key] as React.ReactNode)}
                </TableCell>
              ))}
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}
