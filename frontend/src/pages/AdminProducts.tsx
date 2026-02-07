import { useState, useEffect } from 'react'
import api from '../api/api'
import ProductCard from '../components/ProductCard'
import '../styles/styles.css'
import '../styles/AdminProducts.css'

type Product = {
  id: number
  name: string
  description: string
  image: File | string
  price: number
}

interface NewProductState {
  name: string
  description: string
  image: File | string
}

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [newProduct, setNewProduct] = useState<NewProductState>({ 
    name: '', 
    description: '', 
    image: '' 
  })

  useEffect(() => {
    api.get('products').then((res) => setProducts(res.data))
  }, [])

  async function handleCreateProduct() {
    const formData = new FormData()
    formData.append('name', newProduct.name)
    formData.append('description', newProduct.description)
    formData.append('image', newProduct.image)

    try {
      await api.post('products/', formData)
      const res = await api.get('products')
      setProducts(res.data)
      setNewProduct({ name: '', description: '', image: '' })
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div>
      <h1>Admin Products</h1>
      <input
        type="text"
        placeholder="Product Name"
        value={newProduct.name}
        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
      />
      <textarea
        placeholder="Product Description"
        value={newProduct.description}
        onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
      />
      <input
        type="file"
        onChange={(e) => {
          if (e.target.files?.[0]) {
            setNewProduct({ ...newProduct, image: e.target.files[0] })
          }
        }}
      />
      <button onClick={handleCreateProduct}>Add Product</button>
      <div>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}