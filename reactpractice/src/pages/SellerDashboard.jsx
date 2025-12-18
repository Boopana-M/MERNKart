import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function SellerDashboard() {
  const [activeTab, setActiveTab] = useState('addProduct')
  const [username, setUsername] = useState('')
  const [products, setProducts] = useState([])
  const [formData, setFormData] = useState({ title: '', price: '', img: '' })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const user = localStorage.getItem('username')
    const role = localStorage.getItem('userRole')
    
    if (!user || role !== 'seller') {
      navigate('/signin')
      return
    }
    
    setUsername(user)
    fetchSellerProducts()
  }, [navigate])

  const fetchSellerProducts = async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
      const response = await fetch(`${apiUrl}/products`)
      const data = await response.json()
      if (data.products) {
        setProducts(data.products)
      }
    } catch (err) {
      console.error('Failed to fetch products:', err)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleAddProduct = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (!formData.title || !formData.price || !formData.img) {
        alert('Please fill all fields')
        setLoading(false)
        return
      }

      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
      const response = await fetch(`${apiUrl}/products`, {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title,
          price: parseFloat(formData.price),
          img: formData.img
        })
      })

      const result = await response.json()
      
      if (response.ok) {
        alert('Product added successfully!')
        setFormData({ title: '', price: '', img: '' })
        fetchSellerProducts()
      } else {
        alert(result.msg || 'Failed to add product')
      }
    } catch (err) {
      alert('Error adding product')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
      const response = await fetch(`${apiUrl}/products/${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        alert('Product deleted successfully!')
        fetchSellerProducts()
      }
    } catch (err) {
      alert('Failed to delete product')
      console.error(err)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('username')
    localStorage.removeItem('userRole')
    navigate('/signin')
  }

  return (
    <div style={{ minHeight: 'calc(100vh - 70px)', background: '#f9fafb', padding: '20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '12px',
          marginBottom: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
        }}>
          <div>
            <h1 style={{ margin: 0, color: '#1f2937' }}>Welcome, {username}! 👋</h1>
            <p style={{ margin: '0.5rem 0 0 0', color: '#6b7280' }}>Seller Dashboard</p>
          </div>
          <button
            onClick={handleLogout}
            style={{
              padding: '10px 20px',
              background: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            Logout
          </button>
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '2rem',
          borderBottom: '2px solid #e5e7eb'
        }}>
          {['addProduct', 'myProducts'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '12px 20px',
                background: activeTab === tab ? '#6366f1' : 'transparent',
                color: activeTab === tab ? 'white' : '#6b7280',
                border: 'none',
                borderRadius: '8px 8px 0 0',
                cursor: 'pointer',
                fontWeight: activeTab === tab ? '600' : '500',
                transition: '0.3s'
              }}
            >
              {tab === 'addProduct' && '➕ Add Product'}
              {tab === 'myProducts' && '📦 My Products'}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
        }}>
          {/* Add Product Tab */}
          {activeTab === 'addProduct' && (
            <div style={{ maxWidth: '600px' }}>
              <h2 style={{ marginTop: 0, color: '#1f2937' }}>Add New Product</h2>
              <form onSubmit={handleAddProduct}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>
                    Product Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Enter product title"
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>
                    Price ($)
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="Enter product price"
                    step="0.01"
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>
                    Image URL
                  </label>
                  <input
                    type="url"
                    name="img"
                    value={formData.img}
                    onChange={handleInputChange}
                    placeholder="Enter product image URL"
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                {formData.img && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <p style={{ marginBottom: '0.5rem', color: '#666', fontSize: '0.9rem' }}>Preview:</p>
                    <img
                      src={formData.img}
                      alt="Product preview"
                      style={{
                        maxWidth: '100%',
                        height: 'auto',
                        maxHeight: '200px',
                        borderRadius: '8px',
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: loading ? '#ccc' : '#6366f1',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    transition: '0.3s'
                  }}
                >
                  {loading ? 'Adding Product...' : 'Add Product to Store'}
                </button>
              </form>
            </div>
          )}

          {/* My Products Tab */}
          {activeTab === 'myProducts' && (
            <div>
              <h2 style={{ marginTop: 0, color: '#1f2937' }}>My Products</h2>
              {products.length === 0 ? (
                <p style={{ color: '#6b7280', textAlign: 'center', padding: '2rem' }}>
                  No products yet. Add your first product!
                </p>
              ) : (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                  gap: '1rem'
                }}>
                  {products.map(product => (
                    <div key={product._id} style={{
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                    }}>
                      <img
                        src={product.img}
                        alt={product.title}
                        style={{
                          width: '100%',
                          height: '200px',
                          objectFit: 'cover'
                        }}
                      />
                      <div style={{ padding: '1rem' }}>
                        <h3 style={{ margin: '0 0 0.5rem 0', color: '#1f2937' }}>
                          {product.title}
                        </h3>
                        <p style={{ margin: '0 0 1rem 0', fontSize: '1.5rem', color: '#6366f1', fontWeight: '600' }}>
                          ${product.price}
                        </p>
                        <button
                          onClick={() => handleDeleteProduct(product._id)}
                          style={{
                            width: '100%',
                            padding: '8px',
                            background: '#ef4444',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontWeight: '600'
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SellerDashboard
