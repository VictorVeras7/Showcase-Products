import { useState, useEffect } from 'react'
import api from '../api/api'
import '../styles/styles.css'
import '../styles/AdminProducts.css'
import addIcon from '../assets/icon-add.svg'
import editIcon from '../assets/icon-edit.svg'
import deleteIcon from '../assets/icon-delete.svg'
import closeIcon from '../assets/icon-close.svg'

type Product = {
  id: number
  name: string
  description: string
  image: File | string
  price?: number | string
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
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [editName, setEditName] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [editImage, setEditImage] = useState<File | null>(null)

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

  function startEdit(product: Product) {
    setEditingProduct(product)
    setEditName(product.name)
    setEditDescription(product.description)
    setEditImage(null)
  }

  async function handleUpdateProduct() {
    if (!editingProduct) return
    const formData = new FormData()
    formData.append('name', editName)
    formData.append('description', editDescription)
    if (editImage) {
      formData.append('image', editImage)
    }

    try {
      await api.patch(`products/${editingProduct.id}/`, formData)
      const res = await api.get('products')
      setProducts(res.data)
      setEditingProduct(null)
    } catch (error) {
      console.error(error)
    }
  }

  async function handleDeleteProduct(productId: number) {
    const confirmed = window.confirm('Are you sure you want to delete this product?')
    if (!confirmed) return

    try {
      await api.delete(`products/${productId}/`)
      setProducts((prev) => prev.filter((product) => product.id !== productId))
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className="admin-page container">
      <div className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Manage your product catalog</p>
        </div>
      </div>

      <div className="admin-form">
        <div className="admin-form-fields">
          <input
            type="text"
            placeholder="Product Name"
            value={newProduct.name}
            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
          />
          <textarea
            placeholder="Product Description"
            value={newProduct.description}
            onChange={(e) =>
              setNewProduct({ ...newProduct, description: e.target.value })
            }
          />
          <input
            type="file"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                setNewProduct({ ...newProduct, image: e.target.files[0] })
              }
            }}
          />
        </div>
        <button className="admin-primary-btn" onClick={handleCreateProduct}>
          <img className="admin-btn-icon" src={addIcon} alt="" />
          Add Product
        </button>
      </div>

      <div className="admin-table">
        <div className="admin-table-header">
          <span>Product</span>
          <span>Price</span>
          <span>Actions</span>
        </div>
        <div className="admin-table-body">
          {products.map((product) => (
            <div className="admin-table-row" key={product.id}>
              <div className="admin-product-cell">
                <img
                  className="admin-product-image"
                  src={typeof product.image === 'string' ? product.image : ''}
                  alt={product.name}
                />
                <div>
                  <div className="admin-product-name">{product.name}</div>
                  <div className="admin-product-description">
                    {product.description}
                  </div>
                </div>
              </div>
              <div className="admin-product-price">
                {product.price !== undefined ? `$${product.price}` : '-'}
              </div>
              <div className="admin-product-actions">
                <button
                  className="admin-icon-btn"
                  type="button"
                  onClick={() => startEdit(product)}
                >
                  <img className="admin-icon" src={editIcon} alt="Edit" />
                </button>
                <button
                  className="admin-icon-btn"
                  type="button"
                  onClick={() => handleDeleteProduct(product.id)}
                >
                  <img className="admin-icon" src={deleteIcon} alt="Delete" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editingProduct && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h2>Edit Product</h2>
              <button
                className="admin-icon-btn"
                type="button"
                onClick={() => setEditingProduct(null)}
              >
                <img className="admin-icon" src={closeIcon} alt="Close" />
              </button>
            </div>
            <div className="admin-modal-body">
              <input
                type="text"
                placeholder="Product Name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
              <textarea
                placeholder="Product Description"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
              />
              <input
                type="file"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    setEditImage(e.target.files[0])
                  }
                }}
              />
            </div>
            <div className="admin-modal-actions">
              <button className="admin-primary-btn" onClick={handleUpdateProduct}>
                Save Changes
              </button>
              <button
                className="admin-secondary-btn"
                onClick={() => setEditingProduct(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}