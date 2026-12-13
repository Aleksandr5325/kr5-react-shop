import Alert from '@mui/material/Alert'
import ProductCard from './ProductCard'

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return <Alert severity="info" role="status">По выбранным условиям товары не найдены.</Alert>
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  )
}

export default ProductList
