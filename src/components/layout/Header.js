import React, { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import './Header.css';

const Header = () => {
  const { user, logout } = useAuth();
  const { getCartCount } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">🍽️</span>
          <span className="logo-text">OnMyPlate</span>
        </Link>

        <nav className="nav">
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Home
          </Link>
          <Link 
            to="/restaurants" 
            className={`nav-link ${location.pathname === '/restaurants' ? 'active' : ''}`}
          >
            Restaurants
          </Link>
          {user && (
            <Link 
              to="/my-orders" 
              className={`nav-link ${location.pathname === '/my-orders' ? 'active' : ''}`}
            >
              My Orders
            </Link>
          )}
        </nav>

        <div className="header-actions">
          {user ? (
            <>
              <Link to="/profile" className="user-greeting">
                👋 Hello, {user.name}
              </Link>
              <Link to="/cart" className="cart-link">
                🛒 Cart
                {getCartCount() > 0 && (
                  <span className="cart-badge">{getCartCount()}</span>
                )}
              </Link>
              <button onClick={handleLogout} className="btn btn-outline">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;