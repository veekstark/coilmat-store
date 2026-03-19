import type { PaymentResponse } from "./types"

const YOOKASSA_API_URL = "https://api.yookassa.ru/v3"

export async function createPayment(data: {
  amount: number
  orderId: string
  description: string
  returnUrl: string
}): Promise<PaymentResponse | null> {
  const shopId = process.env.YOOKASSA_SHOP_ID
  const secretKey = process.env.YOOKASSA_SECRET_KEY

  if (!shopId || !secretKey) {
    console.warn("YooKassa credentials not configured, using mock mode")
    return {
      id: `mock_${Date.now()}`,
      status: "pending",
      paid: false,
      confirmation: { confirmation_url: data.returnUrl },
      amount: { value: data.amount.toFixed(2), currency: "RUB" },
    }
  }

  const idempotencyKey = crypto.randomUUID()

  const response = await fetch(`${YOOKASSA_API_URL}/payments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotence-Key": idempotencyKey,
      Authorization: `Basic ${Buffer.from(`${shopId}:${secretKey}`).toString("base64")}`,
    },
    body: JSON.stringify({
      amount: { value: data.amount.toFixed(2), currency: "RUB" },
      confirmation: { type: "redirect", return_url: data.returnUrl },
      capture: true,
      description: data.description,
      metadata: { order_id: data.orderId },
    }),
  })

  if (!response.ok) {
    console.error("YooKassa error:", await response.text())
    return null
  }

  return response.json()
}

export async function getPayment(
  paymentId: string
): Promise<PaymentResponse | null> {
  const shopId = process.env.YOOKASSA_SHOP_ID
  const secretKey = process.env.YOOKASSA_SECRET_KEY

  if (!shopId || !secretKey) return null

  const response = await fetch(`${YOOKASSA_API_URL}/payments/${paymentId}`, {
    headers: {
      Authorization: `Basic ${Buffer.from(`${shopId}:${secretKey}`).toString("base64")}`,
    },
  })

  if (!response.ok) return null
  return response.json()
}
