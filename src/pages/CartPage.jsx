import { Button, Paper, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

function CartPage({ addedCount }) {
  return (
    <Paper component="section" variant="outlined" className="page-panel">
      <Typography component="h2" fontWeight={700}>Корзина</Typography>
      <p>Добавлено товаров: <strong>{addedCount}</strong></p>
      <p>Пока магазин запоминает только количество добавлений. Список игрушек и расчёт суммы появятся позже.</p>
      <Button component={Link} variant="contained" to="/catalog">Вернуться в каталог</Button>
    </Paper>
  )
}

export default CartPage
