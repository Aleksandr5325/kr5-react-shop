import { useState } from 'react'
import CatalogControls from '../components/CatalogControls'
import ProductList from '../components/ProductList'
import LoadingState from '../components/LoadingState'
import { useProducts } from './useProducts'
import { getPreparedProducts } from '../utils/productUtils'

function CatalogPage({ addedCount, onAddToCart }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortType, setSortType] = useState('default')
  const { data: products, isLoading, error, reload } = useProducts()

  if (isLoading || error) {
    return <LoadingState isLoading={isLoading} error={error} reload={reload} />
  }

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  )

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
      <ProductList products={visibleProducts} onAddToCart={onAddToCart} />
    </section>
  )
}

export default CatalogPage
