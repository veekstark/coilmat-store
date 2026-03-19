"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"
import reviewsData from "@/lib/data/mock/reviews.json"
import type { Review } from "@/types/database"
import { Button } from "@/components/ui/button"

const reviews = (reviewsData as Review[]).filter((r) => r.is_approved)

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`size-4 ${
            i < rating
              ? "fill-primary text-primary"
              : "fill-transparent text-white/20"
          }`}
          strokeWidth={1.5}
        />
      ))}
    </div>
  )
}

export function Reviews() {
  const scrollRef = useRef<HTMLDivElement>(null)

  function scroll(direction: "left" | "right") {
    if (!scrollRef.current) return
    const amount = 380
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    })
  }

  return (
    <section
      id="reviews"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="flex items-end justify-between mb-12 md:mb-16"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Отзывы наших клиентов
            </h2>
            <p className="text-lg text-white/40">
              Более 500 довольных автовладельцев по всей России
            </p>
          </div>

          <div className="hidden md:flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("left")}
              className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 text-white"
            >
              <ChevronLeft className="size-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("right")}
              className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 text-white"
            >
              <ChevronRight className="size-5" />
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-4 px-6 snap-x snap-mandatory scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ scrollPaddingLeft: "1.5rem" }}
        >
          {/* Left spacer for centering on large screens */}
          <div className="shrink-0 w-[max(0px,calc((100vw-72rem)/2-1.5rem))]" />

          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="shrink-0 w-[340px] snap-start"
            >
              <div className="h-full rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 flex flex-col">
                <StarRating rating={review.rating} />

                <p className="mt-4 text-sm leading-relaxed text-white/55 flex-1 line-clamp-5">
                  {review.text}
                </p>

                <div className="mt-5 pt-4 border-t border-white/[0.06]">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center text-primary text-sm font-semibold">
                      {review.author_name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">
                        {review.author_name}
                      </p>
                      <p className="text-xs text-white/30">
                        {new Date(review.created_at).toLocaleDateString(
                          "ru-RU",
                          {
                            year: "numeric",
                            month: "long",
                          }
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Right spacer */}
          <div className="shrink-0 w-6" />
        </div>
      </motion.div>
    </section>
  )
}
