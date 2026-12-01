import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import './ProductDetails.css'
import { useState, useEffect } from 'react'
import axios from 'axios'

function ProductDetails({ cart, setCart }) {
    const { id } = useParams()
    const [quantity, setQuantity] = useState(1)
    const [selectedProduct, setSelectedProduct] = useState(null)
useEffect(() => {
  axios.get(`http://localhost:3001/products/${id}`)
    .then((response) => {
      setSelectedProduct(response.data)
    })
    .catch((error) => {
      console.log('Error fetching product:', error)
    })
}, [id])
console.log(id)


if (!selectedProduct) {
  return <h2>Loading product...</h2>
}

const handleAddToCart = () => {
  setCart((prevCart) => {
    const existingProduct = prevCart.find(
      (item) => item.id === selectedProduct.id
    )

    if (existingProduct) {
      return prevCart.map((item) =>
        item.id === selectedProduct.id
        ? { ...item, quantity: item.quantity + quantity }
          : item
      )
    }

   return [...prevCart, { ...selectedProduct, quantity }]
  })
}

















  return (
    <div className="details-page">

      <Link to="/products" className="back-link">
        ← Back to Products
      </Link>

      <div className="details-container">

        <div className="details-image">
          <img
  src={selectedProduct.image}
  alt={selectedProduct.name}
/>
        </div>

        <div className="details-content">
          <p className="details-tag">PREMIUM COLLECTION</p>

          <h1>{selectedProduct.name}</h1>

          <p className="details-rating">★★★★★ (4.8/5)</p>

          <h2>${selectedProduct.price}</h2>

          <p className="details-description">
            Experience exceptional sound quality with premium
            wireless headphones. Enjoy clear audio, deep bass
            and comfortable listening throughout the day.
          </p>

         <div className="details-quantity">
  <span>Quantity:</span>

  <button onClick={() => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }}>-</button>

  <span>{quantity}</span>

  <button onClick={() => setQuantity(quantity + 1)}>
    +
  </button>
</div>

         <button
  className="details-cart-btn"
  onClick={handleAddToCart}
>
  Add to Cart
</button>
        </div>

      </div>
    </div>
  )
}

export default ProductDetails
