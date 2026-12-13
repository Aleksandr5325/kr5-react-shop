function FormField({
  label,
  name,
  type = 'text',
  as = 'input',
  value,
  error,
  onChange,
  placeholder,
}) {
  const fieldId = `order-${name}`
  const errorId = `${fieldId}-error`
  const commonProps = {
    id: fieldId,
    name,
    value,
    onChange,
    placeholder,
    className: 'form-field__control',
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  }

  return (
    <div className="form-field">
      <label htmlFor={fieldId}>{label}</label>
      {as === 'textarea' ? (
        <textarea {...commonProps} rows="4" />
      ) : (
        <input {...commonProps} type={type} required />
      )}
      {error && <p className="form-field__error" id={errorId}>{error}</p>}
    </div>
  )
}

export default FormField
