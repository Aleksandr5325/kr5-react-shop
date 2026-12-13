import { Button, Paper, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <Paper component="section" variant="outlined" className="page-panel">
      <Typography component="h2" fontWeight={700}>404 — Страница не найдена</Typography>
      <p>Проверь адрес или выбери раздел в меню.</p>
      <Button component={Link} variant="contained" to="/">Вернуться на главную</Button>
    </Paper>
  )
}

export default NotFoundPage
