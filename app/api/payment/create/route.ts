import { NextResponse } from "next/server"
import { createPayment } from "@/lib/yookassa/client"
import { getOrderById } from "@/lib/data/orders"
import { SITE_URL } from "@/lib/constants"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { orderId } = body

    if (!orderId) {
      return NextResponse.json(
        { error: "orderId is required" },
        { status: 400 }
      )
    }

    const order = await getOrderById(orderId)
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }

    const payment = await createPayment({
      amount: order.total,
      orderId: order.id,
      description: `Заказ №${order.id.slice(0, 8)} — автоковрики CoilMat`,
      returnUrl: `${SITE_URL}/checkout/success?orderId=${order.id}`,
    })

    if (!payment || !payment.confirmation?.confirmation_url) {
      return NextResponse.json(
        { error: "Failed to create payment" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      confirmationUrl: payment.confirmation.confirmation_url,
      paymentId: payment.id,
    })
  } catch (error) {
    console.error("Payment creation error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
