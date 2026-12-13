import { AppBar, Badge, Button, IconButton, Toolbar, Typography } from '@mui/material'
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined'
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined'
import LightModeOutlined from '@mui/icons-material/LightModeOutlined'
import { Link, NavLink } from 'react-router-dom'

const navItems = [
  ['/', 'Главная'],
  ['/catalog', 'Каталог'],
  ['/favorites', 'Избранное'],
  ['/order', 'Заявка'],
  ['/cart', 'Корзина'],
]

function Header({ addedCount, mode, onToggleTheme }) {
  return (
    <AppBar position="static" color="transparent" elevation={0} className="site-header">
      <Toolbar disableGutters className="site-header__inner">
        <Typography component={Link} to="/" className="site-header__brand">MellShop</Typography>
        <nav className="site-nav" aria-label="Основная навигация">
          {navItems.map(([path, label]) => (
            <Button
              key={path}
              component={NavLink}
              to={path}
              end={path === '/'}
              aria-label={path === '/cart' ? `Корзина, добавлено товаров: ${addedCount}` : undefined}
              startIcon={path === '/cart' ? (
                <Badge color="secondary" badgeContent={addedCount}>
                  <ShoppingCartOutlined />
                </Badge>
              ) : undefined}
              className={path === '/cart' ? 'site-nav__link site-nav__cart' : 'site-nav__link'}
            >
              <span className="site-nav__label">{label}</span>
            </Button>
          ))}
        </nav>
        <IconButton color="primary" onClick={onToggleTheme} className="site-header__theme"
          aria-label={mode === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему'}>
          {mode === 'light' ? <DarkModeOutlined /> : <LightModeOutlined />}
        </IconButton>
      </Toolbar>
    </AppBar>
  )
}

export default Header
