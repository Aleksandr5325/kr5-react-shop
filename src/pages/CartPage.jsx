import { Link } from 'react-router-dom'

function CartPage({ addedCount }) {
  return (
    <section className="page-panel">
      <h2>Корзина</h2>
      <p>Добавлено товаров: <strong>{addedCount}</strong></p>
      <p>Пока магазин запоминает только количество добавлений. Список игрушек и расчёт суммы появятся позже.</p>
      <Link className="button-link" to="/catalog">Вернуться в каталог</Link>
    </section>
  )
}

export default CartPage
