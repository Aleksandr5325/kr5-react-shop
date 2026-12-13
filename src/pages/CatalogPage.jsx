import { useEffect, useState } from 'react'
import CatalogControls from '../components/CatalogControls'
import ProductList from '../components/ProductList'
import { products } from '../data/products'
import { getPreparedProducts } from '../utils/productUtils'

const ADDED_COUNT_STORAGE_KEY = 'kr5-react-shop-added-count'

function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortType, setSortType] = useState('default')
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

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  )

  function handleAddToCart(product) {
    console.log(`Товар добавлен: ${product.title}`)
    setAddedCount((prevCount) => prevCount + 1)
  }

  return (
    <section aria-labelledby="catalog-title">
      <div className="catalog-page__header">
        <h2 id="catalog-title">Каталог товаров</h2>
        <p role="status">Найдено товаров: <strong>{visibleProducts.length}</strong></p>
        <p role="status">Добавлено товаров: <strong>{addedCount}</strong></p>
      </div>
      <CatalogControls
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        sortType={sortType}
        onSearchChange={setSearchQuery}
        onCategoryChange={setSelectedCategory}
        onSortChange={setSortType}
      />
      <ProductList products={visibleProducts} onAddToCart={handleAddToCart} />
    </section>
  )
}

export default CatalogPage
