import { getFaqItems } from "@/lib/data/faq"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"

export async function Faq() {
  const faqItems = await getFaqItems()

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }

  return (
    <section id="faq" className="relative py-24 md:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Часто задаваемые вопросы
          </h2>
          <p className="text-lg text-white/40">
            Ответы на популярные вопросы о ковриках CoilMat
          </p>
        </div>

        <Accordion>
          {faqItems.map((item) => (
            <AccordionItem
              key={item.id}
              className="border-white/[0.06] py-2"
            >
              <AccordionTrigger className="text-base font-medium text-white hover:text-white/80 hover:no-underline py-5 [&>svg]:text-white/30">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-white/50 leading-relaxed text-[0.95rem] pb-5">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
