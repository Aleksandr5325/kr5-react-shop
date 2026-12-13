import { useState } from 'react'
import { Button, Pagination, Stack } from '@mui/material'
import { Link, useNavigate, useParams } from 'react-router-dom'
import CatalogControls from '../components/CatalogControls'
import ProductList from '../components/ProductList'
import LoadingState from '../components/LoadingState'
import { categoryNames } from '../data/categories'
import { useProducts } from './useProducts'
import { getPreparedProducts } from '../utils/productUtils'
import NotFoundPage from './NotFoundPage'

const PAGE_SIZE = 4

function Catalog({ addedCount, categoryId, ...productActions }) {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(categoryId ?? 'all')
  const [sortType, setSortType] = useState('default')
  const [page, setPage] = useState(1)
  const { data: products, isLoading, error, reload } = useProducts()

  if (isLoading || error) return <LoadingState {...{ isLoading, error, reload }} />
  const visibleProducts = getPreparedProducts(products, searchQuery, selectedCategory, sortType)
  const pageCount = Math.ceil(visibleProducts.length / PAGE_SIZE)
  const pageProducts = visibleProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function changeCategory(value) {
    if (categoryId && value !== categoryId) {
      navigate(value === 'all' ? '/catalog' : `/category/${value}`)
      return
    }
    setSelectedCategory(value)
    setPage(1)
  }

  return (
    <section aria-labelledby="catalog-title">
      <div className="catalog-page__header">
        <h2 id="catalog-title">{categoryId ? categoryNames[categoryId] : 'Каталог товаров'}</h2>
        <p role="status">Найдено товаров: <strong>{visibleProducts.length}</strong></p>
        <p role="status">В корзине: <strong>{addedCount}</strong></p>
      </div>
      <Stack component="nav" direction="row" useFlexGap aria-label="Страницы категорий"
        className="catalog-categories">
        <Button component={Link} to="/catalog" variant={!categoryId ? 'contained' : 'text'} disableElevation
          aria-current={!categoryId ? 'page' : undefined}>Все игрушки</Button>
        {Object.entries(categoryNames).map(([id, name]) => (
          <Button key={id} component={Link} to={`/category/${id}`}
            aria-current={id === categoryId ? 'page' : undefined}
            variant={id === categoryId ? 'contained' : 'text'} disableElevation>{name}</Button>
        ))}
      </Stack>
      <CatalogControls
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        sortType={sortType}
        onSearchChange={(value) => { setSearchQuery(value); setPage(1) }}
        onCategoryChange={changeCategory}
        onSortChange={(value) => { setSortType(value); setPage(1) }}
      />
      <ProductList products={pageProducts} {...productActions} />
      {pageCount > 1 && <Pagination count={pageCount} page={page} color="primary" sx={{ mt: 2 }}
        aria-label="Страницы каталога"
        getItemAriaLabel={(type, number) => ({
          page: `Страница ${number}`, previous: 'Предыдущая страница', next: 'Следующая страница',
        }[type])}
        onChange={(_, number) => setPage(number)} />}
    </section>
  )
}

function CatalogPage(props) {
  const { categoryId } = useParams()
  if (categoryId && !Object.hasOwn(categoryNames, categoryId)) return <NotFoundPage />
  return <Catalog key={categoryId ?? 'catalog'} categoryId={categoryId} {...props} />
}

export default CatalogPage
