import IconButton from '@mui/material/IconButton'
import FavoriteBorder from '@mui/icons-material/FavoriteBorder'
import Favorite from '@mui/icons-material/Favorite'

function FavoriteButton({ product, favoriteIds, onToggleFavorite }) {
  const selected = favoriteIds.includes(product.id)
  return (
    <IconButton
      color="primary"
      aria-label={`Избранное: ${product.title}`}
      aria-pressed={selected}
      onClick={() => onToggleFavorite(product.id)}
      sx={{ bgcolor: 'background.paper', minWidth: 44, minHeight: 44 }}
    >
      {selected ? <Favorite /> : <FavoriteBorder />}
    </IconButton>
  )
}

export default FavoriteButton
