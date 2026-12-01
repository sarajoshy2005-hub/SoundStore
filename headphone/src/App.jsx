
import { Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Products from './Pages/Products'
import Cart from './Pages/Cart'
import ProductDetails from './Pages/ProductDetails'
import { useState, useEffect } from 'react'
import axios from 'axios'
import Auth from './Pages/Auth'
import Footer from './Components/Footer'
import NotFound from './Pages/NotFound'

function App() {
  const [cart, setCart] = useState([])
  const [cartLoaded, setCartLoaded] = useState(false)
 useEffect(() => {
  axios.get('http://localhost:3001/cart')
    .then((response) => {
      setCart(response.data.items)
    })
    .catch((error) => {
      console.log('Error fetching cart:', error)
    })
    .finally(() => {
      setCartLoaded(true)
    })
}, [])
  const [showAuth, setShowAuth] = useState(false)
  useEffect(() => {
  if (cartLoaded) {
    axios.put('http://localhost:3001/cart', {
      items: cart
    })
  }
}, [cart, cartLoaded])
  
  return (
    <>
      <Navbar
  cart={cart}
  onLoginClick={() => setShowAuth(true)}
/>

      <Routes>
        <Route path="/" element={<Home />} />
       <Route
  path="/products"
  element={<Products setCart={setCart} />}
/>
        <Route
  path="/cart"
  element={<Cart cart={cart} setCart={setCart} />}
/>
        <Route
  path="/product/:id"
  element={<ProductDetails cart={cart} setCart={setCart} />}
/>

<Route path="*" element={<NotFound />} />

      </Routes>
      {showAuth && (
  <Auth onClose={() => setShowAuth(false)} />
)}
      <Footer/>
    </>
  )
}

export default App
