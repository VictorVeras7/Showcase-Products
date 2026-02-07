import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import logo from '../assets/logo.svg'
import logoutIcon from '../assets/icon-logout.svg'
import '../styles/styles.css'

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth()
  const { cartItems } = useCart()
  const navigate = useNavigate()
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const adminPath = isAuthenticated ? '/admin/products' : '/login'

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="navbar-content container">
        <Link to="/" className="navbar-logo">
          <img className="navbar-logo-img" src={logo} alt="Showcase logo" />
          Showcase
        </Link>
        <div className="navbar-links">
          <Link to="/">Products</Link>
          <Link to="/cart" className="navbar-cart-link">
            Cart
            {cartCount > 0 && <span className="navbar-cart-badge">{cartCount}</span>}
          </Link>
          <Link to={adminPath}>Admin</Link>
          {isAuthenticated && (
            <button type="button" className="navbar-logout" onClick={handleLogout}>
              <img className="navbar-icon" src={logoutIcon} alt="" />
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}
