export const SITE_NAME = "CoilMat"
export const SITE_DESCRIPTION = "Автоковрики нового поколения из материала Coil Mat"
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://coilmat.ru"

export const TELEGRAM_URL = "https://t.me/coilmat"
export const TELEGRAM_USERNAME = "@coilmat"
export const CONTACT_PHONE = "+7 (999) 123-45-67"
export const CONTACT_EMAIL = "info@coilmat.ru"

export const KIT_TYPES = {
  front: "Передние",
  rear: "Задние",
  full: "Полный комплект",
  trunk: "Багажник",
} as const

export const ORDER_STATUSES = {
  pending: "Ожидает оплаты",
  paid: "Оплачен",
  processing: "В обработке",
  shipped: "Отправлен",
  delivered: "Доставлен",
  cancelled: "Отменён",
} as const

export const MAT_COLORS = [
  { id: "black", name: "Чёрный", hex: "#1a1a1a" },
  { id: "gray", name: "Серый", hex: "#6b7280" },
  { id: "beige", name: "Бежевый", hex: "#d4a574" },
  { id: "brown", name: "Коричневый", hex: "#8B4513" },
  { id: "red", name: "Красный", hex: "#dc2626" },
  { id: "blue", name: "Синий", hex: "#2563eb" },
] as const

export const DELIVERY_COMPANIES = [
  "СДЭК",
  "Почта России",
  "Boxberry",
  "DPD",
] as const
