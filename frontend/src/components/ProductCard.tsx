import '../styles/styles.css' 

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
  return (
    <div className="product-card">
      <img 
        src={typeof product.image === 'string' ? product.image : URL.createObjectURL(product.image)} 
        alt={product.name} 
        className="product-image" 
      />
      <h3 className="product-name">{product.name}</h3>
      <p className="product-description">{product.description}</p>
      <span className="product-price">${product.price}</span>
    </div>
  )
}
