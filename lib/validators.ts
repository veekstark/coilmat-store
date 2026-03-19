import { z } from "zod"

export const checkoutSchema = z.object({
  customerName: z.string().min(2, "Укажите ФИО"),
  customerPhone: z.string().regex(/^\+7\d{10}$/, "Формат: +7XXXXXXXXXX"),
  customerEmail: z.string().email("Некорректный email"),
  deliveryAddress: z.string().min(5, "Укажите адрес доставки"),
  deliveryCompany: z.string().min(1, "Выберите транспортную компанию"),
  promoCode: z.string().optional(),
})

export type CheckoutFormData = z.infer<typeof checkoutSchema>

export const promoCodeSchema = z.object({
  code: z.string().min(3).max(20),
  discountType: z.enum(["percent", "fixed"]),
  discountValue: z.number().positive(),
  validFrom: z.string(),
  validTo: z.string(),
  usageLimit: z.number().int().positive(),
  isActive: z.boolean().default(true),
})
