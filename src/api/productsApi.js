const PRODUCTS_URL = `${import.meta.env.BASE_URL}products.json`

async function requestJson(url, options = {}) {
  const response = await fetch(url, options)
  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`)
  }
  return response.json()
}

export async function getProducts(options = {}) {
  const products = await requestJson(PRODUCTS_URL, options)
  if (!Array.isArray(products) || !products.every((product) =>
    Number.isSafeInteger(product?.id) && product.id > 0
    && typeof product.title === 'string' && Number.isFinite(product.price) && product.price >= 0
    && Number.isFinite(product.rating) && typeof product.isAvailable === 'boolean'
    && typeof product.category === 'string'
  )) {
    throw new Error('Ожидался список товаров.')
  }
  return products.map((product) => ({
    ...product,
    image: product.image?.startsWith('/') && !product.image.startsWith('//')
      ? `${import.meta.env.BASE_URL}${product.image.slice(1)}`
      : product.image,
  }))
}

export async function getProductById(productId, options = {}) {
  const products = await getProducts(options)
  return products.find((product) => product.id === Number(productId)) ?? null
}
