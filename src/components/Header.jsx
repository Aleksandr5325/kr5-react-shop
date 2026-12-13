import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <header>
      <div className="site-header">
        <div className="site-header__inner">
          <h1>MellShop</h1>
          <p>Магазин мягких игрушек</p>
        </div>
      </div>
      <nav className="site-nav" aria-label="Основная навигация">
        <NavLink to="/" end>Главная</NavLink>
        <NavLink to="/catalog">Каталог</NavLink>
        <NavLink to="/order">Заявка</NavLink>
        <NavLink to="/cart">Корзина</NavLink>
      </nav>
    </header>
  )
}

export default Header
