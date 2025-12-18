import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'

function BuyerDashboard() {
  const [activeTab, setActiveTab] = useState('myOrders')
  const [username, setUsername] = useState('')
  const [cart, setCart] = useState([])
  const [orders, setOrders] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const user = localStorage.getItem('username')
    const role = localStorage.getItem('userRole')
    
    if (!user || role !== 'buyer') {
      navigate('/signin')
      return
    }
    
    setUsername(user)
    // Load cart and orders from localStorage
    const savedCart = JSON.parse(localStorage.getItem('buyerCart') || '[]')
    const savedOrders = JSON.parse(localStorage.getItem('buyerOrders') || '[]')
    setCart(savedCart)
    setOrders(savedOrders)
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('username')
    localStorage.removeItem('userRole')
    localStorage.removeItem('buyerCart')
    navigate('/signin')
  }

  const handleAddToCart = (product) => {
    const newCart = [...cart, product]
    setCart(newCart)
    localStorage.setItem('buyerCart', JSON.stringify(newCart))
    alert('Added to cart!')
  }

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Cart is empty!')
      return
    }
    const order = {
      id: Date.now(),
      items: cart,
      date: new Date().toLocaleDateString(),
      total: cart.reduce((sum, item) => sum + item.price, 0)
    }
    const newOrders = [...orders, order]
    setOrders(newOrders)
    localStorage.setItem('buyerOrders', JSON.stringify(newOrders))
    setCart([])
    localStorage.setItem('buyerCart', JSON.stringify([]))
    alert('Order placed successfully!')
  }

  const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index)
    setCart(newCart)
    localStorage.setItem('buyerCart', JSON.stringify(newCart))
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
            <p style={{ margin: '0.5rem 0 0 0', color: '#6b7280' }}>Buyer Dashboard</p>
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
          {['myOrders', 'products', 'cart', 'aboutUs'].map(tab => (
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
              {tab === 'myOrders' && '📦 My Orders'}
              {tab === 'products' && '🛍️ Products'}
              {tab === 'cart' && '🛒 Cart'}
              {tab === 'aboutUs' && 'ℹ️ About Us'}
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
          {/* My Orders Tab */}
          {activeTab === 'myOrders' && (
            <div>
              <h2 style={{ marginTop: 0, color: '#1f2937' }}>Your Orders</h2>
              {orders.length === 0 ? (
                <p style={{ color: '#6b7280', textAlign: 'center', padding: '2rem' }}>
                  No orders yet. <Link to="/products" style={{ color: '#6366f1', textDecoration: 'none' }}>Start shopping</Link>
                </p>
              ) : (
                <div>
                  {orders.map(order => (
                    <div key={order.id} style={{
                      background: '#f3f4f6',
                      padding: '1rem',
                      borderRadius: '8px',
                      marginBottom: '1rem'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ fontWeight: '600' }}>Order #{order.id}</span>
                        <span style={{ color: '#10b981' }}>✓ Confirmed</span>
                      </div>
                      <p style={{ margin: 0, color: '#6b7280', fontSize: '0.9rem' }}>
                        Date: {order.date} | Items: {order.items.length} | Total: ${order.total.toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Products Tab */}
          {activeTab === 'products' && (
            <div>
              <h2 style={{ marginTop: 0, color: '#1f2937' }}>Available Products</h2>
              <Link to="/products" style={{
                display: 'inline-block',
                padding: '10px 20px',
                background: '#6366f1',
                color: 'white',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: '600'
              }}>
                Browse All Products →
              </Link>
            </div>
          )}

          {/* Cart Tab */}
          {activeTab === 'cart' && (
            <div>
              <h2 style={{ marginTop: 0, color: '#1f2937' }}>Shopping Cart</h2>
              {cart.length === 0 ? (
                <p style={{ color: '#6b7280', textAlign: 'center', padding: '2rem' }}>
                  Your cart is empty
                </p>
              ) : (
                <>
                  <div>
                    {cart.map((item, index) => (
                      <div key={index} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '1rem',
                        borderBottom: '1px solid #e5e7eb'
                      }}>
                        <div>
                          <h4 style={{ margin: 0, color: '#1f2937' }}>{item.name}</h4>
                          <p style={{ margin: '0.5rem 0 0 0', color: '#6b7280' }}>${item.price}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(index)}
                          style={{
                            padding: '8px 12px',
                            background: '#ef4444',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer'
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                  <div style={{
                    marginTop: '1.5rem',
                    paddingTop: '1.5rem',
                    borderTop: '2px solid #e5e7eb',
                    textAlign: 'right'
                  }}>
                    <h3 style={{ color: '#1f2937' }}>
                      Total: ${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
                    </h3>
                    <button
                      onClick={handleCheckout}
                      style={{
                        padding: '12px 30px',
                        background: '#10b981',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      Proceed to Checkout
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* About Us Tab */}
          {activeTab === 'aboutUs' && (
            <div>
              <h2 style={{ marginTop: 0, color: '#1f2937' }}>About MERNKart</h2>
              <p style={{ color: '#6b7280', lineHeight: '1.8' }}>
                MERNKart is your trusted online shopping destination offering quality products at unbeatable prices.
                We're committed to providing exceptional customer service and a seamless shopping experience.
              </p>
              <Link to="/about" style={{
                display: 'inline-block',
                marginTop: '1rem',
                padding: '10px 20px',
                background: '#6366f1',
                color: 'white',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: '600'
              }}>
                Learn More About Us →
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default BuyerDashboard
