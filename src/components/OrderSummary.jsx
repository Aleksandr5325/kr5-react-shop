import { Stack, Typography } from '@mui/material'
import { formatMoney } from '../utils/cart'

function OrderSummary({ summary }) {
  return (
    <Stack spacing={0.75} component="dl" className="order-totals" aria-label="Стоимость заказа">
      <div><dt>Товары</dt><dd>{formatMoney(summary.subtotal)}</dd></div>
      {summary.discount > 0 && (
        <div><dt>Скидка MELL10</dt><dd>−{formatMoney(summary.discount)}</dd></div>
      )}
      <div>
        <Typography component="dt" fontWeight={700}>Итого</Typography>
        <Typography component="dd" fontWeight={700} role="status">{formatMoney(summary.total)}</Typography>
      </div>
    </Stack>
  )
}

export default OrderSummary
