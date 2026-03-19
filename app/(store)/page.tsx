import type { Metadata } from "next"
import { Hero } from "@/components/landing/hero"
import { Benefits } from "@/components/landing/benefits"
import { Reviews } from "@/components/landing/reviews"
import { Faq } from "@/components/landing/faq"
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from "@/lib/constants"

export const metadata: Metadata = {
  title: `${SITE_NAME} — Автоковрики нового поколения из Кореи`,
  description:
    "Автоковрики Coil Mat (лапша) из Южной Кореи. Не остаются следы, мусор проваливается, мыть раз в полгода. Точная подгонка под 500+ моделей авто. Доставка по всей России.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: `${SITE_NAME} — Автоковрики нового поколения`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "ru_RU",
  },
}

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Benefits />
      <Reviews />
      <Faq />
    </main>
  )
}
