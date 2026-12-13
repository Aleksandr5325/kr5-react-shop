import { lazy, Suspense, useMemo } from 'react'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import { useStoredState } from './hooks/useStoredState'
import { createShopTheme } from './theme/muiTheme'
import { PROMO_CODE, restoreCart, updateQuantity } from './utils/cart'
import LoadingState from './components/LoadingState'

const CatalogPage = lazy(() => import('./pages/CatalogPage'))
const ProductPage = lazy(() => import('./pages/ProductPage'))
const CartPage = lazy(() => import('./pages/CartPage'))
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'))
const FavoritesPage = lazy(() => import('./pages/FavoritesPage'))

function App() {
  const [cart, setCart] = useStoredState('mellshop-cart-v2', [], restoreCart)
  const [promoCode, setPromoCode] = useStoredState('mellshop-promo', '', (value) => (
    value === PROMO_CODE ? value : ''
  ))
  const [favoriteIds, setFavoriteIds] = useStoredState('mellshop-favorites', [], (value) => (
    Array.isArray(value) ? [...new Set(value.filter((id) => Number.isSafeInteger(id) && id > 0))] : []
  ))
  const [mode, setMode] = useStoredState('mellshop-mode', 'light', (value) => (
    value === 'dark' ? 'dark' : 'light'
  ))
  const theme = useMemo(() => createShopTheme(mode), [mode])
  const addedCount = cart.reduce((total, item) => total + item.quantity, 0)

  function changeQuantity(id, amount) {
    setCart((items) => updateQuantity(items, id, amount))
  }

  function addToCart(product) {
    if (product.isAvailable) changeQuantity(product.id, 1)
  }

  function toggleFavorite(id) {
    setFavoriteIds((ids) => ids.includes(id) ? ids.filter((entry) => entry !== id) : [...ids, id])
  }

  function completeOrder() {
    setCart([])
    setPromoCode('')
  }

  const productActions = { favoriteIds, onToggleFavorite: toggleFavorite, onAddToCart: addToCart }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="app">
        <Header addedCount={addedCount} mode={mode}
          onToggleTheme={() => setMode(mode === 'light' ? 'dark' : 'light')} />
        <main className="app-main">
          <Suspense fallback={<LoadingState isLoading />}>
            <Routes>
              <Route path="/" element={<HomePage {...productActions} />} />
              <Route path="/catalog" element={<CatalogPage {...productActions} addedCount={addedCount} />} />
              <Route path="/category/:categoryId"
                element={<CatalogPage {...productActions} addedCount={addedCount} />} />
              <Route path="/catalog/:productId" element={<ProductPage {...productActions} />} />
              <Route path="/favorites" element={<FavoritesPage {...productActions} />} />
              <Route path="/order" element={<CheckoutPage {...{ cart, promoCode }} onOrderComplete={completeOrder} />} />
              <Route path="/cart" element={<CartPage {...{ cart, promoCode }}
                onChangeQuantity={changeQuantity} onPromoChange={setPromoCode}
                onRemove={(id) => setCart((items) => items.filter((item) => item.id !== id))} />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </ThemeProvider>
  )
}

export default App
