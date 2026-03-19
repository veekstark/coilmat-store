export function reachGoal(goal: string, params?: Record<string, unknown>) {
  const id = process.env.NEXT_PUBLIC_METRIKA_ID
  if (typeof window !== "undefined" && id && (window as any).ym) {
    ;(window as any).ym(Number(id), "reachGoal", goal, params)
  }
}

// Predefined goals
export const goals = {
  viewCatalog: () => reachGoal("view_catalog"),
  addToCart: (productId: string) => reachGoal("add_to_cart", { productId }),
  beginCheckout: () => reachGoal("begin_checkout"),
  purchase: (orderId: string, total: number) =>
    reachGoal("purchase", { orderId, total }),
}
