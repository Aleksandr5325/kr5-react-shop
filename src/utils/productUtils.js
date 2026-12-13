export function searchProducts(products, query) {
  const normalizedQuery = query.trim().toLowerCase()
  if (!normalizedQuery) return products

  return products.filter((product) =>
    product.title.toLowerCase().includes(normalizedQuery)
  )
}

export function filterProductsByCategory(products, category) {
  if (category === 'all') return products
  return products.filter((product) => product.category === category)
}

export function sortProducts(products, sortType) {
  const copy = [...products]
  if (sortType === 'price-asc') return copy.sort((a, b) => a.price - b.price)
  if (sortType === 'price-desc') return copy.sort((a, b) => b.price - a.price)
  if (sortType === 'title-asc') {
    return copy.sort((a, b) => a.title.localeCompare(b.title, 'ru'))
  }
  return copy
}

export function getPreparedProducts(products, query, category, sortType) {
  const matches = searchProducts(products, query)
  const filtered = filterProductsByCategory(matches, category)
  return sortProducts(filtered, sortType)
}
