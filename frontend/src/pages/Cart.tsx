import { useCart } from '../contexts/CartContext'
import '../styles/styles.css'
import '../styles/Cart.css'

export default function Cart() {
  const { cartItems, removeFromCart, clearCart } = useCart()

  return (
    <div>
      <h1>Your Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div>
          <ul>
            {cartItems.map((item) => (
              <li key={item.id}>
                <img src={item.image} alt={item.name} width={100} />
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <span>Quantity: {item.quantity}</span>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </li>
            ))}
          </ul>
          <button onClick={clearCart}>Clear Cart</button>
        </div>
      )}
    </div>
  )
}
