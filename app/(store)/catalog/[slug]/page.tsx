import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { getProductBySlug, getProductVariants } from "@/lib/data/products"
import {
  getGenerationById,
  getModelById,
  getBrandById,
} from "@/lib/data/cars"
import { SITE_NAME, SITE_URL } from "@/lib/constants"
import { formatPrice } from "@/lib/utils"
import { ProductGallery } from "@/components/catalog/product-gallery"
import { ProductDetail } from "@/components/catalog/product-detail"
import { ChevronRight } from "lucide-react"

type Props = {
  params: Promise<{ slug: string }>
}

async function getProductData(slug: string) {
  const product = await getProductBySlug(slug)
  if (!product) return null

  const [variants, generation] = await Promise.all([
    getProductVariants(product.id),
    getGenerationById(product.generation_id),
  ])

  const model = generation ? await getModelById(generation.model_id) : null
  const brand = model ? await getBrandById(model.brand_id) : null

  return { product, variants, generation, model, brand }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const data = await getProductData(slug)

  if (!data) {
    return { title: `Товар не найден | ${SITE_NAME}` }
  }

  const { product, brand, model } = data
  const brandModel = [brand?.name, model?.name].filter(Boolean).join(" ")

  return {
    title: `${product.name} | ${SITE_NAME}`,
    description: product.description.slice(0, 160),
    openGraph: {
      title: product.name,
      description: product.description.slice(0, 160),
      type: "website",
      url: `${SITE_URL}/catalog/${slug}`,
    },
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const data = await getProductData(slug)

  if (!data) {
    notFound()
  }

  const { product, variants, generation, model, brand } = data

  // Schema.org Product JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    brand: brand
      ? { "@type": "Brand", name: brand.name }
      : undefined,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "RUB",
      lowPrice: Math.min(...variants.map((v) => v.price)),
      highPrice: Math.max(...variants.map((v) => v.price)),
      offerCount: variants.length,
      availability: variants.some((v) => v.stock_quantity > 0)
        ? "https://schema.org/InStock"
        : "https://schema.org/PreOrder",
    },
    url: `${SITE_URL}/catalog/${slug}`,
  }

  // BreadcrumbList JSON-LD
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Главная",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Каталог",
        item: `${SITE_URL}/catalog`,
      },
      ...(brand
        ? [
            {
              "@type": "ListItem",
              position: 3,
              name: brand.name,
              item: `${SITE_URL}/catalog?brand=${brand.slug}`,
            },
          ]
        : []),
      ...(brand && model
        ? [
            {
              "@type": "ListItem",
              position: 4,
              name: model.name,
              item: `${SITE_URL}/catalog?brand=${brand.slug}&model=${model.slug}`,
            },
          ]
        : []),
      {
        "@type": "ListItem",
        position: brand && model ? 5 : 3,
        name: product.name,
        item: `${SITE_URL}/catalog/${slug}`,
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-1.5 text-sm text-muted-foreground overflow-x-auto">
          <Link href="/" className="shrink-0 hover:text-foreground transition-colors">
            Главная
          </Link>
          <ChevronRight className="size-3.5 shrink-0" />
          <Link
            href="/catalog"
            className="shrink-0 hover:text-foreground transition-colors"
          >
            Каталог
          </Link>
          {brand && (
            <>
              <ChevronRight className="size-3.5 shrink-0" />
              <Link
                href={`/catalog?brand=${brand.slug}`}
                className="shrink-0 hover:text-foreground transition-colors"
              >
                {brand.name}
              </Link>
            </>
          )}
          {brand && model && (
            <>
              <ChevronRight className="size-3.5 shrink-0" />
              <Link
                href={`/catalog?brand=${brand.slug}&model=${model.slug}`}
                className="shrink-0 hover:text-foreground transition-colors"
              >
                {model.name}
              </Link>
            </>
          )}
          <ChevronRight className="size-3.5 shrink-0" />
          <span className="text-foreground truncate">{product.name}</span>
        </nav>

        {/* Main content: 2-column layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Left: Gallery */}
          <ProductGallery productName={product.name} />

          {/* Right: Product info */}
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground lg:text-3xl">
                {product.name}
              </h1>
              {brand && model && generation && (
                <p className="mt-2 text-sm text-muted-foreground">
                  {brand.name} {model.name} {generation.name}
                </p>
              )}
            </div>

            <ProductDetail product={product} variants={variants} />
          </div>
        </div>

        {/* Description */}
        <div className="mt-16 max-w-3xl">
          <h2 className="text-xl font-bold text-foreground mb-4">Описание</h2>
          <div className="prose prose-invert prose-sm max-w-none">
            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
