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
      <section className="page-panel">
        <h2>Товар не найден</h2>
        <p>Проверь адрес или выбери другую игрушку.</p>
        <Link className="button-link" to="/catalog">Вернуться в каталог</Link>
      </section>
    )
  }

  return (
    <section>
      <Link className="back-link" to="/catalog">← Назад в каталог</Link>
      <article className="page-panel product-details">
        {product.image && (
          <img src={product.image} alt={product.alt} width="480" height="480" />
        )}
        <div>
          <h2>{product.title}</h2>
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
          <Link className="button-link" to="/order">Оставить заявку</Link>
        </div>
      </article>
    </section>
  )
}

export default ProductPage
