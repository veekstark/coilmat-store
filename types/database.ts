export interface Brand {
  id: string
  name: string
  slug: string
  logo_url: string | null
  created_at: string
}

export interface Model {
  id: string
  brand_id: string
  name: string
  slug: string
  created_at: string
}

export interface Generation {
  id: string
  model_id: string
  name: string
  slug: string
  year_from: number
  year_to: number | null
  created_at: string
}

export interface Product {
  id: string
  generation_id: string
  name: string
  description: string
  base_price: number
  slug: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface ProductVariant {
  id: string
  product_id: string
  color: string
  kit_type: "front" | "rear" | "full" | "trunk"
  price: number
  sku: string
  stock_quantity: number
}

export interface ProductImage {
  id: string
  product_id: string
  variant_id: string | null
  url: string
  alt: string
  sort_order: number
}

export interface Review {
  id: string
  product_id: string | null
  author_name: string
  rating: number
  text: string
  is_approved: boolean
  created_at: string
}

export interface Order {
  id: string
  user_id: string | null
  status: "pending" | "confirmed" | "paid" | "shipped" | "delivered" | "cancelled"
  total: number
  customer_name: string
  customer_phone: string
  customer_email: string
  delivery_address: string
  delivery_company: string
  tracking_number: string | null
  promo_code_id: string | null
  discount_amount: number
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  variant_id: string
  quantity: number
  price: number
}

export interface PromoCode {
  id: string
  code: string
  discount_type: "percent" | "fixed"
  discount_value: number
  valid_from: string
  valid_to: string
  usage_limit: number
  usage_count: number
  is_active: boolean
}

export interface FaqItem {
  id: string
  question: string
  answer: string
  sort_order: number
}
