import { NextResponse } from "next/server"
import { z } from "zod"
import { checkoutSchema } from "@/lib/validators"
import { createOrder } from "@/lib/data/orders"

const requestSchema = checkoutSchema.extend({
  items: z.array(
    z.object({
      variantId: z.string(),
      quantity: z.number().int().positive(),
      price: z.number().positive(),
    })
  ).min(1, "Корзина пуста"),
  total: z.number().positive(),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const data = requestSchema.parse(body)

    const order = await createOrder({
      customerName: data.customerName,
      customerPhone: data.customerPhone,
      customerEmail: data.customerEmail,
      deliveryAddress: data.deliveryAddress,
      deliveryCompany: data.deliveryCompany,
      items: data.items,
      total: data.total,
    })

    return NextResponse.json({ orderId: order.id })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Некорректные данные", details: err.flatten().fieldErrors },
        { status: 400 }
      )
    }

    console.error("Checkout error:", err)
    return NextResponse.json(
      { error: "Внутренняя ошибка сервера" },
      { status: 500 }
    )
  }
}
