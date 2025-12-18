import React, { useState, useEffect } from 'react'
import Card from '../components/Card'
import Footer from '../components/Footer'

function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFeaturedProducts()
  }, [])

  const fetchFeaturedProducts = async () => {
    try {
      setLoading(true)
      const response = await fetch('https://ecom-backend-node-1.onrender.com/products')
      const data = await response.json()
      
      if (data.products) {
        // Transform and limit to 6 products
        const transformed = data.products.slice(0, 6).map(p => ({
          id: p._id,
          name: p.title,
          category: 'Featured',
          description: p.title,
          price: p.price,
          rating: 4.5,
          reviews: 0,
          image: p.img
        }))
        setFeaturedProducts(transformed)
      }
    } catch (err) {
      console.error('Failed to fetch featured products:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Categories Section */}
      <section className="categories-section">
        <h2>Shop by Category</h2>
        <div className="categories-grid">
          <div className="category-card">
            <div className="category-icon">📱</div>
            <h3>Electronics</h3>
          </div>
          <div className="category-card">
            <div className="category-icon">👜</div>
            <h3>Accessories</h3>
          </div>
          <div className="category-card">
            <div className="category-icon">👕</div>
            <h3>Fashion</h3>
          </div>
          <div className="category-card">
            <div className="category-icon">🏠</div>
            <h3>Home & Living</h3>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section">
        <h2>Featured Products</h2>
        {loading ? (
          <p style={{ textAlign: 'center', padding: '40px', color: '#666' }}>Loading products...</p>
        ) : (
          <div className="products-grid">
            {featuredProducts.length > 0 ? (
              featuredProducts.map(product => (
                <Card key={product.id} product={product} />
              ))
            ) : (
              <p style={{ textAlign: 'center', padding: '40px', color: '#999' }}>No products available</p>
            )}
          </div>
        )}
      </section>

      {/* Promotional Banner */}
      <section className="promo-section">
        <div className="promo-content">
          <h2>Special Offer</h2>
          <p>Get 20% off on your first order with code: WELCOME20</p>
          <button className="promo-button">Claim Offer</button>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="feature">
          <span className="feature-icon">🚚</span>
          <h3>Free Shipping</h3>
          <p>On orders over $50</p>
        </div>
        <div className="feature">
          <span className="feature-icon">🔒</span>
          <h3>Secure Payment</h3>
          <p>100% secure transactions</p>
        </div>
        <div className="feature">
          <span className="feature-icon">↩️</span>
          <h3>Easy Returns</h3>
          <p>30-day return policy</p>
        </div>
        <div className="feature">
          <span className="feature-icon">💬</span>
          <h3>24/7 Support</h3>
          <p>Dedicated customer service</p>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Home