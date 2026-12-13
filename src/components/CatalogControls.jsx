import { FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material'
import { categoryNames } from '../data/categories'

function CatalogControls({
  searchQuery,
  selectedCategory,
  sortType,
  onSearchChange,
  onCategoryChange,
  onSortChange,
}) {
  return (
    <section className="catalog-controls" aria-label="Управление каталогом">
      <TextField
        id="catalog-search"
        label="Поиск по названию"
        type="search"
        placeholder="Например, Шелли"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
        className="catalog-controls__search"
      />
      <FormControl>
        <InputLabel id="category-label">Категория</InputLabel>
        <Select id="category-filter" labelId="category-label" label="Категория"
          value={selectedCategory} onChange={(event) => onCategoryChange(event.target.value)}>
          <MenuItem value="all">Все категории</MenuItem>
          {Object.entries(categoryNames).map(([value, name]) => (
            <MenuItem key={value} value={value}>{name}</MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl>
        <InputLabel id="sort-label">Сортировка</InputLabel>
        <Select id="sort-select" labelId="sort-label" label="Сортировка"
          value={sortType} onChange={(event) => onSortChange(event.target.value)}>
          <MenuItem value="default">По умолчанию</MenuItem>
          <MenuItem value="price-asc">Сначала дешевле</MenuItem>
          <MenuItem value="price-desc">Сначала дороже</MenuItem>
          <MenuItem value="title-asc">По названию А–Я</MenuItem>
        </Select>
      </FormControl>
    </section>
  )
}

export default CatalogControls
