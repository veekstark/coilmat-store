import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  getBrands,
  getAllModels,
  getAllGenerations,
} from "@/lib/data/cars"

export default async function AdminCarsPage() {
  const brands = await getBrands()
  const models = await getAllModels()
  const generations = await getAllGenerations()

  const getModelsByBrandId = (brandId: string) =>
    models.filter((m) => m.brand_id === brandId)

  const getGenerationsByModelId = (modelId: string) =>
    generations.filter((g) => g.model_id === modelId)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Автомобили</h1>
          <p className="text-sm text-zinc-500">
            {brands.length} брендов, {models.length} моделей,{" "}
            {generations.length} поколений
          </p>
        </div>
      </div>

      <Tabs defaultValue="brands">
        <TabsList>
          <TabsTrigger value="brands">
            Бренды ({brands.length})
          </TabsTrigger>
          <TabsTrigger value="models">
            Модели ({models.length})
          </TabsTrigger>
          <TabsTrigger value="generations">
            Поколения ({generations.length})
          </TabsTrigger>
        </TabsList>

        {/* Brands tab */}
        <TabsContent value="brands">
          <Card className="bg-zinc-900 ring-zinc-800">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-zinc-100">Бренды</CardTitle>
              <Button size="sm">
                <Plus className="size-4" />
                Добавить бренд
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-zinc-800 hover:bg-transparent">
                    <TableHead className="text-zinc-400">Название</TableHead>
                    <TableHead className="text-zinc-400">Slug</TableHead>
                    <TableHead className="text-zinc-400">Моделей</TableHead>
                    <TableHead className="text-zinc-400">Поколений</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {brands.map((brand) => {
                    const brandModels = getModelsByBrandId(brand.id)
                    const brandGens = brandModels.flatMap((m) =>
                      getGenerationsByModelId(m.id)
                    )
                    return (
                      <TableRow
                        key={brand.id}
                        className="border-zinc-800 hover:bg-zinc-800/50"
                      >
                        <TableCell className="font-medium text-zinc-200">
                          {brand.name}
                        </TableCell>
                        <TableCell className="font-mono text-xs text-zinc-500">
                          {brand.slug}
                        </TableCell>
                        <TableCell className="text-zinc-300">
                          {brandModels.length}
                        </TableCell>
                        <TableCell className="text-zinc-300">
                          {brandGens.length}
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Models tab */}
        <TabsContent value="models">
          <Card className="bg-zinc-900 ring-zinc-800">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-zinc-100">Модели</CardTitle>
              <Button size="sm">
                <Plus className="size-4" />
                Добавить модель
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-zinc-800 hover:bg-transparent">
                    <TableHead className="text-zinc-400">Бренд</TableHead>
                    <TableHead className="text-zinc-400">Модель</TableHead>
                    <TableHead className="text-zinc-400">Slug</TableHead>
                    <TableHead className="text-zinc-400">Поколений</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {models.map((model) => {
                    const brand = brands.find((b) => b.id === model.brand_id)
                    const modelGens = getGenerationsByModelId(model.id)
                    return (
                      <TableRow
                        key={model.id}
                        className="border-zinc-800 hover:bg-zinc-800/50"
                      >
                        <TableCell className="text-zinc-400">
                          {brand?.name ?? "—"}
                        </TableCell>
                        <TableCell className="font-medium text-zinc-200">
                          {model.name}
                        </TableCell>
                        <TableCell className="font-mono text-xs text-zinc-500">
                          {model.slug}
                        </TableCell>
                        <TableCell className="text-zinc-300">
                          {modelGens.length}
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Generations tab */}
        <TabsContent value="generations">
          <Card className="bg-zinc-900 ring-zinc-800">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-zinc-100">Поколения</CardTitle>
              <Button size="sm">
                <Plus className="size-4" />
                Добавить поколение
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-zinc-800 hover:bg-transparent">
                    <TableHead className="text-zinc-400">Бренд</TableHead>
                    <TableHead className="text-zinc-400">Модель</TableHead>
                    <TableHead className="text-zinc-400">Поколение</TableHead>
                    <TableHead className="text-zinc-400">Годы</TableHead>
                    <TableHead className="text-zinc-400">Slug</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {generations.map((gen) => {
                    const model = models.find((m) => m.id === gen.model_id)
                    const brand = model
                      ? brands.find((b) => b.id === model.brand_id)
                      : null
                    return (
                      <TableRow
                        key={gen.id}
                        className="border-zinc-800 hover:bg-zinc-800/50"
                      >
                        <TableCell className="text-zinc-400">
                          {brand?.name ?? "—"}
                        </TableCell>
                        <TableCell className="text-zinc-400">
                          {model?.name ?? "—"}
                        </TableCell>
                        <TableCell className="font-medium text-zinc-200">
                          {gen.name}
                        </TableCell>
                        <TableCell className="text-zinc-300">
                          {gen.year_from}–{gen.year_to ?? "н.в."}
                        </TableCell>
                        <TableCell className="font-mono text-xs text-zinc-500">
                          {gen.slug}
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
