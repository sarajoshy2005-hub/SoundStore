
import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar({ cart, onLoginClick }) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
  SoundStore
</Link>
     

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
       <Link to="/cart">
  Cart 🛒 ({cart.length})
</Link>
<button className="login-link" onClick={onLoginClick}>
  Login
</button>
      </div>
    </nav>
  )
}

export default Navbar
