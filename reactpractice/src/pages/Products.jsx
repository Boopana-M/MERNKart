import React, { useState, useEffect } from 'react'
import Card from '../components/Card'
import Footer from '../components/Footer'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('featured')

  // Fetch products from backend
  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError('')
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
      const response = await fetch(`${apiUrl}/products`)
      const data = await response.json()
      
      if (data.products) {
        // Transform backend data to match frontend format
        const transformedProducts = data.products.map(p => ({
          id: p._id,
          name: p.title,
          category: 'General',
          description: p.title,
          price: p.price,
          rating: 4.5,
          reviews: 0,
          image: p.img
        }))
        setProducts(transformedProducts)
      }
    } catch (err) {
      setError('Failed to load products')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const categories = ['All', 'General']

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch(sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      default:
        return 0
    }
  })

  return (
    <>
      <div className="products-page">
        {/* Header */}
        <div className="products-header">
          <h1>Our Products</h1>
          <p>Explore our amazing collection of high-quality products</p>
        </div>

        {/* Loading State */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '40px', fontSize: '1.2rem', color: '#666' }}>
            <p>Loading products...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div style={{
            background: '#fee2e2',
            color: '#991b1b',
            padding: '20px',
            margin: '20px',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <p>{error}</p>
            <button 
              onClick={fetchProducts}
              style={{
                marginTop: '10px',
                padding: '8px 16px',
                background: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Retry
            </button>
          </div>
        )}

        {/* Products */}
        {!loading && !error && (
          <div className="products-container">
            {/* Sidebar Filters */}
            <aside className="filters-sidebar">
              <div className="filter-group">
                <h3>Category</h3>
                <div className="category-filters">
                  {categories.map(category => (
                    <button
                      key={category}
                      className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <h3>Sort By</h3>
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>

              <div className="filter-group">
                <h3>Price Range</h3>
                <input type="range" min="0" max="200" className="price-slider" />
                <p>$0 - $200</p>
              </div>
            </aside>

            {/* Main Products Area */}
            <main className="products-main">
              <div className="products-info">
                <p>Showing {sortedProducts.length} products</p>
              </div>

              <div className="products-grid">
                {sortedProducts.length > 0 ? (
                  sortedProducts.map(product => (
                    <Card key={product.id} product={product} />
                  ))
                ) : (
                  <div className="no-products">
                    <p>No products found. Add some products!</p>
                  </div>
                )}
              </div>
            </main>
          </div>
        )}
      </div>

      <Footer />
    </>
  )
}

export default Products