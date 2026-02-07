import { useCart } from '../contexts/CartContext'
import '../styles/styles.css'
import '../styles/Cart.css'

export default function Cart() {
  const { cartItems, removeFromCart, clearCart } = useCart()
  const getPrice = (price: number | string) =>
    typeof price === 'number' ? price : Number(price) || 0
  const subtotal = cartItems.reduce(
    (total, item) => total + getPrice(item.price) * item.quantity,
    0
  )
  const tax = subtotal * 0.1
  const total = subtotal + tax

  return (
    <div className="cart-page container">
      <div className="cart-header">
        <div>
          <h1 className="cart-title">Shopping Cart</h1>
          <p className="cart-subtitle">
            {cartItems.length} item{cartItems.length === 1 ? '' : 's'} in your cart
          </p>
        </div>
        {cartItems.length > 0 && (
          <button className="cart-clear" onClick={clearCart}>
            Clear Cart
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="cart-empty">Your cart is empty</div>
      ) : (
        <div className="cart-content">
          <div className="cart-list">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="cart-item-description">{item.description}</p>
                  <span className="cart-item-quantity">
                    Qty: {item.quantity}
                  </span>
                </div>
                <div className="cart-item-actions">
                  <span className="cart-item-price">
                    ${getPrice(item.price).toFixed(2)}
                  </span>
                  <button
                    className="cart-remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary-card">
            <h2>Order Summary</h2>
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="cart-summary-row">
              <span>Tax (10%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="cart-summary-row cart-summary-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="cart-checkout-btn">Checkout</button>
            <button className="cart-continue-btn">Continue Shopping</button>
          </div>
        </div>
      )}
    </div>
  )
}
