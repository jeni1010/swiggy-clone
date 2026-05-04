import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Cart.css';

const Cart = () => {
  const { items, restaurant, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
    } else {
      updateQuantity(itemId, newQuantity);
    }
  };

  const subtotal = getCartTotal();
  const deliveryFee = restaurant?.deliveryFee || 40;
  const taxAmount = subtotal * 0.05;
  const finalAmount = subtotal + deliveryFee + taxAmount;

  if (items.length === 0) {
    return (
      <div className="cart-container">
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add some delicious food from our restaurants</p>
          <Link to="/restaurants" className="btn btn-primary">
            Browse Restaurants
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-content">
        <div className="cart-items-section">
          <div className="cart-header">
            <h1>Your Cart</h1>
            <p>Items from {restaurant?.name}</p>
            <button onClick={clearCart} className="btn btn-outline clear-cart-btn">
              Clear Cart
            </button>
          </div>

          <div className="cart-items">
            {items.map(item => (
              <div key={item.menuItem} className="cart-item">
                <div className="item-details">
                  <h3 className="item-name">{item.name}</h3>
                  <p className="item-price">₹{item.price}</p>
                  {item.specialInstructions && (
                    <p className="special-instructions">
                      Note: {item.specialInstructions}
                    </p>
                  )}
                </div>
                
                <div className="item-controls">
                  <div className="quantity-controls">
                    <button 
                      onClick={() => handleQuantityChange(item.menuItem, item.quantity - 1)}
                      className="quantity-btn"
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button 
                      onClick={() => handleQuantityChange(item.menuItem, item.quantity + 1)}
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.menuItem)}
                    className="remove-btn"
                  >
                    Remove
                  </button>
                </div>

                <div className="item-total">
                  ₹{item.price * item.quantity}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          
          <div className="summary-row">
            <span>Subtotal ({items.reduce((total, item) => total + item.quantity, 0)} items)</span>
            <span>₹{subtotal}</span>
          </div>
          
          <div className="summary-row">
            <span>Delivery Fee</span>
            <span>₹{deliveryFee}</span>
          </div>
          
          <div className="summary-row">
            <span>Tax (5%)</span>
            <span>₹{taxAmount.toFixed(2)}</span>
          </div>
          
          <div className="summary-divider"></div>
          
          <div className="summary-row total-row">
            <span>Total Amount</span>
            <span>₹{finalAmount.toFixed(2)}</span>
          </div>

          <button 
            onClick={handleCheckout}
            className="btn btn-primary checkout-btn"
          >
            {user ? 'Proceed to Checkout' : 'Login to Checkout'}
          </button>

          <Link to="/restaurants" className="continue-shopping">
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;