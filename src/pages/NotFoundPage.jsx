import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="page-panel">
      <h2>404 — Страница не найдена</h2>
      <p>Проверь адрес или выбери раздел в меню.</p>
      <Link className="button-link" to="/">Вернуться на главную</Link>
    </section>
  )
}

export default NotFoundPage
