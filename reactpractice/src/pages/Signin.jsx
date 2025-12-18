import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Signin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const data = { email, password }
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
      const response = await fetch(`${apiUrl}/signin`, {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      })
      const result = await response.json()
      
      if (response.ok) {
        // Store username and role in localStorage
        localStorage.setItem('username', result.username)
        localStorage.setItem('userRole', result.role)
        localStorage.setItem('token', result.token)
        
        alert(`${result.msg}`)
        setEmail('')
        setPassword('')
        
        // Redirect based on role
        if (result.role === 'buyer') {
          navigate('/buyer')
        } else if (result.role === 'seller') {
          navigate('/seller')
        } else if (result.role === 'admin') {
          navigate('/admin')
        } else {
          navigate('/')
        }
      } else {
        alert(result.msg || 'Login failed')
      }
    } catch (error) {
      alert('Error during signin. Please try again.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card signin-card">
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Sign in to your MERNKart account</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-input-wrapper">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="form-input"
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" />
              Remember me
            </label>
            <Link to="#" className="forgot-password">Forgot password?</Link>
          </div>

          <button 
            type="submit" 
            className="auth-button"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-divider">
          <span>or</span>
        </div>

        <div className="social-signin">
          <button className="social-btn google-btn">
            <span>🔵</span> Sign in with Google
          </button>
          <button className="social-btn facebook-btn">
            <span>📘</span> Sign in with Facebook
          </button>
        </div>

        <div className="auth-footer">
          <p>Don't have an account? <Link to="/signup" className="auth-link">Sign up here</Link></p>
        </div>
      </div>
    </div>
  )
}

export default Signin