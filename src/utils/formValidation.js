export function validateOrderForm(formData) {
  const errors = {}
  const name = formData.name.trim()
  const email = formData.email.trim()
  const phone = formData.phone.trim()
  const comment = formData.comment.trim()

  if (name.length < 2) {
    errors.name = 'Введите имя не короче 2 символов.'
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Введите корректный e-mail.'
  }

  if (!/^\+?[0-9()\s-]+$/.test(phone) || !/^\d{10,15}$/.test(phone.replace(/\D/g, ''))) {
    errors.phone = 'Введите номер телефона из 10–15 цифр.'
  }

  if (comment && comment.length < 10) {
    errors.comment = 'Введите не менее 10 символов или оставьте комментарий пустым.'
  }

  return errors
}
