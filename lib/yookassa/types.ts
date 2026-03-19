export interface PaymentAmount {
  value: string
  currency: string
}

export interface PaymentConfirmation {
  type: string
  return_url?: string
  confirmation_url?: string
}

export interface PaymentRequest {
  amount: PaymentAmount
  confirmation: { type: string; return_url: string }
  capture: boolean
  description: string
  metadata?: Record<string, string>
}

export interface PaymentResponse {
  id: string
  status: "pending" | "waiting_for_capture" | "succeeded" | "canceled"
  confirmation?: { confirmation_url: string }
  amount: PaymentAmount
  paid: boolean
  metadata?: Record<string, string>
}

export interface WebhookEvent {
  type: string
  event: string
  object: PaymentResponse
}
