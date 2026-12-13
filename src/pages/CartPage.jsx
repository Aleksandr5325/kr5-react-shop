import { useState } from 'react'
import { Alert, Button, Paper, Stack, TextField, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { formatMoney, getCartSummary, MAX_QUANTITY, PROMO_CODE } from '../utils/cart'
import LoadingState from '../components/LoadingState'
import OrderSummary from '../components/OrderSummary'
import { useProducts } from './useProducts'

function CartContents({ cart, onChangeQuantity, onRemove, promoCode, onPromoChange }) {
  const { data: products, isLoading, error, reload } = useProducts()
  const [promoInput, setPromoInput] = useState(promoCode)
  const [invalidPromo, setInvalidPromo] = useState(false)

  if (isLoading || error) return <LoadingState {...{ isLoading, error, reload }} />
  const summary = getCartSummary(cart, products, promoCode)

  function applyPromo(event) {
    event.preventDefault()
    const code = promoInput.trim().toUpperCase()
    setInvalidPromo(code !== PROMO_CODE)
    if (code === PROMO_CODE) onPromoChange(code)
  }

  return (
    <div className="cart-layout">
      <Stack component="ul" spacing={2} className="cart-lines">
        {summary.lines.map(({ id, product, quantity, lineTotal }) => {
          const title = product?.title ?? `Товар №${id}`
          return (
            <Paper key={id} component="li" variant="outlined" className="cart-line">
              {product?.image && <img src={product.image} alt="" width="72" height="72" />}
              <div>
                <Typography component="h3" fontWeight={700}>
                  {product ? <Link className="back-link" to={`/catalog/${id}`}>{title}</Link> : title}
                </Typography>
                {product?.isAvailable
                  ? <p>{formatMoney(lineTotal)}</p>
                  : <p>Товар сейчас недоступен</p>}
              </div>
              <Stack direction="row" useFlexGap sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
                <Button aria-label={`Уменьшить количество: ${title}`}
                  onClick={() => onChangeQuantity(id, -1)} sx={{ minWidth: 44 }}>−</Button>
                <span aria-label={`Количество: ${quantity}`}>{quantity}</span>
                <Button aria-label={`Увеличить количество: ${title}`}
                  disabled={!product?.isAvailable || quantity >= MAX_QUANTITY}
                  onClick={() => onChangeQuantity(id, 1)} sx={{ minWidth: 44 }}>+</Button>
                <Button color="error" aria-label={`Удалить: ${title}`} onClick={() => onRemove(id)}>
                  Удалить
                </Button>
              </Stack>
            </Paper>
          )
        })}
      </Stack>

      <Paper component="aside" variant="outlined" className="cart-summary">
        <Typography component="h3" fontWeight={700}>Ваш заказ</Typography>
        <OrderSummary summary={summary} />
        <Stack component="form" spacing={1} onSubmit={applyPromo}>
          <TextField size="small" id="promo-code" label="Промокод" value={promoInput}
            onChange={(event) => {
              setPromoInput(event.target.value)
              setInvalidPromo(false)
            }}
            error={invalidPromo} helperText={invalidPromo ? 'Промокод не найден' : undefined} />
          <Button type="submit" variant="outlined">Применить</Button>
        </Stack>
        {promoCode && <Button onClick={() => {
          onPromoChange('')
          setPromoInput('')
          setInvalidPromo(false)
        }}>Убрать промокод</Button>}
        {!summary.canOrder && <Alert severity="warning">Удалите недоступные товары перед оформлением.</Alert>}
        {summary.canOrder && (
          <Button component={Link} to="/order?from=cart" variant="contained">Оформить заявку</Button>
        )}
      </Paper>
    </div>
  )
}

function CartPage({ cart, ...actions }) {
  return (
    <section aria-labelledby="cart-title">
      <div className="catalog-page__header">
        <Typography component="h2" id="cart-title" fontWeight={700}>Корзина</Typography>
        <Button component={Link} to="/catalog">Вернуться в каталог</Button>
      </div>
      {cart.length
        ? <CartContents cart={cart} {...actions} />
        : <Alert severity="info" role="status">Корзина пуста. Добавьте игрушку из каталога.</Alert>}
    </section>
  )
}

export default CartPage
