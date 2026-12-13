import { Button, Paper, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <Paper component="section" variant="outlined" className="page-panel home-page">
      <div>
        <Typography component="h2" fontWeight={700}>Кого возьмёшь домой?</Typography>
        <p>В MellShop живут плюшевые зверята и герои из игр, мультфильмов и мемов. Загляни в каталог или попроси нас помочь с выбором подарка.</p>
        <div className="home-page__actions">
          <Button component={Link} variant="contained" to="/catalog">Перейти в каталог</Button>
          <Button component={Link} variant="outlined" to="/order">Оставить заявку</Button>
        </div>
      </div>
      <img src={`${import.meta.env.BASE_URL}images/fox.webp`} alt="Рыжий плюшевый лисёнок" width="480" height="480" />
    </Paper>
  )
}

export default HomePage
