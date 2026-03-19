import type { Order, OrderItem } from "@/types/database"

const orders: Order[] = []

export async function createOrder(data: {
  customerName: string
  customerPhone: string
  customerEmail: string
  deliveryAddress: string
  deliveryCompany: string
  items: { variantId: string; quantity: number; price: number }[]
  total: number
  promoCodeId?: string
  discountAmount?: number
}): Promise<Order> {
  const order: Order = {
    id: crypto.randomUUID(),
    user_id: null,
    status: "pending",
    total: data.total,
    customer_name: data.customerName,
    customer_phone: data.customerPhone,
    customer_email: data.customerEmail,
    delivery_address: data.deliveryAddress,
    delivery_company: data.deliveryCompany,
    tracking_number: null,
    promo_code_id: data.promoCodeId || null,
    discount_amount: data.discountAmount || 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
  orders.push(order)
  return order
}

export async function getOrderById(id: string): Promise<Order | null> {
  return orders.find((o) => o.id === id) || null
}

export async function updateOrderStatus(
  id: string,
  status: Order["status"],
  trackingNumber?: string
): Promise<Order | null> {
  const order = orders.find((o) => o.id === id)
  if (!order) return null
  order.status = status
  if (trackingNumber) order.tracking_number = trackingNumber
  order.updated_at = new Date().toISOString()
  return order
}

export async function getAllOrders(): Promise<Order[]> {
  return [...orders].sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  )
}
