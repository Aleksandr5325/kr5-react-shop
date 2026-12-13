import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <section className="page-panel home-page">
      <div>
        <h2>Кого возьмёшь домой?</h2>
        <p>В MellShop живут плюшевые зверята и герои из игр, мультфильмов и мемов. Загляни в каталог или попроси нас помочь с выбором подарка.</p>
        <div className="home-page__actions">
          <Link className="button-link" to="/catalog">Перейти в каталог</Link>
          <Link className="button-link button-link--secondary" to="/order">Оставить заявку</Link>
        </div>
      </div>
      <img src="/images/fox.webp" alt="Рыжий плюшевый лисёнок" width="480" height="480" />
    </section>
  )
}

export default HomePage
