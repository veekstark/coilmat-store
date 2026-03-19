import type { FaqItem } from "@/types/database"
import faqData from "./mock/faq.json"

export async function getFaqItems(): Promise<FaqItem[]> {
  return (faqData as FaqItem[]).sort((a, b) => a.sort_order - b.sort_order)
}
