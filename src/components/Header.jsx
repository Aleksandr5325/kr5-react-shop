import { AppBar, Badge, Button, Toolbar, Typography } from '@mui/material'
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined'
import { NavLink } from 'react-router-dom'

const navItems = [
  ['/', 'Главная'],
  ['/catalog', 'Каталог'],
  ['/order', 'Заявка'],
  ['/cart', 'Корзина'],
]

function Header({ addedCount }) {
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
        </Toolbar>
      </AppBar>
    </header>
  )
}

export default Header
