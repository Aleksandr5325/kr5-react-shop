import { Button, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import LoadingState from '../components/LoadingState'
import ProductList from '../components/ProductList'
import { useProducts } from './useProducts'

const featuredIds = [1, 2, 4]

function FeaturedProducts(productActions) {
  const { data: products, isLoading, error, reload } = useProducts()
  if (isLoading || error) return <LoadingState {...{ isLoading, error, reload }} />
  const featured = products.filter(({ id }) => featuredIds.includes(id))
  return <ProductList products={featured} {...productActions} />
}

function HomePage(productActions) {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <div>
          <Typography component="h1" id="home-title">Мягкие игрушки MellShop</Typography>
          <p>Плюшевые зверята и любимые герои из игр, мультфильмов и мемов. Выбери игрушку себе или в подарок.</p>
          <div className="home-hero__actions">
            <Button component={Link} variant="contained" disableElevation to="/catalog">Смотреть каталог</Button>
            <Button component={Link} to="/order">Оставить заявку</Button>
          </div>
        </div>
        <img src={`${import.meta.env.BASE_URL}images/shop.webp`}
          alt="Иллюстрация магазина мягких игрушек" width="1155" height="500" />
      </section>
      <section className="home-featured" aria-labelledby="featured-title">
        <div className="home-featured__heading">
          <Typography component="h2" id="featured-title">Популярные игрушки</Typography>
          <Button component={Link} to="/catalog">Весь каталог</Button>
        </div>
        <FeaturedProducts {...productActions} />
      </section>
    </>
  )
}

export default HomePage
