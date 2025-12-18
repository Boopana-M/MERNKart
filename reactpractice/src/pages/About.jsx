import React from 'react'
import Footer from '../components/Footer'

function About() {
  return (
    <>
      <div className="about-page">
        {/* Hero Section */}
        <section className="about-hero" style={{ minHeight: '350px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', paddingTop: '40px', paddingBottom: '40px' }}>
          <h1 style={{ fontSize: '4rem', marginBottom: '1rem', margin: 0 , color:'black'}}>About Us</h1>
          <p style={{ fontSize: '1.2rem', margin: 0, maxWidth: '800px', textAlign: 'center',color:'black' }}>Discover the story behind MERNKart and why we're the trusted choice for millions of shoppers worldwide</p>
        </section>

        {/* About Us Introduction */}
        <section className="about-section" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
          <div className="section-content">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Welcome to MERNKart</h2>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
              We're more than just an e-commerce platform – we're a community dedicated to bringing you the 
              best products at unbeatable prices. Since our inception, MERNKart has been at the forefront of 
              online retail innovation, combining cutting-edge technology with a customer-first approach.
            </p>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
              Our platform connects buyers and sellers seamlessly, creating a trusted marketplace where quality 
              meets convenience. With a diverse catalog spanning electronics, accessories, and much more, we've 
              become the go-to destination for millions of shoppers looking for reliability and value.
            </p>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
              Whether you're a first-time buyer or a loyal customer, MERNKart is committed to making your 
              shopping journey smooth, secure, and satisfying. Join our growing community and discover why 
              thousands of customers choose MERNKart every day.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="about-section">
          <div className="sectio   n-content">
            <h2>Our Mission</h2>
            <p>
              At MERNKart, our mission is to make quality products accessible to everyone. We believe 
              that every customer deserves exceptional value, reliable service, and products they can 
              trust. We're committed to curating the best selection and delivering outstanding customer 
              experiences every single day.
            </p>
          </div>
        </section>

        <section className="about-section alternate">
          <div className="section-content">
            <h2>Our Vision</h2>
            <p>
              We envision a world where shopping is seamless, enjoyable, and rewarding. Our goal is to 
              become the most trusted ecommerce platform by consistently delivering quality products, 
              competitive prices, and exceptional customer service. We aim to build lasting relationships 
              with our customers and community.
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="about-section">
          <div className="section-content">
            <h2>Our Story</h2>
            <p>
              MERNKart was founded with a simple idea: make online shopping better for everyone. What started 
              as a small venture has grown into a thriving e-commerce platform serving thousands of customers 
              worldwide. We've built our reputation on trust, quality, and customer satisfaction. Every day, 
              we work hard to exceed expectations and make your shopping experience memorable.
            </p>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="why-choose-us">
          <h2>Why Choose MERNKart?</h2>
          <div className="reasons-grid">
            <div className="reason-card">
              <span className="reason-icon">✨</span>
              <h3>Quality Assurance</h3>
              <p>All products are carefully selected and tested for quality</p>
            </div>
            <div className="reason-card">
              <span className="reason-icon">💰</span>
              <h3>Best Prices</h3>
              <p>Competitive pricing with regular discounts and offers</p>
            </div>
            <div className="reason-card">
              <span className="reason-icon">🚀</span>
              <h3>Fast Shipping</h3>
              <p>Quick delivery with free shipping on orders over $50</p>
            </div>
            <div className="reason-card">
              <span className="reason-icon">👥</span>
              <h3>Expert Support</h3>
              <p>Dedicated customer support team available 24/7</p>
            </div>
            <div className="reason-card">
              <span className="reason-icon">🔄</span>
              <h3>Easy Returns</h3>
              <p>Hassle-free returns within 30 days</p>
            </div>
            <div className="reason-card">
              <span className="reason-icon">🔐</span>
              <h3>Secure Shopping</h3>
              <p>Your data is protected with encryption and security protocols</p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="stat">
            <h3>50K+</h3>
            <p>Happy Customers</p>
          </div>
          <div className="stat">
            <h3>1000+</h3>
            <p>Products Available</p>
          </div>
          <div className="stat">
            <h3>100+</h3>
            <p>Trusted Brands</p>
          </div>
          <div className="stat">
            <h3>99.9%</h3>
            <p>Customer Satisfaction</p>
          </div>
        </section>

        {/* Values Section */}
        <section className="about-section alternate">
          <div className="section-content">
            <h2>Our Core Values</h2>
            <div style={{ marginTop: '2rem' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ color: '#6366f1', marginBottom: '0.5rem' }}>💎 Integrity</h3>
                <p>We believe in honest dealings and transparent business practices with all our stakeholders.</p>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ color: '#6366f1', marginBottom: '0.5rem' }}>🎯 Excellence</h3>
                <p>We strive for excellence in everything we do, from product selection to customer service.</p>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ color: '#6366f1', marginBottom: '0.5rem' }}>🤝 Community</h3>
                <p>We're committed to building a supportive community where customers feel valued and heard.</p>
              </div>
              <div>
                <h3 style={{ color: '#6366f1', marginBottom: '0.5rem' }}>🌱 Innovation</h3>
                <p>We continuously innovate and improve our platform to better serve your needs.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="team-section">
          <h2>Our Team</h2>
          <p>We're a passionate team of professionals dedicated to providing the best shopping experience</p>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">👨‍💼</div>
              <h3>John Smith</h3>
              <p>CEO & Founder</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">👩‍💼</div>
              <h3>Sarah Johnson</h3>
              <p>Operations Manager</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">👨‍💻</div>
              <h3>Mike Chen</h3>
              <p>Tech Lead</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">👩‍💻</div>
              <h3>Emma Davis</h3>
              <p>Customer Success Lead</p>
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="about-section">
          <div className="section-content">
            <h2>What We Offer</h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '2rem',
              marginTop: '2rem'
            }}>
              <div style={{
                padding: '1.5rem',
                background: '#f3f4f6',
                borderRadius: '8px'
              }}>
                <h4 style={{ color: '#6366f1', marginBottom: '0.5rem' }}>📦 Wide Selection</h4>
                <p>Browse through thousands of products across multiple categories</p>
              </div>
              <div style={{
                padding: '1.5rem',
                background: '#f3f4f6',
                borderRadius: '8px'
              }}>
                <h4 style={{ color: '#6366f1', marginBottom: '0.5rem' }}>🎁 Special Deals</h4>
                <p>Access exclusive deals and discounts for our loyal customers</p>
              </div>
              <div style={{
                padding: '1.5rem',
                background: '#f3f4f6',
                borderRadius: '8px'
              }}>
                <h4 style={{ color: '#6366f1', marginBottom: '0.5rem' }}>📱 Easy Shopping</h4>
                <p>Shop seamlessly on any device with our user-friendly interface</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="contact-cta">
          <h2>Get in Touch</h2>
          <p>Have questions? We'd love to hear from you!</p>
          <button className="contact-btn">Contact Us</button>
        </section>
      </div>

      <Footer />
    </>
  )
}

export default About