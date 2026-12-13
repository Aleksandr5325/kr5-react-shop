import { AppBar, Badge, Button, IconButton, Toolbar, Typography } from '@mui/material'
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined'
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined'
import LightModeOutlined from '@mui/icons-material/LightModeOutlined'
import { NavLink } from 'react-router-dom'

const navItems = [
  ['/', 'Главная'],
  ['/catalog', 'Каталог'],
  ['/favorites', 'Избранное'],
  ['/order', 'Заявка'],
  ['/cart', 'Корзина'],
]

function Header({ addedCount, mode, onToggleTheme }) {
  return (
    <header>
      <div className="site-header">
        <div className="site-header__inner">
          <Typography component="h1">MellShop</Typography>
          <Typography>Магазин мягких игрушек</Typography>
        </div>
      </div>
      <AppBar position="static" color="transparent" elevation={0} component="nav" aria-label="Основная навигация">
        <Toolbar disableGutters sx={{ flexWrap: 'wrap', gap: 1, py: 1.5 }}>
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
              sx={{ '&.active': { bgcolor: 'primary.main', color: 'primary.contrastText' } }}
            >
              {label}
            </Button>
          ))}
          <IconButton color="primary" onClick={onToggleTheme} sx={{ ml: 'auto', minHeight: 44, minWidth: 44 }}
            aria-label={mode === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему'}>
            {mode === 'light' ? <DarkModeOutlined /> : <LightModeOutlined />}
          </IconButton>
        </Toolbar>
      </AppBar>
    </header>
  )
}

export default Header
