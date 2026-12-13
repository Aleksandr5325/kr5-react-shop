import { Alert, Button, CircularProgress, Stack } from '@mui/material'

function LoadingState({ isLoading, error, reload }) {
  if (isLoading) {
    return (
      <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }} role="status">
        <CircularProgress size={24} aria-label="Загрузка данных" />
        <span>Загрузка данных…</span>
      </Stack>
    )
  }

  return (
    <Alert severity="error" action={<Button color="inherit" onClick={reload}>Повторить загрузку</Button>}>
      {error}
    </Alert>
  )
}

export default LoadingState
