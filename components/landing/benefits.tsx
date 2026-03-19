"use client"

import { motion } from "framer-motion"
import {
  Footprints,
  Filter,
  Droplets,
  EyeOff,
  Award,
  Car,
  type LucideIcon,
} from "lucide-react"

interface Benefit {
  icon: LucideIcon
  title: string
  description: string
}

const benefits: Benefit[] = [
  {
    icon: Footprints,
    title: "Не остаются следы",
    description:
      "Уникальная структура из ПВХ-нитей не позволяет обуви оставлять следы",
  },
  {
    icon: Filter,
    title: "Мусор проваливается",
    description:
      "Крошки, песок и мелкий мусор проваливаются сквозь структуру коврика",
  },
  {
    icon: Droplets,
    title: "Мыть раз в полгода",
    description:
      "Достаточно промыть водой раз в 6 месяцев — коврик как новый",
  },
  {
    icon: EyeOff,
    title: "Скрывает загрязнения",
    description:
      "Переплетённая структура визуально скрывает грязь между нитями",
  },
  {
    icon: Award,
    title: "Корейское качество",
    description:
      "Проверенный материал из Южной Кореи, популярный в Азии",
  },
  {
    icon: Car,
    title: "Идеальная посадка",
    description:
      "Коврики изготавливаются по лекалам конкретного автомобиля",
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number],
    },
  },
}

export function Benefits() {
  return (
    <section id="benefits" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Почему CoilMat?
          </h2>
          <p className="text-lg text-white/40 max-w-xl mx-auto">
            Шесть причин выбрать коврики нового поколения
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.title}
                variants={cardVariants}
                className="group relative rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 transition-all duration-500 hover:border-white/[0.12] hover:bg-white/[0.04] hover:scale-[1.02]"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 blur-xl pointer-events-none" />

                <div className="relative">
                  <div className="mb-5 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary transition-colors duration-500 group-hover:bg-primary/20">
                    <Icon className="size-6" strokeWidth={1.5} />
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-2">
                    {benefit.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-white/40 group-hover:text-white/55 transition-colors duration-500">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
