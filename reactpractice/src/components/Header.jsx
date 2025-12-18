import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header
      style={{display: "flex", alignItems: "center",justifyContent: "space-between",padding: "8px 40px",borderBottom: "1px solid #ddd",minHeight: "70px", background: "#f5f5f5"
      }}
    >
      <div>
        <Link to="/" style={{textDecoration: "none", display: "flex", alignItems: "center"}}>
          <img src="/Shopping-cart.png" alt="MERNKart" style={{height: "120px", width: "auto"}}/>
        </Link>
      </div>

      <div style={{ flex: 1, textAlign: "center", margin: "0 20px" }}>
        <input type="text" placeholder="🔍Search products..." style={{width: "60%",padding: "8px 12px",borderRadius: "5px",border: "1px solid #ccc", fontSize: "0.95rem"}}/>
      </div>

      <nav style={{display: "flex", gap: "10px", alignItems: "center"}}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/about" style={linkStyle}>About</Link>
        <Link to="/products" style={linkStyle}>Products</Link>
        <Link to="/add-product" style={linkStyle}>Add Product</Link>
        <Link to="/signin" style={linkStyle}>Signin</Link>
        <Link to="/signup" style={linkStyle}>Signup</Link>
        <div style={{borderLeft: "1px solid rgba(255,255,255,0.3)", paddingLeft: "10px", marginLeft: "10px"}}>
          <Link to="/admin" style={{...linkStyle, fontSize: "0.9rem"}}>Admin</Link>
          <Link to="/buyer" style={{...linkStyle, fontSize: "0.9rem"}}>Buyer</Link>
          <Link to="/seller" style={{...linkStyle, fontSize: "0.9rem"}}>Seller</Link>
        </div>
      </nav>
    </header>
  )
}

const linkStyle = {
  marginLeft: "15px",
  textDecoration: "none",
  color: "black",
  fontWeight: "500",
  fontSize: "0.95rem",
  transition: "0.3s",
  padding: "5px 8px",
  borderRadius: "4px"
}

export default Header
