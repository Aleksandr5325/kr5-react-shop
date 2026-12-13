import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import CartPage from './pages/CartPage'
import CatalogPage from './pages/CatalogPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import OrderPage from './pages/OrderPage'
import ProductPage from './pages/ProductPage'

const ADDED_COUNT_STORAGE_KEY = 'kr5-react-shop-added-count'

function App() {
  const [addedCount, setAddedCount] = useState(() => {
    try {
      const count = Number(localStorage.getItem(ADDED_COUNT_STORAGE_KEY))
      return Number.isSafeInteger(count) && count >= 0 ? count : 0
    } catch {
      return 0
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(ADDED_COUNT_STORAGE_KEY, String(addedCount))
    } catch {
      // Если хранилище недоступно, счётчик работает в памяти страницы.
    }
  }, [addedCount])

  function handleAddToCart(product) {
    console.log(`Товар добавлен: ${product.title}`)
    setAddedCount((prevCount) => prevCount + 1)
  }

  return (
    <div className="app">
      <Header addedCount={addedCount} />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/catalog"
            element={<CatalogPage addedCount={addedCount} onAddToCart={handleAddToCart} />}
          />
          <Route path="/catalog/:productId" element={<ProductPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/cart" element={<CartPage addedCount={addedCount} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
