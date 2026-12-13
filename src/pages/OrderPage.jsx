import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Alert, Button, Paper, Typography } from '@mui/material'
import OrderSummary from '../components/OrderSummary'
import { formatMoney } from '../utils/cart'
import FormField from '../components/FormField'
import { validateOrderForm } from '../utils/formValidation'

const ORDER_DRAFT_STORAGE_KEY = 'kr5-react-shop-order-draft'
const initialFormData = { name: '', email: '', phone: '', comment: '' }

function readDraft() {
  try {
    const saved = JSON.parse(localStorage.getItem(ORDER_DRAFT_STORAGE_KEY))
    return Object.fromEntries(Object.keys(initialFormData).map((field) => [
      field, typeof saved?.[field] === 'string' ? saved[field] : '',
    ]))
  } catch {
    return initialFormData
  }
}

function OrderPage({ summary, onOrderComplete }) {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [formData, setFormData] = useState(readDraft)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formMessage, setFormMessage] = useState('')
  const [receipt, setReceipt] = useState(state?.receipt ?? null)
  const errors = validateOrderForm(formData)

  useEffect(() => {
    try {
      if (Object.values(formData).some(Boolean)) {
        localStorage.setItem(ORDER_DRAFT_STORAGE_KEY, JSON.stringify(formData))
      } else {
        localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY)
      }
    } catch {
      // При недоступном хранилище форма работает в памяти страницы.
    }
  }, [formData])

  function handleFieldChange(event) {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
    setFormMessage('')
    setReceipt(null)
  }

  function clearDraft() {
    try {
      localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY)
    } catch {
      // Форма сбрасывается и при недоступном хранилище.
    }
    setFormData(initialFormData)
    setIsSubmitted(false)
    setFormMessage('')
    setReceipt(null)
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (Object.keys(errors).length > 0) {
      setIsSubmitted(true)
      setFormMessage('Проверьте поля формы.')
      event.currentTarget.elements.namedItem(Object.keys(errors)[0]).focus()
      return
    }

    const confirmation = {
      reference: globalThis.crypto.randomUUID().slice(0, 8).toUpperCase(),
      total: summary?.total,
    }

    clearDraft()
    if (summary) {
      onOrderComplete()
      navigate('/order', { replace: true, state: { receipt: confirmation } })
    } else {
      setReceipt(confirmation)
    }
  }

  return (
    <Paper component="section" variant="outlined" className="order-page" aria-labelledby="order-title">
      <Typography component="h2" id="order-title" fontWeight={700}>{summary ? 'Оформление заказа' : 'Заявка на консультацию'}</Typography>
      <p>Черновик сохраняется в этом браузере. Для учебной заявки используй вымышленные контакты.</p>
      {receipt && (
        <Alert severity="success" role="status" sx={{ mb: 2 }}>
          Учебная заявка №{receipt.reference} подготовлена.
          {receipt.total !== undefined && ` Итого ${formatMoney(receipt.total)}.`}
        </Alert>
      )}
      {summary && (
        <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
          <Typography component="h3" fontWeight={700}>Состав заказа</Typography>
          <ul>{summary.lines.map(({ id, product, quantity }) => (
            <li key={id}>{product.title} × {quantity}</li>
          ))}</ul>
          <OrderSummary summary={summary} />
          <Button component={Link} to="/cart">Изменить корзину</Button>
        </Paper>
      )}
      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <FormField
          label="Имя"
          name="name"
          value={formData.name}
          error={isSubmitted && errors.name}
          onChange={handleFieldChange}
          placeholder="Введите имя"
        />
        <FormField
          label="E-mail"
          name="email"
          type="email"
          value={formData.email}
          error={isSubmitted && errors.email}
          onChange={handleFieldChange}
          placeholder="example@mail.ru"
        />
        <FormField
          label="Телефон"
          name="phone"
          type="tel"
          value={formData.phone}
          error={isSubmitted && errors.phone}
          onChange={handleFieldChange}
          placeholder="+7 999 000-00-00"
        />
        <FormField
          label="Комментарий (необязательно)"
          name="comment"
          as="textarea"
          value={formData.comment}
          error={isSubmitted && errors.comment}
          onChange={handleFieldChange}
          placeholder="Какая игрушка тебя интересует?"
        />
        <div className="order-form__actions">
          <Button type="submit" variant="contained">Отправить заявку</Button>
          <Button type="button" variant="outlined" onClick={clearDraft}>Очистить черновик</Button>
        </div>
        {formMessage && <Alert severity="error" role="status" sx={{ gridColumn: "1 / -1" }}>{formMessage}</Alert>}
      </form>
    </Paper>
  )
}

export default OrderPage
