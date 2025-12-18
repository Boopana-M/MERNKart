import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('users')
  const [username, setUsername] = useState('')
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const user = localStorage.getItem('username')
    const role = localStorage.getItem('userRole')
    
    if (!user || role !== 'admin') {
      navigate('/signin')
      return
    }
    
    setUsername(user)
    if (activeTab === 'users') {
      fetchUsers()
    }
  }, [navigate, activeTab])

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const response = await fetch('https://ecom-backend-node-1.onrender.com/users')
      const data = await response.json()
      if (data.users) {
        setUsers(data.users)
      }
    } catch (err) {
      console.error('Failed to fetch users:', err)
      alert('Could not fetch users. Please check backend connection.')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) return

    try {
      const response = await fetch(`https://ecom-backend-node-1.onrender.com/users/${userId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        alert('User deleted successfully!')
        fetchUsers()
      } else {
        alert('Failed to delete user')
      }
    } catch (err) {
      alert('Error deleting user')
      console.error(err)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('username')
    localStorage.removeItem('userRole')
    navigate('/signin')
  }

  const roleColor = (role) => {
    switch(role) {
      case 'admin': return '#6366f1'
      case 'seller': return '#f59e0b'
      case 'buyer': return '#10b981'
      default: return '#6b7280'
    }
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
            <h1 style={{ margin: 0, color: '#1f2937' }}>Welcome, {username}! 👑</h1>
            <p style={{ margin: '0.5rem 0 0 0', color: '#6b7280' }}>Admin Dashboard</p>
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
          {['users', 'stats'].map(tab => (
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
              {tab === 'users' && '👥 Manage Users'}
              {tab === 'stats' && '📊 Statistics'}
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
          {/* Users Tab */}
          {activeTab === 'users' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ margin: 0, color: '#1f2937' }}>Platform Users</h2>
                <button
                  onClick={fetchUsers}
                  style={{
                    padding: '8px 16px',
                    background: '#6366f1',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  🔄 Refresh
                </button>
              </div>

              {loading ? (
                <p style={{ textAlign: 'center', color: '#6b7280', padding: '2rem' }}>Loading users...</p>
              ) : users.length === 0 ? (
                <p style={{ color: '#6b7280', textAlign: 'center', padding: '2rem' }}>
                  No users found in the system.
                </p>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ borderBottom: '2px solid #e5e7eb', background: '#f9fafb' }}>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: '#1f2937' }}>Username</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: '#1f2937' }}>Email</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: '#1f2937' }}>Role</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: '#1f2937' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map(user => (
                        <tr key={user._id} style={{ borderBottom: '1px solid #e5e7eb', transition: '0.2s' }}>
                          <td style={{ padding: '12px', color: '#1f2937' }}>
                            <strong>{user.username}</strong>
                          </td>
                          <td style={{ padding: '12px', color: '#6b7280' }}>{user.email}</td>
                          <td style={{ padding: '12px' }}>
                            <span style={{
                              display: 'inline-block',
                              padding: '4px 12px',
                              background: roleColor(user.role),
                              color: 'white',
                              borderRadius: '20px',
                              fontSize: '0.85rem',
                              fontWeight: '600',
                              textTransform: 'capitalize'
                            }}>
                              {user.role}
                            </span>
                          </td>
                          <td style={{ padding: '12px' }}>
                            <button
                              onClick={() => handleDeleteUser(user._id)}
                              style={{
                                padding: '6px 12px',
                                background: '#ef4444',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontWeight: '600',
                                fontSize: '0.85rem'
                              }}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Statistics Tab */}
          {activeTab === 'stats' && (
            <div>
              <h2 style={{ marginTop: 0, color: '#1f2937' }}>Platform Statistics</h2>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
              }}>
                <div style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  padding: '2rem',
                  borderRadius: '12px',
                  color: 'white'
                }}>
                  <h3 style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>Total Users</h3>
                  <p style={{ margin: '0.5rem 0 0 0', fontSize: '2.5rem', fontWeight: 'bold' }}>
                    {users.length}
                  </p>
                </div>

                <div style={{
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                  padding: '2rem',
                  borderRadius: '12px',
                  color: 'white'
                }}>
                  <h3 style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>Active Sellers</h3>
                  <p style={{ margin: '0.5rem 0 0 0', fontSize: '2.5rem', fontWeight: 'bold' }}>
                    {users.filter(u => u.role === 'seller').length}
                  </p>
                </div>

                <div style={{
                  background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                  padding: '2rem',
                  borderRadius: '12px',
                  color: 'white'
                }}>
                  <h3 style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>Total Buyers</h3>
                  <p style={{ margin: '0.5rem 0 0 0', fontSize: '2.5rem', fontWeight: 'bold' }}>
                    {users.filter(u => u.role === 'buyer').length}
                  </p>
                </div>

                <div style={{
                  background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                  padding: '2rem',
                  borderRadius: '12px',
                  color: 'white'
                }}>
                  <h3 style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>Admins</h3>
                  <p style={{ margin: '0.5rem 0 0 0', fontSize: '2.5rem', fontWeight: 'bold' }}>
                    {users.filter(u => u.role === 'admin').length}
                  </p>
                </div>
              </div>

              <div style={{ background: '#f9fafb', padding: '1.5rem', borderRadius: '8px' }}>
                <h3 style={{ marginTop: 0, color: '#1f2937' }}>User Breakdown</h3>
                <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#6b7280' }}>
                  <li>Buyers: {((users.filter(u => u.role === 'buyer').length / users.length * 100) || 0).toFixed(1)}%</li>
                  <li>Sellers: {((users.filter(u => u.role === 'seller').length / users.length * 100) || 0).toFixed(1)}%</li>
                  <li>Admins: {((users.filter(u => u.role === 'admin').length / users.length * 100) || 0).toFixed(1)}%</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
