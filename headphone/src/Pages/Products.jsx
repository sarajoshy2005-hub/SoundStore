import { Link } from 'react-router-dom'
import './Product.css'
import { useState, useEffect } from 'react'
import axios from 'axios'

function Products({ setCart }) {
    const [selectedCategory, setSelectedCategory] = useState('All')
    const [sortOrder, setSortOrder] = useState('default')
    const [products, setProducts] = useState([])
    const [error, setError] = useState('')
    
 useEffect(() => {
  axios.get('http://localhost:3001/products')
    .then((response) => {
      setProducts(response.data)
    })
    .catch((error) => {
  console.log('Error fetching products:', error)
  setError('Unable to load products. Please try again later.')
})
}, [])
  const filteredProducts =
  selectedCategory === 'All'
    ? products
    : products.filter(
        (item) => item.category === selectedCategory
      )
      const sortedProducts = [...filteredProducts].sort((a, b) => {
  if (sortOrder === 'lowToHigh') {
    return a.price - b.price
  }

  if (sortOrder === 'highToLow') {
    return b.price - a.price
  }

  return 0
})

const handleAddToCart = (product) => {
  setCart((prevCart) => {
    const existing = prevCart.find(
      (item) => item.id === product.id
    )

    if (existing) {
      return prevCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    }

    return [...prevCart, { ...product, quantity: 1 }]
  })
}






  return (
    <div className="products-page">
      <h1>Our Headphones</h1>
      <p className="products-subtitle">Find Your Perfect Sound</p>
      {error && <p className="error-message">{error}</p>}
      <div className="category-filter">

  {['All', 'Wireless', 'Studio', 'Bluetooth'].map((category) => (
    <button
      key={category}
      className={selectedCategory === category ? 'active' : ''}
      onClick={() => setSelectedCategory(category)}
    >
      {category}
    </button>
  ))}

</div>
<div className="sort-container">
  <label>Sort by Price:</label>

  <select
    value={sortOrder}
    onChange={(e) => setSortOrder(e.target.value)}
  >
    <option value="default">Default</option>
    <option value="lowToHigh">Price: Low to High</option>
    <option value="highToLow">Price: High to Low</option>
  </select>
</div>
<p className="product-count">
  Showing {sortedProducts.length} products
</p>

      <div className="products-container">
      {sortedProducts.map((item) => (
          <div className="product-card" key={item.id}>
           <Link to={`/product/${item.id}`} className="product-link">
  <img src={item.image} alt={item.name} />
  <h3>{item.name}</h3>
</Link>
            <p>${item.price}</p>

            <button onClick={() => handleAddToCart(item)}>
  Add to Cart
</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products
