import { Button, Paper, Typography } from '@mui/material'
import { Link, useParams } from 'react-router-dom'
import { categoryNames } from '../data/categories'
import LoadingState from '../components/LoadingState'
import { useProducts } from './useProducts'

function ProductPage() {
  const { productId } = useParams()
  const { data: product, isLoading, error, reload } = useProducts(productId)

  if (isLoading || error) {
    return <LoadingState isLoading={isLoading} error={error} reload={reload} />
  }

  if (!product) {
    return (
      <Paper component="section" variant="outlined" className="page-panel">
        <Typography component="h2" fontWeight={700}>Товар не найден</Typography>
        <p>Проверь адрес или выбери другую игрушку.</p>
        <Button component={Link} variant="contained" to="/catalog">Вернуться в каталог</Button>
      </Paper>
    )
  }

  return (
    <section>
      <Link className="back-link" to="/catalog">← Назад в каталог</Link>
      <Paper component="article" variant="outlined" className="page-panel product-details">
        {product.image && (
          <img src={product.image} alt={product.alt} width="480" height="480" />
        )}
        <div>
          <Typography component="h2" fontWeight={700}>{product.title}</Typography>
          <p>{product.description}</p>
          <dl>
            <dt>Категория</dt>
            <dd>{categoryNames[product.category]}</dd>
            <dt>Рейтинг</dt>
            <dd>{product.rating.toLocaleString('ru-RU')}</dd>
            <dt>Статус</dt>
            <dd>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</dd>
          </dl>
          <p className="product-card__price">
            {product.price.toLocaleString('ru-RU')} ₽
            {product.oldPrice && <s>{product.oldPrice.toLocaleString('ru-RU')} ₽</s>}
          </p>
          <Button component={Link} variant="contained" to="/order">Оставить заявку</Button>
        </div>
      </Paper>
    </section>
  )
}

export default ProductPage
