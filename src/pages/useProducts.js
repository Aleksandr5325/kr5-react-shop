import { useEffect, useState } from 'react'
import { getProductById, getProducts } from '../api/productsApi'

export function useProducts(productId) {
  const [result, setResult] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    async function loadProducts() {
      try {
        const data = productId === undefined
          ? await getProducts({ signal })
          : await getProductById(productId, { signal })

        if (!signal.aborted) {
          setResult({ productId, reloadKey, data, error: '' })
        }
      } catch (error) {
        if (signal.aborted || error.name === 'AbortError') return
        setResult({ productId, reloadKey, data: null, error: 'Не удалось загрузить данные.' })
      }
    }

    loadProducts()
    return () => controller.abort()
  }, [productId, reloadKey])

  // При смене адреса или повторной попытке предыдущий ответ уже не подходит.
  const isLoading = !result || result.productId !== productId || result.reloadKey !== reloadKey

  function reload() {
    setReloadKey((previous) => previous + 1)
  }

  return { isLoading, error: result?.error, data: result?.data, reload }
}
