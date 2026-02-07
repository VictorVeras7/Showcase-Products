import '../styles/styles.css'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'

type Product = {
  id: number
  name: string
  description: string
  image: File | string  
  price: number
}

type ProductCardProps = {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { isAuthenticated } = useAuth()
  const { addToCart } = useCart()
  const navigate = useNavigate()
  const imageUrl =
    typeof product.image === 'string'
      ? product.image
      : URL.createObjectURL(product.image)

  function handleAddToCart(event: React.MouseEvent<HTMLButtonElement>) {
    event.stopPropagation()
    addToCart({
      id: product.id,
      name: product.name,
      description: product.description,
      price: Number(product.price) || 0,
      quantity: 1,
      image: imageUrl,
    })
  }

  return (
    <div
      className="product-card"
      onClick={() => navigate(`/products/${product.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          navigate(`/products/${product.id}`)
        }
      }}
    >
      <div className="product-image-wrapper">
        <img
          src={imageUrl}
          alt={product.name}
          className="product-image"
        />
      </div>
      <div className="product-card-body">
        <div className="product-text">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-description">{product.description}</p>
        </div>
        <div className="product-card-footer">
          <span className="product-price">${product.price}</span>
          {isAuthenticated && (
            <button className="add-to-cart-btn" onClick={handleAddToCart}>
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
