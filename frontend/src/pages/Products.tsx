import { useEffect, useState } from 'react'
import api from '../api/api'
import ProductCard from '../components/ProductCard'
import '../styles/styles.css'
import '../styles/Products.css'

type Product = {
  id: number
  name: string
  description: string
  image: string
  price: number
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    api.get('products').then((res) => setProducts(res.data))
  }, [])

  return (
    <div>
      <h1>Our Products</h1>
      <div className="product-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
