
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className="home">

      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">PREMIUM AUDIO EXPERIENCE</p>

          <h1>
            Feel Every Beat.
            <br />
            Live Every Moment.
          </h1>

          <p className="hero-description">
            Discover premium headphones and experience sound
            like never before.
          </p>

          <Link to="/products" className="shop-btn">
            Shop Now
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700"
            alt="Premium Headphones"
          />
        </div>
      </section>
      {/* new arrivals */}

      <section className="new-arrivals">
        <div className="arrival-image">
          <img
            src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600"
            alt="New Arrival Headphone"
          />
        </div>

        <div className="arrival-content">
          <p className="arrival-tag">JUST ARRIVED</p>
          <h2>New Arrivals</h2>
          <h3>Premium Wireless Headphones</h3>
          <p className="arrival-price">$129</p>

          <Link to="/products" className="explore-btn">
            Explore More
          </Link>
        </div>
      </section>


    </div>
  )
}

export default Home
