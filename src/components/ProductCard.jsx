import { Link } from 'react-router-dom'

function formatPrice(price) {
  return `${price.toLocaleString('ru-RU')} ₽`
}

function ProductCard({ product, onAddToCart }) {
  const productPath = `/catalog/${product.id}`

  return (
    <article className="product-card">
      {product.image && (
        <img
          className="product-card__image"
          src={product.image}
          alt={product.alt}
          width="480"
          height="480"
        />
      )}
      {product.badge && <span className="product-card__badge">{product.badge}</span>}
      <div className="product-card__body">
        <div className="product-card__heading">
          <h3><Link to={productPath}>{product.title}</Link></h3>
          <span className="product-card__rating">
            <span aria-hidden="true">★</span>
            <span className="visually-hidden">Рейтинг </span>
            {product.rating.toLocaleString('ru-RU')}
          </span>
        </div>
        <p className="product-card__description">{product.description}</p>
        <div className="product-card__footer">
          <p className="product-card__price">
            {formatPrice(product.price)}
            {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
          </p>
          <p className="product-card__status">
            {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
          </p>
        </div>
        <div className="product-card__actions">
          <Link className="product-card__link" to={productPath}>Подробнее</Link>
          <button
            className="product-card__button"
            type="button"
            disabled={!product.isAvailable}
            onClick={() => onAddToCart(product)}
          >
            {product.isAvailable ? 'Добавить' : 'Недоступно'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
