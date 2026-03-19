import type { Review } from "@/types/database"
import reviewsData from "./mock/reviews.json"

export async function getApprovedReviews(): Promise<Review[]> {
  return (reviewsData as Review[]).filter((r) => r.is_approved)
}

export async function getReviewsByProduct(
  productId: string
): Promise<Review[]> {
  return (reviewsData as Review[]).filter(
    (r) => r.product_id === productId && r.is_approved
  )
}
