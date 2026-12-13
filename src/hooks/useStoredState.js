import { useEffect, useState } from 'react'

export function useStoredState(key, initialValue, restore) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved === null ? initialValue : restore(JSON.parse(saved))
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // При недоступном хранилище состояние работает до перезагрузки.
    }
  }, [key, value])

  return [value, setValue]
}
