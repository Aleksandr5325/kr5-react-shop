import TextField from '@mui/material/TextField'

function FormField({ label, name, type = 'text', as = 'input', value, error, onChange, placeholder }) {
  const multiline = as === 'textarea'
  return (
    <TextField
      id={`order-${name}`}
      name={name}
      label={label}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      error={Boolean(error)}
      helperText={error || undefined}
      required={!multiline}
      multiline={multiline}
      minRows={multiline ? 4 : undefined}
      fullWidth
      sx={multiline ? { gridColumn: '1 / -1' } : undefined}
    />
  )
}

export default FormField
