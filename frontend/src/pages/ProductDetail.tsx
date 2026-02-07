import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../api/api'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import backIcon from '../assets/icon-back.svg'
import '../styles/styles.css'
import '../styles/ProductDetail.css'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState<any>(null)
  const { isAuthenticated } = useAuth()
  const { addToCart } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    api.get(`products/${id}`).then((res) => setProduct(res.data))
  }, [id])

  if (!product) return <div>Loading...</div>

  return (
    <div className="product-detail-page container">
      <button
        type="button"
        className="product-detail-back"
        onClick={() => navigate(-1)}
      >
        <img src={backIcon} alt="" />
        Back
      </button>
      <div className="product-detail-card">
        <div className="product-detail-image-wrap">
          <img
            src={product.image}
            alt={product.name}
            className="product-detail-image"
          />
        </div>
        <div className="product-detail-info">
          <h1 className="product-detail-title">{product.name}</h1>
          <p className="product-detail-description">{product.description}</p>
          <div className="product-detail-footer">
            <span className="product-detail-price">${product.price}</span>
            {isAuthenticated && (
              <button
                className="add-to-cart-btn"
                onClick={() =>
                  addToCart({
                    id: product.id,
                    name: product.name,
                    description: product.description,
                    price: Number(product.price) || 0,
                    quantity: 1,
                    image: product.image,
                  })
                }
              >
                Add to Cart
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
