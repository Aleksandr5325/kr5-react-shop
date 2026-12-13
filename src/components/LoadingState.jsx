import { Alert, Button, CircularProgress, Skeleton, Stack } from '@mui/material'

function LoadingState({ isLoading, error, reload }) {
  if (isLoading) {
    return (
      <Stack spacing={2} role="status">
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <CircularProgress size={24} aria-label="Загрузка данных" />
          <span>Загрузка данных…</span>
        </Stack>
        <div className="products-grid" aria-hidden="true">
          {[1, 2, 3, 4].map((id) => <Skeleton key={id} variant="rounded" height={200} />)}
        </div>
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
