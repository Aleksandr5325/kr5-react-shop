import { useEffect, useState } from 'react'
import { Alert, Button, Paper, Typography } from '@mui/material'
import FormField from '../components/FormField'
import { validateOrderForm } from '../utils/formValidation'

const ORDER_DRAFT_STORAGE_KEY = 'kr5-react-shop-order-draft'
const initialFormData = { name: '', email: '', phone: '', comment: '' }

function OrderPage() {
  const [formData, setFormData] = useState(initialFormData)
  const [draftLoaded, setDraftLoaded] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formMessage, setFormMessage] = useState('')
  const [storageError, setStorageError] = useState(false)
  const errors = validateOrderForm(formData)

  useEffect(() => {
    try {
      const savedDraft = localStorage.getItem(ORDER_DRAFT_STORAGE_KEY)
      if (savedDraft) {
        const draft = JSON.parse(savedDraft)
        const restored = { ...initialFormData }
        for (const key of Object.keys(restored)) {
          if (typeof draft?.[key] === 'string') restored[key] = draft[key]
        }
        setFormData(restored)
      }
    } catch {
      setFormData(initialFormData)
    }
    setDraftLoaded(true)
  }, [])

  useEffect(() => {
    // Сначала восстанавливаем черновик, затем разрешаем запись.
    if (!draftLoaded) return
    try {
      if (Object.values(formData).some(Boolean)) {
        localStorage.setItem(ORDER_DRAFT_STORAGE_KEY, JSON.stringify(formData))
      } else {
        localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY)
      }
      setStorageError(false)
    } catch {
      setStorageError(true)
    }
  }, [formData, draftLoaded])

  function handleFieldChange(event) {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
    setFormMessage('')
  }

  function clearDraft() {
    setFormData(initialFormData)
    setIsSubmitted(false)
    setFormMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (Object.keys(errors).length > 0) {
      setIsSubmitted(true)
      setFormMessage('Проверьте поля формы.')
      event.currentTarget.elements.namedItem(Object.keys(errors)[0]).focus()
      return
    }

    console.table(formData)
    clearDraft()
    setFormMessage('Заявка подготовлена. Данные выведены в консоль.')
  }

  return (
    <Paper component="section" variant="outlined" className="order-page" aria-labelledby="order-title">
      <Typography component="h2" id="order-title" fontWeight={700}>Заявка на консультацию</Typography>
      <p>Черновик сохраняется в этом браузере. Для учебной заявки используй вымышленные контакты.</p>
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
        {storageError && <Alert severity="warning" sx={{ gridColumn: "1 / -1" }}>Браузер не смог обновить черновик.</Alert>}
        {formMessage && <Alert severity={isSubmitted ? "error" : "success"} role="status" sx={{ gridColumn: "1 / -1" }}>{formMessage}</Alert>}
      </form>
    </Paper>
  )
}

export default OrderPage
