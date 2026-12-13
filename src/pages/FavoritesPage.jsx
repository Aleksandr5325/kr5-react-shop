import { Alert, Button, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import LoadingState from '../components/LoadingState'
import ProductList from '../components/ProductList'
import { useProducts } from './useProducts'

function FavoriteProducts({ favoriteIds, onToggleFavorite, onAddToCart }) {
  const { data, isLoading, error, reload } = useProducts()
  if (isLoading || error) return <LoadingState {...{ isLoading, error, reload }} />

  const products = data.filter((product) => favoriteIds.includes(product.id))
  if (!products.length) return <Alert severity="info">Сохранённых игрушек пока нет.</Alert>

  return <ProductList {...{ products, favoriteIds, onToggleFavorite, onAddToCart }} />
}

function FavoritesPage(props) {
  return (
    <section aria-labelledby="favorites-title">
      <div className="catalog-page__header">
        <Typography component="h2" id="favorites-title" fontWeight={700}>Избранное</Typography>
        <Button component={Link} to="/catalog">Перейти в каталог</Button>
      </div>
      {props.favoriteIds.length
        ? <FavoriteProducts {...props} />
        : <Alert severity="info">Добавьте игрушки в избранное через каталог.</Alert>}
    </section>
  )
}

export default FavoritesPage
