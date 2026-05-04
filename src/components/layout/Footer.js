import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>OnMyPlate</h3>
            <p>Delivering delicious food to your doorstep with love and care.</p>
          </div>
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li>About Us</li>
              <li>Contact</li>
              <li>Careers</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Legal</h3>
            <ul className="footer-links">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Refund Policy</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Contact Info</h3>
            <p>📞 9876543210</p>
            <p>✉️ support@onmyplate.com</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 OnMyyPlate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;