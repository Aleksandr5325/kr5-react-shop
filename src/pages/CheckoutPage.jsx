import { Alert, Button } from '@mui/material'
import { Link, useSearchParams } from 'react-router-dom'
import LoadingState from '../components/LoadingState'
import OrderPage from './OrderPage'
import { useProducts } from './useProducts'
import { getCartSummary } from '../utils/cart'

function CartCheckout({ cart, promoCode, onOrderComplete }) {
  const { data: products, isLoading, error, reload } = useProducts()
  if (isLoading || error) return <LoadingState {...{ isLoading, error, reload }} />

  const summary = getCartSummary(cart, products, promoCode)
  if (!summary.canOrder) {
    return (
      <Alert severity="info" action={<Button component={Link} to="/cart">В корзину</Button>}>
        Для оформления выберите доступные товары.
      </Alert>
    )
  }

  return <OrderPage summary={summary} onOrderComplete={onOrderComplete} />
}

function CheckoutPage(props) {
  const [params] = useSearchParams()
  return params.get('from') === 'cart' ? <CartCheckout {...props} /> : <OrderPage />
}

export default CheckoutPage
