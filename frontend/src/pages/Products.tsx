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
  const [search, setSearch] = useState('')

  useEffect(() => {
    api.get('products').then((res) => setProducts(res.data))
  }, [])

  const normalizedSearch = search.trim().toLowerCase()
  const filteredProducts = normalizedSearch
    ? products.filter((product) => {
        const name = product.name.toLowerCase()
        const description = product.description.toLowerCase()
        return (
          name.includes(normalizedSearch) || description.includes(normalizedSearch)
        )
      })
    : products

  return (
    <div className="products-page">
      <div className="products-hero">
        <h1 className="products-title">Our Products</h1>
        <p className="products-subtitle">
          Discover our curated collection of modern essentials
        </p>
      </div>
      <div className="products-controls">
        <input
          className="products-search"
          type="text"
          placeholder="Search products..."
          aria-label="Search products"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select className="products-filter" aria-label="Filter products">
          <option>All</option>
        </select>
      </div>
      <div className="product-list">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
