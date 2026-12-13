const PRODUCTS_URL = '/products.json'

async function requestJson(url, options = {}) {
  const response = await fetch(url, options)
  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`)
  }
  return response.json()
}

export async function getProducts(options = {}) {
  const products = await requestJson(PRODUCTS_URL, options)
  if (!Array.isArray(products)) {
    throw new Error('Ожидался список товаров.')
  }
  return products
}

export async function getProductById(productId, options = {}) {
  const products = await getProducts(options)
  return products.find((product) => product.id === Number(productId)) ?? null
}
