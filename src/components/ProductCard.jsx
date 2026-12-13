import { Button, Card, CardActions, CardContent, CardMedia, Chip, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

import FavoriteButton from './FavoriteButton'
import { formatMoney } from '../utils/cart'

function ProductCard({ product, onAddToCart, favoriteIds, onToggleFavorite }) {
  const productPath = `/catalog/${product.id}`

  return (
    <Card component="article" className="product-card" variant="outlined">
      {product.image && (
        <CardMedia
          component="img"
          className="product-card__image"
          src={product.image}
          alt={product.alt}
          width="480"
          height="480"
        />
      )}
      {product.badge && <Chip className="product-card__badge" label={product.badge} size="small" color="primary" />}
      <div className="product-card__favorite">
        <FavoriteButton {...{ product, favoriteIds, onToggleFavorite }} />
      </div>
      <CardContent className="product-card__body" sx={{ pb: 1 }}>
        <div className="product-card__heading">
          <Typography component="h3" fontWeight={700}><Link to={productPath}>{product.title}</Link></Typography>
          <span className="product-card__rating">
            <span aria-hidden="true">★</span>
            <span className="visually-hidden">Рейтинг </span>
            {product.rating.toLocaleString('ru-RU')}
          </span>
        </div>
        <p className="product-card__description">{product.description}</p>
        <div className="product-card__footer">
          <p className="product-card__price">
            {formatMoney(Math.round(product.price * 100))}
            {product.oldPrice && <s>{formatMoney(Math.round(product.oldPrice * 100))}</s>}
          </p>
          <p className="product-card__status">
            {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
          </p>
        </div>
      </CardContent>
      <CardActions className="product-card__actions" disableSpacing sx={{ px: 2, pb: 2 }}>
        <Button variant="outlined" component={Link} to={productPath}>Подробнее</Button>
        <Button
          variant="contained"
          type="button"
          disabled={!product.isAvailable}
          onClick={() => onAddToCart(product)}
        >
          {product.isAvailable ? 'Добавить' : 'Недоступно'}
        </Button>
      </CardActions>
    </Card>
  )
}

export default ProductCard
