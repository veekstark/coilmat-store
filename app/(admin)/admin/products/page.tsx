import Link from "next/link"
import { Plus, Search } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getAllProducts, getProductVariants } from "@/lib/data/products"
import { getGenerationById, getModelById, getBrandById } from "@/lib/data/cars"
import { formatPrice } from "@/lib/utils"

export default async function AdminProductsPage() {
  const products = await getAllProducts()

  const productsWithInfo = await Promise.all(
    products.map(async (product) => {
      const generation = await getGenerationById(product.generation_id)
      const model = generation ? await getModelById(generation.model_id) : null
      const brand = model ? await getBrandById(model.brand_id) : null
      const variants = await getProductVariants(product.id)
      const totalStock = variants.reduce((s, v) => s + v.stock_quantity, 0)
      return {
        ...product,
        brandName: brand?.name ?? "—",
        modelName: model?.name ?? "—",
        generationName: generation?.name ?? "—",
        totalStock,
        variantCount: variants.length,
      }
    })
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Товары</h1>
          <p className="text-sm text-zinc-500">
            {products.length} товаров в каталоге
          </p>
        </div>
        <Button size="sm">
          <Plus className="size-4" />
          Добавить товар
        </Button>
      </div>

      {/* Search placeholder */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
          <Input
            placeholder="Поиск товаров..."
            className="bg-zinc-900 border-zinc-800 pl-8 text-zinc-300 placeholder:text-zinc-600"
          />
        </div>
      </div>

      <div className="rounded-lg border border-zinc-800 bg-zinc-900">
        <Table>
          <TableHeader>
            <TableRow className="border-zinc-800 hover:bg-transparent">
              <TableHead className="text-zinc-400">Название</TableHead>
              <TableHead className="text-zinc-400">Бренд / Модель</TableHead>
              <TableHead className="text-zinc-400">Цена</TableHead>
              <TableHead className="text-zinc-400">Наличие</TableHead>
              <TableHead className="text-zinc-400">Статус</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {productsWithInfo.map((product) => (
              <TableRow
                key={product.id}
                className="border-zinc-800 hover:bg-zinc-800/50"
              >
                <TableCell>
                  <Link
                    href={`/admin/products/${product.id}`}
                    className="font-medium text-zinc-200 hover:text-zinc-100 hover:underline"
                  >
                    {product.name}
                  </Link>
                </TableCell>
                <TableCell className="text-zinc-400">
                  {product.brandName} / {product.modelName}
                </TableCell>
                <TableCell className="text-zinc-300">
                  {formatPrice(product.base_price)}
                </TableCell>
                <TableCell>
                  <span
                    className={
                      product.totalStock > 10
                        ? "text-emerald-400"
                        : product.totalStock > 0
                          ? "text-yellow-400"
                          : "text-red-400"
                    }
                  >
                    {product.totalStock} шт.
                  </span>
                  <span className="ml-1 text-zinc-600">
                    ({product.variantCount} вар.)
                  </span>
                </TableCell>
                <TableCell>
                  {product.is_active ? (
                    <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-400">
                      Активен
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full bg-zinc-500/15 px-2 py-0.5 text-xs font-medium text-zinc-400">
                      Скрыт
                    </span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
