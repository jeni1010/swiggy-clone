import React, { useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useOffers } from '../context/OffersContext'; 
import { orderService } from '../services/orderService';
import './Checkout.css';

const Checkout = () => {
  const { items, restaurant, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { availableOffers, getClaimedOffers, claimOffer } = useOffers(); 
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    deliveryAddress: '',
    paymentMethod: 'cash',
    specialInstructions: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [appliedOffer, setAppliedOffer] = useState(null); 
  const [offerCode, setOfferCode] = useState(''); 

  const subtotal = getCartTotal();
  const deliveryFee = restaurant?.deliveryFee || 40;
  const taxAmount = subtotal * 0.05;
  
  const claimedOffers = getClaimedOffers();

    const calculateDiscount = () => {
    if (!appliedOffer) return 0;

    let discount = 0;
    
    if (appliedOffer.discountType === 'percentage') {
      discount = (subtotal * appliedOffer.discountValue) / 100;
      discount = Math.min(discount, appliedOffer.maxDiscount);
    } else if (appliedOffer.discountType === 'fixed') {
      discount = appliedOffer.discountValue;
    } else if (appliedOffer.discountType === 'delivery') {
      discount = Math.min(deliveryFee, appliedOffer.maxDiscount);
    }
    
    return discount;
  };

  const discountAmount = calculateDiscount(); 
  const finalAmount = subtotal + deliveryFee + taxAmount - discountAmount; 

  const applyOffer = (code) => {
    const offerToApply = availableOffers.find(offer => 
      offer.code === code.toUpperCase() && 
      subtotal >= offer.minOrderValue
    );

    if (offerToApply) {
      setAppliedOffer(offerToApply);
      setOfferCode(code);
      setError('');
    } else {
      setError('Invalid promo code or order value too low');
    }
  };

  const removeOffer = () => {
    setAppliedOffer(null);
    setOfferCode('');
  };

  const handleClaimAndApply = (offerCode) => {
    const claimed = claimOffer(offerCode);
    if (claimed) {
      applyOffer(offerCode);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!formData.deliveryAddress.trim()) {
      setError('Please enter delivery address');
      setLoading(false);
      return;
    }

    try {
      const orderData = {
        restaurantId: restaurant._id,
        items: items.map(item => ({
          menuItem: item.menuItem,
          quantity: item.quantity,
          specialInstructions: item.specialInstructions
        })),
        deliveryAddress: formData.deliveryAddress,
        paymentMethod: formData.paymentMethod,
        specialInstructions: formData.specialInstructions,
        appliedOffer: appliedOffer ? { 
          code: appliedOffer.code,
          discountAmount: discountAmount,
          offerId: appliedOffer.id
        } : null
      };

      const result = await orderService.createOrder(orderData);
      
      clearCart();
      navigate(`/order/${result.order._id}`);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="checkout-container">
      <div className="checkout-content">
        <div className="checkout-form-section">
          <h1>Checkout</h1>
          
          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="checkout-form">

            <div className="form-section">
              <h3>Delivery Address</h3>
              <div className="form-group">
                <textarea
                  name="deliveryAddress"
                  placeholder="Enter your complete delivery address..."
                  value={formData.deliveryAddress}
                  onChange={handleInputChange}
                  className="form-input address-input"
                  rows="4"
                  required
                />
              </div>
            </div>

            <div className="form-section">
              <h3>Apply Offer</h3>
              <div className="offers-section">
                {!appliedOffer ? (
                  <div className="offer-input">
                    <input
                      type="text"
                      placeholder="Enter promo code"
                      value={offerCode}
                      onChange={(e) => setOfferCode(e.target.value)}
                      className="form-input"
                    />
                    <button 
                      type="button" 
                      onClick={() => applyOffer(offerCode)}
                      className="btn btn-secondary"
                    >
                      Apply
                    </button>
                  </div>
                ) : (
                  <div className="applied-offer">
                    <span>✅ {appliedOffer.code} applied - Save ₹{discountAmount}</span>
                    <button 
                      type="button" 
                      onClick={removeOffer}
                      className="btn btn-outline"
                    >
                      Remove
                    </button>
                  </div>
                )}
                
                <div className="available-offers">
                  <h5>Available Offers</h5>
                  {availableOffers.map(offer => (
                    <div key={offer.id} className="offer-card">
                      <div className="offer-info">
                        <div className="offer-header">
                          <strong>{offer.code}</strong>
                          {claimedOffers.find(co => co.code === offer.code) && (
                            <span className="claimed-badge">Claimed</span>
                          )}
                        </div>
                        <p>{offer.description}</p>
                        <small>Min. order: ₹{offer.minOrderValue}</small>
                      </div>
                      <div className="offer-actions">
                        {!claimedOffers.find(co => co.code === offer.code) ? (
                          <button 
                            type="button"
                            onClick={() => handleClaimAndApply(offer.code)}
                            className="btn btn-primary btn-small"
                            disabled={subtotal < offer.minOrderValue}
                          >
                            {subtotal >= offer.minOrderValue ? 'Claim & Apply' : `Add ₹${offer.minOrderValue - subtotal} more`}
                          </button>
                        ) : (
                          <button 
                            type="button"
                            onClick={() => applyOffer(offer.code)}
                            className="btn btn-secondary btn-small"
                            disabled={subtotal < offer.minOrderValue}
                          >
                            Apply
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Payment Method</h3>
              <div className="payment-options">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash"
                    checked={formData.paymentMethod === 'cash'}
                    onChange={handleInputChange}
                  />
                  <span>Cash on Delivery</span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={formData.paymentMethod === 'upi'}
                    onChange={handleInputChange}
                  />
                  <span>UPI Payment</span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleInputChange}
                  />
                  <span>Credit/Debit Card</span>
                </label>
              </div>
            </div>

            <div className="form-section">
              <h3>Special Instructions (Optional)</h3>
              <div className="form-group">
                <textarea
                  name="specialInstructions"
                  placeholder="Any special instructions for delivery..."
                  value={formData.specialInstructions}
                  onChange={handleInputChange}
                  className="form-input"
                  rows="3"
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary place-order-btn"
              disabled={loading}
            >
              {loading ? 'Placing Order...' : `Place Order - ₹${finalAmount.toFixed(2)}`}
            </button>
          </form>
        </div>

        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="restaurant-info">
            <h4>{restaurant?.name}</h4>
            <p>{restaurant?.cuisine?.join(', ')}</p>
          </div>

          <div className="order-items">
            {items.map(item => (
              <div key={item.menuItem} className="order-item">
                <span className="item-name">{item.quantity}x {item.name}</span>
                <span className="item-price">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="price-breakdown">
            <div className="price-row">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="price-row">
              <span>Delivery Fee</span>
              <span>₹{deliveryFee}</span>
            </div>
            <div className="price-row">
              <span>Tax (5%)</span>
              <span>₹{taxAmount.toFixed(2)}</span>
            </div>
            
            {appliedOffer && (
              <div className="price-row discount">
                <span>Discount ({appliedOffer.code})</span>
                <span>-₹{discountAmount}</span>
              </div>
            )}
            
            <div className="price-divider"></div>
            <div className="price-row total">
              <span>Total</span>
              <span>₹{finalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;