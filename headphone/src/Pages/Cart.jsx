import { Link } from 'react-router-dom'
import './Cart.css'

function Cart({ cart, setCart }) {

const updateQuantity = (id, change) => {
  setCart((prevCart) =>
    prevCart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + change }
          : item
      )
      .filter((item) => item.quantity > 0)
  )
}







  return (
    <div className="cart-page">
      <h1>My Shopping Cart</h1>
      <p className="cart-subtitle">
        Your favourite sounds are waiting!
      </p>

      <div className="cart-container">
        {cart.length === 0 ? (
          <div className="empty-cart">
  <h2>Your Cart is Empty!</h2>
  <p>Looks like you haven't added anything yet.</p>
  <Link to="/products" className="continue-shopping-btn">
  ← Continue Shopping
</Link>
</div>
        ) : (
          cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p>${item.price}</p>
                <button
  onClick={() => setCart(
    cart.filter((product) => product.id !== item.id)
  )}
>
  Remove
</button>
              <div className="quantity">
  <button onClick={() => updateQuantity(item.id, -1)}>-</button>
  <span>{item.quantity}</span>
  <button onClick={() => updateQuantity(item.id, 1)}>+</button>
</div>
              </div>
            </div>
          ))
        )}
        {cart.length > 0 && (
        <div className="cart-summary">
  <h2>Order Summary</h2>

  <p>
    Subtotal: $
    {cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    )}
  </p>

  <p>Shipping: Free</p>

  <h3>
    Total: $
    {cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    )}
  </h3>

  <button className="checkout-btn">
    Proceed to Checkout
  </button>
</div>
        )}
      </div>
    </div>
  )
}

export default Cart