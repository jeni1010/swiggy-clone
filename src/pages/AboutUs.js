import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-us">
      <div className="container">
        <div className="page-header">
          <h1>About OnMyPlate</h1>
          <p>Delivering delicious experiences since 2020</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <div className="about-section">
              <h2>Our Story</h2>
              <p>
                OnMyPlate was born from a simple idea: everyone deserves access to great food, 
                delivered with care and convenience. What started as a small local service has 
                grown into a trusted platform connecting food lovers with the best restaurants 
                in their area.
              </p>
            </div>

            <div className="about-section">
              <h2>Our Mission</h2>
              <p>
                We're committed to making food delivery seamless, reliable, and delightful. 
                From busy professionals to families enjoying a night in, we bring restaurant-quality 
                meals to your doorstep with the tap of a button.
              </p>
            </div>

            <div className="about-section">
              <h2>Why Choose Us</h2>
              <div className="features-grid">
                <div className="feature-item">
                  <div className="feature-icon">🚀</div>
                  <h3>Fast Delivery</h3>
                  <p>30 minutes or less guaranteed</p>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">⭐</div>
                  <h3>Quality Assured</h3>
                  <p>Only the best restaurants</p>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">💝</div>
                  <h3>Customer First</h3>
                  <p>Your satisfaction is our priority</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-image">
            <img 
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" 
              alt="Our team preparing food"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;