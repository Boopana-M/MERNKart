// Example: How to refactor Products.jsx with API Client
// This is for reference - update your actual file step by step

import React, { useState, useEffect } from 'react'
import { productAPI } from '../utils/apiClient'
import Card from '../components/Card'
import Footer from '../components/Footer'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError('')
      
      // Use API client instead of fetch
      const result = await productAPI.getAll()
      
      if (result.success) {
        const products = result.data.products
        // Transform backend data to match frontend format
        const transformedProducts = products.map(p => ({
          id: p._id,
          name: p.title,
          category: 'General',
          description: p.title,
          image: p.img,
          price: p.price,
          rating: 4,
          reviews: 0
        }))
        setProducts(transformedProducts)
      } else {
        setError(result.error)
      }
    } catch (err) {
      console.error('Failed to fetch products:', err)
      setError('Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {loading && <p>Loading products...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {products.map(product => (
          <Card key={product.id} product={product} />
        ))}
      </div>
      
      <Footer />
    </div>
  )
}

export default Products
