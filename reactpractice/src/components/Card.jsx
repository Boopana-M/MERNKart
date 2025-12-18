import React from 'react'
import { Link } from 'react-router-dom'

function Card({ product }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image || 'https://via.placeholder.com/250'} alt={product.name} />
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-rating">
          <span className="stars">⭐ {product.rating || 4.5}</span>
          <span className="reviews">({product.reviews || 0} reviews)</span>
        </div>
        <div className="product-footer">
          <span className="product-price">${product.price}</span>
          <button className="add-to-cart-btn">Add to Cart</button>
        </div>
      </div>
    </div>
  )
}

export default Card
