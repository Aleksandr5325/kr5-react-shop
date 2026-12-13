export const MAX_QUANTITY = 99
export const PROMO_CODE = 'MELL10'

const money = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export function formatMoney(kopecks) {
  return money.format(kopecks / 100)
}

export function restoreCart(saved) {
  if (!Array.isArray(saved)) return []
  const items = new Map()
  for (const item of saved) {
    if (Number.isSafeInteger(item?.id) && item.id > 0
      && Number.isSafeInteger(item.quantity) && item.quantity > 0) {
      items.set(item.id, Math.min(MAX_QUANTITY, (items.get(item.id) ?? 0) + item.quantity))
    }
  }
  return Array.from(items, ([id, quantity]) => ({ id, quantity }))
}

export function updateQuantity(cart, id, change) {
  const item = cart.find((entry) => entry.id === id)
  const quantity = Math.min(MAX_QUANTITY, (item?.quantity ?? 0) + change)

  if (quantity <= 0) return cart.filter((entry) => entry.id !== id)
  if (!item) return [...cart, { id, quantity }]
  return cart.map((entry) => (entry.id === id ? { id, quantity } : entry))
}

export function getCartSummary(cart, products, promoCode) {
  const lines = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id)
    const lineTotal = product?.isAvailable ? Math.round(product.price * 100) * item.quantity : 0
    return { ...item, product, lineTotal }
  })
  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0)
  const discount = promoCode === PROMO_CODE ? Math.round(subtotal / 10) : 0
  return {
    lines,
    subtotal,
    discount,
    total: subtotal - discount,
    canOrder: lines.length > 0 && lines.every(({ product }) => product?.isAvailable),
  }
}
