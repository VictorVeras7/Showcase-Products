import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-logo">Showcase</Link>
        <div className="navbar-links">
          <Link to="/">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/login">Admin</Link>
        </div>
      </div>
    </nav>
  )
}
