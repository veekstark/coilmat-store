import { NextResponse } from "next/server"
import { updateOrderStatus } from "@/lib/data/orders"
import type { WebhookEvent } from "@/lib/yookassa/types"

export async function POST(request: Request) {
  try {
    const event: WebhookEvent = await request.json()

    if (!event?.object?.id || !event?.object?.metadata?.order_id) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 })
    }

    const { status, metadata } = event.object
    const orderId = metadata.order_id

    switch (status) {
      case "succeeded":
        await updateOrderStatus(orderId, "paid")
        break
      case "canceled":
        await updateOrderStatus(orderId, "cancelled")
        break
      case "waiting_for_capture":
        // Payment authorized but not yet captured
        break
      default:
        console.log(`Unhandled payment status: ${status}`)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Webhook processing error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
