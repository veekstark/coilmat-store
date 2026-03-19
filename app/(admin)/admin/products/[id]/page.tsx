import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getProductById, getProductVariants } from "@/lib/data/products"
import { formatPrice } from "@/lib/utils"
import { KIT_TYPES, MAT_COLORS } from "@/lib/constants"

export default async function AdminProductEditPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = await getProductById(id)

  if (!product) {
    return (
      <div className="space-y-4">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-zinc-200"
        >
          <ArrowLeft className="size-4" />
          Назад к товарам
        </Link>
        <div className="flex h-[50vh] items-center justify-center">
          <p className="text-zinc-500">Товар не найден</p>
        </div>
      </div>
    )
  }

  const variants = await getProductVariants(product.id)

  const colorName = (colorId: string) =>
    MAT_COLORS.find((c) => c.id === colorId)?.name ?? colorId

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-zinc-200"
        >
          <ArrowLeft className="size-4" />
          Товары
        </Link>
        <h1 className="text-xl font-bold text-zinc-100">
          Редактирование товара
        </h1>
      </div>

      {/* Product form */}
      <Card className="bg-zinc-900 ring-zinc-800">
        <CardHeader>
          <CardTitle className="text-zinc-100">Основная информация</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label className="text-zinc-300">Название</Label>
            <Input
              defaultValue={product.name}
              className="bg-zinc-950 border-zinc-800 text-zinc-200"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-300">Описание</Label>
            <Textarea
              defaultValue={product.description}
              rows={4}
              className="bg-zinc-950 border-zinc-800 text-zinc-200"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-zinc-300">Базовая цена</Label>
              <Input
                type="number"
                defaultValue={product.base_price}
                className="bg-zinc-950 border-zinc-800 text-zinc-200"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-300">Slug</Label>
              <Input
                defaultValue={product.slug}
                className="bg-zinc-950 border-zinc-800 text-zinc-400"
                readOnly
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Variants */}
      <Card className="bg-zinc-900 ring-zinc-800">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-zinc-100">
            Варианты ({variants.length})
          </CardTitle>
          <Button size="sm" variant="outline">
            Добавить вариант
          </Button>
        </CardHeader>
        <CardContent>
          {variants.length === 0 ? (
            <p className="py-8 text-center text-sm text-zinc-500">
              Нет вариантов
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-zinc-800 hover:bg-transparent">
                  <TableHead className="text-zinc-400">SKU</TableHead>
                  <TableHead className="text-zinc-400">Цвет</TableHead>
                  <TableHead className="text-zinc-400">Комплект</TableHead>
                  <TableHead className="text-zinc-400">Цена</TableHead>
                  <TableHead className="text-zinc-400">Остаток</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {variants.map((v) => (
                  <TableRow
                    key={v.id}
                    className="border-zinc-800 hover:bg-zinc-800/50"
                  >
                    <TableCell className="font-mono text-xs text-zinc-400">
                      {v.sku}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span
                          className="inline-block size-3 rounded-full border border-zinc-700"
                          style={{
                            backgroundColor:
                              MAT_COLORS.find((c) => c.id === v.color)?.hex ??
                              "#888",
                          }}
                        />
                        <span className="text-zinc-300">
                          {colorName(v.color)}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-zinc-300">
                      {KIT_TYPES[v.kit_type]}
                    </TableCell>
                    <TableCell className="text-zinc-300">
                      {formatPrice(v.price)}
                    </TableCell>
                    <TableCell>
                      <span
                        className={
                          v.stock_quantity > 10
                            ? "text-emerald-400"
                            : v.stock_quantity > 0
                              ? "text-yellow-400"
                              : "text-red-400"
                        }
                      >
                        {v.stock_quantity} шт.
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Save button */}
      <div className="flex justify-end gap-2">
        <Link href="/admin/products" className={buttonVariants({ variant: "outline" })}>
          Отмена
        </Link>
        <Button>Сохранить изменения</Button>
      </div>
    </div>
  )
}
